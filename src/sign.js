// Digital signature of a PDF with the user's certificate (PKCS#12 .p12/.pfx), in the browser, nothing leaves the device.
// PAdES-compatible CMS signature (adbe.pkcs7.detached, SHA-256) in an invisible signature field, as Acrobat and pdfsig verify it.
// The PDF is first rewritten by pdf-lib with a signature dictionary whose /Contents is a zero-filled placeholder; the byte ranges
// around the placeholder are signed with node-forge and the signature is written into the placeholder.
import { PDFDocument, PDFName, PDFNumber, PDFHexString, PDFString, PDFArray } from 'pdf-lib';
import forge from 'node-forge';
const PH = '**********', SIG = 16384;
const bin = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return s };
export function readP12(buf, pass) {
  const p12 = forge.pkcs12.pkcs12FromAsn1(forge.asn1.fromDer(bin(new Uint8Array(buf))), false, pass);
  const kb = (p12.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag })[forge.pki.oids.pkcs8ShroudedKeyBag] || [])[0] || (p12.getBags({ bagType: forge.pki.oids.keyBag })[forge.pki.oids.keyBag] || [])[0];
  const certs = (p12.getBags({ bagType: forge.pki.oids.certBag })[forge.pki.oids.certBag] || []).map(b => b.cert).filter(Boolean);
  if (!kb || !certs.length) throw new Error('No private key or certificate in the file');
  const pub = forge.pki.setRsaPublicKey(kb.key.n, kb.key.e), cert = certs.find(c => c.publicKey.n && c.publicKey.n.equals(pub.n)) || certs[0];
  return { key: kb.key, cert, chain: certs, cn: (cert.subject.getField('CN') || {}).value || '' };
}
export async function signPdf(bytes, id, { reason = '', location = '', name = '' } = {}) {
  const pdf = await PDFDocument.load(bytes, { updateMetadata: false }), ctx = pdf.context, page = pdf.getPages()[0];
  const br = PDFArray.withContext(ctx); br.push(PDFNumber.of(0)); br.push(PDFName.of(PH)); br.push(PDFName.of(PH)); br.push(PDFName.of(PH));
  const sig = ctx.obj({ Type: 'Sig', Filter: 'Adobe.PPKLite', SubFilter: 'adbe.pkcs7.detached', ByteRange: br, Contents: PDFHexString.of('0'.repeat(SIG)), Reason: PDFString.of(reason), Location: PDFString.of(location), Name: PDFString.of(name || id.cn), M: PDFString.fromDate(new Date()) });
  const sigRef = ctx.register(sig);
  const w = ctx.obj({ Type: 'Annot', Subtype: 'Widget', FT: 'Sig', Rect: [0, 0, 0, 0], V: sigRef, T: PDFString.of('Signature1'), F: 4, P: page.ref }), wRef = ctx.register(w);
  const annots = page.node.lookup(PDFName.of('Annots')); if (annots instanceof PDFArray) annots.push(wRef); else page.node.set(PDFName.of('Annots'), ctx.obj([wRef]));
  pdf.catalog.set(PDFName.of('AcroForm'), ctx.obj({ SigFlags: 3, Fields: [wRef] }));
  const out = await pdf.save({ useObjectStreams: false }); let s = bin(out);
  const brTxt = `/ByteRange [ 0 /${PH} /${PH} /${PH} ]`, bi = s.indexOf(brTxt); if (bi < 0) throw new Error('Signature placeholder not found');
  const ci = s.indexOf('/Contents <', bi > 0 ? bi - 4000 : 0), c0 = s.indexOf('<', ci), c1 = c0 + SIG + 2;
  const ranges = [0, c0, c1, s.length - c1]; let rt = `/ByteRange [${ranges.join(' ')}]`; rt += ' '.repeat(brTxt.length - rt.length);
  s = s.slice(0, bi) + rt + s.slice(bi + brTxt.length);
  const p7 = forge.pkcs7.createSignedData(); p7.content = forge.util.createBuffer(s.slice(0, c0) + s.slice(c1)); id.chain.forEach(c => p7.addCertificate(c));
  p7.addSigner({ key: id.key, certificate: id.cert, digestAlgorithm: forge.pki.oids.sha256, authenticatedAttributes: [{ type: forge.pki.oids.contentType, value: forge.pki.oids.data }, { type: forge.pki.oids.messageDigest }, { type: forge.pki.oids.signingTime, value: new Date() }] });
  p7.sign({ detached: true }); const hex = forge.util.bytesToHex(forge.asn1.toDer(p7.toAsn1()).getBytes());
  if (hex.length > SIG) throw new Error('Signature larger than the placeholder');
  s = s.slice(0, c0 + 1) + hex + '0'.repeat(SIG - hex.length) + s.slice(c0 + 1 + SIG);
  const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u.buffer;
}
