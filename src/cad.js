// CAD writers for Green's Lab: STEP (AP214, exact B-rep), binary STL and DXF (R12).
// Parts, in inches:
//  {name,kind:'rev',O,A,R,prof}  solid of revolution of a closed (r,z) profile about axis A through O; R is the r direction at angle 0.
//     prof: [[r,z,seg],...] closed; seg describes the edge to the next vertex: undefined = line, {zc,a,b,rc} = elliptic arc centred at (rc, zc), rc = 0 on the axis (rc > 0: knuckle circles, a = b)
//     with radial semi-axis a and axial semi-axis b. Edges lying on the axis produce no face.
//  {name,kind:'box',O,X,Y,Z,L:[lx,ly,lz]}  box centred at O with unit axes X,Y,Z.
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>{const l=Math.hypot(...a)||1;return mul(a,1/l)};
const P=(p,r,z,ang=0)=>{const c=Math.cos(ang),s=Math.sin(ang),T=cross(p.A,p.R);return add(add(p.O,mul(p.A,z)),add(mul(p.R,r*c),mul(T,r*s)))};
const onAx=v=>Math.abs(v[0])<1e-9;
// sample the profile as a polyline (for STL and DXF)
export function profPts(p,n=24){const out=[];const pr=p.prof;for(let i=0;i<pr.length;i++){const[a0,z0,sg]=pr[i],[a1,z1]=pr[(i+1)%pr.length];
 if(sg&&sg.a){const t0=Math.atan2((z0-sg.zc)/sg.b,(a0-(sg.rc||0))/sg.a),t1=Math.atan2((z1-sg.zc)/sg.b,(a1-(sg.rc||0))/sg.a);for(let k=0;k<n;k++){const t=t0+(t1-t0)*k/n;out.push([(sg.rc||0)+sg.a*Math.cos(t),sg.zc+sg.b*Math.sin(t)])}}
 else out.push([a0,z0])}return out}

// ---------- STEP ----------
const f=v=>{const s=(Math.abs(v)<1e-12?0:v).toFixed(6);return s.includes('.')?s:s+'.'};
export function toSTEP(parts,name='Vessel'){let id=0;const L=[];const e=t=>{L.push(`#${++id}=${t};`);return'#'+id};
 const pt=v=>e(`CARTESIAN_POINT('',(${v.map(f).join(',')}))`),dr=v=>e(`DIRECTION('',(${norm(v).map(f).join(',')}))`);
 const ax=(o,z,x)=>e(`AXIS2_PLACEMENT_3D('',${pt(o)},${dr(z)},${dr(x)})`);
 const vtx=v=>e(`VERTEX_POINT('',${pt(v)})`);
 const line=(a,b)=>{const d=sub(b,a),l=Math.hypot(...d);return e(`LINE('',${pt(a)},${e(`VECTOR('',${dr(d)},${f(l)})`)})`)};
 const ec=(v1,v2,c,s=true)=>e(`EDGE_CURVE('',${v1},${v2},${c},${s?'.T.':'.F.'})`);
 const oe=(ed,o)=>e(`ORIENTED_EDGE('',*,*,${ed},${o?'.T.':'.F.'})`);
 const face=(loops,surf,ss)=>e(`ADVANCED_FACE('',(${loops.map((l,i)=>e(`${i?'FACE_BOUND':'FACE_OUTER_BOUND'}('',${e(`EDGE_LOOP('',(${l.join(',')}))`)},.T.)`)).join(',')}),${surf},${ss?'.T.':'.F.'})`);
 const solids=[];
 for(const p of parts){const faces=[];
  if(p.kind==='rev'){// an elliptic arc reaching the axis is split: ellipse to 1 % of its radius, then a short cone to the pole (kernels reject the degenerate revolved ellipse)
   const pr=[];p.prof.forEach((v,i)=>{const nx=p.prof[(i+1)%p.prof.length],sg=v[2];if(sg&&sg.a&&nx[0]<1e-9){const t=Math.acos(0.01),zz=sg.zc+sg.b*Math.sin(t)*Math.sign(nx[1]-sg.zc||1);pr.push([v[0],v[1],sg],[sg.a*0.01,zz])}else if(sg&&sg.a&&v[0]<1e-9){const t=Math.acos(0.01),zz=sg.zc+sg.b*Math.sin(t)*Math.sign(v[1]-sg.zc||1);pr.push([v[0],v[1]],[sg.a*0.01,zz,sg])}else pr.push(v)});
   const n=pr.length,T=cross(p.A,p.R),V=[],C=[];
   for(let i=0;i<n;i++){const[r,z]=pr[i];V.push(vtx(P(p,r,z)));C.push(r>1e-9?ec(V[i],V[i],e(`CIRCLE('',${ax(add(p.O,mul(p.A,z)),p.A,p.R)},${f(r)})`)):null)}
   // signed area to know which side is inside (CCW in (r,z) => interior on the left)
   let ar=0;for(let i=0;i<n;i++){const[a,b]=pr[i],[c,d]=pr[(i+1)%n];ar+=a*d-c*b}const ccw=ar>0;
   for(let i=0;i<n;i++){const j=(i+1)%n,[r0,z0,sg]=pr[i],[r1,z1]=pr[j];if(r0<1e-9&&r1<1e-9)continue;
    let curve,surf,nat;const mid=sg&&sg.a?null:[(r0+r1)/2,(z0+z1)/2];
    // outward normal in the (r,z) plane: right of travel for a CCW profile
    let tr,tz,mr,mz;if(sg&&sg.a){const t0=Math.atan2((z0-sg.zc)/sg.b,(r0-(sg.rc||0))/sg.a),t1=Math.atan2((z1-sg.zc)/sg.b,(r1-(sg.rc||0))/sg.a),tm=(t0+t1)/2;mr=(sg.rc||0)+sg.a*Math.cos(tm);mz=sg.zc+sg.b*Math.sin(tm);const s=t1>t0?1:-1;tr=-sg.a*Math.sin(tm)*s;tz=sg.b*Math.cos(tm)*s}else{mr=mid[0];mz=mid[1];tr=r1-r0;tz=z1-z0}
    const out=ccw?[tz,-tr]:[-tz,tr];// (nr,nz)
    if(sg&&sg.a){const c0=add(add(p.O,mul(p.A,sg.zc)),mul(p.R,sg.rc||0)),N=cross(p.R,p.A);curve=e(`ELLIPSE('',${ax(c0,N,p.R)},${f(sg.a)},${f(sg.b)})`);
     // ellipse runs a·cos t·R + b·sin t·A; same_sense when the edge runs with increasing t
     const t0=Math.atan2((z0-sg.zc)/sg.b,(r0-(sg.rc||0))/sg.a),t1=Math.atan2((z1-sg.zc)/sg.b,(r1-(sg.rc||0))/sg.a);const seam=ec(V[i],V[j],curve,t1>t0);
     surf=e(`SURFACE_OF_REVOLUTION('',${curve},${e(`AXIS1_PLACEMENT('',${pt(p.O)},${dr(p.A)})`)})`);
     // natural normal = dσ/du × dσ/dv (u: rotation about A, v: ellipse parameter t). At angle 0: dσ/du = r·T, dσ/dv = −a sin t R + b cos t A
     const tm=(t0+t1)/2,du=mul(T,mr),dv=add(mul(p.R,-sg.a*Math.sin(tm)),mul(p.A,sg.b*Math.cos(tm)));nat=cross(du,dv);
     faces.push({seam,surf,nat,i,j,out,r0,r1})}
    else{const seam=ec(V[i],V[j],line(P(p,r0,z0),P(p,r1,z1)));
     if(Math.abs(r1-r0)<1e-9){surf=e(`CYLINDRICAL_SURFACE('',${ax(p.O,p.A,p.R)},${f(r0)})`);nat=p.R}// cylinder normal points away from the axis
     else if(Math.abs(z1-z0)<1e-9){const nz=out[1]>0?p.A:mul(p.A,-1);surf=e(`PLANE('',${ax(add(p.O,mul(p.A,z0)),nz,p.R)})`);nat=nz}
     else{// cone through the two circles
      const ang=Math.atan2(r1-r0,z1-z0),zA=z0-r0/Math.tan(ang)||0,apex=add(p.O,mul(p.A,z0)),semi=Math.abs(Math.atan((r1-r0)/(z1-z0)));
      const dirA=(z1-z0)*(r1-r0)>0?p.A:mul(p.A,-1),base=r0<r1?[r0,z0]:[r1,z1];surf=e(`CONICAL_SURFACE('',${ax(add(p.O,mul(p.A,base[1])),dirA,p.R)},${f(base[0])},${f(semi)})`);
      nat=add(mul(p.R,Math.cos(semi)),mul(dirA,-Math.sin(semi)));void zA;void apex}
     faces.push({seam,surf,nat,i,j,out,r0,r1})}}
   const fl=[];for(const F of faces){const want=add(mul(p.R,F.out[0]),mul(p.A,F.out[1])),ss=dot(F.nat,want)>0;
    // loop: circle at start, seam, circle at end reversed, seam reversed. Each circle is used once in each direction by its two faces.
    const lp=[];if(C[F.i])lp.push(oe(C[F.i],true));lp.push(oe(F.seam,true));if(C[F.j])lp.push(oe(C[F.j],false));lp.push(oe(F.seam,false));
    fl.push(face([lp],F.surf,ss))}
   solids.push([p.name,fl])}
  else if(p.kind==='prism'){// polygon in the plane (X,Y) through O, extruded ±t/2 along Z = X × Y
   const Z=norm(cross(p.X,p.Y)),h=p.t/2,pt3=(q,sg)=>add(add(p.O,add(mul(p.X,q[0]),mul(p.Y,q[1]))),mul(Z,sg*h));let poly=p.poly.slice(),ar=0;
   for(let i=0;i<poly.length;i++){const[a,b]=poly[i],[c,d]=poly[(i+1)%poly.length];ar+=a*d-c*b}if(ar<0)poly=poly.reverse();const n=poly.length;
   const vt=poly.map(q=>vtx(pt3(q,1))),vb=poly.map(q=>vtx(pt3(q,-1)));
   const et=poly.map((q,i)=>ec(vt[i],vt[(i+1)%n],line(pt3(q,1),pt3(poly[(i+1)%n],1)))),eb=poly.map((q,i)=>ec(vb[i],vb[(i+1)%n],line(pt3(q,-1),pt3(poly[(i+1)%n],-1)))),ev=poly.map((q,i)=>ec(vb[i],vt[i],line(pt3(q,-1),pt3(q,1))));
   const fs=[face([et.map(x=>oe(x,true))],e(`PLANE('',${ax(add(p.O,mul(Z,h)),Z,p.X)})`),true),face([eb.slice().reverse().map(x=>oe(x,false))],e(`PLANE('',${ax(add(p.O,mul(Z,-h)),mul(Z,-1),p.X)})`),true)];
   for(let i=0;i<n;i++){const j=(i+1)%n,d=sub(pt3(poly[j],1),pt3(poly[i],1)),nrm=norm(cross(d,Z));fs.push(face([[oe(eb[i],true),oe(ev[j],true),oe(et[i],false),oe(ev[i],false)]],e(`PLANE('',${ax(pt3(poly[i],0),nrm,norm(d))})`),true))}
   solids.push([p.name,fs])}
  else if(p.kind==='box'){const h=mul(p.L,.5),c=(sx,sy,sz)=>add(p.O,add(add(mul(p.X,sx*h[0]),mul(p.Y,sy*h[1])),mul(p.Z,sz*h[2])));
   const vs={};for(const sx of[-1,1])for(const sy of[-1,1])for(const sz of[-1,1])vs[[sx,sy,sz]]=vtx(c(sx,sy,sz));
   const E={},edge=(a,b)=>{const k=a+'|'+b,k2=b+'|'+a;if(E[k])return[E[k],true];if(E[k2])return[E[k2],false];E[k]=ec(vs[a],vs[b],line(c(...a),c(...b)));return[E[k],true]};
   const fs=[];// each face: outward axis and CCW corner order seen from outside
   const sides=[[p.X,0,1],[p.Y,1,1],[p.Z,2,1],[p.X,0,-1],[p.Y,1,-1],[p.Z,2,-1]];
   for(const[n,ax_,sg]of sides){const others=[0,1,2].filter(k=>k!==ax_),a=others[0],b=others[1];
    let corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>{const k=[0,0,0];k[ax_]=sg;k[a]=u;k[b]=v;return k});
    const axes=[p.X,p.Y,p.Z],nrm=mul(axes[ax_],sg);if(dot(cross(axes[a],axes[b]),nrm)<0)corners=corners.reverse();
    const lp=corners.map((k,i)=>{const[ed,o]=edge(k,corners[(i+1)%4]);return oe(ed,o)});
    const ctr=add(p.O,mul(nrm,h[ax_]));fs.push(face([lp],e(`PLANE('',${ax(ctr,nrm,axes[a])})`),true))}
   solids.push([p.name,fs])}}
 const ctx=e(`(GEOMETRIC_REPRESENTATION_CONTEXT(3) GLOBAL_UNCERTAINTY_ASSIGNED_CONTEXT((#UNC)) GLOBAL_UNIT_ASSIGNED_CONTEXT((#LEN,#ANG,#SR)) REPRESENTATION_CONTEXT('',''))`);
 const items=solids.map(([nm,fs])=>e(`MANIFOLD_SOLID_BREP('${nm.replace(/'/g,'')}',${e(`CLOSED_SHELL('',(${fs.join(',')}))`)})`));
 const origin=ax([0,0,0],[0,0,1],[1,0,0]);
 const rep=e(`ADVANCED_BREP_SHAPE_REPRESENTATION('',(${[origin,...items].join(',')}),${ctx})`);
 // product structure
 const app=e(`APPLICATION_CONTEXT('automotive design')`);e(`APPLICATION_PROTOCOL_DEFINITION('international standard','automotive_design',2000,${app})`);
 const pc=e(`PRODUCT_CONTEXT('',${app},'mechanical')`),prod=e(`PRODUCT('${name}','${name}','',(${pc}))`);
 const pdf=e(`PRODUCT_DEFINITION_FORMATION('','',${prod})`),pdc=e(`PRODUCT_DEFINITION_CONTEXT('part definition',${app},'design')`),pd=e(`PRODUCT_DEFINITION('design','',${pdf},${pdc})`);
 const pds=e(`PRODUCT_DEFINITION_SHAPE('','',${pd})`);e(`SHAPE_DEFINITION_REPRESENTATION(${pds},${rep})`);
 e(`PRODUCT_RELATED_PRODUCT_CATEGORY('part','',(${prod}))`);
 let txt=L.join('\n');
 // units: inch, radian, steradian
 const nx=id;const LEN=`#${nx+1}`,ANG=`#${nx+3}`,SR=`#${nx+4}`,UNC=`#${nx+5}`;
 txt=txt.replace('#LEN',LEN).replace('#ANG',ANG).replace('#SR',SR).replace('#UNC',UNC);
 txt+=`\n#${nx+1}=(CONVERSION_BASED_UNIT('INCH',#${nx+6}) LENGTH_UNIT() NAMED_UNIT(#${nx+7}));\n#${nx+2}=(LENGTH_UNIT() NAMED_UNIT(*) SI_UNIT(.MILLI.,.METRE.));\n#${nx+3}=(NAMED_UNIT(*) PLANE_ANGLE_UNIT() SI_UNIT($,.RADIAN.));\n#${nx+4}=(NAMED_UNIT(*) SI_UNIT($,.STERADIAN.) SOLID_ANGLE_UNIT());\n#${nx+5}=UNCERTAINTY_MEASURE_WITH_UNIT(LENGTH_MEASURE(0.0001),#${nx+1},'distance_accuracy_value','');\n#${nx+6}=LENGTH_MEASURE_WITH_UNIT(LENGTH_MEASURE(25.4),#${nx+2});\n#${nx+7}=DIMENSIONAL_EXPONENTS(1.,0.,0.,0.,0.,0.,0.);`;
 const now=new Date().toISOString().slice(0,19);
 return `ISO-10303-21;\nHEADER;\nFILE_DESCRIPTION(('${name}'),'2;1');\nFILE_NAME('${name}.step','${now}',(''),(''),'Greens Lab','Greens Lab','');\nFILE_SCHEMA(('AUTOMOTIVE_DESIGN { 1 0 10303 214 1 1 1 1 }'));\nENDSEC;\nDATA;\n${txt}\nENDSEC;\nEND-ISO-10303-21;\n`}

// ---------- STL (binary) ----------
export function toSTL(parts,seg=72){const tris=[];
 for(const p of parts){if(p.kind==='rev'){const pts=profPts(p),n=pts.length;let ar=0;for(let i=0;i<n;i++){const[a,b]=pts[i],[c,d]=pts[(i+1)%n];ar+=a*d-c*b}const s=ar>0?1:-1;
   for(let i=0;i<n;i++){const q0=pts[i],q1=pts[(i+1)%n];for(let k=0;k<seg;k++){const a0=2*Math.PI*k/seg,a1=2*Math.PI*(k+1)/seg;
    const A=P(p,q0[0],q0[1],a0),B=P(p,q1[0],q1[1],a0),C=P(p,q1[0],q1[1],a1),D=P(p,q0[0],q0[1],a1);
    if(s>0){tris.push([A,D,C],[A,C,B])}else{tris.push([A,C,D],[A,B,C])}}}}
  else if(p.kind==='prism'){const Z=norm(cross(p.X,p.Y)),h=p.t/2,pt3=(q,sg)=>add(add(p.O,add(mul(p.X,q[0]),mul(p.Y,q[1]))),mul(Z,sg*h));let poly=p.poly.slice(),ar=0;
   for(let i=0;i<poly.length;i++){const[a,b]=poly[i],[c,d]=poly[(i+1)%poly.length];ar+=a*d-c*b}if(ar<0)poly=poly.reverse();
   const ears=[],idx=poly.map((_,i)=>i),cr=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]),inT=(p0,a,b,c)=>cr(a,b,p0)>=0&&cr(b,c,p0)>=0&&cr(c,a,p0)>=0;
   let guard=0;while(idx.length>3&&guard++<5000){let cut=false;for(let k=0;k<idx.length;k++){const i0=idx[(k+idx.length-1)%idx.length],i1=idx[k],i2=idx[(k+1)%idx.length],A=poly[i0],B=poly[i1],C=poly[i2];
     if(cr(A,B,C)<=1e-12)continue;if(idx.some(m=>m!==i0&&m!==i1&&m!==i2&&inT(poly[m],A,B,C)))continue;ears.push([i0,i1,i2]);idx.splice(k,1);cut=true;break}if(!cut)break}
   if(idx.length===3)ears.push(idx.slice());
   for(const[a,b,c]of ears){tris.push([pt3(poly[a],1),pt3(poly[b],1),pt3(poly[c],1)],[pt3(poly[a],-1),pt3(poly[c],-1),pt3(poly[b],-1)])}
   for(let i=0;i<poly.length;i++){const j=(i+1)%poly.length,a0=pt3(poly[i],-1),a1=pt3(poly[j],-1),b1=pt3(poly[j],1),b0=pt3(poly[i],1);tris.push([a0,a1,b1],[a0,b1,b0])}}
  else{const h=mul(p.L,.5),c=(x,y,z)=>add(p.O,add(add(mul(p.X,x*h[0]),mul(p.Y,y*h[1])),mul(p.Z,z*h[2])));
   const q=[[[-1,-1,-1],[-1,1,-1],[1,1,-1],[1,-1,-1]],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]],[[-1,1,-1],[-1,1,1],[1,1,1],[1,1,-1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]]];
   const flip=dot(cross(p.X,p.Y),p.Z)<0;for(const fq of q){const v=fq.map(k=>c(...k));if(flip)tris.push([v[0],v[2],v[1]],[v[0],v[3],v[2]]);else tris.push([v[0],v[1],v[2]],[v[0],v[2],v[3]])}}}
 const buf=new ArrayBuffer(84+tris.length*50),dv=new DataView(buf),hdr="Green's Lab vessel, units: inch";for(let i=0;i<80;i++)dv.setUint8(i,i<hdr.length?hdr.charCodeAt(i):32);dv.setUint32(80,tris.length,true);
 let o=84;for(const[a,b,c]of tris){const n=norm(cross(sub(b,a),sub(c,a)));for(const v of[n,a,b,c]){for(const x of v){dv.setFloat32(o,x,true);o+=4}}dv.setUint16(o,0,true);o+=2}
 return buf}

// ---------- DXF (R12, front view: x across, z up) ----------
export function toDXF(parts,notes=[],texts=[]){const E=[];const ln=(l,a,b)=>E.push(`0\nLINE\n8\n${l}\n10\n${f(a[0])}\n20\n${f(a[1])}\n30\n0.0\n11\n${f(b[0])}\n21\n${f(b[1])}\n31\n0.0`);
 const pl=(l,pts,closed=true)=>{E.push(`0\nPOLYLINE\n8\n${l}\n66\n1\n70\n${closed?1:0}`);pts.forEach(q=>E.push(`0\nVERTEX\n8\n${l}\n10\n${f(q[0])}\n20\n${f(q[1])}\n30\n0.0`));E.push(`0\nSEQEND\n8\n${l}`)};
 const tx=(l,q,h,s,al=0)=>E.push(`0\nTEXT\n8\n${l}\n10\n${f(q[0])}\n20\n${f(q[1])}\n30\n0.0\n40\n${f(h)}\n1\n${String(s).replace(/[^\x20-\x7e]/g,c=>({'°':'%%d','±':'%%p','Ø':'%%c','×':'x','½':'1/2','¼':'1/4','¾':'3/4','²':'2','³':'3','·':'-','–':'-','—':'-','₃':'3'})[c]||'?')}${al?`\n72\n${al}\n11\n${f(q[0])}\n21\n${f(q[1])}\n31\n0.0`:''}`);
 const prj=v=>[v[0],v[2]];
 for(const p of parts){const lay=p.layer||'VESSEL';
  if(p.kind==='rev'){const B=norm([p.A[2]?0:p.R[0]||0,0,0]);void B;
   // silhouette in the x-z plane: profile mirrored about the axis, using the in-plane radial direction
   let rd=sub(p.R,mul([0,1,0],dot(p.R,[0,1,0])));if(Math.hypot(...rd)<1e-6)rd=cross(p.A,[0,1,0]);rd=norm(rd);
   const pts=profPts(p,16),side=s=>pts.map(([r,z])=>prj(add(add(p.O,mul(p.A,z)),mul(rd,s*r))));
   if(Math.abs(dot(p.A,[0,1,0]))>0.99){// axis toward the viewer: circles
    const rs=[...new Set(pts.map(q=>+q[0].toFixed(4)))].filter(r=>r>0);const c=prj(p.O);rs.forEach(r=>E.push(`0\nCIRCLE\n8\n${lay}\n10\n${f(c[0])}\n20\n${f(c[1])}\n30\n0.0\n40\n${f(r)}`))}
   else{pl(lay,side(1));pl(lay,side(-1))}
   if(p.cl){const a=prj(add(p.O,mul(p.A,p.cl[0]))),b=prj(add(p.O,mul(p.A,p.cl[1])));ln('CENTER',a,b)}}
  else if(p.kind==='prism'){const Z=norm(cross(p.X,p.Y)),h=p.t/2,pt3=(q,sg)=>add(add(p.O,add(mul(p.X,q[0]),mul(p.Y,q[1]))),mul(Z,sg*h));
   if(Math.abs(dot(Z,[0,1,0]))>0.99)pl(lay,p.poly.map(q=>prj(pt3(q,0))));else{const cs=[...p.poly.map(q=>prj(pt3(q,1))),...p.poly.map(q=>prj(pt3(q,-1)))],xs=cs.map(q=>q[0]),zs=cs.map(q=>q[1]);pl(lay,[[Math.min(...xs),Math.min(...zs)],[Math.max(...xs),Math.min(...zs)],[Math.max(...xs),Math.max(...zs)],[Math.min(...xs),Math.max(...zs)]])}}
  else{const h=mul(p.L,.5),c=(x,y,z)=>prj(add(p.O,add(add(mul(p.X,x*h[0]),mul(p.Y,y*h[1])),mul(p.Z,z*h[2]))));
   const cs=[];for(const x of[-1,1])for(const y of[-1,1])for(const z of[-1,1])cs.push(c(x,y,z));
   const xs=cs.map(q=>q[0]),zs=cs.map(q=>q[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);pl(lay,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]])}}
 texts.forEach(t=>tx(t.layer||'TEXT',t.at,t.h||2,t.s,t.al||0));
 let y=notes.y??-40;notes.forEach(s=>{tx('TEXT',[notes.x??0,y],1.5,s);y-=2.6});
 const layers=[['VESSEL',7],['NOZZLES',5],['SUPPORTS',3],['CENTER',1],['TEXT',2],['DIMS',4],['LEVELS',6]];
 const tbl=`0\nSECTION\n2\nTABLES\n0\nTABLE\n2\nLTYPE\n70\n2\n0\nLTYPE\n2\nCONTINUOUS\n70\n0\n3\nSolid line\n72\n65\n73\n0\n40\n0.0\n0\nLTYPE\n2\nCENTER\n70\n0\n3\nCenter\n72\n65\n73\n4\n40\n2.0\n49\n1.25\n49\n-0.25\n49\n0.25\n49\n-0.25\n0\nENDTAB\n0\nTABLE\n2\nLAYER\n70\n${layers.length}\n${layers.map(([n,c])=>`0\nLAYER\n2\n${n}\n70\n0\n62\n${c}\n6\n${n==='CENTER'?'CENTER':'CONTINUOUS'}`).join('\n')}\n0\nENDTAB\n0\nENDSEC`;
 return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n1\n0\nENDSEC\n${tbl}\n0\nSECTION\n2\nENTITIES\n${E.join('\n')}\n0\nENDSEC\n0\nEOF\n`}
