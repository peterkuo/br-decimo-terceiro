# br-decimo-terceiro 專案知識庫

> 最後壓縮日期：2026-12-27
> 本檔為 `br-decimo-terceiro` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後建議 ≤ 150 行）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

（目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

### 專案願景與「為什麼要做」
- 讓巴西 CLT 受僱者一眼看清 13º Salário 兩期實領金額的巨大落差（11 月第 1 期拿足 50% 毛額不扣稅，12 月第 2 期須扣掉全年 13º 的全額 INSS 與專屬 IRRF），並支援到職未滿一年按月數比例（1–12 avos）試算。

### 🏛️ 不可動憲法原則
- **(A) 類硬地區限定 (`BR`)**：僅針對巴西（BR）CLT 第 13 薪與聯邦 INSS／IRRF 稅制設計，公開清單標記 `data-region="BR"`。
- **語系規則**：Beta 期產品內文 UI 僅維護 `pt`（目標國母語）＋ `en`（英文），其餘語系自動回退 `en`；公開清單 `tools/directory-names.json` 維持全 18 語系。
- **雙導流與極簡品味**：`#moreApps` 僅置於「？」底部 `#feedback` 旁；`#share` 依 R053 置於「？」頂端，守住主頁極簡。
- **100% 本機試算＋明確免責**：所有薪資與撫養人輸入只存本機 `localStorage`，零上傳、零外部 CDN，並在主畫面結果區與「？」頁面明示免責與 2025–2026 官方常數來源。

### 🗣️ 真人關鍵原話摘錄
- `2026-12-27`：「Brazil 13th salary 1st instalment (Nov, 50% gross) and 2nd instalment (Dec, minus full INSS & IRRF) with months-worked proration」

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-27`｜2026 年 Lei nº 15.270/2025 對 13º Salário 的實務影響｜2026 年新制透過「稅額減免器（Redutor）」讓應稅 13º 毛額 ≤ R$ 5.000 者 IRRF 實質歸零、R$ 5.000,01–R$ 7.350 線性遞減，且同樣適用於 13º 的專屬分離課稅（tributação exclusiva na fonte，art. 3º-A § 3º）；同時對照組（INSS＋撫養人 R$ 189,59 vs 簡化扣除 R$ 607,20）仍自動擇優套用。｜於「？」提供 `2026`（預設）與 `2025` 兩套官方常數切換，兼顧今年計算與去年對帳。
- `2026-12-27`｜離線封存白名單與儲存限制｜`tools/history.mjs` 的 `fixedHTML` 嚴格禁止任何未列白名單的 `href`/`src`（含 SVG `<use href>`），並僅允許 `localStorage.getItem/setItem/removeItem`。｜所有圖表採用純內聯 SVG（無 `href`），雙導流 `#moreApps` 與 `#feedback` 皆納入 `offline.html` 白名單。

## ⭐ 第三層：核心決策與踩坑解法

### 關鍵決策
- `2026-12-27`｜第 1 期採標準 50% 毛額計算、第 2 期吸收全額 INSS 與 IRRF｜符合巴西 Lei nº 4.749/1965 實務，並以純內聯 SVG 堆疊長條圖視覺化呈現 1ª Parcela、2ª Parcela、INSS 與 IRRF 佔比。

## 📥 第四層：近期討論收件區（待壓縮）

（目前無）
