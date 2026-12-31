/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.auNegativeGearCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('au-negative-gear: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "au-negative-gear-fy2026-27",
    region: "AU",
    taxYear: "2026-27",
    effectiveFrom: "2026-07-01",
    effectiveTo: "2027-06-30",
    reviewDue: "2027-06-01",
    authority: "Australian Taxation Office (ATO) — Income Tax Assessment Act 1997 (FY 2026–27 Resident Tax Rates & Rental Property Negative Gearing)",
    officialUrl: "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents",
    currency: "AUD",
    timeZone: "Australia/Sydney"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'au-negative-gear-state-v2',
    mirrorV2: 'au-negative-gear-mirror-v2',
    optIn: 'au-negative-gear-optin-v2',
    optInGen: 'au-negative-gear-optingen-v2',
    lang: 'au-negative-gear-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "otherTaxableIncomeAud": "120000.00",
  "grossRentAud": "30000.00",
  "deductibleExpensesAud": "45000.00",
  "includeMedicareLevy": "1"
});

  const PRESETS = Object.freeze({
  "midIncomeLoss": {
    "otherTaxableIncomeAud": "120000.00",
    "grossRentAud": "30000.00",
    "deductibleExpensesAud": "45000.00",
    "includeMedicareLevy": "1"
  },
  "highIncomeLoss": {
    "otherTaxableIncomeAud": "180000.00",
    "grossRentAud": "25000.00",
    "deductibleExpensesAud": "45000.00",
    "includeMedicareLevy": "1"
  },
  "lowBracket15": {
    "otherTaxableIncomeAud": "40000.00",
    "grossRentAud": "20000.00",
    "deductibleExpensesAud": "30000.00",
    "includeMedicareLevy": "1"
  },
  "positiveGeared": {
    "otherTaxableIncomeAud": "100000.00",
    "grossRentAud": "40000.00",
    "deductibleExpensesAud": "30000.00",
    "includeMedicareLevy": "1"
  }
});

  const DEFAULT_EVAL_DATE = '2026-10-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeAuNegativeGear: evaluate,
    evaluateRuntimeWithDrafts
  });
});
