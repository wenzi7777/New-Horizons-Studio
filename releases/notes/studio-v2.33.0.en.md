# studio-v2.33.0

**Auto range and the adaptive readout become one choice; a 50 mV Vref floor. NH Studio, NH Pocket and headless update together.**

## Auto range

- The third reading mode is now called **Auto range**, and its hint lists what it turns on: conductance (µS) output, Vref chosen by the device, same-frame re-reads (HDR) for the few columns that would clip, and the adaptive readout (each row's baseline re-measured in the background at every Vref in use, Vref dither, the ADC's local slope, a status per cell).
- With auto range the adaptive readout is always on and its switch is gone; NH Studio shows only its status. Switching to auto range also sends `adaptive: true`, so firmware before beta.7 turns it on as well.
- The adaptive readout on its own (conductance, fixed Vref) is now shown only in the device's developer mode; a device that already has it on still shows the switch, so it can be turned off.

## 50 mV Vref floor

- NH Studio's Vref slider and Vref sweep now start at 50 mV instead of 100 mV, for firmware v2.12.0-beta.7. Older firmware refuses anything below 100 mV by itself.

With New Horizons OS v2.12.0-beta.7 and NH Desktop v1.33.0.
