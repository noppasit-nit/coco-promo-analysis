(() => {
'use strict';
const D = window.COCO_DATA, I = window.I18N, MI = window.MECH_I18N;
const DAY = 864e5;
let lang = (() => { try { return localStorage.getItem('cocoLang') || 'en'; } catch (e) { return 'en'; } })();
const plur = s => {
  if (typeof s !== 'string') return s;
  s = s.replace(/(\b\d[\d,]*) ([A-Za-z][A-Za-z-]*)\(s\)( are\b)?/g, (m, n, w, are) => { const one = n.replace(/,/g, '') === '1'; return n + ' ' + w + (one ? '' : 's') + (are ? (one ? ' is' : ' are') : ''); });
  s = s.replace(/(\b\d[\d,]*) ((?:[A-Za-z][A-Za-z0-9'’-]* )+)([A-Za-z][A-Za-z-]*)\(s\)/g, (m, n, mid, w) => n + ' ' + mid + w + (n.replace(/,/g, '') === '1' ? '' : 's'));
  return s.replace(/\b1 (accounts|cuts|days|windows)\b/g, (m, w) => '1 ' + w.slice(0, -1)).replace(/\b1 more accounts\b/g, '1 more account').replace(/\b(\d+)\/1 Malee cuts are\b/g, '$1/1 Malee cut is').replace(/\b1 Malee cuts\b/g, '1 Malee cut').replace(/\bran 1 cuts\b/g, 'ran 1 cut').replace(/^1 of (\d[\d,]*) comparable accounts were pricier/, '1 of $1 comparable accounts was pricier');
};
const t = (k, v = {}) => { let s = (I[lang] && I[lang][k] != null) ? I[lang][k] : (I.en[k] != null ? I.en[k] : k); for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b); return lang === 'en' ? plur(s) : s; };
const ml = k => (MI[lang] && MI[lang][k]) || k;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const parse = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtD = ms => { const d = new Date(ms); return lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
const fmtPick = ms => { const d = new Date(ms); const dd = String(d.getUTCDate()).padStart(2, '0'); return lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }) : dd + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
const fmtM = ms => { const d = new Date(ms); return lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { month: 'short', year: '2-digit', timeZone: 'UTC' }) : MON[d.getUTCMonth()] + ' ' + String(d.getUTCFullYear()).slice(2); };
const TD = window.TH_DATA || { chn: {}, variant: {}, mraw: {}, anom: [], detail: [] };
const bn = b => {
  if (b == null) return b;
  let s = b === 'Malee' && lang === 'th' ? 'มาลี' : String(b);
  if (lang === 'th') s = s.replace(/(\d+(?:\.\d+)?)\s*ml\b/gi, '$1 มล.');
  return s;
};
const chn = c => lang === 'th' ? (TD.chn[c] || c) : c;
const vrn = v => lang === 'th' ? (TD.variant[v] || v) : v;
const mr = (raw, key) => lang === 'th' ? (TD.mraw[raw] || (key ? ml(key) : raw)) : (raw || (key ? ml(key) : ''));
const anomTr = s => lang !== 'th' || !s ? s : String(s).split('; ').map(p => { for (const [re, to] of TD.anom) if (re.test(p)) return p.replace(re, to); return p; }).join(' · ');
const detTr = s => lang !== 'th' || s == null ? s : TD.detail.reduce((a, [re, to]) => a.replace(re, to), String(s));
const VER = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || ''; } catch (e) { return ''; } })();
const vq = VER ? '?v=' + VER : '';
const pct = (x, d = 0) => x == null ? t('na') : (x * 100).toFixed(d) + '%';
const n2 = x => x == null || x === '' ? t('na') : Number(x).toFixed(2);
const rnd = (x, n) => { const i = Math.floor(x * 1e6 + 0.5), q = 10 ** (6 - n); return Math.floor((i + q / 2) / q) / 10 ** n; };
const baht = (x, d = 2) => x == null ? t('na') : '฿' + rnd(Number(x), d).toFixed(d);
const bahtRsp = x => {
  if (x == null || x === '') return t('na');
  const v = rnd(Number(x), 2);
  return Math.abs(v - Math.round(v)) < 1e-9 ? baht(v, 0) : baht(v, 2);
};
const fmtPricier = p => {
  if (p == null || !isFinite(p)) return t('na');
  const shown = Number(Number(p).toFixed(0));
  if ((p < 35 && shown >= 35) || (p < 50 && shown >= 50)) return (Math.floor(p * 10 + 1e-9) / 10).toFixed(1) + '%';
  return shown + '%';
};
const nowrapView = s => lang === 'th' ? String(s).split('มุมมองนี้').join('<span class="nowrap">มุมมองนี้</span>') : esc(s);
const MALEE = '#D95F28', SLATE = '#475569';
const bottlesOf = p => {
  if (!p || p === 'single' || p === '?') return 1;
  const hit = (D.windows || []).find(w => w.pack_type === p && w.bottles);
  if (hit) return +hit.bottles || 1;
  const m = String(p).match(/^x(\d+)$/i);
  return m ? +m[1] : 1;
};
const PACKS = [...new Set([...(D.series || []).map(s => s.p), ...(D.windows || []).map(w => w.pack_type)].filter(p => p && p !== '?'))]
  .sort((a, b) => bottlesOf(a) - bottlesOf(b) || String(a).localeCompare(String(b)));
const SZ = (D.meta && D.meta.size_ml) || 1000, MULTI = SZ !== 1000;
const SIZE_VIEWS = ((window.SIZE_MANIFEST && window.SIZE_MANIFEST.length) ? window.SIZE_MANIFEST : [{ id: String(SZ), value: String(SZ), unit: 'ml' }])
  .map(s => ({ id: String(s.id), value: String(s.value || s.id), unit: s.unit || 'ml' }));
const sizeLbl = z => {
  const rec = SIZE_VIEWS.find(s => String(s.id) === String(z) || String(s.value) === String(z));
  const value = rec ? rec.value : String(z);
  const unit = rec ? rec.unit : 'ml';
  return lang === 'th' && unit === 'ml' ? value + ' มล.' : value + ' ' + unit;
};
const SKU_ML = {}; (D.series || []).forEach(s => { if (s.ml) SKU_ML[s.b] = s.ml; });
const eqML = b => (MULTI && SKU_ML[b] && SKU_ML[b] !== SZ) ? SKU_ML[b] : 0;
const mechGroup = w => {
  if (w.mechanic_key === 'member' || w.member_only) return 'member';
  return w.mech_group || (w.mechanic_key === 'nfor' || w.mechanic_key === 'bxgy' ? 'multi' : (['stamp', 'gwp', 'premium', 'points', 'pwp', 'basket', 'preorder', 'other'].includes(w.mechanic_key) ? 'nocut' : 'cut'));
};
const PASTEL = {
  cut: { fill: '#DBEAFE', stroke: '#93C5FD', ink: '#1E40AF' },
  multi: { fill: '#EDE9FE', stroke: '#C4B5FD', ink: '#5B21B6' },
  member: { fill: '#CCFBF1', stroke: '#5EEAD4', ink: '#115E59' },
  nocut: { fill: '#FFFFFF', stroke: '#94A3B8', ink: '#475569', dash: true }
};
const pastelLegend = () => `<div class="legend pastel-legend"><span class="leg-pill cut">${esc(t('gCut'))}</span><span class="leg-pill multi">${esc(t('gMulti'))}</span><span class="leg-pill member">${esc(t('gMember'))}</span><span class="leg-pill nocut">${esc(t('gNoCut'))}</span></div>`;
const pastelSeg = (k, extra = '') => { const p = PASTEL[k] || PASTEL.cut; return `background:${p.fill};color:${p.ink};border:1px ${p.dash ? 'dashed' : 'solid'} ${p.stroke};${extra}`; };
const GROUPS = [...new Set((D.windows || []).map(w => w.product_group || w.group).filter(Boolean))];
if (!GROUPS.length) GROUPS.push('Coco');
const FLAVORS = [...new Set((D.windows || []).map(w => w.variant).filter(v => v && v !== 'All'))];

const S = {};
D.series.forEach(s => { s.sd = parse(s.s); s.ed = s.sd + (s.u.length - 1) * DAY; S[[s.r, s.c, s.b, s.p].join('|')] = s; });
const getS = (r, c, b, p) => S[[r, c, b, p].join('|')];
const ALL_LANES = [...new Set(D.series.map(s => s.r + '|' + s.c))].sort((a, b) => a.localeCompare(b));
const LANES = (D.meta && D.meta.hide_empty_lanes)
  ? ALL_LANES.filter(l => D.series.some(s => s.r + '|' + s.c === l && s.b === 'Malee'))
  : ALL_LANES;
const W = D.windows.filter(w => w.start && w.end && !/date|size/.test(w.anomaly_type || '') && !w.duplicate_of)
  .map(w => Object.assign(w, { s: parse(w.start), e: parse(w.end) }));
const MIN_D = Math.min(...D.series.map(s => s.sd)), MAX_D = parse(D.meta.series_end);
const SERIES_Y0 = new Date(MIN_D).getUTCFullYear(), SERIES_Y1 = new Date(MAX_D).getUTCFullYear();

const st = { tab: 'overview', dsub: 'windows', group: GROUPS[0], retailer: '__all', channel: '__all', pack: 'single', comp: '__default', variant: '__all', mech: '__all', tourist: false, from: 0, to: MAX_D, page: 0, search: '', laneSearch: '', vs: 'main', unit: 'index', lane: '', laneComp: {}, laneUnit: {}, drill: null };
const NAV_KEY = 'cocoNav';
function saveNav() {
  try {
    sessionStorage.setItem(NAV_KEY, JSON.stringify({
      tab: st.tab, dsub: st.dsub, group: st.group, retailer: st.retailer, channel: st.channel, pack: st.pack,
      comp: st.comp, variant: st.variant, mech: st.mech, tourist: st.tourist, from: st.from, to: st.to,
      vs: st.vs, unit: st.unit, lane: st.lane, laneSearch: st.laneSearch, search: st.search,
      laneComp: st.laneComp, laneUnit: st.laneUnit, drill: st.drill, page: st.page,
      overviewScope, drillUnedited
    }));
  } catch (e) { }
}
function restoreNav() {
  const clearNav = () => { try { sessionStorage.removeItem(NAV_KEY); } catch (e) { } };
  try {
    const raw = sessionStorage.getItem(NAV_KEY); if (!raw) return;
    const o = JSON.parse(raw);
    if (!o || typeof o !== 'object' || Array.isArray(o)) { clearNav(); return; }
    const strKeys = ['tab', 'dsub', 'group', 'retailer', 'channel', 'pack', 'comp', 'variant', 'mech', 'vs', 'unit', 'lane', 'laneSearch', 'search', 'drill'];
    for (const k of strKeys) {
      if (o[k] == null) continue;
      if (typeof o[k] !== 'string') { clearNav(); return; }
    }
    if (o.tab != null && !['overview', 'lane', 'mech', 'data'].includes(o.tab)) { clearNav(); return; }
    if (o.dsub != null && !['windows', 'anom', 'match', 'method'].includes(o.dsub)) { clearNav(); return; }
    if (o.vs != null && !['main', 'all'].includes(o.vs)) { clearNav(); return; }
    if (o.unit != null && !['index', 'bottle', 'p100'].includes(o.unit)) { clearNav(); return; }
    if (o.from != null && (typeof o.from !== 'number' || !Number.isFinite(o.from))) { clearNav(); return; }
    if (o.to != null && (typeof o.to !== 'number' || !Number.isFinite(o.to))) { clearNav(); return; }
    if (o.tourist != null && typeof o.tourist !== 'boolean') { clearNav(); return; }
    if (o.laneComp != null && (typeof o.laneComp !== 'object' || Array.isArray(o.laneComp))) { clearNav(); return; }
    if (o.laneUnit != null && (typeof o.laneUnit !== 'object' || Array.isArray(o.laneUnit))) { clearNav(); return; }
    strKeys.forEach(k => { if (o[k] != null) st[k] = o[k]; });
    if (typeof o.tourist === 'boolean') st.tourist = o.tourist;
    if (o.from != null) st.from = Math.max(MIN_D, Math.min(MAX_D, o.from));
    if (o.to != null) st.to = Math.max(MIN_D, Math.min(MAX_D, o.to));
    if (st.from > st.to) { const x = st.from; st.from = st.to; st.to = x; }
    if (!GROUPS.includes(st.group)) st.group = GROUPS[0];
    if (o.laneComp) st.laneComp = o.laneComp;
    if (o.laneUnit) st.laneUnit = o.laneUnit;
    if (typeof o.page === 'number' && Number.isFinite(o.page) && o.page >= 0) st.page = Math.floor(o.page);
    if (st.drill && typeof st.drill !== 'string') st.drill = null;
    try { sessionStorage.setItem('cocoNavExtra', JSON.stringify({ overviewScope: o.overviewScope || null, drillUnedited: !!o.drillUnedited })); } catch (e2) { }
  } catch (e) { clearNav(); }
}
const setPreset = m => { st.to = MAX_D; if (!m) st.from = MIN_D; else { const d = new Date(MAX_D); d.setUTCMonth(d.getUTCMonth() - m); d.setUTCDate(d.getUTCDate() + 1); st.from = Math.max(MIN_D, d.getTime()); } };
setPreset(12);
restoreNav();
(function carryPreset() {
  try {
    const pk = sessionStorage.getItem('cocoPreset');
    if (!pk) return;
    sessionStorage.removeItem('cocoPreset');
    if (pk === 'all') setPreset(0);
    else if (pk === 'm3') setPreset(3);
    else if (pk === 'm6') setPreset(6);
    else if (pk === 'm12') setPreset(12);
  } catch (e) { }
})();

const lanesSel = () => LANES.filter(l => { const [r, c] = l.split('|'); return (st.retailer === '__all' || r === st.retailer) && (st.channel === '__all' || c === st.channel); });
const maleeHasPack = (l, p = st.pack) => { const [r, c] = String(l).split('|'); return !!getS(r, c, 'Malee', p); };
const maleePacksInFile = () => PACKS.filter(p => (D.series || []).some(s => s.b === 'Malee' && s.p === p));
const dataPacksInFile = () => PACKS.filter(p => (D.series || []).some(s => s.p === p) || (D.windows || []).some(w => w.pack_type === p));
const flavorOn = () => st.tab === 'data';
const lanesWithPack = () => lanesSel().filter(l => {
  if (!D.series.some(s => s.r + '|' + s.c === l && s.p === st.pack)) return false;
  if (D.meta && D.meta.hide_empty_lanes) return maleeHasPack(l);
  return true;
});
const rivalScopeLanes = () => lanesWithPack().filter(l => maleeHasPack(l));
const rivalWindowOk = w => {
  const l = w.retailer + '|' + w.channel;
  if (!maleeHasPack(l)) return false;
  const cp = compFor(l);
  return cp.ok && cp.brand === w.brand;
};
const pairedLaneSet = () => new Set(rivalScopeLanes().filter(l => compFor(l).ok));
const maleePairedOk = (w, paired = pairedLaneSet()) => w.brand === 'Malee' && paired.has(w.retailer + '|' + w.channel);
const allPackLanes = () => LANES.filter(l => {
  if (!D.series.some(s => s.r + '|' + s.c === l && s.p === st.pack)) return false;
  if (D.meta && D.meta.hide_empty_lanes) return maleeHasPack(l);
  return true;
});
const brandsAt = (l, p) => D.series.filter(s => s.r + '|' + s.c === l && (!p || s.p === p)).map(s => s.b);
function compFor(l) {
  const [r, c] = l.split('|');
  const atPack = brandsAt(l, st.pack).filter(b => b !== 'Malee');
  const anyPack = brandsAt(l).filter(b => b !== 'Malee');
  if (st.comp === '__default') {
    const d = D.defaults[`${r}|${c}|${st.pack}`];
    if (d) return { brand: d.default, def: d, ok: true };
    return { brand: null, ok: false, why: anyPack.length ? 'noMatchPack' : 'noComp' };
  }
  if (atPack.includes(st.comp)) return { brand: st.comp, ok: true, def: D.defaults[`${r}|${c}|${st.pack}`] };
  return { brand: st.comp, ok: false, why: anyPack.includes(st.comp) ? 'noMatchPack' : 'notSold' };
}
const rowGroup = r => r && (r.product_group || r.group);
const groupOk = r => GROUPS.length <= 1 || !rowGroup(r) || rowGroup(r) === st.group;
const wFilter = (w, opts = {}) =>
  groupOk(w) &&
  (st.retailer === '__all' || w.retailer === st.retailer) && (st.channel === '__all' || w.channel === st.channel) &&
  (opts.anyPack || w.pack_type === st.pack) && (!flavorOn() || st.variant === '__all' || w.variant === st.variant) &&
  (opts.ignoreMech || st.mech === '__all' || w.mechanic_key === st.mech) && (st.tourist || !w.tourist) && w.s <= st.to && w.e >= st.from;

function sStats(ser) {
  const o = { known: 0, promo: 0, cutDays: 0, cut: 0, dsum: 0, last: null, psum: 0 };
  if (!ser) return null;
  const b = bottlesOf(ser.p);
  const i0 = Math.max(0, Math.round((st.from - ser.sd) / DAY)), i1 = Math.min(ser.u.length - 1, Math.round((st.to - ser.sd) / DAY));
  for (let i = i0; i <= i1; i++) {
    const u = st.tourist ? ser.ut[i] : ser.u[i]; if (u == null) continue;
    o.known++; o.psum += u; const f = ser.f[i];
    if (st.tourist ? f & 8 : f & 1) o.promo++;
    if (st.tourist ? f & 16 : f & 2) o.cutDays++;
    if ((st.tourist ? f & 16 : f & 2) && ser.rsp[i]) { o.cut++; o.dsum += 1 - u / (ser.rsp[i] / b); }
  }
  for (let i = ser.u.length - 1; i >= 0; i--) if (ser.u[i] != null) { o.last = ser.sd + i * DAY; break; }
  o.pd = o.known ? o.cutDays / o.known : null; o.depth = o.cut ? o.dsum / o.cut : null; o.avg = o.known ? o.psum / o.known : null;
  return o;
}
function idxSeries(m, c) {
  const out = []; if (!m || !c) return out;
  for (let d = st.from; d <= st.to; d += DAY) {
    const im = Math.round((d - m.sd) / DAY), ic = Math.round((d - c.sd) / DAY);
    const um = im >= 0 && im < m.u.length ? (st.tourist ? m.ut[im] : m.u[im]) : null;
    const uc = ic >= 0 && ic < c.u.length ? (st.tourist ? c.ut[ic] : c.u[ic]) : null;
    out.push({ d, m: um, c: uc, i: (um != null && uc != null) ? um / uc * 100 : null });
  }
  return out;
}
const bandCache = {};
function bandFor(r, c, p, b) {
  if (!b) return null;
  const key = [r, c, p, b, st.from, st.to].join('|'); if (key in bandCache) return bandCache[key];
  const m = getS(r, c, 'Malee', p), cs = getS(r, c, b, p), bot = bottlesOf(p);
  if (!m || !cs) return (bandCache[key] = null);
  const calc = (lo, hi) => { const v = [];
    for (let d = Math.max(lo, m.sd, cs.sd); d <= Math.min(hi, m.ed, cs.ed); d += DAY) { const a = m.rsp[Math.round((d - m.sd) / DAY)], q = cs.rsp[Math.round((d - cs.sd) / DAY)]; if (a && q) v.push(a / q * 100); }
    return v; };
  const med = a => { const x = a.slice().sort((p1, p2) => p1 - p2), n = x.length; return n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2; };
  let lo = st.from, hi = st.to, basis = 'range', v = calc(lo, hi);
  if (v.length < 30) { lo = MIN_D; hi = MAX_D; basis = 'all'; v = calc(lo, hi); }
  if (!v.length) return (bandCache[key] = null);
  const cr = []; for (let d = Math.max(lo, m.sd, cs.sd); d <= Math.min(hi, m.ed, cs.ed); d += DAY) { const a = m.rsp[Math.round((d - m.sd) / DAY)], q = cs.rsp[Math.round((d - cs.sd) / DAY)]; if (a && q) cr.push(q / bot); }
  const base = rnd(med(v), 1), h = D.meta.band_half, crm = med(cr);
  return (bandCache[key] = { base, lo: rnd(base - h, 1), hi: rnd(base + h, 1), n: v.length, basis, comp_rsp: crm, brand: b, baht_lo: crm * (base - h) / 100, baht_hi: crm * (base + h) / 100 });
}
const PACK_IMG = SZ === 1000 ? { Malee: ['malee-namhom', 'malee-young'], Chaba: ['chaba'], 'Coco Love': ['coco-love'], 'Coco Max': ['coco-max'], Tipco: ['tipco'], UFC: ['ufc'], Unif: ['unif-cocodee'], 'Coco Dee': ['unif-cocodee'], if: ['if'] } : SZ === 350 ? { Malee: ['malee-namhom-350', 'malee-young-350'], 'Coco Max': ['coco-max-350'], if: ['if-350'], 'Coco Love': ['coco-love-350'], 'Thai Coco': ['thai-coco-350'], 'Magic Farm Fresh 250 ml': ['magic-farm-fresh-250'] } : { Malee: ['malee-young-330'], 'Coco Love': ['coco-love-330'], if: ['if-330'], 'Chaba 310 ml': ['chaba-310'], 'UFC 500 ml': ['ufc-500'] };
const shot = (b, cls = 'pshot') => {
  const imgs = PACK_IMG[b] || [];
  if (!imgs.length) return '';
  return imgs.map(f => `<img class="${cls}" src="assets/packshots/${f}.webp${vq}" alt="${esc(bn(b))}" loading="lazy">`).join('');
};
function classifyDays(m, cs, band) {
  const out = [];
  const g = (s, d) => { if (!s) return [null, false]; const i = Math.round((d - s.sd) / DAY); if (i < 0 || i >= s.u.length) return [null, false]; const f = s.f[i]; return [st.tourist ? s.ut[i] : s.u[i], !!(st.tourist ? f & 16 : f & 2)]; };
  for (let d = st.from; d <= st.to; d += DAY) {
    const [um, mc] = g(m, d), [uc, cc] = g(cs, d);
    const z = { d, um, uc, mc, cc, cls: 'none', shade: 0, reason: '', i: null };
    if (um != null && uc != null && band) {
      const i = um / uc * 100; z.i = i;
      if (i > band.hi) { z.cls = 'above'; z.shade = i - band.hi <= 5 ? 1 : 2; z.reason = cc && !mc ? 'comp_promo' : cc && mc ? 'both_shallower' : !mc ? 'neither' : 'malee_promo_shallow'; }
      else if (i < band.lo) { z.cls = 'below'; z.shade = band.lo - i <= 5 ? 1 : 2; }
      else z.cls = 'in';
    }
    out.push(z);
  }
  return out;
}
function zoneStats(zs) {
  const o = { n: 0, in: 0, above: 0, below: 0, none: 0 };
  zs.forEach(z => { if (z.cls === 'none') { o.none++; return; } o.n++; o[z.cls]++; });
  return o;
}
const medOf = a => { const x = a.filter(v => v != null).sort((p, q) => p - q), n = x.length; return !n ? null : n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2; };
const meanOf = a => a.length ? a.reduce((p, q) => p + q, 0) / a.length : null;
function compForLane(l) {
  const pick = st.laneComp && st.laneComp[l];
  if (!pick) return compFor(l);
  const [r, c] = l.split('|');
  const atPack = brandsAt(l, st.pack).filter(b => b !== 'Malee');
  const anyPack = brandsAt(l).filter(b => b !== 'Malee');
  if (atPack.includes(pick)) return { brand: pick, ok: true, def: D.defaults[`${r}|${c}|${st.pack}`] };
  return { brand: pick, ok: false, why: anyPack.includes(pick) ? 'noMatchPack' : 'notSold' };
}
function laneInfo(l, useLaneComp) {
  const [r, c] = l.split('|');
  const m = getS(r, c, 'Malee', st.pack), cp = useLaneComp ? compForLane(l) : compFor(l), cs = cp.ok ? getS(r, c, cp.brand, st.pack) : null;
  const ms = sStats(m), cst = sStats(cs);
  const ix = idxSeries(m, cs).filter(x => x.i != null);
  const ws = W.filter(w => w.retailer === r && w.channel === c && wFilter(w, { ignoreMech: true }));
  const mw = ws.filter(w => w.brand === 'Malee'), cw = cs ? ws.filter(w => w.brand === cp.brand) : [];
  const band = cp.ok ? bandFor(r, c, st.pack, cp.brand) : null; const zs = (m && cs) ? classifyDays(m, cs, band) : []; const zst = zoneStats(zs);
  return { band, zs, zst, l, r, c, m, cp, cs, ms, cst, ix, avgIdx: ix.length ? ix.reduce((a, x) => a + x.i, 0) / ix.length : null, mw, cw };
}
const acCache = {};
function avgComp(l) {
  const key = [l, st.pack, st.from, st.to, st.tourist, flavorOn() ? st.variant : '__all'].join('|'); if (key in acCache) return acCache[key];
  const [r, c] = l.split('|'); const m = getS(r, c, 'Malee', st.pack);
  const comps = [...new Set(brandsAt(l, st.pack))].filter(b => b !== 'Malee').map(b => ({ b, s: getS(r, c, b, st.pack) })).filter(x => x.s).map(x => Object.assign(x, { st: sStats(x.s) })).filter(x => x.st && x.st.known > 0);
  if (!m || !comps.length) return (acCache[key] = null);
  const ms = sStats(m); if (!ms || !ms.known) return (acCache[key] = null);
  const get = (s, d) => { const i = Math.round((d - s.sd) / DAY); if (i < 0 || i >= s.u.length) return [null, null]; return [st.tourist ? s.ut[i] : s.u[i], s.rsp[i]]; };
  const idx = [], ridx = [], mavg = [], cavg = [];
  for (let d = st.from; d <= st.to; d += DAY) {
    const [mu, mrsp] = get(m, d); const cu = [], cr = [];
    comps.forEach(x => { const [u, rr] = get(x.s, d); if (u != null) cu.push(u); if (rr) cr.push(rr); });
    if (mu != null && cu.length) { idx.push(mu / meanOf(cu) * 100); mavg.push(mu); cavg.push(meanOf(cu)); }
    if (mrsp && cr.length) ridx.push(mrsp / meanOf(cr) * 100);
  }
  const base = medOf(ridx), pr = idx.length && base != null ? idx.filter(i => i > base + 5).length / idx.length * 100 : null;
  return (acCache[key] = { n: comps.length, brands: comps.map(x => x.b), mCut: ms.pd, cCut: meanOf(comps.map(x => x.st.pd).filter(v => v != null)),
    mAvg: meanOf(mavg), cAvg: meanOf(cavg), rsp: base, avg: meanOf(idx), pricier: pr, days: idx.length });
}
function listPremium(l) {
  const a = avgComp(l); if (!a || a.rsp == null) return null; return a.rsp - 100;
}
function laneRead(x, vsAll) {
  if (!x.m) return { pct: null, idx: null, mAvg: null, cAvg: null, days: 0, above: 0, status: ['grey', 'stNoData'], rival: t('na') };
  if (vsAll) {
    const a = avgComp(x.l);
    if (!a || a.pricier == null) return { pct: null, idx: a && a.avg, mAvg: x.ms && x.ms.avg, cAvg: a && a.cAvg, days: a ? a.days : 0, above: 0, status: ['grey', 'stNoData'], rival: t('allRivals') };
    const p = a.pricier, prem = a.rsp != null ? a.rsp - 100 : null;
    let status;
    if (p >= 50) status = ['red', 'stRed'];
    else if (p >= 35) status = ['amber', 'stWatch'];
    else if (prem != null && prem >= 6) status = ['amber', 'stList'];
    else status = ['green', 'stOk'];
    return { pct: p, idx: a.avg, mAvg: a.mAvg, cAvg: a.cAvg, days: a.days, above: Math.round(p / 100 * a.days), status, rival: t('allRivals'), n: a.n };
  }
  if (!x.cs || !x.zst || !x.zst.n) return { pct: null, idx: x.avgIdx, mAvg: x.ms && x.ms.avg, cAvg: x.cst && x.cst.avg, days: x.zst ? x.zst.n : 0, above: 0, status: ['grey', 'stNoData'], rival: x.cp.brand || t('na') };
  const p = x.zst.above / x.zst.n * 100, prem = listPremium(x.l);
  let status;
  if (p >= 50) status = ['red', 'stRed'];
  else if (p >= 35) status = ['amber', 'stWatch'];
  else if (prem != null && prem >= 6) status = ['amber', 'stList'];
  else status = ['green', 'stOk'];
  return { pct: p, idx: x.avgIdx, mAvg: x.ms && x.ms.avg, cAvg: x.cst && x.cst.avg, days: x.zst.n, above: x.zst.above, status, rival: x.cp.brand };
}
const hasRealStatus = r => !!(r && r.status && r.status[1] && r.status[1] !== 'stNoData' && r.pct != null);

const LOGOS = { 'Tops': 'tops', 'Tops Daily': 'tops', 'Big C': 'bigc', 'Big C Mini': 'bigc-mini', 'CJ Express': 'cj', "Lotus's": 'lotuss', "Lotus's Go Fresh": 'lotuss', '7-Eleven (CPALL)': '7-eleven', 'Makro': 'makro', 'Villa': 'villa', 'The Mall': 'themall', 'Foodland': 'foodland', 'Max Valu': 'maxvalu', 'CFW': 'cfw', 'Jiffy': 'jiffy', 'PT': 'pt' };
const RET_ALIAS = { 'Tops': ['ท็อปส์', 'tops'], 'Tops Daily': ['ท็อปส์', 'tops daily'], 'Big C': ['บิ๊กซี', 'big c'], 'Big C Mini': ['บิ๊กซี มินิ'], 'CJ Express': ['ซีเจ'], "Lotus's": ['โลตัส', 'โลตัสไฮเปอร์'], "Lotus's Go Fresh": ['โลตัส'], '7-Eleven (CPALL)': ['เซเว่น', 'เซเว่นอีเลฟเว่น'], 'Makro': ['แม็คโคร', 'แมคโคร', 'makro'], 'Villa': ['วิลล่า'], 'The Mall': ['เดอะมอลล์'], 'Foodland': ['ฟู้ดแลนด์'], 'Max Valu': ['แม็กซ์แวลู'], 'CFW': ['ซีเอฟดับบลิว'], 'Jiffy': ['จิฟฟี่'], 'PT': ['พีที'] };
const hasSizeTok = s => /\d+(?:\.\d+)?\s*(ml|oz|มล\.?)/i.test(String(s || ''));
const rivalSizeLbl = b => (hasSizeTok(b) || hasSizeTok(bn(b))) ? bn(b) : (bn(b) + ' ' + sizeLbl(SZ));
const laneHay = (r, c) => [r, c, chn(c), ...(RET_ALIAS[r] || [])].join(' ').toLowerCase();
const laneKnown = l => ALL_LANES.includes(l) || LANES.includes(l);
const maleePacksAt = l => { const [r, c] = l.split('|'); return PACKS.filter(p => getS(r, c, 'Malee', p)); };
const pricedOn = (ser, d) => {
  if (!ser) return null;
  const i = Math.round((d - ser.sd) / DAY);
  if (i < 0 || i >= ser.u.length) return null;
  return st.tourist ? ser.ut[i] : ser.u[i];
};
const packHasComparableRivalDays = (l, p) => {
  const [r, c] = l.split('|');
  const m = getS(r, c, 'Malee', p); if (!m) return false;
  let rivals = D.series.filter(s => s.r === r && s.c === c && s.p === p && s.b !== 'Malee');
  if (st.comp !== '__default') rivals = rivals.filter(s => s.b === st.comp);
  if (!rivals.length) return false;
  for (let d = Math.max(st.from, m.sd); d <= Math.min(st.to, m.ed); d += DAY) {
    if (pricedOn(m, d) == null) continue;
    if (rivals.some(cs => pricedOn(cs, d) != null)) return true;
  }
  return false;
};
const rivalNoun = (plural = true) => {
  if (st.comp !== '__default') return bn(st.comp);
  return plural ? t('mainRivals') : t('mainRival');
};
const vsAllMode = () => st.vs === 'all';
const proposedBrands = () => {
  const M = (D.match || (D.meta && D.meta.match) || { rows: [] });
  return new Set((M.rows || []).filter(r => r.malee_size === SZ && /^Proposed/.test(String(r.status || ''))).map(r => {
    const size = r.competitor_size_ml;
    if (size && size !== SZ) return r.competitor_brand + ' ' + size + ' ml';
    return r.competitor_brand;
  }));
};
const viewHasProposed = () => {
  if (!vsAllMode()) return false;
  const prop = proposedBrands();
  return rivalScopeLanes().some(l => {
    const a = avgComp(l);
    return !!(a && a.brands && a.brands.some(b => prop.has(b)));
  });
};
const equivLbl = brand => (MULTI && brand && eqML(brand)) ? ' (' + t('mlEquiv', { z: sizeLbl(SZ) }) + ')' : '';
const avgWithEquiv = (v, brand) => v == null ? t('na') : baht(v) + equivLbl(brand);
function dropStaleLaneComp() {
  if (!st.laneComp) return;
  Object.keys(st.laneComp).forEach(l => {
    const pick = st.laneComp[l];
    if (!pick || !brandsAt(l, st.pack).includes(pick)) delete st.laneComp[l];
  });
}
const multiPacksAt = l => maleePacksAt(l).filter(p => p !== st.pack && bottlesOf(p) > 1 && packHasComparableRivalDays(l, p));
const packLbl = p => {
  const k = 'pack_' + p;
  if ((I[lang] && I[lang][k] != null) || (I.en && I.en[k] != null)) return t(k);
  const n = bottlesOf(p);
  return n <= 1 ? t('pack_single') : (lang === 'th' ? 'แพ็ก ' + n + ' ขวด (' + p + ')' : 'Pack of ' + n + ' (' + p + ')');
};
const packPhrase = p => p === 'single' ? t('packSingleSub') : packLbl(p);
const packDataPhrase = p => {
  if (!p || p === 'single') return t('packSingleData');
  const n = bottlesOf(p);
  return n > 1 ? t('packMultiData', { n }) : packLbl(p);
};
const rAbbr = r => r.replace(/[^A-Za-z0-9]/g, '').slice(0, 3).toUpperCase();
const rLogo = r => LOGOS[r] ? `<span class="rlogo-slot"><img class="rlogo" src="assets/logos/${LOGOS[r]}.png${vq}" alt="" aria-hidden="true" loading="lazy" data-b="${rAbbr(r)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'rbadge',textContent:this.dataset.b}))"></span>` : `<span class="rlogo-slot"><span class="rbadge">${rAbbr(r)}</span></span>`;
const retName = r => `<span class="rname">${rLogo(r)}${esc(r)}</span>`;
const laneLabel = l => { const [r, c] = l.split('|'); return `${retName(r)} <span class="hint">· ${esc(chn(c))}</span>`; };
const brandTag = (b, col) => `<span class="brand-dot" style="background:${col}"></span>${esc(bn(b))}`;
const packTypeLbl = p => !p ? p : (lang === 'th' && /^aseptic$/i.test(p) ? t('packAseptic') : p);
const setByLbl = s => {
  if (!s) return s;
  if (s === 'Analyst, 1 Dec 2026') return t('setByAnalyst');
  if (s === 'Existing 1000 ml rule (unchanged from v8.2)' || s === 'Existing 1000 ml rule') return t('setByExisting');
  return s;
};
function kpiEachNote(redRivals, nLanes, redN, oneRival) {
  if (st.vs === 'all') return t(nLanes === 1 ? 'kpiRedAllOne' : 'kpiRedAll');
  if (st.comp !== '__default') return t(nLanes === 1 ? 'kpiRedEachOne' : 'kpiRedComp', { rival: bn(st.comp), c: bn(st.comp) });
  if (redN === 1 || nLanes === 1) return t('kpiRedEachOne', { rival: oneRival || redRivals });
  return t('kpiRedEach', { rivals: redRivals });
}
function secondaryFilterCount() {
  let n = 0;
  if (periodKey() !== 'm12') n++;
  if (st.tab !== 'overview' && st.mech !== '__all') n++;
  if (st.pack !== 'single') n++;
  if (st.comp !== '__default') n++;
  if (st.tourist) n++;
  if (st.vs === 'all') n++;
  if (flavorOn() && st.variant !== '__all') n++;
  return n;
}
let filtersOpen = false;
let chromeFolded = false;
let filtersManualOpen = false;
let foldTick = 0;
function periodChip() {
  const pk = periodKey();
  if (pk === 'all') return t('all');
  if (pk === 'm3') return t('preset3');
  if (pk === 'm6') return t('preset6');
  if (pk === 'm12') return t('preset12');
  return fmtPick(st.from) + ' – ' + fmtPick(st.to);
}
function filterSummaryParts() {
  const parts = [groupLabel(st.group), sizeLbl(SZ)];
  if (flavorOn() && st.variant !== '__all') parts.push(flavorLabel(st.variant));
  if (st.pack !== 'single') parts.push(packLbl(st.pack));
  parts.push(st.channel === '__all' ? t('allChannels') : chn(st.channel));
  parts.push(st.retailer === '__all' ? t('allAccounts') : st.retailer);
  parts.push(periodChip());
  if (st.comp !== '__default') parts.push(bn(st.comp));
  if (st.vs === 'all') parts.push(t('vsAll'));
  if (st.tourist) parts.push(t('fTourist'));
  if (st.tab !== 'overview' && st.mech !== '__all') parts.push(ml(st.mech));
  return parts;
}
function renderFilterChips() {
  const el = $('filterChips'); if (!el) return;
  const parts = filterSummaryParts();
  el.innerHTML = parts.map((p, i) => `${i ? '<span class="filter-chip-sep">·</span>' : ''}<span class="filter-chip">${esc(p)}</span>`).join('');
}
function popoverOpen() {
  const more = $('morePop'), cal = $('calPop');
  return (more && !more.classList.contains('hidden')) || (cal && !cal.classList.contains('hidden'));
}
let chromeFullH = 0;
function applyChromeFold() {
  const chrome = document.querySelector('.chrome');
  const spacer = $('chromeSpacer');
  if (!chrome) return;
  const folded = chromeFolded && !filtersManualOpen;
  const expanded = chromeFolded && filtersManualOpen;
  if (!chromeFolded) chromeFullH = chrome.getBoundingClientRect().height;
  chrome.classList.toggle('chrome-folded', folded);
  chrome.classList.toggle('chrome-expanded', expanded);
  const btn = $('compactFiltersToggle');
  if (btn) {
    btn.textContent = expanded ? t('hideFilters') : t('filtersCompact');
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }
  renderFilterChips();
  if (spacer) {
    const nowH = chrome.getBoundingClientRect().height;
    const gap = Math.max(0, Math.round((chromeFullH || nowH) - nowH));
    spacer.style.height = gap + 'px';
    spacer.classList.toggle('on', gap > 0);
    spacer.hidden = gap <= 0;
  }
}
function syncChromeFold() {
  const y = window.scrollY || window.pageYOffset || 0;
  if (y <= 30) {
    chromeFolded = false;
    filtersManualOpen = false;
  } else if (y >= 90 && !filtersManualOpen && !popoverOpen()) {
    chromeFolded = true;
  }
  applyChromeFold();
}
function scheduleChromeFold() {
  if (foldTick) return;
  foldTick = requestAnimationFrame(() => { foldTick = 0; syncChromeFold(); });
}
function syncMobileFilters() {
  const box = $('filterBox'), btn = $('filtersToggle'), badge = $('filtBadge');
  if (!box || !btn) return;
  const n = secondaryFilterCount();
  btn.innerHTML = `${esc(t('filtersToggle'))} <span class="filt-badge${n ? '' : ' hidden'}" id="filtBadge">${n}</span>`;
  btn.setAttribute('aria-expanded', filtersOpen ? 'true' : 'false');
  box.classList.toggle('filters-open', filtersOpen);
  applyChromeFold();
}

function opt(sel, items, val) { sel.innerHTML = items.map(([v, l]) => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(l)}</option>`).join(''); }
let note = '';
function periodKey() {
  if (st.to === MAX_D) { if (st.from === MIN_D) return 'all'; for (const m of [3, 6, 12]) { const d = new Date(MAX_D); d.setUTCMonth(d.getUTCMonth() - m); d.setUTCDate(d.getUTCDate() + 1); if (Math.max(MIN_D, d.getTime()) === st.from) return 'm' + m; } }
  return 'custom';
}
function flavorLabel(v) {
  if (v === '__all') return t('allFlavors');
  if (v === 'Green') return t('varGreen');
  if (v === 'Namhom') return t('varNamhom');
  return vrn(v);
}
function groupLabel(g) { return g === 'Coco' ? t('groupCoco') : g; }
function buildFilters() {
  opt($('fGroup'), GROUPS.map(g => [g, groupLabel(g)]), st.group);
  if (st.variant !== '__all' && !FLAVORS.includes(st.variant)) st.variant = '__all';
  opt($('fFlavor'), [['__all', t('allFlavors')], ...FLAVORS.map(v => [v, flavorLabel(v)])], st.variant);
  const flavorWrap = $('fFlavor') && $('fFlavor').closest('.f-group');
  if (flavorWrap) flavorWrap.classList.toggle('hidden', !flavorOn());
  opt($('fSize'), SIZE_VIEWS.map(s => [s.id, sizeLbl(s.id)]), String(SZ));
  if ($('fSize')) { $('fSize').value = String(SZ); $('fSize').setAttribute('autocomplete', 'off'); }
  const chans = [...new Set(LANES.map(l => l.split('|')[1]))].sort();
  if (st.channel !== '__all' && !chans.includes(st.channel)) { note = t('noteChanReset', { c: chn(st.channel), z: sizeLbl(SZ) }); st.channel = '__all'; }
  opt($('fChannel'), [['__all', t('allChannels')], ...chans.map(c => [c, chn(c)])], st.channel);
  const rets = [...new Set(LANES.filter(l => st.channel === '__all' || l.endsWith('|' + st.channel)).map(l => l.split('|')[0]))].sort((a, b) => a.localeCompare(b));
  if (st.retailer !== '__all' && !rets.includes(st.retailer)) {
    const acctInSize = LANES.some(l => l.startsWith(st.retailer + '|'));
    note = t(!acctInSize || st.channel === '__all' ? 'noteAcctResetSize' : 'noteAcctReset', { a: st.retailer, z: sizeLbl(SZ) });
    st.retailer = '__all';
  }
  opt($('fRetailer'), [['__all', t('allAccounts')], ...rets.map(r => [r, r])], st.retailer);
  const packPool = (st.tab === 'data' ? dataPacksInFile() : maleePacksInFile()).filter(p => LANES.some(l => brandsAt(l, p).length) || p === 'single');
  const packs = packPool.length ? packPool : ['single'];
  if (!packs.includes(st.pack)) {
    const maleeSells = maleePacksInFile().includes(st.pack);
    note = t(maleeSells ? 'notePackReset' : 'notePackNoMalee', { p: packLbl(st.pack) });
    st.pack = packs.includes('single') ? 'single' : packs[0];
  }
  opt($('fPack'), packs.map(p => [p, packLbl(p)]), st.pack);
  dropStaleLaneComp();
  const compLanes = st.tab === 'lane'
    ? (st.retailer !== '__all' && st.channel !== '__all' ? [st.retailer + '|' + st.channel] : lanesSel().filter(l => brandsAt(l, st.pack).length))
    : lanesSel();
  const comps = [...new Set(compLanes.flatMap(l => brandsAt(l, st.pack)).filter(b => b !== 'Malee'))].sort();
  if (st.comp !== '__default' && !comps.includes(st.comp)) {
    const keepForPack = lanesSel().some(l => multiPacksAt(l).length);
    if (keepForPack) comps.push(st.comp);
    else { note = t('noteCompReset', { c: bn(st.comp) }); st.comp = '__default'; }
  }
  opt($('fComp'), [['__default', t('defComp')], ...comps.map(c => [c, rivalSizeLbl(c)])], st.comp);
  const mechKeys = [...new Set(W.map(w => w.mechanic_key).filter(Boolean))].sort();
  if (st.mech !== '__all' && !mechKeys.includes(st.mech)) st.mech = '__all';
  opt($('fMech'), [['__all', t('allMech')], ...mechKeys.map(m => [m, ml(m)])], st.mech);
  const hasTourist = W.some(w => w.tourist);
  if (!hasTourist) st.tourist = false;
  $('fTourist').checked = st.tourist;
  $('fTourist').disabled = !hasTourist;
  $('fFrom').value = iso(st.from); $('fTo').value = iso(st.to);
  $('fFrom').min = $('fTo').min = iso(MIN_D); $('fFrom').max = $('fTo').max = iso(MAX_D);
  $('fFromBtn').textContent = fmtPick(st.from); $('fToBtn').textContent = fmtPick(st.to);
  const pk = periodKey();
  document.querySelectorAll('#fPreset button').forEach(b => {
    b.classList.toggle('on', (pk === 'all' && b.dataset.m === '0') || pk === 'm' + b.dataset.m);
    if (b.dataset.m === '3') b.textContent = t('preset3');
    if (b.dataset.m === '6') b.textContent = t('preset6');
    if (b.dataset.m === '12') b.textContent = t('preset12');
  });
  const fn = $('filterNote'); fn.textContent = note; fn.classList.toggle('hidden', !note); note = '';
  $('moreBtn').textContent = t('moreBtn');
  $('moreBtn').classList.toggle('on', st.comp !== '__default' || st.pack !== 'single' || st.tourist);
  if ($('laneSearch')) $('laneSearch').placeholder = t('searchLanes');
  if ($('clearBtn')) $('clearBtn').textContent = t('clearBtn');
  const mechWrap = document.querySelector('.f-mech');
  if (mechWrap) mechWrap.classList.toggle('hidden', st.tab === 'overview');
  syncMobileFilters();
  if ($('csvExportNote')) $('csvExportNote').textContent = t('csvExportNote');
  const size = sizeLbl(SZ);
  ['dlWin', 'dlDaily', 'dlBands', 'dlZones'].forEach(id => { if ($(id)) $(id).textContent = t(id, { size }); });
  if ($('footDataLink')) $('footDataLink').textContent = t('footData', { size });
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  if ($('search')) { $('search').placeholder = t('search'); if ($('search').value !== st.search) $('search').value = st.search; }
  document.title = t('title');
  $('pageTitle').textContent = t('title');
  $('extractNote').textContent = t('extractNote', { d: fmtD(parse(D.meta.series_end || D.meta.extract_date)) });
  const langBox = document.querySelector('.lang');
  if (langBox) langBox.setAttribute('aria-label', t('ariaLang'));
  const tabs = document.querySelector('.tab-box');
  if (tabs) tabs.setAttribute('aria-label', t('ariaSections'));
  if ($('fPreset')) $('fPreset').setAttribute('aria-label', t('ariaPresets'));
  if ($('morePop')) $('morePop').setAttribute('aria-label', t('ariaMore'));
  if ($('calPop')) $('calPop').setAttribute('aria-label', t('ariaDate'));
  document.querySelectorAll('a[download]').forEach(a => { if (/coco_\d+_/.test(a.getAttribute('href') || '')) a.href = a.getAttribute('href').replace(/coco_\d+_/, 'coco_' + SZ + '_'); });
}
function fillMethodBrief() {
  if (!$('methodBrief')) return;
  const days = Math.round((st.to - st.from) / DAY) + 1;
  const brief = st.vs === 'all'
    ? t('methodBriefVsAll', { h: D.meta.band_half, from: fmtD(st.from), to: fmtD(st.to) })
    : days < 30
      ? t('methodBriefAll', { h: D.meta.band_half, from: fmtD(st.from), to: fmtD(st.to) })
      : t('methodBrief', { h: D.meta.band_half, from: fmtD(st.from), to: fmtD(st.to) });
  $('methodBrief').innerHTML = `<p>${esc(brief)}</p><p>${esc(t('limits', { d: fmtD(parse(D.meta.series_end || D.meta.extract_date)) }))}</p>`;
}
function refresh() { applyLang(); buildFilters(); if (st.tab === 'lane') { ensureLane(); syncDrill(); } fillMethodBrief(); render(); saveNav(); }
let overviewScope = null;
let drillUnedited = false;
function snapshotFilters() {
  return {
    group: st.group, retailer: st.retailer, channel: st.channel, pack: st.pack, comp: st.comp,
    variant: st.variant, mech: st.mech, tourist: st.tourist, from: st.from, to: st.to,
    vs: st.vs, unit: st.unit, laneSearch: st.laneSearch
  };
}
function markScopeEdited() { drillUnedited = false; }
function applyFilterSnapshot(o) {
  if (!o) return;
  ['group', 'retailer', 'channel', 'pack', 'comp', 'variant', 'mech', 'vs', 'unit', 'laneSearch'].forEach(k => { if (o[k] != null) st[k] = o[k]; });
  if (typeof o.tourist === 'boolean') st.tourist = o.tourist;
  if (o.from) st.from = o.from;
  if (o.to) st.to = o.to;
}
function rememberOverviewScope() {
  overviewScope = snapshotFilters();
}
overviewScope = snapshotFilters();
try {
  const extra = JSON.parse(sessionStorage.getItem('cocoNavExtra') || 'null');
  if (extra && extra.overviewScope) overviewScope = extra.overviewScope;
  if (extra && extra.drillUnedited) drillUnedited = true;
} catch (e) { }
function restoreOverviewScope() {
  applyFilterSnapshot(overviewScope);
  st.lane = '';
  st.drill = null;
  drillUnedited = false;
}
let openingLane = false;
function setTab(tab) {
  if (tab === 'overview' && st.tab !== 'overview') {
    if (st.drill && drillUnedited) restoreOverviewScope();
    else { st.drill = null; }
  }
  if (tab === 'lane' && !openingLane) st.drill = null;
  st.tab = tab;
  document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
  document.querySelectorAll('.panel').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-' + tab));
  refresh();
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}
function filterLanes(list) {
  return list.filter(l => {
    const [r, c] = l.split('|');
    return (st.retailer === '__all' || r === st.retailer) && (st.channel === '__all' || c === st.channel);
  });
}
function matchingLanes() {
  const packMatch = filterLanes(allPackLanes()).filter(l => maleeHasPack(l) || brandsAt(l, st.pack).length);
  const pool = packMatch.filter(l => brandsAt(l, st.pack).some(b => b !== 'Malee') || maleeHasPack(l));
  const active = pool.filter(l => hasRealStatus(laneRead(laneInfo(l, false), false)));
  return active.length ? active : pool.filter(l => maleeHasPack(l));
}
function sortedMatchingLanes() {
  return matchingLanes().slice().sort((a, b) => {
    const ra = laneRead(laneInfo(a, false), false), rb = laneRead(laneInfo(b, false), false);
    return (rb.pct == null ? -1 : rb.pct) - (ra.pct == null ? -1 : ra.pct) || (rb.days - ra.days);
  });
}
function ensureLane() {
  if (st.retailer !== '__all' && st.channel !== '__all') {
    const want = st.retailer + '|' + st.channel;
    if (laneKnown(want) || allPackLanes().includes(want)) { st.lane = want; return; }
  }
  const lanes = sortedMatchingLanes();
  if (!st.lane || !lanes.includes(st.lane)) st.lane = lanes[0] || '';
}
function syncDrill() {
  if (!st.drill) return;
  if (st.retailer + '|' + st.channel !== st.drill) st.drill = null;
}
function laneSlug(l) { return String(l || '').replace(/[^A-Za-z0-9]+/g, '-'); }
function unitFor(l) { return st.unit || 'index'; }
function switchToPack(p) {
  st.pack = p;
  st.page = 0;
  dropStaleLaneComp();
  markScopeEdited();
  refresh();
}
function bindPackSwitch(root) {
  (root || document).querySelectorAll('[data-pack-switch]').forEach(btn => {
    btn.onclick = () => switchToPack(btn.dataset.packSwitch);
  });
}
function laneEmptyHtml(l, x) {
  const next = multiPacksAt(l)[0];
  let msg = t('noCmpRival');
  if (x && !x.m) msg = t('noMaleePack', { p: packDataPhrase(st.pack) });
  else if (x && x.cp && !x.cp.ok && st.comp !== '__default') msg = brandsAt(l, st.pack).includes(st.comp) ? t('noCmpRival') : t('noCompPack', { c: bn(st.comp) });
  else if (x && x.cp && x.cp.brand && (!x.cs || !x.band)) msg = t('noCmpPick', { c: bn(x.cp.brand) });
  const btn = next ? `<button type="button" class="pack-switch" data-pack-switch="${esc(next)}">${esc(t('switchPack', { p: packLbl(next) }))}</button>` : '';
  return `<div class="empty lane-empty"><p>${esc(msg)}</p>${btn}</div>`;
}
function rivalPickHtml(x, slug) {
  const rivals = brandsAt(x.l, st.pack).filter(b => b !== 'Malee');
  if (!rivals.length) return '';
  const rivalSel = (st.laneComp && st.laneComp[x.l]) || (x.cp.ok ? x.cp.brand : '') || rivals[0];
  return `<div class="rival-pick"><select class="lane-comp" data-lane="${esc(x.l)}" id="laneComp-${esc(slug)}" aria-label="${esc(t('mainRival'))}">${rivals.map(b => `<option value="${esc(b)}"${b === rivalSel ? ' selected' : ''}>${esc(rivalSizeLbl(b))}</option>`).join('')}</select></div>`;
}
function openLane(l) {
  rememberOverviewScope();
  drillUnedited = true;
  st.lane = l;
  st.drill = l;
  const [r, c] = l.split('|');
  st.retailer = r; st.channel = c;
  openingLane = true;
  setTab('lane');
  openingLane = false;
}
function backToOverview() {
  setTab('overview');
}
function resetFilters() {
  st.group = GROUPS[0]; st.retailer = '__all'; st.channel = '__all'; st.pack = 'single';
  st.comp = '__default'; st.variant = '__all'; st.mech = '__all'; st.tourist = false;
  st.laneSearch = ''; st.search = ''; st.page = 0; st.vs = 'main'; st.unit = 'index';
  st.laneComp = {}; st.laneUnit = {}; st.drill = null;
  drillUnedited = false;
  setPreset(12);
  if (st.tab === 'lane') { st.lane = ''; ensureLane(); }
  else st.lane = '';
  overviewScope = snapshotFilters();
  if ($('search')) $('search').value = '';
  if ($('laneSearch')) $('laneSearch').value = '';
  refresh();
}
function placePop(pop, anchor) {
  pop.classList.remove('hidden');
  const r = anchor.getBoundingClientRect();
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  let left = r.left;
  if (left + pw > innerWidth - 8) left = r.right - pw;
  left = Math.max(8, Math.min(left, innerWidth - pw - 8));
  let top = r.bottom + 6;
  if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 6);
  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
}
let calTarget = null, calMonth = null;
function closeCal() { $('calPop').classList.add('hidden'); calTarget = null; }
function renderCal() {
  const pop = $('calPop'); if (!calTarget || calMonth == null) return;
  const cur = calTarget === 'from' ? st.from : st.to;
  const d = new Date(calMonth);
  const y = d.getUTCFullYear(), m = d.getUTCMonth();
  const first = Date.UTC(y, m, 1), startDow = (new Date(first).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  const min = MIN_D, max = MAX_D;
  const dows = lang === 'th' ? ['จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส', 'อา'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  let html = `<div class="cal-head"><button type="button" data-cal="prev">‹</button><span>${lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : MON[m] + ' ' + y}</span><button type="button" data-cal="next">›</button></div><div class="cal-grid">`;
  html += dows.map(x => `<div class="dow">${x}</div>`).join('');
  for (let i = 0; i < startDow; i++) html += `<span></span>`;
  for (let day = 1; day <= days; day++) {
    const ms = Date.UTC(y, m, day);
    const dis = ms < min || ms > max;
    html += `<button type="button" data-ms="${ms}" ${dis ? 'disabled' : ''} class="${ms === cur ? 'on' : ''}">${day}</button>`;
  }
  html += `</div>`;
  pop.innerHTML = html;
  placePop(pop, calTarget === 'from' ? $('fFromBtn') : $('fToBtn'));
  pop.querySelector('[data-cal="prev"]').onclick = () => { const n = new Date(calMonth); n.setUTCMonth(n.getUTCMonth() - 1); calMonth = n.getTime(); renderCal(); };
  pop.querySelector('[data-cal="next"]').onclick = () => { const n = new Date(calMonth); n.setUTCMonth(n.getUTCMonth() + 1); calMonth = n.getTime(); renderCal(); };
  pop.querySelectorAll('button[data-ms]').forEach(b => b.onclick = () => {
    const ms = +b.dataset.ms;
    if (calTarget === 'from') { st.from = ms; if (st.from > st.to) st.to = st.from; }
    else { st.to = ms; if (st.to < st.from) st.from = st.to; }
    st.page = 0; markScopeEdited();
    closeCal(); refresh();
  });
}
function openCal(which) {
  calTarget = which;
  const ms = which === 'from' ? st.from : st.to;
  const d = new Date(ms); calMonth = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
  renderCal();
}

function windowsInScope(opts = {}) {
  const lanes = new Set(opts.allLanes ? allPackLanes() : lanesWithPack());
  return W.filter(w => lanes.has(w.retailer + '|' + w.channel) && wFilter(w, opts));
}
function depthBins(ws, sel) {
  const bins = [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25], [25, 101]];
  return bins.map(([a, b]) => ws.filter(w => sel(w) && w.depth_pct !== '' && w.depth_pct != null && w.depth_pct > 0 && w.depth_pct >= a && w.depth_pct < b).length);
}
function depthChart(el, cm, cc, maleeLbl, rivalLbl) {
  const bins = [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25], [25, 101]];
  if (![...cm, ...cc].some(v => v)) { el.innerHTML = `<div class="empty">${esc(t('noDepthCuts'))}</div>`; return; }
  const mx = Math.max(1, ...cm, ...cc), narrow = (window.innerWidth || 1440) <= 640, Wd = narrow ? 360 : 640, H = narrow ? 240 : 220, L = 42, B = 40, T = 12, bw = (Wd - L - 16) / bins.length;
  const fs = narrow ? 13 : 11;
  let svg = `<svg viewBox="0 0 ${Wd} ${H}" role="img">`;
  bins.forEach((bin, i) => {
    const x0 = L + i * bw;
    [[cm[i], MALEE, maleeLbl], [cc[i], SLATE, rivalLbl]].forEach(([v, col], j) => {
      const h = v / mx * (H - T - B);
      svg += `<rect x="${x0 + 8 + j * (bw - 16) / 2}" y="${H - B - h}" width="${(bw - 20) / 2}" height="${h}" fill="${col}" data-tip="${esc(`<b>${j ? rivalLbl : maleeLbl}</b><br>${bin[1] > 100 ? bin[0] + '%+' : bin[0] + '–' + bin[1] + '%'}: ${v}`)}"/>`;
      if (v) svg += `<text x="${x0 + 8 + j * (bw - 16) / 2 + (bw - 20) / 4}" y="${H - B - h - 3}" text-anchor="middle" font-size="${fs}" fill="#64748B">${v}</text>`;
    });
    svg += `<text x="${x0 + bw / 2}" y="${H - 18}" text-anchor="middle" font-size="${fs}" fill="#64748B">${bin[1] > 100 ? bin[0] + '%+' : bin[0] + '–' + bin[1] + '%'}</text>`;
  });
  svg += `</svg>`;
  el.innerHTML = `<div class="legend"><span>${brandTag('Malee', MALEE)}</span><span>${brandTag(rivalLbl, SLATE)}</span></div>${svg}`;
}
function mixGroups(ws) {
  const brands = [...new Set(ws.map(w => w.brand))].sort((a, b) => (a === 'Malee' ? -1 : b === 'Malee' ? 1 : a.localeCompare(b)));
  return brands.map(b => {
    const bw = ws.filter(w => w.brand === b);
    const g = { cut: 0, multi: 0, member: 0, nocut: 0 }, keys = {};
    bw.forEach(w => { const k = mechGroup(w); g[k] = (g[k] || 0) + 1; keys[w.mechanic_key] = (keys[w.mechanic_key] || 0) + 1; });
    return { b, n: bw.length, g, keys };
  }).filter(x => x.n);
}
function renderMixRows(el, rows, expand) {
  if (!rows.length) { el.innerHTML = `<div class="empty">${esc(t('noWindows'))}</div>`; return; }
  el.innerHTML = pastelLegend() +
    rows.map(r => {
      const segs = ['cut', 'multi', 'member', 'nocut'].map(k => {
        const n = r.g[k] || 0; if (!n) return '';
        const p = Math.round(n / r.n * 100);
        return `<span style="width:${n / r.n * 100}%;${pastelSeg(k)}" data-tip="${esc(`<b>${esc(bn(r.b))}</b><br>${t('g_' + k)}: ${n} (${p}%)`)}">${p >= 12 ? p + '%' : ''}</span>`;
      }).join('');
      const det = Object.entries(r.keys).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${esc(ml(k))} ${n}`).join(' · ');
      return `<div class="mix-row"><div>${brandTag(r.b, r.b === 'Malee' ? MALEE : SLATE)}</div><div class="mix-bar">${segs}</div><div class="hint">${r.n}</div>${expand ? `<div class="mix-detail">${det}</div>` : ''}</div>`;
    }).join('');
}
function shareStack(el, maleeRows, rivalRows) {
  const pack = rows => {
    const count = rows.reduce((a, r) => a + r.n, 0);
    const n = count || 1;
    const g = { cut: 0, multi: 0, member: 0, nocut: 0 };
    rows.forEach(r => { ['cut', 'multi', 'member', 'nocut'].forEach(k => g[k] += r.g[k] || 0); });
    return { n, count, g };
  };
  const m = pack(maleeRows), c = pack(rivalRows);
  const bar = (lab, x) => `<div class="share-row"><div>${esc(lab)}</div><div class="share-bar">${['cut', 'multi', 'member', 'nocut'].map(k => {
    const p = Math.round(x.g[k] / x.n * 100); if (!x.g[k]) return '';
    return `<span style="width:${x.g[k] / x.n * 100}%;${pastelSeg(k)}">${p >= 10 ? p + '%' : ''}</span>`;
  }).join('')}</div></div>`;
  el.innerHTML = pastelLegend() + `<div class="share-stack">${bar(bn('Malee') + ' (' + m.count + ')', m)}${bar(rivalNoun(true) + ' (' + c.count + ')', c)}</div>`;
}

function monthHeat() {
  const lanes = lanesWithPack();
  const malee = Array.from({ length: 12 }, () => ({ cut: 0, known: 0 }));
  const rival = Array.from({ length: 12 }, () => ({ cut: 0, known: 0 }));
  lanes.forEach(l => {
    const [r, c] = l.split('|');
    const m = getS(r, c, 'Malee', st.pack); if (!m) return;
    const add = (ser, bucket) => {
      for (let i = 0; i < ser.u.length; i++) {
        const u = st.tourist ? ser.ut[i] : ser.u[i]; if (u == null) continue;
        const mo = new Date(ser.sd + i * DAY).getUTCMonth();
        bucket[mo].known++;
        if (st.tourist ? ser.f[i] & 16 : ser.f[i] & 2) bucket[mo].cut++;
      }
    };
    add(m, malee);
    brandsAt(l, st.pack).filter(b => b !== 'Malee').forEach(b => { const s = getS(r, c, b, st.pack); if (s) add(s, rival); });
  });
  return { malee: malee.map(x => x.known ? x.cut / x.known : null), rival: rival.map(x => x.known ? x.cut / x.known : null) };
}
function heatColor(v, malee) {
  if (v == null) return '#F8FAFC';
  const a = Math.min(1, v / 0.45);
  if (malee) {
    const r = Math.round(255 - a * 28), g = Math.round(244 - a * 52), b = Math.round(236 - a * 70);
    return `rgb(${r},${g},${b})`;
  }
  const r = Math.round(248 - a * 36), g = Math.round(250 - a * 32), b = Math.round(252 - a * 28);
  return `rgb(${r},${g},${b})`;
}

const TH_CH = /[\u0E00-\u0E7F]/;
const EDGE_CH = /[A-Za-z0-9).%]/;
function ta(k, p = {}) {
  let s = (I[lang] && I[lang][k] != null) ? I[lang][k] : (I.en[k] != null ? I.en[k] : k);
  s = String(s).replace(/\{(\w+)\}/g, (m, a, i, str) => {
    if (p[a] == null) return m;
    let val = String(p[a]);
    if (lang === 'th' && val) {
      const pv = str[i - 1], nx = str[i + m.length];
      if (pv && TH_CH.test(pv) && EDGE_CH.test(val[0])) val = ' ' + val;
      if (nx && TH_CH.test(nx) && EDGE_CH.test(val[val.length - 1])) val = val + ' ';
    }
    return val;
  });
  return k === 'and' ? s : s.replace(/ {2,}/g, ' ').trim();
}
function renderOverview() {
  const lanes = lanesWithPack(), infos = lanes.map(l => laneInfo(l, false));
  const reads = infos.map(x => ({ x, r: laneRead(x, st.vs === 'all') }));
  const red = reads.filter(o => o.r.status[0] === 'red');
  const watch = reads.filter(o => o.r.status[1] === 'stWatch');
  const list = reads.filter(o => o.r.status[1] === 'stList');
  const ws = windowsInScope({ ignoreMech: true });
  const paired = pairedLaneSet();
  const mDepths = ws.filter(w => maleePairedOk(w, paired) && w.depth_pct > 0).map(w => +w.depth_pct);
  const cDepths = ws.filter(w => rivalWindowOk(w) && w.depth_pct > 0).map(w => +w.depth_pct);
  const mMed = medOf(mDepths), cMed = medOf(cDepths);
  const gapRaw = mMed != null && cMed != null ? mMed - cMed : null;
  const gap = mMed != null && cMed != null ? (Math.round(parseFloat(mMed.toFixed(1)) * 10) - Math.round(parseFloat(cMed.toFixed(1)) * 10)) / 10 : null;
  const mWins = ws.filter(w => maleePairedOk(w, paired));
  const cWins = ws.filter(rivalWindowOk);
  const mCutN = mWins.filter(w => w.depth_pct > 0).length;
  const mUnder = mWins.filter(w => w.depth_pct > 0 && w.depth_pct < 10).length;
  const cDeep = cWins.filter(w => w.depth_pct >= 25).length;
  const mDeep = mWins.filter(w => w.depth_pct >= 25).length;
  const redSorted = red.slice().sort((a, b) => b.r.pct - a.r.pct);
  const redRivals = [...new Set(redSorted.map(o => bn(o.r.rival)))].join(', ');
  const active = reads.filter(o => hasRealStatus(o.r));
  const zero = reads.filter(o => !hasRealStatus(o.r));
  const nLanes = active.length;
  const gapPts = gap == null ? null : gap;
  const depthMax = Math.max(mMed || 0, cMed || 0, 1);
  const kpiEmpty = !nLanes;
  const depthRival = st.comp !== '__default' ? bn(st.comp) : t('dr_mainF');
  const gapNote = !mCutN ? t('noMaleeCuts') : ((mCutN === 1 ? t(mUnder ? 'kpiGapSmallYes' : 'kpiGapSmallNo') : ta('kpiGapSmall', { u: mUnder, n: mCutN })) + ' · ' + ta('kpiGapDeep', { dr: depthRival, d: cDeep }));
  const depthHasCuts = !kpiEmpty && (mMed != null || cMed != null);
  $('kpiStrip').innerHTML = `
    <div class="kpi red"><div class="lbl">${esc(t('kpiRed'))}</div><div class="kpi-val">${kpiEmpty ? '—' : `${red.length}<span class="kpi-den">/ ${nLanes} ${esc(nLanes === 1 ? t('laneWord') : t('lanesWord'))}</span>`}</div><div class="chip-row">${kpiEmpty ? '' : (redSorted.map(o => `<span class="chip rose">${esc(o.x.r)} · ${esc(chn(o.x.c))} ${fmtPricier(o.r.pct)}</span>`).join('') || nowrapView(t('callRedOk')))}</div>${kpiEmpty ? `<div class="note">${esc(t('noCmpData'))}</div>` : ((red.length || (st.vs !== 'all' && st.comp !== '__default')) ? `<div class="note">${esc(kpiEachNote(redRivals, nLanes, red.length, redSorted[0] ? bn(redSorted[0].r.rival) : (active[0] ? bn(active[0].r.rival) : '')))}</div>` : '')}</div>
    <div class="kpi amber"><div class="lbl">${esc(t('kpiWatch'))}</div><div class="kpi-val">${kpiEmpty ? '—' : `${watch.length}<span class="kpi-den">/ ${nLanes} ${esc(nLanes === 1 ? t('laneWord') : t('lanesWord'))}</span>`}</div><div class="chip-row">${kpiEmpty ? '' : (watch.map(o => `<span class="chip amber">${esc(o.x.r)} · ${esc(chn(o.x.c))} ${fmtPricier(o.r.pct)} ${esc(t('vs'))} ${esc(bn(o.r.rival))}</span>`).join('') || esc(t('na')))}</div>${(kpiEmpty || !list.length) ? (kpiEmpty ? `<div class="note">${esc(t('noCmpData'))}</div>` : '') : `<div class="note">${esc(t(list.length === 1 ? 'kpiWatchNote2One' : 'kpiWatchNote2', { l: list.length, vs: st.vs === 'all' ? t('vsAllRivalsShort') : (st.comp !== '__default' ? bn(st.comp) : t('vsMainRivalShort')) }))}</div>`}</div>
    <div class="kpi gap"><div class="lbl">${esc(t('kpiGap'))}</div><div class="kpi-val">${!depthHasCuts ? '—' : `${mMed == null ? t('na') : mMed.toFixed(1) + '%'} <span class="vs-rivals">${esc(t('vs'))} ${cMed == null ? t('na') : cMed.toFixed(1) + '%'}</span>${gapPts == null ? '' : `<span class="pts-badge">${(gapPts > 0 ? '+' : gapPts < 0 ? '−' : '+') + Math.abs(gapPts).toFixed(1)} ${esc(t('pts'))}</span>`}`}</div>
      <div class="depth-bars">
        <div class="depth-bar malee"><span>${esc(bn('Malee'))}</span><span class="track"><i style="width:${!depthHasCuts || mMed == null ? 0 : Math.min(100, mMed / depthMax * 100)}%"></i></span><span>${!depthHasCuts || mMed == null ? t('na') : mMed.toFixed(1) + '%'}</span></div>
        <div class="depth-bar rival"><span>${esc(rivalNoun(true))}</span><span class="track"><i style="width:${!depthHasCuts || cMed == null ? 0 : Math.min(100, cMed / depthMax * 100)}%"></i></span><span>${!depthHasCuts || cMed == null ? t('na') : cMed.toFixed(1) + '%'}</span></div>
      </div>
      <div class="note">${esc(kpiEmpty ? t('noCmpData') : (!mCutN ? t('noMaleeCuts') : gapNote))}</div></div>`;
  $('lanesTitle').textContent = active.length ? t(active.length === 1 ? 'secLanesOne' : 'secLanesN', { n: active.length }) : t('secLanesNone');
  const packSub = st.pack === 'single' ? t('packSingleSub') : packLbl(st.pack);
  const oneLane = active.length === 1;
  const vsLbl = st.vs === 'all' ? t(oneLane ? 'lanesVsAllOne' : 'lanesVsAll') : (st.comp !== '__default' ? t(oneLane ? 'lanesVsCompOne' : 'lanesVsComp', { c: bn(st.comp) }) : t(oneLane ? 'lanesVsMainOne' : 'lanesVsMain'));
  $('lanesSub').textContent = t(active.length ? 'lanesSub' : 'lanesSubNoData', { from: fmtD(st.from), to: fmtD(st.to), n: active.length, pack: packSub, vs: vsLbl });
  document.querySelectorAll('#vsToggle button').forEach(b => b.classList.toggle('on', b.dataset.vs === st.vs));
  const move = $('moveTargetNote');
  if (move) {
    const pk = periodKey();
    const showMove = pk !== 'm12' || st.vs === 'all';
    move.classList.toggle('hidden', !showMove);
    move.textContent = (st.vs === 'all' && pk !== 'm12') ? t('moveTargetNoteBoth') : (st.vs === 'all' ? t('moveTargetNoteAll') : t('moveTargetNoteRange'));
  }
  if ($('kpiDisclaimer')) $('kpiDisclaimer').textContent = t(st.vs === 'all' ? 'kpiDisclaimerAll' : 'kpiDisclaimer', { h: D.meta.band_half });
  if ($('laneSearch') && $('laneSearch').value !== st.laneSearch) $('laneSearch').value = st.laneSearch;
  const q = (st.laneSearch || '').toLowerCase();
  const sorted = active.slice().sort((a, b) => (b.r.pct == null ? -1 : b.r.pct) - (a.r.pct == null ? -1 : a.r.pct) || (b.r.days - a.r.days))
    .filter(({ x }) => !q || laneHay(x.r, x.c).includes(q));
  const scopedLanes = lanesSel().filter(l => { const [r, c] = l.split('|'); return !q || laneHay(r, c).includes(q); });
  const packOffer = scopedLanes.map(l => {
    const [r, c] = l.split('|');
    const next = multiPacksAt(l)[0];
    const missing = !sorted.some(({ x }) => x.l === l);
    const noSingleCmp = st.pack === 'single' && missing;
    return (next && noSingleCmp) ? { l, r, c, pack: next } : null;
  }).filter(Boolean);
  const showPackHint = packOffer.length > 0 && (q || st.retailer !== '__all' || !sorted.length);
  const packHintOffer = packOffer[0];
  const rivalHead = st.vs === 'all' ? t('thBenchmark') : (st.comp !== '__default' ? t('thRivalPick') : t('thRival'));
  const head = `<tr><th>${esc(t('thLane'))}</th><th>${esc(rivalHead)}</th><th>${esc(t('thPricier'))}</th><th>${esc(t('thAvgP'))}</th><th>${esc(t('thIdx'))}</th><th>${esc(t('thStatus'))}</th><th class="view-col"></th></tr>`;
  const body = sorted.map(({ x, r }) => {
    const p = r.pct, barCls = p >= 50 ? 'hot' : p >= 35 ? 'warn' : '';
    const bar = p == null ? t('na') : `<div class="bar-cell"><span class="hbar ${barCls}"><i style="width:${Math.min(100, p)}%"></i></span><span class="num">${fmtPricier(p)}</span></div>`;
    const rivalBrand = r.rival === t('allRivals') ? null : r.rival;
    const avg = r.mAvg == null ? t('na') : `<span style="color:#D95F28;font-weight:700">${baht(r.mAvg)}</span> <span class="hint">${esc(t('vs'))}</span> ${r.cAvg == null ? t('na') : avgWithEquiv(r.cAvg, rivalBrand)}`;
    return `<tr data-lane="${esc(x.l)}" tabindex="0"><td>${laneLabel(x.l)}</td><td>${esc(r.rival === t('allRivals') ? r.rival : bn(r.rival))}</td><td>${bar}</td><td class="num">${avg}</td><td class="num">${r.idx == null ? t('na') : r.idx.toFixed(1)}</td><td><span class="status ${r.status[0]}">${esc(t(r.status[1]))}</span></td><td class="view-link view-col"><button type="button" class="view-btn" data-open-lane="${esc(x.l)}">${esc(t('viewLane'))}</button></td></tr>`;
  }).join('');
  const emptyHint = (() => {
    if (showPackHint && packHintOffer) return `${esc(t('packAvailHint', { a: packHintOffer.r, p: packLbl(packHintOffer.pack) }))} <button type="button" class="pack-switch" data-pack-switch="${esc(packHintOffer.pack)}">${esc(t('switchPack', { p: packLbl(packHintOffer.pack) }))}</button>`;
    if (q && !sorted.length) return esc(t('noSearchLanes'));
    if (!sorted.length && scopedLanes.length === 1) {
      const only = scopedLanes[0];
      if (!maleeHasPack(only)) return esc(t('noMaleePack', { p: packDataPhrase(st.pack) }));
      if (!multiPacksAt(only).length) return esc(st.comp !== '__default' && !brandsAt(only, st.pack).includes(st.comp) ? t('noCompPack', { c: bn(st.comp) }) : t(st.retailer !== '__all' && st.channel !== '__all' ? 'noCmpRival' : 'noCmpRivalMany'));
    }
    if (!sorted.length) return esc(st.retailer !== '__all' && st.channel !== '__all' ? t('noCmpRival') : t('noCmpAccounts'));
    return esc(t('noPrice'));
  })();
  const emptyCell = `<tr><td colspan="7" class="empty">${emptyHint}</td></tr>`;
  $('ovTable').innerHTML = `<thead>${head}</thead><tbody>${body || emptyCell}</tbody>`;
  const emptyBox = $('ovEmpty');
  if (emptyBox) {
    if (!body) { emptyBox.innerHTML = emptyHint; emptyBox.classList.remove('hidden'); $('ovTable').closest('.tablewrap').classList.add('hidden'); }
    else { emptyBox.innerHTML = ''; emptyBox.classList.add('hidden'); $('ovTable').closest('.tablewrap').classList.remove('hidden'); }
    bindPackSwitch(emptyBox);
  }
  $('ovTable').querySelectorAll('tbody tr[data-lane]').forEach(tr => {
    tr.addEventListener('click', e => { if (e.target.closest('button')) return; openLane(tr.dataset.lane); });
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLane(tr.dataset.lane); } });
  });
  $('ovTable').querySelectorAll('[data-open-lane]').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); openLane(btn.dataset.openLane); }));
  bindPackSwitch($('ovTable'));
  const ph = $('packHint');
  if (ph) {
    if (showPackHint && packHintOffer && body) {
      ph.innerHTML = `${esc(t('packAvailHint', { a: packHintOffer.r, p: packLbl(packHintOffer.pack) }))} <button type="button" class="pack-switch" data-pack-switch="${esc(packHintOffer.pack)}">${esc(t('switchPack', { p: packLbl(packHintOffer.pack) }))}</button>`;
      ph.classList.remove('hidden');
      bindPackSwitch(ph);
    } else ph.classList.add('hidden');
  }
  const zn = $('zeroLaneNote');
  if (zero.length) {
    const bits = [];
    if (st.vs !== 'all' && st.comp !== '__default') {
      const absent = zero.filter(o => !brandsAt(o.x.l, st.pack).includes(st.comp));
      const nodays = zero.filter(o => brandsAt(o.x.l, st.pack).includes(st.comp));
      if (absent.length) bits.push(t(absent.length === 1 ? 'zeroLanesCompOne' : 'zeroLanesComp', { n: absent.length, c: bn(st.comp), lanes: absent.map(o => o.x.r + ' ' + chn(o.x.c)).join(', ') }));
      if (nodays.length) bits.push(t(nodays.length === 1 ? 'zeroLanesOne' : 'zeroLanes', { n: nodays.length, lanes: nodays.map(o => o.x.r + ' ' + chn(o.x.c)).join(', ') }));
    } else {
      bits.push(t(zero.length === 1 ? 'zeroLanesOne' : 'zeroLanes', { n: zero.length, lanes: zero.map(o => o.x.r + ' ' + chn(o.x.c)).join(', ') }));
    }
    zn.textContent = bits.join(' · ');
    zn.classList.remove('hidden');
  } else zn.classList.add('hidden');
  const sr = $('statusRule');
  if (sr) {
    sr.textContent = st.vs === 'all' ? t('statusRuleAll') : (st.comp !== '__default' ? t('statusRuleComp', { c: bn(st.comp) }) : t('statusRule'));
    if (st.vs === 'all' && viewHasProposed()) sr.textContent += ' · ' + t('proposedNote');
    if (st.vs === 'all' && st.comp !== '__default') sr.textContent += ' · ' + t('vsAllPickNote', { c: bn(st.comp) });
  }
  const playSub = document.querySelector('#playLeft .sec-sub');
  if (playSub) {
    const oneRival = active.length === 1 ? (st.comp !== '__default' ? bn(st.comp) : bn(compFor(active[0].x.l).brand || active[0].r.rival)) : '';
    playSub.textContent = active.length === 1 ? t('secPlaybookSubOne', { r: oneRival }) : (st.comp !== '__default' ? t('secPlaybookSubComp', { r: bn(st.comp) }) : t('secPlaybookSub'));
  }

  const cm = depthBins(ws, w => maleePairedOk(w, paired));
  const cc = depthBins(ws, rivalWindowOk);
  depthChart($('ovDepth'), cm, cc, bn('Malee'), rivalNoun(true));
  const mixWs = ws.filter(w => maleePairedOk(w, paired) || rivalWindowOk(w));
  const mixRows = mixGroups(mixWs);
  shareStack($('ovMix'), mixRows.filter(r => r.b === 'Malee'), mixRows.filter(r => r.b !== 'Malee'));

  const mShare = mixRows.filter(r => r.b === 'Malee');
  const cShare = mixRows.filter(r => r.b !== 'Malee');
  const mN = mShare.reduce((a, r) => a + r.n, 0), cN = cShare.reduce((a, r) => a + r.n, 0);
  const mNo = mShare.reduce((a, r) => a + (r.g.nocut || 0), 0);
  const cCut = cShare.reduce((a, r) => a + (r.g.cut || 0), 0);
  const mHasCut = mMed != null && mCutN > 0;
  const cHasCut = cMed != null && cDepths.length > 0;
  const mNoPct = mN ? Math.round(mNo / mN * 100) : 0;
  const mUnderPct = mCutN ? Math.round(mUnder / mCutN * 100) : 0;
  const cCutPct = cN ? Math.round(cCut / cN * 100) : 0;

  const heat = monthHeat();
  const months = lang === 'th' ? ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'] : MON;
  let hh = `<div class="heat"><div></div>${months.map(m => `<div class="h">${m}</div>`).join('')}`;
  hh += `<div class="rn">${esc(t('rivals'))}</div>` + heat.rival.map(v => `<div class="cell" style="background:${heatColor(v, false)}" data-tip="${esc(t('rivals') + ': ' + (v == null ? t('na') : pct(v, 1)))}">${v == null ? '' : (v * 100).toFixed(1)}</div>`).join('');
  hh += `<div class="rn">${esc(bn('Malee'))}</div>` + heat.malee.map(v => `<div class="cell" style="background:${heatColor(v, true)}" data-tip="${esc(bn('Malee') + ': ' + (v == null ? t('na') : pct(v, 1)))}">${v == null ? '' : (v * 100).toFixed(1)}</div>`).join('');
  hh += `</div>`;
  $('heatmap').innerHTML = hh;
  const defend = [];
  for (let i = 0; i < 12; i++) {
    if (heat.malee[i] == null || heat.rival[i] == null) continue;
    if (heat.rival[i] - heat.malee[i] >= 0.05) defend.push(months[i]);
  }
  renderNextCard();
}
function joinAdvice(items) {
  if (!items.length) return '';
  if (items.length === 1) return items[0];
  const last = items[items.length - 1];
  return items.slice(0, -1).join(', ') + ta('and') + (lang === 'th' && EDGE_CH.test(last[0] || '') ? ' ' : '') + last;
}
function acctAdvice(l) { const [r, c] = String(l).split('|'); return r + ' ' + chn(c); }
function sideAdvice(wins) {
  const depths = wins.filter(w => w.depth_pct !== '' && w.depth_pct != null && +w.depth_pct > 0).map(w => +w.depth_pct);
  const k = depths.length, m = medOf(depths), T = wins.length;
  const no = wins.filter(w => mechGroup(w) === 'nocut').length;
  const u = depths.filter(x => x < 10).length;
  const unm = wins.filter(w => mechGroup(w) !== 'nocut' && (w.depth_pct === '' || w.depth_pct == null)).length;
  return { k, m, T, no, nonp: T ? no / T : 0, dt: T ? 1 - no / T : 0, u, small: k ? u / k : 0, unm };
}
function shownGap(a, b) {
  if (!a || !b || a.m == null || b.m == null) return null;
  return (Math.round(parseFloat(a.m.toFixed(1)) * 10) - Math.round(parseFloat(b.m.toFixed(1)) * 10)) / 10;
}
function timingAdvice() {
  const heat = monthHeat();
  const my = Array.from({ length: 12 }, () => new Set()), ry = Array.from({ length: 12 }, () => new Set());
  let lo = Infinity, hi = -Infinity, H = 0;
  const heatLanes = [];
  const add = (ser, bucket) => {
    let any = false;
    for (let i = 0; i < ser.u.length; i++) {
      const u = st.tourist ? ser.ut[i] : ser.u[i];
      if (u == null) continue;
      any = true;
      const dt = new Date(ser.sd + i * DAY), y = dt.getUTCFullYear();
      bucket[dt.getUTCMonth()].add(y);
      if (y < lo) lo = y;
      if (y > hi) hi = y;
    }
    return any;
  };
  lanesWithPack().forEach(l => {
    const [r, c] = l.split('|');
    const m = getS(r, c, 'Malee', st.pack);
    if (!m) return;
    if (add(m, my)) { H++; heatLanes.push(l); }
    brandsAt(l, st.pack).filter(b => b !== 'Malee').forEach(b => { const s = getS(r, c, b, st.pack); if (s) add(s, ry); });
  });
  const K = [];
  let both = 0;
  for (let i = 0; i < 12; i++) {
    if (heat.malee[i] == null || heat.rival[i] == null) continue;
    both++;
    if (heat.rival[i] - heat.malee[i] >= 0.05) K.push({ i, ny: [...my[i]].filter(y => ry[i].has(y)).length });
  }
  return { K, both, lo, hi, H, heatLanes };
}
function emptyAdviceId() {
  const malee = lanesSel().filter(l => maleeHasPack(l));
  if (!malee.length) return 'E1';
  if (st.vs !== 'all' && st.comp !== '__default' && malee.every(l => !compFor(l).ok)) return 'E2';
  const rival = malee.some(l => {
    const [r, c] = l.split('|');
    return brandsAt(l, st.pack).some(b => b !== 'Malee' && getS(r, c, b, st.pack));
  });
  const narrowed = st.from > MIN_D || st.to < MAX_D || st.retailer !== '__all' || st.channel !== '__all';
  if (rival && narrowed) return 'E3';
  return 'E4';
}
function nextColHtml(col) {
  const notes = (col.n || []).filter(Boolean).map(x => `<p class="next-note">${esc(x)}</p>`).join('');
  const why = (col.y || []).filter(Boolean).map(x => `<span>${esc(x)}</span>`).join('');
  return `<div class="next-col${col.hold ? ' hold' : ''}" data-branch="${esc(col.id)}"><span class="next-tag">${esc(col.tag)}</span><p class="next-what">${esc(col.w)}</p>${notes}<div class="next-why">${why}</div></div>`;
}
function renderNextCard() {
  if ($('nextTitle')) $('nextTitle').textContent = t('nextTitle');
  const foot = $('nextFoot');
  const lanes = lanesWithPack(), infos = lanes.map(l => laneInfo(l, false));
  const reads = infos.map(x => ({ x, r: laneRead(x, st.vs === 'all') }));
  const active = reads.filter(o => hasRealStatus(o.r));
  const N = active.length;
  if (!N) {
    const id = emptyAdviceId();
    const vars = id === 'E2' ? { c: bn(st.comp) } : {};
    if ($('nextGrid')) $('nextGrid').innerHTML = `<div class="next-empty" data-branch="${id}"><p class="next-what">${esc(ta(id + '_w', vars))}</p><p class="next-why">${esc(ta(id + '_y', vars))}</p></div>`;
    if (foot) { foot.textContent = ''; foot.classList.add('hidden'); }
    return;
  }
  if (foot) { foot.textContent = t('nextFoot'); foot.classList.remove('hidden'); }
  const red = active.filter(o => o.r.status[1] === 'stRed');
  const watch = active.filter(o => o.r.status[1] === 'stWatch');
  const list = active.filter(o => o.r.status[1] === 'stList');
  const R = red.length, Wt = watch.length, L = list.length, F = R + Wt;
  const one = active[0];
  const pick = st.comp !== '__default', va = st.vs === 'all';
  const sb = va ? ta('sb_all') : pick ? bn(st.comp) : N === 1 ? bn(one.r.rival) : ta('sb_main');
  const topOf = (arr, byPrem) => {
    const s = arr.slice().sort((a, b) => byPrem ? (listPremium(b.x.l) || 0) - (listPremium(a.x.l) || 0) : b.r.pct - a.r.pct);
    const shown = s.slice(0, 3).map(o => acctAdvice(o.x.l) + (!byPrem && N > 1 ? ' (' + fmtPricier(o.r.pct) + ')' : ''));
    return s.length > 3 ? ta('more', { list: shown.join(', '), k: s.length - 3 }) : joinAdvice(shown);
  };
  const countLine = (prefix, k) => ta(prefix + (k === N ? '_yAll' : k === 1 ? '_yOne' : '_yN'), { k, N, sb });
  const y1 = () => ta('C_y1', { p: fmtPricier(one.r.pct).replace('%', ''), sb });
  const addL = L ? [ta(L === 1 ? 'C_addL1' : 'C_addLN', { k: L })] : [];
  let C;
  if (R) {
    const ad = [...(Wt ? [ta(Wt === 1 ? 'C_addW1' : 'C_addWN', { k: Wt })] : []), ...addL];
    C = { id: 'C1', w: N === 1 ? ta('C1_w1', { acct: acctAdvice(one.x.l) }) : ta('C1_w', { top: topOf(red) }), n: [ta('C1_n')], y: [N === 1 ? y1() : countLine('C1', R), ...(ad.length ? [ad.join(' ')] : [])] };
  } else if (Wt) {
    C = { id: 'C2', w: ta('C2_w', { top: topOf(watch) }), n: [ta(Wt === 1 ? 'C2_n1' : 'C2_nN')], y: [N === 1 ? y1() : countLine('C2', Wt), ...addL] };
  } else if (L) {
    const prem = listPremium(one.x.l);
    C = { id: 'C3', w: ta('C3_w', { top: topOf(list, true) }), n: [ta('C3_n')], y: N === 1 ? [ta('C3_y1', { prem: prem == null ? t('na') : prem.toFixed(1) }), y1()] : [countLine('C3', L), ta('C_yNone', { N, sb })] };
  } else {
    C = { id: 'C4', w: N === 1 ? ta('C4_w1', { acct: acctAdvice(one.x.l) }) : ta('C4_wN'), n: [], y: [(N === 1 ? y1() : ta('C_yNone', { N, sb })) + ' ' + ta('C4_add')] };
  }
  const flagged = active.filter(o => o.r.status[1] === 'stRed' || o.r.status[1] === 'stWatch');
  const tgs = !F ? '' : N === 1 ? acctAdvice(flagged[0].x.l) : R && Wt ? ta('tg_mix') : R ? ta(R === 1 ? 'tg_red1' : 'tg_redN') : ta(Wt === 1 ? 'tg_w1' : 'tg_wN');
  const paired = pairedLaneSet();
  const scope = [...paired];
  const ws = windowsInScope({ ignoreMech: true });
  const mWins = ws.filter(w => maleePairedOk(w, paired));
  const cWins = ws.filter(rivalWindowOk);
  const a = sideAdvice(mWins), b = sideAdvice(cWins);
  const g = shownGap(a, b);
  const fl = new Set(flagged.map(o => o.x.l));
  const sa = sideAdvice(mWins.filter(w => fl.has(w.retailer + '|' + w.channel)));
  const sbSide = sideAdvice(cWins.filter(w => fl.has(w.retailer + '|' + w.channel)));
  const sg = shownGap(sa, sbSide);
  const MIN = 2;
  let Aid;
  if (!a.k && !b.k) Aid = 'A1';
  else if (!F) Aid = 'A2';
  else if ((a.k > 0 && a.k < MIN) || (b.k > 0 && b.k < MIN)) Aid = 'A3';
  else if (!b.k) Aid = 'A4';
  else if (!a.k) Aid = 'A5';
  else if (g <= -2 && !(sg != null && sg <= -2)) Aid = 'A6';
  else if (g <= -2) Aid = (a.m < 10 || a.small >= 0.4) ? ((a.nonp >= 0.2 && sa.no > 0) ? 'A7m' : 'A7') : 'A8';
  else if (a.nonp >= 0.25 && b.dt > a.dt && sa.no > 0) Aid = 'A9';
  else Aid = 'A10';
  const rivOf = l => { const cp = compFor(l); return cp.ok ? cp.brand : null; };
  const named = pick ? bn(st.comp) : (scope.length === 1 && rivOf(scope[0]) ? bn(rivOf(scope[0])) : null);
  const who = named || ta('dr_main');
  const maleeSel = lanesSel().filter(l => maleeHasPack(l));
  const solo = N === 1 && maleeSel.length === 1 && maleeSel[0] === one.x.l;
  const sc = solo ? ta('sc_1') : ta('sc_N', { k: scope.length });
  const M = bn('Malee');
  const sideLine = (w, s) => !s.k ? ta('F_miss', { who: w }) : ta(s.k === 1 ? 'F_side1' : 'F_side', { who: w, v: s.m.toFixed(1), k: s.k });
  const pairLines = (left, right, w = who) => [sideLine(M, left), sideLine(w, right)];
  const facts = [];
  if (!a.k && !b.k) facts.push(ta('F_none', { sc, whoLow: named || ta('dr_mainF') }));
  else facts.push(ta((Math.max(a.k, b.k) === 1 ? 'F_one' : 'F_both') + (solo ? '1' : ''), { sc }), ...pairLines(a, b));
  if (a.k && b.k) facts.push(ta(g <= -2 ? 'F_shall' : g >= 2 ? 'F_deep' : 'F_close', { g: Math.abs(g).toFixed(1) }));
  const unm = (!a.k ? a.unm : 0) + (!b.k ? b.unm : 0);
  if (unm) facts.push(ta(unm === 1 ? 'F_unm1' : 'F_unmN', { k: unm }));
  const smallLine = () => ta(a.u === a.k ? 'F_smallAll' : a.u === 1 ? 'F_small1' : 'F_small', { u: a.u, k: a.k });
  const A = { id: Aid, w: ta((Aid === 'A7m' ? 'A7' : Aid) + '_w', { tgs }), n: [], y: facts };
  if (Aid === 'A2') A.y = [ta(N === 1 ? 'A2_y1' : 'A2_yN') + (L ? ' ' + ta('A2_yNone') : ''), ...facts];
  else if (Aid === 'A3') { A.n = [ta('A3_n')]; A.y = [...facts, ta('A3_y')]; }
  else if (Aid === 'A4' || Aid === 'A5' || Aid === 'A8' || Aid === 'A10') A.n = [ta(Aid + '_n', { tgs })];
  else if (Aid === 'A6') {
    A.n = [ta(sg == null ? 'A6_nNone' : 'A6_n')];
    const subWho = (F === 1 && flagged[0].x.cp && flagged[0].x.cp.ok) ? bn(flagged[0].x.cp.brand) : who;
    A.y = [...facts, ta('F_sub', { tgs }), ...pairLines(sa, sbSide, subWho)];
  } else if (Aid === 'A7') { A.n = [ta('A7_n')]; A.y = [...facts, smallLine()]; }
  else if (Aid === 'A7m') { A.n = [ta('A7_n') + ' ' + ta('A7_nMix')]; A.y = [...facts, smallLine(), ta('F_nonp', { u: a.no, t: a.T })]; }
  else if (Aid === 'A9') { A.n = [ta('A9_n')]; A.y = [...facts, ta('F_mix', { u: a.no, t: a.T, who, u2: b.no, t2: b.T })]; }
  const heat = timingAdvice();
  const K = heat.K.length;
  const months = lang === 'th' ? ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'] : MON;
  const ms = heat.K.map(k => months[k.i]);
  const mon = !K ? '' : K > 6 ? ta('mon_many', { k: K }) : ta('mon_N', { list: joinAdvice(ms) });
  const hs = heat.H === 1 ? (solo ? ta('sc_1') : acctAdvice(heat.heatLanes[0])) : ta('hs_N', { k: heat.H });
  const yrs = heat.lo === heat.hi ? String(heat.lo) : heat.lo + '–' + heat.hi;
  const basis = ta('D_basis', { yrs, hs });
  const dy = [K ? (K === 1 ? ta('D_y1') : K > 6 ? ta('D_yMany', { k: K }) : ta('D_yN')) : ''];
  const ny = heat.K.filter(k => k.ny < 2).length;
  if (ny) dy.push(ta(K === 1 ? 'D_add1y1' : ny === K ? 'D_add1yAll' : 'D_add1y'));
  dy.push(basis);
  let D;
  if (!heat.both) D = { id: 'D0', w: ta('D0_w'), n: [], y: [ta('D0_y')] };
  else if (K && F) {
    D = heat.H === 1
      ? { id: 'D1', w: ta('D1_w1', { mon, monRaw: K > 6 ? mon : joinAdvice(ms) }), n: [ta('D1_nSolo', { acct: acctAdvice(heat.heatLanes[0]) })], y: dy }
      : { id: 'D1', w: K > 6 ? ta('D1_wMany', { tgs }) : ta('D1_w', { mon, tgs }), n: [ta(F === 1 ? 'D1_n1' : 'D1_nN')], y: dy };
  } else if (K) D = { id: 'D2', w: ta('D2_w', { mon }), n: [], y: dy };
  else D = { id: 'D3', w: ta('D3_w'), n: [], y: [ta('D3_y'), basis] };
  const grey = new Set(['C4', 'A1', 'A2', 'A3', 'A4', 'A6', 'A10', 'D0', 'D2', 'D3']);
  const cols = [[C, 'tagCheck'], [A, 'tagAdjust'], [D, 'tagDefend']].map(([c, tag]) => ({ ...c, tag: ta(tag), hold: grey.has(c.id) }));
  if ($('nextGrid')) $('nextGrid').innerHTML = cols.map(nextColHtml).join('');
}

function rspInfo(s) {
  if (!s) return null; const bot = bottlesOf(st.pack); let last = null;
  for (let d = Math.max(st.from, s.sd); d <= Math.min(st.to, s.ed); d += DAY) {
    const r = s.rsp[Math.round((d - s.sd) / DAY)]; if (!r) continue; last = r / bot;
  }
  return last;
}
function weekBuckets(zs, band) {
  const dow = new Date(st.from).getUTCDay(), w0 = st.from - ((dow + 6) % 7) * DAY;
  const wk = [];
  for (let s = w0; s <= st.to; s += 7 * DAY) {
    const ds = zs.filter(z => z.d >= s && z.d < s + 7 * DAY && z.i != null);
    if (!ds.length) { wk.push({ s, e: s + 6 * DAY, v: null }); continue; }
    const v = meanOf(ds.map(z => z.i)), cls = band ? (v > band.hi ? 'above' : v < band.lo ? 'below' : 'in') : 'in';
    const um = meanOf(ds.map(z => z.um)), uc = meanOf(ds.map(z => z.uc));
    const ue = (um != null && v != null && v > 0) ? um / (v / 100) : uc;
    wk.push({ s, e: Math.min(s + 6 * DAY, st.to), v, cls, n: ds.length, um, uc, ue, mc: ds.filter(z => z.mc).length, cc: ds.filter(z => z.cc).length, days: ds });
  }
  return wk;
}
function windowsOnWeek(r, c, brand, s, e) {
  return W.filter(w => w.retailer === r && w.channel === c && w.brand === brand && w.pack_type === st.pack && (st.tourist || !w.tourist) && (st.mech === '__all' || w.mechanic_key === st.mech) && w.s <= e && w.e >= s);
}

function bandRuns(zs) {
  const runs = [];
  zs.forEach(z => {
    const cls = z.cls === 'above' ? 'over' : z.cls === 'below' ? 'under' : z.cls === 'in' ? 'in' : 'none';
    if (!runs.length || runs[runs.length - 1].cls !== cls) runs.push({ cls, s: z.d, e: z.d });
    else runs[runs.length - 1].e = z.d;
  });
  return runs;
}
function scorecardHtml(x, slug) {
  const read = laneRead(x, false);
  const mRsp = rspInfo(x.m), cRsp = rspInfo(x.cs);
  const band = x.band;
  const cutM = x.ms && x.ms.pd, cutC = x.cst && x.cst.pd;
  const prod = bn('Malee') + ' ' + groupLabel(st.group || GROUPS[0]) + ' ' + sizeLbl(SZ);
  const rivals = brandsAt(x.l, st.pack).filter(b => b !== 'Malee');
  const rivalSel = x.cp.ok ? x.cp.brand : '';
  const idxShown = x.avgIdx == null ? null : +x.avgIdx.toFixed(1);
  let bandPill = '', bandCls = 'in';
  if (idxShown != null && band) {
    if (idxShown > band.hi) { bandCls = ''; bandPill = t('overBandPts', { n: (idxShown - band.hi).toFixed(1) }); }
    else if (idxShown < band.lo) { bandCls = 'under'; bandPill = t('underBandPts', { n: (band.lo - idxShown).toFixed(1) }); }
    else { bandCls = 'in'; bandPill = t('inBandPill'); }
  }
  const pctM = cutM == null ? 0 : cutM * 100, pctC = cutC == null ? 0 : cutC * 100;
  return `<div class="score-grid">
    <div class="score-col score-match">
      <div class="vs-side">${shot('Malee')}<div><div class="vs-kicker">${esc(t('ourBrand'))}</div><div class="vs-name">${esc(prod)}</div>
        <div class="vs-meta"><div>${esc(t('rsp'))} ${mRsp == null ? t('na') : bahtRsp(mRsp)}</div><div>${esc(t('avgShort'))} ${x.ms && x.ms.avg != null ? baht(x.ms.avg) : t('na')}</div></div></div></div>
      <div class="vs-mid">${esc(t('vs'))}</div>
      <div class="vs-side">${x.cp.ok ? shot(x.cp.brand) : ''}<div><div class="vs-kicker rival">${esc(st.comp !== '__default' || (st.laneComp && st.laneComp[x.l]) ? t('rivalKicker') : t('mainRivalKicker'))}</div>
        ${rivalPickHtml(x, slug)}
        <div class="vs-meta"><div>${esc(t('rsp'))} ${cRsp == null ? t('na') : bahtRsp(cRsp * ((x.cs && x.cs.ml) ? x.cs.ml / SZ : 1))}</div><div>${esc(t('avgShort'))} ${x.cst && x.cst.avg != null ? avgWithEquiv(x.cst.avg, x.cp.brand) : t('na')}</div></div></div></div>
    </div>
    <div class="score-col"><div class="lbl">${esc(t('daysPricier'))}</div><div class="v ${read.pct == null ? '' : read.pct >= 50 ? 'hot' : read.pct >= 35 ? 'warn' : 'ok'}">${read.pct == null ? t('na') : fmtPricier(read.pct)}</div><div class="hint">${read.days ? esc(read.days === 1 ? t(read.above === 1 ? 'xOfYDaysYes' : 'xOfYDaysNo') : t('xOfYDays', { x: read.above, y: read.days })) : ''}</div><div class="prop-bar"><i class="${read.pct == null ? 'hot' : read.pct >= 50 ? 'hot' : read.pct >= 35 ? 'warn' : 'okpct'}" style="width:${read.pct == null ? 0 : Math.min(100, read.pct)}%"></i><i class="under" style="width:${x.zst && x.zst.n ? Math.min(100, x.zst.below / x.zst.n * 100) : 0}%"></i><i class="ok" style="width:${x.zst && x.zst.n ? Math.max(0, 100 - read.pct - x.zst.below / x.zst.n * 100) : 0}%"></i></div></div>
    <div class="score-col"><div class="lbl">${esc(t('avgPriceIndex'))}</div><div class="v">${idxShown == null ? t('na') : idxShown.toFixed(1)}</div><div class="hint">${x.ms && x.ms.avg != null ? baht(x.ms.avg) : t('na')} ${esc(t('vs'))} ${x.cst && x.cst.avg != null ? avgWithEquiv(x.cst.avg, x.cp.brand) : t('na')}</div>${bandPill ? `<span class="band-pill ${bandCls}">${esc(bandPill)}</span>` : ''}</div>
    <div class="score-col"><div class="lbl">${esc(t('targetBand'))}</div><div class="v">${band ? band.lo + '–' + band.hi : t('na')}</div><div class="hint">${band ? baht(band.baht_lo) + '–' + baht(band.baht_hi) + equivLbl(x.cp.brand) + ' · ' + esc(t('provisional')) : ''}</div></div>
    <div class="score-col"><div class="lbl">${esc(t('priceCutDays'))}</div><div class="cut-pair"><span class="m">${pct(cutM)}</span><span class="sep">${esc(t('vs'))}</span><span class="c">${pct(cutC)}</span></div>
      <div class="mini-pair"><div class="track malee"><i style="width:${Math.min(100, pctM)}%"></i></div><div class="track rival"><i style="width:${Math.min(100, pctC)}%"></i></div></div>
      <div class="hint">${esc(t('maleeVsRival', { r: x.cp.brand ? bn(x.cp.brand) : t('na') }))}</div></div>
  </div>`;
}
function drawLaneChart(chartEl, legendEl, footEl, x, slug) {
  const l = x.l;
  let unit = unitFor(l);
  const p100 = MULTI && x.cp.ok && eqML(x.cp.brand);
  if (!p100 && unit === 'p100') unit = 'bottle';
  const cRsp = rspInfo(x.cs);
  const zs = x.zs, wk = weekBuckets(zs, x.band);
  const others = [...new Set(brandsAt(l, st.pack))].filter(b => b !== 'Malee' && b !== x.cp.brand);
  const topOther = others.map(b => ({ b, n: W.filter(w => w.retailer === x.r && w.channel === x.c && w.brand === b && w.pack_type === st.pack && w.s <= st.to && w.e >= st.from).length })).sort((a, b) => b.n - a.n).slice(0, 2).map(o => o.b);
  const tracks = ['Malee', x.cp.brand, ...topOther];
  const span = st.to - st.from + DAY;
  const textPx = (s, bold) => [...String(s || '')].reduce((a, ch) => a + (/[\u0E00-\u0E7F]/.test(ch) ? 11.5 : (bold ? 7.8 : 7.2)), 0);
  const tagOur = textPx(t('ourTag'), true) + 20;
  const tagRiv = textPx(t('rivalTag'), true) + 20;
  const nameNeed = Math.max(...tracks.map((b, i) => textPx(bn(b), i < 2) + (i === 0 ? tagOur : i === 1 ? tagRiv : 0) + 16));
  const Lneed = Math.max(lang === 'th' ? 228 : 176, nameNeed, textPx(t('bandStrip'), true) + 16);
  const Wd = 1040, L = Math.min(420, Math.ceil(Lneed)), R = 36, bandH = 20, trackH = 26, topH = 18 + bandH + tracks.length * trackH, botH = 220, gap = 18, axisH = 24;
  const H = 8 + topH + gap + botH + axisH;
  const X = ms => L + (Math.max(st.from, Math.min(st.to + DAY, ms)) - st.from) / span * (Wd - L - R);
  const p100f = v => v == null ? null : v * 100 / SZ;
  const idxVals = [];
  wk.forEach(w => { if (w.v != null) idxVals.push(w.v, 100, x.band.lo, x.band.hi); });
  const bahtVals = [];
  wk.forEach(w => {
    if (w.um != null) bahtVals.push(w.um);
    if (w.uc != null) bahtVals.push(w.uc);
    const ue = w.ue != null ? w.ue : w.uc;
    if (ue != null && x.band) bahtVals.push(ue * x.band.lo / 100, ue * x.band.hi / 100);
  });
  const hasPlot = idxVals.some(v => v != null) || bahtVals.length > 0;
  if (!hasPlot) {
    chartEl.innerHTML = `<div class="empty">${esc(t('noChartDays'))}</div>`;
    if (legendEl) legendEl.innerHTML = '';
    if (footEl) footEl.textContent = '';
    return;
  }
  let ilo = Math.min(...idxVals.filter(v => v != null)), ihi = Math.max(...idxVals.filter(v => v != null));
  if (!isFinite(ilo)) { ilo = 90; ihi = 120; }
  const ipad = (ihi - ilo) * 0.12 || 1; ilo -= ipad; ihi += ipad;
  let blo = Math.min(...bahtVals.filter(v => v != null)), bhi = Math.max(...bahtVals.filter(v => v != null));
  if (!isFinite(blo)) { blo = 0; bhi = 1; }
  const bpad = (bhi - blo) * 0.12 || 1; blo -= bpad; bhi += bpad;
  const plotT = 8 + topH + gap, plotB = plotT + botH - 10;
  const Yidx = v => plotT + (ihi - v) / (ihi - ilo) * (plotB - plotT);
  const Yb = v => plotT + (bhi - v) / (bhi - blo) * (plotB - plotT);
  const Y = unit === 'index' ? Yidx : Yb;
  let lo = unit === 'index' ? ilo : blo, hi = unit === 'index' ? ihi : bhi;
  if (unit === 'p100') {
    const pvals = [];
    wk.forEach(w => { if (w.um != null) pvals.push(p100f(w.um)); if (w.uc != null) pvals.push(p100f(w.uc)); const ue = w.ue != null ? w.ue : w.uc; if (ue != null && x.band) { const u = p100f(ue); pvals.push(u * x.band.lo / 100, u * x.band.hi / 100); } });
    lo = Math.min(...pvals.filter(v => v != null)); hi = Math.max(...pvals.filter(v => v != null));
    if (!isFinite(lo)) { lo = 0; hi = 1; }
    const pad = (hi - lo) * 0.12 || 1; lo -= pad; hi += pad;
  }
  const Yp = v => plotT + (hi - v) / (hi - lo) * (plotB - plotT);
  const Ydraw = unit === 'p100' ? Yp : Y;
  const svgId = 'syncSvg-' + slug, crossId = 'cross-' + slug;
  let svg = `<svg viewBox="0 0 ${Wd} ${H}" id="${svgId}" class="sync-svg" role="img"><defs>`;
  const runs = bandRuns(zs);
  const wash = { over: 'rgba(220,38,38,0.085)', under: 'rgba(37,99,235,0.14)' };
  let clipN = 0;
  const clipIds = [];
  tracks.forEach((b, ti) => {
    const ws = W.filter(w => w.retailer === x.r && w.channel === x.c && w.brand === b && w.pack_type === st.pack && (st.tourist || !w.tourist) && (st.mech === '__all' || w.mechanic_key === st.mech) && w.s <= st.to && w.e >= st.from);
    ws.forEach(w => {
      const x0 = X(w.s), x1 = X(Math.min(w.e, st.to) + DAY), wd = Math.max(1.5, x1 - x0);
      const y = 18 + bandH + ti * trackH;
      const id = `clip-${slug}-${clipN++}`;
      clipIds.push(id);
      svg += `<clipPath id="${id}"><rect x="${x0}" y="${y + 2}" width="${wd}" height="16" rx="3"/></clipPath>`;
    });
  });
  const bandClip = 'bandclip-' + slug;
  const bandY = 10, bandW = Wd - L - R;
  svg += `<clipPath id="${bandClip}"><rect x="${L}" y="${bandY}" width="${bandW}" height="${bandH}" rx="6"/></clipPath>`;
  svg += `</defs>`;
  runs.forEach(run => {
    if (run.cls !== 'over' && run.cls !== 'under') return;
    const x0 = X(run.s), x1 = X(run.e + DAY), wd = Math.max(1, x1 - x0);
    svg += `<rect class="wash wash-${run.cls}" x="${x0}" y="8" width="${wd}" height="${topH + gap + botH}" fill="${wash[run.cls]}"/>`;
  });
  const bandFill = { over: '#FDECEB', in: '#E6F6EC', under: '#DCEBFF' };
  const bandAccent = { over: '#D9483B', in: '#16A34A', under: '#2563EB' };
  const bandInk = { over: '#B42318', in: '#15803D', under: '#1D4ED8' };
  svg += `<g clip-path="url(#${bandClip})">`;
  svg += `<rect x="${L}" y="${bandY}" width="${bandW}" height="${bandH}" fill="#F8FAFC"/>`;
  let bandDrawn = 0;
  runs.forEach(run => {
    if (run.cls === 'none') return;
    const x0 = X(run.s), x1 = X(run.e + DAY), wd = Math.max(1, x1 - x0);
    svg += `<rect x="${x0}" y="${bandY}" width="${wd}" height="${bandH}" fill="${bandFill[run.cls]}"/>`;
    svg += `<rect x="${x0}" y="${bandY}" width="${wd}" height="2" fill="${bandAccent[run.cls]}"/>`;
    if (bandDrawn) svg += `<line x1="${x0}" x2="${x0}" y1="${bandY}" y2="${bandY + bandH}" stroke="#FFFFFF" stroke-width="1"/>`;
    if (wd > 36) svg += `<text x="${x0 + wd / 2}" y="${bandY + 14}" text-anchor="middle" font-size="11" font-weight="600" fill="${bandInk[run.cls]}">${esc(t(run.cls === 'over' ? 'bandOver' : run.cls === 'under' ? 'bandUnder' : 'bandIn'))}</text>`;
    bandDrawn++;
  });
  svg += `</g>`;
  svg += `<rect x="${L}" y="${bandY}" width="${bandW}" height="${bandH}" rx="6" fill="none" stroke="#E2E8F0" stroke-width="1"/>`;
  svg += `<text x="${L - 8}" y="${bandY + 14}" text-anchor="end" font-size="11" font-weight="700" fill="#334155">${esc(t('bandStrip'))}</text>`;
  let clipI = 0;
  tracks.forEach((b, ti) => {
    const y = 18 + bandH + ti * trackH;
    const malee = b === 'Malee';
    const rival = ti === 1;
    const tag = malee ? t('ourTag') : rival ? t('rivalTag') : '';
    const tagW = tag ? Math.max(50, Math.ceil(String(tag).length * (lang === 'th' ? 11 : 7.2) + 16)) : 0;
    const tagX = L - tagW - 4;
    const nameFill = malee || rival ? '#0F172A' : '#64748B';
    const nameWt = malee || rival ? 700 : 400;
    const nameX = tag ? tagX - 4 : L - 8;
    svg += `<text class="track-lbl" x="${nameX}" y="${y + 16}" text-anchor="end" font-size="11" font-weight="${nameWt}" fill="${nameFill}">${esc(bn(b))}</text>`;
    if (tag) {
      svg += `<rect class="${malee ? 'our-pill' : 'rival-pill'}" x="${tagX}" y="${y + 2}" width="${tagW}" height="16" rx="8" fill="${malee ? '#D95F28' : '#334155'}"/>`;
      svg += `<text x="${tagX + tagW / 2}" y="${y + 14}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${esc(tag)}</text>`;
    }
    svg += `<rect x="${L}" y="${y}" width="${Wd - L - R}" height="20" fill="#FFFFFF" stroke="#E2E8F0"/>`;
    if (malee) svg += `<rect x="${L}" y="${y}" width="3" height="20" fill="#D95F28"/>`;
    const ws = W.filter(w => w.retailer === x.r && w.channel === x.c && w.brand === b && w.pack_type === st.pack && (st.tourist || !w.tourist) && (st.mech === '__all' || w.mechanic_key === st.mech) && w.s <= st.to && w.e >= st.from);
    let lastLblR = -1e9;
    ws.forEach(w => {
      const x0 = X(w.s), x1 = X(Math.min(w.e, st.to) + DAY), wd = Math.max(1.5, x1 - x0);
      const g = mechGroup(w), pal = PASTEL[g] || PASTEL.cut;
      const depthN = w.depth_pct === '' || w.depth_pct == null ? null : +w.depth_pct;
      const depthLbl = depthN == null ? t('gCut') : depthN <= 0 ? t('lblNoCutDepth') : depthN < 0.5 ? t('lblUnder1') : '-' + Math.round(depthN) + '%';
      const lbl = g === 'nocut' ? t('lblNoCut') : g === 'multi' ? t('lblMulti') : g === 'member' ? t('lblMember') : depthLbl;
      const clipId = clipIds[clipI++];
      svg += `<rect class="promo-bar" data-g="${g}" x="${x0}" y="${y + 2}" width="${wd}" height="16" rx="3" fill="${pal.fill}" stroke="${pal.stroke}" stroke-width="1"${pal.dash ? ' stroke-dasharray="3 2"' : ''}/>`;
      const need = Math.max(28, String(lbl).length * 6.2);
      const cx = x0 + wd / 2, half = String(lbl).length * 3.2;
      const fits = wd >= need;
      const clear = cx - half >= lastLblR + 3;
      if (fits && clear) {
        svg += `<text class="bar-lbl" clip-path="url(#${clipId})" x="${cx}" y="${y + 14}" text-anchor="middle" font-size="11" font-weight="700" fill="${pal.ink}">${esc(lbl)}</text>`;
        lastLblR = cx + half;
      }
    });
  });
  if (unit === 'index' && x.band) {
    const yHi = Yidx(x.band.hi), yLo = Yidx(x.band.lo);
    svg += `<rect x="${L}" y="${yHi}" width="${Wd - L - R}" height="${Math.max(1, yLo - yHi)}" fill="rgba(34,197,94,0.14)"/>`;
    svg += `<line x1="${L}" x2="${Wd - R}" y1="${yHi}" y2="${yHi}" stroke="#86EFAC" stroke-width="1"/>`;
    svg += `<line x1="${L}" x2="${Wd - R}" y1="${yLo}" y2="${yLo}" stroke="#86EFAC" stroke-width="1"/>`;
    svg += `<text x="${L + 8}" y="${plotT - 4}" font-size="11" font-weight="700" fill="#15803D">${esc(t('inBandShaded', { lo: x.band.lo, hi: x.band.hi }))}</text>`;
    svg += `<line x1="${L}" x2="${Wd - R}" y1="${Yidx(100)}" y2="${Yidx(100)}" stroke="${SLATE}" stroke-width="1.5"/>`;
    svg += `<text x="${Wd - R - 4}" y="${Yidx(100) - 4}" text-anchor="end" font-size="11" fill="${SLATE}">${esc(bn(x.cp.brand))} = 100</text>`;
  }
  if (unit !== 'index' && x.band) {
    const conv = unit === 'p100' ? p100f : (v => v);
    const runsR = [];
    let curR = [];
    wk.forEach(w => {
      const ue0 = w.ue != null ? w.ue : w.uc;
      if (ue0 == null) { if (curR.length) { runsR.push(curR); curR = []; } return; }
      const x0 = X(Math.max(w.s, st.from)), x1 = X(Math.min(w.e, st.to) + DAY);
      const xx = (x0 + x1) / 2;
      const uc = conv(ue0);
      curR.push({ x: xx, x0, x1, lo: uc * x.band.lo / 100, hi: uc * x.band.hi / 100 });
    });
    if (curR.length) runsR.push(curR);
    runsR.forEach(run => {
      if (!run.length) return;
      const pts = run.length === 1 ? [{ ...run[0], x: run[0].x0 }, { ...run[0], x: run[0].x1 }] : run;
      const top = pts.map(p => p.x.toFixed(1) + ',' + Ydraw(p.hi).toFixed(1));
      const bot = pts.slice().reverse().map(p => p.x.toFixed(1) + ',' + Ydraw(p.lo).toFixed(1));
      svg += `<polygon class="baht-ribbon" points="${top.concat(bot).join(' ')}" fill="rgba(34,197,94,0.14)"/>`;
      svg += `<polyline points="${top.join(' ')}" fill="none" stroke="#86EFAC" stroke-width="1"/>`;
      svg += `<polyline points="${pts.map(p => p.x.toFixed(1) + ',' + Ydraw(p.lo).toFixed(1)).join(' ')}" fill="none" stroke="#86EFAC" stroke-width="1"/>`;
    });
    svg += `<text x="${L + 8}" y="${plotT - 4}" font-size="11" font-weight="700" fill="#15803D">${esc(t('inBandBaht', { lo: x.band.lo, hi: x.band.hi }))}</text>`;
  }
  const series = unit === 'index'
    ? [{ key: 'v', col: MALEE, w: 2.4 }]
    : [{ key: 'um', col: MALEE, w: 2.4 }, { key: 'uc', col: SLATE, w: 2 }];
  series.forEach(s => {
    let d = '', pen = false;
    wk.forEach(w => {
      let v = w[s.key]; if (unit === 'p100' && v != null) v = p100f(v);
      if (v == null) { pen = false; return; }
      const xx = (X(Math.max(w.s, st.from)) + X(Math.min(w.e, st.to) + DAY)) / 2;
      d += (pen ? 'L' : 'M') + xx.toFixed(1) + ' ' + Ydraw(v).toFixed(1) + ' '; pen = true;
    });
    svg += `<path d="${d}" fill="none" stroke="${s.col}" stroke-width="${s.w}"/>`;
    wk.forEach(w => {
      let v = w[s.key]; if (unit === 'p100' && v != null) v = p100f(v);
      if (v == null) return;
      const xx = (X(Math.max(w.s, st.from)) + X(Math.min(w.e, st.to) + DAY)) / 2;
      svg += `<circle cx="${xx}" cy="${Ydraw(v)}" r="2.4" fill="${s.col}"/>`;
    });
  });
  for (let g = 0; g <= 4; g++) {
    if (unit === 'index') {
      const iv = ilo + (ihi - ilo) * g / 4, yy = Yidx(iv);
      svg += `<text x="${L - 16}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#64748B">${iv.toFixed(0)}</text>`;
    } else {
      const bv = lo + (hi - lo) * g / 4, yy = Ydraw(bv);
      svg += `<text x="${L - 16}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#64748B">฿${bv.toFixed(unit === 'p100' ? 2 : 0)}</text>`;
    }
  }
  svg += `<text x="10" y="${(plotT + plotB) / 2}" transform="rotate(-90 10 ${(plotT + plotB) / 2})" text-anchor="middle" font-size="11" fill="#64748B">${esc(unit === 'index' ? t('unitIndex') : '฿')}</text>`;
  const monthMarks = [];
  let seenM = -1;
  wk.forEach(w => {
    const inside = Math.max(w.s, st.from);
    const mo = new Date(inside).getUTCMonth();
    if (mo === seenM) return;
    seenM = mo;
    monthMarks.push({ xx: (X(Math.max(w.s, st.from)) + X(Math.min(w.e, st.to) + DAY)) / 2, lab: fmtM(inside) });
  });
  const plotW = Wd - L - R;
  let lastLX = -1e9;
  const minGap = 44;
  monthMarks.forEach(m => {
    if (m.xx - lastLX < minGap) return;
    lastLX = m.xx;
    svg += `<text x="${m.xx}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#64748B">${m.lab}</text>`;
  });
  svg += `<line id="${crossId}" class="crosshair" x1="0" x2="0" y1="8" y2="${H - axisH}" stroke="#0F172A" stroke-width="1" opacity="0"/>`;
  wk.forEach((w, i) => {
    const x0 = X(Math.max(w.s, st.from)), x1 = X(Math.min(w.e, st.to) + DAY);
    svg += `<rect class="hov" data-i="${i}" x="${x0}" y="8" width="${Math.max(1, x1 - x0)}" height="${topH + gap + botH}" fill="transparent"/>`;
  });
  svg += `</svg>`;
  chartEl.innerHTML = svg;
  legendEl.innerHTML = `<span class="leg-pill cut">${esc(t('gCut'))}</span><span class="leg-pill multi">${esc(t('gMulti'))}</span><span class="leg-pill member">${esc(t('gMember'))}</span><span class="leg-pill nocut">${esc(t('gNoCut'))}</span><span><i style="background:#FDECEB"></i>${esc(t('bandOver'))}</span><span><i style="background:#E6F6EC"></i>${esc(t('bandIn'))}</span><span><i style="background:#DCEBFF"></i>${esc(t('bandUnder'))}</span><span><i style="background:rgba(34,197,94,.28)"></i>${esc(t('inBand'))}</span><span style="color:${MALEE};font-weight:700">— ${esc(bn('Malee'))}</span>${unit === 'index' ? '' : `<span style="color:${SLATE};font-weight:700">— ${esc(bn(x.cp.brand))}</span>`}`;
  if (footEl) {
    const othersBit = topOther.length ? t('laneChartOthers', { others: topOther.map(bn).join(', ') }) : '';
    footEl.textContent = othersBit + t('laneChartFoot');
  }
  const svgEl = chartEl.querySelector('.sync-svg'), cross = chartEl.querySelector('.crosshair'), tip = $('tip');
  svgEl.querySelectorAll('.hov').forEach(rect => {
    rect.addEventListener('mousemove', ev => {
      const i = +rect.dataset.i, w = wk[i];
      const xx = (X(Math.max(w.s, st.from)) + X(Math.min(w.e, st.to) + DAY)) / 2;
      cross.setAttribute('x1', xx); cross.setAttribute('x2', xx); cross.setAttribute('opacity', '0.7');
      const lookS = Math.max(w.s, st.from), lookE = Math.min(w.e, st.to);
      const mechs = tracks.map(b => { const ww = windowsOnWeek(x.r, x.c, b, lookS, lookE); return ww.length ? `${bn(b)}: ${ww.map(z => { const g = mechGroup(z); const name = g === 'nocut' ? ml(z.mechanic_key) : ml(z.mechanic_key); const d = z.depth_pct === '' || z.depth_pct == null ? null : +z.depth_pct; const dl = d == null || d <= 0 ? '' : d < 0.5 ? ' ' + t('lblUnder1') : ' -' + Math.round(d) + '%'; return name + dl; }).join(', ')}` : `${bn(b)}: ${t('noPromo')}`; }).join('<br>');
      const idx = w.v == null ? t('na') : w.v.toFixed(1);
      const idx1 = w.v == null ? null : +Number(w.v).toFixed(1);
      const bandLab = w.v == null || !x.band ? t('bandNone') : (idx1 > x.band.hi ? t('bandOver') : idx1 < x.band.lo ? t('bandUnder') : t('bandIn'));
      const rivalAvg = w.uc == null ? t('na') : baht(w.uc) + equivLbl(x.cp.brand);
      tip.innerHTML = `<b>${fmtD(lookS)} – ${fmtD(lookE)} · ${esc(t('bandStrip'))}: ${esc(bandLab)}</b><br>${esc(bn('Malee'))} ${w.um == null ? t('na') : baht(w.um)} ${esc(t('vs'))} ${esc(bn(x.cp.brand))} ${rivalAvg}<br>${esc(t('index'))}: ${idx}${x.band ? ' · ' + esc(t('tipBand')) + ' ' + x.band.lo + '–' + x.band.hi : ''}<br>${mechs}`;
      tip.classList.remove('hidden');
      tip.style.left = Math.min(window.innerWidth - tip.offsetWidth - 12, ev.clientX + 14) + 'px';
      tip.style.top = Math.min(window.innerHeight - tip.offsetHeight - 12, ev.clientY + 14) + 'px';
    });
    rect.addEventListener('mouseleave', () => { cross.setAttribute('opacity', '0'); tip.classList.add('hidden'); });
  });
}
function renderLaneBlock(l, showBack) {
  const slug = laneSlug(l);
  const x = laneInfo(l, true);
  const read = laneRead(x, false);
  const unit = unitFor(l);
  const p100 = MULTI && x.cp.ok && eqML(x.cp.brand);
  const rivalName = x.cp.brand ? rivalSizeLbl(x.cp.brand) : '';
  const backBtn = showBack ? `<button type="button" class="back-ov" data-back-ov>${esc(t('backOverview'))}</button>` : '';
  const empty = !x.m || !x.cs || !x.band;
  const vsBit = rivalName ? `<span class="crumb-vs">${esc(t('vsRival', { r: rivalName }))}</span>` : '';
  const vsAllNote = st.vs === 'all' ? `<p class="quiet-foot lane-basis-note">${esc(t('laneVsAllNote', { r: rivalName || t('mainRival') }))}</p>` : '';
  const bottleLbl = MULTI && x.cp.ok && eqML(x.cp.brand) ? t('unitBottleEq', { z: sizeLbl(SZ) }) : t('unitBottle');
  const scoreInner = empty
    ? `${laneEmptyHtml(l, x)}${x.m ? rivalPickHtml(x, slug) : ''}`
    : scorecardHtml(x, slug);
  const chartBlock = empty ? '' : `<div class="card dual-chart">
      <div class="card-head">
        <div>
          <h2 class="sec">${esc(t('secDual'))}</h2>
          <p class="sec-sub">${esc(t('secDualSub'))}</p>
        </div>
        <div class="pills unit-toggle" data-lane="${esc(l)}" role="group">
          <button type="button" data-unit="index"${unit === 'index' ? ' class="on"' : ''}>${esc(t('unitIndex'))}</button>
          <button type="button" data-unit="bottle"${unit === 'bottle' ? ' class="on"' : ''}>${esc(bottleLbl)}</button>
          <button type="button" data-unit="p100" class="${[p100 ? '' : 'hidden', unit === 'p100' ? 'on' : ''].filter(Boolean).join(' ')}">${esc(t('unitP100'))}</button>
        </div>
      </div>
      <div class="legend chart-legend"></div>
      <p class="chart-scroll-hint">${esc(t('chartScrollHint'))}</p>
      <div class="chart lane-chart"></div>
      <p class="footnote lane-chart-foot"></p>
    </div>`;
  return `<article class="lane-block" id="lane-block-${esc(slug)}" data-lane="${esc(l)}">
    <div class="lane-crumb">
      ${backBtn}
      <strong class="lane-account crumb-lane">${esc(x.r)}</strong>
      <span class="chan-badge">${esc(chn(x.c))}</span>
      <span class="status ${read.status[0]}">${esc(t(read.status[1]))}</span>
      ${vsBit}
    </div>
    ${vsAllNote}
    <div class="card scorecard lane-score">${scoreInner}</div>
    ${chartBlock}
  </article>`;
}
function bindLaneBlock(block) {
  const l = block.dataset.lane;
  const slug = laneSlug(l);
  const x = laneInfo(l, true);
  const score = block.querySelector('.lane-score');
  const chart = block.querySelector('.lane-chart');
  const legend = block.querySelector('.chart-legend');
  const foot = block.querySelector('.lane-chart-foot');
  const sel = block.querySelector('.lane-comp');
  if (sel) sel.onchange = e => {
    if (!st.laneComp) st.laneComp = {};
    st.laneComp[l] = e.target.value;
    refresh();
  };
  block.querySelectorAll('.unit-toggle button').forEach(btn => {
    btn.onclick = () => {
      st.unit = btn.dataset.unit;
      st.laneUnit = {};
      renderLane();
      saveNav();
    };
  });
  const back = block.querySelector('[data-back-ov]');
  if (back) back.onclick = () => backToOverview();
  if (!x.m || !x.cs || !x.band) {
    if (chart) chart.innerHTML = '';
    if (legend) legend.innerHTML = '';
    if (foot) foot.textContent = '';
    bindPackSwitch(score);
    return;
  }
  drawLaneChart(chart, legend, foot, x, slug);
}
function renderLane() {
  ensureLane();
  const jump = $('laneJump'), stack = $('laneStack');
  let lanes = sortedMatchingLanes();
  if (!lanes.length) {
    const fallback = lanesSel().filter(l => brandsAt(l, st.pack).length || maleePacksAt(l).length);
    if (fallback.length) lanes = fallback;
  }
  if (!lanes.length) {
    jump.classList.add('hidden'); jump.innerHTML = '';
    stack.innerHTML = `<div class="empty">${esc(t('noCmpAccounts'))}</div>`;
    return;
  }
  if (lanes.length > 1) {
    const infos = lanes.map(l => laneInfo(l, true));
    const allEmpty = infos.every(x => !x.m || !x.cs || !x.band);
    const anySwitch = lanes.some(l => multiPacksAt(l).length);
    if (allEmpty && !anySwitch) {
      const noMalee = infos.every(x => !x.m);
      jump.classList.add('hidden'); jump.innerHTML = '';
      stack.innerHTML = `<div class="empty">${esc(noMalee ? t('noMaleePack', { p: packDataPhrase(st.pack) }) : t('noCmpAccounts'))}</div>`;
      return;
    }
  }
  if (lanes.length > 1) {
    jump.classList.remove('hidden');
    jump.innerHTML = `<span class="lane-jump-lbl">${esc(t(lanes.length === 1 ? 'laneJumpOne' : 'laneJumpN', { n: lanes.length }))}</span>` +
      lanes.map(l => {
        const [r, c] = l.split('|');
        return `<button type="button" class="jump-pill" data-jump="${esc(laneSlug(l))}">${esc(r)} · ${esc(chn(c))}</button>`;
      }).join('');
    jump.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => {
        jump.querySelectorAll('.jump-pill').forEach(p => p.classList.toggle('on', p === btn));
        const el = document.getElementById('lane-block-' + btn.dataset.jump);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });
  } else {
    jump.classList.add('hidden');
    jump.innerHTML = '';
  }
  const showBack = !!(st.drill && lanes.length === 1 && lanes[0] === st.drill);
  stack.innerHTML = lanes.map(l => renderLaneBlock(l, showBack)).join('');
  stack.querySelectorAll('.lane-block').forEach(bindLaneBlock);
}

function renderMech() {
  const ws = windowsInScope();
  renderMixRows($('mix'), mixGroups(ws), true);
  const paired = pairedLaneSet();
  const cm = depthBins(ws, w => maleePairedOk(w, paired));
  const cc = depthBins(ws, rivalWindowOk);
  depthChart($('depth'), cm, cc, bn('Malee'), rivalNoun(true));
}

function renderAnom() {
  const ex = D.meta.excluded_counts || {};
  const all = D.windows.filter(w => w.anomaly && (st.retailer === '__all' || w.retailer === st.retailer) && (st.channel === '__all' || w.channel === st.channel));
  const flaggedAll = D.windows.filter(w => w.anomaly).length;
  const anomNote = (D.windows || []).some(w => w.anomaly_type === 'note') ? ' ' + t('anomSubNote') : '';
  $('anomSub').textContent = t(all.length === 1 ? 'anomShowingOne' : 'anomShowing', { k: all.length, a: flaggedAll }) + ' ' + t('anomSub') + anomNote;
  const c = (lbl, n, nt) => `<div class="stat"><div class="lbl">${esc(t(lbl))}</div><div class="num">${n}</div><div class="note">${esc(t(nt))}</div></div>`;
  $('exclCards').innerHTML = c('exAnom', D.meta.n_anomalies, 'exAnomNote') + c('exDup', D.meta.n_duplicates, 'exDupNote') + c('exPlan', ex['status=Plan'] || 0, 'exPlanNote') + c('exCancel', ex['status=Cancel'] || 0, 'exCancelNote') + (MULTI ? c('exOther', Object.entries(ex).filter(([k]) => /^other/.test(k)).reduce((a, [, v]) => a + v, 0), 'exOtherNote') : '');
  const eff = w => {
    const ty = w.anomaly_type || '';
    if (ty === 'note') return t('effNote');
    return [/date|size/.test(ty) && t('effRow'), /rsp/.test(ty) && t('effRsp'), /price/.test(ty) && t('effPrice')].filter(Boolean).join(' · ');
  };
  const head = ['thRow', 'fRetailer', 'fChannel', 'thBrand', 'thPack', 'thStart', 'thEnd', 'thMechRaw', 'thDetail', 'thRSP', 'thIssue', 'thUsed'];
  const body = all.length
    ? all.sort((a, b) => (a.retailer + a.brand).localeCompare(b.retailer + b.brand)).map(w => `<tr><td class="num">${w.row_id}</td><td>${retName(w.retailer)}</td><td>${esc(chn(w.channel))}</td><td>${esc(bn(w.brand))}</td><td>${esc(packLbl(w.pack_type) || w.pack_type)}</td><td class="date-cell">${esc(w.start || t('na'))}</td><td class="date-cell">${esc(w.end || t('na'))}</td><td>${esc(mr(w.mechanic_raw, w.mechanic_key))}</td><td>${esc(String(detTr(w.detail ?? '')).slice(0, 80))}</td><td class="num">${esc(w.rsp ?? '')}</td><td><span class="flag anom">${esc(anomTr(w.anomaly))}</span></td><td>${esc(eff(w) || t('na'))}</td></tr>`).join('')
    : `<tr><td colspan="12" class="empty">${esc(t('noAnomRows'))}</td></tr>`;
  $('anomTable').innerHTML = `<thead><tr>${head.map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead><tbody>` + body + `</tbody>`;
}
function methodFacts(m) {
  const S = m.method_stats || {}, th = lang === 'th';
  const P = x => parse(x), sR = r => r.replace(/ \(CPALL\)$/, ''), B = b => th && b === 'Malee' ? 'มาลี' : b;
  const mo = ms => { const d = new Date(ms); return th ? d.toLocaleDateString('th-TH-u-ca-gregory', { month: 'short', timeZone: 'UTC' }) : MON[d.getUTCMonth()]; };
  const dy = ms => new Date(ms).getUTCDate(), yr = ms => new Date(ms).getUTCFullYear();
  const ranges = list => {
    const one = list.every(([a, b]) => yr(a) === yr(list[0][0]) && yr(b) === yr(list[0][0]));
    const r1 = ([a, b]) => (mo(a) === mo(b) && yr(a) === yr(b) ? `${dy(a)}–${dy(b)} ${mo(b)}` : `${dy(a)} ${mo(a)}${one ? '' : ' ' + yr(a)}–${dy(b)} ${mo(b)}`) + (one ? '' : ' ' + yr(b));
    return list.map(r1).join(th ? ' และ ' : ' and ') + (one ? ' ' + yr(list[0][0]) : '');
  };
  const f = {};
  const k = (S.keep_examples || [])[0];
  const kEx = k ? (th ? ` ตัวอย่าง: ${sR(k.account)} ${chn(k.format)} ${B(k.brand)}${ml(k.key)} ${ranges([[P(k.start), P(k.end)]])} ราคาป้าย ฿${k.rsp}` : ` Example: ${sR(k.account)} ${k.format}, ${B(k.brand)} ${ml(k.key).toLowerCase()} ${ranges([[P(k.start), P(k.end)]])}, list price ฿${k.rsp}.`) : '';
  f.keepLi = th ? `<li><b>ไม่ใช้ราคาโปรฯ แต่ยังใช้ราคาป้าย:</b> เมื่อราคาโปรฯ ของแถวถูกตัดออก (ราคายกลัง ราคาโปรฯ ไม่มีหรือผิดปกติ) แต่ราคาปกติอยู่ในช่วงที่สมเหตุสมผล จะยังใช้ราคาปกตินั้นเป็นราคาป้าย${kEx}</li>`
    : `<li><b>Promo price dropped, list price kept:</b> when a row's promo price is excluded (carton price, missing or implausible promo price) but its regular price is within the plausible band, the regular price is still used as the list price.${kEx}</li>`;
  const ov = S.same_start_overlaps || [], o = ov[0], oL = o ? ov.filter(x => x.account === o.account && x.format === o.format && x.brand === o.brand && x.pack === o.pack && x.hi === o.hi && x.lo === o.lo) : [];
  const oR = o ? ranges(oL.map(x => [P(x.start), P(x.end)])) : '';
  f.ovLi = th ? `<li><b>รอบโปรฯ ซ้อนกันแต่ราคาป้ายต่างกัน:</b> ในวันที่ซ้อนกัน ใช้ราคาปกติของรอบที่เริ่มทีหลัง ถ้าเริ่มวันเดียวกันจะใช้ราคาป้ายที่สูงกว่า${o ? ` (เช่น ${sR(o.account)} ${B(o.brand)} ใช้ ฿${o.hi} แทน ฿${o.lo} ในช่วง ${oR})` : ''} หลังรอบจบจะใช้ราคาป้ายที่มีผลล่าสุดต่อไป${o ? (o.same_end ? ` เช่น ${sR(o.account)} ${B(o.brand)} ทั้งสองรอบจบวันเดียวกัน (${fmtD(P(o.long_end))}) จึงใช้ ฿${o.long_rsp} ซึ่งสูงกว่า` : ` เช่น ${sR(o.account)} ${B(o.brand)} ใช้ ฿${o.long_rsp} ของรอบที่จบทีหลัง`) : ''}</li>`
    : `<li><b>Overlapping windows with different list prices:</b> on days covered by both, the regular price of the window that started last is used; if they start on the same day, the higher list price is kept${o ? ` (e.g. ${sR(o.account)} ${B(o.brand)} ฿${o.hi} rather than ฿${o.lo} on ${oR})` : ''}. After the windows end, the list price last in force is carried forward${o ? (o.same_end ? `, e.g. ${sR(o.account)} ${B(o.brand)}: both windows end on ${fmtD(P(o.long_end))}, so the higher ฿${o.long_rsp} is carried` : `, e.g. ${sR(o.account)} ${B(o.brand)} ฿${o.long_rsp}, from the window that ended last`) : ''}.</li>`;
  const bl = (S.blocks || [])[0], nF = S.n_flagged != null ? S.n_flagged : m.n_anomalies, nS = S.n_strict != null ? S.n_strict : nF;
  f.oolLi = th ? `<li><b>ราคาปกติผิดแนว:</b> เทียบราคาปกติแต่ละแถวกับค่ากลางของราคาปกติที่ใช้ได้ 3 แถวก่อนหน้าและ 3 แถวถัดไปของสินค้าเดียวกัน` + (bl ? ` (เช่น ${sR(bl.account)} ${chn(bl.format)} ${B(bl.brand)} ฿${bl.rsp} สองครั้งระหว่าง ฿${bl.around}) จึงมี ${nF} แถวที่ถูกตั้งข้อสังเกต ถ้าดูทีละแถวอย่างเคร่งครัดจะได้ ${nS}</li>` : ` ข้อมูล ${SZ} มล. ไม่มีกลุ่มลักษณะนี้ ${nF} แถวที่ถูกตั้งข้อสังเกตจึงเท่ากับการดูทีละแถวอย่างเคร่งครัด</li>`)
    : `<li><b>Regular price out of line:</b> each regular price is compared with the median of the 3 previous and the 3 next clean regular prices of the same line.` + (bl ? ` (e.g. ${sR(bl.account)} ${bl.format} ${B(bl.brand)} ฿${bl.rsp} twice between ฿${bl.around}s). That is why ${nF} rows are flagged; a strict one-row-at-a-time reading would give ${nS}.</li>` : ` The ${SZ} ml data has no such block, so the ${nF} flagged rows are the same under a strict one-row-at-a-time reading.</li>`);
  const ax = (S.after_extract || [])[0];
  f.afterEx = ax ? (th ? ` เช่น แถวที่เริ่ม ${fmtD(P(ax.start))} ถูกตัดออก` : `; e.g. a row starting ${fmtD(P(ax.start))} is dropped`) : '';
  f.p100 = MULTI ? (th ? `ราคาต่อขวด × 100 ÷ ขนาดสินค้า (มล.) (÷ ${SZ / 100} สำหรับขวด ${SZ} มล.)` : `per-bottle price × 100 ÷ SKU size in ml (÷ ${SZ / 100} for a ${SZ} ml bottle)`) : (th ? `ราคาต่อขวด ÷ ${SZ / 100}` : `per-bottle price ÷ ${SZ / 100}`);
  const ey = S.end_years || [];
  f.endYr = ey.length ? (th ? `ปีสิ้นสุด ${ey.join(', ')} ` : `end year ${ey.join(', ')}, `) : '';
  f.ndup = S.n_dup != null ? S.n_dup : m.n_duplicates;
  const nAcct = [...new Set((D.series || []).filter(s => s.b === 'Malee').map(s => s.r))].length;
  f.cutBase = MULTI ? (th ? `ห้าง-ช่องทางของมุมมอง 1000 มล. ช่วง 12 เดือน (${SZ} มล. ใช้เกณฑ์เดียวกัน)` : `the accounts of the 1000 ml view over 12 months (the same cut-offs are used for ${SZ} ml)`) : (th ? `${nAcct} ห้าง-ช่องทางช่วง 12 เดือน` : `the ${nAcct} accounts over 12 months`);
  f.ver = VER || '–'; f.sz = SZ;
  const os = S.malee_other_sizes || {}, ok = Object.keys(os).map(Number).sort((a, b) => a - b);
  const pk = z => os[z].packs.map(x => /x\s*(\d+)/i.test(x) ? (th ? 'แพ็ก ' : 'x') + x.match(/x\s*(\d+)/i)[1] : (th ? 'ขวดเดี่ยว' : 'single')).filter((v, i, a) => a.indexOf(v) === i).join(th ? ' และ ' : ' and ');
  const fl = z => Object.entries(os[z].flavor).map(([a, n]) => `${a}${Object.keys(os[z].flavor).length > 1 ? ' ' + n : ''}`).join(', ');
  f.otherSizes = ok.length ? (th ? `มาลีโคโค่ขนาดอื่นในไฟล์ไม่อยู่ในมุมมองนี้: ` + ok.map(z => `${z} มล. (${os[z].rows} แถว เกิดขึ้นจริง ${os[z].actual} แถว; ${pk(z)}; Flavor = ${fl(z)})`).join(' และ ')
    : `Other Malee Coco sizes in the file are not in this view: ` + ok.map(z => `${z} ml (${os[z].rows} ${os[z].rows === 1 ? 'row' : 'rows'}, ${os[z].actual} Actual; ${pk(z)}; Flavor = ${fl(z)})`).join(' and ') + '.') : '';
  return f;
}
function renderData() {
  let ws = W.filter(w => wFilter(w, { anyPack: false }));
  if (st.search) ws = ws.filter(w => [laneHay(w.retailer, w.channel), w.brand, bn(w.brand), w.mechanic_raw, mr(w.mechanic_raw, w.mechanic_key), ml(w.mechanic_key), w.detail, w.variant, vrn(w.variant)].join(' ').toLowerCase().includes(st.search));
  ws.sort((a, b) => b.s - a.s || a.retailer.localeCompare(b.retailer));
  $('dataSub').textContent = t('dataSub', { n: ws.length });
  const per = 50, pages = Math.max(1, Math.ceil(ws.length / per)); st.page = Math.min(st.page, pages - 1);
  const head = ['fRetailer', 'fChannel', 'thBrand', 'thPack', 'thVariant', 'thStart', 'thEnd', 'thMech', 'thRSP', 'thPromo', 'thUnit', 'thP100', 'thDepthPct', 'thFlags'];
  const flags = w => [w.tourist && `<span class="flag tourist">${esc(t('fgTourist'))}</span>`, w.implied && `<span class="flag implied">${esc(t('fgImplied'))}</span>`, w.member_only && `<span class="flag member">${esc(t('fgMember'))}</span>`, w.anomaly && `<span class="flag anom">${esc(t('fgAnom'))}</span>`].filter(Boolean).join('');
  const rowsHtml = ws.length
    ? ws.slice(st.page * per, st.page * per + per).map(w => `<tr><td>${retName(w.retailer)}</td><td>${esc(chn(w.channel))}</td><td>${esc(bn(w.brand))}</td><td>${esc(packLbl(w.pack_type))}</td><td>${esc(vrn(w.variant))}</td><td class="date-cell">${esc(w.start)}</td><td class="date-cell">${esc(w.end)}</td><td>${esc(ml(w.mechanic_key))}</td><td class="num">${w.rsp === '' || w.rsp == null ? t('na') : w.rsp}</td><td class="num">${n2(w.promo_pack_price)}</td><td class="num">${n2(w.unit_price)}</td><td class="num">${n2(w.per100ml)}</td><td class="num">${w.depth_pct === '' || w.depth_pct == null ? t('na') : w.depth_pct + '%'}</td><td>${flags(w)}</td></tr>`).join('')
    : `<tr><td colspan="14" class="empty">${esc(st.search ? t('noSearchMatch') : t('noWindows'))}</td></tr>`;
  $('dataTable').innerHTML = `<thead><tr>${head.map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead><tbody>` + rowsHtml + '</tbody>';
  $('pager').innerHTML = `<button id="pPrev" ${st.page ? '' : 'disabled'}>${esc(t('prev'))}</button><span>${esc(t('page', { p: st.page + 1, n: pages }))}</span><button id="pNext" ${st.page < pages - 1 ? '' : 'disabled'}>${esc(t('next'))}</button>`;
  $('pPrev').onclick = () => { st.page--; renderData(); }; $('pNext').onclick = () => { st.page++; renderData(); };
}
function renderMethod() {
  const m = D.meta, MF = methodFacts(m);
  const MH = (window.METHOD_SIZE || {})[SZ] || {}; const MR = (window.METHOD_SIZE_REPL || {})[SZ] || {};
  const extractLbl = fmtD(parse(m.extract_date));
  $('method').innerHTML = ((MULTI ? (MH[lang] || '') : '') + (MULTI ? (MR[lang] || []).reduce((h, [x, y]) => h.split(x).join(y), window.METHOD_HTML[lang]) : window.METHOD_HTML[lang])).replace(/\{(keepLi|ovLi|oolLi|afterEx|p100|endYr|ndup|cutBase|ver|sz|otherSizes)\}/g, (a, k) => MF[k]).replace(/\{stale\}/g, m.stale_days).replace(/\{lo\}/g, m.band_single[0]).replace(/\{hi\}/g, m.band_single[1]).replace(/\{pct\}/g, m.out_of_line_pct).replace('{j0}', fmtD(parse(m.jaccard_window[0]))).replace('{b0}', fmtD(parse(m.band_window[0]))).replace('{b1}', fmtD(parse(m.band_window[1]))).replace(/\{h\}/g, m.band_half).replace('{j1}', fmtD(parse(m.jaccard_window[1]))).replace(/\{d\}/g, extractLbl);
}
function badgeStatus(stt) {
  const s = String(stt || '');
  let k = 'other';
  if (/^Confirmed/.test(s)) k = 'confirmed';
  else if (s === 'Existing rule') k = 'existing';
  else if (/^Proposed/.test(s)) k = 'proposed';
  else if (/Assumed typo/i.test(s)) k = 'assumed';
  else if (s === 'Not in the data') k = 'nodata';
  else if (s === 'Excluded') k = 'excluded';
  else if (/No competitor/i.test(s)) k = 'none';
  else if (/Not matched/i.test(s)) k = 'unmatched';
  const label = k === 'confirmed' ? t('stConfirmed') : k === 'existing' ? t('stExisting') : k === 'proposed' ? t('stProposed')
    : k === 'assumed' ? t('stAssumed') : k === 'nodata' ? t('stNotInData')
    : k === 'excluded' ? t('stExcluded') : k === 'none' ? t('stNoComp')
    : k === 'unmatched' ? t('stUnmatched') : s;
  return `<span class="mbadge mbadge-${k}">${esc(label)}</span>`;
}
function basisLbl(b) {
  const map = { 'Exact size': 'basisExact', 'Analyst rule': 'basisRule', 'Pack-type rule': 'basisPack', 'Assumed typo': 'basisTypo', 'No competitor': 'basisNone', 'Excluded': 'basisExcl' };
  return map[b] ? t(map[b]) : (b || '—');
}
function renderMatch() {
  const M = (D.match || (D.meta && D.meta.match) || { rows: [], pending_rules: [], pack_type_note: '' });
  const rows = M.rows || [];
  $('matchSub').textContent = t('secMatchSub');
  const sizes = [];
  rows.forEach(r => { if (r.malee_size != null && !sizes.includes(r.malee_size)) sizes.push(r.malee_size); });
  const isExcl = r => r.status === 'Excluded' || r.status === 'Not in the data';
  const isOwn = r => r.competitor_brand === 'Malee' && r.competitor_size_ml === r.malee_size && r.malee_size === 1000;
  const packNote = t('matchPackNoteLong');
  let html = `<div class="match-note"><p>${esc(packNote)}</p><p>${esc(t('matchEditNote'))}</p></div>`;
  const headOf = rowsKey => `<thead><tr>${['thMBrand', 'thMSize', 'thMPack', 'thMBasis', 'thMSet', 'thMStatus', rowsKey, 'thMChans', 'thMDates'].map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead>`;
  const head = headOf('thMRows');
  const exclHead = headOf('thMRowsExcl');
  function rowHtml(r) {
    const brand = r.competitor_brand ? esc(bn(r.competitor_brand)) + (r.competitor_size_ml && r.competitor_size_ml !== r.malee_size ? ` <span class="hint">${esc(sizeLbl(r.competitor_size_ml))}</span>` : '') : '—';
    const size = r.competitor_size_ml ? esc(sizeLbl(r.competitor_size_ml)) : '—';
    const pack = packTypeLbl(r.competitor_pack_type) || '—';
    const dates = (r.start || r.end) ? `${r.start ? fmtD(parse(r.start)) : '—'} – ${r.end ? fmtD(parse(r.end)) : '—'}` : '—';
    const rowsN = r.status === 'Not in the data' ? '0' : (r.n_actual != null ? r.n_actual : '—');
    const chans = r.status === 'Not in the data' ? '0' : (r.n_channels != null ? r.n_channels : '—');
    return `<tr><td>${brand}</td><td>${size}</td><td>${esc(pack)}</td><td>${esc(basisLbl(r.basis))}</td><td>${esc(setByLbl(r.set_by || ''))}</td><td>${badgeStatus(r.status)}</td><td class="num">${rowsN}</td><td class="num">${chans}</td><td>${dates}</td></tr>`;
  }
  sizes.forEach(sz => {
    const rs = rows.filter(r => r.malee_size === sz && !isExcl(r) && !isOwn(r));
    const pack = packTypeLbl((rs.find(r => r.malee_pack_type) || rows.find(r => r.malee_size === sz && r.malee_pack_type) || {}).malee_pack_type || '—');
    html += `<h3 class="sec match-h">${esc(pack && pack !== '—' ? t('matchSizeHead', { z: sizeLbl(sz), p: pack }) : t('matchSizeHeadBare', { z: sizeLbl(sz) }))}</h3>`;
    if (!rs.length) { html += `<p class="sec-sub">${esc(t('matchEmpty'))}</p>`; return; }
    html += `<div class="tablewrap"><table class="tbl small match-tbl">${head}<tbody>${rs.map(rowHtml).join('')}</tbody></table></div>`;
  });
  html += `<h3 class="sec match-h">${esc(t('matchExclHead'))}</h3>`;
  html += `<div class="tablewrap"><table class="tbl small match-tbl">${exclHead}<tbody>${rows.filter(isExcl).map(rowHtml).join('')}</tbody></table></div>`;
  $('matchTables').innerHTML = html;
}
function renderDataTab() {
  document.querySelectorAll('#dataTabs button').forEach(b => b.classList.toggle('on', b.dataset.dsub === st.dsub));
  ['windows', 'anom', 'match', 'method'].forEach(k => $('dsub-' + k).classList.toggle('hidden', st.dsub !== k));
  if (st.dsub === 'windows') renderData();
  if (st.dsub === 'anom') renderAnom();
  if (st.dsub === 'match') renderMatch();
  if (st.dsub === 'method') renderMethod();
}
function render() {
  const tp = $('tip'); if (tp) tp.classList.add('hidden');
  const view = ({ overview: renderOverview, lane: renderLane, mech: renderMech, data: renderDataTab })[st.tab] || renderOverview;
  view();
}

function switchSize(next) {
  if (String(next) === String(SZ)) return;
  saveNav();
  try { localStorage.setItem('cocoSize', next); sessionStorage.setItem('cocoPreset', periodKey()); } catch (er) { }
  const u = new URL(location.href); u.searchParams.set('size', next); location.href = u.toString();
}
function wire() {
  $('fSize').addEventListener('change', e => switchSize(e.target.value));
  $('fGroup').addEventListener('change', e => { st.group = e.target.value; markScopeEdited(); refresh(); });
  $('fFlavor').addEventListener('change', e => { st.variant = e.target.value; st.page = 0; markScopeEdited(); refresh(); });
  const on = (id, k) => $(id).addEventListener('change', e => {
    st[k] = e.target.value; st.page = 0; markScopeEdited();
    if (st.tab === 'lane' && (k === 'retailer' || k === 'channel')) st.lane = '';
    if (k === 'comp') st.laneComp = {};
    if (k === 'pack') dropStaleLaneComp();
    refresh();
  });
  on('fRetailer', 'retailer'); on('fChannel', 'channel'); on('fPack', 'pack'); on('fComp', 'comp'); on('fMech', 'mech');
  $('fTourist').addEventListener('change', e => { st.tourist = e.target.checked; markScopeEdited(); refresh(); });
  $('fFromBtn').addEventListener('click', e => { e.stopPropagation(); openCal('from'); });
  $('fToBtn').addEventListener('click', e => { e.stopPropagation(); openCal('to'); });
  document.querySelectorAll('#fPreset button').forEach(b => b.addEventListener('click', () => { setPreset(+b.dataset.m); st.page = 0; markScopeEdited(); refresh(); }));
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => setTab(b.dataset.tab)));
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('cocoLang', lang); } catch (e) { } refresh(); }));
  document.querySelectorAll('#vsToggle button').forEach(b => b.addEventListener('click', () => { st.vs = b.dataset.vs; renderOverview(); saveNav(); }));
  document.querySelectorAll('#dataTabs button').forEach(b => b.addEventListener('click', () => { st.dsub = b.dataset.dsub; renderDataTab(); saveNav(); }));
  if ($('footDataLink')) $('footDataLink').addEventListener('click', () => setTab('data'));
  if ($('dataBackBtn')) $('dataBackBtn').addEventListener('click', () => setTab('overview'));
  $('moreBtn').addEventListener('click', e => {
    e.stopPropagation();
    const p = $('morePop');
    const open = p.classList.contains('hidden');
    if (open) { placePop(p, $('moreBtn')); $('moreBtn').setAttribute('aria-expanded', 'true'); }
    else { p.classList.add('hidden'); $('moreBtn').setAttribute('aria-expanded', 'false'); }
  });
  $('clearBtn').addEventListener('click', () => resetFilters());
  if ($('filtersToggle')) $('filtersToggle').addEventListener('click', () => { filtersOpen = !filtersOpen; syncMobileFilters(); });
  if ($('compactFiltersToggle')) $('compactFiltersToggle').addEventListener('click', () => {
    filtersManualOpen = !filtersManualOpen;
    if (filtersManualOpen) chromeFolded = true;
    applyChromeFold();
  });
  window.addEventListener('scroll', scheduleChromeFold, { passive: true });
  $('laneSearch').addEventListener('input', e => { st.laneSearch = e.target.value; if (st.tab === 'overview') renderOverview(); });
  document.addEventListener('click', e => {
    if (!$('morePop').contains(e.target) && e.target !== $('moreBtn')) { $('morePop').classList.add('hidden'); $('moreBtn').setAttribute('aria-expanded', 'false'); }
    const calPop = $('calPop');
    const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
    if (!document.contains(e.target) || path.includes(calPop) || calPop.contains(e.target) || e.target === $('fFromBtn') || e.target === $('fToBtn')) {
      /* keep calendar open: detached redraw targets and in-popup clicks, including ‹ › */
    } else closeCal();
    scheduleChromeFold();
  });
  window.addEventListener('resize', () => {
    if (!$('morePop').classList.contains('hidden')) placePop($('morePop'), $('moreBtn'));
    if (!$('calPop').classList.contains('hidden') && calTarget) placePop($('calPop'), calTarget === 'from' ? $('fFromBtn') : $('fToBtn'));
  });
  $('search').addEventListener('input', e => { st.search = e.target.value.toLowerCase(); st.page = 0; renderData(); saveNav(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const more = $('morePop'), cal = $('calPop');
    if (more && !more.classList.contains('hidden')) { more.classList.add('hidden'); $('moreBtn').setAttribute('aria-expanded', 'false'); }
    if (cal && !cal.classList.contains('hidden')) closeCal();
  });
  window.addEventListener('pageshow', () => { if ($('fSize')) $('fSize').value = String(SZ); });
  const tip = $('tip');
  const hideTip = () => tip.classList.add('hidden');
  window.addEventListener('scroll', hideTip, { passive: true, capture: true });
  syncChromeFold();
  document.addEventListener('mousemove', e => {
    if (e.target.closest && e.target.closest('.sync-svg')) return;
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el) { if (!e.target.closest || !e.target.closest('.lane-chart')) tip.classList.add('hidden'); return; }
    tip.innerHTML = el.getAttribute('data-tip'); tip.classList.remove('hidden');
    tip.style.left = Math.min(window.innerWidth - tip.offsetWidth - 12, e.clientX + 14) + 'px';
    tip.style.top = Math.min(window.innerHeight - tip.offsetHeight - 12, e.clientY + 14) + 'px';
  });
}
wire();
document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x.dataset.tab === st.tab));
document.querySelectorAll('.panel').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-' + st.tab));
refresh();
window.__cocoState = st;
})();
