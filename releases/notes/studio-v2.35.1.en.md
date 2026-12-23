# studio-v2.35.1

**Fixed: Studio lost a device's data after its matrix size was changed elsewhere.**

## Matrix size

- When the matrix size is changed outside Studio (for example by a command sent straight to the device), Studio now keeps receiving the data and asks the device for its new matrix settings by itself.
- If the matrix size changes during a recording, that recording ends and the data that follows goes into a new one. A CSV file always has one number of columns.

NH Studio headless only gets the new version number. There is no new NH Pocket this time.

Companion releases: **New Horizons OS v2.12.0**, **New Horizons Desktop v1.35.1**.
