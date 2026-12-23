// DeviceService's recording switch, frame ingestion and Python float
// fidelity, without the runtime.
import { describe, expect, it } from 'vitest';

import { utf8Encode } from '@nhgw/core';

import { MemoryRecordingSink, PyFloat } from '../../src';
import { encodePacket, FLAG } from '../parse/packets';
import { ADDR, UID, makeService } from './helpers';

function withRecording() {
  const sink = new MemoryRecordingSink();
  const h = makeService({ recording: { sink, dataRoot: 'rec', serverTimeZone: '+00:00' }, clientType: 'pocket', relayId: () => 'pocket-1' });
  return { ...h, sink };
}

describe('recording switch', () => {
  it('is unavailable without a sink; needs a device UID', () => {
    const h = makeService();
    expect(() => h.service.setRecording(UID, true)).toThrow('recording_unavailable');
    const r = withRecording();
    expect(() => r.service.setRecording('', true)).toThrow('device_uid_required');
  });

  it('asks for a full status when none is known, and emits recording_update', () => {
    const h = withRecording();
    const started = h.service.setRecording(UID, true);
    expect(started).toEqual({ device_uid: UID, enabled: true, started_at_ms: expect.any(Number), finishing: false });
    expect(h.transport.sent.map(([, p]) => [p.command, p.quiet, String(p.request_id).startsWith('recmeta-')])).toEqual([['status', true, true]]);
    expect(h.events.filter((e) => e.type === 'recording_update')).toEqual([{ type: 'recording_update', device_uid: UID, enabled: true, started_at_ms: started.started_at_ms, finishing: false }]);
    expect(h.service.recordingEnabled(UID)).toBe(true);
  });

  it('frames go to the recording and the table; the meta names this host as the relay', () => {
    const h = withRecording();
    h.service.ingestControlFrame({ type: 'status', device_uid: UID, payload: { system: { hardware_model: 'TIA-CTL v2.3.D GCU LTS' }, matrix_shape: { rows: 1, cols: 2 } } }, ADDR);
    h.service.setRecording(UID, true);
    for (let i = 1; i <= 3; i++) {
      h.clock.advance(0.016);
      h.service.ingestStreamPacket(encodePacket({ uid: UID, frameId: i, timestamp: 1_000 + i, flags: 0, matrix: [i, 0.5] }));
    }
    h.service.setRecording(UID, false);
    const files = [...h.sink.files.keys()];
    expect(files.some((p) => p.startsWith(`rec/${UID}/`) && p.endsWith('.data.csv'))).toBe(true);
    const meta = JSON.parse([...h.sink.files].find(([p]) => p.endsWith('.meta.json'))![1]);
    expect(meta.transport).toMatchObject({ relay: 'pocket', relay_id: 'pocket-1' });
    expect(h.service.getDevice(UID)).toMatchObject({ recording_enabled: false, recording_finishing: false, visualization_source: 'udp' });
    expect(h.events.filter((e) => e.type === 'visualization_update')).toHaveLength(3);
  });

  it('a packet that does not parse is dropped; heartbeats are not frames', () => {
    const h = withRecording();
    h.service.ingestStreamPacket(new Uint8Array([0x5a, 0xa5, 5, 0]));
    h.service.ingestStreamPacket(encodePacket({ uid: UID, flags: FLAG.HEARTBEAT }));
    expect(h.service.listDevices()).toEqual([]);
  });

  it('a host stop ends recordings as server_stopped', () => {
    const h = withRecording();
    h.service.setRecording(UID, true);
    h.service.ingestStreamPacket(encodePacket({ uid: UID, frameId: 1, matrix: [1] }));
    h.service.stop();
    const meta = JSON.parse([...h.sink.files].find(([p]) => p.endsWith('.meta.json'))![1]);
    expect(meta.recording.stop_reason).toBe('server_stopped');
  });
});

describe('a matrix changed from somewhere else', () => {
  const range = [0x02, 8, 1, 1, 0xd0, 0x07, 0, 0, 0, 0]; // uS, auto, 2000 mV
  const frame = (count: number, frameId: number, value = 0) =>
    encodePacket({ uid: UID, frameId, matrix: Array<number>(count).fill(value), imu: [1, 1, 1, 1, 1, 1, 1], extraTlv: range });

  it('keeps the frames, asks for one status, and records on in a new file', () => {
    const h = withRecording();
    h.service.ingestControlFrame({ type: 'status', device_uid: UID, payload: { system: { hardware_model: 'x' }, matrix_shape: { rows: 14, cols: 10 } } }, ADDR);
    h.service.setRecording(UID, true);
    const asked = () => h.transport.sent.filter(([, p]) => String(p.request_id).startsWith('matrix-')).map(([, p]) => p.command);
    h.service.ingestStreamPacket(frame(140, 1));
    expect(asked()).toEqual([]);
    for (let i = 2; i <= 4; i++) h.service.ingestStreamPacket(frame(154, i, i === 3 ? 2.5 : 0));
    expect(asked()).toEqual(['status']);
    h.clock.advance(11);
    h.service.ingestStreamPacket(frame(154, 5));
    expect(asked()).toEqual(['status', 'status']);
    h.service.setRecording(UID, false);
    const tables = [...h.sink.files].filter(([p]) => p.endsWith('.data.csv')).map(([, text]) => text.trim().split(/\r?\n/).map((line) => line.split(',')));
    expect(tables.map((rows) => [rows.length - 1, rows[0]!.filter((name) => name.startsWith('P')).length])).toEqual([[1, 140], [4, 154]]);
    expect(tables.every((rows) => rows.every((row) => row.length === rows[0]!.length))).toBe(true);
    const reasons = [...h.sink.files].filter(([p]) => p.endsWith('.meta.json')).map(([, text]) => JSON.parse(text).recording.stop_reason);
    expect(reasons).toEqual(['matrix_changed', 'user']);
  });
});

describe('Python float fidelity', () => {
  it('device JSON keeps 1.0 a float in the table (parsePyJson)', () => {
    const h = makeService();
    h.service.ingestControlDatagram(utf8Encode(`{"type":"status","device_uid":"${UID}","payload":{"calibration":{"fit_settings":{"k":1.0}},"n":2}}`), ADDR);
    const status = h.service.getDevice(UID)!.last_status as { calibration: { fit_settings: { k: unknown } }; n: unknown };
    expect(status.calibration.fit_settings.k).toBeInstanceOf(PyFloat);
    expect(status.n).toBe(2);
  });

  it('a chunked reply is joined with the same semantics', () => {
    const h = makeService();
    const reply = '{"ok":true,"cmd":"memory_status","message":"memory_status","data":{"frag":0.0}}';
    for (const [i, part] of [reply.slice(0, 30), reply.slice(30)].entries()) {
      h.service.ingestControlDatagram(utf8Encode(JSON.stringify({ type: 'result_chunk', device_uid: UID, request_id: 'r', chunk: i, chunks: 2, data: part })), ADDR);
    }
    const result = h.service.getDevice(UID)!.last_result as { data: { frag: unknown } };
    expect(result.data.frag).toBeInstanceOf(PyFloat);
  });
});
