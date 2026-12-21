# 獨立對象紀錄

一筆 record 表達一個可辨識的收錄對象及其適用範圍。人物、不同品牌、不同商品 SKU 各有獨立紀錄；同一人的本名、藝名、英文名及繁簡變體，或同一品牌的名稱變體仍放 aliases。品牌及其單一營運公司的名稱橋接可留同筆，不因名稱不同便自動視為另一個避開對象。

```text
來源檔
|-- 單一對象 record()
`-- 共用背景 splitRecord()
    |-- 明列成員 A：自己的名稱、別名、識別、摘要
    `-- 明列成員 B：自己的名稱、別名、識別、摘要
        |
        v
    compileRecords()
        |
        v
    獨立完整 JSON / HTML -> 名稱目錄與查詢索引
```

`splitRecord(group, members)` 只是來源去重工具，不是新的編譯入口或公開群組格式。展開後的紀錄與普通 record 相同，原群組不另輸出；外部 reader 不需懂群組或另抓一份名冊。

- 成員必須明列 `name` 與限自身的 `summary`；不能由 aliases 自動猜成員、按斜線切名字或依姓名碰撞合併。
- 成員 `aliases`、`identifiers` 預設空，絕不繼承整組查詢鍵。相同人物的名稱變體須明確分配給該人。
- `id` 可明示；否則由原群組 ID 與成員名稱的 Unicode code points 組成，不依名冊順序。改名時應明示既有 ID，避免不必要的 ID 變動。
- 其他共同欄位沿用 group；異質的 `sources`、`avoidReasons`、`country`、`status`、`confidence`、`aiNotes`、期限等須逐成員覆寫。共用來源不等於每位都發表同一言論、負有同一責任、受同一制裁或有同一罪名。
- 歷史查核日期、觀察中／個人避開、特定區域授權、少數持股／待完成交易及 SKU／批號限制均須保留。只整理資料不重設 `lastReviewed`。
- 編輯來源本身，不新增覆寫表。新模組須 `export const records = [...]` 並於 `data/records/index.mjs` 匯入、展開一次；驗證器檢查物件歸屬、漏登與重複登錄。禁止用舊產物補資料。

## 入庫範例

以下是虛構欄位片段，請以實際對象、日期及來源取代。真實偏好可只記使用者指定，不編造公開來源。網路來源須標明網址、出處、日期與支持範圍。

```js
record({
  id: "example-orange-300ml", name: "示例甲 鮮榨柳橙汁 300mL",
  aliases: ["示例甲柳橙汁300毫升"], identifiers: ["EXAMPLE-A300"],
  country: "", categories: ["食品飲料", "果汁"], avoidReasons: ["使用者指定"],
  status: "personal", confidence: "low", lastReviewed: "2026-12-21",
  eventTitle: "包裝標示核對",
  relations: ["委製方僅依該瓶背標辨識，非品牌別名。"],
  summary: "個人避買僅本容量，不能推定其他產品來源。",
  sources: [source("使用者指定", "", "2026-12-21", "僅支持個人選擇。")],
  aiNotes: "原料批次待核；不擴及委製方或其他 SKU。",
})
```

用 `matchRecords(compileRecords(), query)` 核對完整品名、別名、EXAMPLE-A300 命中同 ID；鮮榨柳橙汁、委製方及事件名不得命中該 ID。部分字查詢明示 `{ mode: "partial" }`，只列候選。實例：查田方倫不靠李柏毅命中，巧克熊不靠油商命中。保留完整帳號和不同字頭，如 Cheap、鄭才暐、@cheapaoe。

分類先寫本體再寫細項。編譯結果的 primaryCategory 來自 `data/classify-record.mjs`，tags 保留細項與明確導覽標籤；不手填衍生值。司法與政黨分類需本筆來源支持，不能把採購質疑當成司法案件。

拆群時可在成員直接填 categories；較大的異質群組也可在傳入 splitRecord 的 group 使用以下欄位（兩者勿重複指定同一成員）：

```js
categories: [],
memberCategories: [
  [["食品飲料", "米果"], ["示例米餅"]],
  [["清潔用品"], ["示例洗劑"]],
],
```

分配只限本組內唯一的成員名。空的共同分類要求全員明列；同名者分開寫、各給固定 ID。eventTitle、relations 不由群組繼承。保留其他人的原始來源，不把其他人的指控分配到共同欄位。

## 複查

`npm run reviews` 預設台北今日，也可用 `npm run reviews -- 2026-12-21` 重現指定日。due、historical、missingSource 可重疊，不能相加當總數。保留原始個人偏好、原批號、期限與來源；只補查部分資料時註明核對範圍，未結事項維持到期待核。不得挪用其他成員的來源來消除缺口。

完成後依 AGENTS 的完整 gate 驗證，並補名稱／別名／識別正查及其他成員、母品牌、事件理由詞等範圍負查。目錄與索引必須能直接到達每筆完整紀錄，不把同一別名數量當成新增人物數。
