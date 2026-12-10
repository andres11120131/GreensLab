// Writers for the simulation and 3D-printing exports: binary STL, 3MF (zip, stored) and CSV.
// Meshes are {vertices:[x,y,z,...], triangles:[a,b,c,...]} (indexed, welded).
export function stlBinary(meshes,header='Green\'s Lab'){let n=0;meshes.forEach(m=>n+=m.triangles.length/3);
 const buf=new ArrayBuffer(84+50*n),dv=new DataView(buf),h=new TextEncoder().encode(header.slice(0,79));new Uint8Array(buf,0,80).set(h);dv.setUint32(80,n,true);let o=84;
 for(const m of meshes){const V=m.vertices,T=m.triangles;for(let i=0;i<T.length;i+=3){const a=T[i]*3,b=T[i+1]*3,c=T[i+2]*3;
  const ux=V[b]-V[a],uy=V[b+1]-V[a+1],uz=V[b+2]-V[a+2],vx=V[c]-V[a],vy=V[c+1]-V[a+1],vz=V[c+2]-V[a+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=Math.hypot(nx,ny,nz)||1;
  [nx/l,ny/l,nz/l].forEach((v,k)=>dv.setFloat32(o+4*k,v,true));o+=12;for(const p of[a,b,c]){dv.setFloat32(o,V[p],true);dv.setFloat32(o+4,V[p+1],true);dv.setFloat32(o+8,V[p+2],true);o+=12}o+=2}}
 return buf}
// ---- minimal zip (stored, no compression) ----
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(u8){let c=0xFFFFFFFF;for(let i=0;i<u8.length;i++)c=CRC[(c^u8[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}
export function zipStore(files){// files: [{name, data:Uint8Array}]
 const enc=new TextEncoder(),parts=[],cen=[];let off=0;
 for(const f of files){const nm=enc.encode(f.name),d=f.data,crc=crc32(d),lh=new DataView(new ArrayBuffer(30));
  lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);lh.setUint16(6,0,true);lh.setUint16(8,0,true);lh.setUint16(10,0,true);lh.setUint16(12,0x21,true);lh.setUint32(14,crc,true);lh.setUint32(18,d.length,true);lh.setUint32(22,d.length,true);lh.setUint16(26,nm.length,true);lh.setUint16(28,0,true);
  parts.push(new Uint8Array(lh.buffer),nm,d);
  const ch=new DataView(new ArrayBuffer(46));ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);ch.setUint16(8,0,true);ch.setUint16(10,0,true);ch.setUint16(12,0,true);ch.setUint16(14,0x21,true);ch.setUint32(16,crc,true);ch.setUint32(20,d.length,true);ch.setUint32(24,d.length,true);ch.setUint16(28,nm.length,true);ch.setUint32(42,off,true);
  cen.push(new Uint8Array(ch.buffer),nm);off+=30+nm.length+d.length}
 const csz=cen.reduce((a,b)=>a+b.length,0),end=new DataView(new ArrayBuffer(22));end.setUint32(0,0x06054b50,true);end.setUint16(8,files.length,true);end.setUint16(10,files.length,true);end.setUint32(12,csz,true);end.setUint32(16,off,true);
 const all=[...parts,...cen,new Uint8Array(end.buffer)],tot=all.reduce((a,b)=>a+b.length,0),out=new Uint8Array(tot);let p=0;for(const a of all){out.set(a,p);p+=a.length}return out.buffer}
// 3MF core: one object per mesh, all in millimetres
export function threeMF(objs,title='Vessel'){const x=s=>String(s).replace(/[<>&"]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;'}[c]));const f=v=>(Math.round(v*1e5)/1e5).toString();
 let res='',items='';objs.forEach((o,i)=>{const V=o.mesh.vertices,T=o.mesh.triangles,vs=[],ts=[];for(let k=0;k<V.length;k+=3)vs.push(`<vertex x="${f(V[k])}" y="${f(V[k+1])}" z="${f(V[k+2])}"/>`);for(let k=0;k<T.length;k+=3)ts.push(`<triangle v1="${T[k]}" v2="${T[k+1]}" v3="${T[k+2]}"/>`);
  res+=`<object id="${i+1}" name="${x(o.name)}" type="model"><mesh><vertices>${vs.join('')}</vertices><triangles>${ts.join('')}</triangles></mesh></object>`;items+=`<item objectid="${i+1}"/>`});
 const model=`<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02"><metadata name="Title">${x(title)}</metadata><metadata name="Application">Green's Lab</metadata><resources>${res}</resources><build>${items}</build></model>`;
 const ct=`<?xml version="1.0" encoding="UTF-8"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>`;
 const rels=`<?xml version="1.0" encoding="UTF-8"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>`;
 const e=new TextEncoder();return zipStore([{name:'[Content_Types].xml',data:e.encode(ct)},{name:'_rels/.rels',data:e.encode(rels)},{name:'3D/3dmodel.model',data:e.encode(model)}])}
// CSV from rows of cells
export function csv(rows){const q=v=>{const s=v==null?'':String(v);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};return '﻿'+rows.map(r=>r.map(q).join(',')).join('\r\n')+'\r\n'}
