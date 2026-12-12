// Imperial -> SI display. Calculations stay in US customary units (the units the code formulas use);
// this module converts what is shown: input fields both ways, and numbers followed by a unit in any text.
export const FIELD_SI={'°F':['°C',v=>(v-32)/1.8,v=>v*1.8+32],'psig':['bar(g)',v=>v*0.0689476,v=>v/0.0689476],'psi':['bar',v=>v*0.0689476,v=>v/0.0689476],
 'in':['mm',v=>v*25.4,v=>v/25.4],'ft':['m',v=>v*0.3048,v=>v/0.3048],'ft/s':['m/s',v=>v*0.3048,v=>v/0.3048],'ft³':['m³',v=>v*0.0283168,v=>v/0.0283168],
 'TR':['kW',v=>v*3.51685,v=>v/3.51685],'lb':['kg',v=>v*0.453592,v=>v/0.453592],'lb/h':['kg/h',v=>v*0.453592,v=>v/0.453592],'gal/day':['L/day',v=>v*3.78541,v=>v/3.78541],
 'MBH':['kW',v=>v*0.293071,v=>v/0.293071],'BTU/h·ft²':['W/m²',v=>v*3.15459,v=>v/3.15459],'BTU·in/h·ft²·°F':['W/m·K',v=>v*0.144228,v=>v/0.144228],'BTU/h·ft²·°F':['W/m²·K',v=>v*5.67826,v=>v/5.67826],'$/lb':['$/kg',v=>v*2.20462,v=>v/2.20462],'$/ft':['$/m',v=>v/0.3048,v=>v*0.3048],
 '$/ft²':['$/m²',v=>v/0.092903,v=>v*0.092903],'$/in':['$/mm',v=>v/25.4,v=>v*25.4],'lb/in NPS':['N/mm DN',v=>v*4.44822/25,v=>v*25/4.44822],'lb·ft/in²':['N·m/mm²',v=>v*1.35582/625,v=>v*625/1.35582],
 'mph':['m/s',v=>v*0.44704,v=>v/0.44704],'°F/100 ft':['K/100 m',v=>v/1.8/0.3048,v=>v*1.8*0.3048],'psi/100 ft':['kPa/100 m',v=>v*6.89476/0.3048,v=>v*0.3048/6.89476],'lb·ft':['N·m',v=>v*1.35582,v=>v/1.35582]};
export const DNOF=n=>DN[n];
const DN={0.5:15,0.75:20,1:25,1.25:32,1.5:40,2:50,2.5:65,3:80,4:100,5:125,6:150,8:200,10:250,12:300,14:350,16:400,18:450,20:500,24:600};
const UF={'½':.5,'¼':.25,'¾':.75,'⅛':.125,'⅜':.375,'⅝':.625,'⅞':.875};
const num=s=>parseFloat(String(s).replace(/,/g,''));
const fmt=(v,ref)=>{const a=Math.abs(v),d=a>=1000?0:a>=100?1:a>=10?1:a>=1?2:3;return v.toLocaleString('en-US',{minimumFractionDigits:0,maximumFractionDigits:Math.max(d,(String(ref).split('.')[1]||'').length>2?d+1:d)})};
// unit regex: longest first. Each entry: [imperial pattern, SI unit, factor or function]
const U=[['BTU·in/h·ft²·°F','W/m·K',0.144228],['BTU/hr?·ft²·°F','W/m²·K',5.67826],['BTU/h·ft²','W/m²',3.15459],['Btu/h','kW',1/3412.14],['lb/ft³','kg/m³',16.0185],['lb/min','kg/min',0.453592],['lb/h','kg/h',0.453592],['lb/in³','kg/m³',27679.9],
 ['Btu/lb','kJ/kg',2.326],['BTU/lb','kJ/kg',2.326],['ft³/s','m³/s',0.0283168],['ft³/min','m³/min',0.0283168],['ft³','m³',0.0283168],['ft²','m²',0.092903],['ft/s','m/s',0.3048],
 ['in⁴','cm⁴',41.6231],['in²','cm²',6.4516],['lb·ft','N·m',1.35582],['psig','bar(g)',0.0689476],['psia','bar(a)',0.0689476],['psi','~p',0],['°F','°C','T'],['gpm','m³/h',0.227125],['mph','m/s',0.44704],['psf','kPa',0.0478803],
 ['gal/day','L/day',3.78541],['gal','L',3.78541],['MBH','kW',0.293071],['TR','kW',3.51685],['hp','kW',0.7457],['ft','m',0.3048],['in','mm',25.4],['lb','kg',0.453592]];
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const NUM='(−|-)?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)';
const RE=new RegExp(`${NUM}(\\s?)(${U.map(u=>esc(u[0]).replace('BTU/hr\\?','BTU/hr?')).join('|')})(?![A-Za-z²³⁴])`,'gi');
function conv(sign,n,unit0){const up=unit0===unit0.toUpperCase()&&/[A-Z]/.test(unit0),unit=unit0,v=(sign?-1:1)*num(n),u=U.find(x=>new RegExp('^'+esc(x[0]).replace('BTU/hr\\?','BTU/hr?')+'$','i').test(unit));if(!u)return null;const r=conv0(u,v);if(r&&up)r[1]=r[1].toUpperCase();return r}
function conv0(u,v){
 if(u[2]==='T')return[(v-32)/1.8,'°C'];if(u[1]==='~p'){const a=Math.abs(v);return a>=1500?[v*0.00689476,'MPa']:[v*0.0689476,'bar']}return[v*u[2],u[1]]}
// mode 'replace': 250 psig -> 17.2 bar(g); 'dual': 250 psig (17.2 bar(g))
export function toSI(text,mode='replace'){if(text==null)return text;let s=String(text);
 // NPS -> DN
 s=s.replace(/NPS\s?(\d+(?:\.\d+)?)?([½¼¾])?"/g,(m,a,b)=>{const v=(a?+a:0)+(b?UF[b]:0);return DN[v]?`DN ${DN[v]}`:m});
 // inch marks: fractions and mixed numbers, then decimals followed by "
 s=s.replace(/(?:(\d+)[\s-])?(\d+)\/(\d+)"/g,(m,w,a,b)=>{const v=(w?+w:0)+a/b;return mode==='dual'?`${m} (${fmt(v*25.4,1)} mm)`:`${fmt(v*25.4,'1.0')} mm`});
 s=s.replace(/(\d+)([½¼¾⅛⅜⅝⅞])"/g,(m,w,f)=>{const v=+w+UF[f];return mode==='dual'?`${m} (${fmt(v*25.4,1)} mm)`:`${fmt(v*25.4,'1.0')} mm`});
 s=s.replace(/(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)"(?!\w)/g,(m,a)=>{const v=num(a);return mode==='dual'?`${m} (${fmt(v*25.4,1)} mm)`:`${fmt(v*25.4,a)} mm`});
 // "a / b unit", "a – b unit", "a to b unit": the first number takes the unit of the second
 const UN=U.map(u=>esc(u[0]).replace('BTU/hr\\?','BTU/hr?')).join('|');
 const NUMS='(?:−|-)?(?:\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)';
 s=s.replace(new RegExp(`((?:${NUMS}\\s?(?:/|–|to|of)\\s?)+${NUMS})(\\s?)(${UN})(?![A-Za-z²³⁴])`,'gi'),(m,list,sp,unit)=>{const parts=list.split(/(\s?(?:\/|–|to|of)\s?)/);const out=[];let unitOut=null;
  for(let k=0;k<parts.length;k++){if(k%2){out.push(parts[k]);continue}const mm=parts[k].match(/^(−|-)?(.*)$/),c=conv(mm[1],mm[2],unit);if(!c)return m;unitOut=c[1];out.push(fmt(c[0],mm[2]).replace(/^-/,'−'))}
  const t=`${out.join('')} ${unitOut}`;return mode==='dual'?`${m} (${t})`:t});
 s=s.replace(RE,(m,sign,n,sp,unit)=>{const c=conv(sign,n,unit);if(!c)return m;const t=`${fmt(c[0],n)} ${c[1]}`.replace(/^-/,'−');return mode==='dual'?`${m} (${t})`:t});
 return s}
// convert text nodes of an HTML string (leaves tags and attributes alone)
export function htmlToSI(html){return String(html).replace(/>([^<]+)</g,(m,t)=>'>'+toSI(t)+'<')}
