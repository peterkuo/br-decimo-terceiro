/* Single-engine calc.js backed by CalculatorKit + CalculatorDescriptor.
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 * Preserves legacy DecimoCalc API for seamless UI & test compatibility (zero duplicated tax math).
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.DecimoCalc = api;
  root.brDecimoTerceiroCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  const CK = (typeof module !== 'undefined' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module !== 'undefined' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('br-decimo-terceiro: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const DEFAULT_EVAL_DATE = '2026-12-18';
  const EVAL_DATES = Object.freeze({
    '2025': '2025-12-20',
    '2026': '2026-12-18'
  });

  const LAW_META = Object.freeze({
    region: DESC.LAW_META.region,
    jurisdiction: DESC.LAW_META.jurisdiction,
    taxYear: DESC.LAW_META.taxYear,
    effectiveFrom: DESC.LAW_META.effectiveFrom,
    effectiveTo: DESC.LAW_META.effectiveTo,
    reviewDue: DESC.LAW_META.reviewDue,
    authority: DESC.LAW_META.authority,
    officialUrl: DESC.LAW_META.officialUrl,
    checkedAt: DESC.LAW_META.checkedAt,
    timeZone: DESC.LAW_META.timeZone,
    currency: DESC.format.currency,
    ruleSetId: 'br-decimo-2026',
    sources: Object.freeze([...(DESC.LAW_META.sources || [])]),
    exclusions: Object.freeze([...(DESC.LAW_META.exclusions || [])]),
    assumptions: Object.freeze([...(DESC.LAW_META.assumptions || [])])
  });

  const STORAGE_KEYS = Object.freeze({
    language: 'br-decimo-terceiro.language',
    stateV1: 'br-decimo-terceiro.state.v1',
    stateV2: 'br-decimo-terceiro.state.v2'
  });

  function minorToMajor(strOrBig) {
    return Number(CK.formatMinorToDecimalString(BigInt(strOrBig), 2, '.'));
  }

  function buildInssTableView(params) {
    return Object.freeze({
      minWage: minorToMajor(params.inssMinWageMinor),
      ceiling: minorToMajor(params.inssCeilingMinor),
      maxContribution: minorToMajor(params.inssMaxContributionMinor),
      brackets: Object.freeze(
        params.inssTiers
          .filter(t => t.upTo !== null)
          .map(t => Object.freeze({
            upTo: minorToMajor(t.upTo),
            rate: Number(t.rateNum) / 1000
          }))
      )
    });
  }

  const INSS_TABLES = Object.freeze({
    '2026': buildInssTableView(DESC.params.br2026),
    '2025': buildInssTableView(DESC.params.br2025)
  });

  const br2026 = DESC.params.br2026;
  const IRRF_TABLE = Object.freeze({
    dependentDeduction: minorToMajor(br2026.irrfDependentDeductionMinor),
    simplifiedDiscount: minorToMajor(br2026.irrfSimplifiedDiscountMinor),
    brackets: Object.freeze(
      br2026.irrfTiers.map(t => Object.freeze({
        upTo: t.upTo === null ? Infinity : minorToMajor(t.upTo),
        rate: Number(t.rateNum) / 1000,
        deduct: Math.abs(minorToMajor(t.fixedMinor))
      }))
    ),
    redutor2026: Object.freeze({
      exemptUpTo: minorToMajor(br2026.redutorExemptUpToMinor),
      taperUpTo: minorToMajor(br2026.redutorTaperUpToMinor),
      maxRedutor: minorToMajor(br2026.redutorMaxMinor),
      intercept: Number(br2026.redutorInterceptMicro) / 1e8,
      slope: Number(br2026.redutorSlopeMicro) / 1e6
    })
  });

  const DEFAULT_CONFIG = Object.freeze({
    schemaVersion: 1,
    monthlyGross: 5500,
    monthsWorked: 12,
    dependents: 0,
    ruleYear: '2026'
  });

  const DEFAULTS = Object.freeze({
    monthlyGross: '5500.00',
    monthsWorked: '12',
    dependents: '0'
  });

  function round2(n) {
    const num = Number(n);
    if (!Number.isFinite(num) || num === 0) return 0;
    const neg = num < 0;
    const scaled = Math.abs(num) * 100;
    const ulp = Number.EPSILON * Math.max(1, scaled) * 4;
    return (neg ? -1 : 1) * Math.round(scaled + ulp) / 100;
  }

  function clamp(num, min, max, fallback) {
    const n = Number(num);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function toMinorBigInt(amount) {
    const num = Number(amount);
    if (!Number.isFinite(num) || num <= 0) return 0n;
    return BigInt(Math.round(round2(num) * 100));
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

  function evalDateForYear(ruleYear) {
    return ruleYear === '2025' ? EVAL_DATES['2025'] : EVAL_DATES['2026'];
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    if (raw.schemaVersion !== 2) return false;
    const mg = Number(raw.monthlyGross);
    const mw = Number(raw.monthsWorked);
    const dp = Number(raw.dependents);
    if (!Number.isFinite(mg) || mg < 0 || mg > 1000000) return false;
    if (!Number.isInteger(mw) || mw < 1 || mw > 12) return false;
    if (!Number.isInteger(dp) || dp < 0 || dp > 15) return false;
    if (raw.ruleYear !== '2025' && raw.ruleYear !== '2026') return false;
    return true;
  }

  function computeINSS(gross, ruleYear) {
    const amount = Math.max(0, Number(gross) || 0);
    if (amount <= 0) return 0;
    const minor = toMinorBigInt(amount);
    const res = engine.evaluate(
      {
        monthlyGross: CK.formatMinorToDecimalString(minor, 2, '.'),
        monthsWorked: '12',
        dependents: '0'
      },
      { evaluationDate: evalDateForYear(ruleYear) }
    );
    return res.actionsAllowed ? minorToMajor(res.snapshot.outputs.inss) : 0;
  }

  function computeProgressiveIRRF(base) {
    const bMinor = toMinorBigInt(base);
    if (bMinor <= 0n) return 0;
    for (const t of br2026.irrfTiers) {
      if (t.upTo === null || bMinor <= BigInt(t.upTo)) {
        const variable = CK.divRoundBigInt(bMinor * BigInt(t.rateNum), 1000n, 'HALF_UP');
        const total = variable + BigInt(t.fixedMinor);
        return total > 0n ? minorToMajor(total) : 0;
      }
    }
    return 0;
  }

  function computeIrrfRedutor(gross13, irrfBeforeRedutor, ruleYear) {
    if (ruleYear !== '2026') return 0;
    const gMinor = toMinorBigInt(gross13);
    const preMinor = toMinorBigInt(irrfBeforeRedutor);
    if (gMinor <= 0n || preMinor <= 0n) return 0;
    const exemptUpTo = BigInt(br2026.redutorExemptUpToMinor);
    const taperUpTo = BigInt(br2026.redutorTaperUpToMinor);
    const maxRed = BigInt(br2026.redutorMaxMinor);
    if (gMinor <= exemptUpTo) {
      return minorToMajor(preMinor < maxRed ? preMinor : maxRed);
    }
    if (gMinor <= taperUpTo) {
      const diff = BigInt(br2026.redutorInterceptMicro) - gMinor * BigInt(br2026.redutorSlopeMicro);
      const raw = CK.divRoundBigInt(diff, 1000000n, 'HALF_UP');
      const pos = raw > 0n ? raw : 0n;
      return minorToMajor(preMinor < pos ? preMinor : pos);
    }
    return 0;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null };
    }
    const evalDate = (options && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : evalDateForYear(input.ruleYear);
    const res = engine.evaluate(
      {
        monthlyGross: String(input.monthlyGross),
        monthsWorked: String(input.monthsWorked),
        dependents: String(input.dependents)
      },
      { evaluationDate: evalDate }
    );
    if (!res || !res.actionsAllowed) {
      return {
        ok: false,
        reason: res?.reason || 'validation-error',
        errorField: res?.errorField || null
      };
    }
    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate,
      reviewNotice: res.snapshot.reviewNotice
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = typeof v === 'bigint' ? v.toString() : v;
    }
    return out;
  }

  function computeDecimo(rawConfig) {
    const cfg = normalizeConfig(rawConfig);
    const grossMinor = toMinorBigInt(cfg.monthlyGross);
    const res = engine.evaluate(
      {
        monthlyGross: CK.formatMinorToDecimalString(grossMinor, 2, '.'),
        monthsWorked: String(cfg.monthsWorked),
        dependents: String(cfg.dependents)
      },
      { evaluationDate: evalDateForYear(cfg.ruleYear) }
    );
    const o = res.snapshot.outputs;
    return {
      ok: true,
      config: cfg,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate,
      reviewNotice: res.snapshot.reviewNotice,
      totalGross: minorToMajor(o.totalGross),
      firstInstallment: minorToMajor(o.firstInstallment),
      secondInstallment: minorToMajor(o.secondInstallment),
      totalNet: minorToMajor(o.totalNet),
      inss: minorToMajor(o.inss),
      inssCeilingHit: Boolean(o.inssCeilingHit),
      legalDeductions: minorToMajor(o.legalDeductions),
      simplifiedDiscount: minorToMajor(o.simplifiedDiscount),
      usedSimplified: Boolean(o.usedSimplified),
      appliedDeduction: minorToMajor(o.appliedDeduction),
      irrfBase: minorToMajor(o.irrfBase),
      irrfBeforeRedutor: minorToMajor(o.irrfBeforeRedutor),
      irrfRedutor: minorToMajor(o.irrfRedutor),
      irrf: minorToMajor(o.irrf),
      totalDeductions: minorToMajor(o.totalDeductions),
      inssEffectivePct: minorToMajor(o.inssEffectivePct),
      irrfEffectivePct: minorToMajor(o.irrfEffectivePct),
      totalDeductionPct: minorToMajor(o.totalDeductionPct),
      netSharePct: minorToMajor(o.netSharePct),
      irrfStatus: String(o.irrfStatus),
      inssBreakdown: o.inssBreakdown
    };
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    INSS_TABLES,
    IRRF_TABLE,
    DEFAULT_CONFIG,
    DEFAULTS,
    DEFAULT_EVAL_DATE,
    round2,
    normalizeConfig,
    isValidStateV2,
    computeINSS,
    computeProgressiveIRRF,
    computeIrrfRedutor,
    compute: evaluate,
    evaluate,
    computeDecimo
  });
});
