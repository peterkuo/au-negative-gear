# au-negative-gear 專案交接

## 專案定位與地區標記
- **產品名稱**：AU Negative Gearing & CGT（澳洲房產負扣稅與 CGT 折扣）
- **Slug / Repo**：`au-negative-gear` / 待 `peterkuo/au-negative-gear` 建倉
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`AU`**（Australia），公開清單 `webApps` 投遞標記為 `data-region="AU"`。
- **語系政策**：依產線 Beta 規格，產品內文 UI 支援 `en`（不支援之首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附澳洲地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-negative-gear --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-negative-gear
```

## GitHub 儲存庫、Pages 與發布狀態（GH 單線解耦）
- **目前狀態**：已完成本機開發、全套驗收、乾淨本機 `git commit`（`main` 分支）與 Local 清單登記（`catalog.mjs`）。
- **待辦交接**：**待 GH 發布員統一建倉、推送、啟用 Pages（`main` `/` 根目錄、HTTPS 強制）並投遞 `directory-queue`（標註 `data-region="AU"`、`Beta` 標籤）**。
- **預計正式網址**：`https://peterkuo.github.io/au-negative-gear/`

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `180/192/512` PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步建置零 CDN `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（ATO FY2025–26 Stage 3 分段計算、Medicare Levy 漸進與切換、跨級距負扣稅、正扣稅、滿 12 個月 50% CGT 折扣與資本虧損邊界、`en` 回退、18 語 `directory-names.json`、雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs au-negative-gear --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs au-negative-gear`：PASS（5/5 gates）
- 無頭 Edge 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`file://offline.html`、薪資預設／CGT 持有期／Share／Reset+Undo／`?` 彈窗 Medicare 切換與 `#moreApps` 檢查）：ALL PASS（0 溢位、0 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據：ATO FY2025–2026 Stage 3 澳洲稅務居民個人邊際稅率（`$0–$18,200: 0%`、`$18,201–$45,000: 16%`、`$45,001–$135,000: 30%`、`$135,001–$190,000: 37%`、`$190,001+: 45%`）、2% Medicare Levy（含單身低收入漸進門檻 `$27,222–$34,027`）與 ITAA 1997 Div 115 滿 12 個月 50% CGT 折扣。

## 已知限制與下一步
- 不包含自住房豁免（Main Residence Exemption）、Div 43 折舊扣減資本利得成本基礎回補（Cost Base Clawback）、外國稅務居民附加費與 Medicare Levy Surcharge（MLS）。
- 待 GH 發布員完成首次公開上線；日後轉正（移除 `Beta`）前須補齊全 18 語系 UI 與 5 角色黑盒假人驗貨（Persona QA）。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T19:33:10.529Z
- **GitHub 儲存庫**：https://github.com/peterkuo/au-negative-gear（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/au-negative-gear/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs au-negative-gear --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
