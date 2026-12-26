'use strict';

// Pure ATO FY2025-2026 Stage 3 Negative Gearing & 50% CGT Discount calculation engine (AUD).
// Designed to run identically in browser and Node.js unit tests.

const WEEKS_PER_YEAR = 52;

// ATO FY2025-2026 Resident Individual Tax Brackets (Stage 3, 1 July 2024 onwards)
const ATO_BRACKETS = Object.freeze([
  { min: 0, max: 18200, baseTax: 0, rate: 0, label: '$0–$18.2k' },
  { min: 18200, max: 45000, baseTax: 0, rate: 0.16, label: '$18.2k–$45k' },
  { min: 45000, max: 135000, baseTax: 4288, rate: 0.30, label: '$45k–$135k' },
  { min: 135000, max: 190000, baseTax: 31288, rate: 0.37, label: '$135k–$190k' },
  { min: 190000, max: Infinity, baseTax: 51638, rate: 0.45, label: '$190k+' }
]);

// Standard single Medicare levy low-income shade-in (ATO benchmark)
const MEDICARE_LOWER = 27222;
const MEDICARE_UPPER = 34027;
const MEDICARE_RATE = 0.02;

function clamp(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeState(raw = {}) {
  return {
    schemaVersion: 1,
    salary: Math.round(clamp(raw.salary, 0, 2000000, 120000)),
    weeklyRent: Math.round(clamp(raw.weeklyRent, 0, 10000, 650)),
    annualInterest: Math.round(clamp(raw.annualInterest, 0, 500000, 40000)),
    otherExpenses: Math.round(clamp(raw.otherExpenses, 0, 200000, 7800)),
    depreciation: Math.round(clamp(raw.depreciation, 0, 200000, 6000)),
    includeMedicare: typeof raw.includeMedicare === 'boolean' ? raw.includeMedicare : true,
    purchasePrice: Math.round(clamp(raw.purchasePrice, 0, 20000000, 750000)),
    salePrice: Math.round(clamp(raw.salePrice, 0, 30000000, 980000)),
    buySellCosts: Math.round(clamp(raw.buySellCosts, 0, 5000000, 45000)),
    held12Months: typeof raw.held12Months === 'boolean' ? raw.held12Months : true
  };
}

function calcAtoTax(taxableIncome, includeMedicare = true) {
  const income = Math.max(0, Number(taxableIncome) || 0);
  let bracket = ATO_BRACKETS[0];
  for (const b of ATO_BRACKETS) {
    if (income > b.min) bracket = b;
  }
  const incomeTax = bracket.baseTax + (income - bracket.min) * bracket.rate;

  let medicareLevy = 0;
  let medicareMarginal = 0;
  if (includeMedicare && income > MEDICARE_LOWER) {
    if (income <= MEDICARE_UPPER) {
      medicareLevy = (income - MEDICARE_LOWER) * 0.10;
      medicareMarginal = 0.10;
    } else {
      medicareLevy = income * MEDICARE_RATE;
      medicareMarginal = MEDICARE_RATE;
    }
  }

  return {
    income,
    incomeTax,
    medicareLevy,
    totalTax: incomeTax + medicareLevy,
    baseMarginalRate: bracket.rate,
    marginalRate: bracket.rate + (income > MEDICARE_UPPER && includeMedicare ? MEDICARE_RATE : medicareMarginal),
    bracketLabel: bracket.label
  };
}

function computeNegativeGearing(rawConfig = {}) {
  const cfg = normalizeState(rawConfig);
  const annualRent = cfg.weeklyRent * WEEKS_PER_YEAR;
  const cashExpenses = cfg.annualInterest + cfg.otherExpenses;
  const totalDeductions = cashExpenses + cfg.depreciation;
  const preTaxCashflow = annualRent - cashExpenses;
  const taxableRentalNet = annualRent - totalDeductions;

  const gearingStatus = taxableRentalNet < -1 ? 'negative'
    : taxableRentalNet > 1 ? 'positive'
    : 'neutral';

  const withoutProp = calcAtoTax(cfg.salary, cfg.includeMedicare);
  const taxableWithProperty = Math.max(0, cfg.salary + taxableRentalNet);
  const withProp = calcAtoTax(taxableWithProperty, cfg.includeMedicare);

  // Positive taxImpact = annual tax refund/saving from negative gearing; negative = extra tax due
  const taxImpact = withoutProp.totalTax - withProp.totalTax;
  const afterTaxCashflow = preTaxCashflow + taxImpact;
  const weeklyAfterTax = afterTaxCashflow / WEEKS_PER_YEAR;
  const effectiveSavingRate = taxableRentalNet !== 0
    ? Math.abs(taxImpact / taxableRentalNet)
    : withoutProp.marginalRate;

  return {
    config: cfg,
    annualRent,
    cashExpenses,
    totalDeductions,
    preTaxCashflow,
    taxableRentalNet,
    gearingStatus,
    taxWithoutProperty: withoutProp.totalTax,
    taxWithProperty: withProp.totalTax,
    taxableWithProperty,
    salaryMarginalRate: withoutProp.marginalRate,
    afterPropertyMarginalRate: withProp.marginalRate,
    effectiveSavingRate,
    taxImpact,
    afterTaxCashflow,
    weeklyAfterTax
  };
}

function computeCgt(rawConfig = {}, ngResult = null) {
  const cfg = normalizeState(rawConfig);
  const ng = ngResult || computeNegativeGearing(cfg);
  const costBase = cfg.purchasePrice + cfg.buySellCosts;
  const grossCapitalGain = cfg.salePrice - costBase;
  const discountRate = cfg.held12Months && grossCapitalGain > 0 ? 0.5 : 0;

  const taxableGainNoDiscount = Math.max(0, grossCapitalGain);
  const taxableGainDiscounted = Math.max(0, grossCapitalGain * 0.5);
  const taxableGainSelected = cfg.held12Months ? taxableGainDiscounted : taxableGainNoDiscount;

  const saleYearBaseIncome = Math.max(0, ng.taxableWithProperty);
  const baseTax = calcAtoTax(saleYearBaseIncome, cfg.includeMedicare).totalTax;
  const cgtNoDiscount = calcAtoTax(saleYearBaseIncome + taxableGainNoDiscount, cfg.includeMedicare).totalTax - baseTax;
  const cgtDiscounted = calcAtoTax(saleYearBaseIncome + taxableGainDiscounted, cfg.includeMedicare).totalTax - baseTax;
  const cgtPayable = cfg.held12Months ? cgtDiscounted : cgtNoDiscount;
  const discountSaving = Math.max(0, cgtNoDiscount - cgtDiscounted);
  const netGainAfterCgt = grossCapitalGain - cgtPayable;
  const effectiveCgtRate = grossCapitalGain > 0 ? cgtPayable / grossCapitalGain : 0;

  return {
    costBase,
    grossCapitalGain,
    discountRate,
    taxableGainSelected,
    taxableGainNoDiscount,
    taxableGainDiscounted,
    saleYearBaseIncome,
    cgtNoDiscount,
    cgtDiscounted,
    cgtPayable,
    discountSaving,
    netGainAfterCgt,
    effectiveCgtRate
  };
}

function evaluateScenario(rawConfig = {}) {
  const ng = computeNegativeGearing(rawConfig);
  const cgt = computeCgt(ng.config, ng);
  return { config: ng.config, ng, cgt };
}

if (typeof module !== 'undefined') {
  module.exports = {
    ATO_BRACKETS,
    WEEKS_PER_YEAR,
    normalizeState,
    calcAtoTax,
    computeNegativeGearing,
    computeCgt,
    evaluateScenario
  };
}
