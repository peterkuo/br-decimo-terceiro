'use strict';

const el = id => document.getElementById(id);
const storageKey = 'br-decimo-terceiro.language';
const stateKey = 'br-decimo-terceiro.state.v1';
const stateV2Key = 'br-decimo-terceiro.state.v2';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const { LAW_META, DEFAULT_CONFIG, normalizeConfig, isValidStateV2, computeDecimo } = globalThis.DecimoCalc;
const CK = globalThis.CalculatorKit;

let preserveExistingV2 = false;
let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function toV2Record(cfg) {
  return {
    schemaVersion: 2,
    monthlyGross: cfg.monthlyGross,
    monthsWorked: cfg.monthsWorked,
    dependents: cfg.dependents,
    ruleYear: cfg.ruleYear
  };
}

function loadState() {
  try {
    const rawV2 = localStorage.getItem(stateV2Key);
    if (rawV2 !== null) {
      let parsedV2 = null;
      try { parsedV2 = JSON.parse(rawV2); } catch {}
      if (parsedV2 && typeof parsedV2 === 'object' && isValidStateV2(parsedV2)) {
        return normalizeConfig(parsedV2);
      }
      // Preserve corrupt, invalid, or future-version v2 data untouched (no silent overwrite).
      preserveExistingV2 = true;
      const rawV1Fallback = localStorage.getItem(stateKey);
      if (rawV1Fallback) {
        const parsedFallback = JSON.parse(rawV1Fallback);
        if (parsedFallback && typeof parsedFallback === 'object') return normalizeConfig(parsedFallback);
      }
      return normalizeConfig(DEFAULT_CONFIG);
    }

    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_CONFIG);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_CONFIG);
    const migratedCfg = normalizeConfig(parsed);
    const candidate = JSON.stringify(toV2Record(migratedCfg));
    if (localStorage.getItem(stateV2Key) === null) {
      localStorage.setItem(stateV2Key, candidate);
      const readBack = localStorage.getItem(stateV2Key);
      if (readBack !== candidate) preserveExistingV2 = true;
    }
    return migratedCfg;
  } catch {
    return normalizeConfig(DEFAULT_CONFIG);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
    if (!preserveExistingV2) {
      localStorage.setItem(stateV2Key, JSON.stringify(toV2Record(state)));
    }
  } catch {
    // Ignore private mode or storage quota failures cleanly.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function formatBRL(amount) {
  const value = Math.abs(Number(amount) || 0);
  const formatted = value.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
  return (amount < 0 ? '−R$ ' : 'R$ ') + formatted;
}

function formatPct(pct) {
  const str = Number(pct || 0).toFixed(1);
  return currentLang() === 'pt' ? str.replace('.', ',') : str;
}

function fillText(template, vars) {
  return String(template).replace(/\{(\w+)\}/g, (_, k) => (Object.hasOwn(vars, k) ? vars[k] : ''));
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  el('appTitle').textContent = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'br-decimo-terceiro', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => { if (!choice) translate(); });
el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderSplitBar(res) {
  const svg = el('splitSvg');
  if (!svg) return;
  const W = 640;
  const H = 44;
  const barY = 8;
  const barH = 28;
  const padX = 4;
  const totalW = W - padX * 2;
  svg.replaceChildren();

  svg.append(svgEl('rect', {
    x: padX, y: barY, width: totalW, height: barH, rx: 8,
    fill: '#e2e0d5'
  }));

  if (res.totalGross <= 0) return;

  const segments = [
    { val: res.firstInstallment, fill: '#4d7c66' },
    { val: res.secondInstallment, fill: '#2f5746' },
    { val: res.inss, fill: '#c58a38' },
    { val: res.irrf, fill: '#b54a3f' }
  ];

  const clip = svgEl('clipPath', { id: 'splitBarClip' });
  clip.append(svgEl('rect', { x: padX, y: barY, width: totalW, height: barH, rx: 8 }));
  const defs = svgEl('defs');
  defs.append(clip);
  svg.append(defs);

  const group = svgEl('g', { 'clip-path': 'url(#splitBarClip)' });
  let curX = padX;
  for (const seg of segments) {
    if (seg.val <= 0) continue;
    const w = (seg.val / res.totalGross) * totalW;
    group.append(svgEl('rect', {
      x: curX.toFixed(2),
      y: barY,
      width: Math.max(0, w).toFixed(2),
      height: barH,
      fill: seg.fill
    }));
    curX += w;
  }
  svg.append(group);

  // Midline marker at 50% (1st vs 2nd+tax boundary)
  const midX = padX + totalW * 0.5;
  svg.append(svgEl('line', {
    x1: midX, y1: barY - 2, x2: midX, y2: barY + barH + 2,
    stroke: '#fffef9', 'stroke-width': '2'
  }));
}

function render() {
  const t = messages[currentLang()];
  const res = computeDecimo(state);

  el('totalNetValue').textContent = formatBRL(res.totalNet);
  el('effectiveDedBadge').textContent = fillText(t.effectiveDedBadge, {
    pct: formatPct(res.totalDeductionPct)
  });

  const pill = el('statusPill');
  pill.dataset.status = res.irrfStatus;
  pill.textContent = res.irrfStatus === 'exempt'
    ? t.statusExempt
    : res.irrfStatus === 'reduced'
      ? t.statusReduced
      : t.statusStandard;

  el('firstInstallmentValue').textContent = formatBRL(res.firstInstallment);
  el('secondInstallmentValue').textContent = formatBRL(res.secondInstallment);

  const salaryInput = el('salary');
  if (document.activeElement !== salaryInput) {
    salaryInput.value = String(state.monthlyGross);
  }
  syncAmountRange(el('salaryRange'), state.monthlyGross, 1621, 20000, 50);

  const monthsInput = el('months');
  if (document.activeElement !== monthsInput) {
    monthsInput.value = String(state.monthsWorked);
  }
  el('monthsRange').value = String(state.monthsWorked);
  el('proratedNote').textContent = fillText(t.proratedNote, {
    m: state.monthsWorked,
    val: formatBRL(res.totalGross)
  });

  const depInput = el('dependents');
  if (document.activeElement !== depInput) {
    depInput.value = String(state.dependents);
  }

  el('bdGrossLabel').textContent = fillText(t.bdGross, { m: state.monthsWorked });
  el('bdGross').textContent = formatBRL(res.totalGross);
  el('bdInss').textContent = res.inss > 0 ? formatBRL(-res.inss) : formatBRL(0);
  el('bdInssSub').textContent = res.inssCeilingHit
    ? t.bdInssCeiling
    : fillText(t.bdEffRate, { pct: formatPct(res.inssEffectivePct) });

  el('bdIrrf').textContent = res.irrf > 0 ? formatBRL(-res.irrf) : formatBRL(0);
  if (res.irrfRedutor > 0) {
    el('bdIrrfSub').textContent = fillText(t.bdIrrfRedutor, { val: formatBRL(res.irrfRedutor) });
  } else if (res.totalGross > 0 && res.usedSimplified) {
    el('bdIrrfSub').textContent = t.bdIrrfSimplified;
  } else {
    el('bdIrrfSub').textContent = fillText(t.bdIrrfLegal, { val: formatBRL(res.legalDeductions) });
  }

  el('bdNet').textContent = formatBRL(res.totalNet);
  el('bdNetSub').textContent = fillText(t.bdNetPct, { pct: formatPct(res.netSharePct) });
  el('disclaimerShort').textContent = fillText(t.disclaimerShort, { year: state.ruleYear });

  const reviewNoticeEl = el('reviewNotice');
  if (reviewNoticeEl) {
    const reviewStatus = CK && typeof CK.checkLawReviewDue === 'function'
      ? CK.checkLawReviewDue(LAW_META)
      : (res.reviewNotice || { due: false });
    if (reviewStatus && reviewStatus.due) {
      reviewNoticeEl.textContent = fillText(t.reviewDueNotice, { date: LAW_META.reviewDue });
      reviewNoticeEl.hidden = false;
    } else {
      reviewNoticeEl.hidden = true;
    }
  }

  for (const btn of document.querySelectorAll('.rule-btn')) {
    btn.setAttribute('aria-pressed', btn.dataset.ruleYear === state.ruleYear ? 'true' : 'false');
  }

  renderSplitBar(res);
}

function updateState(patch, save = true) {
  state = normalizeConfig({ ...state, ...patch });
  if (save) saveState();
  render();
}

el('salaryDown').onclick = () => updateState({ monthlyGross: Math.max(0, state.monthlyGross - 250) });
el('salaryUp').onclick = () => updateState({ monthlyGross: state.monthlyGross + 250 });
el('salary').addEventListener('input', e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v)) updateState({ monthlyGross: v });
});
el('salary').addEventListener('blur', () => render());
el('salaryRange').addEventListener('input', e => {
  updateState({ monthlyGross: Number(e.target.value) });
});

el('monthsDown').onclick = () => updateState({ monthsWorked: Math.max(1, state.monthsWorked - 1) });
el('monthsUp').onclick = () => updateState({ monthsWorked: Math.min(12, state.monthsWorked + 1) });
el('months').addEventListener('input', e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v)) updateState({ monthsWorked: v });
});
el('months').addEventListener('blur', () => render());
el('monthsRange').addEventListener('input', e => {
  updateState({ monthsWorked: Number(e.target.value) });
});

el('depDown').onclick = () => updateState({ dependents: Math.max(0, state.dependents - 1) });
el('depUp').onclick = () => updateState({ dependents: Math.min(15, state.dependents + 1) });
el('dependents').addEventListener('input', e => {
  const v = Number(e.target.value);
  if (Number.isFinite(v)) updateState({ dependents: v });
});
el('dependents').addEventListener('blur', () => render());

for (const btn of document.querySelectorAll('.rule-btn')) {
  btn.onclick = () => updateState({ ruleYear: btn.dataset.ruleYear });
}

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = computeDecimo(state);
  const text = fillText(t.summaryTemplate, {
    year: state.ruleYear,
    salary: formatBRL(state.monthlyGross),
    months: state.monthsWorked,
    deps: state.dependents,
    first: formatBRL(res.firstInstallment),
    second: formatBRL(res.secondInstallment),
    net: formatBRL(res.totalNet),
    inss: formatBRL(res.inss),
    irrf: formatBRL(res.irrf)
  });
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  lastUndoSnapshot = { ...state };
  state = normalizeConfig(DEFAULT_CONFIG);
  saveState();
  render();
  showToast(t.resetDone, { canUndo: true, durationMs: 4200 });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeConfig(lastUndoSnapshot);
  lastUndoSnapshot = null;
  saveState();
  render();
  clearTimeout(toastTimer);
  toast.classList.remove('show', 'has-action');
  undoBtn.hidden = true;
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
};

translate();

// Anchor the original step at the accepted amount. Keep the window while
// dragging so the opposite arrow can return to the starting amount.
function syncAmountRange(range, value, low, high, step) {
  const ticks = n => Math.floor(n / step + 1e-8);
  const offset = (value - Number(range.min)) / step;
  if (Number(range.step) !== step || value < Number(range.min) ||
      value > Number(range.max) || Math.abs(offset - Math.round(offset)) > 1e-8) {
    range.step = String(step);
    range.min = String(+(value - Math.max(0, ticks(value - low)) * step).toFixed(8));
    range.max = String(+(value + Math.max(0, ticks(high - value)) * step).toFixed(8));
  }
  range.value = String(value);
}
