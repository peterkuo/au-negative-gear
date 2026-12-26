'use strict';

// (A)-class Australia-specific app: UI supports English (en) only.
// Unsupported primary browser languages fall back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "AU Negative Gearing & CGT",
    "regionBadge": "AU Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & ATO Rules",
    "close": "Close",
    "statusNegative": "Negatively Geared",
    "statusPositive": "Positively Geared",
    "statusNeutral": "Tax Neutral",
    "heroRefundLabel": "Est. annual tax refund",
    "heroExtraTaxLabel": "Est. extra annual tax",
    "heroNeutralLabel": "Est. annual tax impact",
    "perYear": "/ yr",
    "weeklyCostLabel": "After-tax out-of-pocket",
    "weeklySurplusLabel": "After-tax net surplus",
    "perWeek": "/ wk",
    "marginalLabel": "Marginal rate",
    "preTaxCashflowLabel": "Pre-tax cashflow",
    "salaryLabel": "Taxable salary / income (AUD/yr)",
    "rentLabel": "Weekly rent (AUD/wk)",
    "rentAnnualSuffix": "= A${amt} / yr (52 wks)",
    "interestLabel": "Annual loan interest (AUD/yr)",
    "expensesLabel": "Holding costs (rates, strata, PM)",
    "depreciationLabel": "Depreciation (Div 40/43, non-cash)",
    "bracketTitle": "ATO FY2025–26 Bracket Shift",
    "bracketBefore": "Salary",
    "bracketAfter": "With property",
    "bdGrossRent": "Annual rent",
    "bdTotalDed": "Total deductions",
    "bdTaxableNet": "Taxable rental net",
    "bdAfterTaxYr": "After-tax cashflow",
    "cgtTitle": "12-Month 50% CGT Discount Estimator",
    "heldOver12": "Held ≥ 12 months (50% discount)",
    "heldUnder12": "Held < 12 months (0% discount)",
    "purchaseLabel": "Purchase price (AUD)",
    "saleLabel": "Projected sale price (AUD)",
    "costsLabel": "Buying & selling costs (AUD)",
    "cgtGainLabel": "Total capital gain",
    "cgtTaxableLabel": "Taxable gain",
    "cgtBillLabel": "Est. CGT payable",
    "cgtNetLabel": "Net gain after CGT",
    "cgtCompareTitle": "12-month holding comparison",
    "cgtUnder12Tag": "< 12m (0% off)",
    "cgtOver12Tag": "≥ 12m (50% off)",
    "cgtSavingBanner": "Holding ≥ 12 months saves est. {saving} in CGT",
    "cgtLossBanner": "Capital loss — $0 CGT payable (losses carry forward only)",
    "cgtZeroBanner": "No capital gain — $0 CGT payable",
    "share": "Share result",
    "reset": "Reset",
    "shareCopied": "Summary copied to clipboard.",
    "shareFailed": "Unable to share or copy. Select text on screen to copy.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (Australia ATO FY2025–2026 Stage 3 rates & 50% CGT discount). Not official tax, legal, or financial advice.",
    "medicareHeading": "Medicare Levy (2%)",
    "medicareOn": "Include 2% Medicare Levy (Resident)",
    "medicareOff": "Exclude Medicare Levy (0%)",
    "medicareNote": "Uses ATO FY2025–26 Stage 3 brackets: 0% ($0–$18,200), 16% ($18,201–$45,000), 30% ($45,001–$135,000), 37% ($135,001–$190,000), 45% ($190,001+), plus optional 2% Medicare levy with standard low-income shade-in ($27,222–$34,027).",
    "regionHeading": "Applicable Region & Disclaimer (Australia / AU)",
    "regionNotice": "Built strictly for Australian resident individual investment property tax rules (AU). CGT assumes individual ownership under ITAA 1997 Div 115 (50% discount after 12 months; excludes main residence exemption, Div 43 cost-base clawback, foreign resident surcharge, and MLS). Confirm figures with a registered tax agent or the ATO.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "moreApps": "More apps by TaiOne ↗",
    "feedback": "Report issue / suggestion / wish",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online.",
    "summaryTemplate": "AU Negative Gearing & CGT (ATO FY2025–26)\nSalary: {salary} · Rent: {rent}/wk ({annualRent}/yr)\nInterest: {interest}/yr · Expenses: {expenses}/yr · Deprec.: {deprec}/yr\nTaxable rental net: {rentalNet} · Est. tax impact: {taxImpact}/yr\nAfter-tax cashflow: {afterTaxYr}/yr ({afterTaxWk}/wk)\nCGT ({holding}): Gain {gain} → Est. CGT {cgt} (50% discount saves {saving})"
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
