# AU Negative Gearing & CGT (`au-negative-gear`)

**Live App**: https://peterkuo.github.io/au-negative-gear/ · **Public Directory**: https://peterkuo.github.io/webApps/

A 100% client-side, offline-capable estimator for Australian investment property owners (`AU` region only). Models **Negative Gearing** tax refunds across **ATO FY2025–2026 Stage 3** progressive marginal tax brackets (including optional 2% Medicare levy) alongside the **12-month 50% Capital Gains Tax (CGT) discount** estimator.

> **Disclaimer**: For local estimation reference only — not official tax, legal, or financial advice. Calculations use ATO FY2025–2026 resident individual tax brackets (`$18.2k / $45k / $135k / $190k`), 2% Medicare levy with standard low-income shade-in, and ITAA 1997 Div 115 50% CGT discount rules.

## Features

- **Negative Gearing & Weekly Out-of-Pocket Estimator**: Enter taxable salary, weekly rent (52-week annualised), loan interest, holding expenses (council rates, strata, property management), and non-cash depreciation (Div 40/43) to see exact bracket-aware tax refunds and net weekly after-tax holding cost.
- **ATO FY2025–26 Bracket Shift Bar**: Pure SVG visual showing how property deductions shift taxable income across ATO Stage 3 marginal brackets.
- **12-Month 50% CGT Discount Comparison**: Compare CGT payable when holding `< 12 months` (0% discount) vs. `≥ 12 months` (50% discount) stacked on top of sale-year taxable income.
- **100% Local & Offline**: All inputs and settings stay in browser `localStorage` on your device. Zero runtime CDN dependencies, zero input tracking.
- **Languages**: English (`en`) UI per `(A)`-class region-specific Beta rules (`AU`), with full 18-language directory metadata.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/au-negative-gear/`. The request uses a fixed title and a random cache buster. It excludes URL parameters, fragments, user input, and actions. Local previews, offline launches, and downloaded files skip counting.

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
