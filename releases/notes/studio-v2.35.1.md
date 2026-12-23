# studio-v2.35.1

**修正:矩陣大小在別處改變後,Studio 收不到該設備的資料。**

## 矩陣大小

- 矩陣大小在 Studio 以外的地方改變時(例如直接對設備下指令),Studio 現在會繼續接收資料,並自動向設備查詢新的矩陣設定。
- 錄製中改變矩陣大小時,目前的錄製會結束,後續資料錄到新的錄製。一個 CSV 檔只會有一種欄數。

NH Studio headless 只更新版本號。NH Pocket 這次沒有新版本。

Companion releases: **New Horizons OS v2.12.0**, **New Horizons Desktop v1.35.1**.
