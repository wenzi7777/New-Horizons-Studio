# studio-v2.32.0

**"Smart Vref" is now "auto range", a switch for the adaptive readout, and each cell's status on the heatmap. NH Studio, NH Pocket and headless all update.**

## Renamed

- The reading mode, status cards and hints say "auto range" instead of "smart Vref" (オートレンジ in Japanese, 自动量程 in Chinese). Nothing else changes.

## Adaptive readout switch

- In conductance, NH Studio's Vref section and NH Pocket's device page gain an "Adaptive readout" switch (the switch only changes the draft; Apply sends `set_readout`). It works with Vref set by hand and with auto range. It shows only with firmware v2.12 or later (v2.12.0-beta.2 for now, v2.0.F only).
- While it is on, NH Studio shows the frame period, the slowest frame, how often frames fell below the floor, the baseline reads and skips, and the invalid and over-range cells since boot.

## The heatmap marks each cell's status

- An invalid cell (no measurement in this frame) is grey with "—", never an old value; an over-range cell gets a red outline and "≥" before its value (a lower bound). Both the grid and profile dots, with a legend under the heatmap; NH Pocket's tap readout does the same.
- For the first few seconds after the adaptive readout is turned on, cells read "—" until the baselines fill.

With New Horizons OS v2.12.0-beta.2 and NH Desktop v1.32.0.
