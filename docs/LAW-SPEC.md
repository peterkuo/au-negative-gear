# LAW-SPEC: Australia Negative Gearing & FY 2026–27 Resident Tax Offset (`au-negative-gear`)

## 1. Metadata & Effective Window
- **App Slug**: `au-negative-gear`
- **Jurisdiction**: Australia (AU — Australian Taxation Office / ATO)
- **Statute / Scheme**: Income Tax Assessment Act 1997 — FY 2026–27 Resident Marginal Tax Rates (15%/30%/37%/45% + 2% Medicare Levy) & Net Rental Loss Offset for Eligible/Grandfathered Properties
- **Active Law Window**: `2026-07-01` to `2027-06-30`
- **Review Due (`reviewDue`)**: `2027-06-01`
- **Currency & Rounding**: AUD (A$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `DRAFT`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Australian Taxation Office (ATO) | Individual Income Tax Rates for Australian Residents (FY 2025–26 & FY 2026–27: 15% Lowest Bracket) | https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents |
| S2 | Australian Taxation Office (ATO) | Rental Properties & Negative Gearing Deductions (Grandfathered & New-Build Rules) | https://www.ato.gov.au/individuals-and-families/investments-and-assets/residential-rental-properties |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `otherTaxableIncomeAud` | number | `>= 0` | `120000` | Annual salary / other assessable income before rental loss offset. |
| `grossRentAud` | number | `>= 0` | `30000` | Annual gross rental income. |
| `deductibleExpensesAud` | number | `>= 0` | `45000` | Annual deductible interest, council rates, insurance, management, and depreciation. |

### 3.2 Core Statutory Constants (FY 2026–27 Effective `2026-07-01`, S1, S2)
1. **FY 2026–27 Resident Tax Brackets (excl. 2% Medicare Levy, S1)**:
   - `$0–$18,200`: `0%`
   - `$18,201–$45,000`: **`15%`** (reduced from 16% in FY 2025–26!)
   - `$45,001–$135,000`: `$4,020 + 30%` over `$45,000`
   - `$135,001–$190,000`: `$31,020 + 37%` over `$135,000`
   - `> $190,000`: `$51,370 + 45%` over `$190,000`
2. **Negative Gearing Tax Saving (Eligible/Grandfathered Property, S2)**:
   - `netRentalResult = grossRentAud - deductibleExpensesAud` (negative = rental loss).
   - `taxableWithProperty = max(0, otherTaxableIncomeAud + netRentalResult)`.
   - `taxSavingAud = taxAndMedicare(otherTaxableIncomeAud) - taxAndMedicare(taxableWithProperty)`.

### 3.3 Exact Calculation Algorithm
```text
netRental = grossRentAud - deductibleExpensesAud
taxBefore = auTax2026_27(otherTaxableIncomeAud) + otherTaxableIncomeAud * 0.02
taxAfter = auTax2026_27(max(0, otherTaxableIncomeAud + netRental)) + max(0, otherTaxableIncomeAud + netRental) * 0.02
taxSavingAud = round2(taxBefore - taxAfter)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Income A$120k, Net loss -A$15k in 30%+2% bracket -> tax saving 15k × 32% = A$4,800)**: `otherTaxableIncomeAud=120000, grossRentAud=30000, deductibleExpensesAud=45000, netRental=-15000, taxSavingAud=4800` (S1, S2).
2. **Case 2 (Income A$180k, Net loss -A$20k in 37%+2% bracket -> tax saving 20k × 39% = A$7,800)**: `otherTaxableIncomeAud=180000, grossRentAud=25000, deductibleExpensesAud=45000, netRental=-20000, taxSavingAud=7800` (S1).
3. **Case 3 (Income A$220k, Net loss -A$20k in 45%+2% bracket -> tax saving 20k × 47% = A$9,400)**: `otherTaxableIncomeAud=220000, grossRentAud=30000, deductibleExpensesAud=50000, netRental=-20000, taxSavingAud=9400` (S1).
4. **Case 4 (FY 2026-27 15% bracket: Income A$40k, Net loss -A$10k -> 10k × (15%+2%) = A$1,700)**: `otherTaxableIncomeAud=40000, grossRentAud=20000, deductibleExpensesAud=30000, netRental=-10000, taxSavingAud=1700` (S1).
5. **Case 5 (Positively geared +A$10k on A$100k income -> extra tax 10k × 32% = A$3,200 / saving -A$3,200)**: `otherTaxableIncomeAud=100000, grossRentAud=40000, deductibleExpensesAud=30000, netRental=10000, taxSavingAud=-3200` (S2).

## 5. Uncertainties & Open Questions
- **Runtime OUTDATED_YEAR (HIGH)**: `calc.js:8-15` uses ATO FY 2025-26 16% lowest bracket and `$4,288/$31,288/$51,638` base taxes instead of enacted FY 2026-27 15% and `$4,020/$31,020/$51,370`, failing Case 4 (`$2,201.10` vs `$1,700`) while Cases 1-3 and 5 match.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified Australia FY 2026-27 resident tax rates (15%/30%/37%/45% + 2% Medicare) and negative gearing rental loss offset across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | R0 Auditor P2-T2-B2 | `implementation-bug` | Runtime `calc.js` uses FY 2025-26 16% lowest bracket instead of FY 2026-27 15%, failing Case 4; kept as DRAFT (HIGH priority). | S1, S2 |
