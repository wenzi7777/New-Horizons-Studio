# studio-v2.31.0

**支援自適應讀出的每格狀態(韌體 v2.12.0-beta.2)。NH Studio、NH Pocket、headless 一起更新。**

## 新功能

- 解析 v2.0.F 自適應讀出的 `cell_status`:串流封包裡每一格的狀態(正常 / 低於解析度 / 超量程 / 無效)。錄製的樣本 CSV 在 `cell_codes` 後新增 `cell_status` 欄(每格 2 bits,打包後的十六進位;全部正常時留空),與 NH Desktop 錄的逐位元組相同。無效格的值不是量測值，分析時要排除。
- 認得新指令名 `set_readout`(與 `set_range` 相同)。
- 畫面上的無效格 / 超量程標示會在下一版加入。

## 相容性

- 在 v2.0.F 開啟自適應讀出之前，請先更新到這一版：舊版在不知道矩陣大小時可能無法解析帶有 `cell_status` 的封包。

搭配 New Horizons OS v2.12.0-beta.2、NH Desktop v1.31.0。
