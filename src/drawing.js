// General-arrangement sheet for Green's Lab: ANSI D (34 × 22 in) with border, title block, revision block,
// elevation and plan/end views at full scale, dimensions, nozzle schedule, design data, notes and a typical nozzle detail.
// Geometry is in model inches (1:1); the sheet frame, tables and text are scaled by N (drawing scale 1:N).
import {profPts} from './cad.js';
const add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a,s)=>[a[0]*s,a[1]*s,a[2]*s],sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a)||1;return mul(a,1/l)};
export const CW=0.62;// estimated text width per character, as a fraction of text height
const SCALES=[1,1.5,2,3,4,6,8,10,12,16,20,24,32,40,48,64];
function hull(P){const p=P.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);if(p.length<3)return p;const c=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];
 for(const q of p){while(lo.length>1&&c(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(const q of p.slice().reverse()){while(up.length>1&&c(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}return lo.slice(0,-1).concat(up.slice(0,-1))}

export function buildSheet(G){const H=G.H,Ri=G.Ri,Ro=G.Ro,TT=G.TT,th=G.th,hb=G.hb??Ri/2+th,projMax=Math.max(8,...G.nz.map(n=>n.reach||0));
 let We,He,Wv2;if(!H){We=2*(Ro+projMax)+40;He=(G.Hleg||0)+TT+2*hb+2*projMax+30;Wv2=2*(Ro+projMax)+30}else{We=TT+2*(hb+projMax)+40;He=2*Ro+24+2*projMax+30;Wv2=2*(Ro+projMax)+30}
 const n0=SCALES.find(n=>(We+Wv2)/n<=21.5&&He/n<=(H?11.5:19.5))||64;let last;
 for(const N of SCALES.filter(n=>n>=n0)){const r=attempt(G,N);last=r;if(r.ok)return r}return last}
function attempt(G,N){const P=[],H=G.H,Ri=G.Ri,Ro=G.Ro,TT=G.TT,th=G.th,hb=G.hb??Ri/2+th;let VW=null;
 const projMax=Math.max(8,...G.nz.map(n=>n.reach||0));
 const S=v=>v*N;// paper inches to model inches
 const pp=(x,y)=>[S(x),S(y)];
 // ---- primitives ----
 const ln=(l,a,b,lt)=>P.push({t:'line',l,a,b,lt,vw:VW}),pl=(l,pts,closed=true,lt)=>P.push({t:'pl',l,pts,closed,lt,vw:VW}),ci=(l,c,r,lt)=>P.push({t:'circle',l,c,r,lt,vw:VW});
 const tx=(l,at,h,s,al='l',va='b',fitW)=>P.push({t:'text',l,at,h,s:String(s),al,va,fitW,vw:VW});
 const solid=(l,pts)=>P.push({t:'solid',l,pts,vw:VW});
 const arrow=(tip,dir,sz)=>{const d=norm([dir[0],dir[1],0]),n=[-d[1],d[0]],b=[tip[0]-d[0]*sz,tip[1]-d[1]*sz];solid('DIM',[tip,[b[0]+n[0]*sz/3.2,b[1]+n[1]*sz/3.2],[b[0]-n[0]*sz/3.2,b[1]-n[1]*sz/3.2]])};
 const AH=S(0.12),TH=S(0.11),GAP=S(0.06);
 // linear dimension between a and b, dimension line offset along n (unit, perpendicular), text = label
 const dim=(a,b,n,off,label)=>{const d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d),u=[d[0]/L,d[1]/L],A=[a[0]+n[0]*off,a[1]+n[1]*off],B=[b[0]+n[0]*off,b[1]+n[1]*off],sg=Math.sign(off)||1;
  ln('DIM',[a[0]+n[0]*GAP*sg,a[1]+n[1]*GAP*sg],[A[0]+n[0]*S(0.08)*sg,A[1]+n[1]*S(0.08)*sg]);ln('DIM',[b[0]+n[0]*GAP*sg,b[1]+n[1]*GAP*sg],[B[0]+n[0]*S(0.08)*sg,B[1]+n[1]*S(0.08)*sg]);
  ln('DIM',A,B);arrow(A,[-u[0],-u[1]],AH);arrow(B,u,AH);const vert=Math.abs(u[0])<0.5,mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  const tw=String(label).length*TH*CW,out=L-2*AH<tw+S(0.04);let tx0=mx,ty0=my;if(out){const k=L/2+AH+S(0.06)+tw/2;tx0=mx+u[0]*k;ty0=my+u[1]*k}
  P.push({t:'text',vw:VW,l:'DIM',at:vert?[tx0-S(0.05),ty0]:[tx0,ty0+S(0.05)],h:TH,s:label,al:'c',va:'b',rot:vert?90:0,fitW:out?tw*1.05:Math.max(L-2*AH,S(0.6))})};
 const placed=[];
 const balloon=(c0,tag)=>{const r=S(0.17);let c=c0;for(const k of[0,1,-1,2,-2,3,-3,4,-4]){const t=[c0[0],c0[1]+k*2.3*r];if(!placed.some(q=>Math.hypot(q[0]-t[0],q[1]-t[1])<2.2*r)){c=t;break}}
  placed.push(c);if(c!==c0)ln('TEXT',[c0[0],c0[1]+Math.sign(c[1]-c0[1])*0],[c[0],c[1]-Math.sign(c[1]-c0[1])*r]);ci('TEXT',c,r);tx('TEXT',c,S(0.12),tag,'c','m',r*1.8)};
 const balloonW=(c,tag)=>{if(tag.length<=3)return balloon(c,tag);const w=tag.length*S(0.12)*CW+S(.12),h=S(.17);pl('TEXT',[[c[0]-w/2,c[1]-h],[c[0]+w/2,c[1]-h],[c[0]+w/2,c[1]+h],[c[0]-w/2,c[1]+h]]);tx('TEXT',c,S(0.12),tag,'c','m',w)};
 // ---- view projection ----
 const view=(u,v,org,lay)=>{const w=cross(u,v),pj=q=>[org[0]+dot(q,u),org[1]+dot(q,v)];
  for(const p of G.parts){if(p.skipView&&p.skipView.includes(lay))continue;const L=p.layer==='SUPPORTS'?'SUPPORTS':p.layer==='NOZZLES'?'NOZZLES':'OUTLINE';
   if(p.kind==='rev'){const pts=profPts(p,20);
    if(Math.abs(dot(p.A,w))>0.98){const rs=pts.map(q=>q[0]).filter(r=>r>0.01),c=pj(p.O);if(rs.length){ci(L,c,Math.max(...rs));if(Math.min(...rs)<Math.max(...rs)-1e-3)ci(L,c,Math.min(...rs))}}
    else{let rd=cross(p.A,w);rd=norm(rd);[1,-1].forEach(sg=>pl(L,pts.map(([r,z])=>pj(add(add(p.O,mul(p.A,z)),mul(rd,sg*r))))))}}
   else if(p.kind==='box'){const h=mul(p.L,.5),cs=[];for(const a of[-1,1])for(const b of[-1,1])for(const c of[-1,1])cs.push(pj(add(p.O,add(add(mul(p.X,a*h[0]),mul(p.Y,b*h[1])),mul(p.Z,c*h[2])))));pl(L,hull(cs))}
   else if(p.kind==='prism'){const Z=norm(cross(p.X,p.Y)),q3=(q,sg)=>add(add(p.O,add(mul(p.X,q[0]),mul(p.Y,q[1]))),mul(Z,sg*p.t/2));
    if(Math.abs(dot(Z,w))>0.98)pl(L,p.poly.map(q=>pj(q3(q,0))));else pl(L,hull([...p.poly.map(q=>pj(q3(q,1))),...p.poly.map(q=>pj(q3(q,-1)))]))}}
  return pj};
 // ---- sheet frame ----
 const SW=34,SH=22;pl('BORDER',[pp(0,0),pp(SW,0),pp(SW,SH),pp(0,SH)]);pl('BORDER',[pp(.5,.5),pp(SW-.5,.5),pp(SW-.5,SH-.5),pp(.5,SH-.5)]);
 // zone marks
 for(let i=1;i<8;i++){const x=.5+i*(SW-1)/8;ln('BORDER',pp(x,.5),pp(x,.25));ln('BORDER',pp(x,SH-.5),pp(x,SH-.25))}
 for(let i=1;i<4;i++){const y=.5+i*(SH-1)/4;ln('BORDER',pp(.5,y),pp(.25,y));ln('BORDER',pp(SW-.5,y),pp(SW-.25,y))}
 for(let i=0;i<8;i++){const x=.5+(i+.5)*(SW-1)/8;tx('BORDER',pp(x,.32),S(.12),String(8-i),'c','m');tx('BORDER',pp(x,SH-.32),S(.12),String(8-i),'c','m')}
 for(let i=0;i<4;i++){const y=.5+(i+.5)*(SH-1)/4;tx('BORDER',pp(.32,y),S(.12),'ABCD'[i],'c','m');tx('BORDER',pp(SW-.32,y),S(.12),'ABCD'[i],'c','m')}
 // ---- tables (paper coordinates) ----
 const table=(x,yTop,cols,rows,{h=.1,head=null,title=null,rowH=.22}={})=>{const pad=.06,all=(head?[head]:[]).concat(rows);let y=yTop;
  if(title){tx('TEXT',pp(x,y+.08),S(.13),title,'l','b');}
  const lines=all.map(r=>r.map((c,i)=>{const w=cols[i]-2*pad,s=String(c??'');if(s.length*h*CW<=w/0.88||!s.includes(' '))return[s];// one line, squeezed if needed
    const words=s.split(' '),out=[];let cur='';for(const wd of words){const t=cur?cur+' '+wd:wd;if(t.length*h*CW>w&&cur){out.push(cur);cur=wd}else cur=t}out.push(cur);return out}));
  const hs=lines.map(r=>Math.max(rowH,...r.map(c=>c.length*h*1.45+.08)));const W=cols.reduce((a,b)=>a+b,0),Ht=hs.reduce((a,b)=>a+b,0);
  lines.forEach((r,ri)=>{const yb=y-hs[ri];if(ri===0&&head)P.push({t:'fill',l:'BORDER',pts:[pp(x,y),pp(x+W,y),pp(x+W,yb),pp(x,yb)]});if(ri)ln('BORDER',pp(x,y),pp(x+W,y));let cx=x;r.forEach((cl,ci_)=>{if(ri===0&&ci_)ln('BORDER',pp(cx,yTop),pp(cx,yTop-Ht));
    const n=cl.length;cl.forEach((t,k)=>tx('TEXT',pp(cx+pad,yb+hs[ri]/2+(n-1)*h*0.72-k*h*1.45-h/2),S(h),t,'l','b',S(cols[ci_]-2*pad)));cx+=cols[ci_]});
   y=yb});
  pl('BORDER',[pp(x,yTop),pp(x+W,yTop),pp(x+W,yTop-Ht),pp(x,yTop-Ht)]);
  return yTop-Ht};
 // title block
 const tbx=23.5,tby=.5;pl('BORDER',[pp(tbx,tby),pp(SW-.5,tby),pp(SW-.5,tby+3.2),pp(tbx,tby+3.2)]);
 const T=G.title,mw=T.mark?1.75:0;tx('TEXT',pp(tbx+.15,tby+2.85),S(.2),T.company||'COMPANY','l','m',S(9.7-mw-.2));tx('TEXT',pp(tbx+.15,tby+2.55),S(.1),T.companySub||'','l','m',S(9.7-mw-.2));
 if(T.mark){const mh=mw*462/1336;P.push({t:'img',l:'TEXT',src:T.mark,at:pp(SW-.5-.12-mw,tby+2.35+(.85-mh)/2),w:S(mw),h:S(mh)});ln('BORDER',pp(SW-.5-mw-.24,tby+2.35),pp(SW-.5-mw-.24,tby+3.2))}
 ln('BORDER',pp(tbx,tby+2.35),pp(SW-.5,tby+2.35));
 tx('TEXT',pp(tbx+.15,tby+2.1),S(.17),T.title1,'l','m',S(9.7));tx('TEXT',pp(tbx+.15,tby+1.85),S(.13),T.title2,'l','m',S(9.7));
 ln('BORDER',pp(tbx,tby+1.62),pp(SW-.5,tby+1.62));
 const cell=(x0,x1,y0,y1,lab,val,vh=.12)=>{pl('BORDER',[pp(x0,y0),pp(x1,y0),pp(x1,y1),pp(x0,y1)]);tx('TEXT',pp(x0+.06,y1-.12),S(.07),lab,'l','b',S(x1-x0-.12));tx('TEXT',pp(x0+.06,y0+.08),S(vh),val,'l','b',S(x1-x0-.12))};
 const r1=tby+1.62,r2=tby+1.08,r3=tby+.54,r4=tby;
 cell(tbx,tbx+3.6,r2,r1,'CLIENT',T.client);cell(tbx+3.6,tbx+7.2,r2,r1,'PROJECT',T.project);cell(tbx+7.2,SW-.5,r2,r1,'SIZE','D');
 cell(tbx,tbx+2.4,r3,r2,'DRAWN',T.drawn);cell(tbx+2.4,tbx+4.8,r3,r2,'CHECKED',T.chk||'');cell(tbx+4.8,tbx+7.2,r3,r2,'APPROVED',T.app||'');cell(tbx+7.2,SW-.5,r3,r2,'SCALE',`1:${N}`);
 cell(tbx,tbx+2.4,r4,r3,'DATE',T.date);cell(tbx+2.4,tbx+7.2,r4,r3,'DRAWING NO.',T.dwg,.14);cell(tbx+7.2,tbx+8.6,r4,r3,'REV',T.rev);cell(tbx+8.6,SW-.5,r4,r3,'SHEET','1 OF 1');
 // revision block (top right)
 let y=table(tbx,SH-.5,[.6,5.2,2.2,2],[...(T.revHist||[]).map(h=>[h[0]||'',h[2]||'',h[1]||'',h[3]||'']),[T.rev,T.revDesc||'ISSUED FOR APPROVAL',T.date,T.drawn]],{head:['REV','DESCRIPTION','DATE','BY'],h:.09,rowH:.2});
 // design data
 y=table(tbx,y-.45,[3.6,6.4],G.data,{title:'DESIGN DATA',h:.085,rowH:.19});
 // nozzle schedule
 y=table(tbx,y-.45,[.55,.45,.85,1.45,.75,2.6,2.05,1.3],G.sched,{title:'NOZZLE SCHEDULE',head:['MARK','QTY','SIZE','RATING / FACE','SCH','SERVICE','LOCATION','ORIENT.'],h:.08,rowH:.18});
 // notes
 tx('TEXT',pp(tbx,y-.37),S(.13),'NOTES','l','b');let ny=y-.62;
 G.notes.forEach((n,i)=>{const w=10-.35,words=n.split(' '),out=[];let cur='';for(const wd of words){const t=cur?cur+' '+wd:wd;if(t.length*.085*CW>w&&cur){out.push(cur);cur=wd}else cur=t}out.push(cur);
  tx('TEXT',pp(tbx,ny),S(.085),`${i+1}.`,'l','b');out.forEach((t,k)=>tx('TEXT',pp(tbx+.3,ny-k*.14),S(.085),t,'l','b',S(w)));ny-=out.length*.14+.06});
 G._notesBottom=ny;
 // ---- views ----
 const zg=H?-(Ro+12):-(G.Hleg||0);// grade
 VW='el';
 if(!H){// elevation, vertical: model x across, z up. Place so the elevation is centred in its strip.
  const ex=S(0.9)+projMax+Ro+S(1.2),ey=S(1.6)-zg+projMax*0;const pj=view([1,0,0],[0,0,1],[ex,ey],'el');const X=x=>ex+x,Y=z=>ey+z;
  ln('CENTER',[X(0),Y(zg-S(.3))],[X(0),Y(TT+hb+projMax+S(.3))],'CENTER');
  [0,TT].forEach(z=>{ln('CENTER',[X(-Ro-S(.25)),Y(z)],[X(Ro+S(.25)),Y(z)],'CENTER');tx('TEXT',[X(Ro+S(.3)),Y(z)],TH,z?'T.L.':'B.T.L.','l','m')});
  if(G.sf>0)[G.sf,TT-G.sf].forEach((z,i)=>{ln('NOZZLES',[X(-Ro),Y(z)],[X(Ro),Y(z)]);tx('TEXT',[X(-Ro-S(.12)),Y(z)+(i?-S(.04):S(.04))],TH*0.8,`${+G.sf.toFixed(2)}" S.F. / SEAM`,'r',i?'t':'b')});
  ln('OUTLINE',[X(-Ro-S(1.2)),Y(zg)],[X(Ro+S(1.2)),Y(zg)]);tx('TEXT',[X(Ro+S(.3)),Y(zg)+S(.06)],TH,'GRADE','l','b');
  (G.levels||[]).forEach((L,i)=>{ln('LEVELS',[X(-Ri),Y(L.el)],[X(Ri*0.35),Y(L.el)],'HIDDEN');tx('LEVELS',[X(-Ri+S(.06)+(i%2)*Ri*0.6),Y(L.el)+S(.03)],S(.075),`${L.k} ${L.el.toFixed(1)}`,'l','b',Ri*0.6)});
  G.nz.forEach(n=>{const f=n.face,d=n.d,c=pj(add(f,mul(d,S(.32))));const cc=[c[0]+(Math.abs(d[2])>0.5?S(.25)*(n.pl.fx<0?-1:1):0),c[1]];balloon(cc,n.t)});
  // dimensions
  dim([X(-Ro),Y(0)],[X(-Ro),Y(TT)],[-1,0],projMax+S(.5),`${TT}" T/T`);
  if(G.Hleg)dim([X(-Ro),Y(zg)],[X(-Ro),Y(0)],[-1,0],projMax+S(.5),`${G.Hleg}" BTL`);
  const topF=Math.max(TT+hb,...G.nz.filter(n=>n.pl.k==='top').map(n=>n.face[2]));dim([X(Ro),Y(zg)],[X(Ro),Y(topF)],[1,0],projMax+S(1.5),`${(topF-zg).toFixed(1)}" OVERALL`);
  const marks=[0,TT,...(G.levels||[]).map(L=>L.el),...G.nz.filter(n=>n.pl.k==='side').map(n=>n.pl.el)].sort((a,b)=>a-b);let zid=TT*0.6,gap=0;for(let i=1;i<marks.length;i++)if(marks[i]-marks[i-1]>gap){gap=marks[i]-marks[i-1];zid=(marks[i]+marks[i-1])/2-S(.12)}
  dim([X(-Ri),Y(zid)],[X(Ri),Y(zid)],[0,1],S(.0001),`${(2*Ri).toFixed(0)}" ID`);
  // nozzle elevations: chain from the lowest bottom-nozzle face through BTL, every side nozzle and TL (right side);
  // TL to the highest top-nozzle face (left, on the T/T line); C/L to face of a side nozzle
  {const fI=v=>`${+v.toFixed(2)}"`,u2=a=>[...new Set(a.map(v=>+v.toFixed(2)))].sort((a,b)=>a-b),side=G.nz.filter(n=>n.pl.k==='side'),bot=G.nz.filter(n=>n.pl.k==='bot'),top=G.nz.filter(n=>n.pl.k==='top');
   const ch=u2([0,TT,...side.map(n=>n.pl.el),...(bot.length?[Math.min(...bot.map(n=>n.face[2]))]:[])]);
   for(let i=1;i<ch.length;i++)dim([X(Ro),Y(ch[i-1])],[X(Ro),Y(ch[i])],[1,0],projMax+S(.75),fI(ch[i]-ch[i-1]));
   if(top.length){const tf=Math.max(...top.map(n=>n.face[2]));if(tf>TT+0.1)dim([X(-Ro),Y(TT)],[X(-Ro),Y(tf)],[-1,0],projMax+S(.5),fI(tf-TT))}
   const sn=side.find(n=>n.face[0]>0)||side[0];if(sn){const fx=sn.face[0],z=sn.pl.el;dim([X(0),Y(z)],[X(fx),Y(z)],[0,-1],S(.32)+sn.flOD/2,`${fI(Math.abs(fx))} C/L TO FACE`)}
   // top-head nozzles off the axis: horizontal offset from C/L in the elevation plane, stacked above the faces
   const tops=top.filter(n=>Math.abs(n.pl.fx||0)>0.5),tf2=top.length?Math.max(...top.map(n=>n.face[2])):TT+hb;let k=0;
   u2(tops.map(n=>n.pl.fx)).forEach(fx=>{dim([X(0),Y(tf2)],[X(fx),Y(tf2)],[0,1],S(.75)+k*S(.32),fI(Math.abs(fx)));k++})}
  tx('TEXT',[X(0),Y(zg)-S(.45)],S(.16),'ELEVATION','c','t');
  // plan view (looking down): 0° = north (+y), clockwise. Model angle a (from +x, CCW) -> orientation 90 - a.
  VW='v2';const px=ex+Ro+projMax+S(2.1)+Ro+projMax+S(1.6),py=S(21.2)-Ro-projMax-S(1.2),Cn=[px,py];
  ci('OUTLINE',Cn,Ro);ci('HIDDEN',Cn,Ri,'HIDDEN');ln('CENTER',[px-Ro-projMax-S(.4),py],[px+Ro+projMax+S(.4),py],'CENTER');ln('CENTER',[px,py-Ro-projMax-S(.4)],[px,py+Ro+projMax+S(.4)],'CENTER');
  [[0,'0° (N)'],[90,'90°'],[180,'180°'],[270,'270°']].forEach(([o,s])=>{const a=(90-o)*Math.PI/180,r=Ro+projMax+S(1.05);tx('TEXT',[px+r*Math.cos(a),py+r*Math.sin(a)],TH,s,'c','m')});
  G.nz.forEach(n=>{const pl_=n.pl;if(pl_.k==='side'){const a=pl_.ang*Math.PI/180,u=[Math.cos(a),Math.sin(a)],v=[-u[1],u[0]],ro=n.od/2,fr=n.flOD/2,R1=Ro,R2=Ro+n.reach-n.flT;
     const q=(r,s)=>[px+u[0]*r+v[0]*s,py+u[1]*r+v[1]*s];pl('NOZZLES',[q(R1,-ro),q(R2,-ro),q(R2,ro),q(R1,ro)]);pl('NOZZLES',[q(R2,-fr),q(R2+n.flT,-fr),q(R2+n.flT,fr),q(R2,fr)]);const same=G.nz.filter(m=>m.pl.k==='side'&&m.pl.ang===pl_.ang);if(same[0]===n){const tag=same.map(m=>m.t).join('/'),wb=Math.max(0,tag.length-3)*S(.07);balloonW(q(Ro+n.reach+S(.32)+wb,0),tag)}}
    else{const c=[px+(pl_.fx||0),py+(pl_.fy||0)],bt=pl_.k==='bot';ci('NOZZLES',c,n.flOD/2,bt?'HIDDEN':null);ci('NOZZLES',c,n.od/2,bt?'HIDDEN':null);
     const side=(pl_.fx||0)<-1?-1:(pl_.fx||0)>1?1:(bt?-1:1),ang=(bt?-55:55)*Math.PI/180,dir=[Math.cos(ang)*side,Math.sin(ang)],r1=n.flOD/2,L=Ro*0.55+S(.4)+(bt?S(.35):0),a0=[c[0]+dir[0]*r1,c[1]+dir[1]*r1],a1=[c[0]+dir[0]*(r1+L),c[1]+dir[1]*(r1+L)];
     ln('TEXT',a0,a1);balloon([a1[0]+dir[0]*S(.17),a1[1]+dir[1]*S(.17)],n.t+(bt?'':''))}});
  (G.legs||[]).forEach(L=>{ci('SUPPORTS',[px+L.x,py+L.y],L.r)});
  const seenR=new Set(),seenD={};G.nz.filter(n=>n.pl.k!=='side'&&Math.hypot(n.pl.fx||0,n.pl.fy||0)>0.5).sort((a,b)=>Math.hypot(a.pl.fx||0,a.pl.fy||0)-Math.hypot(b.pl.fx||0,b.pl.fy||0)).forEach(n=>{const key=`${(n.pl.fx||0).toFixed(1)},${(n.pl.fy||0).toFixed(1)}`;if(seenR.has(key))return;seenR.add(key);const fx=n.pl.fx||0,fy=n.pl.fy||0,r=Math.hypot(fx,fy),u=[fx/r,fy/r],nn=[-u[1],u[0]];ln('CENTER',[px,py],[px+fx+u[0]*n.flOD/2,py+fy+u[1]*n.flOD/2],'CENTER');const dk=`${Math.round(Math.atan2(fy,fx)*180/Math.PI)}|${n.pl.k}`,kk=(seenD[dk]=(seenD[dk]||0)+1)-1;const am=((Math.atan2(fy,fx)%Math.PI)+Math.PI)%Math.PI,nr=[-Math.sin(am),Math.cos(am)],sg=(n.pl.k==='bot'?-1:1)*Math.sign(nn[0]*nr[0]+nn[1]*nr[1]||1);dim([px,py],[px+fx,py+fy],nn,sg*(Ro+S(.4)+kk*S(.32)),`R ${+r.toFixed(2)}"`)});
  tx('TEXT',[px,py-Ro-projMax-S(1.45)],S(.16),'PLAN (ORIENTATION)','c','t');
  G._detailAt=[(px+Ro+projMax)/N-6.2,1.0]}
 else{// horizontal: elevation (x along axis, z up) and right end view (y across, z up)
  const ex=S(2.0)+hb+projMax,ey=S(SH-1.6)-(Ro+projMax+S(.8));const pj=view([1,0,0],[0,0,1],[ex,ey],'el');const X=x=>ex+x,Y=z=>ey+z;
  ln('CENTER',[X(-hb-projMax-S(.3)),Y(0)],[X(TT+hb+projMax+S(.3)),Y(0)],'CENTER');
  [0,TT].forEach(x=>{ln('CENTER',[X(x),Y(-Ro-S(.25))],[X(x),Y(Ro+S(.25))],'CENTER');tx('TEXT',[X(x),Y(Ro+S(.3))],TH,'T.L.','c','b')});
  if(G.sf>0)[G.sf,TT-G.sf].forEach((x,i)=>{ln('NOZZLES',[X(x),Y(-Ro)],[X(x),Y(Ro)]);tx('TEXT',[X(x)+(i?-S(.05):S(.05)),Y(Ro-S(.12))],TH*0.8,`${+G.sf.toFixed(2)}" S.F.`,i?'r':'l','t')});
  ln('OUTLINE',[X(-hb-S(.5)),Y(zg)],[X(TT+hb+S(.5)),Y(zg)]);tx('TEXT',[X(TT+hb+S(.55)),Y(zg)],TH,'GRADE','l','m');
  (G.levels||[]).forEach((L,i)=>{const z=-Ri+L.el;ln('LEVELS',[X(TT*0.04),Y(z)],[X(TT*0.6),Y(z)],'HIDDEN');tx('LEVELS',[X(TT*(0.05+0.11*i)),Y(z)+S(.03)],S(.075),`${L.k} ${L.el.toFixed(1)}`,'l','b',TT*0.1)});
  G.nz.forEach(n=>{const f=n.face,d=n.d,c=pj(add(f,mul(d,S(.32))));balloon(c,n.t)});
  dim([X(0),Y(-Ro)],[X(TT),Y(-Ro)],[0,-1],12+S(1.0),`${TT}" T/T`);
  if(G.sad){const A=G.sad.A;dim([X(0),Y(zg)],[X(A),Y(zg)],[0,-1],S(.45),`${A.toFixed(1)}"`);dim([X(A),Y(zg)],[X(TT-A),Y(zg)],[0,-1],S(.45),`${(TT-2*A).toFixed(1)}" SADDLES`)}
  dim([X(-hb-S(.2)),Y(zg)],[X(-hb-S(.2)),Y(0)],[-1,0],S(.35),`${(-zg).toFixed(1)}" C/L`);
  {const fI=v=>`${+v.toFixed(2)}"`,u2=a=>[...new Set(a.map(v=>+v.toFixed(2)))].sort((a,b)=>a-b),sh=G.nz.filter(n=>n.pl.s!=null&&n.pl.k!=='rh'&&n.pl.k!=='lh'),top=G.nz.filter(n=>n.pl.k==='top');
   const ch=u2([0,TT,...sh.map(n=>n.pl.s)]),yt=Ro+projMax+S(.75);for(let i=1;i<ch.length;i++)dim([X(ch[i-1]),Y(Ro)],[X(ch[i]),Y(Ro)],[0,1],yt-Ro,fI(ch[i]-ch[i-1]));
   if(top.length){const tf=Math.max(...top.map(n=>n.face[2]));dim([X(-hb-S(.2)),Y(0)],[X(-hb-S(.2)),Y(tf)],[-1,0],S(.35),`${fI(tf)} C/L TO FACE`)}
   G.nz.filter(n=>n.pl.k==='rh'||n.pl.k==='lh').forEach((n,i)=>{const x0=n.pl.k==='rh'?TT:0,fx=n.face[0],z=n.face[2];dim([X(x0),Y(z)],[X(fx),Y(z)],[0,-1],S(.32)+n.flOD/2+i*S(.3),`${fI(Math.abs(fx-x0))} T.L. TO FACE`)});
   [['rh',1],['lh',-1]].forEach(([k,sg])=>{const hn=G.nz.filter(n=>n.pl.k===k);if(!hn.length)return;const xf=sg>0?Math.max(...hn.map(n=>n.face[0])):Math.min(...hn.map(n=>n.face[0])),c2=u2([0,...hn.map(n=>n.face[2])]);
    for(let i=1;i<c2.length;i++)dim([X(xf),Y(c2[i-1])],[X(xf),Y(c2[i])],[sg,0],S(.85),fI(c2[i]-c2[i-1]))})}
  dim([X(TT*0.75),Y(-Ri)],[X(TT*0.75),Y(Ri)],[1,0],S(.25),`${(2*Ri).toFixed(0)}" ID`);
  tx('TEXT',[X(TT/2),Y(zg)-S(1.35)],S(.16),'ELEVATION','c','t');
  // end view from the right: y across (left = -y), z up
  VW='v2';const vx=X(TT+hb+projMax)+S(2.0)+Ro+projMax,vy=ey;const pj2=view([0,-1,0],[0,0,1],[vx,vy],'end');void pj2;
  ln('CENTER',[vx-Ro-S(.4),vy],[vx+Ro+S(.4),vy],'CENTER');ln('CENTER',[vx,vy-Ro-S(.4)],[vx,vy+Ro+projMax+S(.4)],'CENTER');ln('OUTLINE',[vx-Ro-S(.8),vy+zg],[vx+Ro+S(.8),vy+zg]);
  tx('TEXT',[vx,vy+zg-S(.45)],S(.16),'END VIEW (FROM RIGHT)','c','t');
  G._detailAt=[(vx+Ro)/N-6.2,1.0]}
 VW=null;
 // ---- typical nozzle detail (paper, not to scale) ----
 const D0=16.95,Dy=.75,q=(x,y)=>pp(D0+x,Dy+y);
 pl('BORDER',[q(0,0),q(6.2,0),q(6.2,4.2),q(0,4.2)]);tx('TEXT',q(.15,3.95),S(.12),'TYPICAL NOZZLE DETAIL (NOT TO SCALE)','l','b',S(5.9));
 // shell wall
 pl('OUTLINE',[q(.3,1.2),q(2.25,1.2),q(2.25,1.6),q(.3,1.6)]);pl('OUTLINE',[q(3.35,1.2),q(5.9,1.2),q(5.9,1.6),q(3.35,1.6)]);
 // pad
 pl('OUTLINE',[q(1.35,1.6),q(2.25,1.6),q(2.25,1.85),q(1.35,1.85)]);pl('OUTLINE',[q(3.35,1.6),q(4.25,1.6),q(4.25,1.85),q(3.35,1.85)]);
 // neck
 pl('NOZZLES',[q(2.25,1.05),q(2.45,1.05),q(2.45,3.1),q(2.25,3.1)]);pl('NOZZLES',[q(3.15,1.05),q(3.35,1.05),q(3.35,3.1),q(3.15,3.1)]);
 pl('NOZZLES',[q(1.75,3.1),q(3.85,3.1),q(3.85,3.35),q(1.75,3.35)]);ln('CENTER',q(2.8,.7),q(2.8,3.6),'CENTER');
 // welds (filled fillets)
 [[2.25,1.85,-1],[3.35,1.85,1]].forEach(([x,y,s])=>solid('OUTLINE',[q(x,y),q(x,y+.18),q(x-s*.18,y)]));[[1.35,1.6,1],[4.25,1.6,-1]].forEach(([x,y,s])=>solid('OUTLINE',[q(x,y),q(x,y+.18),q(x-s*.18,y)]));
 const lead=(a,b,t,al='l')=>{ln('TEXT',q(...a),q(...b));arrow(q(...a),[a[0]-b[0],a[1]-b[1]],S(.09));tx('TEXT',q(b[0]+(al==='l'?.05:-.05),b[1]),S(.075),t,al,'m',S(al==='l'?6.1-b[0]:b[0]-.1))};
 lead([3.85,3.22],[4.3,3.45],'WN FLANGE, ASME B16.5');lead([3.35,2.6],[4.3,2.85],'NOZZLE NECK, SET-IN');lead([3.9,1.85],[4.3,2.2],'REINF. PAD, 1/4" NPT TELL-TALE');
 // groove (bevel) of the full-penetration neck-to-shell weld, both sides
 [[2.25,-1],[3.35,1]].forEach(([x,sg])=>solid('OUTLINE',[q(x,1.2),q(x,1.6),q(x+sg*.16,1.6)]));
 // AWS A2.4 welding symbols on the left-hand welds (the detail is symmetric): reference line to the left of the knee, arrow-side symbol
 // under the line, size to its left, weld-all-around circle at the knee, tail with the Code reference
 const wsym=(tip,knee,len,kind,size,tail)=>{const h=.13,[kx,ky]=knee,x1=kx-len;ln('TEXT',q(...tip),q(kx,ky));arrow(q(...tip),[tip[0]-kx,tip[1]-ky],S(.09));ln('TEXT',q(x1,ky),q(kx,ky));ci('TEXT',q(kx,ky),S(.045));
   const sx=kx-.42;if(kind==='fillet')pl('TEXT',[q(sx,ky),q(sx,ky-h),q(sx+h,ky)]);else{ln('TEXT',q(sx,ky),q(sx,ky-h));ln('TEXT',q(sx,ky),q(sx+h*.75,ky-h))}
   tx('TEXT',q(sx-.04,ky-h*.55),S(.075),size,'r','m',S(.6));if(tail){ln('TEXT',q(x1,ky),q(x1-.09,ky+.09));ln('TEXT',q(x1,ky),q(x1-.09,ky-.09));tx('TEXT',q(x1-.12,ky),S(.065),tail,'r','m',S(.7))}};
 wsym([2.17,1.95],[1.7,2.75],.95,'fillet','(tc)','UW-16(d)');wsym([1.29,1.68],[1.22,2.2],.6,'fillet','½tmin','');wsym([2.12,1.28],[1.6,.85],1.0,'bevel','','CJP · UW-16(d)');
 tx('TEXT',q(4.3,1.25),S(.068),'tmin = LESSER OF 3/4" OR THINNER PART JOINED','l','m',S(1.85));tx('TEXT',q(4.3,1.05),S(.068),'tc ≥ LESSER OF 1/4" OR 0.7 tmin (UW-16(b))','l','m',S(1.85));tx('TEXT',q(4.3,.85),S(.068),'SYMBOLS PER AWS A2.4','l','m',S(1.85));
 tx('TEXT',q(2.6,.45),S(.075),'SHELL OR HEAD','l','b',S(2.5));
 const bb={};for(const p of P){if(!p.vw)continue;const b=bb[p.vw]||(bb[p.vw]=[1e9,1e9,-1e9,-1e9]),u=q=>{b[0]=Math.min(b[0],q[0]);b[1]=Math.min(b[1],q[1]);b[2]=Math.max(b[2],q[0]);b[3]=Math.max(b[3],q[1])};
  if(p.a){u(p.a);u(p.b)}if(p.pts)p.pts.forEach(u);if(p.c){u([p.c[0]-p.r,p.c[1]-p.r]);u([p.c[0]+p.r,p.c[1]+p.r])}if(p.t==='text'){const w=String(p.s).length*p.h*CW*(p.fitW?Math.min(1,p.fitW/(String(p.s).length*p.h*CW)):1);u(p.at);u([p.at[0]+(p.al==='l'?w:p.al==='c'?w/2:0),p.at[1]+p.h]);u([p.at[0]-(p.al==='r'?w:p.al==='c'?w/2:0),p.at[1]-p.h])}}
 const inA=b=>!b||(b[0]>=S(.6)&&b[1]>=S(.6)&&b[2]<=S(23.3)&&b[3]<=S(21.4)),det=[S(D0),S(Dy),S(D0+6.2),S(Dy+4.2)],hit=b=>b&&!(b[2]<det[0]||b[0]>det[2]||b[3]<det[1]||b[1]>det[3]);
 const ok=inA(bb.el)&&inA(bb.v2)&&!hit(bb.el)&&!hit(bb.v2)&&!(bb.el&&bb.v2&&bb.el[2]>bb.v2[0]);
 return{prims:P,N,ok,bb}}

// ---------- writers ----------
const f6=v=>{const s=(Math.abs(v)<1e-9?0:v).toFixed(4);return s};
const asc=s=>String(s).replace(/[^\x20-\x7e]/g,c=>/[À-ÿ¡¿]/.test(c)&&!'×½¼¾²³·°±Ø'.includes(c)?'\\U+'+c.charCodeAt(0).toString(16).toUpperCase().padStart(4,'0'):({'°':'%%d','±':'%%p','Ø':'%%c','×':'x','½':'1/2','¼':'1/4','¾':'3/4','²':'2','³':'3','·':'-','–':'-','—':'-','₃':'3','₂':'2','≤':'<=','≥':'>=','′':"'",'″':'"','…':'...'})[c]||'?');
export function sheetDXF({prims},K=1){const E=[],ac=[];const f6=v=>{const x=v*K;return(Math.abs(x)<1e-9?0:x).toFixed(4)};
 const L={BORDER:[7,'CONTINUOUS'],OUTLINE:[7,'CONTINUOUS'],NOZZLES:[5,'CONTINUOUS'],SUPPORTS:[3,'CONTINUOUS'],CENTER:[1,'CENTER'],HIDDEN:[8,'HIDDEN'],DIM:[4,'CONTINUOUS'],TEXT:[7,'CONTINUOUS'],LEVELS:[6,'HIDDEN']};
 const lt=p=>p.lt?`\n6\n${p.lt}`:'';
 for(const p of prims){
  if(p.t==='line')E.push(`0\nLINE\n8\n${p.l}${lt(p)}\n10\n${f6(p.a[0])}\n20\n${f6(p.a[1])}\n30\n0.0\n11\n${f6(p.b[0])}\n21\n${f6(p.b[1])}\n31\n0.0`);
  else if(p.t==='pl'){E.push(`0\nPOLYLINE\n8\n${p.l}${lt(p)}\n66\n1\n70\n${p.closed?1:0}`);p.pts.forEach(q=>E.push(`0\nVERTEX\n8\n${p.l}\n10\n${f6(q[0])}\n20\n${f6(q[1])}\n30\n0.0`));E.push(`0\nSEQEND\n8\n${p.l}`)}
  else if(p.t==='circle')E.push(`0\nCIRCLE\n8\n${p.l}${lt(p)}\n10\n${f6(p.c[0])}\n20\n${f6(p.c[1])}\n30\n0.0\n40\n${f6(p.r)}`);
  else if(p.t==='solid'){const q=p.pts;E.push(`0\nSOLID\n8\n${p.l}\n10\n${f6(q[0][0])}\n20\n${f6(q[0][1])}\n30\n0.0\n11\n${f6(q[1][0])}\n21\n${f6(q[1][1])}\n31\n0.0\n12\n${f6(q[2][0])}\n22\n${f6(q[2][1])}\n32\n0.0\n13\n${f6(q[2][0])}\n23\n${f6(q[2][1])}\n33\n0.0`)}
  else if(p.t==='text'){const s=asc(p.s);if(!s.trim())continue;const est=String(p.s).length*p.h*0.8;let wf=1;if(p.fitW&&est>p.fitW)wf=Math.max(0.45,p.fitW/est);
   const ha={l:0,c:1,r:2}[p.al]||0,va={b:0,m:2,t:3}[p.va]||0;const al=ha||va?`\n72\n${ha}\n73\n${va}\n11\n${f6(p.at[0])}\n21\n${f6(p.at[1])}\n31\n0.0`:'';
   E.push(`0\nTEXT\n8\n${p.l}\n10\n${f6(p.at[0])}\n20\n${f6(p.at[1])}\n30\n0.0\n40\n${f6(p.h)}\n1\n${s}${p.rot?`\n50\n${p.rot}`:''}${wf<1?`\n41\n${wf.toFixed(3)}`:''}\n7\nSTANDARD${al}`)}}
 const lts=`0\nTABLE\n2\nLTYPE\n70\n3\n0\nLTYPE\n2\nCONTINUOUS\n70\n0\n3\nSolid line\n72\n65\n73\n0\n40\n0.0\n0\nLTYPE\n2\nCENTER\n70\n0\n3\nCenter ____ _ ____\n72\n65\n73\n4\n40\n2.0\n49\n1.25\n49\n-0.25\n49\n0.25\n49\n-0.25\n0\nLTYPE\n2\nHIDDEN\n70\n0\n3\nHidden __ __ __\n72\n65\n73\n2\n40\n0.375\n49\n0.25\n49\n-0.125\n0\nENDTAB`;
 const lys=`0\nTABLE\n2\nLAYER\n70\n${Object.keys(L).length}\n${Object.entries(L).map(([n,[c,t]])=>`0\nLAYER\n2\n${n}\n70\n0\n62\n${c}\n6\n${t}`).join('\n')}\n0\nENDTAB`;
 const sty=`0\nTABLE\n2\nSTYLE\n70\n1\n0\nSTYLE\n2\nSTANDARD\n70\n0\n40\n0.0\n41\n1.0\n50\n0.0\n71\n0\n42\n0.2\n3\nromans.shx\n4\n\n0\nENDTAB`;
 void ac;return `0\nSECTION\n2\nHEADER\n9\n$ACADVER\n1\nAC1009\n9\n$INSUNITS\n70\n${K===1?1:4}\n9\n$LTSCALE\n40\n${(8*K).toFixed(2)}\n0\nENDSEC\n0\nSECTION\n2\nTABLES\n${lts}\n${lys}\n${sty}\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n${E.join('\n')}\n0\nENDSEC\n0\nEOF\n`}

// PDF: whole sheet on one ANSI D page (34 × 22 in), vector.
export function sheetPDF({prims,N},jsPDF,into){const doc=into?into.doc:new jsPDF({unit:'pt',format:[34*72,22*72],orientation:'landscape'}),sc=into?into.scale:1,ox=into?into.ox:0,oy=into?into.oy:0,k=72/N*sc,PH=22*72*sc,X=x=>ox+x*k,Y=y=>oy+PH-y*k;
 const W={BORDER:.9,OUTLINE:.9,NOZZLES:.7,SUPPORTS:.7,CENTER:.35,HIDDEN:.45,DIM:.35,TEXT:.45,LEVELS:.35};
 const dash=p=>{const t=p.lt||(p.l==='CENTER'?'CENTER':p.l==='LEVELS'?'HIDDEN':null);doc.setLineDashPattern(t==='CENTER'?[18*sc,4*sc,4*sc,4*sc]:t==='HIDDEN'?[6*sc,3*sc]:[],0)};
 doc.setFont('helvetica','normal');
 for(const p of prims){doc.setLineWidth((W[p.l]||.5)*Math.max(sc,0.45));doc.setDrawColor(p.l==='LEVELS'?110:0);
  if(p.t==='line'){dash(p);doc.line(X(p.a[0]),Y(p.a[1]),X(p.b[0]),Y(p.b[1]))}
  else if(p.t==='pl'){dash(p);const q=p.pts;for(let i=0;i<q.length-(p.closed?0:1);i++){const a=q[i],b=q[(i+1)%q.length];doc.line(X(a[0]),Y(a[1]),X(b[0]),Y(b[1]))}}
  else if(p.t==='circle'){dash(p);doc.circle(X(p.c[0]),Y(p.c[1]),p.r*k,'S')}
  else if(p.t==='solid'){doc.setLineDashPattern([],0);doc.setFillColor(0);doc.triangle(X(p.pts[0][0]),Y(p.pts[0][1]),X(p.pts[1][0]),Y(p.pts[1][1]),X(p.pts[2][0]),Y(p.pts[2][1]),'F')}
  else if(p.t==='img'){try{doc.addImage(p.src,'PNG',X(p.at[0]),Y(p.at[1]+p.h),p.w*k,p.h*k)}catch(e){}}
  else if(p.t==='fill'){doc.setFillColor(230);const q=p.pts;doc.rect(X(Math.min(q[0][0],q[2][0])),Y(Math.max(q[0][1],q[2][1])),Math.abs(q[2][0]-q[0][0])*k,Math.abs(q[2][1]-q[0][1])*k,'F')}
  else if(p.t==='text'){const s=String(p.s).replace(/[^\x20-\xff]/g,c=>({'₃':'3','₂':'2','≤':'<=','≥':'>=','–':'-','—':'-','′':"'",'″':'"','…':'...'})[c]||'');if(!s.trim())continue;
   let fs=p.h*k/0.72;doc.setFontSize(fs);if(p.fitW){const w=doc.getTextWidth(s);if(w>p.fitW*k){fs*=p.fitW*k/w;doc.setFontSize(fs)}}
   doc.setTextColor(p.l==='LEVELS'?90:0);const opt={align:{l:'left',c:'center',r:'right'}[p.al]||'left',baseline:{b:'alphabetic',m:'middle',t:'top'}[p.va]||'alphabetic'};if(p.rot)opt.angle=p.rot;doc.text(s,X(p.at[0]),Y(p.at[1]),opt)}}
 // the 'fill' header shading must sit under its text: redraw header texts is unnecessary because fills are pushed after the row texts; draw order is kept simple
 return doc}
