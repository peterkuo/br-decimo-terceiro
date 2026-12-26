(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DecimoCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const INSS_TABLES = {
    '2026': {
      minWage: 1621.00,
      ceiling: 8475.55,
      maxContribution: 988.09,
      brackets: [
        { upTo: 1621.00, rate: 0.075 },
        { upTo: 2902.84, rate: 0.09 },
        { upTo: 4354.27, rate: 0.12 },
        { upTo: 8475.55, rate: 0.14 }
      ]
    },
    '2025': {
      minWage: 1518.00,
      ceiling: 8157.41,
      maxContribution: 951.63,
      brackets: [
        { upTo: 1518.00, rate: 0.075 },
        { upTo: 2793.88, rate: 0.09 },
        { upTo: 4190.83, rate: 0.12 },
        { upTo: 8157.41, rate: 0.14 }
      ]
    }
  };

  // IRRF table valid from May 2025 (MP 1.294/2025) and throughout 2026 (Lei 15.270/2025).
  const IRRF_TABLE = {
    dependentDeduction: 189.59,
    simplifiedDiscount: 607.20,
    brackets: [
      { upTo: 2428.80, rate: 0, deduct: 0 },
      { upTo: 2826.65, rate: 0.075, deduct: 182.16 },
      { upTo: 3751.05, rate: 0.15, deduct: 394.16 },
      { upTo: 4664.68, rate: 0.225, deduct: 675.49 },
      { upTo: Infinity, rate: 0.275, deduct: 908.73 }
    ],
    redutor2026: {
      exemptUpTo: 5000.00,
      taperUpTo: 7350.00,
      maxRedutor: 312.89,
      intercept: 978.62,
      slope: 0.133145
    }
  };

  const DEFAULT_CONFIG = Object.freeze({
    schemaVersion: 1,
    monthlyGross: 5500,
    monthsWorked: 12,
    dependents: 0,
    ruleYear: '2026'
  });

  function round2(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num === 0) return 0;
    return (num < 0 ? -1 : 1) * Math.round(Math.abs(num) * 100 + 1e-9) / 100;
  }

  function clamp(num, min, max, fallback) {
    const n = Number(num);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function normalizeConfig(raw) {
    const input = raw && typeof raw === 'object' ? raw : {};
    return {
      schemaVersion: 1,
      monthlyGross: round2(clamp(input.monthlyGross, 0, 1000000, DEFAULT_CONFIG.monthlyGross)),
      monthsWorked: Math.round(clamp(input.monthsWorked, 1, 12, DEFAULT_CONFIG.monthsWorked)),
      dependents: Math.round(clamp(input.dependents, 0, 15, DEFAULT_CONFIG.dependents)),
      ruleYear: input.ruleYear === '2025' ? '2025' : '2026'
    };
  }

  function computeINSS(gross, ruleYear) {
    const amount = Math.max(0, Number(gross) || 0);
    if (amount <= 0) return 0;
    const table = INSS_TABLES[ruleYear === '2025' ? '2025' : '2026'];
    const capped = Math.min(amount, table.ceiling);
    let prev = 0;
    let total = 0;
    for (const tier of table.brackets) {
      if (capped <= prev) break;
      const slice = Math.min(capped, tier.upTo) - prev;
      if (slice > 0) total += slice * tier.rate;
      prev = tier.upTo;
    }
    return Math.min(table.maxContribution, round2(total));
  }

  function computeProgressiveIRRF(base) {
    const b = Math.max(0, Number(base) || 0);
    if (b <= 0) return 0;
    for (const tier of IRRF_TABLE.brackets) {
      if (b <= tier.upTo) {
        return Math.max(0, round2(b * tier.rate - tier.deduct));
      }
    }
    return 0;
  }

  function computeIrrfRedutor(gross13, irrfBeforeRedutor, ruleYear) {
    if (ruleYear !== '2026' || irrfBeforeRedutor <= 0 || gross13 <= 0) return 0;
    const cfg = IRRF_TABLE.redutor2026;
    if (gross13 <= cfg.exemptUpTo) {
      return Math.min(irrfBeforeRedutor, cfg.maxRedutor);
    }
    if (gross13 <= cfg.taperUpTo) {
      const raw = round2(cfg.intercept - cfg.slope * gross13);
      return Math.min(irrfBeforeRedutor, Math.max(0, raw));
    }
    return 0;
  }

  function computeDecimo(rawConfig) {
    const cfg = normalizeConfig(rawConfig);
    const prorationRatio = cfg.monthsWorked / 12;
    const totalGross = round2(cfg.monthlyGross * prorationRatio);

    // Lei nº 4.749/1965: 1st installment (up to Nov 30) equals 50% of gross 13th without INSS/IRRF.
    const firstInstallment = round2(totalGross * 0.5);

    // 2nd installment (up to Dec 20) deducts full INSS and IRRF (exclusive taxation at source).
    const inss = computeINSS(totalGross, cfg.ruleYear);
    const legalDeductions = round2(inss + cfg.dependents * IRRF_TABLE.dependentDeduction);
    const simplifiedDiscount = totalGross > 0 ? IRRF_TABLE.simplifiedDiscount : 0;
    const usedSimplified = totalGross > 0 && simplifiedDiscount > legalDeductions;
    const appliedDeduction = Math.min(totalGross, usedSimplified ? simplifiedDiscount : legalDeductions);

    const irrfBase = Math.max(0, round2(totalGross - appliedDeduction));
    const irrfBeforeRedutor = computeProgressiveIRRF(irrfBase);
    const irrfRedutor = computeIrrfRedutor(totalGross, irrfBeforeRedutor, cfg.ruleYear);
    const irrf = Math.max(0, round2(irrfBeforeRedutor - irrfRedutor));

    const totalDeductions = round2(inss + irrf);
    const secondInstallment = Math.max(0, round2(totalGross - firstInstallment - totalDeductions));
    const totalNet = round2(firstInstallment + secondInstallment);

    const inssEffectivePct = totalGross > 0 ? round2((inss / totalGross) * 100) : 0;
    const irrfEffectivePct = totalGross > 0 ? round2((irrf / totalGross) * 100) : 0;
    const totalDeductionPct = totalGross > 0 ? round2((totalDeductions / totalGross) * 100) : 0;
    const netSharePct = totalGross > 0 ? round2((totalNet / totalGross) * 100) : 100;

    let irrfStatus = 'exempt';
    if (irrf > 0) {
      irrfStatus = irrfRedutor > 0 ? 'reduced' : 'standard';
    }

    return {
      config: cfg,
      totalGross,
      firstInstallment,
      secondInstallment,
      totalNet,
      inss,
      inssCeilingHit: totalGross > INSS_TABLES[cfg.ruleYear].ceiling,
      legalDeductions,
      simplifiedDiscount,
      usedSimplified,
      appliedDeduction,
      irrfBase,
      irrfBeforeRedutor,
      irrfRedutor,
      irrf,
      totalDeductions,
      inssEffectivePct,
      irrfEffectivePct,
      totalDeductionPct,
      netSharePct,
      irrfStatus
    };
  }

  return {
    INSS_TABLES,
    IRRF_TABLE,
    DEFAULT_CONFIG,
    round2,
    normalizeConfig,
    computeINSS,
    computeProgressiveIRRF,
    computeIrrfRedutor,
    computeDecimo
  };
});
