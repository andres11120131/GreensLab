// Fused STEP export with OpenCascade (replicad build, LGPL-2.1, loaded on demand).
// Vessel = shell + heads + rings + nozzle necks + flanges + pads, fused, with the internal cavity and the nozzle bores cut.
// Supports are fused into a second body. Model units are inches.
import opencascade from 'replicad-opencascadejs';
import wasmUrl from 'replicad-opencascadejs/wasm?url';
import * as R from 'replicad';
let ready=null;
async function init(){if(!ready)ready=opencascade({locateFile:()=>wasmUrl}).then(oc=>{R.setOC(oc);return oc});return ready}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s];
const near=(a,b)=>Math.abs(a[0]-b[0])<1e-7&&Math.abs(a[1]-b[1])<1e-7;
// closed (r,z) profile -> drawing; elliptic arcs are centred on the axis (zc) with radial semi-axis a and axial semi-axis b
function profDrawing(prof0){// rotate so the closing edge is a straight line
 const k=prof0.findIndex(v=>!(v[2]&&v[2].a));const prof=k<0?prof0:prof0.slice(k+1).concat(prof0.slice(0,k+1));let d=R.draw([prof[0][0],prof[0][1]]);
 for(let i=0;i<prof.length;i++){const[r0,z0,sg]=prof[i],nx=prof[(i+1)%prof.length];if(i===prof.length-1&&near(nx,prof[0])&&!sg)break;
  if(sg&&sg.a){// counter-clockwise when the end angle is larger
   const t0=Math.atan2((z0-sg.zc)/sg.b,r0/sg.a),t1=Math.atan2((nx[1]-sg.zc)/sg.b,nx[0]/sg.a);d=d.ellipseTo([nx[0],nx[1]],sg.a,sg.b,0,false,t1>t0)}
  else if(i<prof.length-1)d=d.lineTo([nx[0],nx[1]])}
 return d.close()}
// Revolve in the canonical frame (axis +Z through the origin), then rotate onto A and move to O.
// Revolving directly about other axes gave heads that failed the STEP round trip.
// Rodrigues rotation of v about unit axis k by angle t
const rotv=(v,k,t)=>{const c=Math.cos(t),sn=Math.sin(t),d=k[0]*v[0]+k[1]*v[1]+k[2]*v[2],x=cross(k,v);return[0,1,2].map(i=>v[i]*c+x[i]*sn+k[i]*d*(1-c))};
function revSolid(p){let s=profDrawing(p.prof).sketchOnPlane('XZ').revolve([0,0,1]);const A=p.A,c=A[2];
 // optional seam direction: turn about Z first so that the seam (local +X) ends up along p.seamR
 if(p.seamR){let v=p.seamR;if(c<-0.999999)v=rotv(v,[1,0,0],-Math.PI);else if(c<0.999999){const ax=[-A[1],A[0],0],l=Math.hypot(ax[0],ax[1]);v=rotv(v,[ax[0]/l,ax[1]/l,0],-Math.acos(c))}const phi=Math.atan2(v[1],v[0])*180/Math.PI;if(Math.abs(phi)>1e-6)s=s.rotate(phi,[0,0,0],[0,0,1])}
 if(c<0.999999){if(c<-0.999999)s=s.rotate(180,[0,0,0],[1,0,0]);else{const ax=[-A[1],A[0],0];s=s.rotate(Math.acos(c)*180/Math.PI,[0,0,0],ax)}}
 return(p.O[0]||p.O[1]||p.O[2])?s.translate(p.O):s}
function prismSolid(p){const Z=cross(p.X,p.Y),pl=new R.Plane(add(p.O,mul(Z,-p.t/2)),p.X,Z);let d=R.draw(p.poly[0]);p.poly.slice(1).forEach(q=>{d=d.lineTo(q)});return d.close().sketchOnPlane(pl).extrude(p.t)}
function boxSolid(p){const h=mul(p.L,.5),c1=[p.O[0]-h[0],p.O[1]-h[1],p.O[2]-h[2]],c2=[p.O[0]+h[0],p.O[1]+h[1],p.O[2]+h[2]];return R.makeBox(c1,c2)}
// Nozzle necks and flanges are made solid and the bore is cut afterwards, and pads overlap the neck:
// this avoids coincident cylindrical faces, which make boolean results invalid.
// An elliptic arc that reaches the axis is split: ellipse to 1 % of its radius, then a short cone to the pole.
// Kernels write the degenerate revolved ellipse at the pole as an invalid face.
function poleSplit(prof){const out=[],n=prof.length;prof.forEach((v,i)=>{const nx=prof[(i+1)%n],sg=v[2];const zz=g=>g.zc+g.b*Math.sqrt(1-1e-4)*Math.sign(((nx[0]<1e-9?nx:v)[1])-g.zc||1);
  if(sg&&sg.a&&nx[0]<1e-9)out.push([v[0],v[1],sg],[sg.a*0.01,zz(sg)]);else if(sg&&sg.a&&v[0]<1e-9)out.push([v[0],v[1]],[sg.a*0.01,zz(sg),sg]);else out.push(v)});return out}
function prep(p){if(p.kind==='rev')p={...p,prof:poleSplit(p.prof)};if(p.kind!=='rev'||p.layer!=='NOZZLES')return p;const rmin=Math.min(...p.prof.map(v=>v[0])),pad=/ pad$/.test(p.name);
 return{...p,prof:p.prof.map(v=>Math.abs(v[0]-rmin)<1e-9?[pad?rmin*0.6:0,v[1],v[2]]:v)}}
const solidOf=p0=>{const p=prep(p0);return p.kind==='rev'?revSolid(p):p.kind==='prism'?prismSolid(p):boxSolid(p)};
// parts: from cadModel; cav: {O,A,R,prof} internal cavity; bores: [{O,d,r,L}]
export async function fusedSTEP(parts,cav,bores,name,unit='inch'){await init();
 const isSup=p=>p.layer==='SUPPORTS';let vessel=null,sup=null;
 for(const p of parts){const s=solidOf(p);if(isSup(p))sup=sup?sup.fuse(s):s;else vessel=vessel?vessel.fuse(s):s}
 vessel=vessel.cut(revSolid({...cav,prof:poleSplit(cav.prof)}));
 for(const b of bores)vessel=vessel.cut(R.makeCylinder(b.r,b.L,b.O,b.d));
 vessel=vessel.simplify?vessel.simplify():vessel;
 const shapes=[{shape:vessel,name:name||'Vessel',color:'#c9d3d6'}];if(sup)shapes.push({shape:sup,name:'Supports',color:'#8a9799'});
 const blob=R.exportSTEP(shapes,{unit,modelUnit:'inch'});return blob.arrayBuffer()}

// ---------- Simulation and 3D printing ----------
// Mesh a shape and weld the vertices by position so that faces share their edge vertices (needed for an indexed, watertight 3MF).
function weldMesh(m,eps){const key=(x,y,z)=>`${Math.round(x/eps)},${Math.round(y/eps)},${Math.round(z/eps)}`,map=new Map(),V=[],remap=new Int32Array(m.vertices.length/3);
 for(let i=0;i<m.vertices.length/3;i++){const x=m.vertices[3*i],y=m.vertices[3*i+1],z=m.vertices[3*i+2],k=key(x,y,z);let j=map.get(k);if(j===undefined){j=V.length/3;map.set(k,j);V.push(x,y,z)}remap[i]=j}
 const T=[];for(let i=0;i<m.triangles.length;i+=3){const a=remap[m.triangles[i]],b=remap[m.triangles[i+1]],c=remap[m.triangles[i+2]];if(a!==b&&b!==c&&a!==c)T.push(a,b,c)}
 return{vertices:V,triangles:T}}
// Open (boundary) and non-manifold edges of an indexed mesh: both must be zero for a watertight print.
export function edgeCheck(T){const E=new Map();for(let i=0;i<T.length;i+=3)for(let k=0;k<3;k++){const a=T[i+k],b=T[i+(k+1)%3],key=a<b?a+'_'+b:b+'_'+a;E.set(key,(E.get(key)||0)+1)}
 let open=0,nm=0;E.forEach(n=>{if(n===1)open++;else if(n>2)nm++});return{open,nonManifold:nm,edges:E.size}}
function meshOf(shape,size){const tol=Math.max(size*4e-4,1e-3);const m=shape.mesh({tolerance:tol,angularTolerance:0.2});return weldMesh(m,tol*1e-2)}
const sizeOf=s=>{const b=s.boundingBox.bounds;return Math.hypot(b[1][0]-b[0][0],b[1][1]-b[0][1],b[1][2]-b[0][2])};
// CFD fluid domain: internal cavity plus each nozzle bore extended past the flange face. ext: [{O,d,r,L}] in inches.
export async function fluidDomain(cav,ext,name,k=1){await init();
 let s=revSolid({...cav,prof:poleSplit(cav.prof)});for(const b of ext)if(b.r>0)s=s.fuse(R.makeCylinder(b.r,b.L,b.O,b.d));
 s=s.simplify?s.simplify():s;
 const step=await R.exportSTEP([{shape:s.clone(),name:name||'Fluid domain',color:'#5fb0c8'}],{unit:k===1?'inch':'mm',modelUnit:'inch'}).arrayBuffer();
 const sc=k===1?s:s.scale(k,[0,0,0]),mesh=meshOf(sc,sizeOf(sc));return{step,mesh,check:edgeCheck(mesh.triangles)}}
// Print model: every part fused into one body (optionally hollow, with nozzle bores), scaled by k (model inches -> print mm), optionally split in two halves lying flat.
export async function printModel(parts,cav,bores,{k,hollow,split}){await init();
 let s=null;for(const p of parts){const q=solidOf(p);s=s?s.fuse(q):q}
 if(hollow){s=s.cut(revSolid({...cav,prof:poleSplit(cav.prof)}));for(const b of bores)if(b.r>0)s=s.cut(R.makeCylinder(b.r,b.L,b.O,b.d))}
 s=s.simplify?s.simplify():s;s=s.scale(k,[0,0,0]);
 const objs=[];
 if(!split)objs.push({name:'Vessel',shape:s});
 else{const L=1e6,a=s.clone().intersect(R.makeBox([-L,0,-L],[L,L,L])),b=s.intersect(R.makeBox([-L,-L,-L],[L,0,L]));
  let A=a.rotate(90,[0,0,0],[1,0,0]),B=b.rotate(-90,[0,0,0],[1,0,0]);
  const ba=A.boundingBox.bounds,bb=B.boundingBox.bounds,gap=10,alongY=ba[1][0]-ba[0][0]>ba[1][1]-ba[0][1];B=B.translate(alongY?[ba[0][0]-bb[0][0],ba[1][1]-bb[0][1]+gap,ba[0][2]-bb[0][2]]:[ba[1][0]-bb[0][0]+gap,ba[0][1]-bb[0][1],ba[0][2]-bb[0][2]]);
  objs.push({name:'Half A',shape:A},{name:'Half B',shape:B})}
 // put the model on the build plate (z = 0) near the origin
 const all=objs.map(o=>o.shape.boundingBox.bounds),mn=[0,1,2].map(i=>Math.min(...all.map(b=>b[0][i])));
 return objs.map(o=>{const sh=o.shape.translate([-mn[0],-mn[1],-mn[2]]),mesh=meshOf(sh,sizeOf(sh)),bx=sh.boundingBox.bounds;return{name:o.name,mesh,check:edgeCheck(mesh.triangles),bounds:bx}})}
