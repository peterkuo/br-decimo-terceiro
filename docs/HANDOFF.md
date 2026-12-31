# br-decimo-terceiro 接手紀錄

## 專案定位與地區標記
- **產品名稱**：BR 13º Salário Calculator（中文：巴西 13 薪上下期淨額）
- **Slug / Repo**：`br-decimo-terceiro` / `peterkuo/br-decimo-terceiro`（待 GH 發布員統一建倉）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`BR`**（公開清單 `webApps` 標記 `data-region="BR"`）。
- **語系政策**：依 `webapp-kit/languages.md` 與產線規範，產品內文 UI 僅提供 `pt` + `en`（其餘語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並註明適用巴西（Brazil / BR）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，僅保留 `#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）精確白名單連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-decimo-terceiro --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-decimo-terceiro
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **狀態**：**本機開發與驗收完成，待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**（依 GH 單線發布解耦規則，本對話不執行 `gh repo create` 或 `git push`）。
- **預定公開設定**：`peterkuo/br-decimo-terceiro`（Public，主分支 `main` `/` 根目錄部署 Pages，正式網址 `https://peterkuo.github.io/br-decimo-terceiro/`，公開清單標記 `data-region="BR"` 與 `Beta` 標籤）。
- **Local 測試清單**：已透過 `catalog.mjs --add br-decimo-terceiro "BR 13º Salário Calculator"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`v001`，產出零 CDN `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 2025/2026 INSS 累進四級、Lei 15.270 IRRF 免稅與遞減減免器、1–12 avos 比例、撫養人扣除、零薪邊界、`(A)` 類 `pt`+`en` 語系回退、18 語系 `directory-names.json`、離線雙導流白名單與 SW 一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs br-decimo-terceiro --strict`：PASS（`0 error(s), 0 warn(s)`）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs br-decimo-terceiro`（於 `concurrency-gate` 槽位保護下執行）：PASS（`5/5 gates`）
- 無頭 Edge CDP 深度互動與 Hit-Test（`1280x800` 與 `390x844`、`en`/`pt`、`file://offline.html`、薪資增減 / `?` 說明彈窗 `#share` 與 `#moreApps` 連結 / `2025` 切換 / Reset+Undo）：ALL PASS（`0` 水平溢位、`0` 遮擋、手機按鈕全數 ≥ 44×44px）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規與常數依據：
  - **13º Salário（第 13 個月薪資上下期制度）**：Lei nº 4.090/1962（滿 15 日即計 1/12 avos）與 Lei nº 4.749/1965（11/30 前發放第 1 期 50% 毛額無扣繳，12/20 前發放第 2 期並全額扣繳 INSS 與專屬 IRRF）。
  - **2026 基準（預設）**：Portaria Interministerial MPS/MF nº 13/2026（基本工資 R$ 1.621,00、INSS 累進四級 7.5%/9%/12%/14%、上限 R$ 8.475,55、最高扣繳 R$ 988,09）與 Lei nº 15.270/2025（IRRF 累進表搭配簡化扣除 R$ 607,20 或法定扣除 R$ 189,59/撫養人，加上 13º 專屬減免 Redutor：毛額 ≤ R$ 5.000 全免、R$ 5.000,01–R$ 7.350 線性遞減）。
  - **2025 基準（可於「？」切換）**：Portaria MPS/MF nº 6/2025（基本工資 R$ 1.518,00、上限 R$ 8.157,41、最高 R$ 951,63）與 2025 年 5–12 月 IRRF 累進表（MP 1.294/2025，無 Lei 15.270 減免）。

## 已知限制與下一步
- 實務薪資若含浮動加班費／佣金平均（médias de horas extras / comissões）、法院裁定扶養費（pensão alimentícia）或特殊工會條款，會與標準 CLT 月薪試算略有差異。
- 待 GH 發布員統一建倉推送並投遞 `directory-queue`（標註 `data-region="BR"` 與 `Beta`）；日後轉正前須通過 5 角色黑盒假人驗貨（Persona QA）並依正式版規範評估補齊 18 語系。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:44:25.201Z
- **GitHub 儲存庫**：https://github.com/peterkuo/br-decimo-terceiro（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/br-decimo-terceiro/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs br-decimo-terceiro --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。

## v003 本機候選

phase6 BR-DECIMO-TERCEIRO-P1-001 salary 與 salaryRange 以合法欄位值對齊，維持原步距 50，原例 35000 往左一步及反向、上下界與恢復。 未改公式。未提交、發布或獨立驗收。

## 本機交接

phase9 T4 v003 本機靜態增量。0 錯誤、9 警告 → 0 錯誤、2 警告。LAW_META、複核期限缺完整適用起訖、原始複核日及官方依據，兩項保留待查。 Chrome 桌機與手機尺寸、網頁與離線證據見 _codex-review/lifecycle-20261229/phase9/T4/br-decimo-terceiro.json。未提交、發布或獨立驗收。

## v003 A 軌 `calculator-kit` 同位取代紀錄（2027-01-01）

- **R0 雙核確認**：`node tools/check-law-spec.mjs br-decimo-terceiro --require-r0-verified` → `ok: true`（`R0-VERIFIED`，2 官方來源、5 獨立手算、2 筆稽核紀錄）。
- **單引擎換代**：由 `tools/calculator-kit/descriptor.json`＋`tools/oracles/index.json` 編譯產出 `calc-kit.js`、`calc-descriptor.js`、lockfile、runtime、R230 `batch-profile.json`／`batch-probes.mjs`（共 16 檔，100% 位元組一致）。`calc.js` 改為零重複常數之單引擎轉接層，完整導出 `LAW_META`（`reviewDue: 2027-01-15`）與相容 `DecimoCalc` API（含 `brDecimoTerceiroCalc`）。
- **Parity Matrix（零功能閹割）**：
  - 身分／PWA（`br-decimo-terceiro`、`scope: "./"`、`start_url: "./"`、`data-region="BR"`、`v003 · Beta by TaiOne`）：`preserved`
  - 2026 / 2025 雙年度 INSS 累進四級與 IRRF 累進／簡化扣除（R$ 607,20）vs 法定扣除（INSS＋R$ 189,59/撫養人）擇優與 Lei 15.270 Redutor：`preserved`（改用 exact BigInt `HALF_UP`）
  - 9 筆舊版 JS 浮點 ULP 捨入誤差（月薪 > R$ 570k，如 `571989.58` × 9/12 原 `428992.18` → 正確 `428992.19`）：`corrected`
  - 按月比例（1–12 avos）、純內聯 SVG 四色堆疊條、複製摘要、Reset + Undo Toast、語系 `pt`/`en`、`#language`/`#share`/`#moreApps` 位置、`syncAmountRange`（`BR-DECIMO-TERCEIRO-P1-001`）：`preserved`
  - `LAW_META.reviewDue`（`2027-01-15`）非阻擋警示條 `#reviewNotice`：`improved`
  - 儲存鍵 `br-decimo-terceiro.state.v1` → `br-decimo-terceiro.state.v2` 無損遷移、保留毀損／未來版本 `v2`、雙向回退鏡像：`improved`
- **開放證據備註（R274）**：`BR.IRRF.rounding.2026`（`tax-BR-law`）目前仍保留「分項 `HALF_UP` vs 末捨」待官方明文確認；本次依現行 `br-decimo-terceiro` 既有語意忠實轉為 exact BigInt（未擅改規則、未修改 `webapp-kit`）。
- **三方對拍、變形、突變與遷移演練**：
  - 10,000 組三方對拍（舊引擎 × 新引擎 × 獨立純 BigInt Oracle）：`9,991` 雙引擎完全一致、`9` 筆舊版 IEEE-754 ULP 誤差由新引擎修正、`10,000/10,000` 通過獨立 Oracle、`50,000/50,000` 守恆性質全過、`0` 退步、`0` 未決差異。
  - 單調性變形測試：PASS；9/9 故意破壞突變攔截：PASS；`v1 <-> v2` 雙向回退與毀損/未來版本保留演練：PASS。
- **全套閘門結果**：
  - `node tools/prepare-preview.mjs`：`Preview v003`（`offline.html` 已重建同步）
  - `node --test tools/verify.mjs`：**22/22 PASS**
  - `node tools/verify-calc-app.mjs br-decimo-terceiro --require-law-spec --smoke`：**ok: true**（`oracleCount: 17`、`r230Checks: 7`、`stability-lint --strict`: **0 error(s), 0 warn(s), 1 info**、`stability-smoke`: **8/8 gates**）
- **雙端截圖自評（評審團 2.1，Chrome 隔離無頭實拍，0 console/page errors）**：
  - 桌機 `1280×800`：零溢位、頂列 `44px`、`#language`/`#share`/`#moreApps` 歸位彈窗、2025/2026 切換正常（`R$ 4.483,61` ↔ `R$ 4.738,02`）、`35000` 滑桿錨點往返與 Reset+Undo 正常、即時 `v1 -> v2` 遷移正常（`R$ 3.631,40`）。
  - 手機 `390×844`（`pt` 及 `file://offline.html`）：頂列 `44px`（≤ 56px）、零水平溢位、按鈕全數 ≥ 44×44px、首屏完整呈現淨額＋兩期實領＋三大輸入。
  - **綜合自評分**：**93 / 100（0 P0 / 0 P1，含 R203 最短路徑，優於前次 91/100）**；輕微已知點：桌機 `1280×800` 下方明細四格在 `800px` 折線下約 170px，以及 UI 顯示百分比 `.toFixed(1)` 在 `13.85%` 呈 `13.8%`（引擎內部 `1385` 正確）。
- **發布狀態**：`v003` 已完成本機提交、`git push origin main` 與 `publish-app.mjs br-decimo-terceiro --sync --queue` 投遞 `directory-queue`。
