# studio-v2.31.0

**Per-cell status of the adaptive readout (firmware v2.12.0-beta.2). NH Studio, NH Pocket and headless all update.**

## New

- Parses the v2.0.F adaptive readout's `cell_status`: each cell's status in a stream packet (ok / under / over / invalid). Recorded sample CSVs gain a `cell_status` column after `cell_codes` (2 bits a cell, packed, in hex; empty when every cell is ok), byte for byte as NH Desktop records it. An invalid cell's value is no measurement; leave it out of any analysis.
- Knows the new command name `set_readout` (the same as `set_range`).
- Marking invalid / over cells on screen comes in the next release.

## Compatibility

- Update to this release before turning the adaptive readout on: older ones may fail to parse packets carrying `cell_status` when they do not know the matrix shape.

With New Horizons OS v2.12.0-beta.2 and NH Desktop v1.31.0.
