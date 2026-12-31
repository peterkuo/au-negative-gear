'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "au-negative-gear",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "AU",
    "jurisdiction": "Australia",
    "taxYear": "2026-27",
    "effectiveFrom": "2026-07-01",
    "effectiveTo": "2027-06-30",
    "reviewDue": "2027-06-01",
    "authority": "Australian Taxation Office (ATO) — Income Tax Assessment Act 1997 (FY 2026–27 Resident Tax Rates & Rental Property Negative Gearing)",
    "officialUrl": "https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents",
    "checkedAt": "2026-12-31",
    "timeZone": "Australia/Sydney",
    "sources": [
      "ATO — Individual Income Tax Rates for Australian Residents (FY 2026–27: 0% $0–$18,200; 15% $18,201–$45,000; 30% $45,001–$135,000; 37% $135,001–$190,000; 45% >$190,000; + 2% Medicare Levy).",
      "ATO — Rental Properties & Negative Gearing Deductions (Net rental loss offset against other assessable income)."
    ],
    "exclusions": [
      "Excludes Medicare Levy low-income shade-in/reduction, Medicare Levy Surcharge (MLS), LITO, HELP/HECS repayment adjustments, Division 293 tax, non-resident tax rates, and Capital Gains Tax (CGT) on disposal.",
      "Indicative resident individual estimate only; confirm eligibility for grandfathered/new-build rental deductions with a registered tax agent or the ATO."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "au-negative-gear-fy2026-27",
      "from": "2026-07-01",
      "toExclusive": "2027-07-01",
      "paramsRef": "auFy2627"
    }
  ],
  "format": {
    "currency": "AUD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "otherTaxableIncomeAud",
      "type": "money",
      "min": "0",
      "max": "1000000000",
      "default": "120000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "grossRentAud",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "30000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "deductibleExpensesAud",
      "type": "money",
      "min": "0",
      "max": "500000000",
      "default": "45000.00",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "includeMedicareLevy",
      "type": "enum",
      "options": [
        "1",
        "0"
      ],
      "default": "1",
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "midIncomeLoss",
      "kind": "official",
      "values": {
        "otherTaxableIncomeAud": "120000.00",
        "grossRentAud": "30000.00",
        "deductibleExpensesAud": "45000.00",
        "includeMedicareLevy": "1"
      }
    },
    {
      "id": "highIncomeLoss",
      "kind": "official",
      "values": {
        "otherTaxableIncomeAud": "180000.00",
        "grossRentAud": "25000.00",
        "deductibleExpensesAud": "45000.00",
        "includeMedicareLevy": "1"
      }
    },
    {
      "id": "lowBracket15",
      "kind": "official",
      "values": {
        "otherTaxableIncomeAud": "40000.00",
        "grossRentAud": "20000.00",
        "deductibleExpensesAud": "30000.00",
        "includeMedicareLevy": "1"
      }
    },
    {
      "id": "positiveGeared",
      "kind": "official",
      "values": {
        "otherTaxableIncomeAud": "100000.00",
        "grossRentAud": "40000.00",
        "deductibleExpensesAud": "30000.00",
        "includeMedicareLevy": "1"
      }
    }
  ],
  "params": {
    "auFy2627": {
      "medicareNum": "2",
      "medicareDen": "100",
      "medicareBps": "200",
      "atoBrackets": [
        {
          "upTo": "1820000",
          "rateNum": "0"
        },
        {
          "upTo": "4500000",
          "rateNum": "1500"
        },
        {
          "upTo": "13500000",
          "rateNum": "3000"
        },
        {
          "upTo": "19000000",
          "rateNum": "3700"
        },
        {
          "upTo": null,
          "rateNum": "4500"
        }
      ],
      "marginalRateRanges": [
        {
          "min": "0",
          "max": "1820000",
          "rateBps": "0"
        },
        {
          "min": "1820001",
          "max": "4500000",
          "rateBps": "1500"
        },
        {
          "min": "4500001",
          "max": "13500000",
          "rateBps": "3000"
        },
        {
          "min": "13500001",
          "max": "19000000",
          "rateBps": "3700"
        },
        {
          "min": "19000001",
          "max": null,
          "rateBps": "4500"
        }
      ]
    }
  },
  "nodes": [
    {
      "id": "zero",
      "op": "const",
      "value": {
        "int": "0"
      }
    },
    {
      "id": "useMedicare",
      "op": "logic.eq",
      "args": [
        "$in.includeMedicareLevy",
        "1"
      ]
    },
    {
      "id": "netRentalAud",
      "op": "math.sub",
      "args": [
        "$in.grossRentAud",
        "$in.deductibleExpensesAud"
      ]
    },
    {
      "id": "combinedIncomeRaw",
      "op": "math.add",
      "args": [
        "$in.otherTaxableIncomeAud",
        "$n.netRentalAud"
      ]
    },
    {
      "id": "taxableWithPropertyAud",
      "op": "math.max",
      "args": [
        "$n.combinedIncomeRaw",
        "$n.zero"
      ]
    },
    {
      "id": "incomeTaxBeforeAud",
      "op": "tier.progressive",
      "args": [
        "$in.otherTaxableIncomeAud",
        "$p.atoBrackets"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "medicareBeforeRaw",
      "op": "math.mulDivRound",
      "args": [
        "$in.otherTaxableIncomeAud",
        "$p.medicareNum",
        "$p.medicareDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "medicareBeforeAud",
      "op": "logic.if",
      "args": [
        "$n.useMedicare",
        "$n.medicareBeforeRaw",
        "$n.zero"
      ]
    },
    {
      "id": "totalTaxBeforeAud",
      "op": "math.add",
      "args": [
        "$n.incomeTaxBeforeAud",
        "$n.medicareBeforeAud"
      ]
    },
    {
      "id": "incomeTaxAfterAud",
      "op": "tier.progressive",
      "args": [
        "$n.taxableWithPropertyAud",
        "$p.atoBrackets"
      ],
      "rateDenominator": "10000",
      "roundAt": "perTier",
      "rounding": "HALF_UP"
    },
    {
      "id": "medicareAfterRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.taxableWithPropertyAud",
        "$p.medicareNum",
        "$p.medicareDen"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "medicareAfterAud",
      "op": "logic.if",
      "args": [
        "$n.useMedicare",
        "$n.medicareAfterRaw",
        "$n.zero"
      ]
    },
    {
      "id": "totalTaxAfterAud",
      "op": "math.add",
      "args": [
        "$n.incomeTaxAfterAud",
        "$n.medicareAfterAud"
      ]
    },
    {
      "id": "taxSavingAud",
      "op": "math.sub",
      "args": [
        "$n.totalTaxBeforeAud",
        "$n.totalTaxAfterAud"
      ]
    },
    {
      "id": "afterTaxCashflowAud",
      "op": "math.add",
      "args": [
        "$n.netRentalAud",
        "$n.taxSavingAud"
      ]
    },
    {
      "id": "baseRateBeforeBps",
      "op": "lookup.range",
      "args": [
        "$p.marginalRateRanges",
        "$in.otherTaxableIncomeAud"
      ],
      "field": "rateBps"
    },
    {
      "id": "baseRateAfterBps",
      "op": "lookup.range",
      "args": [
        "$p.marginalRateRanges",
        "$n.taxableWithPropertyAud"
      ],
      "field": "rateBps"
    },
    {
      "id": "medicareAddBps",
      "op": "logic.if",
      "args": [
        "$n.useMedicare",
        "$p.medicareBps",
        "$n.zero"
      ]
    },
    {
      "id": "marginalRateBeforeBps",
      "op": "math.add",
      "args": [
        "$n.baseRateBeforeBps",
        "$n.medicareAddBps"
      ]
    },
    {
      "id": "marginalRateAfterBps",
      "op": "math.add",
      "args": [
        "$n.baseRateAfterBps",
        "$n.medicareAddBps"
      ]
    },
    {
      "id": "isNegative",
      "op": "logic.lt",
      "args": [
        "$n.netRentalAud",
        "$n.zero"
      ]
    },
    {
      "id": "isPositive",
      "op": "logic.gt",
      "args": [
        "$n.netRentalAud",
        "$n.zero"
      ]
    },
    {
      "id": "posOrNeutral",
      "op": "logic.if",
      "args": [
        "$n.isPositive",
        {
          "literal": "positive"
        },
        {
          "literal": "neutral"
        }
      ]
    },
    {
      "id": "gearingStatus",
      "op": "logic.if",
      "args": [
        "$n.isNegative",
        {
          "literal": "negative"
        },
        "$n.posOrNeutral"
      ]
    }
  ],
  "outputs": [
    {
      "id": "netRentalAud",
      "ref": "$n.netRentalAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "taxableWithPropertyAud",
      "ref": "$n.taxableWithPropertyAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "incomeTaxBeforeAud",
      "ref": "$n.incomeTaxBeforeAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "medicareBeforeAud",
      "ref": "$n.medicareBeforeAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "totalTaxBeforeAud",
      "ref": "$n.totalTaxBeforeAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "incomeTaxAfterAud",
      "ref": "$n.incomeTaxAfterAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "medicareAfterAud",
      "ref": "$n.medicareAfterAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "totalTaxAfterAud",
      "ref": "$n.totalTaxAfterAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "taxSavingAud",
      "ref": "$n.taxSavingAud",
      "type": "money",
      "role": "primary"
    },
    {
      "id": "afterTaxCashflowAud",
      "ref": "$n.afterTaxCashflowAud",
      "type": "money",
      "role": "secondary"
    },
    {
      "id": "marginalRateBeforeBps",
      "ref": "$n.marginalRateBeforeBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "marginalRateAfterBps",
      "ref": "$n.marginalRateAfterBps",
      "type": "integer",
      "role": "secondary"
    },
    {
      "id": "gearingStatus",
      "ref": "$n.gearingStatus",
      "type": "text",
      "role": "secondary"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "kpi",
        "refs": [
          "taxSavingAud",
          "netRentalAud",
          "afterTaxCashflowAud",
          "taxableWithPropertyAud"
        ]
      },
      {
        "type": "breakdown"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
