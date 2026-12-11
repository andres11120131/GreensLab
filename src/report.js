import { hasGlyph } from './pdfa.js';
let TTF=false;
// Calculation report renderer (jsPDF): cover, status, contents, chapters with numbered equations, appendices.
// The model is built in main.js (reportModel); this file only lays it out.
const INK=[19,32,31],MUTE=[96,112,110],TEAL=[13,74,42],LINE=[211,221,219],SOFT=[243,247,246],AMBER=[176,110,0],RED=[178,34,34],GREEN=[21,128,61];
const sanBase=s=>TTF?[...String(s)].map(c=>hasGlyph(c)?c:({'✓':'OK','⚠':'!','✕':'x','ⓘ':'i','◌':'o','√':'sqrt '}[c]??'')).join(''):String(s).replace(/²/g,'2').replace(/³/g,'3').replace(/[^\x20-\x7e\xa0-\xff]/g,c=>({'₃':'3','₂':'2','≤':'<=','≥':'>=','–':'-','—':'-','′':"'",'″':'"','…':'...','·':'\xb7','²':'2','³':'3','×':'\xd7','√':'sqrt','Σ':'sum','π':'pi','ρ':'rho','μ':'mu','σ':'sigma','τ':'tau','β':'beta','γ':'gamma','Δ':'d','φ':'phi','θ':'theta','ν':'nu','η':'eta','≈':'~','’':"'",'‘':"'",'“':'"','”':'"','−':'-','√':'sqrt ','ṁ':'m','∞':'inf','→':'->','Ω':'Omega','✓':'OK','⚠':'!','✕':'x','ⓘ':'i','◌':'o','⁴':'4','⅓':'1/3','½':'1/2','¼':'1/4','¾':'3/4'})[c]??'');
const sanRaw=s=>sanBase(String(s??''));const san=s=>sanBase(String(CONV?CONV.toSI(s??''):s??''));
const SYM={'α':'a','β':'b','γ':'g','δ':'d','Δ':'D','ε':'e','η':'h','θ':'q','λ':'l','μ':'m','ν':'n','π':'p','ρ':'r','σ':'s','τ':'t','φ':'f','ω':'w','√':'\xd6','≤':'\xa3','≥':'\xb3','∞':'\xa5','≈':'\xbb','→':'\xae'};
let CONV=null;
export async function renderReport(M,jsPDF,autoTable){CONV=M.si?(await import('./units.js')):null;const cv=t=>CONV?CONV.toSI(t):t,cvd=t=>CONV?CONV.toSI(t,'dual'):t;
 const doc=new jsPDF({unit:'pt',format:'letter'});TTF=!!doc.__ttf;const PW=612,PH=792,X0=50,CWD=PW-100,TOP=62,BOT=PH-52;let y=TOP;
 const font=(st='normal',sz=9.5,col=INK)=>{doc.setFont('helvetica',st);doc.setFontSize(sz);doc.setTextColor(...col)};
 // rich text: x_{sub} and x^{sup}
 const rich=(s,x,yy,sz=9.5,st='normal',col=INK,measure=false,raw=false)=>{let cx=x;const parts=String(s).replace(/²/g,'^{2}').replace(/³/g,'^{3}').replace(/⁴/g,'^{4}').split(/(_\{[^}]*\}|\^\{[^}]*\})/);
  for(const p of parts){if(!p)continue;let t=p,dy=0,f=sz;if(p.startsWith('_{')){t=p.slice(2,-1);dy=sz*0.25;f=sz*0.72}else if(p.startsWith('^{')){t=p.slice(2,-1);dy=-sz*0.38;f=sz*0.72}
   // Greek letters and math signs: drawn with the embedded font (PDF/A); the standard Symbol font only without it
   let run='';const flush=()=>{if(!run)return;font(st,f,col);const u=raw?sanRaw(run):san(run);if(!measure)doc.text(u,cx,yy+dy);cx+=doc.getTextWidth(u);run=''};
   for(const ch of t){const g=SYM[ch];if(g&&doc.__ttf){flush();font(st,f,col);if(!measure)doc.text(ch,cx,yy+dy);cx+=doc.getTextWidth(ch)}else if(g){flush();doc.setFont('symbol','normal');doc.setFontSize(f);doc.setTextColor(...col);if(!measure)doc.text(g,cx,yy+dy);cx+=doc.getTextWidth(g)}else run+=ch}flush()}return cx-x};
 const wrap=(s,w,sz=9.5,st='normal')=>{font(st,sz);return doc.splitTextToSize(san(s),w)};
 const newPage=()=>{doc.addPage();y=TOP};
 const need=h=>{if(y+h>BOT)newPage()};
 const P=(s,sz=9.5,col=INK,st='normal',gap=4)=>{const L=wrap(s,CWD,sz,st);need(L.length*sz*1.3);font(st,sz,col);doc.text(L,X0,y);y+=L.length*sz*1.3+gap};
 const H1=(t)=>{need(60);font('bold',16,INK);doc.text(san(t),X0,y+6);y+=14;doc.setDrawColor(...TEAL);doc.setLineWidth(1.4);doc.line(X0,y,X0+CWD,y);y+=18};
 const H2=(t)=>{need(40);font('bold',11.5,TEAL);doc.text(san(t),X0,y);y+=14};
 const pill=(x,yy,t,col)=>{font('bold',8,col);const w=doc.getTextWidth(san(t))+12;doc.setDrawColor(...col);doc.setLineWidth(.8);doc.roundedRect(x,yy-9,w,13,6.5,6.5,'S');doc.text(san(t),x+6,yy);return w};
 const table=(head,rows,opt={})=>{need(40);if(opt.title){font('bold',9,MUTE);doc.text(san(opt.title),X0,y);y+=6}
  autoTable(doc,{startY:y,margin:{left:X0,right:PW-X0-CWD,top:TOP,bottom:PH-BOT},theme:'grid',head:head?[head.map(san)]:undefined,body:rows.map(r=>r.map(c=>san(c))),
   styles:{fontSize:opt.fs||8.3,cellPadding:3,textColor:INK,lineColor:LINE,lineWidth:.5,overflow:'linebreak'},headStyles:{fillColor:SOFT,textColor:INK,fontStyle:'bold'},
   columnStyles:opt.cols||{},didParseCell:opt.didParseCell});y=doc.lastAutoTable.finalY+12};
 // equation card
 const eqH=e=>{let h=22+(e.f||[]).length*15+8;if(e.where&&e.where.length)h+=e.where.length*12+6;h+=(e.sub||[]).length*13+8;if(e.basis)h+=wrap(e.basis,CWD-70,8).length*10;if(e.valid)h+=wrap(e.valid,CWD-70,8).length*10;return h+10};
 const eq=e=>{const h=eqH(e);need(h);const y0=y;
  doc.setFillColor(...SOFT);doc.rect(X0,y0,CWD,18,'F');font('bold',9,TEAL);doc.text(san(`Eq. ${e.id}`),X0+8,y0+12);const wId=doc.getTextWidth(san(`Eq. ${e.id}`));font('bold',9,INK);doc.text(san(' \xb7 '+e.title),X0+8+wId,y0+12);
  if(e.ref){font('normal',8,TEAL);doc.text(san(`Ref ${e.ref}`),X0+CWD-8,y0+12,{align:'right'})}
  y=y0+32;const fx=X0+18;doc.setDrawColor(...TEAL);doc.setLineWidth(2);const fy0=y-11;
  (e.f||[]).forEach(l=>{rich(l,fx,y,10.5,'bold');y+=15});doc.line(X0+10,fy0,X0+10,y-11);y+=2;
  if(e.where&&e.where.length){font('normal',8,MUTE);doc.text('Where',X0+18,y);
   e.where.forEach(([sym,val,unit,desc],i)=>{const yy=y+i*12;const ws=rich(sym,X0+60,yy,8.5,'bold',INK);font('normal',8.5,INK);doc.text(san(` = ${val}`),X0+60+ws,yy);const w2=doc.getTextWidth(san(` = ${val}`));font('normal',8,MUTE);doc.text(san(`${unit?unit+'  ':''}${desc||''}`),X0+60+ws+w2+6,yy)});
   y+=e.where.length*12+6}
  (e.sub||[]).forEach((l,i,a)=>{const last=i===a.length-1;rich(cvd(l),X0+18,y,9.5,last?'bold':'normal',last?TEAL:INK,false,true);y+=13});y+=4;
  const lab=(k,v)=>{const L=wrap(v.replace(/_\{([^}]*)\}/g,'$1'),CWD-70,8);font('bold',8,MUTE);doc.text(k,X0+18,y);font('normal',8,MUTE);doc.text(L,X0+60,y);y+=L.length*10};
  if(e.basis)lab('Basis:',e.basis);if(e.valid)lab('Valid:',e.valid);
  doc.setDrawColor(...LINE);doc.setLineWidth(.6);doc.rect(X0,y0,CWD,y-y0+4,'S');y+=14};
 const block=b=>{if(b.t==='h')H2(b.text);else if(b.t==='p')P(b.text,b.sz||9.5,b.col||INK);else if(b.t==='note')P(b.text,8.3,MUTE);else if(b.t==='table')table(b.head,b.rows,b);else if(b.t==='eq')eq(b);
  else if(b.t==='img'){const w=b.w,h=b.h;need(h+24);doc.addImage(b.data,'PNG',X0+(CWD-w)/2,y,w,h);y+=h+12;if(b.caption){font('normal',8.3,MUTE);doc.text(san(b.caption),X0+CWD/2,y,{align:'center'});y+=16}}
  else if(b.t==='ga'){doc.addPage('letter','landscape');b.draw(doc);y=BOT+1}};
 // ---------- cover ----------
 const C=M.company||{};let hx=X0;
 if(!C.logo&&!C.name&&M.brandLogo){try{doc.addImage(M.brandLogo,'PNG',X0,38,34*1336/462,34);hx=-1}catch(e){}}
 if(C.logo){try{const im=new Image();await new Promise(ok=>{im.onload=ok;im.onerror=ok;im.src=C.logo});if(im.width){const h=34,w=Math.min(150,h*im.width/im.height);doc.addImage(C.logo,C.logo.startsWith('data:image/png')?'PNG':'JPEG',X0,40,w,h);hx=X0+w+12}}catch(e){}}
 if(hx>=0){font('bold',12,INK);doc.text(san(C.name||"Green's Lab"),hx,54)}font('normal',8.5,MUTE);if(C.addr&&hx>=0)doc.text(san(C.addr),hx,66);
 font('normal',9,MUTE);doc.text(san('Pressure vessel calculation report'),X0,104);
 font('bold',24,INK);doc.text(san(M.design),X0,130);
 font('normal',9,MUTE);let mx=X0;const meta=san(`${M.units} \xb7 ${M.date} \xb7 `);doc.text(meta,mx,150);mx+=doc.getTextWidth(meta)+2;
 mx+=pill(mx,150,M.statusOk?'All checks pass':`${M.nCheck} to check`,M.statusOk?GREEN:AMBER)+6;if(M.nErr)pill(mx,150,`${M.nErr} not met`,RED);
 font('normal',9.5,INK);doc.text(wrap(M.subtitle,CWD,9.5),X0,170);
 doc.setDrawColor(...INK);doc.setLineWidth(1.2);doc.line(X0,182,X0+CWD,182);
 // figure left, summary right
 const fw=190,fx=X0;y=196;if(M.cover.img){const im=M.cover.img,h=Math.min(430,fw*im.h/im.w),w=h*im.w/im.h;doc.setDrawColor(...LINE);doc.roundedRect(fx,y,fw,h+26,6,6,'S');doc.addImage(im.data,'PNG',fx+(fw-w)/2,y+6,w,h);font('normal',7.5,MUTE);doc.text(san(M.cover.caption||''),fx+fw/2,y+h+18,{align:'center'})}
 const sx=X0+fw+14,sw=CWD-fw-14;let sy=196;
 for(const g of M.cover.summary){font('bold',10.5,INK);doc.text(san(g.title),sx,sy+10);sy+=16;
  autoTable(doc,{startY:sy,margin:{left:sx,right:PW-sx-sw},theme:'plain',body:g.rows.map(r=>r.map(san)),styles:{fontSize:8,cellPadding:{top:3,bottom:3,left:3,right:3},textColor:INK,lineColor:LINE,lineWidth:{bottom:.4}},
   columnStyles:{0:{fontStyle:'bold',cellWidth:sw*0.34},1:{cellWidth:sw*0.52},2:{cellWidth:sw*0.14,halign:'right',textColor:TEAL,fontSize:7.2}},didDrawPage:()=>{}});sy=doc.lastAutoTable.finalY+12}
 // sign-off block: prepared / checked / approved, with lines for signature and date
 if(M.sign&&sy<BOT-74){const g=M.sign,cw=(CWD-150)/3,y0=BOT-66;font('normal',7.5,MUTE);doc.text(san(`Report ${g.dwg?g.dwg+' \xb7 ':''}rev. ${g.rev}${g.revD?' \xb7 '+g.revD:''}`),X0,y0-8);
  [['Prepared',g.by],['Checked',g.chk],['Approved',g.app]].forEach(([k,v],i)=>{const x=X0+i*cw;doc.setDrawColor(...LINE);doc.setLineWidth(.6);doc.line(x,y0+30,x+cw-14,y0+30);font('bold',8,INK);doc.text(san(k),x,y0+6);font('normal',8.5,INK);doc.text(san(v||''),x,y0+20);font('normal',7,MUTE);doc.text(san('Signature / date'),x,y0+40)})}
 // maker mark and traceability at the bottom of the cover
 if(M.brandLogo){try{const h=26,w=h*1336/462;font('normal',7.5,MUTE);doc.text('Prepared with',X0+CWD-w-6,BOT-12,{align:'right'});doc.addImage(M.brandLogo,'PNG',X0+CWD-w,BOT-28,w,h)}catch(e){}}
 font('normal',7.5,MUTE);doc.text(san(`Build ${M.version}   \xb7   Input digest ${M.digest}   \xb7   Generated ${M.generated}`),X0,BOT+2);
 // ---------- status, how to read, contents ----------
 newPage();H1('Run status');
 table(['No.','Subsystem','Item','Where'],M.checks.map(c=>[c.no,c.sub,c.item,c.where]),{cols:{0:{cellWidth:44},1:{cellWidth:90},3:{cellWidth:50,halign:'center'}},didParseCell:d=>{if(d.section==='body'&&d.column.index===0){const s=M.checks[d.row.index].sev;d.cell.styles.textColor=s==='r'?RED:s==='a'?AMBER:MUTE;d.cell.styles.fontStyle='bold'}}});
 P('Each row’s full wording is in Appendix C, under its number.',8.3,MUTE);
 H2('How to read this report');
 table(null,[['Eq. 4.1','A calculation: its formula, the values it reads (Where), the substitution and its result.'],['Table 2.1 \xb7 Fig 1','A table or a figure, numbered by chapter.'],['Ref 3','A reference in Appendix B.'],['! 4','Run status row 4: a warning (!), a requirement not met (x) or a note (i); full wording in Appendix C.'],['Units',`${M.units}. Pressures are gauge unless marked psia.`],['Input digest','A fingerprint of the inputs: it changes whenever any input changes, so two reports with the same digest come from the same design.']],{cols:{0:{cellWidth:90,fontStyle:'bold'}}});
 need(40+(M.chapters.length+M.appendices.length)*15+10);H2('Contents');const tocY=y,tocPage=doc.getNumberOfPages();y+=(M.chapters.length+M.appendices.length)*15+10;
 // ---------- chapters ----------
 const pages=[];
 let first=true;for(const ch of M.chapters){if(first||y>TOP+(BOT-TOP)*0.55)newPage();else y+=18;first=false;pages.push(doc.getNumberOfPages());H1(`${ch.no}  ${ch.title}`);ch.blocks.forEach(block)}
 for(const ap of M.appendices){if(ap.ga){doc.addPage('letter','landscape');pages.push(doc.getNumberOfPages());font('bold',12,INK);doc.text(san(`${ap.no}  ${ap.title}`),X0,52);ap.ga(doc);y=BOT+1;continue}
  newPage();pages.push(doc.getNumberOfPages());H1(`${ap.no}  ${ap.title}`);ap.blocks.forEach(block)}
 // contents with page numbers
 doc.setPage(tocPage);let ty=tocY;[...M.chapters,...M.appendices].forEach((c,i)=>{font('bold',9.5,TEAL);doc.text(san(String(c.no)),X0,ty);font('normal',9.5,INK);doc.text(san(c.title),X0+22,ty);
  const bl=c.blocks||[{t:'ga'}],cnt=bl.filter(b=>b.t==='eq').length,tb=bl.filter(b=>b.t==='table').length,fg=bl.filter(b=>b.t==='img'||b.t==='ga').length;
  font('normal',8,MUTE);doc.text(san([cnt?`${cnt} equation${cnt>1?'s':''}`:'',tb?`${tb} table${tb>1?'s':''}`:'',fg?`${fg} figure${fg>1?'s':''}`:''].filter(Boolean).join(' \xb7 ')),X0+260,ty);
  font('normal',9.5,INK);doc.text(String(pages[i]),X0+CWD,ty,{align:'right'});ty+=15});
 // header and footer on every page
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);const ls=doc.internal.pageSize.getWidth()>700,W=ls?792:612,Hh=ls?612:792;
  if(i>1){font('normal',7.5,MUTE);doc.text(san(C.name||"Green's Lab"),X0,32);doc.text(san(`Calculation report \xb7 ${M.design}`),W-X0,32,{align:'right'});doc.setDrawColor(...LINE);doc.setLineWidth(.5);doc.line(X0,38,W-X0,38)}
  font('normal',7.2,MUTE);doc.text(san(`Green's Lab ${M.version} \xb7 input digest ${M.digest} \xb7 ${M.generated}`),X0,Hh-26);doc.text(`Page ${i} of ${n}`,W-X0,Hh-26,{align:'right'})}
 return doc}
