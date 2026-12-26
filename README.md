# BR 13º Salário Calculator (`br-decimo-terceiro`)

**Live App**: https://peterkuo.github.io/br-decimo-terceiro/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable calculator for Brazil's **13th Salary (Décimo Terceiro Salário / CLT)** (`BR` region only). Computes the **1st instalment** (due by November 30, 50% gross with zero tax deductions), the **2nd instalment** (due by December 20, minus full progressive INSS and exclusive IRRF), and **months-worked proration** (`1–12 avos`).

> **Disclaimer**: For local estimation reference only — not official tax, labor, or legal advice. Models Brazilian 2026 rules (Portaria MPS/MF nº 13/2026 INSS with R$ 1,621 min wage / R$ 8,475.55 ceiling + Lei nº 15.270/2025 IRRF exemption up to R$ 5,000 and taper redutor up to R$ 7,350) and 2025 rules (Portaria MPS/MF nº 6/2025 + IRRF May–Dec 2025).

## Features

- **1st & 2nd Instalment Split**: Shows exact November 30 advance (50% of prorated gross, zero INSS/IRRF) and December 20 net balance (after full progressive INSS and exclusive IRRF).
- **Months-Worked Proration (1–12 avos)**: Adjust months worked in the year (each month with ≥ 15 days worked = 1/12).
- **Automatic IRRF Optimization**: Compares legal deductions (`INSS + R$ 189.59 × dependents`) against the monthly simplified discount (`R$ 607.20`) and applies the 2026 Lei nº 15.270/2025 redutor where applicable.
- **2026 / 2025 Table Switch in Help (`?`)**: Toggle between 2026 and 2025 INSS & IRRF tables inside the Help dialog.
- **100% Local & Offline**: All preferences and inputs stay in browser `localStorage` on your device. Zero tracking of inputs, zero runtime CDN dependencies.
- **Languages**: Supports Portuguese (`pt`) and English (`en`) UI per `(A)`-class region-specific rules (`BR`).

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/br-decimo-terceiro/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed app keeps a separate copy. Use **? → Check for updates and install** in the installed app to upgrade it.

With the page focused, use `Ctrl+S`, `⌘S`, or **? → Download offline HTML** to save a standalone single-file copy (`offline.html`) that works offline without a server.

For iPhone and iPad, use Safari's Share menu and **Add to Home Screen**. For Android phones and tablets, open Chrome's menu and choose **Install** or **Add to Home screen**.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
