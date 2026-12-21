---
name: brand-avoidance-record-edit
description: Edit authorized brand-avoidance source records after targets and evidence are selected. Read AGENTS.md first. Never edit generated site data, run broad discovery, commit, push, or bypass the complete verification handoff.
---

# Brand Avoidance Record Edit

## Authority And Boundary

先讀專案根目錄 `AGENTS.md`；入庫授權、重大人物指控例外、個人判斷與客觀定性、證據保存、稅籍資料禁令及驗證門檻全部以該檔為準。本技能只執行已授權對象的來源編輯，不另定狀態／信心規則。

不作廣泛主動探索。來源不足時只核對當前精確對象必要的身分與事實，否則回報 needs evidence。只要求分析／查證不等於入庫授權；探索報告也不是授權。

只改本次必要來源：`data/records/*.mjs`、經授權證據與 AGENTS 要求的公開證據清單／本地筆記。不手改 `_site/`、匹配核心、編譯器或契約，不建立 query blocklist、另一套來源表、排序相容表或舊格式輸出器；需要程式修正則交回主代理另行切分。不執行發布、不提交、不推送。

## Source Model

- 唯一紀錄來源：`data/records/*.mjs`；既有實體優先補同一筆。
- 先讀 `docs/record-authoring.md` 的單筆及拆群範例。正式來源不用覆寫表；編譯器只去掉字面完全重複的搜尋值，保留不同拼法。新增模組必須匯出 records，在 `data/records/index.mjs` 匯入並展開一次，確認 `compileRecords()` 真的讀到每個 ID。
- 公開證據核准來源：`data/public-evidence.json`，依 AGENTS 審核路徑、公開範圍及 SHA-256。
- 產物由 verify-publish 的 build 生成；不讀退役全集補資料，也不執行舊 merge／gen。

## Editing Steps

1. 先讀 `git status --short --branch` 與相關既有異動；保留不屬本任務的修改及未追蹤檔。以 rg 搜 `data/records/`，再以 compileRecords 與共用精準比對確認既有實體、同名與最小適用範圍。
2. 用 apply_patch 修改適當領域來源。保留 id、name、aliases、必要 identifiers、country、categories、avoidReasons、confidence、status、summary、sources、aiNotes 及需要的 lastReviewed／短期警示日期與原因；不為改技術格式重判既有風險。
3. name／aliases／identifiers 只放本體與穩定識別。填完整帳號、裸條碼或批號，保留有意義的 @、網址及跨字頭拼法。不要重複正式名稱。理由、平台標籤、事件、泛稱、關係人不作鍵；台灣公司稅籍號碼連來源備註也不存。
4. summary 寫明收錄理由與範圍，aiNotes 與 sources.note 保留不可推論的部分。來源可見事實、使用者主觀理由、外部事實／法律定性分開；單一 SKU／分店不擴大為全品牌。
5. 依 AGENTS 保存證據雜湊、核准公開清單與必要筆記。身份橋接不自動證明爭議，未核准或無法歸屬的重大人物指控不發布。
6. categories 首項選本體，細項限本對象；不要手填 primaryCategory 或 tags。拆群逐一分配分類、來源及範圍，勿由母品牌推斷子品牌、由人物案件推斷公司責任。不同事件保留各自 ID／來源；eventTitle 放事件，relations 寫關聯角色與限制，兩者不會繼承或索引。
7. 警示用 `npm run reviews` 查到期及缺來源。查不到結果保留個人偏好與原期限，明列待核。來源需 title、url、date、note，來源不公開用空 url，不能虛構查核日期或用母卡資料補空白。
8. 比對原始與編譯結果：新增／更新的每個 ID、來源、類別、日期及實際命中欄位。用 matchRecords 精準查 SKU、帳號、別名；負查關係人不回本 ID，另用 partial 看候選。不是只跑 grep 或確認有任意結果。

## Handoff

將本次 recordId、所有修改檔、正查名稱／別名／識別碼、負查與排除範圍、partial 候選、證據 SHA-256／公開核准情形及未解問題交給 `brand-avoidance-verify-publish`。

編輯成功不是驗證通過；必須由 verify-publish 完整執行 AGENTS 新 gate，不能只做局部語法檢查。繁體中文回報來源改動與待驗證項目，不宣稱已提交、已上線或外部 reader 已同步。
