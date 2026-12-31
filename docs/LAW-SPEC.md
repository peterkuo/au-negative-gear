# LAW-SPEC: Australia Negative Gearing & FY 2026–27 Resident Tax Offset (`au-negative-gear`)

## 1. Metadata & Effective Window
- **App Slug**: `au-negative-gear`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Income Tax Assessment Act 1997 — FY 2026–27 Resident Marginal Tax Rates (15%/30%/37%/45% + optional 2% Medicare Levy) & Net Rental Loss Offset for Eligible/Grandfathered Properties
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); exact integer AUD cents, rounded half-up to 2 decimal places (`HALF_UP`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Individual Income Tax Rates for Australian Residents (FY 2026–27: 15% Lowest Bracket) | https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents |
| S2 | Australian Taxation Office (ATO) | Rental Properties & Negative Gearing Deductions (Grandfathered & New-Build Rules) | https://www.ato.gov.au/individuals-and-families/investments-and-assets/residential-rental-properties |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `otherTaxableIncomeAud` | money | `0.00..10000000.00` (ungrouped, ≤2dp) | `120000.00` | Annual salary / other assessable income before rental loss offset. |
| `grossRentAud` | money | `0.00..5000000.00` (ungrouped, ≤2dp) | `30000.00` | Annual gross rental income. |
| `deductibleExpensesAud` | money | `0.00..5000000.00` (ungrouped, ≤2dp) | `45000.00` | Annual deductible interest, council rates, insurance, management, and depreciation. |
| `includeMedicareLevy` | enum | `1` (Resident +2% Medicare Levy), `0` (Exclude 0%) | `1` | Toggle 2% Resident Medicare Levy (default `1` per S1). |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **FY 2026–27 Resident Tax Brackets (excl. 2% Medicare Levy, S1)**:
   - `$0–$18,200`: `0%`
   - `$18,201–$45,000`: **`15%`** (enacted reduction from 16% in FY 2025–26)
   - `$45,001–$135,000`: `$4,020 + 30%` over `$45,000`
   - `$135,001–$190,000`: `$31,020 + 37%` over `$135,000`
   - `> $190,000`: `$51,370 + 45%` over `$190,000`
2. **Negative Gearing Tax Saving (Eligible/Grandfathered Property, S2)**:
   - `netRentalAud = grossRentAud - deductibleExpensesAud` (negative = rental loss; positive = net rental profit).
   - `taxableWithPropertyAud = max(0, otherTaxableIncomeAud + netRentalAud)`.
   - `medicareRate = includeMedicareLevy == "1" ? 0.02 : 0`.
   - `taxSavingAud = totalTax(otherTaxableIncomeAud) - totalTax(taxableWithPropertyAud)`.
   - `afterTaxCashflowAud = netRentalAud + taxSavingAud`.

### 3.3 Exact Calculation Algorithm
```text
netRentalAud = grossRentAud - deductibleExpensesAud
taxableWithPropertyAud = max(0, otherTaxableIncomeAud + netRentalAud)
incomeTaxBeforeAud = auTax2026_27(otherTaxableIncomeAud)
medicareBeforeAud = includeMedicareLevy == "1" ? roundHalfUp(otherTaxableIncomeAud * 2 / 100) : 0
totalTaxBeforeAud = incomeTaxBeforeAud + medicareBeforeAud
incomeTaxAfterAud = auTax2026_27(taxableWithPropertyAud)
medicareAfterAud = includeMedicareLevy == "1" ? roundHalfUp(taxableWithPropertyAud * 2 / 100) : 0
totalTaxAfterAud = incomeTaxAfterAud + medicareAfterAud
taxSavingAud = totalTaxBeforeAud - totalTaxAfterAud
afterTaxCashflowAud = netRentalAud + taxSavingAud
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Income A$120k, Net loss -A$15k in 30%+2% bracket -> tax saving 15k × 32% = A$4,800)**: `otherTaxableIncomeAud=120000.00, grossRentAud=30000.00, deductibleExpensesAud=45000.00, includeMedicareLevy=1 -> netRentalAud=-15000.00, taxableWithPropertyAud=105000.00, totalTaxBeforeAud=28920.00, totalTaxAfterAud=24120.00, taxSavingAud=4800.00` (S1, S2).
2. **Case 2 (Income A$180k, Net loss -A$20k in 37%+2% bracket -> tax saving 20k × 39% = A$7,800)**: `otherTaxableIncomeAud=180000.00, grossRentAud=25000.00, deductibleExpensesAud=45000.00, includeMedicareLevy=1 -> netRentalAud=-20000.00, taxableWithPropertyAud=160000.00, totalTaxBeforeAud=51270.00, totalTaxAfterAud=43470.00, taxSavingAud=7800.00` (S1).
3. **Case 3 (Income A$220k, Net loss -A$20k in 45%+2% bracket -> tax saving 20k × 47% = A$9,400)**: `otherTaxableIncomeAud=220000.00, grossRentAud=30000.00, deductibleExpensesAud=50000.00, includeMedicareLevy=1 -> netRentalAud=-20000.00, taxableWithPropertyAud=200000.00, totalTaxBeforeAud=69270.00, totalTaxAfterAud=59870.00, taxSavingAud=9400.00` (S1).
4. **Case 4 (FY 2026–27 15% bracket: Income A$40k, Net loss -A$10k -> 10k × (15%+2%) = A$1,700)**: `otherTaxableIncomeAud=40000.00, grossRentAud=20000.00, deductibleExpensesAud=30000.00, includeMedicareLevy=1 -> netRentalAud=-10000.00, taxableWithPropertyAud=30000.00, totalTaxBeforeAud=4070.00, totalTaxAfterAud=2370.00, taxSavingAud=1700.00` (S1).
5. **Case 5 (Positively geared +A$10k on A$100k income -> extra tax 10k × 32% = A$3,200 / saving -A$3,200)**: `otherTaxableIncomeAud=100000.00, grossRentAud=40000.00, deductibleExpensesAud=30000.00, includeMedicareLevy=1 -> netRentalAud=10000.00, taxableWithPropertyAud=110000.00, totalTaxBeforeAud=22520.00, totalTaxAfterAud=25720.00, taxSavingAud=-3200.00` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia FY 2026–27 resident tax rates (15%/30%/37%/45% + 2% Medicare) and negative gearing rental loss offset across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B2 | `implementation-bug` | Runtime `calc.js` uses FY 2025–26 16% lowest bracket instead of FY 2026–27 15%, failing Case 4; kept as DRAFT (HIGH priority). | S1, S2 |
| 2026-12-31 | builder-v1.2-remediation | `verified-enacted-in-force` | Fixed FY 2026–27 15% lowest bracket (`$4,020/$31,020/$51,370` base taxes) and migrated to single-source-of-truth `calculator-kit v1.2` descriptor + 34 independent hand-calculated oracles; all 5 spot checks pass identically. | S1, S2 |
