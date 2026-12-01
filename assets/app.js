(() => {
'use strict';
const D = window.COCO_DATA, I = window.I18N, MI = window.MECH_I18N;
const DAY = 864e5;
let lang = (() => { try { return localStorage.getItem('cocoLang') || 'en'; } catch (e) { return 'en'; } })();
// English plurals: '{n} lane(s)' -> '1 lane' / '3 lanes'; '1 lane(s) are' -> '1 lane is'
const plur = s => typeof s !== 'string' ? s : s.replace(/(\b\d[\d,]*) ([A-Za-z][A-Za-z-]*)\(s\)( are\b)?/g, (m, n, w, are) => { const one = n.replace(/,/g, '') === '1'; return n + ' ' + w + (one ? '' : 's') + (are ? (one ? ' is' : ' are') : ''); });
const nt = (n, k) => { const w = t(k); return n + ' ' + (lang === 'en' && n === 1 ? w.replace(/s$/, '') : w); };
const t = (k, v = {}) => { let s = (I[lang] && I[lang][k] != null) ? I[lang][k] : (I.en[k] != null ? I.en[k] : k); for (const [a, b] of Object.entries(v)) s = s.split('{' + a + '}').join(b); return lang === 'en' ? plur(s) : s; };
const ml = k => (MI[lang] && MI[lang][k]) || k;
const $ = id => document.getElementById(id);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const parse = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const iso = ms => new Date(ms).toISOString().slice(0, 10);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmtD = ms => { const d = new Date(ms); return lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); };
const fmtM = ms => { const d = new Date(ms); return lang === 'th' ? d.toLocaleDateString('th-TH-u-ca-gregory', { month: 'short', year: '2-digit', timeZone: 'UTC' }) : MON[d.getUTCMonth()] + ' ' + String(d.getUTCFullYear()).slice(2); };
// v7.4: display helpers (Thai names for Malee, channels, variants, raw mechanics, anomaly texts)
const TD = window.TH_DATA || { chn: {}, variant: {}, mraw: {}, anom: [], detail: [] };
const bn = b => b === 'Malee' && lang === 'th' ? 'มะลิ' : b;
const chn = c => lang === 'th' ? (TD.chn[c] || c) : c;
const vrn = v => lang === 'th' ? (TD.variant[v] || v) : v;
const mr = (raw, key) => lang === 'th' ? (TD.mraw[raw] || (key ? ml(key) : raw)) : (raw || (key ? ml(key) : ''));
const anomTr = s => lang !== 'th' || !s ? s : String(s).split('; ').map(p => { for (const [re, to] of TD.anom) if (re.test(p)) return p.replace(re, to); return p; }).join(' · ');
const detTr = s => lang !== 'th' || s == null ? s : TD.detail.reduce((a, [re, to]) => a.replace(re, to), String(s));
// v7.4: cache-busting version, read from this script's own ?v= query in index.html
const VER = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || ''; } catch (e) { return ''; } })();
const vq = VER ? '?v=' + VER : '';
const pct = (x, d = 0) => x == null ? t('na') : (x * 100).toFixed(d) + '%';
const n2 = x => x == null || x === '' ? t('na') : Number(x).toFixed(2);
const MECH_COLORS = { price_off: '#1F5FBF', lock: '#0b8043', knock: '#e37400', '7day': '#c5221f', member: '#34a853', nfor: '#7b61ff', slab: '#9334e6', bxgy: '#d01884', stamp: '#9aa3b0', gwp: '#80868b', premium: '#a1887f', points: '#5f6b7d', pwp: '#b0bec5', basket: '#78909c', preorder: '#455a64', other: '#9e9e9e' };
const MALEE = '#1F5FBF', COMP = '#e8710a';
const BOTTLES = { single: 1, x2: 2, x3: 3, x6: 6, x12: 12, x24: 24, x36: 36 };
// v9.0: size view (1000 ml default; 350 / 330 from the match table). Different-size prices compared per 100 ml; series stored as a Malee-size equivalent (index-identical).
const SZ = (D.meta && D.meta.size_ml) || 1000, MULTI = SZ !== 1000;
const sizeLbl = z => lang === 'th' ? z + ' มล.' : z + ' ml';
// v9.0: different-size SKUs are labelled with shelf price + per 100 ml (no "ml equiv." wording). Stored series values are Malee-size equivalents (= per 100 ml × SZ/100).
const SKU_ML = {}; (D.series || []).forEach(s => { if (s.ml) SKU_ML[s.b] = s.ml; });
const eqML = b => (MULTI && SKU_ML[b] && SKU_ML[b] !== SZ) ? SKU_ML[b] : 0;
const eqTag = (b, f, ...vals) => { const m = eqML(b); if (!m || !vals.length || vals.some(v => v == null)) return ''; return ' ' + t('eqTag', { ml: m, s: vals.map(v => '฿' + f(v * m / SZ)).join('→'), p: vals.map(v => '฿' + f(v * 100 / SZ)).join('→') }); };
const eqRng = (b, arr) => { const m = eqML(b), v = arr.filter(x => x != null); if (!m || !v.length) return ''; return ' ' + t('eqTag', { ml: m, s: rng(v, x => '฿' + (x * m / SZ).toFixed(2)), p: rng(v, x => '฿' + (x * 100 / SZ).toFixed(2)) }); };

// ---------- data prep ----------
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

const st = { tab: 'overview', retailer: '__all', channel: '__all', pack: 'single', comp: '__default', lanes: 'all', variant: '__all', mech: '__all', tourist: false, from: 0, to: MAX_D, page: 0, search: '' };
const setPreset = m => { st.to = MAX_D; if (!m) st.from = MIN_D; else { const d = new Date(MAX_D); d.setUTCMonth(d.getUTCMonth() - m); d.setUTCDate(d.getUTCDate() + 1); st.from = Math.max(MIN_D, d.getTime()); } };
setPreset(12);

// ---------- selection helpers ----------
const lanesSel = () => LANES.filter(l => { const [r, c] = l.split('|'); return (st.retailer === '__all' || r === st.retailer) && (st.channel === '__all' || c === st.channel); });
const lanesWithPack = () => lanesSel().filter(l => {
  if (!D.series.some(s => s.r + '|' + s.c === l && s.p === st.pack)) return false;
  if (D.meta && D.meta.hide_empty_lanes) { const [r, c] = l.split('|'); return !!getS(r, c, 'Malee', st.pack); }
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
const wFilter = (w, opts = {}) =>
  (st.retailer === '__all' || w.retailer === st.retailer) && (st.channel === '__all' || w.channel === st.channel) &&
  (opts.anyPack || w.pack_type === st.pack) && (st.variant === '__all' || w.variant === st.variant) &&
  (st.mech === '__all' || w.mechanic_key === st.mech) && (st.tourist || !w.tourist) && w.s <= st.to && w.e >= st.from;

function sStats(ser) {
  const o = { known: 0, promo: 0, cutDays: 0, cut: 0, dsum: 0, last: null };
  if (!ser) return null;
  const b = BOTTLES[ser.p] || 1;
  const i0 = Math.max(0, Math.round((st.from - ser.sd) / DAY)), i1 = Math.min(ser.u.length - 1, Math.round((st.to - ser.sd) / DAY));
  for (let i = i0; i <= i1; i++) {
    const u = st.tourist ? ser.ut[i] : ser.u[i]; if (u == null) continue;
    o.known++; const f = ser.f[i];
    if (st.tourist ? f & 8 : f & 1) o.promo++;
    if (st.tourist ? f & 16 : f & 2) o.cutDays++; // v5: 'on promo' = price cut (unit price below RSP)
    if ((st.tourist ? f & 16 : f & 2) && ser.rsp[i]) { o.cut++; o.dsum += 1 - u / (ser.rsp[i] / b); }
  }
  for (let i = ser.u.length - 1; i >= 0; i--) if (ser.u[i] != null) { o.last = ser.sd + i * DAY; break; }
  o.pd = o.known ? o.cutDays / o.known : null; o.depth = o.cut ? o.dsum / o.cut : null;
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
const mode = arr => { const c = {}; arr.forEach(x => c[x] = (c[x] || 0) + 1); let best = null, n = 0; for (const [k, v] of Object.entries(c)) if (v > n) { best = k; n = v; } return best; };
const ZONE = { in: ['rgba(30,142,62,.24)', 'rgba(30,142,62,.24)'], above: ['rgba(217,48,37,.16)', 'rgba(217,48,37,.40)'], below: ['rgba(26,115,232,.16)', 'rgba(26,115,232,.40)'] };
const HATCH = 'repeating-linear-gradient(45deg,rgba(128,128,128,.20) 0 4px,transparent 4px 8px)';
const zoneBg = z => z.cls === 'none' ? HATCH : ZONE[z.cls][z.shade === 2 ? 1 : 0];
const zoneFill = z => z.cls === 'none' ? 'rgba(128,128,128,.12)' : ZONE[z.cls][z.shade === 2 ? 1 : 0];
const bandCache = {};
// v8.2: one rounding rule for the page and the bands CSV (jround() in etl.py): snap float noise at 1e-6, then round half up
const rnd = (x, n) => { const i = Math.floor(x * 1e6 + 0.5), q = 10 ** (6 - n); return Math.floor((i + q / 2) / q) / 10 ** n; };
function bandFor(r, c, p, b) {
  if (!b) return null;
  const key = [r, c, p, b, st.from, st.to].join('|'); if (key in bandCache) return bandCache[key];
  const m = getS(r, c, 'Malee', p), cs = getS(r, c, b, p), bot = BOTTLES[p] || 1;
  if (!m || !cs) return (bandCache[key] = null);
  const calc = (lo, hi) => { const v = [], cr = [], mr = [];
    for (let d = Math.max(lo, m.sd, cs.sd); d <= Math.min(hi, m.ed, cs.ed); d += DAY) { const a = m.rsp[Math.round((d - m.sd) / DAY)], q = cs.rsp[Math.round((d - cs.sd) / DAY)]; if (a && q) { v.push(a / q * 100); cr.push(q / bot); mr.push(a / bot); } }
    return v; };
  const med = a => { const x = a.slice().sort((p1, p2) => p1 - p2), n = x.length; return n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2; };
  let lo = st.from, hi = st.to, basis = 'range', v = calc(lo, hi);
  if (v.length < 30) { lo = MIN_D; hi = MAX_D; basis = 'all'; v = calc(lo, hi); }
  if (!v.length) return (bandCache[key] = null);
  // median competitor RSP over the same days
  const cr = []; for (let d = Math.max(lo, m.sd, cs.sd); d <= Math.min(hi, m.ed, cs.ed); d += DAY) { const a = m.rsp[Math.round((d - m.sd) / DAY)], q = cs.rsp[Math.round((d - cs.sd) / DAY)]; if (a && q) cr.push(q / bot); }
  const base = rnd(med(v), 1), h = D.meta.band_half, crm = med(cr);   // v8.2: rnd() = same rounding as the ETL / bands CSV
  return (bandCache[key] = { base, lo: rnd(base - h, 1), hi: rnd(base + h, 1), n: v.length, basis, comp_rsp: crm, brand: b, baht_lo: crm * (base - h) / 100, baht_hi: crm * (base + h) / 100 });
}
const PACK_IMG = SZ === 1000 ? { Malee: ['malee-namhom', 'malee-young'], Chaba: ['chaba'], 'Coco Love': ['coco-love'], 'Coco Max': ['coco-max'], Tipco: ['tipco'], UFC: ['ufc'], Unif: ['unif-cocodee'], 'Coco Dee': ['unif-cocodee'], if: ['if'] } : SZ === 350 ? { Malee: ['malee-namhom-350', 'malee-young-350'], 'Coco Max': ['coco-max-350'], if: ['if-350'], 'Coco Love': ['coco-love-350'], 'Thai Coco': ['thai-coco-350'], 'Magic Farm Fresh 250 ml': ['magic-farm-fresh-250'] } : { Malee: ['malee-young-330'], 'Coco Love': ['coco-love-330'], if: ['if-330'], 'Chaba 310 ml': ['chaba-310'], 'UFC 500 ml': ['ufc-500'] };
const shot = (b, cls = 'thumb') => (PACK_IMG[b] || ['placeholder']).map(f => `<img class="${cls}${f === 'placeholder' ? ' ph' : ''}" src="assets/packshots/${f}.${f === 'placeholder' ? 'svg' : 'webp'}${vq}" alt="${esc(b)}" loading="lazy">`).join('');
function classifyDays(m, cs, band) {
  const out = [];
  const g = (s, d) => { if (!s) return [null, false]; const i = Math.round((d - s.sd) / DAY); if (i < 0 || i >= s.u.length) return [null, false]; const f = s.f[i]; return [st.tourist ? s.ut[i] : s.u[i], !!(st.tourist ? f & 16 : f & 2)]; };
  for (let d = st.from; d <= st.to; d += DAY) {
    const [um, mc] = g(m, d), [uc, cc] = g(cs, d);
    const z = { d, um, uc, mc, cc, cls: 'none', shade: 0, reason: '', i: null };
    if (um != null && uc != null && band) {
      const i = um / uc * 100; z.i = i;
      if (i > band.hi) { z.cls = 'above'; z.shade = i - band.hi <= 5 ? 1 : 2; z.reason = cc && !mc ? 'comp_promo' : cc && mc ? 'both_shallower' : !mc ? 'neither' : 'malee_promo_shallow'; }
      else if (i < band.lo) { z.cls = 'below'; z.shade = band.lo - i <= 5 ? 1 : 2; z.reason = mc && !cc ? 'malee_promo' : mc && cc ? 'both_deeper' : !cc ? 'neither_below' : 'comp_promo_still_below'; }
      else z.cls = 'in';
    }
    out.push(z);
  }
  return out;
}
function zoneStats(zs) {
  const o = { n: 0, in: 0, above: 0, below: 0, none: 0, reasons: {} };
  zs.forEach(z => { if (z.cls === 'none') { o.none++; return; } o.n++; o[z.cls]++; if (z.reason) o.reasons[z.reason] = (o.reasons[z.reason] || 0) + 1; });
  return o;
}
function zoneRuns(zs) {
  const runs = [];
  zs.forEach(z => { const k = z.cls + z.shade + z.reason; const last = runs[runs.length - 1]; if (last && last.k === k && z.d - last.e === DAY) { last.e = z.d; last.days.push(z); } else runs.push({ k, cls: z.cls, shade: z.shade, s: z.d, e: z.d, days: [z] }); });
  return runs;
}
const rng = (arr, f) => { const v = arr.filter(x => x != null); if (!v.length) return t('na'); const a = Math.min(...v), b = Math.max(...v); return a === b ? f(a) : f(a) + '–' + f(b); };
const zLabel = z => z.cls === 'none' ? t('zNone') : t(z.cls === 'in' ? 'zIn' : z.cls === 'above' ? 'zAbove' : 'zBelow') + (z.cls !== 'in' ? ' · ' + t(z.shade === 2 ? 'zWell' : 'zJust') : '');
function runTip(run, band, main, l) {
  const ds = run.days, reasons = {};
  ds.forEach(z => { if (z.reason) reasons[z.reason] = (reasons[z.reason] || 0) + 1; });
  const lt = l ? (() => { const [r, c] = l.split('|'); return `<span class="tip-lane">${esc(r)} · ${esc(chn(c))} · ${esc(t('vs'))} ${esc(main)}</span><br>`; })() : '';
  let h = lt + `<b>${esc(zLabel(run))}</b><br>${fmtD(run.s)} – ${fmtD(run.e)} (${esc(nt(ds.length, 'days'))})`;
  if (run.cls === 'none') return h + '<br>' + esc(band ? t('zNoneTip') : t('noBand'));
  h += `<br>${esc(bn('Malee'))}: ${rng(ds.map(z => z.um), v => '฿' + v.toFixed(2))}${ds.some(z => z.mc) ? ' (' + esc(t('onPromoShort')) + ')' : ''}`;
  h += `<br>${esc(main)}: ${rng(ds.map(z => z.uc), v => '฿' + v.toFixed(2))}${esc(eqRng(main, ds.map(z => z.uc)))}${ds.some(z => z.cc) ? ' (' + esc(t('onPromoShort')) + ')' : ''}`;
  h += `<br>${esc(t('index'))}: ${rng(ds.map(z => z.i), v => v.toFixed(1))} · ${esc(t('tipBand'))} ${band.lo}–${band.hi}`;
  const ucs = [...new Set(ds.map(z => z.uc))].sort((a, b) => a - b);
  h += `<br>${esc(t('tipBahtBand'))}: ` + [ucs[0], ucs[ucs.length - 1]].filter((v, i, a) => a.indexOf(v) === i).map(u => `฿${rnd(u * band.lo / 100, 2).toFixed(2)}–${rnd(u * band.hi / 100, 2).toFixed(2)}` + (ucs.length > 1 ? ` (${esc(main)} ฿${u.toFixed(2)}${eqML(main) ? ', ' + esc(t('eqShort', { ml: eqML(main) })) : ''})` : '')).join(' · ');
  const rs = Object.entries(reasons).sort((a, b) => b[1] - a[1]);
  if (rs.length) h += `<br>${esc(t('tipReason'))}: ` + rs.map(([k, n]) => esc(t('r_' + k)) + (rs.length > 1 ? ` (${n})` : '')).join('; ');
  return h;
}
const bandChip = (band) => band ? `<span class="bandchip" data-tip="${esc(t('bandTip', { b: band.base, n: band.n, w: band.basis === 'range' ? t('wRange', { a: fmtD(st.from), b: fmtD(st.to) }) : t('wAllFb'), h: D.meta.band_half, cr: rnd(band.comp_rsp, 2).toFixed(2), cre: eqTag(band.brand, v => v.toFixed(2), band.comp_rsp), lo: rnd(band.baht_lo, 2).toFixed(2), hi: rnd(band.baht_hi, 2).toFixed(2) }))}">${band.lo}–${band.hi} · ฿${rnd(band.baht_lo, 0)}–${rnd(band.baht_hi, 0)}</span>` : `<span class="flag ns">${esc(t('noBand'))}</span>`;
function zSummary(zst) {
  if (!zst || !zst.n) return `<span class="zchip none">${esc(t('zNone'))}</span>`;
  const sh = shares(zst);
  const above = AB.filter(k => zst.reasons[k]).map(k => `${esc(t('r_' + k))} ${sh.r[k]}%`).join(' · ');
  const below = BE.filter(k => zst.reasons[k]).map(k => `${esc(t('r_' + k))} ${sh.r[k]}%`).join(' · ');
  return `<span class="zchip in">${esc(t('zIn'))} ${sh.in}%</span><span class="zchip above" data-tip="${esc(above || t('na'))}">${esc(t('zAbove'))} ${sh.above}%${above ? ` <small>(${above})</small>` : ''}</span><span class="zchip below" data-tip="${esc(below || t('na'))}">${esc(t('zBelow'))} ${sh.below}%${below ? ` <small>(${below})</small>` : ''}</span>` + (zst.none ? `<span class="zchip none">${esc(t('zNone'))} ${esc(nt(zst.none, 'days'))}</span>` : '');
}
function laneInfo(l) {
  const [r, c] = l.split('|');
  const m = getS(r, c, 'Malee', st.pack), cp = compFor(l), cs = cp.ok ? getS(r, c, cp.brand, st.pack) : null;
  const ms = sStats(m), cst = sStats(cs);
  const ix = idxSeries(m, cs).filter(x => x.i != null);
  const ws = W.filter(w => w.retailer === r && w.channel === c && wFilter(w));
  const mw = ws.filter(w => w.brand === 'Malee'), cw = cs ? ws.filter(w => w.brand === cp.brand) : [];
  const band = cp.ok ? bandFor(r, c, st.pack, cp.brand) : null; const zs = (m && cs) ? classifyDays(m, cs, band) : []; const zst = zoneStats(zs);
  return { band, zs, zst, l, r, c, m, cp, cs, ms, cst, ix, avgIdx: ix.length ? ix.reduce((a, x) => a + x.i, 0) / ix.length : null, mw, cw, mMech: mode(mw.map(w => w.mechanic_key)), cMech: mode(cw.map(w => w.mechanic_key)) };
}
function status(li) {
  if (!li.m || !li.cs) return null;
  const md = li.ms && li.ms.depth, cd = li.cst && li.cst.depth;
  if (cd != null && (md == null || cd - md >= 0.02) && li.cst.cut >= 7) return ['red', 'stDeeper'];
  if (li.cst && li.ms && li.cst.pd != null && li.ms.pd != null && li.cst.pd - li.ms.pd >= 0.15) return ['amber', 'stMore'];
  if (li.avgIdx == null || li.ix.length < 14) return ['grey', 'stNoData'];
  if (li.avgIdx >= 105) return ['red', 'stDearer'];
  if (li.avgIdx <= 95) return ['green', 'stCheaper'];
  return ['green', 'stOk'];
}
const LOGOS = { 'Tops': 'tops', 'Tops Daily': 'tops', 'Big C': 'bigc', 'Big C Mini': 'bigc-mini', 'CJ Express': 'cj', "Lotus's": 'lotuss', "Lotus's Go Fresh": 'lotuss', '7-Eleven (CPALL)': '7-eleven', 'Makro': 'makro', 'Villa': 'villa', 'The Mall': 'themall', 'Foodland': 'foodland', 'Max Valu': 'maxvalu', 'CFW': 'cfw', 'Jiffy': 'jiffy', 'PT': 'pt' };
const rAbbr = r => r.replace(/[^A-Za-z0-9]/g, '').slice(0, 3).toUpperCase();
const rLogo = r => LOGOS[r] ? `<img class="rlogo" src="assets/logos/${LOGOS[r]}.png${vq}" alt="" aria-hidden="true" loading="lazy" data-b="${rAbbr(r)}" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'rbadge',textContent:this.dataset.b}))">` : `<span class="rbadge">${rAbbr(r)}</span>`;
const retName = r => `<span class="rname">${rLogo(r)}${esc(r)}</span>`;
const laneLabel = l => { const [r, c] = l.split('|'); return `${retName(r)} <span class="hint">· ${esc(chn(c))}</span>`; };
const brandTag = (b, col) => `<span class="brand-dot" style="background:${col}"></span>${esc(bn(b))}`;
const nsFlag = why => `<span class="flag ns" data-tip="${esc(t('notSoldTip'))}">${esc(t(why || 'notSold'))}</span>`;

// ---------- filters ----------
function opt(sel, items, val) { sel.innerHTML = items.map(([v, l]) => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(l)}</option>`).join(''); }
let note = '';
function buildFilters() {
  { const fz = $('fSize'); if (fz) opt(fz, [['1000', sizeLbl(1000)], ['350', sizeLbl(350)], ['330', sizeLbl(330)]], String(SZ)); }
  const rets = [...new Set(LANES.map(l => l.split('|')[0]))];
  opt($('fRetailer'), [['__all', t('allRetailers')], ...rets.map(r => [r, r])], st.retailer);
  { const pv = $('fRetLogo'); if (pv) pv.innerHTML = st.retailer === '__all' ? '' : rLogo(st.retailer); }
  const chans = [...new Set(LANES.filter(l => st.retailer === '__all' || l.startsWith(st.retailer + '|')).map(l => l.split('|')[1]))].sort();
  if (st.channel !== '__all' && !chans.includes(st.channel)) { note = t('noteChanReset', { c: st.channel }); st.channel = '__all'; }
  opt($('fChannel'), [['__all', t('allChannels')], ...chans.map(c => [c, chn(c)])], st.channel);
  const packs = ['single', 'x2', 'x3', 'x6', 'x12', 'x24', 'x36'].filter(p => lanesSel().some(l => brandsAt(l, p).length));
  if (!packs.includes(st.pack)) { note = t('notePackReset', { p: t('pack_' + st.pack) }); st.pack = packs.find(p => lanesSel().some(l => brandsAt(l, p).includes('Malee'))) || packs[0] || 'single'; }
  opt($('fPack'), packs.map(p => [p, t('pack_' + p)]), st.pack);
  const comps = [...new Set(lanesSel().flatMap(l => brandsAt(l, st.pack)).filter(b => b !== 'Malee'))].sort();
  if (st.comp !== '__default' && !comps.includes(st.comp)) { note = t('noteCompReset', { c: st.comp }); st.comp = '__default'; }
  opt($('fComp'), [['__default', t('defComp')], ...comps.map(c => [c, c])], st.comp);
  opt($('fLanes'), [['all', t('lanesAll')], ['main', t('lanesMain')]], st.lanes);
  opt($('fVariant'), [['__all', t('varAll')], ['Green', t('varGreen')], ['Namhom', t('varNamhom')]], st.variant);
  const mechs = [...new Set(W.filter(w => wFilter(Object.assign({}, w, { mechanic_key: st.mech === '__all' ? w.mechanic_key : st.mech }))).map(w => w.mechanic_key))];
  if (st.mech !== '__all' && !mechs.includes(st.mech)) mechs.push(st.mech);
  opt($('fMech'), [['__all', t('allMech')], ...mechs.sort().map(m => [m, ml(m)])], st.mech);
  $('fTourist').checked = st.tourist;
  $('fFrom').value = iso(st.from); $('fTo').value = iso(st.to); $('fFrom').min = $('fTo').min = iso(MIN_D); $('fFrom').max = $('fTo').max = iso(MAX_D);
  { const fs = $('filtScope'); if (fs) fs.textContent = t('filtNote'); }
  const fn = $('filterNote'); fn.textContent = note; fn.classList.toggle('hidden', !note); note = '';
}
function wire() {
  const on = (id, k, f) => $(id).addEventListener('change', e => { st[k] = f ? f(e.target) : e.target.value; st.page = 0; refresh(); });
  on('fRetailer', 'retailer'); on('fChannel', 'channel'); on('fPack', 'pack'); on('fComp', 'comp'); on('fLanes', 'lanes'); on('fVariant', 'variant'); on('fMech', 'mech');
  on('fTourist', 'tourist', el => el.checked);
  { const fz = $('fSize'); if (fz) fz.addEventListener('change', e => { try { localStorage.setItem('cocoSize', e.target.value); } catch (er) { } const u = new URL(location.href); u.searchParams.set('size', e.target.value); location.href = u.toString(); }); }
  const dateCh = () => { const a = parse($('fFrom').value || iso(MIN_D)), b = parse($('fTo').value || iso(MAX_D)); st.from = Math.max(MIN_D, Math.min(a, b)); st.to = Math.min(MAX_D, Math.max(a, b)); document.querySelectorAll('#fPreset button').forEach(x => x.classList.remove('on')); refresh(); };
  $('fFrom').addEventListener('change', dateCh); $('fTo').addEventListener('change', dateCh);
  document.querySelectorAll('#fPreset button').forEach(b => b.addEventListener('click', () => { setPreset(+b.dataset.m); document.querySelectorAll('#fPreset button').forEach(x => x.classList.toggle('on', x === b)); refresh(); }));
  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => { st.tab = b.dataset.tab; document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b)); document.querySelectorAll('.panel').forEach(p => p.classList.toggle('hidden', p.id !== 'tab-' + st.tab)); render(); window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }));
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('cocoLang', lang); } catch (e) { } refresh(); }));
  $('colToggle').addEventListener('click', () => { st.allCols = !st.allCols; renderOverviewTable(); });
  $('search').addEventListener('input', e => { st.search = e.target.value.toLowerCase(); st.page = 0; renderData(); });
  const tip = $('tip');
  const hideTip = () => tip.classList.add('hidden');
  window.addEventListener('scroll', hideTip, { passive: true, capture: true });
  document.documentElement.addEventListener('mouseleave', hideTip); window.addEventListener('blur', hideTip);
  document.addEventListener('touchstart', e => { if (!(e.target.closest && e.target.closest('[data-tip]'))) hideTip(); }, { passive: true });
  document.addEventListener('mousemove', e => {
    const el = e.target.closest && e.target.closest('[data-tip]');
    if (!el) { tip.classList.add('hidden'); return; }
    tip.innerHTML = el.getAttribute('data-tip'); tip.classList.remove('hidden');
    const x = Math.min(window.innerWidth - tip.offsetWidth - 12, e.clientX + 14), y = Math.min(window.innerHeight - tip.offsetHeight - 12, e.clientY + 14);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  });
}
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  $('search').placeholder = t('search');
  $('srcNote').textContent = t('srcNote', { d: fmtD(parse(D.meta.extract_date)), n: D.meta.n_actual_rows });
  const titleK = SZ === 350 ? 'title350' : SZ === 330 ? 'title330' : 'title';
  document.title = t(titleK);
  if (MULTI) { const h = document.querySelector('h1[data-i18n="title"]'); if (h) h.textContent = t(titleK); document.querySelectorAll('a[download]').forEach(a => { if (/coco_\d+_/.test(a.getAttribute('href') || '')) a.href = a.getAttribute('href').replace(/coco_\d+_/, 'coco_' + SZ + '_'); }); }
}
function refresh() { applyLang(); buildFilters(); render(); }
function renderChrome() {
  const sel = id => { const e = $(id); return e && e.selectedIndex >= 0 ? e.options[e.selectedIndex].text : ''; };
  $('filterSum').textContent = [sizeLbl(SZ), sel('fRetailer'), sel('fChannel'), sel('fPack'), sel('fComp'), fmtD(st.from) + ' – ' + fmtD(st.to)].filter(Boolean).join(' · ');
  const sizeNote = SZ === 350 ? t('sizeNote350') : SZ === 330 ? t('sizeNote330') : '';
  document.querySelectorAll('.limits').forEach(e => e.innerHTML = `<strong>${esc(t('limitsTag'))}</strong><span>${esc(t('limits'))}${sizeNote ? ' ' + esc(sizeNote) : ''}</span>`);
}
function strategic(fn) { const sv = [st.mech, st.tourist]; st.mech = '__all'; st.tourist = false; try { return fn(); } finally { [st.mech, st.tourist] = sv; } }
function render() { const tp = $('tip'); if (tp) tp.classList.add('hidden'); renderChrome(); ({ overview: () => strategic(renderOverview), calendar: renderCalendar, price: renderPrice, mix: renderMix, anom: renderAnom, data: renderData, match: renderMatch })[st.tab](); }

// ---------- overview ----------
// ---------- v4: shares, diagnosis, verdict ----------
const AB = ['comp_promo', 'both_shallower', 'neither', 'malee_promo_shallow'], BE = ['malee_promo', 'both_deeper', 'neither_below', 'comp_promo_still_below'];
function lr(v) { // largest-remainder rounding to whole percents that sum to 100
  const tot = v.reduce((a, b) => a + b, 0); if (!tot) return v.map(() => 0);
  const raw = v.map(c => c * 100 / tot), fl = raw.map(Math.floor); const rem = 100 - fl.reduce((a, b) => a + b, 0);
  raw.map((r, i) => [r - fl[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, rem).forEach(([, i]) => fl[i]++);
  return fl;
}
function shares(zst) {
  const p = lr([zst.in, ...AB.map(k => zst.reasons[k] || 0), ...BE.map(k => zst.reasons[k] || 0)]);
  const o = { in: p[0], r: {} }; AB.forEach((k, i) => o.r[k] = p[1 + i]); BE.forEach((k, i) => o.r[k] = p[5 + i]);
  o.above = AB.reduce((a, k) => a + o.r[k], 0); o.below = BE.reduce((a, k) => a + o.r[k], 0); return o;
}
const medOf = a => { const x = a.filter(v => v != null).sort((p, q) => p - q), n = x.length; return !n ? null : n % 2 ? x[(n - 1) / 2] : (x[n / 2 - 1] + x[n / 2]) / 2; };
const bR = v => v == null ? t('na') : String(Math.round(v)), bF = v => v == null ? t('na') : String(Math.floor(v));
function rspEnds(ser) {
  if (!ser) return null; const b = BOTTLES[ser.p] || 1; let a = null, z = null;
  const i0 = Math.max(0, Math.round((st.from - ser.sd) / DAY)), i1 = Math.min(ser.u.length - 1, Math.round((st.to - ser.sd) / DAY));
  for (let i = i0; i <= i1; i++) if (ser.rsp[i]) { if (a == null) a = ser.rsp[i] / b; z = ser.rsp[i] / b; }
  return a == null ? null : { a, z };
}
function compMechOn(r, c, brand, days) {
  const cw = W.filter(w => w.retailer === r && w.channel === c && w.brand === brand && w.pack_type === st.pack && (st.tourist || !w.tourist) && w.unit_price !== '' && w.unit_price != null && w.price_used !== false);
  const cnt = {}, us = {};
  const km = {};
  days.forEach(z => { const act = cw.filter(w => w.s <= z.d && w.e >= z.d); if (!act.length) return; const w = act.reduce((a, b) => b.unit_price < a.unit_price ? b : a); const k = w.mechanic_raw || ml(w.mechanic_key); km[k] = w.mechanic_key; cnt[k] = (cnt[k] || 0) + 1; (us[k] = us[k] || []).push(z.uc); });
  const k = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; return k ? { m: mr(k, km[k]), u: medOf(us[k]), n: cnt[k] } : null;
}
// x needs: r, c, cp.brand, m, cs, band, zs, zst, ms, cst
function diag(x) {
  if (!x || !x.zst || !x.zst.n || !x.band) return null;
  const sh = shares(x.zst), c = esc(x.cp.brand), hi = x.band.hi;
  const tier = sh.above >= 50 ? 'act' : sh.above >= 35 ? 'watch' : 'ok';
  const ab = AB.map(k => [k, x.zst.reasons[k] || 0]).filter(a => a[1] > 0).sort((a, b) => b[1] - a[1]);
  const main = ab.length ? ab[0][0] : null;
  const use = ab.filter((a, i) => i === 0 || (i < 2 && a[1] >= 0.25 * x.zst.above)).map(a => a[0]);
  const why = [], acts = [];
  use.forEach(k => {
    const p = sh.r[k], days = x.zs.filter(z => z.cls === 'above' && z.reason === k);
    const uMed = medOf(days.map(z => z.uc)), tgt = uMed == null ? null : uMed * hi / 100;
    if (k === 'comp_promo') {
      let s = t('whyCompPromo', { c, p, cp: pct(x.cst && x.cst.pd), mp: pct(x.ms && x.ms.pd) });
      const mm = compMechOn(x.r, x.c, x.cp.brand, days); if (mm) s += t('whyMech', { m: esc(mm.m), u: bR(mm.u), ue: eqTag(x.cp.brand, bR, mm.u) });
      why.push(s); acts.push(t('actCompPromo', { c, x: bF(tgt), u: bR(uMed), ue: eqTag(x.cp.brand, bR, uMed) }));
    } else if (k === 'both_shallower') {
      let s = t('whyShallow', { c, p, md: pct(x.ms && x.ms.depth), cd: pct(x.cst && x.cst.depth) });
      const mm = compMechOn(x.r, x.c, x.cp.brand, days); if (mm) s += t('whyMech', { m: esc(mm.m), u: bR(mm.u), ue: eqTag(x.cp.brand, bR, mm.u) });
      why.push(s); acts.push(t('actShallow', { c, x: bF(tgt), u: bR(uMed), ue: eqTag(x.cp.brand, bR, uMed) }));
    } else if (k === 'neither') {
      const me = rspEnds(x.m), ce = rspEnds(x.cs);
      if (me && ce) { const up = me.z - me.a >= 0.5, cch = Math.abs(ce.z - ce.a) >= 0.5;
        why.push(t(up && !cch ? 'whyListUp' : (up || cch) ? 'whyListChg' : 'whyList', { c, p, a: bR(me.a), b: bR(me.z), ca: bR(ce.a), cb: bR(ce.z), ce: (up && !cch) || !(up || cch) ? eqTag(x.cp.brand, bR, ce.z) : eqTag(x.cp.brand, bR, ce.a, ce.z) }));
        acts.push(t('actList', { c, b: bR(me.z), cb: bR(ce.z), ce: eqTag(x.cp.brand, bR, ce.z), x: bF(ce.z * hi / 100) })); }
    } else { why.push(t('whyMShallow', { p })); acts.push(t('actMShallow', { x: bF(tgt) })); }
  });
  return { x, sh, tier, main, why, acts };
}
const isFallback = cp => cp && cp.def && cp.def.basis === 'fallback' && cp.brand === cp.def.default;
const fbTag = cp => { if (!isFallback(cp)) return ''; const rk = cp.def.ranking[0]; return ` <span class="flag fb" data-tip="${esc(t('fallbackTip', { d: rk.listed_days }))}">${esc(t('fallbackTag'))}</span>`; };
const cap = s => s && !/^if /.test(s) ? s.charAt(0).toUpperCase() + s.slice(1) : s; // v8.0: the brand 'if' stays lower-case
function laneHead(d) {
  if (!d) return '';
  return d.sh.above > 0 && d.main ? t('laneHead', { p: d.sh.above, c: esc(d.x.cp.brand), r: esc(t('r_' + d.main)) }) : t('laneHeadOk', { p: d.sh.in, c: esc(d.x.cp.brand) });
}
// ---------- v7: average-competitor scorecard ----------
const acCache = {};
const meanOf = a => a.length ? a.reduce((p, q) => p + q, 0) / a.length : null;
function avgComp(l) {
  const key = [l, st.pack, st.from, st.to, st.tourist, st.variant, st.mech].join('|'); if (key in acCache) return acCache[key];
  const [r, c] = l.split('|'); const m = getS(r, c, 'Malee', st.pack);
  const comps = [...new Set(brandsAt(l, st.pack))].filter(b => b !== 'Malee').map(b => ({ b, s: getS(r, c, b, st.pack) })).filter(x => x.s).map(x => Object.assign(x, { st: sStats(x.s) })).filter(x => x.st && x.st.known > 0);
  if (!m || !comps.length) return (acCache[key] = null);
  const ms = sStats(m); if (!ms || !ms.known) return (acCache[key] = null);
  const cCut = meanOf(comps.map(x => x.st.pd).filter(v => v != null));
  const deps = comps.map(x => x.st.depth).filter(v => v != null && v > 0); const cDep = deps.length ? meanOf(deps) : 0, mDep = ms.depth || 0;
  const wsOf = b => W.filter(w => w.retailer === r && w.channel === c && w.brand === b && wFilter(w));
  const mws = wsOf('Malee'), cws = comps.map(x => wsOf(x.b));
  const mWin = mws.length, cWin = meanOf(cws.map(a => a.length));
  const get = (s, d) => { const i = Math.round((d - s.sd) / DAY); if (i < 0 || i >= s.u.length) return [null, null]; return [st.tourist ? s.ut[i] : s.u[i], s.rsp[i]]; };
  const idx = [], ridx = [];
  for (let d = st.from; d <= st.to; d += DAY) {
    const [mu, mr] = get(m, d); const cu = [], cr = [];
    comps.forEach(x => { const [u, rr] = get(x.s, d); if (u != null) cu.push(u); if (rr) cr.push(rr); });
    if (mu != null && cu.length) idx.push(mu / meanOf(cu) * 100);
    if (mr && cr.length) ridx.push(mr / meanOf(cr) * 100);
  }
  const base = medOf(ridx), pr = idx.length && base != null ? idx.filter(i => i > base + 5).length / idx.length * 100 : null;
  return (acCache[key] = { n: comps.length, few: comps.length <= 2, brands: comps.map(x => x.b),
    mCut: ms.pd, cCut, gCut: ms.pd != null && cCut != null ? (ms.pd - cCut) * 100 : null, mDep, cDep, gDep: (mDep - cDep) * 100,
    mWin, cWin, rWin: cWin ? mWin / cWin : null, rsp: base, avg: meanOf(idx), pricier: pr,
    mMech: mode(mws.map(w => w.mechanic_key)), cMech: mode(cws.flat().map(w => w.mechanic_key)) });
}
const RAG = { gCut: v => v >= 5 ? 'g' : v >= -8 ? 'a' : 'r', gDep: v => v >= 0 ? 'g' : v >= -5 ? 'a' : 'r', rWin: v => v >= 1.25 ? 'g' : v >= 0.75 ? 'a' : 'r',
  rsp: v => v < 102.5 ? 'g' : v < 104 ? 'a' : 'r', avg: v => v < 104 ? 'g' : v < 106 ? 'a' : 'r', pricier: v => v < 15 ? 'g' : v < 35 ? 'a' : 'r' };
const SC_COLS = ['gCut', 'gDep', 'rWin', 'rsp', 'avg', 'pricier'];
const fewTag = a => a && a.few ? ` <span class="flag few" data-tip="${esc(t('fewTip', { n: a.n }))}">${esc(t('fewComp'))}</span>` : '';
function scCell(a, k) {
  const v = a[k]; if (v == null) return `<td><div class="rag na">${t('na')}</div></td>`;
  const sg = x => (x >= 0 ? '+' : '−') + Math.abs(x).toFixed(0);
  // v7.5: gaps shown = difference of the rounded values shown underneath
  const r1 = x => Math.round(x * 1000) / 10, r0 = x => Math.round(x * 100);
  const shownGap = k === 'gCut' && a.mCut != null && a.cCut != null ? r0(a.mCut) - r0(a.cCut) : k === 'gDep' && a.mDep != null && a.cDep != null ? r1(a.mDep) - r1(a.cDep) : v;
  const main = { gCut: sg(shownGap) + ' ' + t('pts'), gDep: sg(shownGap) + ' ' + t('pts'), rWin: '×' + v.toFixed(2), rsp: v.toFixed(1), avg: v.toFixed(1), pricier: Math.round(v) + '%' }[k];
  const sub = { gCut: pct(a.mCut) + ' ' + t('vs') + ' ' + pct(a.cCut / 1), gDep: pct(a.mDep, 1) + ' ' + t('vs') + ' ' + pct(a.cDep, 1), rWin: a.mWin + ' ' + t('vs') + ' ' + a.cWin.toFixed(1), rsp: t('scIdxSub'), avg: t('scIdxSub'), pricier: t('scPrSub') }[k];
  return `<td><div class="rag ${RAG[k](v)}"><b>${main}</b><small>${esc(sub)}</small></div></td>`;
}
function renderScorecard(infos) {
  const rows = infos.filter(x => x.m).map(x => ({ x, a: avgComp(x.l) })).filter(o => o.a);
  const reds = a => SC_COLS.filter(k => a[k] != null && RAG[k](a[k]) === 'r').length;
  rows.sort((p, q) => reds(q.a) - reds(p.a) || (q.a.pricier || 0) - (p.a.pricier || 0));
  const cnt = {}; SC_COLS.forEach(k => { cnt[k] = { g: 0, a: 0, r: 0 }; rows.forEach(o => { if (o.a[k] != null) cnt[k][RAG[k](o.a[k])]++; }); });
  const head = `<tr><th>${esc(t('thLane'))}</th><th>${esc(t('scComps'))}</th>${SC_COLS.map(k => `<th data-tip="${esc(t('scTip_' + k))}">${esc(t('sc_' + k))}<span class="base">${esc(t('vsAvgShort'))}</span><span class="dir">${esc(t('scDir_' + k))}</span></th>`).join('')}<th>${esc(t('scMech'))}</th></tr>`;
  const body = rows.map(({ x, a }) => `<tr><td>${laneLabel(x.l)}</td><td class="nowrap">${a.n}${fewTag(a)}</td>${SC_COLS.map(k => scCell(a, k)).join('')}
    <td class="nowrap">${a.mMech ? esc(ml(a.mMech)) : t('na')} <span class="hint">/</span> ${a.cMech ? esc(ml(a.cMech)) : t('na')}</td></tr>`).join('');
  const foot = `<tr class="sc-foot"><td colspan="2">${esc(t('scCount'))}</td>${SC_COLS.map(k => `<td><span class="cnt g">${cnt[k].g}</span><span class="cnt a">${cnt[k].a}</span><span class="cnt r">${cnt[k].r}</span></td>`).join('')}<td></td></tr>`;
  $('kpis').innerHTML = `<div class="sc-legend"><span><i class="g"></i>${esc(t('scGood'))}</span><span><i class="a"></i>${esc(t('scMid'))}</span><span><i class="r"></i>${esc(t('scBad'))}</span><span class="hint">${esc(t('scBasis'))}</span></div><p class="recon-note">${esc(t('reconSc'))}</p>
    <div class="tablewrap"><table class="tbl small sc-tbl">${head}${body || `<tr><td colspan="9" class="empty">${esc(t('noPrice'))}</td></tr>`}${rows.length > 1 ? foot : ''}</table></div>`;
  $('kpiSub').textContent = t('kpiSub2', { from: fmtD(st.from), to: fmtD(st.to), pack: t('pack_' + st.pack), n: rows.length });
}
// ---------- v7: strategic verdict ----------
function stratTag(d) { return d.sh.above >= 50 ? 'pricey' : d.sh.above >= 35 ? 'often' : d.sh.in >= 50 ? 'within' : 'mixed'; }
function periodKey() {
  if (st.to === MAX_D) { if (st.from === MIN_D) return 'all'; for (const m of [3, 6, 12]) { const d = new Date(MAX_D); d.setUTCMonth(d.getUTCMonth() - m); d.setUTCDate(d.getUTCDate() + 1); if (Math.max(MIN_D, d.getTime()) === st.from) return 'm' + m; } }
  return 'custom';
}
const perWord = () => t(periodKey() === 'm12' ? 'perYear' : 'perPeriod');
const tagChip = d => { const g = stratTag(d); return `<span class="stag ${g}">${esc(t('tag_' + g, { per: perWord() }))}</span>`; };
function strat(x) {
  const d = diag(x); if (!d) return null; const a = avgComp(x.l);
  const pricey = d.sh.above >= 35, listPrem = !!(a && a.rsp != null && a.rsp >= 104 && a.avg != null && a.avg >= 106);
  if (!pricey && !listPrem) return Object.assign(d, { type: null, a });
  const c = esc(x.cp.brand), r = esc(x.r);
  let type, pat, q;
  if (pricey && a && a.pricier != null && a.pricier < 35) {
    type = 'specific';
    pat = t('patSpecific', { c, p: d.sh.above, pa: Math.round(a.pricier), n: a.n }) + ' ' + cap(d.why.join('; ')) + t('dot');
    q = t('qSpecific', { c, r });
  } else if (pricey) {
    type = 'promo';
    const above = x.zs.filter(z => z.cls === 'above' && z.cc), mm = compMechOn(x.r, x.c, x.cp.brand, above);
    pat = t('patPromo', { rsp: a && a.rsp != null ? a.rsp.toFixed(1) : t('na'), c, cp: pct(x.cst && x.cst.pd), mp: pct(x.ms && x.ms.pd), p: d.sh.above });
    const deep = a && a.gDep < -5;
    if (deep) pat += ' ' + t('patDeeper', { cd: pct(a.cDep), md: pct(a.mDep) });
    if (mm) pat += ' ' + t('patMech', { c, m: esc(mm.m), u: bR(mm.u), ue: eqTag(x.cp.brand, bR, mm.u) });
    q = deep && mm ? t('qDepth', { c, m: esc(mm.m), u: bR(mm.u), ue: eqTag(x.cp.brand, bR, mm.u), r }) : t('qFreq', { c, r });
  } else {
    type = 'list';
    pat = t('patList', { x: (a.rsp - 100).toFixed(1), rsp: a.rsp.toFixed(1), avg: a.avg.toFixed(1), n: a.n, in: d.sh.in });
    q = t('qList', { x: (a.rsp - 100).toFixed(1), r });
  }
  return Object.assign(d, { type, pat, q, a });
}
function renderVerdict(infos) {
  const ds = infos.filter(x => x.m && x.cs).map(strat).filter(Boolean);
  const pricey = ds.filter(d => stratTag(d) === 'pricey').sort((a, b) => b.sh.above - a.sh.above);
  const often = ds.filter(d => stratTag(d) === 'often').sort((a, b) => b.sh.above - a.sh.above);
  const rest = ds.filter(d => !d.type), within = rest.filter(d => stratTag(d) === 'within'), mixed = rest.filter(d => stratTag(d) === 'mixed');
  const ord = { promo: 0, specific: 1, list: 2 };
  const list = ds.filter(d => d.type).sort((a, b) => ord[a.type] - ord[b.type] || (a.type === 'list' ? b.a.rsp - a.a.rsp : b.sh.above - a.sh.above));
  const names = L => L.map(d => esc(d.x.r) + ' ' + esc(chn(d.x.c))).join(', ');
  const by = ty => list.filter(d => d.type === ty);
  const dr = fmtD(st.from) + ' – ' + fmtD(st.to), per = t('per_' + periodKey());
  let head = pricey.length ? t('vHead3', { per, dr, n: pricey.length, lanes: names(pricey) }) : t('vHeadNone3', { per, dr });
  if (often.length) head += ' ' + t(pricey.length ? 'vHeadOften' : 'vHeadOften2', { n: often.length, lanes: names(often) });
  const count = t('vCount', { t: ds.length, p: pricey.length, o: often.length, l: by('list').length, r: rest.length });
  const ex = list.find(d => d.type !== 'list' && d.a && d.a.pricier != null && d.x.avgIdx != null);
  const recon = `<details class="v-recon"><summary>${esc(t('reconTitle'))}</summary><p>${esc(t('recon'))}${ex ? ' ' + esc(t('reconEx', { lane: ex.x.r + ' ' + chn(ex.x.c), p: ex.sh.above, c: ex.x.cp.brand, pa: Math.round(ex.a.pricier), n: ex.a.n, rsp: ex.a.rsp.toFixed(1), avg: ex.a.avg.toFixed(1), ai: ex.x.avgIdx.toFixed(1) })) : ''}</p></details>`;
  const parts = [];
  if (by('promo').length) parts.push(t('vPromo', { lanes: names(by('promo')) }));
  if (by('specific').length) parts.push(t('vSpecific', { lanes: names(by('specific')) }));
  if (by('list').length) { const xs = by('list').map(d => d.a.rsp - 100); parts.push(t('vList', { lanes: names(by('list')), lo: Math.min(...xs).toFixed(0), hi: Math.max(...xs).toFixed(0) })); }
  const card = d => `<div class="v-card t-${d.type}"><div class="v-top">${tagChip(d)}<b>${laneLabel(d.x.l)}</b> <span class="hint">${esc(t('vs'))}</span> ${brandTag(d.x.cp.brand, COMP)}${fbTag(d.x.cp)}${fewTag(d.a)}
      <span class="zbar" title="${esc(t('zIn'))} ${d.sh.in}% · ${esc(t('zAbove'))} ${d.sh.above}% · ${esc(t('zBelow'))} ${d.sh.below}% (${esc(t('vsMainShort'))})"><i class="in" style="width:${d.sh.in}%"></i><i class="above" style="width:${d.sh.above}%"></i><i class="below" style="width:${d.sh.below}%"></i></span></div>
    <div class="v-head">${esc(t('type_' + d.type))} · ${laneHead(d)}</div>
    <div class="v-row"><span class="v-k">${esc(t('pattern'))}</span><span>${d.pat}</span></div>
    <div class="v-row"><span class="v-k">${esc(t('stratQ'))}</span><span class="v-q">${d.q}</span></div></div>`;
  $('verdict').innerHTML = `<div class="v-titlerow"><h2 class="sec">${esc(t('secVerdict'))}</h2><span class="asof">${esc(t('asOf', { d: fmtD(parse(D.meta.extract_date)) }))}</span></div><p class="sec-sub">${esc(t('verdictSub', { from: fmtD(st.from), to: fmtD(st.to), pack: t('pack_' + st.pack) }))}</p>
    <p class="v-lead">${head}</p>${parts.length ? `<ul class="v-split">${parts.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
    <p class="v-count">${esc(count)}</p>
    <p class="v-band">${esc(t('vBandNote'))}</p>
    <p class="v-filt">${esc(t('vFiltNote'))}</p>
    ${recon}
    ${list.length ? `<h3 class="v-h3">${esc(t('vTakeaways'))}</h3><div class="v-list">${list.map(card).join('')}</div>` : ''}
    ${rest.length ? `<p class="v-lead2">${t('vRest', { n: rest.length, w: within.length, m: mixed.length })}</p>` : ''}
    <p class="v-online">${esc(t('vOnline'))}</p>
    <p class="v-rule">${esc(t('vRule2'))}</p>`;
}
// ---------- v7: weekly index chart ----------
function weeklyChart(l, m, cs, band, main) {
  const zs = classifyDays(m, cs, band); if (!zs.length) return '';
  const dow = new Date(st.from).getUTCDay(), w0 = st.from - ((dow + 6) % 7) * DAY;
  const wk = [];
  for (let s = w0; s <= st.to; s += 7 * DAY) {
    const ds = zs.filter(z => z.d >= s && z.d < s + 7 * DAY && z.i != null);
    if (!ds.length) { wk.push({ s, v: null }); continue; }
    const v = meanOf(ds.map(z => z.i)), cls = band ? (v > band.hi ? 'above' : v < band.lo ? 'below' : 'in') : 'in';
    const rs = {}; ds.filter(z => z.cls === cls && z.reason).forEach(z => rs[z.reason] = (rs[z.reason] || 0) + 1);
    const top = Object.keys(rs).sort((a, b) => rs[b] - rs[a])[0];
    wk.push({ s, v, cls, top, n: ds.length, um: meanOf(ds.map(z => z.um)), uc: meanOf(ds.map(z => z.uc)), mc: ds.filter(z => z.mc).length, cc: ds.filter(z => z.cc).length });
  }
  const vals = wk.filter(w => w.v != null).map(w => w.v); if (!vals.length) return '';
  const lo = Math.floor(Math.min(...vals, band ? band.lo - 4 : 95) - 2), hi = Math.ceil(Math.max(...vals, band ? band.hi + 4 : 105) + 2);
  const Wd = 760, H = 230, L = 38, R = 10, T = 10, B = 26, xs = (Wd - L - R) / Math.max(1, wk.length);
  const X = i => L + (i + 0.5) * xs, Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  let svg = `<svg viewBox="0 0 ${Wd} ${H}" class="wk">`;
  for (let g = Math.ceil(lo / 5) * 5; g <= hi; g += 5) svg += `<line x1="${L}" x2="${Wd - R}" y1="${Y(g)}" y2="${Y(g)}" stroke="#eef1f5"/><text x="${L - 6}" y="${Y(g) + 4}" text-anchor="end" font-size="11" fill="#8a94a6">${g}</text>`;
  wk.forEach((w, i) => { if (w.v != null && w.cls !== 'in') svg += `<rect x="${L + i * xs}" y="${T}" width="${xs}" height="${H - T - B}" fill="${w.cls === 'above' ? 'rgba(214,69,69,.10)' : 'rgba(61,123,224,.10)'}"/>`; });
  if (band) svg += `<rect x="${L}" y="${Y(band.hi)}" width="${Wd - L - R}" height="${Y(band.lo) - Y(band.hi)}" fill="rgba(46,157,91,.16)"/><text x="${L + 6}" y="${Y(band.lo) - 5}" text-anchor="start" font-size="11" fill="#2e7d4f" opacity=".9">${esc(t('bandProv'))} ${band.lo}–${band.hi}</text>`;
  svg += `<line x1="${L}" x2="${Wd - R}" y1="${Y(100)}" y2="${Y(100)}" stroke="#9aa3b2" stroke-dasharray="4 4"/>`;
  let path = '', pen = false; wk.forEach((w, i) => { if (w.v == null) { pen = false; return; } path += (pen ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(w.v).toFixed(1) + ' '; pen = true; });
  svg += `<path d="${path}" fill="none" stroke="#1d2433" stroke-width="2"/>`;
  let lastM = -1; wk.forEach((w, i) => { const dt = new Date(w.s + 3 * DAY); const mo = dt.getUTCMonth(); if (mo !== lastM) { lastM = mo; svg += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#8a94a6">${fmtM(w.s + 3 * DAY)}</text>`; } });
  wk.forEach((w, i) => { if (w.v == null) return;
    const col = w.cls === 'above' ? '#d64545' : w.cls === 'below' ? '#3d7be0' : '#2e9d5b', rr = w.cls === 'in' ? 3 : 5;
    const tip = `<b>${fmtD(w.s)} – ${fmtD(w.s + 6 * DAY)}</b><br>${esc(t('wkAvg'))}: ${w.v.toFixed(1)}${band ? ` · ${esc(t('tipBand'))} ${band.lo}–${band.hi}` : ''}<br>${esc(bn('Malee'))} ฿${w.um.toFixed(2)} · ${esc(main)} ฿${w.uc.toFixed(2)}${esc(eqTag(main, v => v.toFixed(2), w.uc))} (${esc(t('wkPerBottle'))})<br>${esc(t('wkCuts', { m: w.mc, c: w.cc, n: w.n, b: main }))}${w.cls !== 'in' ? `<br><b>${esc(t(w.cls === 'above' ? 'zAbove' : 'zBelow'))}</b>${w.top ? ' – ' + esc(t('r_' + w.top)) : ''}` : ''}`;
    svg += `<circle cx="${X(i)}" cy="${Y(w.v)}" r="${rr}" fill="${col}" stroke="#fff" stroke-width="1.5" data-tip="${esc(tip)}"/>`; });
  svg += `</svg>`;
  const nA = wk.filter(w => w.cls === 'above').length, nB = wk.filter(w => w.cls === 'below').length, nN = vals.length;
  const rc = {}; wk.filter(w => w.cls === 'above' && w.top).forEach(w => rc[w.top] = (rc[w.top] || 0) + 1); const topA = Object.keys(rc).sort((a, b) => rc[b] - rc[a])[0];
  const sum = t('wkSum', { a: nA, b: nB, n: nN }) + (topA ? ' ' + t('wkSumR', { r: esc(t('r_' + topA)) }) : '');
  return `<div class="hint wk-sum">${sum}</div>${svg}`;
}
// ---------- v7: mechanic summary per brand ----------
function mechSummary(ws, brands) {
  return brands.map(b => {
    const bw = ws.filter(w => w.brand === b), all = new Set(), per = {}, raw = {};
    bw.forEach(w => { for (let d = Math.max(w.s, st.from); d <= Math.min(w.e, st.to); d += DAY) { const k = w.retailer + '|' + w.channel + '|' + d; all.add(k); (per[w.mechanic_key] = per[w.mechanic_key] || new Set()).add(k); }
      (raw[w.mechanic_key] = raw[w.mechanic_key] || []).push(w.mechanic_raw); });
    if (!all.size) return null;
    const ks = Object.keys(per).sort((a, c) => per[c].size - per[a].size);
    const top = ks.filter((k, i) => i === 0 || (i < 3 && per[k].size / all.size >= 0.2));
    const lab = k => { const r = mode(raw[k]); return esc(ml(k)) + (r && r !== ml(k) && !/xx/i.test(r) ? ` <span class="hint">(${esc(r)})</span>` : ''); };
    return { b, n: all.size, items: top.map(k => ({ k, p: Math.round(per[k].size / all.size * 100), lab: lab(k) })) };
  }).filter(Boolean);
}

function renderVersus(infos) {
  let comp = null, note = '';
  if (st.comp !== '__default') comp = st.comp;
  else { const ok = infos.filter(x => x.cp.ok); comp = mode(ok.map(x => x.cp.brand)); if (ok.length > 1) note = t('vsMostCommon'); }
  const one = infos.length === 1 ? infos[0] : null;
  $('versus').innerHTML = `<div class="vs-side">${shot('Malee', 'pshot')}<div class="vs-name">${brandTag('Malee', MALEE)}<small>${esc(t('maleeVariants'))}</small></div></div>
    <div class="vs-mid">${esc(t('vs'))}</div>
    <div class="vs-side">${comp ? shot(comp, 'pshot') : ''}<div class="vs-name">${comp ? brandTag(comp, COMP) : esc(t('noComp'))}<small>${esc(note || t('mainComp'))}${one ? fbTag(one.cp) : ''}</small></div></div>
    ${one && one.cs ? `<div class="vs-band"><div class="lbl">${esc(t('bandProv'))}</div>${bandChip(one.band)}<div class="note">${esc(t('bandShort'))}</div></div>` : `<div class="vs-band"><div class="lbl">${esc(t('bandProv'))}</div><div class="note">${esc(t('bandPick'))}</div></div>`}`;
}
function renderOverview() {
  const lanes = lanesWithPack(), infos = lanes.map(laneInfo);
  const withM = infos.filter(x => x.m);
  // KPIs
  const agg = (key) => { let known = 0, promo = 0, cut = 0, dsum = 0; withM.forEach(x => { const s = x[key]; if (!s) return; known += s.known; promo += s.cutDays; cut += s.cut; dsum += s.dsum; }); return { pd: known ? promo / known : null, depth: cut ? dsum / cut : null }; };
  const am = agg('ms'), ac = agg('cst');
  const mW = withM.flatMap(x => x.mw), cW = withM.flatMap(x => x.cw);
  const allIx = withM.flatMap(x => x.ix);
  const avgI = allIx.length ? allIx.reduce((a, x) => a + x.i, 0) / allIx.length : null;
  const card = (lbl, mv, cv, noteK) => `<div class="stat"><div class="lbl">${esc(t(lbl))}</div><div class="num"><span class="m">${mv}</span></div><div class="vs">${esc(t('vs'))} ${esc(t('comp'))}: <b>${cv}</b></div><div class="note">${esc(t(noteK))}</div></div>`;
  renderVerdict(infos);
  renderVersus(infos);
  renderScorecard(infos);
  // alerts: one line per lane (action), plus grouped data-coverage notes
  const act = [], stale = [], noM = [];
  const extract = parse(D.meta.extract_date);
  infos.forEach(x => {
    if (!x.m) { if (brandsAt(x.l, st.pack).some(b => b !== 'Malee')) noM.push(x.l); return; }
    const msgs = []; let sev = 9;
    if (x.cs && x.ms && x.cst) {
      const md = x.ms.depth, cd = x.cst.depth;
      if (cd != null && x.cst.cut >= 7 && (md == null || cd - md >= 0.02)) { msgs.push(md == null ? t('aDeeperNoM', { c: esc(x.cp.brand), cd: pct(cd, 1) }) : t('aDeeper', { c: esc(x.cp.brand), cd: pct(cd, 1), md: pct(md, 1), d: (Math.round(cd * 1000) / 10 - Math.round(md * 1000) / 10).toFixed(1) })); sev = Math.min(sev, 0); }
      if (x.avgIdx != null && x.ix.length >= 14 && x.avgIdx >= 105) { msgs.push(t('aDearer', { i: x.avgIdx.toFixed(1), c: esc(x.cp.brand) })); sev = Math.min(sev, 1); }
      if (x.cst.pd != null && x.ms.pd != null && x.cst.pd - x.ms.pd >= 0.15) { msgs.push(t('aMore', { c: esc(x.cp.brand), cp: pct(x.cst.pd), mp: pct(x.ms.pd) })); sev = Math.min(sev, 2); }
    }
    const zsh = x.zst && x.zst.n ? shares(x.zst) : null;
    if (zsh && x.zst.n >= 14 && zsh.above >= 30) {
      const top = AB.map(k => [k, x.zst.reasons[k] || 0]).sort((a, b) => b[1] - a[1])[0];
      msgs.unshift(t('aTooExp', { p: zsh.above + '%', c: esc(x.cp.brand), r: esc(t('r_' + top[0])), rp: zsh.r[top[0]] + '%' })); sev = Math.min(sev, 0);
    }
    if (zsh && x.zst.n >= 14 && zsh.below >= 30) { msgs.push(t('aTooCheap', { p: zsh.below + '%', c: esc(x.cp.brand) })); sev = Math.min(sev, 2); }
    if (msgs.length) act.push([sev, x, msgs, zsh ? zsh.above : 0]);
    if (x.ms && x.ms.last != null && x.ms.last < Math.min(st.to, extract) - 30 * DAY) stale.push(x);
  });
  act.sort((a, b) => a[0] - b[0] || b[3] - a[3] || (b[1].ix.length - a[1].ix.length));
  const line = (a, short) => `<div class="alert ${a[0] <= 1 ? 'red' : 'amber'}"><div class="a-where">${laneLabel(a[1].l)}</div><div class="a-what">${short ? a[2][0] : a[2].join('<br>')}</div></div>`;
  const TOP = 3; let html = act.slice(0, TOP).map(a => line(a, true)).join(''); let more = act.slice(TOP).map(a => line(a, false)).join('');
  if (stale.length) more += `<div class="alert grey"><div class="a-where">${esc(t('aCoverage'))}</div><div class="a-what">${t('aStaleList', { n: D.meta.stale_days })}<br>${stale.map(x => `${laneLabel(x.l)} (${fmtD(x.ms.last)})`).join(' · ')}</div></div>`;
  if (noM.length) more += `<div class="alert grey"><div class="a-where">${esc(t('notSold'))}</div><div class="a-what">${t('aNoMaleeList')}<br>${noM.map(laneLabel).join(' · ')}</div></div>`;
  const tw = W.filter(w => w.tourist && (st.retailer === '__all' || w.retailer === st.retailer) && (st.channel === '__all' || w.channel === st.channel) && w.pack_type === st.pack && w.s <= st.to && w.e >= st.from).length;
  if (tw) more += `<div class="alert grey"><div class="a-where"><span class="flag tourist">${esc(t('fgTourist'))}</span></div><div class="a-what">${t('aTourist', { n: tw })}</div></div>`;
  const nMore = act.length > TOP ? act.length - TOP : 0, nGrey = (stale.length ? 1 : 0) + (noM.length ? 1 : 0) + (tw ? 1 : 0);
  if (more) html += `<details class="today"><summary>${esc(t('showMoreAlerts', { n: nMore + nGrey }))}</summary><div class="alert-list" style="padding:8px">${more}</div></details>`;
  $('alertsSub').textContent = act.length ? t('topAlerts', { n: Math.min(TOP, act.length), m: act.length }) + ' · ' + t('secAlertsSub') : t('secAlertsSub');
  $('alerts').innerHTML = html || `<div class="empty">${esc(t('aNone'))}</div>`;
  lastInfos = infos; renderOverviewTable();
}
let lastInfos = [];
function renderOverviewTable() {
  const infos = lastInfos;
  const cols = [['thLane', 0], ['thComp', 0], ['thBand', 1], ['thZones', 0], ['thReason', 0], ['thPD', 1], ['thDepth', 1], ['thWin', 1], ['thMech', 1], ['thIdx', 0], ['thDays', 1], ['thStatus', 0]];
  const xc = i => cols[i][1] ? ' xcol' : '';
  const dg = new Map(infos.map(x => [x, x.m && x.cs ? diag(x) : null]));
  const sorted = infos.slice().sort((a, b) => { const da = dg.get(a), db = dg.get(b); return (db ? db.sh.above : -1) - (da ? da.sh.above : -1) || (b.zst ? b.zst.n : 0) - (a.zst ? a.zst.n : 0); });
  const rows = sorted.map(x => {
    const stt = status(x), d = dg.get(x);
    const comp = x.cp.ok ? brandTag(x.cp.brand, COMP) + fbTag(x.cp) : (x.cp.brand ? esc(x.cp.brand) + ' ' : '') + nsFlag(x.cp.why);
    let why = '';
    if (x.m && x.cp.def && x.cp.ok && !isFallback(x.cp)) { const rk = x.cp.def.ranking.find(r => r.brand === x.cp.brand); if (rk && rk.jaccard > 0) why = ` <span class="olap" data-tip="${esc(t('olapTip', { c: x.cp.brand, w: x.cp.def.basis === '12m' ? t('w12') : t('wAll'), p: Math.round(rk.jaccard * 100), s: rk.shared }))}">${esc(t('olap', { p: Math.round(rk.jaccard * 100) }))}</span>`; }
    const malee = x.m ? '' : ' ' + nsFlag('notSold');
    const zc = d ? `<span class="zmini in">${d.sh.in}%</span> / <span class="zmini above">${d.sh.above}%</span> / <span class="zmini below">${d.sh.below}%</span>` : t('na');
    const rsn = d && d.main && d.sh.above ? `${esc(t('r_' + d.main))} <span class="hint">(${d.sh.r[d.main]}%)</span>` : t('na');
    const cells = [`${laneLabel(x.l)}${malee}`, `${comp}${why}`, x.cs && x.m ? bandChip(x.band) : t('na'), zc, rsn,
      `${x.ms ? pct(x.ms.pd) : t('na')} / ${x.cst ? pct(x.cst.pd) : t('na')}`, `${x.ms ? pct(x.ms.depth, 1) : t('na')} / ${x.cst ? pct(x.cst.depth, 1) : t('na')}`,
      `${x.m ? x.mw.length : t('na')} / ${x.cs ? x.cw.length : t('na')}`,
      `${x.mMech ? `<span class="mech-chip" style="background:${MECH_COLORS[x.mMech]}">${esc(ml(x.mMech))}</span>` : t('na')} / ${x.cMech ? `<span class="mech-chip" style="background:${MECH_COLORS[x.cMech]}">${esc(ml(x.cMech))}</span>` : t('na')}`,
      x.avgIdx == null ? t('na') : `<span class="idxchip ${x.avgIdx >= 105 ? 'red' : x.avgIdx <= 95 ? 'green' : 'amber'}">${x.avgIdx.toFixed(1)}</span>`,
      String(x.ix.length), stt ? `<span class="status ${stt[0]}">${esc(t(stt[1]))}</span>` : ''];
    const cls = ['', '', '', 'num nw', 'reason', 'num', 'num', 'num', 'nw', 'num', 'num', ''];
    return `<tr>${cells.map((c, i) => `<td class="${cls[i]}${xc(i)}">${c}</td>`).join('')}</tr>`;
  });
  const tb = $('ovTable'); tb.classList.toggle('compact', !st.allCols);
  tb.innerHTML = `<thead><tr>${cols.map(([h], i) => `<th class="${xc(i).trim()}" data-tip="${esc(t('tip_' + h))}">${esc(t(h))}</th>`).join('')}</tr></thead><tbody>${rows.join('') || `<tr><td colspan="12" class="empty">${esc(t('noPrice'))}</td></tr>`}</tbody>`;
  $('colToggle').textContent = t(st.allCols ? 'colsKey' : 'colsAll');
  $('ovRecon').textContent = t('reconTbl');
  $('gloss').innerHTML = `<b>${esc(t('glTitle'))}:</b> ${t('gl')}`;
}

// ---------- calendar ----------
function ticks(from, to) {
  const out = []; const span = (to - from) / DAY; const step = span > 540 ? 3 : span > 200 ? 1 : 1;
  const d = new Date(from); d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + 1);
  while (d.getTime() <= to) { if (d.getUTCMonth() % step === 0) out.push(d.getTime()); d.setUTCMonth(d.getUTCMonth() + 1); }
  return out;
}
function winTip(w) {
  const fl = [w.tourist && t('fgTourist'), w.implied && t('fgImplied'), w.member_only && t('fgMember'), w.anomaly && (t('fgAnom') + ': ' + anomTr(w.anomaly))].filter(Boolean).join(' · ');
  return `<b>${esc(bn(w.brand))} · ${esc(ml(w.mechanic_key))}</b><br>${fmtD(w.s)} – ${fmtD(w.e)}<br>${esc(w.retailer)} · ${esc(chn(w.channel))} · ${esc(t('pack_' + w.pack_type))}` +
    (w.promo_pack_price !== '' && w.promo_pack_price != null ? `<br>${esc(t('thPromo'))}: ฿${n2(w.promo_pack_price)} (${esc(t('thUnit'))} ฿${n2(w.unit_price)})` : (w.detail ? `<br>${esc(String(detTr(w.detail)).slice(0, 90))}` : '')) +
    `<br>RSP: ${w.rsp === '' || w.rsp == null ? t('na') : '฿' + w.rsp}${w.depth_pct !== '' && w.depth_pct != null ? ` · ${esc(t('thDepthPct'))} ${w.depth_pct}%` : ''}${fl ? '<br>' + esc(fl) : ''}`;
}
function laneBullets(r, c, main, m, cs, band) {
  const out = [];
  const zs = cs ? classifyDays(m, cs, band) : [], zst = zoneStats(zs);
  const ms = sStats(m), cst = sStats(cs);
  const d = cs ? diag({ r, c, cp: { brand: main }, m, cs, band, zs, zst, ms, cst }) : null;
  if (!d) out.push(t('bNoCmp', { c: esc(main) }));
  else {
    out.push(t('bInBand', { p: d.sh.in + '%', n: zst.n, c: esc(main), lo: band.lo, hi: band.hi }) + ' ' + t('zAbove') + ' ' + d.sh.above + '% · ' + t('zBelow') + ' ' + d.sh.below + '%.');
    d.why.forEach(w => out.push(cap(w) + t('dot')));
    if (zst.below) { const tp = BE.map(k => [k, zst.reasons[k] || 0]).sort((a, b) => b[1] - a[1])[0]; out.push(t('bTooCheap', { p: d.sh.below + '%', r: esc(t('r_' + tp[0])), rp: d.sh.r[tp[0]] + '%' })); }
    if (!zst.above && !zst.below) out.push(t('bNeverOut'));
  }
  out.push(t('promoFreq', { c: esc(main), cp: pct(cst && cst.pd), mp: pct(ms && ms.pd) }));
  return `<div class="lane-sum"><b>${esc(t('sumTitle'))}</b><ul>${out.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
}
function renderCalendar() {
  const span = st.to - st.from + DAY, X = ms => ((Math.max(ms, st.from) - st.from) / span * 100);
  const used = new Set();
  const lanes = lanesWithPack();
  const html = lanes.map(l => {
    const [r, c] = l.split('|'); const cp = compFor(l); const main = cp.ok ? cp.brand : null;
    const m = getS(r, c, 'Malee', st.pack), cs = main ? getS(r, c, main, st.pack) : null;
    const band = main ? bandFor(r, c, st.pack, main) : null;
    const lane = (b, o = {}) => {
      const cls = 'lane' + (o.main ? ' main' : '');
      const nm = b ? `${shot(b)}<span><b class="bn">${brandTag(b, b === 'Malee' ? MALEE : o.main ? COMP : '#b4bcc8')}</b>${o.main ? `<em class="mainTag">${esc(t('mainShort'))}</em>${fbTag(cp)}` : ''}` : `<span>${esc(t('comp'))}`;
      if (!b || !getS(r, c, b, st.pack)) return `<div class="${cls}"><div class="lane-name">${nm}</span></div><div class="lane-track ns-track">${nsFlag(o.why || 'notSold')}</div></div>`;
      const ws = W.filter(w => w.retailer === r && w.channel === c && w.brand === b && wFilter(w)).sort((a, z) => a.s - z.s);
      const blks = ws.map(w => { used.add(w.mechanic_key); const x0 = X(w.s), x1 = X(Math.min(w.e, st.to) + DAY); const wd = Math.max(0.4, x1 - x0);
        const lbl = w.depth_pct !== '' && w.depth_pct != null ? '-' + Math.round(w.depth_pct) + '%' : '';
        return `<div class="blk${w.tourist ? ' tourist' : ''}" style="left:${x0}%;width:${wd}%;background:${MECH_COLORS[w.mechanic_key]}" data-tip="${esc(winTip(w))}">${wd > 2.5 ? lbl : ''}</div>`; }).join('');
      return `<div class="${cls}"><div class="lane-name">${nm}<small>${esc(nt(ws.length, 'windowsN'))}</small></span></div><div class="lane-track">${blks}</div></div>`;
    };
    let zones = '', summary = '';
    if (m && cs) {
      const zs = classifyDays(m, cs, band);
      zones = zoneRuns(zs).map(run => { const x0 = X(run.s), wd = X(run.e + DAY) - x0; return `<div class="zone" style="left:${x0}%;width:${wd}%;background:${zoneBg(run)}" data-tip="${esc(runTip(run, band, main, l))}"></div>`; }).join('');
      const zst = zoneStats(zs), dd = diag({ r, c, cp: { brand: main }, m, cs, band, zs, zst, ms: sStats(m), cst: sStats(cs) });
      summary = (dd ? `<div class="lane-head">${tagChip(dd)} ${laneHead(dd)}</div>` : '') + zSummary(zst);
    } else summary = `<span class="zchip none">${esc(t('zNone'))}</span> <span class="hint">${esc(m ? t('zNoMain') : t('aNoMaleeList'))}</span>`;
    const others = st.lanes === 'all' ? [...new Set(brandsAt(l, st.pack))].filter(b => b !== 'Malee' && b !== main).sort((a, z) => a.localeCompare(z)) : [];
    const axis = `<div class="axis"><div></div><div class="axis-track">${ticks(st.from, st.to).map(mm => `<span style="left:${X(mm)}%">${fmtM(mm)}</span>`).join('')}</div></div>`;
    return `<div class="tl"><div class="tl-head"><div class="tl-title">${laneLabel(l)} <span class="hint">· ${esc(t('pack_' + st.pack))}</span></div><div>${main && m && cs ? `<span class="hint">${esc(t('tipBand'))} ${esc(t('vs'))} ${esc(main)}:</span> ${bandChip(band)}` : ''}</div></div>
      <div class="zsum">${summary}</div>
      <div class="zone-wrap"><div class="zones">${zones}</div>${lane('Malee')}${lane(main, { main: true, why: cp.why })}</div>
      ${others.map(b => lane(b)).join('')}${axis}${m && main ? laneBullets(r, c, main, m, cs, band) : ''}</div>`;
  }).join('');
  $('calendar').innerHTML = html || `<div class="empty">${esc(t('noPrice'))}</div>`;
  const sw = (bg, label, extra = '') => `<span><i style="background:${bg}${extra}"></i>${esc(label)}</span>`;
  $('calLegend').innerHTML = `<div class="lg-row"><b>${esc(t('legendTitle'))}</b>${sw(ZONE.in[0], t('zIn'))}${sw(ZONE.above[0], t('zAbove') + ' · ' + t('zJust'))}${sw(ZONE.above[1], t('zAbove') + ' · ' + t('zWell'))}${sw(ZONE.below[0], t('zBelow') + ' · ' + t('zJust'))}${sw(ZONE.below[1], t('zBelow') + ' · ' + t('zWell'))}${sw(HATCH, t('zNone'))}</div>
    <div class="lg-row"><b>${esc(t('legendMech'))}</b>${[...used].map(k => sw(MECH_COLORS[k], ml(k))).join('')}<span><i style="background:#fff;outline:2px dashed #7b2cbf;outline-offset:-2px"></i>${esc(t('tourLegend'))}</span><span><i style="background:#fff;border:2px solid ${COMP}"></i>${esc(t('mainLane'))}</span></div>
    <div class="lg-row hint">${esc(t('legendNote', { h: D.meta.band_half }))}</div>`;
}

// ---------- price & index ----------
function lineChart(pts, keys, opts) {
  const Wd = 640, H = opts.h || 190, L = 44, R = 10, T = 10, B = 22;
  const vals = pts.flatMap(p => keys.map(k => p[k.k])).filter(v => v != null);
  if (!vals.length) return `<div class="empty">${esc(t('noPrice'))}</div>`;
  if (opts.band) vals.push(opts.band.lo, opts.band.hi);
  if (opts.area) pts.forEach(p => { if (p[opts.area[0]] != null) vals.push(p[opts.area[0]], p[opts.area[1]]); });
  let lo = Math.min(...vals, opts.ref != null ? opts.ref : Infinity), hi = Math.max(...vals, opts.ref != null ? opts.ref : -Infinity);
  const pad = (hi - lo) * 0.12 || 1; lo -= pad; hi += pad;
  const x = i => L + i / Math.max(1, pts.length - 1) * (Wd - L - R), y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  const paths = keys.map(k => { let d = '', pen = false; pts.forEach((p, i) => { const v = p[k.k]; if (v == null) { pen = false; return; } d += (pen ? 'L' : 'M') + x(i).toFixed(1) + ',' + y(v).toFixed(1); pen = true; }); return `<path d="${d}" fill="none" stroke="${k.col}" stroke-width="2" ${k.dash ? 'stroke-dasharray="5 3"' : ''}/>`; }).join('');
  const yt = [0, 0.5, 1].map(f => lo + (hi - lo) * f).map(v => `<line x1="${L}" x2="${Wd - R}" y1="${y(v)}" y2="${y(v)}" stroke="#eef0f3"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#5f6b7d">${v.toFixed(opts.dec ?? 1)}</text>`).join('');
  const bandR = opts.band ? `<rect x="${L}" width="${Wd - L - R}" y="${y(opts.band.hi)}" height="${y(opts.band.lo) - y(opts.band.hi)}" fill="${ZONE.in[0]}"/>` : '';
  let area = '';
  if (opts.area) { let seg = []; const flush = () => { if (seg.length > 1) area += `<path d="M${seg.map(i => x(i).toFixed(1) + ',' + y(pts[i][opts.area[1]]).toFixed(1)).join('L')}L${seg.slice().reverse().map(i => x(i).toFixed(1) + ',' + y(pts[i][opts.area[0]]).toFixed(1)).join('L')}Z" fill="${ZONE.in[0]}"/>`; seg = []; };
    pts.forEach((p, i) => { if (p[opts.area[0]] == null) flush(); else seg.push(i); }); flush(); }
  let strip = '';
  if (opts.zones) zoneRuns(opts.zones).forEach(run => { const i0 = Math.round((run.s - pts[0].d) / DAY), i1 = Math.round((run.e - pts[0].d) / DAY); const w = (Wd - L - R) / Math.max(1, pts.length - 1); strip += `<rect x="${x(i0) - w / 2}" y="${H - B + 2}" width="${(i1 - i0 + 1) * w}" height="6" fill="${zoneFill(run)}"/>`; });
  const ref = opts.ref != null ? `<line x1="${L}" x2="${Wd - R}" y1="${y(opts.ref)}" y2="${y(opts.ref)}" stroke="#9aa3b0" stroke-dasharray="4 3"/>` : '';
  const xt = ticks(pts[0].d, pts[pts.length - 1].d).filter((_, i, a) => a.length < 9 || i % Math.ceil(a.length / 8) === 0).map(m => { const i = Math.round((m - pts[0].d) / DAY); return `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#5f6b7d">${fmtM(m)}</text>`; }).join('');
  // hover bands (weekly granularity to keep DOM small)
  const step = Math.max(1, Math.ceil(pts.length / 160));
  let hov = '';
  for (let i = 0; i < pts.length; i += step) { const p = pts[i]; const tip = `<b>${fmtD(p.d)}</b>` + keys.map(k => `<br><span style="color:${k.col}">■</span> ${esc(k.name)}: ${p[k.k] == null ? t('na') : p[k.k].toFixed(opts.dec ?? 2)}`).join('');
    hov += `<rect x="${x(i) - (Wd - L - R) / pts.length * step / 2}" y="${T}" width="${(Wd - L - R) / pts.length * step}" height="${H - T - B}" fill="transparent" data-tip="${esc(tip)}"/>`; }
  return `<svg viewBox="0 0 ${Wd} ${H}" role="img">${yt}${bandR}${area}${ref}${paths}${strip}${xt}${hov}</svg>`;
}

// ---------- v7.3 packshot price header ----------
const fB = v => '฿' + (Math.abs(v - Math.round(v)) < 0.005 ? Math.round(v) : v.toFixed(2));
function rspInfo(s) {
  if (!s) return null; const bot = BOTTLES[st.pack] || 1, ch = []; let last = null, lastD = null;
  for (let d = Math.max(st.from, s.sd); d <= Math.min(st.to, s.ed); d += DAY) {
    const r = s.rsp[Math.round((d - s.sd) / DAY)]; if (!r) continue; const v = r / bot;
    if (last != null && Math.abs(v - last) > 0.004) ch.push({ a: last, b: v, d });
    last = v; lastD = d;
  }
  return last == null ? null : { last, lastD, ch };
}
function packCard(brand, s, col) {
  const inf = rspInfo(s), per = D.meta.size_ml / 100, imgs = PACK_IMG[brand] || [], show = MULTI ? imgs : imgs.slice(0, 1), fr = s && s.ml ? s.ml / SZ : 1;   // v8.0: fr converts the size-adjusted price back to the SKU's own shelf price; v9.1: MULTI headers can show both Malee 350 thumbs; 1000 ml still uses the first only
  const pic = show.length ? `<span class="pk-shots">${show.map(img => `<img class="pk-img" src="assets/packshots/${img}.webp${vq}" alt="${esc(bn(brand))}" loading="lazy">`).join('')}</span>` : `<span class="pk-ph" title="${esc(t('pkNoShot'))}"><img src="assets/packshots/placeholder.svg${vq}" alt=""><em>${esc(t('pkNoShot'))}</em></span>`;
  let body;
  if (!inf) body = `<div class="pk-note">${esc(t('pkNoRsp'))}</div>`;
  else {
    const c = inf.ch, lastC = c[c.length - 1];
    body = `<div class="pk-price"><span class="nw"><b>${fB(inf.last * fr)}</b><span class="pk-u">/${esc(t('pkBottle'))}${fr !== 1 ? ' ' + esc(sizeLbl(s.ml)) : ''}</span></span> <span class="pk-sep">·</span> <span class="nw">฿${(inf.last / per).toFixed(2)}<span class="pk-u">/100 ${esc(t('pkMl'))}</span></span></div>` +
      (lastC ? `<div class="pk-note chg">${esc(t('pkChange', { a: fB(lastC.a * fr), b: fB(lastC.b * fr), d: fmtD(lastC.d) }))}${c.length > 1 ? ' ' + esc(t('pkMore', { n: c.length - 1 })) : ''}</div>` : `<div class="pk-note">${esc(t('pkStable'))}</div>`);
  }
  return `<div class="pk-card" style="--pk:${col}">${pic}<div class="pk-txt"><div class="pk-brand">${brandTag(brand, col)}</div>${body}</div></div>`;
}
const packHead = (m, cs, cb) => `<div class="pk-head" title="${esc(t('pkTip'))}">${packCard('Malee', m, MALEE)}${cb ? packCard(cb, cs, COMP) : ''}</div>`;
function renderPrice() {
  const lanes = lanesWithPack();
  const html = lanes.map(l => {
    const [r, c] = l.split('|'); const m = getS(r, c, 'Malee', st.pack), cp = compFor(l), cs = cp.ok ? getS(r, c, cp.brand, st.pack) : null;
    if (!m) return '';
    const band = cs ? bandFor(r, c, st.pack, cp.brand) : null;
    const body = cs ? weeklyChart(l, m, cs, band, cp.brand) : '';
    return `<div class="chart wide"><div class="chart-title"><span>${laneLabel(l)} <span class="hint">${esc(t('vs'))}</span> ${cs ? brandTag(cp.brand, COMP) + fbTag(cp) : (cp.brand ? esc(cp.brand) + ' ' : '') + nsFlag(cp.why)}</span>${band ? bandChip(band) : ''}</div>
      ${packHead(m, cs, cs ? cp.brand : null)}${body || `<div class="empty">${esc(t('noPrice'))}</div>`}</div>`;
  }).join('');
  $('priceCharts').innerHTML = (html ? `<div class="legend wk-legend"><span><i style="background:rgba(46,157,91,.35)"></i>${esc(t('bandProv'))}</span><span><i style="background:#1d2433;height:3px"></i>${esc(t('wkLine'))}</span><span><i style="background:#d64545;border-radius:50%"></i>${esc(t('wkAbove'))}</span><span><i style="background:#3d7be0;border-radius:50%"></i>${esc(t('wkBelow'))}</span><span><i style="background:#9aa3b2;height:2px"></i>${esc(t('wkParity'))}</span></div>` : '') + (html || `<div class="empty">${esc(t('noPrice'))}</div>`);
}

// ---------- mix & depth ----------
function renderMix() {
  const ws = W.filter(w => wFilter(w));
  const lanes = lanesWithPack(); const compBrands = new Set(lanes.filter(l => { const [r, c] = l.split('|'); return getS(r, c, 'Malee', st.pack); }).map(l => compFor(l)).filter(c => c.ok).map(c => c.brand));
  const rank = b => b === 'Malee' ? 0 : compBrands.has(b) ? 1 : 2;
  const brands = [...new Set(ws.map(w => w.brand))].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  const keys = Object.keys(MECH_COLORS).filter(k => ws.some(w => w.mechanic_key === k));
  const rows = brands.map(b => { const bw = ws.filter(w => w.brand === b); const cnts = keys.map(k => bw.filter(w => w.mechanic_key === k).length), big = Math.max(...cnts); const segs = keys.map((k, i) => { const n = cnts[i]; if (!n) return ''; const p = Math.round(n / bw.length * 100); const lab = n === big ? `<em class="ml big">${p}% ${esc(ml(k))}</em>` : p >= 20 ? `<em class="ml">${p}%<i class="nm"> ${esc(ml(k))}</i></em>` : ''; return `<span style="width:${n / bw.length * 100}%;background:${MECH_COLORS[k]}" data-tip="${esc(`<b>${esc(bn(b))}</b><br>${ml(k)}: ${n} (${p}%)`)}">${lab}</span>`; }).join('');
    return `<div class="mix-row"><div>${brandTag(b, b === 'Malee' ? MALEE : compBrands.has(b) ? COMP : '#b4bcc8')}</div><div class="mix-bar">${segs}</div><div class="hint">${esc(nt(bw.length, 'windowsN'))}</div></div>`; }).join('');
  const dots = `<div class="legend dot-legend"><b>${esc(t('mixDots'))}</b><span>${brandTag(t('dotMalee'), MALEE)}</span><span>${brandTag(t('dotMain'), COMP)}</span><span>${brandTag(t('dotOther'), '#b4bcc8')}</span></div>`;
  $('mix').innerHTML = dots + (rows || `<div class="empty">${esc(t('noPrice'))}</div>`) + `<div class="legend" style="margin-top:8px">${keys.map(k => `<span><i style="background:${MECH_COLORS[k]}"></i>${esc(ml(k))}</span>`).join('')}</div>`;
  // depth histogram: Malee vs the competitor(s) in use
  const bins = [[0, 5], [5, 10], [10, 15], [15, 20], [20, 25], [25, 101]];
  const cnt = sel => bins.map(([a, b]) => ws.filter(w => sel(w) && w.depth_pct !== '' && w.depth_pct != null && w.depth_pct > 0 && w.depth_pct >= a && w.depth_pct < b).length);
  const lanesSet = new Set(lanes);
  const cm = cnt(w => w.brand === 'Malee'), cc = cnt(w => { const l = w.retailer + '|' + w.channel; if (!lanesSet.has(l) || !getS(w.retailer, w.channel, 'Malee', st.pack)) return false; const cp = compFor(l); return cp.ok && cp.brand === w.brand; });
  const mx = Math.max(1, ...cm, ...cc), Wd = 640, H = 236, L = 46, B = 44, T = 10, bw = (Wd - L - 10) / bins.length;
  let svg = `<svg viewBox="0 0 ${Wd} ${H}">`;
  bins.forEach((bin, i) => { const x0 = L + i * bw; [[cm[i], MALEE, bn('Malee')], [cc[i], COMP, t('compCap')]].forEach(([v, col, nm], j) => { const h = v / mx * (H - T - B); svg += `<rect x="${x0 + 8 + j * (bw - 16) / 2}" y="${H - B - h}" width="${(bw - 20) / 2}" height="${h}" fill="${col}" rx="3" data-tip="${esc(`<b>${nm}</b><br>${bin[1] > 100 ? bin[0] + '%+' : bin[0] + '–' + bin[1] + '%'}: ${nt(v, 'windowsN')}`)}"/>${v ? `<text x="${x0 + 8 + j * (bw - 16) / 2 + (bw - 20) / 4}" y="${H - B - h - 3}" text-anchor="middle" font-size="11" fill="#5f6b7d">${v}</text>` : ''}`; });
    svg += `<text x="${x0 + bw / 2}" y="${H - 24}" text-anchor="middle" font-size="12" fill="#5f6b7d">${bin[1] > 100 ? bin[0] + '%+' : bin[0] + '–' + bin[1] + '%'}</text>`; });
  for (let g = 0; g <= 2; g++) { const v = Math.round(mx * g / 2), y = H - B - v / mx * (H - T - B); svg += `<line x1="${L}" x2="${Wd - 10}" y1="${y}" y2="${y}" stroke="#eef1f5"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#8a94a6">${v}</text>`; }
  svg += `<text transform="translate(12 ${(H - B + T) / 2}) rotate(-90)" text-anchor="middle" font-size="11" fill="#5f6b7d">${esc(t('depthY'))}</text><text x="${L + (Wd - L - 10) / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#5f6b7d">${esc(t('depthX'))}</text>`;
  svg += `</svg>`;
  const sum = a => a.reduce((p, q) => p + q, 0);
  $('depth').innerHTML = `<div class="chart-title"><span class="legend"><span>${brandTag('Malee', MALEE)}</span><span>${brandTag(t('compCap'), COMP)}</span></span></div>${svg}<div class="hint depth-n">${esc(t('depthN', { m: sum(cm), c: sum(cc) }))}</div>`;
}

// ---------- anomalies ----------
function renderAnom() {
  const ex = D.meta.excluded_counts || {};
  const all = D.windows.filter(w => w.anomaly && (st.retailer === '__all' || w.retailer === st.retailer) && (st.channel === '__all' || w.channel === st.channel));
  $('anomSub').textContent = t('anomSub', { a: D.meta.n_anomalies });
  const c = (lbl, n, nt) => `<div class="stat"><div class="lbl">${esc(t(lbl))}</div><div class="num">${n}</div><div class="note">${esc(t(nt))}</div></div>`;
  $('exclCards').innerHTML = c('exAnom', D.meta.n_anomalies, 'exAnomNote') + c('exDup', D.meta.n_duplicates, 'exDupNote') + c('exPlan', ex['status=Plan'] || 0, 'exPlanNote') + c('exCancel', ex['status=Cancel'] || 0, 'exCancelNote') + (MULTI ? c('exOther', Object.entries(ex).filter(([k]) => /^other/.test(k)).reduce((a, [, v]) => a + v, 0), 'exOtherNote') : '');
  const eff = w => { const ty = w.anomaly_type || ''; return [/date|size/.test(ty) && t('effRow'), /rsp/.test(ty) && t('effRsp'), /price/.test(ty) && t('effPrice')].filter(Boolean).join(' · '); };
  const head = ['thRow', 'fRetailer', 'fChannel', 'thBrand', 'thPack', 'thStart', 'thEnd', 'thMechRaw', 'thDetail', 'thRSP', 'thIssue', 'thUsed'];
  $('anomTable').innerHTML = `<thead><tr>${head.map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead><tbody>` + all.sort((a, b) => (a.retailer + a.brand).localeCompare(b.retailer + b.brand)).map(w => `<tr><td class="num">${w.row_id}</td><td>${retName(w.retailer)}</td><td>${esc(chn(w.channel))}</td><td>${esc(bn(w.brand))}</td><td>${esc(t('pack_' + w.pack_type) || w.pack_type)}</td><td class="small-cell">${esc(w.start || t('na'))}</td><td class="small-cell">${esc(w.end || t('na'))}</td><td>${esc(mr(w.mechanic_raw, w.mechanic_key))}</td><td class="wrap">${esc(String(detTr(w.detail ?? '')).slice(0, 80))}</td><td class="num">${esc(w.rsp ?? '')}</td><td class="wrap"><span class="flag anom">${esc(anomTr(w.anomaly))}</span></td><td class="small-cell">${esc(eff(w))}</td></tr>`).join('') + `</tbody>`;
}

// ---------- data table ----------
function renderData() {
  let ws = W.filter(w => wFilter(w, { anyPack: false }));
  if (st.search) ws = ws.filter(w => [w.retailer, w.channel, chn(w.channel), w.brand, bn(w.brand), w.mechanic_raw, mr(w.mechanic_raw, w.mechanic_key), ml(w.mechanic_key), w.detail, w.variant, vrn(w.variant)].join(' ').toLowerCase().includes(st.search));
  ws.sort((a, b) => b.s - a.s || a.retailer.localeCompare(b.retailer));
  $('dataSub').textContent = t('dataSub', { n: ws.length });
  const per = 50, pages = Math.max(1, Math.ceil(ws.length / per)); st.page = Math.min(st.page, pages - 1);
  const head = ['fRetailer', 'fChannel', 'thBrand', 'thPack', 'thVariant', 'thStart', 'thEnd', 'fMech', 'thRSP', 'thPromo', 'thUnit', 'thP100', 'thDepthPct', 'thFlags'];
  const flags = w => [w.tourist && `<span class="flag tourist">${esc(t('fgTourist'))}</span>`, w.implied && `<span class="flag implied">${esc(t('fgImplied'))}</span>`, w.member_only && `<span class="flag member">${esc(t('fgMember'))}</span>`, w.anomaly && `<span class="flag anom" data-tip="${esc(anomTr(w.anomaly))}">${esc(t('fgAnom'))}</span>`].filter(Boolean).join('');
  $('dataTable').innerHTML = `<thead><tr>${head.map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead><tbody>` + ws.slice(st.page * per, st.page * per + per).map(w => `<tr><td>${retName(w.retailer)}</td><td>${esc(chn(w.channel))}</td><td>${brandTag(w.brand, w.brand === 'Malee' ? MALEE : '#b4bcc8')}</td><td>${esc(t('pack_' + w.pack_type))}</td><td>${esc(vrn(w.variant))}</td><td class="small-cell">${esc(w.start)}</td><td class="small-cell">${esc(w.end)}</td><td><span class="mech-chip" style="background:${MECH_COLORS[w.mechanic_key]}" data-tip="${esc(mr(w.mechanic_raw, w.mechanic_key) + (w.detail && isNaN(w.detail) ? ': ' + detTr(w.detail) : ''))}">${esc(ml(w.mechanic_key))}</span></td><td class="num">${w.rsp === '' || w.rsp == null ? t('na') : w.rsp}</td><td class="num">${n2(w.promo_pack_price)}</td><td class="num">${n2(w.unit_price)}</td><td class="num">${n2(w.per100ml)}</td><td class="num">${w.depth_pct === '' || w.depth_pct == null ? t('na') : w.depth_pct + '%'}</td><td>${flags(w)}</td></tr>`).join('') + '</tbody>';
  $('pager').innerHTML = `<button id="pPrev" ${st.page ? '' : 'disabled'}>${esc(t('prev'))}</button><span>${esc(t('page', { p: st.page + 1, n: pages }))}</span><button id="pNext" ${st.page < pages - 1 ? '' : 'disabled'}>${esc(t('next'))}</button>`;
  $('pPrev').onclick = () => { st.page--; renderData(); }; $('pNext').onclick = () => { st.page++; renderData(); };
  const m = D.meta;
  const MF = methodFacts(m);
  const MH = (window.METHOD_SIZE || {})[SZ] || window.METHOD_350 || {}; const MR = (window.METHOD_SIZE_REPL || {})[SZ] || window.METHOD_350_REPL || {};
  $('method').innerHTML = ((MULTI ? (MH[lang] || '') : '') + (MULTI ? (MR[lang] || []).reduce((h, [x, y]) => h.split(x).join(y), window.METHOD_HTML[lang]) : window.METHOD_HTML[lang])).replace(/\{(keepLi|ovLi|oolLi|afterEx|p100|endYr|ndup|cutBase|ver|sz|otherSizes)\}/g, (a, k) => MF[k]).replace(/\{stale\}/g, m.stale_days).replace(/\{lo\}/g, m.band_single[0]).replace(/\{hi\}/g, m.band_single[1]).replace(/\{pct\}/g, m.out_of_line_pct).replace('{j0}', fmtD(parse(m.jaccard_window[0]))).replace('{b0}', fmtD(parse(m.band_window[0]))).replace('{b1}', fmtD(parse(m.band_window[1]))).replace(/\{h\}/g, m.band_half).replace('{j1}', fmtD(parse(m.jaccard_window[1])));
}


// ---------- v9.0 competitor match tab ----------
function badgeStatus(st) {
  const s = String(st || '');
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
  const sizes = [330, 350, 180, 1000];
  const isExcl = r => r.status === 'Excluded' || r.status === 'Not in the data';
  const isOwn = r => r.competitor_brand === 'Malee' && r.competitor_size_ml === r.malee_size && r.malee_size === 1000;
  let html = `<div class="match-note"><p>${esc(M.pack_type_note || t('matchPackNote'))}</p><p>${esc(t('matchEditNote'))}</p></div>`;
  const head = `<thead><tr>${['thMBrand','thMSize','thMPack','thMBasis','thMSet','thMStatus','thMRows','thMChans','thMDates'].map(h => `<th>${esc(t(h))}</th>`).join('')}</tr></thead>`;
  function rowHtml(r) {
    const brand = r.competitor_brand ? esc(bn(r.competitor_brand)) + (r.competitor_size_ml && r.competitor_size_ml !== r.malee_size ? ` <span class="hint">${esc(sizeLbl(r.competitor_size_ml))}</span>` : '') : '—';
    const size = r.competitor_size_ml ? esc(sizeLbl(r.competitor_size_ml)) : '—';
    const pack = r.competitor_pack_type || '—';
    const dates = (r.start || r.end) ? `${r.start ? fmtD(parse(r.start)) : '—'} – ${r.end ? fmtD(parse(r.end)) : '—'}` : '—';
    const tip = r.notes ? ` data-tip="${esc(r.notes)}"` : '';
    const rowsN = r.status === 'Not in the data' ? '0' : (r.n_actual != null ? r.n_actual : '—');
    const chans = r.status === 'Not in the data' ? '0' : (r.n_channels != null ? r.n_channels : '—');
    return `<tr${tip}><td>${brand}</td><td>${size}</td><td>${esc(pack)}</td><td>${esc(basisLbl(r.basis))}</td><td class="small-cell">${esc(r.set_by || '')}</td><td>${badgeStatus(r.status)}</td><td class="num">${rowsN}</td><td class="num">${chans}</td><td class="small-cell">${dates}</td></tr>`;
  }
  sizes.forEach(sz => {
    const rs = rows.filter(r => r.malee_size === sz && !isExcl(r) && !isOwn(r));
    // typo row (Malee 335) stays in the 330 table
    const pack = (rs.find(r => r.malee_pack_type) || {}).malee_pack_type || (sz === 330 ? 'aseptic' : sz === 350 ? 'PET' : sz === 180 ? 'aseptic' : '—');
    const title = t('matchSizeHead', { z: sizeLbl(sz), p: pack || '—' });
    html += `<h3 class="sec match-h">${esc(title)}</h3>`;
    if (!rs.length) { html += `<p class="sec-sub">${esc(t('matchEmpty'))}</p>`; return; }
    html += `<div class="tablewrap"><table class="tbl small compact match-tbl">${head}<tbody>${rs.map(rowHtml).join('')}</tbody></table></div>`;
  });
  const excl = rows.filter(isExcl);
  html += `<h3 class="sec match-h">${esc(t('matchExclHead'))}</h3>`;
  html += `<div class="tablewrap"><table class="tbl small compact match-tbl">${head}<tbody>${excl.map(rowHtml).join('')}</tbody></table></div>`;
  const pending = M.pending_rules || [];
  if (pending.length) {
    html += `<h3 class="sec match-h">${esc(t('matchPendingHead'))}</h3><ul class="match-pending">`;
    pending.forEach(pr => { html += `<li><span class="mbadge mbadge-pending">${esc(t('stPending'))}</span> ${esc(pr.text)}</li>`; });
    html += '</ul>';
  }
  $('matchTables').innerHTML = html;
}

// v8.1: method-text facts (counts, worked examples, version) computed from the loaded data, per size
function methodFacts(m) {
  const S = m.method_stats || {}, th = lang === 'th';
  const P = x => parse(x), sR = r => r.replace(/ \(CPALL\)$/, ''), B = b => th && b === 'Malee' ? 'มะลิ' : b;
  const mo = ms => { const d = new Date(ms); return th ? d.toLocaleDateString('th-TH-u-ca-gregory', { month: 'short', timeZone: 'UTC' }) : MON[d.getUTCMonth()]; };
  const dy = ms => new Date(ms).getUTCDate(), yr = ms => new Date(ms).getUTCFullYear();
  const ranges = list => { // [[start, end], ...] -> "14–27 Apr and 1–13 Sep 2026"
    const one = list.every(([a, b]) => yr(a) === yr(list[0][0]) && yr(b) === yr(list[0][0]));
    const r1 = ([a, b]) => (one ? '' : '') + (mo(a) === mo(b) && yr(a) === yr(b) ? `${dy(a)}–${dy(b)} ${mo(b)}` : `${dy(a)} ${mo(a)}${one ? '' : ' ' + yr(a)}–${dy(b)} ${mo(b)}`) + (one ? '' : ' ' + yr(b));
    return list.map(r1).join(th ? ' และ ' : ' and ') + (one ? ' ' + yr(list[0][0]) : '');
  };
  const f = {};
  const k = (S.keep_examples || [])[0];
  const kEx = k ? (th ? ` ตัวอย่าง: ${sR(k.account)} ${chn(k.format)} ${B(k.brand)}${ml(k.key)} ${ranges([[P(k.start), P(k.end)]])} ราคาป้าย ฿${k.rsp}` : ` Example: ${sR(k.account)} ${k.format}, ${B(k.brand)} ${ml(k.key).toLowerCase()} ${ranges([[P(k.start), P(k.end)]])}, list price ฿${k.rsp}.`) : '';
  f.keepLi = th ? `<li><b>ไม่ใช้ราคาโปรฯ แต่ยังใช้ราคาป้าย:</b> เมื่อราคาโปรฯ ของแถวถูกตัดออก (ราคายกลัง ราคาโปรฯ ไม่มีหรือผิดปกติ) แต่ RSP อยู่ในช่วงที่สมเหตุสมผล จะยังใช้ RSP นั้นเป็นราคาป้าย${kEx}</li>`
    : `<li><b>Promo price dropped, list price kept:</b> when a row's promo price is excluded (carton price, missing or implausible promo price) but its RSP is within the plausible band, the RSP is still used as the list price.${kEx}</li>`;
  const ov = S.same_start_overlaps || [], o = ov[0], oL = o ? ov.filter(x => x.account === o.account && x.format === o.format && x.brand === o.brand && x.pack === o.pack && x.hi === o.hi && x.lo === o.lo) : [];
  const oR = o ? ranges(oL.map(x => [P(x.start), P(x.end)])) : '';
  f.ovLi = th ? `<li><b>รอบโปรฯ ซ้อนกันแต่ราคาป้ายต่างกัน:</b> ในวันที่ซ้อนกัน ใช้ RSP ของรอบที่เริ่มทีหลัง ถ้าเริ่มวันเดียวกันจะใช้ราคาป้ายที่สูงกว่า${o ? ` (เช่น ${sR(o.account)} ${B(o.brand)} ใช้ ฿${o.hi} แทน ฿${o.lo} ในช่วง ${oR})` : ''} หลังรอบจบจะใช้ราคาป้ายที่มีผลล่าสุดต่อไป (รอบที่จบทีหลัง ถ้าจบวันเดียวกันใช้รอบที่เริ่มทีหลัง ถ้ายังเท่ากันใช้ราคาที่สูงกว่า)${o ? (o.same_end ? ` เช่น ${sR(o.account)} ${B(o.brand)} ทั้งสองรอบจบวันเดียวกัน (${fmtD(P(o.long_end))}) จึงใช้ ฿${o.long_rsp} ซึ่งสูงกว่า` : ` เช่น ${sR(o.account)} ${B(o.brand)} ใช้ ฿${o.long_rsp} ของรอบที่จบทีหลัง`) : ''}</li>`
    : `<li><b>Overlapping windows with different list prices:</b> on days covered by both, the RSP of the window that started last is used; if they start on the same day, the higher list price is kept${o ? ` (e.g. ${sR(o.account)} ${B(o.brand)} ฿${o.hi} rather than ฿${o.lo} on ${oR})` : ''}. After the windows end, the list price last in force is carried forward (the window that ended last; if both end on the same day, the one that started last; if still tied, the higher price)${o ? (o.same_end ? `, e.g. ${sR(o.account)} ${B(o.brand)}: both windows end on ${fmtD(P(o.long_end))}, so the higher ฿${o.long_rsp} is carried` : `, e.g. ${sR(o.account)} ${B(o.brand)} ฿${o.long_rsp}, from the window that ended last`) : ''}.</li>`;
  const bl = (S.blocks || [])[0], nF = S.n_flagged != null ? S.n_flagged : m.n_anomalies, nS = S.n_strict != null ? S.n_strict : nF;
  f.oolLi = th ? `<li><b>RSP ผิดแนว:</b> เทียบ RSP แต่ละแถวกับค่ากลางของ RSP ที่ใช้ได้ 3 แถวก่อนหน้าและ 3 แถวถัดไปของสินค้าเดียวกัน ค่ากลางของ 3 ค่าจะไม่สนใจค่าผิดปกติ 1 ค่า จึงนับแถวติดกันไม่เกิน 2 แถวที่มีราคาป้ายผิดปกติเท่ากันเป็นกลุ่มเดียว และตั้งข้อสังเกตทั้งสองแถว` + (bl ? ` (เช่น ${sR(bl.account)} ${chn(bl.format)} ${B(bl.brand)} ฿${bl.rsp} สองครั้งระหว่าง ฿${bl.around}) จึงมี ${nF} แถวที่ถูกตั้งข้อสังเกต ถ้าดูทีละแถวอย่างเคร่งครัดจะได้ ${nS}</li>` : ` ข้อมูล ${SZ} มล. ไม่มีกลุ่มลักษณะนี้ ${nF} แถวที่ถูกตั้งข้อสังเกตจึงเท่ากับการดูทีละแถวอย่างเคร่งครัด</li>`)
    : `<li><b>RSP out of line:</b> each RSP is compared with the median of the 3 previous and the 3 next clean RSPs of the same line. Because a median of 3 ignores one odd value, a run of up to 2 consecutive rows with the same odd list price counts as one block and both rows are flagged` + (bl ? ` (e.g. ${sR(bl.account)} ${bl.format} ${B(bl.brand)} ฿${bl.rsp} twice between ฿${bl.around}s). That is why ${nF} rows are flagged; a strict one-row-at-a-time reading would give ${nS}.</li>` : `. The ${SZ} ml data has no such block, so the ${nF} flagged rows are the same under a strict one-row-at-a-time reading.</li>`);
  const ax = (S.after_extract || [])[0];
  f.afterEx = ax ? (th ? ` เช่น แถวที่เริ่ม ${fmtD(P(ax.start))} ถูกตัดออก` : `; e.g. a row starting ${fmtD(P(ax.start))} is dropped`) : '';
  f.p100 = MULTI ? (th ? `ราคาต่อขวด × 100 ÷ ขนาดสินค้า (มล.) (÷ ${SZ / 100} สำหรับขวด ${SZ} มล.)` : `per-bottle price × 100 ÷ SKU size in ml (÷ ${SZ / 100} for a ${SZ} ml bottle)`) : (th ? `ราคาต่อขวด ÷ ${SZ / 100}` : `per-bottle price ÷ ${SZ / 100}`);
  const ey = S.end_years || [];
  f.endYr = ey.length ? (th ? `ปีสิ้นสุด ${ey.join(', ')} ` : `end year ${ey.join(', ')}, `) : '';
  f.ndup = S.n_dup != null ? S.n_dup : m.n_duplicates;
  f.cutBase = MULTI ? (th ? `15 ห้าง-ช่องทางของมุมมอง 1000 มล. ช่วง 12 เดือน (${SZ} มล. ใช้เกณฑ์เดียวกัน)` : `the 15 lanes of the 1000 ml view over 12 months (the same cut-offs are used for ${SZ} ml)`) : (th ? '15 ห้าง-ช่องทางช่วง 12 เดือน' : 'the 15 lanes over 12 months');
  f.ver = VER || '–'; f.sz = SZ;
  const os = S.malee_other_sizes || {}, ok = Object.keys(os).map(Number).sort((a, b) => a - b);
  const pk = z => os[z].packs.map(x => /x\s*(\d+)/i.test(x) ? (th ? 'แพ็ก ' : 'x') + x.match(/x\s*(\d+)/i)[1] : (th ? 'ขวดเดี่ยว' : 'single')).filter((v, i, a) => a.indexOf(v) === i).join(th ? ' และ ' : ' and ');
  const fl = z => Object.entries(os[z].flavor).map(([a, n]) => `${a}${Object.keys(os[z].flavor).length > 1 ? ' ' + n : ''}`).join(', ');
  f.otherSizes = ok.length ? (th ? `มะลิโคโค่ขนาดอื่นในไฟล์ไม่อยู่ในมุมมองนี้: ` + ok.map(z => `${z} มล. (${os[z].rows} แถว เกิดขึ้นจริง ${os[z].actual} แถว; ${pk(z)}; Flavor = ${fl(z)})`).join(' และ ')
    : `Other Malee Coco sizes in the file are not in this view: ` + ok.map(z => `${z} ml (${os[z].rows} ${os[z].rows === 1 ? 'row' : 'rows'}, ${os[z].actual} Actual; ${pk(z)}; Flavor = ${fl(z)})`).join(' and ') + '.') : '';
  return f;
}

wire(); refresh();
window.__cocoState = st;
})();
