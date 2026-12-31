# HANDOFF — au-negative-gear

- **Status**: `PUSHED_TO_ORIGIN_MAIN` (T1-URGENT #8 FY 2026–27 15% bracket fixed + upgraded to `calculator-kit v1.2`, release `v003`)
- **Updated**: `2026-12-31`
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: [docs/LAW-SPEC.md](LAW-SPEC.md) — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS; 5/5 independent spot checks)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs au-negative-gear` (34/34 independent hand-calculated Oracles, 8/8 R230 probes, 0 stability-lint errors/warnings, all CDP captures `validMetrics: true, overflow: false`)
- **Independent Jury 2.2 Audit**: **R1 PASS — `98/100`** (`0 P0 / 0 P1 / 0 P2`; verified ATO FY 2026–27 15% lowest bracket, `$4,020/$31,020/$51,370` cumulative bases, bilingual `en`/`zh-TW` parity, and Desktop/Mobile/A4 Print screenshots)

## T1-URGENT Remediation Summary
- Fixed legacy FY 2025–26 16% lowest bracket (`$4,288/$31,288/$51,638` base taxes) to enacted ATO FY 2026–27 **15%** lowest bracket (`$4,020/$31,020/$51,370` base taxes, effective `2026-07-01` to `2027-06-30`); Case 4 (`$40k` income, `-$10k` loss) now yields exact `A$1,700.00` tax saving (`10k × (15% + 2%)`).
- Upgraded from legacy handwritten engine to single-source-of-truth `calculator-kit v1.2` (`tools/calculator-kit/descriptor.json` -> `compile-calc.mjs` -> `calc.js` + locked `v1.1.0-shell`), with 34 independent hand-calculated Oracles (`tools/oracles/compact.json`) and bilingual `en` + `zh-TW` UI.
