# studio-v2.34.0

**A simpler reading-mode card, column series resistance, battery resync. NH Studio, NH Pocket and headless are updated together.**

## A simpler reading-mode card (NH Studio)

- The three tiles at the top are now: reading mode, Vref, calibration (rows measured).
- Under the reading mode there is one summary line; the full description is under "What this mode turns on". In auto range the Vref section is a single line: "Chosen by the device: X mV now".
- "Advanced settings" is reorganized: **Reading corrections** (leak compensation, column series resistance, HDR and the adaptive readout in one form, one Apply, with Revert), **Rfb measurement** (the per-row table folded one level further), **Vref ceiling**, and **Diagnostics and tools** (status counters, calibration switch, Vref sweep). Every setting that could be adjusted before still can.
- NH Pocket's reading-mode description is also a one-line summary now.

## Column series resistance (firmware v2.12.0-beta.8)

- NH Studio has a new "Column series resistance" field (0–200 Ω, with a "Default (25 Ω)" button). The column driver's on-resistance sits in series with every cell and the calibration network cannot see it; the firmware takes it off conductance readings. Older firmware that does not report it shows no field.

## Battery resync

- NH Studio: "Resync battery level" moved to the battery card's header and is always available (it used to appear only when the battery was not recognized).
- NH Pocket: a new "Resync battery level" row under the battery on the device screen. Use it when the level does not update right after a battery swap.

Works with New Horizons OS v2.12.0-beta.8 and NH Desktop v1.34.0.
