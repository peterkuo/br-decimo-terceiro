'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "br-decimo-terceiro",
  "revision": "1.0.0",
  "mode": "production",
  "templates": [
    "A",
    "C",
    "D"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "BR",
    "jurisdiction": "BR-Federal (CLT / Receita Federal / Previdência Social)",
    "taxYear": "2026",
    "effectiveFrom": "2026-01-01",
    "effectiveTo": "2026-12-31",
    "reviewDue": "2027-01-15",
    "authority": "Planalto (Lei nº 4.090/1962 & nº 4.749/1965), Ministério da Previdência Social (Portaria MPS/MF nº 13/2026) & Receita Federal (Lei nº 15.270/2025)",
    "officialUrl": "https://www.planalto.gov.br/ccivil_03/leis/l4090.htm",
    "checkedAt": "2026-12-31",
    "timeZone": "America/Sao_Paulo",
    "sources": [
      "S1: Lei nº 4.090/1962 & Lei nº 4.749/1965 (Gratificação de Natal / 13º Salário) — https://www.planalto.gov.br/ccivil_03/leis/l4090.htm",
      "S2: Portaria Interministerial MPS/MF nº 13/2026 (INSS 2026: R$ 1.621,00–R$ 8.475,55, máx. R$ 988,09) & Lei nº 15.270/2025 (IRRF 2026 + Redutor) — https://www.gov.br/receitafederal/pt-br",
      "Historical 2025: Portaria MPS/MF nº 6/2025 (INSS 2025: R$ 1.518,00–R$ 8.157,41, máx. R$ 951,63) & MP 1.294/2025 (IRRF Maio–Dez 2025)"
    ],
    "exclusions": [
      "Excludes variable pay averages (médias de horas extras / comissões), judicial alimony (pensão alimentícia), and collective bargaining overrides"
    ],
    "assumptions": [
      "CLT December gross monthly salary; each calendar month with >= 15 days worked accrues 1/12 avos",
      "1st instalment (due Nov 30) pays 50% of prorated gross 13th with zero INSS/IRRF deductions",
      "2nd instalment (due Dec 20) deducts full progressive INSS and exclusive IRRF separately from December salary",
      "Rounding uses exact BigInt HALF_UP per statutory step to 2 decimal places (see R274 note BR.IRRF.rounding.2026 for pending official half-cent ordering confirmation)"
    ]
  },
  "ruleSets": [
    {
      "id": "br-decimo-2025",
      "from": "2025-05-01",
      "toExclusive": "2026-01-01",
      "paramsRef": "br2025"
    },
    {
      "id": "br-decimo-2026",
      "from": "2026-01-01",
      "toExclusive": "2027-01-01",
      "paramsRef": "br2026"
    }
  ],
  "format": {
    "currency": "BRL",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "monthlyGross",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "5500.00",
      "allowGrouping": true,
      "privacy": "private",
      "required": true,
      "slider": true
    },
    {
      "id": "monthsWorked",
      "type": "integer",
      "min": "1",
      "max": "12",
      "default": "12",
      "allowGrouping": false,
      "privacy": "private",
      "required": true,
      "slider": true
    },
    {
      "id": "dependents",
      "type": "integer",
      "min": "0",
      "max": "15",
      "default": "0",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    }
  ],
  "presets": [
    {
      "id": "default-redutor-5500",
      "kind": "synthetic",
      "values": {
        "monthlyGross": "5500.00",
        "monthsWorked": "12",
        "dependents": "0"
      }
    },
    {
      "id": "law-spec-case1-4000",
      "kind": "official",
      "values": {
        "monthlyGross": "4000.00",
        "monthsWorked": "12",
        "dependents": "0"
      }
    },
    {
      "id": "min-wage-2026-1621",
      "kind": "official",
      "values": {
        "monthlyGross": "1621.00",
        "monthsWorked": "12",
        "dependents": "0"
      }
    }
  ],
  "params": {
    "br2026": {
      "inssMinWageMinor": "162100",
      "inssCeilingMinor": "847555",
      "inssMaxContributionMinor": "98809",
      "inssTiers": [
        {
          "upTo": "162100",
          "rateNum": "75"
        },
        {
          "upTo": "290284",
          "rateNum": "90"
        },
        {
          "upTo": "435427",
          "rateNum": "120"
        },
        {
          "upTo": "847555",
          "rateNum": "140"
        },
        {
          "upTo": null,
          "rateNum": "0"
        }
      ],
      "irrfDependentDeductionMinor": "18959",
      "irrfSimplifiedDiscountMinor": "60720",
      "irrfTiers": [
        {
          "upTo": "242880",
          "rateNum": "0",
          "fixedMinor": "0"
        },
        {
          "upTo": "282665",
          "rateNum": "75",
          "fixedMinor": "-18216"
        },
        {
          "upTo": "375105",
          "rateNum": "150",
          "fixedMinor": "-39416"
        },
        {
          "upTo": "466468",
          "rateNum": "225",
          "fixedMinor": "-67549"
        },
        {
          "upTo": null,
          "rateNum": "275",
          "fixedMinor": "-90873"
        }
      ],
      "redutorEnabled": true,
      "redutorExemptUpToMinor": "500000",
      "redutorTaperUpToMinor": "735000",
      "redutorMaxMinor": "31289",
      "redutorInterceptMicro": "97862000000",
      "redutorSlopeMicro": "133145"
    },
    "br2025": {
      "inssMinWageMinor": "151800",
      "inssCeilingMinor": "815741",
      "inssMaxContributionMinor": "95163",
      "inssTiers": [
        {
          "upTo": "151800",
          "rateNum": "75"
        },
        {
          "upTo": "279388",
          "rateNum": "90"
        },
        {
          "upTo": "419083",
          "rateNum": "120"
        },
        {
          "upTo": "815741",
          "rateNum": "140"
        },
        {
          "upTo": null,
          "rateNum": "0"
        }
      ],
      "irrfDependentDeductionMinor": "18959",
      "irrfSimplifiedDiscountMinor": "60720",
      "irrfTiers": [
        {
          "upTo": "242880",
          "rateNum": "0",
          "fixedMinor": "0"
        },
        {
          "upTo": "282665",
          "rateNum": "75",
          "fixedMinor": "-18216"
        },
        {
          "upTo": "375105",
          "rateNum": "150",
          "fixedMinor": "-39416"
        },
        {
          "upTo": "466468",
          "rateNum": "225",
          "fixedMinor": "-67549"
        },
        {
          "upTo": null,
          "rateNum": "275",
          "fixedMinor": "-90873"
        }
      ],
      "redutorEnabled": false,
      "redutorExemptUpToMinor": "500000",
      "redutorTaperUpToMinor": "735000",
      "redutorMaxMinor": "31289",
      "redutorInterceptMicro": "97862000000",
      "redutorSlopeMicro": "133145"
    }
  },
  "nodes": [
    {
      "id": "checkedGross",
      "op": "round.clamp",
      "args": [
        "$in.monthlyGross"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": {
        "int": "100000000"
      },
      "errorField": "monthlyGross"
    },
    {
      "id": "checkedMonths",
      "op": "round.clamp",
      "args": [
        "$in.monthsWorked"
      ],
      "hardMin": {
        "int": "1"
      },
      "hardMax": {
        "int": "12"
      },
      "errorField": "monthsWorked"
    },
    {
      "id": "checkedDeps",
      "op": "round.clamp",
      "args": [
        "$in.dependents"
      ],
      "hardMin": {
        "int": "0"
      },
      "hardMax": {
        "int": "15"
      },
      "errorField": "dependents"
    },
    {
      "id": "totalGross",
      "op": "math.mulDivRound",
      "args": [
        "$n.checkedGross",
        "$n.checkedMonths",
        {
          "int": "12"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "hasGross",
      "op": "logic.gt",
      "args": [
        "$n.totalGross",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "safeGross",
      "op": "math.max",
      "args": [
        "$n.totalGross",
        {
          "int": "1"
        }
      ]
    },
    {
      "id": "firstInstallment",
      "op": "math.divRound",
      "args": [
        "$n.totalGross",
        {
          "int": "2"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inssCappedGross",
      "op": "math.min",
      "args": [
        "$n.totalGross",
        "$p.inssCeilingMinor"
      ]
    },
    {
      "id": "inssRaw",
      "op": "tier.progressive",
      "args": [
        "$n.inssCappedGross",
        "$p.inssTiers"
      ],
      "rateDenominator": 1000,
      "roundAt": "total",
      "rounding": "HALF_UP"
    },
    {
      "id": "inss",
      "op": "math.min",
      "args": [
        "$n.inssRaw",
        "$p.inssMaxContributionMinor"
      ]
    },
    {
      "id": "inssCeilingHit",
      "op": "logic.gt",
      "args": [
        "$n.totalGross",
        "$p.inssCeilingMinor"
      ]
    },
    {
      "id": "depDeduction",
      "op": "math.mul",
      "args": [
        "$n.checkedDeps",
        "$p.irrfDependentDeductionMinor"
      ]
    },
    {
      "id": "legalDeductions",
      "op": "math.add",
      "args": [
        "$n.inss",
        "$n.depDeduction"
      ]
    },
    {
      "id": "simplifiedDiscount",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$p.irrfSimplifiedDiscountMinor",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "simplifiedGtLegal",
      "op": "logic.gt",
      "args": [
        "$n.simplifiedDiscount",
        "$n.legalDeductions"
      ]
    },
    {
      "id": "usedSimplified",
      "op": "logic.and",
      "args": [
        "$n.hasGross",
        "$n.simplifiedGtLegal"
      ]
    },
    {
      "id": "chosenDeduction",
      "op": "logic.if",
      "args": [
        "$n.usedSimplified",
        "$n.simplifiedDiscount",
        "$n.legalDeductions"
      ]
    },
    {
      "id": "appliedDeduction",
      "op": "math.min",
      "args": [
        "$n.totalGross",
        "$n.chosenDeduction"
      ]
    },
    {
      "id": "irrfBaseRaw",
      "op": "math.sub",
      "args": [
        "$n.totalGross",
        "$n.appliedDeduction"
      ]
    },
    {
      "id": "irrfBase",
      "op": "math.max",
      "args": [
        "$n.irrfBaseRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "irrfBeforeRedutorRaw",
      "op": "tier.whole",
      "args": [
        "$n.irrfBase",
        "$p.irrfTiers"
      ],
      "rateDenominator": 1000,
      "rounding": "HALF_UP"
    },
    {
      "id": "irrfBeforeRedutor",
      "op": "math.max",
      "args": [
        "$n.irrfBeforeRedutorRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "irrfPrePositive",
      "op": "logic.gt",
      "args": [
        "$n.irrfBeforeRedutor",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "inExemptBand",
      "op": "logic.lte",
      "args": [
        "$n.totalGross",
        "$p.redutorExemptUpToMinor"
      ]
    },
    {
      "id": "inTaperBand",
      "op": "logic.lte",
      "args": [
        "$n.totalGross",
        "$p.redutorTaperUpToMinor"
      ]
    },
    {
      "id": "exemptRedutor",
      "op": "math.min",
      "args": [
        "$n.irrfBeforeRedutor",
        "$p.redutorMaxMinor"
      ]
    },
    {
      "id": "taperSlopeProd",
      "op": "math.mul",
      "args": [
        "$n.totalGross",
        "$p.redutorSlopeMicro"
      ]
    },
    {
      "id": "taperDiffMicro",
      "op": "math.sub",
      "args": [
        "$p.redutorInterceptMicro",
        "$n.taperSlopeProd"
      ]
    },
    {
      "id": "taperRaw",
      "op": "math.divRound",
      "args": [
        "$n.taperDiffMicro",
        {
          "int": "1000000"
        }
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "taperPositive",
      "op": "math.max",
      "args": [
        "$n.taperRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "taperRedutor",
      "op": "math.min",
      "args": [
        "$n.irrfBeforeRedutor",
        "$n.taperPositive"
      ]
    },
    {
      "id": "nonExemptRedutor",
      "op": "logic.if",
      "args": [
        "$n.inTaperBand",
        "$n.taperRedutor",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "bandRedutor",
      "op": "logic.if",
      "args": [
        "$n.inExemptBand",
        "$n.exemptRedutor",
        "$n.nonExemptRedutor"
      ]
    },
    {
      "id": "redutorEligible",
      "op": "logic.and",
      "args": [
        "$p.redutorEnabled",
        "$n.irrfPrePositive",
        "$n.hasGross"
      ]
    },
    {
      "id": "irrfRedutor",
      "op": "logic.if",
      "args": [
        "$n.redutorEligible",
        "$n.bandRedutor",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "irrfRaw",
      "op": "math.sub",
      "args": [
        "$n.irrfBeforeRedutor",
        "$n.irrfRedutor"
      ]
    },
    {
      "id": "irrf",
      "op": "math.max",
      "args": [
        "$n.irrfRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "totalDeductions",
      "op": "math.add",
      "args": [
        "$n.inss",
        "$n.irrf"
      ]
    },
    {
      "id": "secondAfterFirst",
      "op": "math.sub",
      "args": [
        "$n.totalGross",
        "$n.firstInstallment"
      ]
    },
    {
      "id": "secondRaw",
      "op": "math.sub",
      "args": [
        "$n.secondAfterFirst",
        "$n.totalDeductions"
      ]
    },
    {
      "id": "secondInstallment",
      "op": "math.max",
      "args": [
        "$n.secondRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "totalNet",
      "op": "math.add",
      "args": [
        "$n.firstInstallment",
        "$n.secondInstallment"
      ]
    },
    {
      "id": "inssEffectivePctRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.inss",
        {
          "int": "10000"
        },
        "$n.safeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "inssEffectivePct",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.inssEffectivePctRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "irrfEffectivePctRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.irrf",
        {
          "int": "10000"
        },
        "$n.safeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "irrfEffectivePct",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.irrfEffectivePctRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "totalDeductionPctRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalDeductions",
        {
          "int": "10000"
        },
        "$n.safeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "totalDeductionPct",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.totalDeductionPctRaw",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "netSharePctRaw",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNet",
        {
          "int": "10000"
        },
        "$n.safeGross"
      ],
      "rounding": "HALF_UP"
    },
    {
      "id": "netSharePct",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.netSharePctRaw",
        {
          "int": "10000"
        }
      ]
    },
    {
      "id": "irrfPositive",
      "op": "logic.gt",
      "args": [
        "$n.irrf",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "redutorPositive",
      "op": "logic.gt",
      "args": [
        "$n.irrfRedutor",
        {
          "int": "0"
        }
      ]
    },
    {
      "id": "activeIrrfStatus",
      "op": "logic.if",
      "args": [
        "$n.redutorPositive",
        {
          "literal": "reduced"
        },
        {
          "literal": "standard"
        }
      ]
    },
    {
      "id": "irrfStatus",
      "op": "logic.if",
      "args": [
        "$n.irrfPositive",
        "$n.activeIrrfStatus",
        {
          "literal": "exempt"
        }
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalGross",
      "ref": "$n.totalGross",
      "type": "money"
    },
    {
      "id": "firstInstallment",
      "ref": "$n.firstInstallment",
      "type": "money"
    },
    {
      "id": "secondInstallment",
      "ref": "$n.secondInstallment",
      "type": "money"
    },
    {
      "id": "totalNet",
      "ref": "$n.totalNet",
      "type": "money"
    },
    {
      "id": "inss",
      "ref": "$n.inss",
      "type": "money"
    },
    {
      "id": "inssCeilingHit",
      "ref": "$n.inssCeilingHit",
      "type": "boolean"
    },
    {
      "id": "legalDeductions",
      "ref": "$n.legalDeductions",
      "type": "money"
    },
    {
      "id": "simplifiedDiscount",
      "ref": "$n.simplifiedDiscount",
      "type": "money"
    },
    {
      "id": "usedSimplified",
      "ref": "$n.usedSimplified",
      "type": "boolean"
    },
    {
      "id": "appliedDeduction",
      "ref": "$n.appliedDeduction",
      "type": "money"
    },
    {
      "id": "irrfBase",
      "ref": "$n.irrfBase",
      "type": "money"
    },
    {
      "id": "irrfBeforeRedutor",
      "ref": "$n.irrfBeforeRedutor",
      "type": "money"
    },
    {
      "id": "irrfRedutor",
      "ref": "$n.irrfRedutor",
      "type": "money"
    },
    {
      "id": "irrf",
      "ref": "$n.irrf",
      "type": "money"
    },
    {
      "id": "totalDeductions",
      "ref": "$n.totalDeductions",
      "type": "money"
    },
    {
      "id": "inssEffectivePct",
      "ref": "$n.inssEffectivePct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "irrfEffectivePct",
      "ref": "$n.irrfEffectivePct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "totalDeductionPct",
      "ref": "$n.totalDeductionPct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "netSharePct",
      "ref": "$n.netSharePct",
      "type": "decimal",
      "scale": 2,
      "unit": "%"
    },
    {
      "id": "irrfStatus",
      "ref": "$n.irrfStatus",
      "type": "text"
    },
    {
      "id": "inssBreakdown",
      "ref": "$n.inssRaw.breakdown",
      "type": "breakdown"
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "kpi",
        "refs": [
          "totalNet",
          "firstInstallment",
          "secondInstallment"
        ]
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "chart"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ],
    "mobileTabs": [
      "result",
      "input",
      "detail"
    ]
  },
  "privacy": {
    "storage": "local",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "oracles": {
    "manifest": "tools/oracles/index.json",
    "required": [
      "BR-13-LAW-CASE1-4000-12M",
      "BR-13-LAW-CASE2-3600-6M",
      "BR-13-LAW-CASE3-MINWAGE-1621-12M",
      "BR-13-LAW-CASE4-5000-EXEMPT-CEILING",
      "BR-13-LAW-CASE5-10000-INSS-CAP",
      "BR-13-DEFAULT-5500-REDUTOR-2026",
      "BR-13-2026-DEPENDENTS-5500-2DEP",
      "BR-13-2026-REDUTOR-5000-06",
      "BR-13-2026-REDUTOR-7000-HALF",
      "BR-13-2026-REDUTOR-7350-ZERO",
      "BR-13-2026-ZERO-SALARY",
      "BR-13-2026-MAX-SALARY-1000000",
      "BR-13-2025-5000-NO-REDUTOR",
      "BR-13-2025-MINWAGE-1518-12M",
      "BR-13-2025-10000-INSS-CAP"
    ]
  },
  "acceptance": {
    "capabilities": [
      "amount",
      "boundary",
      "field",
      "slider"
    ],
    "deferredUiCapabilities": {
      "slider": "Verified via browser E2E and syncAmountRange anchor regression test (BR-DECIMO-TERCEIRO-P1-001)"
    },
    "print": false,
    "offline": true
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
