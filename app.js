'use strict';

const el = id => document.getElementById(id);
const storageKey = 'au-negative-gear.language';
const stateKey = 'au-negative-gear.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  salary: 120000,
  weeklyRent: 650,
  annualInterest: 40000,
  otherExpenses: 7800,
  depreciation: 6000,
  includeMedicare: true,
  purchasePrice: 750000,
  salePrice: 980000,
  buySellCosts: 45000,
  held12Months: true
});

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

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeState(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeState(DEFAULT_STATE);
    return normalizeState(parsed);
  } catch {
    return normalizeState(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private mode restrictions cleanly.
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

function formatAud(amount, signed = false) {
  const n = Math.round(amount);
  const abs = Math.abs(n).toLocaleString('en-US');
  if (n < 0) return '−A$' + abs;
  if (signed && n > 0) return '+A$' + abs;
  return 'A$' + abs;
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
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'au-negative-gear', v: ver, lang: code });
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

function svgEl(tag, attrs = {}, text = '') {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (text) node.textContent = text;
  return node;
}

function renderBracketChart(ng) {
  const svg = el('bracketSvg');
  if (!svg) return;
  const W = 640;
  const padL = 16;
  const padR = 16;
  const barW = W - padL - padR;
  const maxScale = Math.max(240000, ng.config.salary * 1.12);
  const xOf = v => padL + Math.min(1, Math.max(0, v / maxScale)) * barW;

  const tiers = [
    { min: 0, max: 18200, color: '#e6eee9', rate: '0%' },
    { min: 18200, max: 45000, color: '#d5e4db', rate: '16%' },
    { min: 45000, max: 135000, color: '#b7d0c2', rate: '30%' },
    { min: 135000, max: 190000, color: '#e9d3b0', rate: '37%' },
    { min: 190000, max: maxScale, color: '#e8c4be', rate: '45%' }
  ];

  const nodes = [];
  const barY = 38;
  const barH = 26;

  for (const tier of tiers) {
    const x1 = xOf(tier.min);
    const x2 = xOf(Math.min(maxScale, tier.max));
    if (x2 <= x1) continue;
    nodes.push(svgEl('rect', {
      x: x1, y: barY, width: Math.max(1, x2 - x1), height: barH,
      fill: tier.color, stroke: '#fffef9', 'stroke-width': 1
    }));
    if (x2 - x1 >= 34) {
      nodes.push(svgEl('text', {
        x: (x1 + x2) / 2, y: barY + 17,
        'text-anchor': 'middle', fill: '#252f28', 'font-size': 11, 'font-weight': 600
      }, tier.rate));
    }
  }

  // Bracket boundary ticks
  const ticks = [
    { val: 18200, label: '$18.2k' },
    { val: 45000, label: '$45k' },
    { val: 135000, label: '$135k' },
    { val: 190000, label: '$190k' }
  ];
  for (const tk of ticks) {
    const x = xOf(tk.val);
    nodes.push(svgEl('line', {
      x1: x, y1: barY + barH, x2: x, y2: barY + barH + 5,
      stroke: '#5b665e', 'stroke-width': 1
    }));
    nodes.push(svgEl('text', {
      x, y: barY + barH + 17,
      'text-anchor': 'middle', fill: '#5b665e', 'font-size': 10.5
    }, tk.label));
  }

  // Salary vs After-property marker pins
  const xSal = xOf(ng.config.salary);
  const xAfter = xOf(ng.taxableWithProperty);
  const shifted = Math.abs(xSal - xAfter) > 4;

  if (shifted) {
    const leftX = Math.min(xSal, xAfter);
    const spanW = Math.abs(xSal - xAfter);
    nodes.push(svgEl('rect', {
      x: leftX, y: barY - 6, width: spanW, height: 4,
      rx: 2, fill: ng.taxableRentalNet <= 0 ? '#2f5746' : '#9a5b13'
    }));
  }

  // Salary pin (top)
  nodes.push(svgEl('circle', {
    cx: xSal, cy: barY + barH / 2, r: 5.5,
    fill: '#252f28', stroke: '#fffef9', 'stroke-width': 1.8
  }));
  nodes.push(svgEl('text', {
    x: Math.min(W - 44, Math.max(44, xSal)), y: 20,
    'text-anchor': 'middle', fill: '#252f28', 'font-size': 11, 'font-weight': 700
  }, `Salary A$${Math.round(ng.config.salary / 1000)}k`));

  // After-property pin
  nodes.push(svgEl('circle', {
    cx: xAfter, cy: barY + barH / 2, r: 5.5,
    fill: '#2f5746', stroke: '#fffef9', 'stroke-width': 1.8
  }));
  nodes.push(svgEl('text', {
    x: Math.min(W - 50, Math.max(50, xAfter)), y: 98,
    'text-anchor': 'middle', fill: '#2f5746', 'font-size': 11, 'font-weight': 700
  }, `After Prop. A$${Math.round(ng.taxableWithProperty / 1000)}k`));

  svg.replaceChildren(...nodes);
}

function renderCgtChart(cgt, held12Months) {
  const svg = el('cgtSvg');
  if (!svg) return;
  const W = 640;
  const labelW = 112;
  const rightPad = 104;
  const trackW = W - labelW - rightPad;
  const maxVal = Math.max(1000, cgt.cgtNoDiscount);

  const rows = [
    {
      label: messages[currentLang()].cgtUnder12Tag,
      value: cgt.cgtNoDiscount,
      y: 16,
      active: !held12Months,
      color: !held12Months ? '#a63429' : '#c6c3b6'
    },
    {
      label: messages[currentLang()].cgtOver12Tag,
      value: cgt.cgtDiscounted,
      y: 50,
      active: held12Months,
      color: held12Months ? '#2f5746' : '#c6c3b6'
    }
  ];

  const nodes = [];
  for (const r of rows) {
    const w = cgt.grossCapitalGain > 0 ? Math.max(4, (r.value / maxVal) * trackW) : 4;
    nodes.push(svgEl('text', {
      x: 10, y: r.y + 15,
      fill: r.active ? '#252f28' : '#5b665e',
      'font-size': 12,
      'font-weight': r.active ? 700 : 500
    }, r.label));
    nodes.push(svgEl('rect', {
      x: labelW, y: r.y + 2, width: trackW, height: 18,
      rx: 6, fill: '#ebe8dd'
    }));
    nodes.push(svgEl('rect', {
      x: labelW, y: r.y + 2, width: w, height: 18,
      rx: 6, fill: r.color
    }));
    nodes.push(svgEl('text', {
      x: labelW + trackW + 10, y: r.y + 15,
      fill: r.active ? '#252f28' : '#5b665e',
      'font-size': 12,
      'font-weight': r.active ? 700 : 500
    }, formatAud(r.value)));
  }

  svg.replaceChildren(...nodes);
}

function render() {
  const code = currentLang();
  const t = messages[code];
  const res = evaluateScenario(state);
  state = res.config;
  const { ng, cgt } = res;

  // Hero card
  const pill = el('statusPill');
  const statusLabels = {
    negative: t.statusNegative,
    positive: t.statusPositive,
    neutral: t.statusNeutral
  };
  pill.dataset.status = ng.gearingStatus;
  pill.textContent = statusLabels[ng.gearingStatus];

  const heroLabel = el('heroLabel');
  heroLabel.textContent = ng.taxImpact > 0 ? t.heroRefundLabel
    : ng.taxImpact < 0 ? t.heroExtraTaxLabel
    : t.heroNeutralLabel;

  const refundEl = el('taxRefundValue');
  refundEl.textContent = formatAud(ng.taxImpact, true) + ' ' + t.perYear;
  refundEl.className = ng.taxImpact > 0 ? 'accent-text' : ng.taxImpact < 0 ? 'danger-text' : '';

  const wkEl = el('weeklyOutOfPocket');
  const wkPrefix = ng.weeklyAfterTax < 0 ? t.weeklyCostLabel : t.weeklySurplusLabel;
  wkEl.textContent = `${wkPrefix}: ${formatAud(ng.weeklyAfterTax, true)} ${t.perWeek}`;

  el('marginalRateValue').textContent = (ng.salaryMarginalRate * 100).toFixed(0) + '%';
  el('preTaxCashflowValue').textContent = formatAud(ng.preTaxCashflow, true);

  // Sync preset & toggle buttons
  for (const btn of document.querySelectorAll('[data-salary]')) {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.salary) === state.salary));
  }
  for (const btn of document.querySelectorAll('[data-held]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.held === 'true') === state.held12Months));
  }
  for (const btn of document.querySelectorAll('[data-medicare]')) {
    btn.setAttribute('aria-pressed', String((btn.dataset.medicare === 'true') === state.includeMedicare));
  }

  // Sync numeric inputs cleanly
  const syncInput = (id, val) => {
    const node = el(id);
    if (node && document.activeElement !== node) node.value = String(val);
  };
  syncInput('salary', state.salary);
  syncInput('weeklyRent', state.weeklyRent);
  syncInput('annualInterest', state.annualInterest);
  syncInput('otherExpenses', state.otherExpenses);
  syncInput('depreciation', state.depreciation);
  syncInput('purchasePrice', state.purchasePrice);
  syncInput('salePrice', state.salePrice);
  syncInput('buySellCosts', state.buySellCosts);

  el('annualRentEquiv').textContent = t.rentAnnualSuffix.replace('{amt}', Math.round(ng.annualRent).toLocaleString('en-US'));
  el('bracketLegend').textContent = `${formatAud(state.salary)} → ${formatAud(ng.taxableWithProperty)}`;

  // Negative gearing breakdown
  el('bdRent').textContent = formatAud(ng.annualRent);
  el('bdDed').textContent = formatAud(ng.totalDeductions);
  el('bdTaxNet').textContent = formatAud(ng.taxableRentalNet, true);
  el('bdAfterCash').textContent = formatAud(ng.afterTaxCashflow, true);

  // CGT breakdown
  el('cgtGain').textContent = formatAud(cgt.grossCapitalGain, true);
  el('cgtTaxable').textContent = formatAud(cgt.taxableGainSelected);
  el('cgtPayable').textContent = formatAud(cgt.cgtPayable);
  el('cgtNetGain').textContent = formatAud(cgt.netGainAfterCgt, true);

  const banner = el('cgtSavingBanner');
  if (cgt.grossCapitalGain < 0) {
    banner.textContent = t.cgtLossBanner;
  } else if (cgt.grossCapitalGain === 0) {
    banner.textContent = t.cgtZeroBanner;
  } else {
    banner.textContent = t.cgtSavingBanner.replace('{saving}', formatAud(cgt.discountSaving));
  }

  renderBracketChart(ng);
  renderCgtChart(cgt, state.held12Months);
}

// Wire numeric controls & steppers
function bindNumericControl(inputId, downId, upId, key, stepDelta, minVal) {
  const input = el(inputId);
  const apply = next => {
    state = normalizeState({ ...state, [key]: Math.max(minVal, next) });
    saveState();
    render();
  };
  el(downId).onclick = () => apply(state[key] - stepDelta);
  el(upId).onclick = () => apply(state[key] + stepDelta);
  input.oninput = () => {
    const v = Number(input.value);
    if (Number.isFinite(v) && v >= minVal) apply(v);
  };
  input.onblur = () => { input.value = String(state[key]); };
}

bindNumericControl('salary', 'salaryDown', 'salaryUp', 'salary', 5000, 0);
bindNumericControl('weeklyRent', 'rentDown', 'rentUp', 'weeklyRent', 25, 0);
bindNumericControl('annualInterest', 'interestDown', 'interestUp', 'annualInterest', 1000, 0);
bindNumericControl('otherExpenses', 'expensesDown', 'expensesUp', 'otherExpenses', 500, 0);
bindNumericControl('depreciation', 'depDown', 'depUp', 'depreciation', 500, 0);
bindNumericControl('purchasePrice', 'purchaseDown', 'purchaseUp', 'purchasePrice', 10000, 0);
bindNumericControl('salePrice', 'saleDown', 'saleUp', 'salePrice', 10000, 0);
bindNumericControl('buySellCosts', 'costsDown', 'costsUp', 'buySellCosts', 2000, 0);

for (const btn of document.querySelectorAll('[data-salary]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, salary: Number(btn.dataset.salary) });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-held]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, held12Months: btn.dataset.held === 'true' });
    saveState();
    render();
  };
}

for (const btn of document.querySelectorAll('[data-medicare]')) {
  btn.onclick = () => {
    state = normalizeState({ ...state, includeMedicare: btn.dataset.medicare === 'true' });
    saveState();
    render();
  };
}

function buildShareSummary() {
  const code = currentLang();
  const t = messages[code];
  const { ng, cgt } = evaluateScenario(state);
  return t.summaryTemplate
    .replace('{salary}', formatAud(state.salary))
    .replace('{rent}', formatAud(state.weeklyRent))
    .replace('{annualRent}', formatAud(ng.annualRent))
    .replace('{interest}', formatAud(state.annualInterest))
    .replace('{expenses}', formatAud(state.otherExpenses))
    .replace('{deprec}', formatAud(state.depreciation))
    .replace('{rentalNet}', formatAud(ng.taxableRentalNet, true))
    .replace('{taxImpact}', formatAud(ng.taxImpact, true))
    .replace('{afterTaxYr}', formatAud(ng.afterTaxCashflow, true))
    .replace('{afterTaxWk}', formatAud(ng.weeklyAfterTax, true))
    .replace('{holding}', state.held12Months ? '≥12m, 50% off' : '<12m, 0% off')
    .replace('{gain}', formatAud(cgt.grossCapitalGain, true))
    .replace('{cgt}', formatAud(cgt.cgtPayable))
    .replace('{saving}', formatAud(cgt.discountSaving));
}

el('shareBtn').onclick = async () => {
  const t = messages[currentLang()];
  const text = buildShareSummary();
  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(t.shareCopied);
      return;
    }
  } catch {
    // Fall through to toast notice.
  }
  showToast(t.shareFailed);
};

el('resetBtn').onclick = () => {
  lastUndoSnapshot = { ...state };
  state = normalizeState(DEFAULT_STATE);
  saveState();
  render();
  showToast(messages[currentLang()].resetDone, { durationMs: 4200, canUndo: true });
};

undoBtn.onclick = () => {
  if (!lastUndoSnapshot) return;
  state = normalizeState(lastUndoSnapshot);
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

// Global keyboard shortcut '?' to open Help when not typing in an input
document.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (!dialog.open) {
      event.preventDefault();
      dialog.showModal();
    }
  }
});

// Global error boundary fallback
window.addEventListener('error', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});
window.addEventListener('unhandledrejection', () => {
  showToast('Unexpected error. Use Reset if display looks wrong.', { durationMs: 3000 });
});

translate();
