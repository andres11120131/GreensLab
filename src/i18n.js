// Spanish translation for Green's Lab.
// tr() looks a string up in the dictionary (src/i18n-es.js): first as is, then with every number replaced by '#'
// (the numbers are put back in order; '#2' in a translation picks the second number). A MutationObserver translates
// everything rendered in the page (text, title, aria-label, placeholder); jsPDF and autoTable are patched so PDFs follow.
import { ES, ES_RX } from './i18n-es.js';
import { loadFonts, embedFonts, hasGlyph } from './pdfa.js';
export { hasGlyph };
export let LANG = (() => { try { const s = localStorage.getItem('greenmill.lang'); if (s) return s } catch (e) { } return /^es\b/i.test(navigator.language || '') ? 'es' : 'en' })();
export const isES = () => LANG === 'es';
const D = new Map(Object.entries(ES));
const NUM = /[-−]?\d[\d,]*(?:\.\d+)?/g;
let MISS = null; try { if (localStorage.getItem('greenmill.debug')) { MISS = new Set(); window.__miss = MISS } } catch (e) { }
function one(core, legacy) {
  let v = D.get(core); if (v != null) return v;
  if (/\d/.test(core)) {
    const nums = []; const key = core.replace(NUM, x => { nums.push(x); return '#' });
    v = D.get(key); if (v != null) { let i = 0; return v.replace(/#(\d)?/g, (_, k) => k ? nums[k - 1] : nums[i++]) }
  }
  if (legacy) return null;
  // PDFs with the embedded font keep Unicode; the dictionary was built from the older Latin-1 PDF text, so try that form too
  if (/[^\x00-\xff]|[²³]/.test(core)) { for (const k of LEG) { const v = one(k(core), true); if (v != null) return v } }
  for (const [rx, f] of ES_RX) { const m = core.match(rx); if (m) { const v = typeof f === 'function' ? f(m, tr) : core.replace(rx, f); if (v != null) return v } }
  return null;
}
const LMAP = { '²': '2', '³': '3', '–': '-', '—': '-', '−': '-', '’': "'", '‘': "'", '“': '"', '”': '"', '≤': '<=', '≥': '>=', '→': '->', '≈': '~', '₃': '3', '₂': '2', '…': '...', '′': "'", '″': '"' };
const LEG = [s => s.replace(/[^\x00-\xff]|[²³]/g, c => LMAP[c] ?? (c === 'Ω' ? 'Omega' : c)), s => s.replace(/[^\x00-\xff]|[²³]/g, c => LMAP[c] ?? '')];
let PAUSE = 0;
// run fn with translation off (the GA drawing stays in English, like its DXF)
export function noTr(fn) { PAUSE++; try { return fn() } finally { PAUSE-- } }
export function tr(s, quiet) {
  if (LANG !== 'es' || PAUSE || s == null) return s;
  if (Array.isArray(s)) return s.map(x => tr(x, quiet));
  if (typeof s !== 'string') return s;
  const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2]; if (!core || !/[A-Za-z]/.test(core)) return s;
  const v = one(core); if (v == null) { if (MISS && !quiet) MISS.add(core.replace(NUM, '#')); return s }
  return m[1] + v + m[3];
}
export const t = tr;
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE']);
const ATTR = ['title', 'aria-label', 'placeholder'];
function trNode(n) {
  if (n.nodeType === 3) { const p = n.parentNode; if (!p || SKIP.has(p.nodeName) || (p.closest && p.closest('.notr'))) return; const v = tr(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return }
  if (n.nodeType !== 1 || SKIP.has(n.nodeName) || n.classList.contains('notr')) return;
  for (const a of ATTR) { const o = n.getAttribute(a); if (o) { const v = tr(o); if (v !== o) n.setAttribute(a, v) } }
  for (let c = n.firstChild; c; c = c.nextSibling) trNode(c);
}
export function startDom() {
  if (LANG !== 'es') return; document.documentElement.lang = 'es'; trNode(document.body);
  new MutationObserver(ms => { for (const m of ms) { if (m.type === 'childList') m.addedNodes.forEach(trNode); else if (m.type === 'characterData') trNode(m.target); else if (m.type === 'attributes') { const o = m.target.getAttribute(m.attributeName); if (o) { const v = tr(o); if (v !== o) m.target.setAttribute(m.attributeName, v) } } } })
    .observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
}
export function setLang(l) { try { localStorage.setItem('greenmill.lang', l) } catch (e) { } location.reload() }
// PDFs: translate what jsPDF draws and measures
let TTF = null;
export const hasTTF = () => !!TTF;
export async function pdfTr(mod) {
  if (mod.__gl) return mod;
  try { TTF = await loadFonts() } catch (e) { console.error('PDF fonts', e); TTF = null }
  const J0 = mod.jsPDF, A = J0.API;
  if (!A.__gl) { A.__gl = true; const o = A.splitTextToSize; if (typeof o === 'function') A.splitTextToSize = function (s, ...a) { return o.call(this, LANG === 'es' ? tr(s) : s, ...a) } }
  // core methods live on each document, so wrap them per instance
  function J(...args) {
    const d = new J0(...args);
    if (TTF) embedFonts(d, TTF);
    if (LANG === 'es') for (const [k, q] of [['text', 0], ['getTextWidth', 1], ['getStringUnitWidth', 1]]) { const o = d[k]; if (typeof o === 'function') d[k] = function (s, ...a) { return o.call(this, tr(s, q), ...a) } }
    return d;
  }
  Object.assign(J, J0); J.API = A; J.prototype = J0.prototype;
  return { ...mod, jsPDF: J, default: J, __gl: true };
}
export function atTr(mod) {
  const f = mod.default; if (f.__gl) return mod;
  const cell = c => c && typeof c === 'object' && !Array.isArray(c) ? ('content' in c ? { ...c, content: tr(String(c.content)) } : c) : typeof c === 'string' ? tr(c) : c;
  const rows = r => r && r.map(x => Array.isArray(x) ? x.map(cell) : x);
  const g = (doc, o) => f(doc, LANG === 'es' ? { ...o, head: rows(o.head), body: rows(o.body), foot: rows(o.foot) } : o); g.__gl = true;
  return { ...mod, default: g };
}
