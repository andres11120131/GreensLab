// PDF/A-2b for every PDF the app writes.
// 1. Fonts: jsPDF's standard fonts (Helvetica, Symbol) are not embedded, which PDF/A forbids. Every document gets Liberation Sans
//    (SIL OFL 1.1, metric-compatible with Helvetica/Arial, so the layouts do not move) embedded as a TrueType subset, and setFont()
//    is redirected to it. Loaded once, on the first PDF.
// 2. toPDFA(): pdf-lib post-processing of the finished file: XMP metadata with pdfaid:part 2 / conformance B matching the Info
//    dictionary, an sRGB output intent (ICC profile from littleCMS, public domain), a document ID, the Print flag on annotations and
//    the unused standard-font resources that jsPDF always writes removed. Runs before the optional digital signature.
import regU from './assets/fonts/LiberationSans-Regular.ttf?url';
import boldU from './assets/fonts/LiberationSans-Bold.ttf?url';
import itU from './assets/fonts/LiberationSans-Italic.ttf?url';
import biU from './assets/fonts/LiberationSans-BoldItalic.ttf?url';
import iccU from './assets/sRGB.icc?url';
export const FAM = 'LiberationSans';
// code points above U+00FF present in all four Liberation Sans styles (from the font cmaps); anything else is mapped or dropped,
// because a missing glyph would draw .notdef, which PDF/A forbids
const CP = '100-36f,374-375,37a-37e,384-38a,38c,38e-3a1,3a3-3ce,3d0-513,51a-51d,591-5c7,5d0-5ea,5f0-5f4,1d00-1dca,1dfe-1e9b,1e9e,1ea0-1ef9,1f00-1f15,1f18-1f1d,1f20-1f45,1f48-1f4d,1f50-1f57,1f59,1f5b,1f5d,1f5f-1f7d,1f80-1fb4,1fb6-1fc4,1fc6-1fd3,1fd6-1fdb,1fdd-1fef,1ff2-1ff4,1ff6-1ffe,2000-2010,2012-2022,2026,202a-2030,2032-2034,2039-203a,203c,203e,2044,205e,206a-206f,2074-2079,207f-2089,2090-2094,20a0-20b5,20bf,20f0,2105,2113,2116-2117,2122,2126,212e,214d-214e,2153-2154,215b-215e,2184,2190-2195,21a8,21d4,2202,2206,220f,2211-2212,2215,2219-221a,221e-221f,2229,222b,2248,2260-2262,2264-2265,2302,2310,2320-2321,2500,2502,250c,2510,2514,2518,251c,2524,252c,2534,253c,2550-256c,2580,2584,2588,258c,2590-2593,25a0-25a1,25aa-25ac,25b2,25ba,25bc,25c4,25ca-25cc,25cf-25d9,25e6,263a-263c,263f-2647,2660,2663,2665-2666,2669-266c,266f,2c60-2c6d,2c71-2c77,2e17,a717-a721,a788-a78c,fb01-fb02,fb1d-fb36,fb38-fb3c,fb3e,fb40-fb41,fb43-fb44,fb46-fb4f,fe20-fe23,fffc'.split(',').map(r => r.split('-').map(h => parseInt(h, 16)));
export const hasGlyph = ch => { const c = ch.codePointAt(0); if (c <= 0xff) return true; for (const [a, b = a] of CP) if (c >= a && c <= b) return true; return false };
const FILES = [['normal', regU], ['bold', boldU], ['italic', itU], ['bolditalic', biU]];
let FONTS = null;
const b64 = buf => { const u = new Uint8Array(buf); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s) };
export async function loadFonts() {
  if (FONTS) return FONTS;
  FONTS = Promise.all(FILES.map(async ([st, u]) => [st, b64(await (await fetch(u)).arrayBuffer())])).catch(e => { FONTS = null; throw e });
  return FONTS;
}
const STY = s => { s = String(s || 'normal').toLowerCase(); const b = /bold/.test(s), i = /italic|oblique/.test(s); return b && i ? 'bolditalic' : b ? 'bold' : i ? 'italic' : 'normal' };
// register the fonts in a new jsPDF document and send every setFont() to them
export function embedFonts(doc, fonts) {
  for (const [st, data] of fonts) { const fn = `${FAM}-${st}.ttf`; doc.addFileToVFS(fn, data); doc.addFont(fn, FAM, st, undefined, 'Identity-H') }
  const set = doc.setFont;
  doc.setFont = function (fam, st, w) { const s = STY(typeof st === 'string' ? st : (w && w >= 600 ? 'bold' : 'normal')); return set.call(this, FAM, s) };
  doc.setFont(FAM, 'normal'); doc.__ttf = true; return doc;
}
const STD = new Set(['Helvetica', 'Helvetica-Bold', 'Helvetica-Oblique', 'Helvetica-BoldOblique', 'Courier', 'Courier-Bold', 'Courier-Oblique', 'Courier-BoldOblique', 'Times-Roman', 'Times-Bold', 'Times-Italic', 'Times-BoldItalic', 'Symbol', 'ZapfDingbats']);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const iso = d => d.toISOString().replace(/\.\d{3}Z$/, '+00:00');
export async function toPDFA(bytes, { title = '', author = '', subject = '', creator = "Green's Lab" } = {}) {
  const L = await import('pdf-lib'), { PDFDocument, PDFName, PDFString, PDFHexString, PDFDict, PDFArray, PDFNumber, PDFRawStream, decodePDFRawStream } = L;
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false }), ctx = pdf.context, now = new Date();
  // unused standard fonts out of the (shared) resource dictionaries
  const used = new Set(), done = new Set(), PS = ['LiberationSans', 'LiberationSans-Bold', 'LiberationSans-Italic', 'LiberationSans-BoldItalic'];
  for (const page of pdf.getPages()) {
    const c = page.node.Contents(); const list = c instanceof PDFArray ? c.asArray().map(x => ctx.lookup(x)) : [c];
    for (const st of list) { if (!st) continue; let data; try { data = st instanceof PDFRawStream ? decodePDFRawStream(st).decode() : st.getContents() } catch (e) { data = st.contents } const s = new TextDecoder('latin1').decode(data); for (const m of s.matchAll(/\/([A-Za-z0-9_.+-]+)\s+[\d.]+\s+Tf/g)) used.add(m[1]) }
    const res = page.node.Resources(); const fd = res && res.lookup(PDFName.of('Font'));
    if (fd instanceof PDFDict) for (const [k, v] of fd.entries()) { const f = ctx.lookup(v); const bf = f && f.lookup(PDFName.of('BaseFont')); const name = bf ? bf.asString().replace(/^\//, '') : ''; if (STD.has(name) && !used.has(k.asString().slice(1))) fd.delete(k) }
    // embedded fonts: subset tag and PostScript name per style (jsPDF names them all after the family), Identity ordering
    if (fd instanceof PDFDict) for (const [k, v] of fd.entries()) {
      const t0 = ctx.lookup(v), n = +(k.asString().match(/\d+$/) || [0])[0] - 15, df = t0 && t0.lookup(PDFName.of('DescendantFonts'));
      if (!(df instanceof PDFArray) || n < 0 || n > 3 || done.has(n)) continue; done.add(n);
      const cf = ctx.lookup(df.get(0)), desc = cf.lookup(PDFName.of('FontDescriptor')), name = `GLAB${'ABCD'[n]}A+${PS[n]}`;
      t0.set(PDFName.of('BaseFont'), PDFName.of(name)); cf.set(PDFName.of('BaseFont'), PDFName.of(name)); if (desc) { desc.set(PDFName.of('FontName'), PDFName.of(name)); if (n >= 2) { desc.set(PDFName.of('ItalicAngle'), PDFNumber.of(-12)); desc.set(PDFName.of('Flags'), PDFNumber.of(32 | 64)) } }
      const si = cf.lookup(PDFName.of('CIDSystemInfo')); if (si instanceof PDFDict) si.set(PDFName.of('Ordering'), PDFString.of('Identity'));
    }
    // annotations: Print flag on, not hidden (PDF/A-2 6.3.2)
    const an = page.node.lookup(PDFName.of('Annots'));
    if (an instanceof PDFArray) an.asArray().forEach(a => { const d = ctx.lookup(a); if (d instanceof PDFDict) { const f = d.lookup(PDFName.of('F')); const v = f instanceof PDFNumber ? f.asNumber() : 0; d.set(PDFName.of('F'), PDFNumber.of((v | 4) & ~2 & ~1 & ~32)) } });
  }
  // Info and XMP with the same values
  const prod = 'jsPDF + pdf-lib (PDF/A-2b)';
  pdf.setTitle(title || 'Document'); pdf.setAuthor(author || ''); pdf.setSubject(subject || ''); pdf.setCreator(creator); pdf.setProducer(prod); pdf.setCreationDate(now); pdf.setModificationDate(now);
  const xmp = `<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>
<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
<rdf:Description rdf:about="" xmlns:pdfaid="http://www.aiim.org/pdfa/ns/id/"><pdfaid:part>2</pdfaid:part><pdfaid:conformance>B</pdfaid:conformance></rdf:Description>
<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:format>application/pdf</dc:format><dc:title><rdf:Alt><rdf:li xml:lang="x-default">${esc(title || 'Document')}</rdf:li></rdf:Alt></dc:title>${author ? `<dc:creator><rdf:Seq><rdf:li>${esc(author)}</rdf:li></rdf:Seq></dc:creator>` : ''}${subject ? `<dc:description><rdf:Alt><rdf:li xml:lang="x-default">${esc(subject)}</rdf:li></rdf:Alt></dc:description>` : ''}</rdf:Description>
<rdf:Description rdf:about="" xmlns:xmp="http://ns.adobe.com/xap/1.0/"><xmp:CreatorTool>${esc(creator)}</xmp:CreatorTool><xmp:CreateDate>${iso(now)}</xmp:CreateDate><xmp:ModifyDate>${iso(now)}</xmp:ModifyDate><xmp:MetadataDate>${iso(now)}</xmp:MetadataDate></rdf:Description>
<rdf:Description rdf:about="" xmlns:pdf="http://ns.adobe.com/pdf/1.3/"><pdf:Producer>${esc(prod)}</pdf:Producer></rdf:Description>
</rdf:RDF></x:xmpmeta>
<?xpacket end="w"?>`;
  const meta = ctx.stream(new TextEncoder().encode(xmp), { Type: 'Metadata', Subtype: 'XML' });
  pdf.catalog.set(PDFName.of('Metadata'), ctx.register(meta));
  const icc = new Uint8Array(await (await fetch(iccU)).arrayBuffer()), prof = ctx.register(ctx.flateStream(icc, { N: 3 }));
  pdf.catalog.set(PDFName.of('OutputIntents'), ctx.obj([ctx.obj({ Type: 'OutputIntent', S: 'GTS_PDFA1', OutputConditionIdentifier: PDFString.of('sRGB IEC61966-2.1'), Info: PDFString.of('sRGB IEC61966-2.1'), RegistryName: PDFString.of('http://www.color.org'), DestOutputProfile: prof })]));
  // document ID
  const rnd = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
  ctx.trailerInfo.ID = ctx.obj([PDFHexString.of(rnd), PDFHexString.of(rnd)]);
  return (await pdf.save({ useObjectStreams: false, updateFieldAppearances: false })).buffer;
}
