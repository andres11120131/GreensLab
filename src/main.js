import * as THREE from 'three';
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js';
import {Capacitor} from '@capacitor/core';
import '@fontsource/inter/400.css';import '@fontsource/inter/500.css';import '@fontsource/inter/600.css';
import '@fontsource/barlow-semi-condensed/500.css';import '@fontsource/barlow-semi-condensed/600.css';import '@fontsource/barlow-semi-condensed/700.css';

{
const NH3=[[-60,5.535,43.89,0.02231,49.65,660.28],[-55,6.522,43.685,0.02601,54.91,662.26],[-50,7.65,43.479,0.03019,60.19,664.21],[-45,8.934,43.271,0.03489,65.47,666.13],[-40,10.39,43.062,0.04018,70.77,668.02],[-35,12.033,42.851,0.04609,76.09,669.88],[-30,13.882,42.64,0.05268,81.41,671.7],[-25,15.955,42.426,0.06,86.75,673.49],[-20,18.271,42.211,0.06811,92.1,675.24],[-15,20.851,41.995,0.07707,97.47,676.96],[-10,23.716,41.777,0.08695,102.85,678.64],[-5,26.888,41.557,0.09781,108.24,680.28],[0,30.389,41.335,0.10971,113.65,681.88],[5,34.245,41.111,0.12274,119.07,683.44],[10,38.478,40.886,0.13696,124.5,684.95],[15,43.115,40.658,0.15245,129.96,686.43],[20,48.181,40.429,0.1693,135.42,687.85],[25,53.704,40.197,0.18758,140.91,689.23],[30,59.712,39.963,0.20738,146.41,690.56],[35,66.233,39.727,0.2288,151.93,691.84],[40,73.295,39.488,0.25194,157.47,693.07],[45,80.93,39.247,0.27689,163.02,694.24],[50,89.168,39.004,0.30376,168.6,695.36],[55,98.039,38.758,0.33266,174.2,696.42],[60,107.577,38.509,0.3637,179.83,697.42],[65,117.813,38.258,0.39701,185.47,698.36],[70,128.78,38.003,0.43272,191.14,699.23],[75,140.513,37.746,0.47096,196.84,700.04],[80,153.046,37.485,0.51188,202.57,700.77],[85,166.415,37.221,0.55562,208.32,701.44],[90,180.654,36.953,0.60235,214.11,702.03],[95,195.8,36.682,0.65225,219.93,702.54],[100,211.89,36.407,0.70549,225.78,702.97],[105,228.961,36.128,0.76227,231.67,703.32],[110,247.051,35.845,0.8228,237.6,703.58],[115,266.199,35.557,0.88732,243.57,703.75],[120,286.444,35.265,0.95605,249.58,703.82]];
// NPS, OD, ID, schedule (Sch 80 ≤ 1½", Sch 40 ≥ 2")
const PIPE=[[1,1.315,0.957,'80'],[1.25,1.66,1.278,'80'],[1.5,1.9,1.5,'80'],[2,2.375,2.067,'40'],[2.5,2.875,2.469,'40'],[3,3.5,3.068,'40'],[4,4.5,4.026,'40'],[5,5.563,5.047,'40'],[6,6.625,6.065,'40'],[8,8.625,7.981,'40'],[10,10.75,10.02,'40'],[12,12.75,11.938,'40'],[14,14,13.124,'40'],[16,16,15,'40'],[18,18,16.876,'40'],[20,20,18.812,'40'],[24,24,22.624,'40']];
const PLATE=[0.1875,0.25,0.3125,0.375,0.4375,0.5,0.5625,0.625,0.6875,0.75,0.875,1,1.125,1.25,1.375,1.5,1.75,2];
const STD_ID=[24,30,36,42,48,54,60,66,72,84,96,108,120];
const DEF={Pext:15,npMfr:'',npSerial:'',npNB:'',npYear:new Date().getFullYear(),supType:'auto',Hleg:36,Cs:0.2,bSad:8,fc:3000,cRV:900,c3W:1600,oilRate:2,opInt:7,xNH3:50,opFill:70,boil:2,Uhg:40,tvRate:3000,tvCyc:6,tvUse:70,Tcp:50,QL:200,Ti:20,Td:180,Qi:0,icMode:'open',app:10,sub:24,Uc:100,vDis:50,cCoil:45,Qoil:600,nts:3,tres:5,vTs:2,typ:'lpr',Tc:95,chg:6000,fill:80,op:30,vDrain:1.67,vLiq:4,ori:'v',LD:3,Q:200,Te:-20,n:4,Tf:95,K:0.10,Dsel:'auto',th:2,Vev:60,fs:30,hLL:12,pd:48,npshr:6,loss:1,vWet:40,vDry:66,vPump:3,vFeed:5,P:250,Tmax:120,mdmt:-50,S:20000,E:0.85,CA:0.0625,cPl:1.00,cHd:2.50,cNz:220,cSup:3.00,rate:95,hEng:24,cEng:140,cStamp:2500,cPaint:6,ins:'yes',cIns:45,cFr:0.15,pCont:10,pMar:20};
const PRESETS=[{Q:200,Te:-20,n:4,Tf:95},{Q:150,Te:-40,n:4,Tf:20},{Q:300,Te:-45,n:5,Tf:20,Vev:120},{Q:120,Te:20,n:3,Tf:95,Vev:40},{Q:400,Te:-30,n:4,Tf:95,Vev:150,ori:'h',LD:3},{typ:'rec',ori:'h',Q:300,Te:-20,Tc:95,chg:8000,P:300,mdmt:-20,Tmax:150},{typ:'ic',ori:'v',P:250,mdmt:-20,Tmax:250,QL:250,Te:-30,Ti:20,Tc:95,Td:190},{typ:'ic',ori:'v',P:250,mdmt:-20,Tmax:250,QL:250,Te:-30,Ti:20,Tc:95,Td:190,icMode:'coil'},{typ:'tsr',ori:'h',P:300,mdmt:-20,Tmax:150,Q:400,Te:-20,Tc:95,Qoil:900},{typ:'op',ori:'v',P:250,mdmt:-50,Tmax:150,Te:-20,Tc:95,LD:3,oilRate:3,opInt:7},{typ:'tv',ori:'v',P:300,mdmt:-50,Tmax:250,Te:-20,Tc:95,LD:2.5,tvRate:3000,tvCyc:6},{typ:'cpr',ori:'h',P:300,mdmt:-20,Tmax:150,Q:300,Te:-20,Tc:95,Tcp:50,chg:6000}];
const TYPES={lpr:{short:'Recirculator',tag:'R',def:{}},rec:{short:'HP receiver',tag:'HPR',def:{typ:'rec',ori:'h',P:300,mdmt:-20,Tmax:150}},
 ic:{short:'Intercooler',tag:'IC',def:{typ:'ic',ori:'v',P:250,mdmt:-20,Tmax:250,Te:-30,Ti:20,Tc:95}},tsr:{short:'Thermosiphon receiver',tag:'TSR',def:{typ:'tsr',ori:'h',P:300,mdmt:-20,Tmax:150,Q:300,Te:-20,Tc:95}},
 op:{short:'Oil pot',tag:'OP',def:{typ:'op',ori:'v',P:250,mdmt:-50,Tmax:150,Te:-20,Tc:95,LD:3}},tv:{short:'Transfer vessel',tag:'TV',def:{typ:'tv',ori:'v',P:300,mdmt:-50,Tmax:250,Te:-20,Tc:95,LD:2.5}},
 cpr:{short:'Controlled-pressure receiver',tag:'CPR',def:{typ:'cpr',ori:'h',P:300,mdmt:-20,Tmax:150,Q:300,Te:-20,Tc:95,Tcp:50,chg:6000}}};
const OP_ID=[8,10,12,16,20,24,30,36];
const STEPS=[['process','Process'],['vessel','Vessel & levels'],['nozzles','Nozzles'],['mech','Mechanical'],['sup','Supports'],['quote','Quote'],['report','Report']];
const FIELDS={
 process:[['Q','Refrigeration load','TR',1,'Total evaporator load served by this vessel'],['Te','Saturated suction temperature','°F',1,'Vessel operating temperature'],['n','Recirculation rate','× evap',0.5,'Pumped liquid ÷ liquid evaporated'],['Tf','Make-up liquid temperature','°F',1,'High-pressure liquid (95 °F) or from intercooler']],
 vessel:[['ori','Orientation','',0,''],['LD','Length ÷ ID (horizontal)','–',0.5,'Shell T/T length over diameter'],['K','Separation factor K','ft/s',0.01,'Souders-Brown, vertical gravity separator'],['Dsel','Vessel inside diameter','in',0,''],['th','Pump operating band','min',0.5,'Minutes of pumped flow between NLL and LALL'],['Vev','Evaporator internal volume','ft³',5,'Liquid that can return on load swings / defrost'],['fs','Surge fraction','%',5,'Share of evaporator volume to absorb'],['hLL','Low-low level (LALL)','in',1,'Above bottom tangent, pump protection'],['pd','Pump centreline below vessel bottom','in',1,'BTL if vertical'],['npshr','Pump NPSH required','ft',0.5,''],['loss','Suction line losses','ft',0.5,'']],
 nozzles:[['vWet','Wet return vapor velocity limit','ft/s',1,'Based on vapor from evaporators'],['vDry','Dry suction velocity limit','ft/s',1,'To compressors'],['vPump','Pump suction velocity limit','ft/s',0.5,'Keep low for NPSH'],['vFeed','Make-up liquid velocity limit','ft/s',0.5,'']],
 quote:[['cPl','Plate, SA-516-70','$/lb',0.05,'Includes 15 % drop/scrap'],['cHd','Formed 2:1 heads','$/lb',0.1,'Purchased, formed and trimmed'],['cNz','Nozzle installed','$/in NPS',10,'Pipe, Class 300 flange, reinforcement, welding'],['cSup','Supports, fabricated','$/lb',0.1,'Legs or saddles, about 8 % of dry weight'],['rate','Shop labor rate','$/h',5,''],['hEng','Engineering & drawings','h',2,''],['cEng','Engineering rate','$/h',5,''],['cStamp','Hydrotest, U-stamp, NB registration','$',100,''],['cPaint','Prime & paint','$/ft²',0.5,''],['cCoil','Internal coil, installed','$/ft',1,'Intercooler subcooling coil'],['cRV','Relief valve, each','$',50,''],['c3W','Three-way valve (dual relief)','$',50,''],['ins','Cold insulation','',0,'Polyiso + aluminum jacket'],['cIns','Insulation installed','$/ft²',1,''],['cFr','Freight','$/lb',0.01,''],['pCont','Contingency','%',1,''],['pMar','Overhead & margin','%',1,'']],
 report:[['npMfr','Manufacturer (certificate holder)','',0,'Shown on the nameplate'],['npSerial','Manufacturer serial no.','',0,''],['npNB','National Board no.','',0,'Leave blank until registered'],['npYear','Year built','',1,'']],
 sup:[['supType','Support type (vertical)','',0,'Horizontal vessels always use two saddles'],['Hleg','Leg / skirt height to BTL','in',1,'Vertical vessels'],['Cs','Lateral load coefficient','× W',0.05,'Seismic or other lateral load as a fraction of operating weight'],['bSad','Saddle width','in',1,'Horizontal vessels, 120° saddles'],['fc','Concrete strength','psi',500,'Base-plate bearing']],
 mech:[['P','Design pressure','psig',5,''],['Pext','External design pressure','psi',1,'15 = full vacuum; 0 = not rated'],['Tmax','Design temperature (max)','°F',5,''],['mdmt','MDMT','°F',5,'Minimum design metal temperature'],['S','Allowable stress S','psi',100,'SA-516-70, ASME II-D'],['E','Joint efficiency E','–',0,'UW-12'],['CA','Corrosion allowance','in',0.0625,'']]};
const RFIELDS={process:[['Q','Refrigeration load','TR',1,'Plant load served by this receiver'],['Te','Saturated suction temperature','°F',1,'Sets the refrigerant mass flow'],['Tc','Condensing temperature','°F',1,'Receiver operating temperature']],
 vessel:[['ori','Orientation','',0,''],['LD','Length ÷ ID','–',0.5,'Shell T/T length over diameter'],['Dsel','Vessel inside diameter','in',0,''],['chg','Charge to store at pump-down','lb',100,'Ammonia the receiver must hold'],['fill','Fill limit at pump-down','% vol',1,'Common practice 80–90 %; check the owner spec'],['op','Normal operating level','% vol',1,'']],
 nozzles:[['vDrain','Condenser drain velocity limit','ft/s',0.1,'Gravity drain, about 100 fpm'],['vLiq','Liquid outlet velocity limit','ft/s',0.5,'']]};
const ICF={process:[['QL','Low-stage load','TR',5,'Refrigeration served by the low-stage compressors'],['Te','Low-stage suction temperature','°F',1,''],['Ti','Intermediate temperature','°F',1,'Intercooler saturation temperature'],['Tc','Condensing temperature','°F',1,''],['Td','Low-stage discharge temperature','°F',5,'Gas entering the dip pipe'],['Qi','Intermediate-temperature load','TR',5,'Evaporators fed from the intercooler (optional)'],['icMode','Liquid to low stage','',0,''],['app','Coil approach','°F',1,'Subcooled liquid leaves at intermediate + approach']],
 vessel:[['Dsel','Vessel inside diameter','in',0,''],['K','Separation factor K','ft/s',0.01,'Souders-Brown; keep low, gas bubbles through liquid'],['sub','Dip-pipe submergence at LALL','in',1,'Liquid above the gas distributor'],['th','Liquid holdup band','min',0.5,'Minutes of liquid feed between LALL and NLL'],['hLL','Minimum LALL','in',1,'Above bottom tangent'],['Uc','Coil U (if coil)','BTU/h·ft²·°F',5,'Liquid inside, boiling ammonia outside']],
 nozzles:[['vDis','Discharge gas velocity limit','ft/s',1,'Low-stage discharge to dip pipe'],['vDry','High-stage suction velocity limit','ft/s',1,''],['vLiq','Liquid outlet velocity limit','ft/s',0.5,''],['vFeed','Make-up liquid velocity limit','ft/s',0.5,'']]};
const TSRF={process:[['Q','Plant load','TR',5,'Sets condenser drain flow through the TSR'],['Te','Saturated suction temperature','°F',1,''],['Tc','Condensing temperature','°F',1,'TSR operating temperature'],['Qoil','Oil cooling load','MBH',10,'Heat rejected in thermosiphon oil coolers'],['nts','Thermosiphon circulation ratio','× evap',0.5,'Liquid supplied ÷ liquid evaporated']],
 vessel:[['ori','Orientation','',0,''],['LD','Length ÷ ID','–',0.5,''],['Dsel','Vessel inside diameter','in',0,''],['tres','Liquid reserve for oil cooling','min',0.5,'Many compressor makers ask for about 5 min; check yours'],['K','Separation factor K','ft/s',0.01,'Souders-Brown']],
 nozzles:[['vDrain','Condenser drain / overflow velocity limit','ft/s',0.1,'Gravity drain, about 100 fpm'],['vTs','Thermosiphon supply velocity limit','ft/s',0.1,'Gravity feed to oil coolers'],['vWet','Thermosiphon return velocity limit','ft/s',1,'Vapor basis'],['vDry','Vent velocity limit','ft/s',1,'']]};
const OPF={process:[['Te','Low-side temperature','°F',1,'Pot operates at the pressure of the vessels it drains'],['Tc','Condensing temperature','°F',1,'Hot gas available for boil-off'],['oilRate','Oil collected','gal/day',0.5,'Oil reaching the low side'],['opInt','Days between oil drains','days',1,''],['xNH3','Ammonia in drained mixture','% vol',5,'Liquid NH₃ carried in with the oil'],['boil','Boil-off time','h',0.5,'Time to drive off the ammonia before draining'],['Uhg','Hot-gas coil U','BTU/h·ft²·°F',5,'Condensing NH₃ inside, oil and NH₃ outside']],
 vessel:[['Dsel','Vessel inside diameter','in',0,''],['LD','Length ÷ ID','–',0.5,''],['opFill','Fill limit at drain time','% vol',5,'']],nozzles:[['vDry','Vent velocity limit','ft/s',1,'']]};
const TVF={process:[['Te','Source vessel temperature','°F',1,'Liquid drains in at this pressure'],['Tc','Condensing temperature','°F',1,'Hot gas pushes liquid out at this pressure'],['tvRate','Liquid to transfer','lb/h',100,'Average liquid returned to the high side'],['tvCyc','Maximum cycles per hour','1/h',1,'Fill, pressurize, drain and vent']],
 vessel:[['ori','Orientation','',0,''],['LD','Length ÷ ID','–',0.5,''],['Dsel','Vessel inside diameter','in',0,''],['tvUse','Usable volume, LAL to LAH','% vol',5,'']],nozzles:[['vDrain','Liquid inlet velocity limit','ft/s',0.1,'Gravity fill'],['vLiq','Liquid outlet velocity limit','ft/s',0.5,''],['vDry','Hot gas and vent velocity limit','ft/s',1,'']]};
const CPRF={process:[['Q','Plant load','TR',5,''],['Te','Saturated suction temperature','°F',1,''],['Tc','Condensing temperature','°F',1,''],['Tcp','Controlled saturation temperature','°F',1,'Receiver held at this pressure']],
 vessel:[['ori','Orientation','',0,''],['LD','Length ÷ ID','–',0.5,''],['Dsel','Vessel inside diameter','in',0,''],['chg','Charge to store at pump-down','lb',100,''],['fill','Fill limit at pump-down','% vol',1,''],['op','Normal operating level','% vol',1,''],['K','Separation factor K','ft/s',0.01,'Flash gas separation']],
 nozzles:[['vWet','Inlet velocity limit (vapor basis)','ft/s',1,'Flashing liquid from the HP float'],['vLiq','Liquid outlet velocity limit','ft/s',0.5,''],['vDry','Flash gas vent velocity limit','ft/s',1,'']]};
const XF={rec:RFIELDS,ic:ICF,tsr:TSRF,op:OPF,tv:TVF,cpr:CPRF};
const FF=()=>({...FIELDS,...(XF[S.typ]||{})});
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fm=(x,d=0)=>isFinite(x)?x.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}):'–';
const frac=x=>{let n=Math.round(x*16),d=16;while(n%2===0&&d>1){n/=2;d/=2}return (d===1?n:(n>d?Math.floor(n/d)+' '+(n%d)+'/'+d:n+'/'+d))+'"'};
const nps=n=>(n===1.25?'1¼':n===1.5?'1½':n===2.5?'2½':n)+'"';
let S={...DEF},step='process',view='el',name='Recirculator R-101',R=null;
try{const o=JSON.parse(localStorage.getItem('greenmill.v1')||'{}');if(o.S)S={...DEF,...o.S};if(o.step)step=o.step;if(o.name)name=o.name}catch(e){}
let LIB=[];try{LIB=JSON.parse(localStorage.getItem('greenmill.designs')||'[]')}catch(e){}
const saveLib=()=>{try{localStorage.setItem('greenmill.designs',JSON.stringify(LIB))}catch(e){toast('This browser blocked saving.')}};
const save=()=>{try{localStorage.setItem('greenmill.v1',JSON.stringify({S,step,name}))}catch(e){}};

function sat(F){const a=NH3;if(F<=a[0][0])return row(a[0],a[0],0);if(F>=a[a.length-1][0])return row(a[a.length-1],a[a.length-1],0);
 const i=Math.floor((F-a[0][0])/5),r0=a[i],r1=a[i+1];return row(r0,r1,(F-r0[0])/5)}
const SH={"Ti":[-30,-25,-20,-15,-10,-5,0,5,10,15,20,25,30,35,40,45,50,55,60],"T":[-20,-10,0,10,20,30,40,50,60,70,80,90,100,110,120,130,140,150,160,170,180,190,200,210,220,230,240,250,260,270,280,290,300,310,320,330,340,350,360,370,380,390,400],"h":[[677.11,682.46,687.75,693.01,698.23,703.43,708.61,713.78,718.94,724.1,729.25,734.41,739.58,744.75,749.93,755.13,760.34,765.56,770.8,776.06,781.34,786.64,791.96,797.29,802.65,808.03,813.44,818.86,824.31,829.78,835.27,840.79,846.33,851.9,857.48,863.09,868.73,874.39,880.07,885.78,891.51,897.27,903.05],[676.23,681.67,687.04,692.36,697.64,702.89,708.11,713.32,718.51,723.7,728.88,734.07,739.25,744.45,749.65,754.86,760.08,765.32,770.58,775.85,781.13,786.44,791.77,797.11,802.48,807.87,813.27,818.71,824.16,829.63,835.13,840.66,846.2,851.77,857.36,862.98,868.62,874.28,879.97,885.68,891.41,897.17,902.95],[0,680.78,686.23,691.63,696.97,702.28,707.55,712.8,718.03,723.26,728.47,733.68,738.89,744.11,749.33,754.56,759.8,765.05,770.32,775.6,780.9,786.22,791.55,796.91,802.28,807.68,813.09,818.53,823.99,829.47,834.98,840.5,846.05,851.63,857.22,862.84,868.49,874.16,879.85,885.56,891.3,897.06,902.85],[0,679.77,685.32,690.8,696.22,701.59,706.92,712.22,717.5,722.76,728.01,733.25,738.49,743.73,748.97,754.22,759.48,764.75,770.03,775.33,780.64,785.97,791.31,796.68,802.06,807.47,812.89,818.34,823.8,829.29,834.8,840.34,845.89,851.47,857.07,862.7,868.35,874.02,879.71,885.43,891.17,896.94,902.73],[0,0,684.3,689.88,695.38,700.82,706.22,711.57,716.9,722.2,727.49,732.77,738.04,743.3,748.57,753.84,759.12,764.41,769.71,775.02,780.35,785.69,791.05,796.43,801.82,807.23,812.67,818.12,823.6,829.09,834.61,840.15,845.71,851.3,856.9,862.53,868.19,873.86,879.56,885.29,891.03,896.8,902.6],[0,0,683.16,688.84,694.44,699.97,705.43,710.85,716.23,721.59,726.92,732.23,737.54,742.83,748.13,753.43,758.73,764.04,769.36,774.69,780.03,785.38,790.76,796.14,801.55,806.97,812.42,817.88,823.37,828.87,834.4,839.94,845.51,851.1,856.72,862.35,868.01,873.69,879.4,885.13,890.88,896.65,902.45],[0,0,0,687.69,693.39,699.01,704.56,710.05,715.49,720.9,726.28,731.64,736.98,742.31,747.64,752.97,758.29,763.62,768.96,774.31,779.67,785.04,790.43,795.83,801.25,806.69,812.14,817.62,823.11,828.62,834.16,839.71,845.29,850.89,856.51,862.15,867.82,873.51,879.22,884.95,890.71,896.49,902.29],[0,0,0,686.4,692.22,697.94,703.58,709.15,714.67,720.14,725.57,730.98,736.36,741.74,747.1,752.45,757.81,763.17,768.53,773.9,779.28,784.67,790.07,795.49,800.92,806.37,811.84,817.33,822.83,828.35,833.9,839.46,845.05,850.65,856.28,861.93,867.61,873.3,879.02,884.76,890.52,896.3,902.11],[0,0,0,0,690.92,696.76,702.5,708.16,713.76,719.29,724.79,730.25,735.68,741.1,746.5,751.89,757.28,762.66,768.05,773.44,778.85,784.26,789.68,795.11,800.56,806.03,811.51,817.0,822.52,828.06,833.61,839.19,844.78,850.4,856.03,861.69,867.37,873.07,878.8,884.54,890.31,896.1,901.92],[0,0,0,0,689.47,695.44,701.3,707.06,712.75,718.36,723.93,729.45,734.94,740.4,745.84,751.27,756.69,762.11,767.53,772.95,778.37,783.8,789.24,794.7,800.16,805.64,811.14,816.65,822.18,827.73,833.3,838.88,844.49,850.11,855.76,861.43,867.11,872.82,878.56,884.31,890.08,895.88,901.7],[0,0,0,0,0,693.98,699.97,705.85,711.63,717.33,722.97,728.56,734.11,739.63,745.12,750.59,756.05,761.5,766.95,772.4,777.85,783.31,788.77,794.24,799.73,805.23,810.74,816.27,821.81,827.37,832.95,838.55,844.17,849.8,855.46,861.14,866.83,872.55,878.29,884.05,889.84,895.64,901.47],[0,0,0,0,0,692.36,698.5,704.5,710.4,716.2,721.92,727.59,733.2,738.78,744.32,749.84,755.34,760.84,766.32,771.8,777.28,782.76,788.25,793.75,799.25,804.77,810.3,815.85,821.41,826.98,832.58,838.19,843.82,849.46,855.13,860.82,866.53,872.25,878.0,883.77,889.56,895.38,901.21],[0,0,0,0,0,0,696.87,703.02,709.04,714.95,720.77,726.52,732.21,737.85,743.45,749.02,754.57,760.11,765.63,771.14,776.65,782.17,787.68,793.2,798.73,804.27,809.82,815.39,820.96,826.56,832.17,837.79,843.43,849.09,854.77,860.47,866.19,871.93,877.69,883.47,889.27,895.09,900.93],[0,0,0,0,0,0,695.07,701.38,707.54,713.58,719.5,725.35,731.12,736.83,742.5,748.13,753.73,759.31,764.87,770.43,775.98,781.52,787.07,792.61,798.17,803.73,809.3,814.89,820.48,826.09,831.72,837.36,843.02,848.69,854.39,860.1,865.83,871.58,877.35,883.14,888.95,894.78,900.63],[0,0,0,0,0,0,0,699.57,705.89,712.06,718.11,724.06,729.92,735.72,741.46,747.15,752.81,758.44,764.05,769.65,775.24,780.82,786.39,791.97,797.55,803.14,808.74,814.34,819.96,825.59,831.23,836.89,842.57,848.26,853.97,859.69,865.43,871.2,876.98,882.78,888.6,894.44,900.3],[0,0,0,0,0,0,0,697.57,704.07,710.4,716.58,722.65,728.62,734.5,740.32,746.09,751.81,757.5,763.16,768.8,774.43,780.05,785.66,791.28,796.89,802.5,808.13,813.76,819.4,825.05,830.71,836.39,842.08,847.79,853.51,859.25,865.01,870.78,876.58,882.39,888.22,894.08,899.95],[0,0,0,0,0,0,0,0,702.07,708.57,714.91,721.11,727.19,733.17,739.08,744.93,750.72,756.47,762.19,767.88,773.56,779.22,784.87,790.52,796.17,801.81,807.46,813.12,818.78,824.46,830.14,835.84,841.55,847.28,853.02,858.77,864.55,870.34,876.14,881.97,887.82,893.68,899.56],[0,0,0,0,0,0,0,0,699.86,706.56,713.07,719.41,725.62,731.72,737.73,743.66,749.53,755.36,761.14,766.89,772.61,778.32,784.02,789.7,795.38,801.06,806.75,812.43,818.12,823.82,829.53,835.25,840.98,846.73,852.48,858.26,864.05,869.85,875.68,881.52,887.38,893.25,899.15],[0,0,0,0,0,0,0,0,0,704.35,711.05,717.56,723.92,730.14,736.26,742.29,748.25,754.14,759.99,765.81,771.59,777.35,783.09,788.82,794.54,800.26,805.97,811.69,817.41,823.13,828.87,834.61,840.37,846.13,851.91,857.7,863.51,869.34,875.17,881.03,886.9,892.8,898.71]],"r":[[0.05133,0.05007,0.04887,0.04774,0.04667,0.04566,0.04469,0.04376,0.04288,0.04203,0.04122,0.04044,0.0397,0.03898,0.03828,0.03762,0.03697,0.03635,0.03575,0.03517,0.03461,0.03407,0.03355,0.03304,0.03254,0.03207,0.0316,0.03115,0.03071,0.03029,0.02987,0.02947,0.02908,0.0287,0.02832,0.02796,0.02761,0.02727,0.02693,0.0266,0.02629,0.02597,0.02567],[0.05922,0.05774,0.05634,0.05502,0.05378,0.05259,0.05147,0.05039,0.04937,0.04839,0.04745,0.04655,0.04568,0.04485,0.04405,0.04328,0.04254,0.04182,0.04113,0.04046,0.03981,0.03919,0.03858,0.038,0.03743,0.03688,0.03634,0.03582,0.03532,0.03482,0.03435,0.03388,0.03343,0.03299,0.03257,0.03215,0.03174,0.03135,0.03096,0.03059,0.03022,0.02986,0.02951],[0,0.06637,0.06474,0.06321,0.06176,0.06038,0.05907,0.05783,0.05664,0.05551,0.05443,0.05339,0.05239,0.05143,0.05051,0.04962,0.04877,0.04794,0.04715,0.04638,0.04563,0.04491,0.04422,0.04354,0.04289,0.04226,0.04164,0.04104,0.04047,0.0399,0.03935,0.03882,0.0383,0.0378,0.03731,0.03683,0.03637,0.03591,0.03547,0.03504,0.03462,0.03421,0.0338],[0,0.07607,0.07417,0.07238,0.0707,0.0691,0.06759,0.06615,0.06479,0.06348,0.06223,0.06103,0.05988,0.05878,0.05772,0.0567,0.05572,0.05477,0.05386,0.05298,0.05213,0.0513,0.0505,0.04973,0.04898,0.04826,0.04755,0.04687,0.04621,0.04556,0.04494,0.04433,0.04374,0.04316,0.0426,0.04205,0.04152,0.041,0.04049,0.04,0.03952,0.03905,0.03859],[0,0,0.08473,0.08265,0.0807,0.07885,0.0771,0.07545,0.07387,0.07236,0.07093,0.06955,0.06823,0.06697,0.06576,0.06459,0.06346,0.06238,0.06134,0.06033,0.05935,0.05841,0.0575,0.05662,0.05576,0.05493,0.05413,0.05335,0.05259,0.05186,0.05114,0.05045,0.04977,0.04912,0.04848,0.04785,0.04725,0.04665,0.04608,0.04552,0.04497,0.04443,0.04391],[0,0,0.09654,0.09412,0.09185,0.08972,0.0877,0.08579,0.08398,0.08225,0.0806,0.07902,0.07751,0.07607,0.07468,0.07334,0.07206,0.07082,0.06963,0.06848,0.06737,0.0663,0.06526,0.06425,0.06328,0.06233,0.06142,0.06053,0.05967,0.05884,0.05802,0.05723,0.05646,0.05572,0.05499,0.05428,0.05359,0.05292,0.05226,0.05163,0.051,0.05039,0.0498],[0,0,0,0.10691,0.10428,0.10181,0.09949,0.09729,0.0952,0.09322,0.09133,0.08953,0.0878,0.08615,0.08457,0.08304,0.08158,0.08017,0.07882,0.07751,0.07624,0.07502,0.07384,0.0727,0.07159,0.07052,0.06948,0.06848,0.0675,0.06655,0.06563,0.06473,0.06386,0.06302,0.06219,0.06139,0.06061,0.05984,0.0591,0.05838,0.05767,0.05698,0.05631],[0,0,0,0.12114,0.11809,0.11524,0.11256,0.11004,0.10764,0.10537,0.10321,0.10115,0.09918,0.0973,0.0955,0.09377,0.0921,0.0905,0.08896,0.08747,0.08604,0.08465,0.08332,0.08202,0.08077,0.07956,0.07838,0.07724,0.07613,0.07506,0.07402,0.073,0.07202,0.07106,0.07013,0.06922,0.06834,0.06748,0.06664,0.06582,0.06502,0.06424,0.06348],[0,0,0,0,0.13343,0.13014,0.12705,0.12415,0.12141,0.11881,0.11634,0.11399,0.11175,0.10961,0.10755,0.10559,0.1037,0.10188,0.10014,0.09845,0.09683,0.09526,0.09375,0.09228,0.09087,0.0895,0.08817,0.08688,0.08563,0.08442,0.08324,0.0821,0.08099,0.07991,0.07886,0.07783,0.07684,0.07587,0.07492,0.074,0.0731,0.07223,0.07137],[0,0,0,0,0.15044,0.14664,0.14309,0.13975,0.13661,0.13364,0.13082,0.12814,0.12559,0.12316,0.12083,0.1186,0.11646,0.1144,0.11243,0.11052,0.10869,0.10692,0.10521,0.10356,0.10196,0.10041,0.09892,0.09747,0.09606,0.09469,0.09337,0.09208,0.09083,0.08962,0.08843,0.08728,0.08616,0.08507,0.08401,0.08297,0.08196,0.08098,0.08002],[0,0,0,0,0,0.1649,0.1608,0.15697,0.15337,0.14997,0.14676,0.14371,0.14082,0.13805,0.13541,0.13289,0.13047,0.12814,0.12591,0.12376,0.12169,0.1197,0.11777,0.11591,0.11411,0.11238,0.11069,0.10906,0.10748,0.10595,0.10446,0.10301,0.10161,0.10024,0.09892,0.09762,0.09637,0.09514,0.09395,0.09279,0.09166,0.09055,0.08948],[0,0,0,0,0,0.18508,0.18036,0.17595,0.17183,0.16795,0.16429,0.16082,0.15753,0.1544,0.15141,0.14855,0.14582,0.1432,0.14068,0.13826,0.13593,0.13368,0.13152,0.12943,0.12741,0.12546,0.12357,0.12173,0.11996,0.11824,0.11657,0.11495,0.11338,0.11185,0.11037,0.10892,0.10751,0.10614,0.10481,0.10351,0.10224,0.10101,0.0998],[0,0,0,0,0,0,0.20193,0.19686,0.19214,0.18771,0.18354,0.17959,0.17586,0.17231,0.16893,0.1657,0.16262,0.15966,0.15683,0.1541,0.15148,0.14896,0.14653,0.14418,0.14192,0.13973,0.13761,0.13556,0.13358,0.13165,0.12979,0.12797,0.12621,0.12451,0.12284,0.12123,0.11966,0.11813,0.11664,0.11519,0.11377,0.1124,0.11105],[0,0,0,0,0,0,0.22571,0.21988,0.21446,0.2094,0.20464,0.20016,0.19593,0.19191,0.18809,0.18444,0.18097,0.17764,0.17445,0.17139,0.16845,0.16562,0.16289,0.16027,0.15773,0.15528,0.15291,0.15062,0.1484,0.14625,0.14417,0.14214,0.14018,0.13827,0.13642,0.13462,0.13287,0.13116,0.1295,0.12789,0.12631,0.12478,0.12328],[0,0,0,0,0,0,0,0.24521,0.23899,0.23319,0.22777,0.22268,0.21787,0.21332,0.20901,0.2049,0.20098,0.19724,0.19366,0.19022,0.18692,0.18375,0.1807,0.17776,0.17493,0.17219,0.16954,0.16699,0.16451,0.16211,0.15979,0.15753,0.15535,0.15322,0.15116,0.14916,0.14721,0.14531,0.14346,0.14167,0.13992,0.13821,0.13655],[0,0,0,0,0,0,0,0.27308,0.26592,0.25928,0.2531,0.2473,0.24185,0.2367,0.23182,0.22719,0.22278,0.21858,0.21456,0.21071,0.20701,0.20347,0.20005,0.19677,0.1936,0.19055,0.1876,0.18475,0.18199,0.17932,0.17673,0.17423,0.17179,0.16943,0.16714,0.16491,0.16275,0.16064,0.15859,0.1566,0.15465,0.15276,0.15091],[0,0,0,0,0,0,0,0,0.2955,0.28788,0.28081,0.27421,0.26802,0.2622,0.25669,0.25147,0.24651,0.24178,0.23727,0.23296,0.22883,0.22486,0.22105,0.21739,0.21385,0.21045,0.20717,0.20399,0.20092,0.19795,0.19508,0.19229,0.18959,0.18697,0.18443,0.18196,0.17956,0.17722,0.17495,0.17274,0.17059,0.16849,0.16645],[0,0,0,0,0,0,0,0,0.32799,0.31923,0.31113,0.30361,0.29658,0.28998,0.28376,0.27788,0.2723,0.26699,0.26194,0.25711,0.25248,0.24805,0.2438,0.23972,0.23578,0.23199,0.22834,0.22481,0.2214,0.21811,0.21492,0.21183,0.20883,0.20593,0.20311,0.20037,0.19771,0.19513,0.19262,0.19017,0.18779,0.18547,0.18321],[0,0,0,0,0,0,0,0,0,0.35359,0.34431,0.33572,0.32773,0.32024,0.31321,0.30658,0.30031,0.29435,0.28868,0.28327,0.27811,0.27316,0.26842,0.26387,0.2595,0.25528,0.25122,0.2473,0.24352,0.23987,0.23633,0.23291,0.22959,0.22638,0.22326,0.22023,0.21729,0.21444,0.21166,0.20896,0.20633,0.20377,0.20128]]};
function shProp(Ti,T){const g=SH,ti=Math.max(g.Ti[0],Math.min(g.Ti[g.Ti.length-1],Ti)),Tc=Math.min(T,g.T[g.T.length-1]);
 const rowv=(i,k)=>{const t0=g.Ti[i],sv=sat(t0),pts=[[t0,k==='h'?sv.hv:sv.rv]];g.T.forEach((t,j)=>{if(t>t0)pts.push([t,g[k][i][j]])});if(Tc<=t0)return pts[0][1];
  for(let q=1;q<pts.length;q++)if(Tc<=pts[q][0]){const[a,va]=pts[q-1],[b,vb]=pts[q];return va+(vb-va)*(Tc-a)/(b-a)}return pts[pts.length-1][1]};
 const i=Math.min(g.Ti.length-2,Math.max(0,Math.floor((ti-g.Ti[0])/5))),u=(ti-g.Ti[i])/5,L=k=>rowv(i,k)+(rowv(i+1,k)-rowv(i,k))*u;return{h:L('h'),r:L('r')}}
function row(a,b,t){const L=k=>a[k]+(b[k]-a[k])*t;return{P:L(1),rl:L(2),rv:L(3),hl:L(4),hv:L(5)}}
function pickPipe(cfs,v,min=1){const need=cfs/v*144;for(const p of PIPE){if(p[0]<min)continue;if(Math.PI*p[2]*p[2]/4>=need)return{p,ok:true}}return{p:PIPE[PIPE.length-1],ok:false}}
const plate=t=>PLATE.find(p=>p>=t-1e-9)||PLATE[PLATE.length-1];

const seg=(h,Rr)=>{h=Math.max(0,Math.min(2*Rr,h));return Rr*Rr*Math.acos((Rr-h)/Rr)-(Rr-h)*Math.sqrt(Math.max(0,2*Rr*h-h*h))};
function vesselGeo(d,HO){const Lt=Math.ceil(S.LD*d/6)*6,A=Math.PI*(d/12)**2/4,vhh=Math.PI*(d/12)**3/24,vol=A*Lt/12+2*vhh;let V,lo,hi;
 if(HO){const Rr=d/2,Af=Math.PI*Rr*Rr;V=h=>seg(h,Rr)/Af*vol;lo=0;hi=d}else{const hd=d/4;V=h=>h<0?vhh*Math.max(0,(h+hd)/hd):h>Lt?vhh+A*Lt/12+vhh*Math.min(1,(h-Lt)/hd):vhh+A*h/12;lo=-hd;hi=Lt+hd}
 const inv=v=>{let a=lo,b=hi;for(let i=0;i<50;i++){const m=(a+b)/2;if(V(m)<v)a=m;else b=m}return(a+b)/2};return{d,Lt,A,vhh,vol,V,inv}}
const mkN=(t,sv,q,v,mn,on,pos,el=null)=>{const r=pickPipe(q,v,mn),id=r.p[2];return{t,sv,q,v,mn,on,el,pos,p:r.p,ok:r.ok,vel:q/(Math.PI*id*id/4/144)}};
const fxN=(t,sv,pi,on,pos,el=null)=>({t,sv,p:PIPE[pi],on,pos,el,fixed:1});
function finishG(o,add){o.q=qcalc(o);if(o.q.pwht)add('quote','i','Thickness above 1.5": post-weld heat treatment included (UCS-56).');if(S.mdmt<-20)add('quote','i','Impact testing and normalized plate premium included for the low MDMT.');return o}
function satT(P){let a=-60,b=120;for(let i=0;i<40;i++){const m=(a+b)/2;if(sat(m).P<P)a=m;else b=m}return(a+b)/2}
function mechCalc(D,TT){
 const P=S.P,SE=S.S*S.E,Rc=D/2+S.CA,Dc=D+2*S.CA,tS=P*Rc/(SE-0.6*P),tH=P*Dc/(2*SE-0.2*P);
 const tSn=plate(Math.max(tS+S.CA,0.25)),tHreq=tH+S.CA,tHn=plate(Math.max(tHreq,0.25)/0.9),tHf=tHn*0.9;
 const mS=SE*(tSn-S.CA)/(Rc+0.6*(tSn-S.CA)),mH=2*SE*(tHf-S.CA)/(Dc+0.2*(tHf-S.CA)),mawp=Math.min(mS,mH),gov=mS<=mH?'Shell':'Heads';
 const st=0.2836,wS=Math.PI*(D+tSn)*tSn*TT*st,wH=2*(1.084*(D+tHn)**2*tHn*st+Math.PI*(D+tHn)*tHn*2*st),dry=(wS+wH)*1.10;
 return{tS,tH,tSn,tHreq,tHn,tHf,mS,mH,mawp,gov,wS,wH,dry}}
function calcREC(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),c=sat(S.Tc),Qb=S.Q*12000,HO=S.ori==='h';
 const mTot=Qb/(s.hv-c.hl),qL=mTot/c.rl/3600,gpm=qL*60*7.4805,Vreq=S.chg/(c.rl*S.fill/100);
 const geo=d=>vesselGeo(d,HO),_unused=d=>{const Lt=Math.ceil(S.LD*d/6)*6,A=Math.PI*(d/12)**2/4,vhh=Math.PI*(d/12)**3/24,vol=A*Lt/12+2*vhh;let V,lo,hi;
  if(HO){const Rr=d/2,Af=Math.PI*Rr*Rr;V=h=>seg(h,Rr)/Af*vol;lo=0;hi=d}else{const hd=d/4;V=h=>h<0?vhh*Math.max(0,(h+hd)/hd):h>Lt?vhh+A*Lt/12+vhh*Math.min(1,(h-Lt)/hd):vhh+A*h/12;lo=-hd;hi=Lt+hd}
  const inv=v=>{let a=lo,b=hi;for(let i=0;i<50;i++){const m=(a+b)/2;if(V(m)<v)a=m;else b=m}return(a+b)/2};return{d,Lt,A,vhh,vol,V,inv}};
 let g;if(S.Dsel==='auto'){for(const d of STD_ID){g=geo(d);if(g.vol>=Vreq)break}}else g=geo(+S.Dsel);
 const D=g.d,TT=g.Lt,vol=g.vol,L={LALL:g.inv(vol*.10),NLL:g.inv(vol*S.op/100),LAH:g.inv(vol*S.fill/100),LAHH:g.inv(vol*Math.min(S.fill+5,95)/100)};
 const charge=c.rl*g.V(L.NLL),chargeH=c.rl*g.V(L.LAH),pdPct=S.chg/c.rl/vol*100;
 const mk=(t,sv,q,v,mn,on)=>{const r=pickPipe(q,v,mn),id=r.p[2];return{t,sv,q,v,mn,on,el:null,p:r.p,ok:r.ok,vel:q/(Math.PI*id*id/4/144)}};
 const nz=[mkN('N1','Condenser drain inlet',qL,S.vDrain,1.5,HO?'Top of shell, inlet end':'Top head',{v:['top',0,'cond. drain'],h:['top',.1,'cond. drain']}),mkN('N2','Liquid outlet (king valve)',qL,S.vLiq,1,HO?'Bottom of shell, outlet end':'Bottom head',{v:['out',0,'king valve · liquid to system'],h:['out',.88,'king valve']}),
  {t:'N3',sv:'Equalizer to condenser (rule of thumb)',p:PIPE[S.Q<=500?3:5],on:HO?'Top of shell':'Top head',fixed:1,pos:{v:['top',-.55,''],h:['top',.32,'equalizer']}},{t:'N4',sv:'Relief valve (size by others)',p:PIPE[2],on:HO?'Top of shell':'Top head',fixed:1,pos:{v:['top',.55,''],h:['top',.6,'relief']}},{t:'N5',sv:'Purger connection',p:PIPE[0],on:HO?'Top of shell':'Top head',fixed:1,pos:{h:['top',.8,'purger']}},
  {t:'N6',sv:'Level column, top',p:PIPE[3],on:HO?'Outlet head':'Shell',el:HO?Math.min(L.LAHH+4,D-4):Math.min(L.LAHH+6,TT),fixed:1},{t:'N7',sv:'Level column, bottom',p:PIPE[3],on:HO?'Outlet head':'Shell',el:HO?3:6,fixed:1},{t:'N8',sv:'Oil drain',p:PIPE[0],on:HO?'Bottom of shell':'Bottom head',fixed:1,pos:{v:['bot',-.6,'oil'],h:['bot',.35,'oil']}}];
 const m=mechCalc(D,TT),op=m.dry+charge,hyd=m.dry+vol*62.4;
 if(S.Tc<20||S.Tc>120)add('process','r','Condensing temperature outside the property table (20 to 120 °F).');
 if(vol<Vreq)add('vessel','r',`Volume ${fm(vol,1)} ft³ is below the ${fm(Vreq,1)} ft³ needed to hold ${fm(S.chg)} lb at ${S.fill} % full. Increase ID or L/D.`);
 if(S.fill>90)add('vessel','a',`Fill limit ${S.fill} % leaves little room for thermal expansion of the liquid.`);
 if(S.op>=S.fill)add('vessel','r','Normal operating level must be below the pump-down fill limit.');
 const LD=TT/D;if(LD<1.5||LD>6)add('vessel','a',`L/D of ${fm(LD,1)} is outside the usual 1.5–6 range.`);
 nz.filter(z=>!z.fixed&&!z.ok).forEach(z=>add('nozzles','r',`${z.t} needs more than NPS 24 at the velocity limit.`));
 if(S.P<250)add('mech','a','Design pressure below 250 psig, the commonly used IIAR 2 minimum for high-side vessels — verify the current edition.');
 if(S.P<(c.P-14.7)*1.1)add('mech','r',`Design pressure is within 10 % of the receiver's operating pressure (${fm(c.P-14.7)} psig at ${S.Tc} °F).`);
 if(S.mdmt<-20)add('mech','a',`MDMT ${S.mdmt} °F: check UCS-66 impact-test exemption for SA-516-70 at ${frac(m.tHn)}.`);
 add('mech','i','Purger and local stresses at attachments (WRC 107) are not checked here.');
 const streams=[[1,'Hot gas from compressors to condenser','Vapor',mTot,NaN,c.P],[2,'Condensate drain to receiver','Liquid',mTot,S.Tc,c.P],[3,'Liquid to system','Liquid',mTot,S.Tc,c.P],[4,'Equalizer to condenser','Vapor',NaN,S.Tc,c.P]];
 const o={typ:'rec',ori:HO?'h':'v',HZ:null,s,f:c,c,hfg:s.hv-s.hl,mTot,qL,gpm,Vreq,pdPct,D,TT,A:g.A,vh:g.vhh,vol,L,charge,chargeH,ratio:pdPct/100,ratioLab:'fill ',vAct:NaN,vAllow:NaN,vAl:NaN,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,pd:30,Tliq:S.Tc,intern:{},flowLab:'Liquid flow',
  svc:`NH₃ HP receiver, ${fm(S.chg)} lb pump-down at ${fm(S.Tc)} °F`,duty:`${fm(S.chg)} lb at ${fm(S.Tc)} °F`,mdLine:`NH3 HP receiver · ${S.chg} lb pump-down at ${S.Tc} °F`,
  intro:{process:'Load and condensing temperature set the flow through the receiver.',vessel:'Volume to hold the pump-down charge; levels from volume fractions.',nozzles:'Velocity limits set the drain and liquid outlet; the rest follow common practice.'},
  kp:[['Vessel',`${D}" × ${TT}"`,`ID × T/T · ${HO?'horizontal':'vertical'}`],['Fill at pump-down',`${fm(pdPct)} %`,`needs ${fm(Vreq,1)} of ${fm(vol,1)} ft³`,vol<Vreq],['Liquid flow',`${fm(gpm,1)}`,'gpm'],['NH₃ at NLL',`${fm(charge)}`,'lb'],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Ammonia at ${fm(S.Tc)} °F (saturated)</h3><dl class="kv"><dt>Pressure</dt><dd>${fm(c.P,1)} psia · ${fm(c.P-14.696,1)} psig</dd><dt>Liquid density</dt><dd>${fm(c.rl,2)} lb/ft³</dd></dl></div><div class="card"><h3>Flow through the receiver</h3><dl class="kv"><dt>Refrigerant circulated</dt><dd>${fm(mTot)} lb/h</dd><dt>Liquid flow</dt><dd>${fm(gpm,1)} gpm</dd></dl></div>`,
  resV:`<div class="card"><h3>Volume for pump-down</h3><dl class="kv"><dt>Charge to store</dt><dd>${fm(S.chg)} lb</dd><dt>Liquid volume at ${S.Tc} °F</dt><dd>${fm(S.chg/c.rl,1)} ft³</dd><dt>Required vessel volume</dt><dd>${fm(Vreq,1)} ft³ at ${S.fill} %</dd><dt>Selected vessel volume</dt><dd>${fm(vol,1)} ft³ · ${fm(vol*7.4805)} gal</dd><dt>Fill at pump-down</dt><dd>${fm(pdPct)} %</dd><dt>Selected size</dt><dd>${D}" ID × ${TT}" T/T</dd></dl></div><div class="card"><h3>Levels by volume</h3><dl class="kv"><dt>LAHH (${Math.min(S.fill+5,95)} %)</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH pump-down (${S.fill} %)</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL operating (${S.op} %)</dt><dd>${fm(L.NLL,1)} in</dd><dt>LALL (10 %)</dt><dd>${fm(L.LALL,1)} in</dd><dt>NH₃ at NLL / LAH</dt><dd>${fm(charge)} / ${fm(chargeH)} lb</dd></dl><p class="note">Heights above ${HO?'the vessel bottom':'the bottom tangent'}.</p></div>`};
 return finishG(o,add)}
function calcIC(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),i=sat(S.Ti),c=sat(S.Tc),coil=S.icMode==='coil';
 const shd=shProp(S.Ti,S.Td),hdis=shd.h,hLS=coil?sat(S.Ti+S.app).hl:i.hl,mL=S.QL*12000/(s.hv-hLS),Qib=S.Qi*12000,qcoil=coil?mL*(c.hl-hLS):0;
 const mH=coil?(mL*(hdis-c.hl)+qcoil+Qib)/(i.hv-c.hl):(mL*(hdis-i.hl)+Qib)/(i.hv-c.hl),mF=coil?mH-mL:mH,mI=Qib/(i.hv-i.hl);
 const vAl=S.K*Math.sqrt((i.rl-i.rv)/i.rv),qV=mH/i.rv/3600,dReq=Math.sqrt(4*qV/vAl/Math.PI)*12;
 const D=S.Dsel==='auto'?(STD_ID.find(d=>d>=dReq)||STD_ID[STD_ID.length-1]):+S.Dsel,A=Math.PI*(D/12)**2/4,vAct=qV/A,ratio=vAct/vAl;
 let cl=null;if(coil){const dT1=S.Tc-S.Ti,dT2=Math.max(S.app,0.5),lm=(dT1-dT2)/Math.log(dT1/dT2),Ac=qcoil/(S.Uc*lm),len=Ac/0.4346,dh=0.7*D,turns=len/(Math.PI*dh/12),hc=turns*3;cl={lm,Ac,len,dh,turns,hc,bot:12,top:12+hc}}
 const dipEl=8,vBand=((coil?mF:mL)+mI)/i.rl/60*S.th,hBand=vBand/A*12,LALL=Math.max(S.hLL,dipEl+S.sub,cl?cl.top+3:0);
 const L={LALL,NLL:LALL+Math.max(hBand,6)};L.LAH=L.NLL+6;L.LAHH=L.LAH+6;
 const TT=Math.ceil((L.LAHH+Math.max(36,D))/6)*6,vh=Math.PI*(D/12)**3/24,vol=A*TT/12+2*vh,volAt=h=>vh+A*h/12,charge=i.rl*volAt(L.NLL),chargeH=i.rl*volAt(L.LAH);
 const rdis=shd.r,qLS=mL/(coil?c.rl:i.rl)/3600,gpm=qLS*3600*7.4805/60;
 const nz=[mkN('N1','Low-stage discharge inlet (dip pipe)',mL/rdis/3600,S.vDis,2,'Top head',{v:['top',0,'LS discharge']}),mkN('N2','Vapor to high-stage suction',qV,S.vDry,2,'Top head',{v:['top',.45,'to HS comp.']}),
  coil?mkN('N3','Coil inlet, HP liquid',qLS,S.vLiq,1,'Shell',{v:['side',0,'coil in']},cl.top):mkN('N3','Liquid to low stage',qLS,S.vLiq,1,'Bottom head',{v:['out',0,'liquid to low stage']}),
  mkN('N4','Make-up liquid feed',Math.max(mF,1)/c.rl/3600,S.vFeed,1,'Top head',{v:['top',-.5,'']}),fxN('N5','Relief valve (size by others)',2,'Top head',{v:['top',.82,'']}),
  fxN('N6','Level column, top',3,'Shell',null,L.LAHH+10),fxN('N7','Level column, bottom',3,'Shell',null,6),fxN('N8','Oil drain',0,'Bottom head',{v:['bot',-.6,'oil']})];
 if(coil)nz.push(mkN('N9','Coil outlet, subcooled liquid to low stage',qLS,S.vLiq,1,'Shell',{v:['side',0,'coil out']},cl.bot));
 if(S.Qi>0){nz.push(mkN('N10','Liquid to intermediate evaporators',mI*S.n/i.rl/3600,S.vLiq,1,'Bottom head',{v:['bot',.5,'to int. evap.']}),mkN('N11','Return from intermediate evaporators',mI/i.rv/3600,S.vWet,2,'Shell',{v:['side',0,'int. return']},L.LAHH+12))}
 const m=mechCalc(D,TT),op=m.dry+charge,hyd=m.dry+vol*62.4,Topt=satT(Math.sqrt(s.P*c.P));
 if(!(S.Ti>S.Te&&S.Ti<S.Tc))add('process','r','Intermediate temperature must lie between suction and condensing temperatures.');
 if(S.Td<=S.Ti)add('process','r','Low-stage discharge must be hotter than the intermediate temperature.');
 if(S.Td>400||S.Ti<-30||S.Ti>60)add('process','a','Discharge or intermediate temperature is outside the superheat table (−30 to 60 °F intermediate, up to 400 °F); values are clamped.');
 if(S.Te<-60||S.Tc>120)add('process','r','Temperatures outside the property table (−60 to 120 °F).');
 if(Math.abs(S.Ti-Topt)>15)add('process','i',`For lowest total compressor power the intermediate temperature is often near ${fm(Topt)} °F (geometric-mean pressure).`);
 if(coil&&S.app<5)add('process','a','Coil approach below 5 °F needs a very large coil.');
 if(ratio>1)add('vessel','r',`Vapor velocity ${fm(vAct,2)} ft/s exceeds allowable ${fm(vAl,2)} ft/s — carryover to the high stage. Increase diameter.`);
 else if(ratio<0.45)add('vessel','a',`Vessel is oversized for separation (${fm(ratio*100)} % of allowable velocity).`);
 if(cl&&cl.dh>D-4)add('vessel','a','Coil helix is close to the shell; check clearances.');
 if(cl)add('vessel','i',`LALL raised to keep the ${fm(cl.hc,1)}" coil bundle submerged.`);
 nz.filter(z=>!z.fixed&&!z.ok).forEach(z=>add('nozzles','r',`${z.t} needs more than NPS 24 at the velocity limit.`));
 if(S.P<250)add('mech','a','Intercoolers are commonly designed for 250 psig; verify against IIAR 2 and the owner spec.');
 if(S.Tmax<S.Td)add('mech','a',`Design temperature ${S.Tmax} °F is below the low-stage discharge temperature ${S.Td} °F.`);
 if(S.mdmt<-20)add('mech','a',`MDMT ${S.mdmt} °F: check UCS-66 impact-test exemption for SA-516-70 at ${frac(m.tHn)}.`);
 add('mech','i','Local stresses at nozzles and supports (WRC 107) are not checked here.');
 const streams=[[1,'Low-stage discharge gas','Superheated vapor',mL,S.Td,i.P],[2,'Vapor to high-stage suction','Vapor',mH,S.Ti,i.P],[3,'Make-up liquid from HP receiver','Liquid',mF,S.Tc,c.P],[4,coil?'Subcooled liquid to low stage':'Liquid to low stage','Liquid',mL,coil?S.Ti+S.app:S.Ti,coil?c.P:i.P]];
 if(S.Qi>0)streams.push([5,'Intermediate evaporators (net vapor)','Vapor',mI,S.Ti,i.P]);
 const o={typ:'ic',ori:'v',HZ:null,s,f:c,c,i,D,TT,A,vh,vol,L,charge,chargeH,ratio,vAct,vAllow:vAl,vAl,qV,dReq,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,gpm,mL,mH,mF,qcoil,cl,pd:coil?24:30,Tliq:S.Ti,intern:{dip:{x:0,el:dipEl},coil:cl},flowLab:'Liquid to low stage',
  svc:`NH₃ intercooler (${coil?'subcooling coil':'open flash'}), ${fm(S.QL)} TR low stage, ${fm(S.Te)} → ${fm(S.Ti)} °F`,duty:`${fm(S.QL)} TR, ${fm(S.Te)} → ${fm(S.Ti)} °F`,mdLine:`NH3 intercooler (${coil?'coil':'open flash'}) · ${S.QL} TR low stage · ${S.Te} °F suction · ${S.Ti} °F intermediate`,
  intro:{process:'Two-stage heat balance: low-stage discharge is desuperheated in liquid at intermediate pressure.',vessel:'Diameter from the high-stage suction vapor; height from submergence, holdup and disengagement.',nozzles:'Velocity limits set the discharge, suction and liquid nozzles.'},
  kp:[['Vessel',`${D}" × ${TT}"`,'ID × T/T · vertical'],['Vapor velocity',`${fm(ratio*100)} %`,`${fm(vAct,2)} / ${fm(vAl,2)} ft/s`,ratio>1],['To high stage',`${fm(mH)}`,'lb/h vapor'],coil?['Coil area',`${fm(cl.Ac)}`,`ft² · ${fm(cl.len)} ft of 1¼"`]:['Liquid to low stage',`${fm(gpm,1)}`,'gpm'],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Ammonia at ${fm(S.Ti)} °F (intermediate)</h3><dl class="kv"><dt>Pressure</dt><dd>${fm(i.P,1)} psia · ${fm(i.P-14.696,1)} psig</dd><dt>Liquid / vapor density</dt><dd>${fm(i.rl,2)} / ${fm(i.rv,3)} lb/ft³</dd><dt>Discharge gas at ${fm(S.Td)} °F</dt><dd>${fm(hdis-i.hv,1)} BTU/lb above sat. vapor · ${fm(rdis,3)} lb/ft³</dd><dt>Geometric-mean temperature</dt><dd>${fm(Topt)} °F</dd></dl></div><div class="card"><h3>Heat and mass balance</h3><dl class="kv"><dt>Low-stage flow</dt><dd>${fm(mL)} lb/h</dd><dt>Vapor to high stage</dt><dd>${fm(mH)} lb/h</dd><dt>Make-up liquid</dt><dd>${fm(mF)} lb/h</dd>${coil?`<dt>Coil duty</dt><dd>${fm(qcoil)} BTU/h</dd>`:''}${S.Qi>0?`<dt>Intermediate load vapor</dt><dd>${fm(mI)} lb/h</dd>`:''}<dt>${coil?'Subcooled':'Liquid'} to low stage</dt><dd>${fm(gpm,1)} gpm</dd></dl></div>`,
  resV:`<div class="card"><h3>Diameter by vapor velocity</h3><dl class="kv"><dt>Allowable velocity</dt><dd>${fm(vAl,2)} ft/s</dd><dt>Vapor volume flow</dt><dd>${fm(qV*60)} cfm</dd><dt>Required ID</dt><dd>${fm(dReq,1)} in</dd><dt>Selected ID</dt><dd>${D} in</dd><dt>Actual velocity</dt><dd>${fm(vAct,2)} ft/s · ${fm(ratio*100)} %</dd></dl></div><div class="card"><h3>Levels above bottom tangent</h3><dl class="kv"><dt>LAHH</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL</dt><dd>${fm(L.NLL,1)} in · +${fm(vBand,1)} ft³</dd><dt>LALL</dt><dd>${fm(L.LALL,1)} in</dd><dt>Gas distributor</dt><dd>${dipEl} in</dd><dt>Tangent to tangent</dt><dd>${TT} in</dd></dl></div>${cl?`<div class="card"><h3>Subcooling coil</h3><dl class="kv"><dt>Duty</dt><dd>${fm(qcoil)} BTU/h</dd><dt>LMTD</dt><dd>${fm(cl.lm,1)} °F</dd><dt>Area at U = ${S.Uc}</dt><dd>${fm(cl.Ac,1)} ft²</dd><dt>1¼" Sch 80 length</dt><dd>${fm(cl.len)} ft</dd><dt>Helix Ø · turns · height</dt><dd>${fm(cl.dh)}" · ${fm(cl.turns,1)} · ${fm(cl.hc,1)}"</dd></dl></div>`:''}`};
 return finishG(o,add)}
function calcTSR(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),c=sat(S.Tc),HO=S.ori==='h';
 const mTot=S.Q*12000/(s.hv-c.hl),mEv=S.Qoil*1000/(c.hv-c.hl),mTS=S.nts*mEv,qTS=mTS/c.rl,Vres=qTS*S.tres/60;
 const vAl=S.K*Math.sqrt((c.rl-c.rv)/c.rv),vAllow=HO?vAl*1.25:vAl,qV=mEv/c.rv/3600;
 const size=d=>{const g=vesselGeo(d,HO),vol=g.vol,nv=.10*vol+Vres,Lv={LALL:g.inv(.10*vol),NLL:g.inv(nv)};Lv.LAH=Lv.NLL+3;Lv.LAHH=Lv.NLL+6;
  const Av=HO?Math.max(Math.PI*(d/2)**2-seg(Lv.LAHH,d/2),1)/144:g.A,vv=qV/Av,space=HO?d-Lv.LAHH:g.Lt-Lv.LAHH,need=HO?12:24;
  return{g,Lv,Av,vv,space,need,fits:nv<=.55*vol&&space>=need,sc:vv/vAllow}};
 let z;if(S.Dsel==='auto'){for(const d of STD_ID){z=size(d);if(z.fits&&z.sc<=1)break}}else z=size(+S.Dsel);
 const g=z.g,D=g.d,TT=g.Lt,vol=g.vol,L=z.Lv,charge=c.rl*g.V(L.NLL),chargeH=c.rl*g.V(L.LAH),resAct=(g.V(L.NLL)-g.V(L.LALL))/qTS*60,gpm=qTS*7.4805/60;
 const qd=mTot/c.rl/3600;
 const nz=[mkN('N1','Condenser drain inlet',qd,S.vDrain,1.5,HO?'Top of shell':'Top head',{v:['top',-.45,'cond. drain'],h:['top',.1,'cond. drain']}),
  mkN('N2','Thermosiphon liquid to oil coolers',qTS/3600,S.vTs,1.5,HO?'Bottom of shell':'Bottom head',{v:['out',0,'to oil coolers'],h:['out',.3,'to oil coolers']}),
  mkN('N3','Thermosiphon return from oil coolers (two-phase)',qV,S.vWet,1.5,HO?'Top of shell':'Shell',{v:['side',0,'TS return'],h:['top',.5,'TS return']},HO?null:Math.min(L.LAHH+12,TT-6)),
  mkN('N4','Vent to condenser inlet',qV,S.vDry,1.5,HO?'Top of shell':'Top head',{v:['top',0,'vent'],h:['top',.72,'vent']}),
  mkN('N5','Overflow to HP receiver',qd,S.vDrain,1.5,HO?'Bottom of shell':'Bottom head',{v:['out',.5,'overflow to HPR'],h:['out',.88,'overflow']}),
  fxN('N6','Level column, top',3,HO?'Outlet head':'Shell',null,HO?Math.min(L.LAHH+4,D-4):L.LAHH+10),fxN('N7','Level column, bottom',3,HO?'Outlet head':'Shell',null,HO?3:6),
  fxN('N8','Oil drain',0,HO?'Bottom of shell':'Bottom head',{v:['bot',-.6,'oil'],h:['bot',.6,'oil']}),fxN('N9','Relief valve (size by others)',2,HO?'Top of shell':'Top head',{v:['top',.55,''],h:['top',.9,'']})];
 const m=mechCalc(D,TT),op=m.dry+charge,hyd=m.dry+vol*62.4;
 if(S.Tc<20||S.Tc>120)add('process','r','Condensing temperature outside the property table (20 to 120 °F).');
 if(!z.fits)add('vessel','r',`Reserve plus 10 % bottom volume needs more than 55 % of this vessel, or leaves under ${z.need}" of vapor space. Increase ID or L/D.`);
 if(z.vv>vAllow)add('vessel','r',`Vapor velocity ${fm(z.vv,2)} ft/s exceeds allowable ${fm(vAllow,2)} ft/s.`);
 if(S.tres<5)add('vessel','a','Reserve under 5 minutes; most screw-compressor makers ask for about 5 minutes of thermosiphon supply.');
 add('vessel','i','Set the TSR elevation so the liquid head to the oil coolers meets the compressor maker\'s minimum.');
 nz.filter(z=>!z.fixed&&!z.ok).forEach(z=>add('nozzles','r',`${z.t} needs more than NPS 24 at the velocity limit.`));
 if(S.P<250)add('mech','a','Design pressure below 250 psig, the commonly used IIAR 2 minimum for high-side vessels — verify the current edition.');
 if(S.mdmt<-20)add('mech','a',`MDMT ${S.mdmt} °F: check UCS-66 impact-test exemption for SA-516-70 at ${frac(m.tHn)}.`);
 add('mech','i','Local stresses at nozzles and supports (WRC 107) are not checked here.');
 const streams=[[1,'Condenser drain to TSR','Liquid',mTot,S.Tc,c.P],[2,'Thermosiphon liquid to oil coolers','Liquid',mTS,S.Tc,c.P],[3,'Return from oil coolers',`Two-phase, x = ${fm(1/S.nts,2)}`,mTS,S.Tc,c.P],[4,'Vent vapor to condenser inlet','Vapor',mEv,S.Tc,c.P],[5,'Overflow to HP receiver','Liquid',mTot,S.Tc,c.P]];
 const o={typ:'tsr',ori:HO?'h':'v',HZ:null,s,f:c,c,D,TT,A:g.A,vh:g.vhh,vol,L,charge,chargeH,ratio:z.sc,vAct:z.vv,vAllow,vAl,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,gpm,mTot,mEv,mTS,resAct,pd:30,Tliq:S.Tc,intern:{weir:{x:HO?.88:.5,el:L.NLL}},flowLab:'Thermosiphon supply',
  svc:`NH₃ thermosiphon receiver, ${fm(S.Qoil)} MBH oil cooling at ${fm(S.Tc)} °F`,duty:`${fm(S.Qoil)} MBH oil cooling`,mdLine:`NH3 thermosiphon receiver · ${S.Qoil} MBH oil cooling · ${S.tres} min reserve at ${S.Tc} °F`,
  intro:{process:'Oil cooling load and circulation ratio set the thermosiphon flow; plant load sets the condenser drain.',vessel:'Volume for the liquid reserve below the overflow; vapor velocity checked above it.',nozzles:'Gravity drain and supply lines sized at low velocity; vapor lines by velocity limits.'},
  kp:[['Vessel',`${D}" × ${TT}"`,`ID × T/T · ${HO?'horizontal':'vertical'}`],['Reserve',`${fm(resAct,1)} min`,`${fm(S.tres,1)} min required`,resAct<S.tres-0.05],['Thermosiphon supply',`${fm(gpm,1)}`,'gpm'],['Vapor velocity',`${fm(z.sc*100)} %`,`${fm(z.vv,2)} / ${fm(vAllow,2)} ft/s`,z.sc>1],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Ammonia at ${fm(S.Tc)} °F (saturated)</h3><dl class="kv"><dt>Pressure</dt><dd>${fm(c.P,1)} psia · ${fm(c.P-14.696,1)} psig</dd><dt>Liquid / vapor density</dt><dd>${fm(c.rl,2)} / ${fm(c.rv,3)} lb/ft³</dd><dt>Latent heat</dt><dd>${fm(c.hv-c.hl,1)} BTU/lb</dd></dl></div><div class="card"><h3>Flows</h3><dl class="kv"><dt>Condenser drain (plant)</dt><dd>${fm(mTot)} lb/h</dd><dt>Evaporated in oil coolers</dt><dd>${fm(mEv)} lb/h</dd><dt>Thermosiphon supply</dt><dd>${fm(mTS)} lb/h · ${fm(gpm,1)} gpm</dd><dt>Reserve volume for ${S.tres} min</dt><dd>${fm(Vres,1)} ft³</dd></dl></div>`,
  resV:`<div class="card"><h3>Reserve and separation</h3><dl class="kv"><dt>Selected size</dt><dd>${D}" ID × ${TT}" T/T</dd><dt>Vessel volume</dt><dd>${fm(vol,1)} ft³</dd><dt>Reserve between LALL and overflow</dt><dd>${fm(resAct,1)} min</dd><dt>Vapor velocity</dt><dd>${fm(z.vv,2)} of ${fm(vAllow,2)} ft/s</dd><dt>Vapor space above LAHH</dt><dd>${fm(z.space,1)} in</dd></dl></div><div class="card"><h3>Levels</h3><dl class="kv"><dt>LAHH (overflow + 6")</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH (overflow + 3")</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL = overflow weir</dt><dd>${fm(L.NLL,1)} in</dd><dt>LALL (10 % volume)</dt><dd>${fm(L.LALL,1)} in</dd><dt>NH₃ at NLL</dt><dd>${fm(charge)} lb</dd></dl></div>`};
 return finishG(o,add)}
function pickGeo(ids,HO,ok){let g;if(S.Dsel==='auto'){for(const d of ids){g=vesselGeo(d,HO);if(ok(g))break}}else g=vesselGeo(+S.Dsel,HO);return g}
function commonChecks(add,m,minP,side){if(S.P<minP)add('mech','a',`Design pressure below ${minP} psig, the commonly used IIAR 2 minimum for ${side} vessels — verify the current edition.`);
 if(S.mdmt<-20)add('mech','a',`MDMT ${S.mdmt} °F: check UCS-66 impact-test exemption for SA-516-70 at ${frac(m.tHn)}.`);add('mech','i','Local stresses at nozzles and supports (WRC 107) are not checked here.')}
function calcOP(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),c=sat(S.Tc),HO=false;
 const Voil=S.oilRate*S.opInt/7.4805,Vmix=Voil/(1-S.xNH3/100),Vreq=Vmix/(S.opFill/100);
 const g=pickGeo(OP_ID,HO,g=>g.vol>=Vreq),D=g.d,TT=g.Lt,vol=g.vol;
 const L={LALL:g.inv(vol*.10),NLL:g.inv(vol*.40),LAH:g.inv(vol*S.opFill/100),LAHH:g.inv(vol*Math.min(S.opFill+10,95)/100)};
 const mN=Vmix*S.xNH3/100*s.rl,Qb=mN*(s.hv-s.hl)/S.boil,kW=Qb/3412,dT=S.Tc-S.Te,Ahg=Qb/(S.Uhg*dT),qv=mN/S.boil/s.rv/3600;
 const charge=s.rl*g.V(L.NLL)*S.xNH3/100,chargeH=s.rl*g.V(L.LAH)*S.xNH3/100,contents=g.V(L.NLL)*(S.xNH3/100*s.rl+(1-S.xNH3/100)*56);
 const nz=[fxN('N1','Oil and NH₃ inlet from low-side vessels',0,'Top head',{v:['top',-.5,'']}),mkN('N2','Vent to suction (boil-off vapor)',qv,S.vDry,1,'Top head',{v:['top',0,'vent to suction']}),
  fxN('N3','Oil drain valve',0,'Bottom head',{v:['out',0,'oil drain valve']}),fxN('N4','Relief valve (size by others)',0,'Top head',{v:['top',.55,'']}),fxN('N5','Hot-gas coil / heater connection',2,'Shell',{v:['side',0,'heater']},Math.max(4,L.LALL*.5)),
  fxN('N6','Level gauge, top',0,'Shell',null,Math.min(L.LAHH+4,TT)),fxN('N7','Level gauge, bottom',0,'Shell',null,4),fxN('N8','Residue drain',0,'Bottom head',{v:['bot',-.6,'drain']})];
 const m=mechCalc(D,TT),op=m.dry+contents,hyd=m.dry+vol*62.4,gpm=Voil*7.4805;
 if(vol<Vreq)add('vessel','r',`Volume ${fm(vol,2)} ft³ is below the ${fm(Vreq,2)} ft³ needed. Choose a larger ID or L/D.`);
 if(S.xNH3>80)add('process','a','More than 80 % ammonia in the drained mixture; drain the source vessels more slowly or more often.');
 add('vessel','i','Drain oil only after boil-off and with the pot isolated; follow IIAR 7 oil-draining procedures.');
 commonChecks(add,m,150,'low-side');
 const hrs=S.opInt*24,streams=[[1,'Oil and liquid NH₃ from low-side vessels (average)','Liquid mixture',(Voil*56+mN)/hrs,S.Te,s.P],[2,'NH₃ boil-off to suction (during boil-off)','Vapor',mN/S.boil,S.Te,s.P],[3,'Oil drained (average)','Oil',Voil*56/hrs,NaN,NaN]];
 const o={typ:'op',ori:'v',HZ:null,s,c,f:c,D,TT,A:g.A,vh:g.vhh,vol,L,charge,chargeH,ratio:Vreq/vol,ratioLab:'fill ',vAct:NaN,vAllow:NaN,vAl:NaN,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,gpm,pd:30,Tliq:S.Te,intern:{coil:{dh:D*.6,turns:4,bot:3,top:Math.max(5,L.LALL)}},flowLab:'Oil per drain',flowUnit:'gal',
  svc:`NH₃ oil pot, ${fm(S.oilRate,1)} gal/day oil, drained every ${S.opInt} days`,duty:`${fm(S.oilRate,1)} gal/day oil`,mdLine:`NH3 oil pot · ${S.oilRate} gal/day oil · ${S.opInt}-day drain interval`,
  intro:{process:'Oil collected between drains and the ammonia carried with it set the pot volume and the boil-off heat.',vessel:'Volume for one drain interval at the fill limit; small pipe-size diameters.',nozzles:'Small fixed connections; the vent is checked for velocity.'},
  kp:[['Vessel',`${D}" × ${TT}"`,'ID × T/T · vertical'],['Fill at drain',`${fm(Vmix/vol*100)} %`,`${fm(Vmix,2)} of ${fm(vol,2)} ft³`,vol<Vreq],['Oil per drain',`${fm(gpm,1)}`,'gal'],['Boil-off heat',`${fm(kW,1)}`,`kW · or ${fm(Ahg,1)} ft² hot-gas coil`],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Batch per drain interval</h3><dl class="kv"><dt>Oil collected</dt><dd>${fm(Voil*7.4805,1)} gal · ${fm(Voil,2)} ft³</dd><dt>Mixture with ${S.xNH3} % NH₃</dt><dd>${fm(Vmix,2)} ft³</dd><dt>Ammonia to boil off</dt><dd>${fm(mN,1)} lb</dd></dl></div><div class="card"><h3>Boil-off over ${S.boil} h</h3><dl class="kv"><dt>Heat</dt><dd>${fm(Qb)} BTU/h · ${fm(kW,1)} kW</dd><dt>Hot-gas coil at U = ${S.Uhg}, ΔT ${fm(dT)} °F</dt><dd>${fm(Ahg,1)} ft²</dd><dt>Vent vapor</dt><dd>${fm(mN/S.boil,1)} lb/h</dd></dl></div>`,
  resV:`<div class="card"><h3>Volume</h3><dl class="kv"><dt>Required volume</dt><dd>${fm(Vreq,2)} ft³ at ${S.opFill} %</dd><dt>Selected</dt><dd>${D}" ID × ${TT}" T/T · ${fm(vol,2)} ft³</dd></dl></div><div class="card"><h3>Levels by volume</h3><dl class="kv"><dt>LAHH</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH (fill limit)</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL (40 %)</dt><dd>${fm(L.NLL,1)} in</dd><dt>LALL (10 %)</dt><dd>${fm(L.LALL,1)} in</dd></dl></div>`};
 return finishG(o,add)}
function calcTV(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),c=sat(S.Tc),HO=S.ori==='h';
 const qL=S.tvRate/s.rl,Vuse=qL/S.tvCyc,Vreq=Vuse/(S.tvUse/100);
 const g=pickGeo(STD_ID,HO,g=>g.vol>=Vreq),D=g.d,TT=g.Lt,vol=g.vol,uf=S.tvUse/100;
 const L={LALL:g.inv(vol*.10),LAH:g.inv(vol*(.10+uf))};L.NLL=g.inv(vol*(.10+uf/2));L.LAHH=g.inv(vol*Math.min(.10+uf+.05,.95));
 const VuA=g.V(L.LAH)-g.V(L.LALL),cyc=qL/VuA,tFill=VuA/qL*60,tDrain=60/S.tvCyc/4,mHG=vol*c.rv*1.5,hgH=mHG*cyc;
 const nz=[mkN('N1','Liquid inlet from source (check valve)',qL/3600,S.vDrain,1.5,HO?'Top of shell':'Top head',{v:['top',-.5,''],h:['top',.12,'liquid in']}),
  mkN('N2','Liquid outlet to HP receiver (check valve)',VuA/(tDrain*60),S.vLiq,1,HO?'Bottom of shell':'Bottom head',{v:['out',0,'to HP receiver'],h:['out',.85,'to HP receiver']}),
  mkN('N3','Hot-gas inlet (pressurize)',vol/60,S.vDry,1,HO?'Top of shell':'Top head',{v:['top',.5,''],h:['top',.6,'hot gas']}),
  mkN('N4','Vent to suction (depressurize)',mHG/s.rv/60,S.vDry,1,HO?'Top of shell':'Top head',{v:['top',0,'vent to suction'],h:['top',.38,'vent']}),
  fxN('N5','Relief valve (size by others)',2,HO?'Top of shell':'Top head',{v:['top',.82,''],h:['top',.85,'']}),
  fxN('N6','Level column, top',3,HO?'Outlet head':'Shell',null,HO?Math.min(L.LAHH+4,D-4):Math.min(L.LAHH+8,TT)),fxN('N7','Level column, bottom',3,HO?'Outlet head':'Shell',null,HO?3:6),
  fxN('N8','Oil drain',0,HO?'Bottom of shell':'Bottom head',{v:['bot',-.6,'oil'],h:['bot',.3,'oil']})];
 const m=mechCalc(D,TT),charge=s.rl*g.V(L.NLL),chargeH=s.rl*g.V(L.LAH),op=m.dry+s.rl*g.V(L.LAH),hyd=m.dry+vol*62.4,gpm=qL*7.4805/60;
 if(vol<Vreq)add('vessel','r',`Volume ${fm(vol,1)} ft³ is below the ${fm(Vreq,1)} ft³ needed. Choose a larger ID or L/D.`);
 if(tFill<2)add('vessel','a',`Fill takes only ${fm(tFill,1)} min; level controls and valves will cycle hard.`);
 add('vessel','i','Each cycle swings the shell between suction and condensing temperatures; check fatigue and set the design temperature for hot gas.');
 add('process','i','The source vessel must sit above the transfer vessel so it fills by gravity; outlet and inlet need check valves.');
 commonChecks(add,m,250,'high-pressure');
 const streams=[[1,'Liquid from source vessel','Liquid',S.tvRate,S.Te,s.P],[2,'Liquid to HP receiver','Liquid',S.tvRate,S.Te,c.P],[3,'Hot gas to pressurize (average)','Vapor',hgH,NaN,c.P],[4,'Vent to suction (average)','Vapor',hgH,S.Te,s.P]];
 const o={typ:'tv',ori:HO?'h':'v',HZ:null,s,c,f:c,D,TT,A:g.A,vh:g.vhh,vol,L,charge,chargeH,ratio:cyc/S.tvCyc,ratioLab:'cycles ',vAct:NaN,vAllow:NaN,vAl:NaN,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,gpm,pd:30,Tliq:S.Te,intern:{},flowLab:'Liquid transferred',
  svc:`NH₃ liquid transfer vessel, ${fm(S.tvRate)} lb/h from ${fm(S.Te)} °F to the high side`,duty:`${fm(S.tvRate)} lb/h, ${fm(cyc,1)} cycles/h`,mdLine:`NH3 transfer vessel · ${S.tvRate} lb/h · ${fm(cyc,1)} cycles per hour`,
  intro:{process:'Average liquid to move and the allowed cycle rate set the usable volume.',vessel:'Usable volume between the fill (LAH) and drain (LAL) switches.',nozzles:'Inlet by gravity; outlet drains in a quarter of a cycle; hot gas and vent act in about a minute.'},
  kp:[['Vessel',`${D}" × ${TT}"`,`ID × T/T · ${HO?'horizontal':'vertical'}`],['Cycles per hour',`${fm(cyc,1)}`,`max ${S.tvCyc} · fill ${fm(tFill,1)} min`,cyc>S.tvCyc+0.05],['Liquid transferred',`${fm(gpm,1)}`,'gpm average'],['Hot gas used',`${fm(hgH)}`,'lb/h average'],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Cycle</h3><dl class="kv"><dt>Liquid volume flow</dt><dd>${fm(qL,1)} ft³/h · ${fm(gpm,1)} gpm</dd><dt>Usable volume per cycle</dt><dd>${fm(VuA,1)} ft³</dd><dt>Cycles per hour</dt><dd>${fm(cyc,1)}</dd><dt>Fill time</dt><dd>${fm(tFill,1)} min</dd><dt>Drain time target</dt><dd>${fm(tDrain,1)} min</dd></dl></div><div class="card"><h3>Hot gas</h3><dl class="kv"><dt>Per cycle (vessel volume × vapor density × 1.5)</dt><dd>${fm(mHG,1)} lb</dd><dt>Average</dt><dd>${fm(hgH)} lb/h, vented to suction</dd></dl><p class="note">The 1.5 factor allows for hot gas condensing on cold liquid and steel; it is an estimate.</p></div>`,
  resV:`<div class="card"><h3>Volume</h3><dl class="kv"><dt>Required</dt><dd>${fm(Vreq,1)} ft³</dd><dt>Selected</dt><dd>${D}" ID × ${TT}" T/T · ${fm(vol,1)} ft³</dd></dl></div><div class="card"><h3>Levels by volume</h3><dl class="kv"><dt>LAHH</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH (stop fill)</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL (mid)</dt><dd>${fm(L.NLL,1)} in</dd><dt>LALL (stop drain, 10 %)</dt><dd>${fm(L.LALL,1)} in</dd></dl></div>`};
 return finishG(o,add)}
function calcCPR(){const W=[],add=(st,sev,t)=>W.push({st,sev,t}),s=sat(S.Te),c=sat(S.Tc),p=sat(S.Tcp),HO=S.ori==='h';
 const mSys=S.Q*12000/(s.hv-p.hl),mFl=mSys*(c.hl-p.hl)/(p.hv-c.hl),mIn=mSys+mFl,Vreq=S.chg/(p.rl*S.fill/100);
 const vAl=S.K*Math.sqrt((p.rl-p.rv)/p.rv),vAllow=HO?vAl*1.25:vAl,qV=mFl/p.rv/3600;
 const lev=g=>({LALL:g.inv(g.vol*.10),NLL:g.inv(g.vol*S.op/100),LAH:g.inv(g.vol*S.fill/100),LAHH:g.inv(g.vol*Math.min(S.fill+5,95)/100)});
 const vv=g=>{const Lv=lev(g);return qV/(HO?Math.max(Math.PI*(g.d/2)**2-seg(Lv.LAHH,g.d/2),1)/144:g.A)};
 const g=pickGeo(STD_ID,HO,g=>g.vol>=Vreq&&vv(g)<=vAllow),D=g.d,TT=g.Lt,vol=g.vol,L=lev(g),vAct=vv(g),ratio=vAct/vAllow;
 const charge=p.rl*g.V(L.NLL),chargeH=p.rl*g.V(L.LAH),pdPct=S.chg/p.rl/vol*100,qL=mSys/p.rl/3600,gpm=qL*3600*7.4805/60;
 const nz=[mkN('N1','Liquid inlet from HP float (flashing)',qV+mSys/p.rl/3600,S.vWet,1.5,HO?'Top of shell, inlet end':'Top head',{v:['top',0,'from HP float'],h:['top',.1,'from HP float']}),
  mkN('N2','Liquid outlet to system',qL,S.vLiq,1,HO?'Bottom of shell':'Bottom head',{v:['out',0,'liquid to system'],h:['out',.85,'to system']}),
  mkN('N3','Flash gas to intermediate / economizer',qV,S.vDry,1.5,HO?'Top of shell, outlet end':'Top head',{v:['top',.5,''],h:['top',.85,'flash gas']}),
  fxN('N4','Relief valve (size by others)',2,HO?'Top of shell':'Top head',{v:['top',-.5,''],h:['top',.55,'relief']}),fxN('N5','Pressure regulator sensing',0,HO?'Top of shell':'Top head',{v:['top',.8,''],h:['top',.35,'']}),
  fxN('N6','Level column, top',3,HO?'Outlet head':'Shell',null,HO?Math.min(L.LAHH+4,D-4):Math.min(L.LAHH+6,TT)),fxN('N7','Level column, bottom',3,HO?'Outlet head':'Shell',null,HO?3:6),
  fxN('N8','Oil drain',0,HO?'Bottom of shell':'Bottom head',{v:['bot',-.6,'oil'],h:['bot',.3,'oil']})];
 const m=mechCalc(D,TT),op=m.dry+charge,hyd=m.dry+vol*62.4;
 if(!(S.Tcp>S.Te&&S.Tcp<S.Tc))add('process','r','Controlled temperature must lie between suction and condensing temperatures.');
 if(vol<Vreq)add('vessel','r',`Volume ${fm(vol,1)} ft³ is below the ${fm(Vreq,1)} ft³ needed at ${S.fill} % full.`);
 if(ratio>1)add('vessel','r',`Flash gas velocity ${fm(vAct,2)} ft/s exceeds allowable ${fm(vAllow,2)} ft/s.`);
 if(S.op>=S.fill)add('vessel','r','Normal operating level must be below the pump-down fill limit.');
 add('mech','i','A CPR can see condensing pressure if its regulator fails open; the default design pressure assumes high-side service.');
 commonChecks(add,m,250,'high-side');
 const streams=[[1,'Liquid from condenser via HP float','Liquid → flashing',mIn,S.Tc,c.P],[2,'Flash gas to intermediate / economizer','Vapor',mFl,S.Tcp,p.P],[3,'Liquid to system','Liquid',mSys,S.Tcp,p.P]];
 const o={typ:'cpr',ori:HO?'h':'v',HZ:null,s,c,f:c,D,TT,A:g.A,vh:g.vhh,vol,L,charge,chargeH,ratio:pdPct/100,ratioLab:'fill ',vAct,vAllow,vAl,zIn:null,nz,...m,op,hyd,npsha:NaN,W,streams,gpm,pd:30,Tliq:S.Tcp,intern:{},flowLab:'Liquid to system',
  svc:`NH₃ controlled-pressure receiver at ${fm(S.Tcp)} °F, ${fm(S.chg)} lb pump-down`,duty:`${fm(S.chg)} lb at ${fm(S.Tcp)} °F`,mdLine:`NH3 controlled-pressure receiver · ${S.Tcp} °F · ${S.chg} lb pump-down`,
  intro:{process:'Liquid flashes from condensing pressure to the controlled pressure; the flash gas leaves to an intermediate port.',vessel:'Volume for the pump-down charge at the controlled temperature, with a flash-gas velocity check.',nozzles:'Inlet sized on the flash vapor; liquid outlet and vent by velocity limits.'},
  kp:[['Vessel',`${D}" × ${TT}"`,`ID × T/T · ${HO?'horizontal':'vertical'}`],['Fill at pump-down',`${fm(pdPct)} %`,`needs ${fm(Vreq,1)} of ${fm(vol,1)} ft³`,vol<Vreq],['Flash gas',`${fm(mFl)}`,`lb/h · ${fm(ratio*100)} % of allowable velocity`,ratio>1],['Liquid to system',`${fm(gpm,1)}`,'gpm'],['MAWP',`${fm(m.mawp)}`,`psig · ${frac(m.tSn)} shell`],['Dry weight',`${fm(m.dry)}`,'lb']],
  resP:`<div class="card"><h3>Ammonia at ${fm(S.Tcp)} °F (controlled)</h3><dl class="kv"><dt>Pressure</dt><dd>${fm(p.P,1)} psia · ${fm(p.P-14.696,1)} psig</dd><dt>Liquid / vapor density</dt><dd>${fm(p.rl,2)} / ${fm(p.rv,3)} lb/ft³</dd></dl></div><div class="card"><h3>Flash balance</h3><dl class="kv"><dt>Liquid from condenser</dt><dd>${fm(mIn)} lb/h</dd><dt>Flash gas</dt><dd>${fm(mFl)} lb/h · ${fm(mFl/mIn*100,1)} %</dd><dt>Liquid to system</dt><dd>${fm(mSys)} lb/h · ${fm(gpm,1)} gpm</dd></dl></div>`,
  resV:`<div class="card"><h3>Volume and separation</h3><dl class="kv"><dt>Required volume</dt><dd>${fm(Vreq,1)} ft³ at ${S.fill} %</dd><dt>Selected</dt><dd>${D}" ID × ${TT}" T/T · ${fm(vol,1)} ft³</dd><dt>Fill at pump-down</dt><dd>${fm(pdPct)} %</dd><dt>Flash gas velocity</dt><dd>${fm(vAct,2)} of ${fm(vAllow,2)} ft/s</dd></dl></div><div class="card"><h3>Levels by volume</h3><dl class="kv"><dt>LAHH</dt><dd>${fm(L.LAHH,1)} in</dd><dt>LAH (${S.fill} %)</dt><dd>${fm(L.LAH,1)} in</dd><dt>NLL (${S.op} %)</dt><dd>${fm(L.NLL,1)} in</dd><dt>LALL (10 %)</dt><dd>${fm(L.LALL,1)} in</dd></dl></div>`};
 return finishG(o,add)}
const ORF=[['D',0.110,1],['E',0.196,1],['F',0.307,1.5],['G',0.503,1.5],['H',0.785,2],['J',1.287,3],['K',1.838,3],['L',2.853,4],['M',3.60,4],['N',4.34,4],['P',6.38,4]];
function reliefCalc(o){const Do=(o.D+2*o.tSn)/12,Lft=(o.TT+o.D/2)/12,C=0.5*Do*Lft,W=C*60,Prel=1.1*S.P+14.7,A=W/(356*0.975*Prel*Math.sqrt(28.97/520)),orf=ORF.find(x=>x[1]>=A)||ORF[ORF.length-1];return{Do,Lft,C,W,Prel,A,orf,dual:o.vol>=10,over:A>ORF[ORF.length-1][1]}}
const LEG=[[2,2.375,.218],[2.5,2.875,.276],[3,3.5,.3],[4,4.5,.337],[5,5.563,.375],[6,6.625,.432],[8,8.625,.5]].map(([n,od,w])=>{const id=od-2*w,A=Math.PI/4*(od*od-id*id),I=Math.PI/64*(od**4-id**4);return{n,od,w,A,I,Sx:I/(od/2),r:Math.sqrt(I/A),lbft:A*3.4}});
function aiscFa(kl,Fy=35000,E=29e6){const Cc=Math.sqrt(2*Math.PI**2*E/Fy);if(kl<Cc){const q=kl/Cc,FS=5/3+3/8*q-q**3/8;return(1-q*q/2)*Fy/FS}return 12*Math.PI**2*E/(23*kl*kl)}
function supCalc(o){const Wop=o.op,Wh=o.hyd,We=o.dry,F=S.Cs*Wop,rows=[],R0=[];let ok=true,w=0,desc='',ratio=0;
 if(o.ori==='h'){const t=o.tSn-S.CA,Rm=(o.D+o.tSn)/2,L=o.TT,A=0.2*L,H=o.D/4,b=S.bSad,Q=Math.max(Wop,Wh)/2,Sa=S.S;
  const den=1+4*H/(3*L),M1=Q*A*(1-(1-A/L+(Rm*Rm-H*H)/(2*A*L))/den),M2=Q*L/4*((1+2*(Rm*Rm-H*H)/(L*L))/den-4*A/L),stiff=A<=Rm/2;
  const K1=stiff?0.335:0.107,K2=stiff?0.880:1.171,K6=0.0528,K7=0.760,Sp=S.P*Rm/(2*t);
  const S1m=M2/(Math.PI*Rm*Rm*t),S1s=Math.abs(M1)/(K1*Math.PI*Rm*Rm*t),S2=K2*Q/(Rm*t);
  const hz_=(tt)=>{const bb=b+1.56*Math.sqrt(Rm*tt);return{S4:Q/(4*tt*bb)+(L>=8*Rm?3*K6*Q/(2*tt*tt):12*K6*Q*Rm/(L*tt*tt)),S5:K7*Q/(tt*bb)}};
  let hs=hz_(t),wear=0;if(hs.S4>1.25*Sa||hs.S5>0.5*38000){wear=o.tSn;hs=hz_(t+wear)}
  const chk=[['Longitudinal at midspan + pressure',S1m+Sp,Sa*S.E],['Longitudinal at saddle',S1s+Sp,Sa*S.E],['Tangential shear',S2,0.8*Sa],['Circumferential at saddle horn',hs.S4,1.25*Sa],['Ring compression at bottom',hs.S5,0.5*38000]];
  ratio=Math.max(...chk.map(c=>c[1]/c[2]));ok=ratio<=1;desc=`2 saddles, 120°, ${b}" wide${wear?`, ${frac(wear)} wear plates`:''}`;
  rows.push(['Load per saddle (max of operating, hydrotest)',`${fm(Q)} lb`],['Saddle to tangent A',`${fm(A,1)} in (${stiff?'shell stiffened by head':'unstiffened'})`],...chk.map(c=>[c[0],`${fm(c[1])} of ${fm(c[2])} psi · ${fm(c[1]/c[2]*100)} %`]));
  if(wear)rows.push(['Wear plate',`${frac(wear)} thick, ${b+4}" wide, needed for horn or ring stress`]);
  const sw=2*((o.D*0.8)*(o.D*0.3+12)*0.5+(o.D*0.9)*(b+4)*0.75+(Math.PI*o.D/3)*(b+4)*(wear||0))*0.2836;w=sw;
  rows.push(['Saddle steel (estimate)',`${fm(sw)} lb for two`],['Lateral load',`${fm(F)} lb (${S.Cs} × W); fix one saddle, slot the other`]);
  return{type:'saddles',desc,rows,ok,ratio,w,F}}
 const Do=o.D+2*o.tSn,hcg=S.Hleg+o.TT/2,M=F*hcg;let type=S.supType;
 const legTry=()=>{for(const p of LEG){const Dbc=Do+p.od,P=Math.max(Wh/4,Wop/4+M/Dbc),V=F/4,Ml=V*S.Hleg,kl=2.1*S.Hleg/p.r,Fa=aiscFa(kl),fa=P/p.A,fb=Ml/p.Sx,Fb=0.66*35000,ir=fa/Fa+fb/Fb;if(ir<=1&&kl<=200)return{p,Dbc,P,Ml,kl,Fa,fa,fb,Fb,ir}}return null};
 let lg=null;if(type!=='skirt'){lg=legTry();if(type==='auto'&&(!lg||o.D>72))type='skirt';else type='legs'}
 if(type==='legs'){const p=lg?lg.p:LEG[LEG.length-1],Dbc=Do+p.od,P=Math.max(Wh/4,Wop/4+M/Dbc),up=M/Dbc-We/4,B=Math.max(Math.ceil(p.od+2),Math.ceil(Math.sqrt(P/(0.35*S.fc)))),fp=P/(B*B),m=(B-0.95*p.od)/2,tb=Math.max(0.5,Math.ceil(m*Math.sqrt(3*fp/27000)*8)/8);
  const bolt=up>0?Math.sqrt(up/2/(20000*0.7)/Math.PI)*2:0,bd=Math.max(0.625,Math.ceil(bolt*8)/8);ok=!!lg;ratio=lg?lg.ir:1.5;
  w=4*(S.Hleg+18)/12*p.lbft+4*B*B*tb*0.2836;desc=`4 × NPS ${nps(p.n)} Sch 80 pipe legs, ${S.Hleg}" to BTL`;
  rows.push(['Lateral load and overturning moment',`${fm(F)} lb · ${fm(M/12)} lb·ft at CG ${fm(hcg)}"`],['Leg selected',lg?`NPS ${nps(p.n)} Sch 80 (A53-B), KL/r ${fm(lg.kl)}`:'None of NPS 2–8 passes; use a skirt'],['Max leg load',`${fm(P)} lb`]);
  if(lg)rows.push(['Interaction fa/Fa + fb/Fb (AISC ASD)',`${fm(lg.fa)}/${fm(lg.Fa)} + ${fm(lg.fb)}/${fm(lg.Fb)} = ${fm(lg.ir,2)}`]);
  rows.push(['Base plate',`${B}" × ${B}" × ${frac(tb)} on ${S.fc} psi concrete`],['Anchor bolts',up>0?`2 × ${frac(bd)} A307 per leg (uplift ${fm(up)} lb)`:`2 × ${frac(bd)} per leg, no uplift`],['Leg steel (estimate)',`${fm(w)} lb`]);
  return{type,desc,rows,ok,ratio,w,F,leg:p}}
 const Dm=o.D+0.25;let tk=PLATE.find(t=>t>=0.25&&Math.max(Wop/(Math.PI*(o.D+t)*t)+4*M/(Math.PI*(o.D+t)**2*t),Wh/(Math.PI*(o.D+t)*t))<=14400)||PLATE[PLATE.length-1];
 const sg=Math.max(Wop/(Math.PI*(o.D+tk)*tk)+4*M/(Math.PI*(o.D+tk)**2*tk),Wh/(Math.PI*(o.D+tk)*tk)),Db=o.D+2*tk+6,nb=Math.max(4,Math.ceil(Math.PI*Db/24/4)*4),Tb=Math.max(0,4*M/(nb*Db)-We/nb),bd=Math.max(0.75,Math.ceil(Math.sqrt(Tb/(20000*0.7)/Math.PI)*2*8)/8);
 ratio=sg/14400;ok=ratio<=1;w=Math.PI*(o.D+tk)*S.Hleg*tk*0.2836+Math.PI*(Db)*8*0.75*0.2836;desc=`Skirt ${frac(tk)} × ${S.Hleg}" with ${nb} anchor bolts`;
 rows.push(['Lateral load and overturning moment',`${fm(F)} lb · ${fm(M/12)} lb·ft`],['Skirt plate (A36)',`${frac(tk)}, stress ${fm(sg)} of 14,400 psi`],['Base ring and bolts',`${nb} × ${frac(bd)} A307 on ${fm(Db,1)}" bolt circle`],['Skirt steel (estimate)',`${fm(w)} lb`]);
 return{type:'skirt',desc,rows,ok,ratio,w,F}}
const SCH={1:[.133,.179,.25],1.25:[.14,.191,.25],1.5:[.145,.2,.281],2:[.154,.218,.343],2.5:[.203,.276,.375],3:[.216,.3,.438],4:[.237,.337,.531],5:[.258,.375,.625],6:[.28,.432,.719],8:[.322,.5,.906],10:[.365,.594,1.125],12:[.406,.688,1.312],14:[.438,.75,1.406],16:[.5,.844,1.594],18:[.562,.938,1.781],20:[.594,1.031,1.969],24:[.688,1.219,2.344]};
const STDW=n=>n<=10?SCH[n][0]:.375;
function reinfCalc(o){const P0=S.P,Sn0=17100,CA0=S.CA,trS0=P0*(o.D/2+CA0)/(S.S-0.6*P0),trH0=P0*0.9*(o.D+2*CA0)/(2*S.S-0.2*P0);
 o.nz.forEach(z=>{const head=/head/i.test(z.on),tr=head?trH0:trS0;let idx=PIPE.findIndex(q=>q[0]===z.p[0]);
  for(let guard=0;guard<20;guard++){const n=PIPE[idx][0],od=PIPE[idx][1],w=SCH[n];if(!w)return;
   const need=t=>{const d=od-2*t+2*CA0,trn=P0*(d/2)/(Sn0-0.6*P0);return Math.max(trn+CA0,Math.min(tr+CA0,STDW(n)*0.875+CA0))};
   const k=[0,1,2].find(i=>w[i]*0.875>=need(w[i])-1e-6)??2,id=od-2*w[k];
   if(!z.fixed&&z.q&&z.v&&z.q/(Math.PI*id*id/4/144)>z.v&&idx<PIPE.length-1){idx++;continue}
   z.p=[n,od,id,['40','80','160'][k]];if(z.q)z.vel=z.q/(Math.PI*id*id/4/144);break}});
const P=S.P,Sv=S.S,Sn=17100,fr=Math.min(1,Sn/Sv),CA=S.CA,Dc=o.D+2*CA;
 const trS=P*(o.D/2+CA)/(Sv-0.6*P),trH=P*0.9*Dc/(2*Sv-0.2*P),tS=o.tSn-CA,tH=o.tHf-CA;
 return o.nz.map(z=>{const head=/head/i.test(z.on),tr=head?trH:trS,t=head?tH:tS,tnom=head?o.tHn:o.tSn,id=z.p[2],od=z.p[1],wall=(od-id)/2,d=id+2*CA,tn=wall*0.875-CA,trn=P*(d/2)/(Sn-0.6*P);
  const ug45=Math.min(tr+CA,(SCH[z.p[0]]?STDW(z.p[0]):wall)*0.875+CA),neckOK=wall*0.875>=Math.max(trn+CA,ug45)-1e-6;
  if(d<=(tnom<=0.375?3.5:2.375))return{t:z.t,exempt:true,neckOK,txt:'Exempt, UG-36(c)(3)'};
  const A=d*tr+2*tn*tr*(1-fr),e=t-tr,A1=Math.max(d*e-2*tn*e*(1-fr),2*(t+tn)*e-2*tn*e*(1-fr)),A2=Math.max(0,Math.min(5*(tn-trn)*fr*t,5*(tn-trn)*fr*tn)),leg=Math.max(0.25,0.7*Math.min(tn+CA,t+CA)),A41=leg*leg*fr,Av=A1+A2+A41;
  if(Av>=A)return{t:z.t,A,Av,neckOK,txt:`OK · ${fm(Av,2)} ≥ ${fm(A,2)} in²`};
  const Dp=Math.ceil(2*d),te=plate((A-Av)/Math.max(Dp-d-2*(tn+CA),0.5)),w=Math.PI/4*(Dp*Dp-od*od)*te*0.2836;
  return{t:z.t,A,Av,neckOK,pad:{Dp,te,w},txt:`Pad ${Dp}" OD × ${frac(te)}`}})}
// Approximation of ASME II-D Fig. CS-2 (yield >= 30 ksi, up to 300 °F): elastic B = A·E/2, then the material curve.
const CS2=[[7e-4,10150],[1e-3,12000],[2e-3,14000],[4e-3,15600],[1e-2,16700],[1e-1,17500]];
function factorB(A,E=29e6){const el=A*E/2;if(A<=CS2[0][0])return el;for(let i=1;i<CS2.length;i++)if(A<=CS2[i][0]){const[a0,b0]=CS2[i-1],[a1,b1]=CS2[i],u=Math.log(A/a0)/Math.log(a1/a0);return Math.min(el,b0+(b1-b0)*u)}return CS2[CS2.length-1][1]}
function shellPa(Do,t,L,E=29e6){const r=t/Do,LD=L/Do,nu=0.3,Pl=2*E/(1-nu*nu)*r**3,Ps=2.42*E*r**2.5/((1-nu*nu)**0.75*Math.max(LD-0.45*Math.sqrt(r),0.05)),Pcr=Math.max(Pl,Ps),A=Pcr/r/(2*E),B=factorB(A,E);return{A,B,Pa:4*B/(3*Do/t),LD,Dot:Do/t}}
function extCalc(o){if(!(S.Pext>0))return{rated:false};const CA=S.CA,t=o.tSn-CA,Do=o.D+2*o.tSn,th=o.tHf-CA,hd=o.D/4,L=o.TT+2*hd/3;
 const sh=shellPa(Do,t,L),Ro=0.9*(o.D+2*o.tHn),A2=0.125/(Ro/th),B2=factorB(A2),Pah=B2/(Ro/th),tInt=1.67*S.Pext*(o.D+2*CA)/(2*S.S*1-0.2*1.67*S.Pext)+CA,headOK=Pah>=S.Pext&&o.tHf>=tInt;
 let rings=0,Ls=L;if(sh.Pa<S.Pext){for(let n=1;n<=12;n++){const q=shellPa(Do,t,L/(n+1));if(q.Pa>=S.Pext){rings=n;Ls=L/(n+1);break}}}
 const shellOK=sh.Pa>=S.Pext||rings>0,Pmin=Math.min(sh.Pa,Pah);
 return{rated:true,L,Do,t,sh,Ro,th,A2,B2,Pah,tInt,headOK,shellOK,rings,Ls,ok:shellOK&&headOK,fv:S.Pext>=15&&shellOK&&headOK,Pmin}}
function calc(){const o=({rec:calcREC,ic:calcIC,tsr:calcTSR,op:calcOP,tv:calcTV,cpr:calcCPR}[S.typ]||calcLPR)(),rv=reliefCalc(o);o.rv=rv;o.ext=extCalc(o);if(o.ext.rated){if(!o.ext.headOK)o.W.push({st:'mech',sev:'r',t:`Heads fail ${S.Pext} psi external pressure (UG-33): allowable ${fm(o.ext.Pah,1)} psi. Thicken the heads.`});if(!o.ext.shellOK)o.W.push({st:'mech',sev:'r',t:`Shell fails ${S.Pext} psi external pressure even with 12 stiffening rings; thicken the shell.`});else if(o.ext.rings)o.W.push({st:'mech',sev:'a',t:`Shell needs ${o.ext.rings} stiffening ring${o.ext.rings>1?'s':''} at ≤ ${fm(o.ext.Ls,1)}" spacing for ${S.Pext} psi external pressure (UG-29 ring sizing not done).`});if(S.Tmax>300)o.W.push({st:'mech',sev:'a',t:'External-pressure chart approximation is for 300 °F and below.'})}
 const z=o.nz.find(z=>/^Relief valve/.test(z.sv));if(z){const pi=PIPE.findIndex(p=>p[0]>=rv.orf[2]);z.p=PIPE[pi<0?PIPE.length-1:pi];z.sv=`Relief valve, API ${rv.orf[0]} orifice${rv.dual?', dual on three-way valve':''}`}
 if(rv.dual)o.W.push({st:'mech',sev:'i',t:`Volume ${fm(o.vol,1)} ft³ is 10 ft³ or more: dual relief valves on a three-way valve are commonly required (ASHRAE 15 / IIAR 2) — verify the current edition.`});
 if(rv.over)o.W.push({st:'mech',sev:'r',t:'Required relief area exceeds a single P orifice; use multiple valves.'});
 o.rf=reinfCalc(o);o.rf.filter(x=>!x.neckOK).forEach(x=>o.W.push({st:'nozzles',sev:'r',t:`${x.t}: nozzle neck thinner than UG-45 requires; use a heavier schedule.`}));const pads=o.rf.filter(x=>x.pad);if(pads.length)o.W.push({st:'nozzles',sev:'a',t:`Reinforcing pads needed on ${pads.map(x=>x.t).join(', ')} (UG-37).`});
 o.sup=supCalc(o);if(!o.sup.ok)o.W.push({st:'sup',sev:'r',t:`Support check fails (${fm(o.sup.ratio*100)} % of allowable). ${o.sup.type==='legs'?'Use a skirt or shorter legs.':o.sup.type==='saddles'?'Widen the saddles, add wear plates or stiffening rings.':'Thicken the skirt.'}`});
 o.W.push({st:'sup',sev:'i',t:'Simplified checks: AISC ASD legs, Zick saddles (Megyesy constants), skirt by axial plus bending stress. Local shell stresses at attachments are not checked.'});
 o.q=qcalc(o);return o}
function calcLPR(){
 const W=[],s=sat(S.Te),f=sat(S.Tf),Qb=S.Q*12000,hfg=s.hv-s.hl;
 const mEv=Qb/hfg,mTot=Qb/(s.hv-f.hl),mFlash=mTot-mEv,mPump=S.n*mEv,mRet=(S.n-1)*mEv,x=1/S.n;
 const vAl=S.K*Math.sqrt((s.rl-s.rv)/s.rv),qV=mTot/s.rv/3600,aReq=qV/vAl,dReq=Math.sqrt(4*aReq/Math.PI)*12;
 const qP=mPump/s.rl/60,gpm=qP*7.4805,vBand=qP*S.th,vSurge=S.Vev*S.fs/100,HO=S.ori==='h';
 let D,A,vAct,ratio,hBand,hSurge,L,zIn,dis,TT,vh,vol,charge,chargeH,HZ=null,vAllow=vAl;
 if(!HO){D=S.Dsel==='auto'?(STD_ID.find(d=>d>=dReq)||STD_ID[STD_ID.length-1]):+S.Dsel;
  A=Math.PI*(D/12)**2/4;vAct=qV/A;ratio=vAct/vAl;hBand=vBand/A*12;hSurge=vSurge/A*12;
  L={LALL:S.hLL,NLL:S.hLL+hBand,LAH:S.hLL+hBand+hSurge};L.LAHH=L.LAH+6;
  zIn=L.LAHH+18;dis=Math.max(36,D);TT=Math.ceil((zIn+dis)/6)*6;
  vh=Math.PI*(D/12)**3/24;vol=A*TT/12+2*vh;const volAt=h=>vh+A*Math.min(h,TT)/12;
  charge=s.rl*volAt(L.NLL);chargeH=s.rl*volAt(L.LAH)}
 else{const vHal=S.K*1.25*Math.sqrt((s.rl-s.rv)/s.rv);vAllow=vHal;
  const seg=(h,Rr)=>{h=Math.max(0,Math.min(2*Rr,h));return Rr*Rr*Math.acos((Rr-h)/Rr)-(Rr-h)*Math.sqrt(Math.max(0,2*Rr*h-h*h))};
  const size=d=>{const Rr=d/2,Lt=Math.ceil(S.LD*d/6)*6,vhh=Math.PI*(d/12)**3/24,Af=Math.PI*Rr*Rr,V=h=>seg(h,Rr)/144*Lt/12+2*vhh*seg(h,Rr)/Af;
   const inv=v=>{let a=0,b=d;for(let i=0;i<50;i++){const m=(a+b)/2;if(V(m)<v)a=m;else b=m}return(a+b)/2};
   const Lv={LALL:S.hLL};Lv.NLL=inv(V(Lv.LALL)+vBand);Lv.LAH=inv(V(Lv.NLL)+vSurge);Lv.LAHH=Lv.LAH+4;
   const hv=d-Lv.LAHH,need=Math.max(12,0.25*d),fit=hv>=need;
   const Av=Math.max(Af-seg(Lv.LAHH,Rr),1)/144,vv=qV/Av,Leff=Math.max(Lt-24,12)/12,tset=(Math.max(hv,1)/12)/vAl,tres=Leff/vv;
   return{d,Lt,vhh,V,Lv,hv,need,fit,Av,vv,Leff,tset,tres,sc:Math.max(vv/vHal,tset/tres)}};
  let z;if(S.Dsel==='auto'){for(const d of STD_ID){z=size(d);if(z.fit&&z.sc<=1)break}}else z=size(+S.Dsel);
  D=z.d;A=Math.PI*(D/12)**2/4;vAct=z.vv;ratio=z.sc;L=z.Lv;hBand=L.NLL-L.LALL;hSurge=L.LAH-L.NLL;TT=z.Lt;zIn=D;dis=z.hv;vh=z.vhh;vol=A*TT/12+2*vh;charge=s.rl*z.V(L.NLL);chargeH=s.rl*z.V(L.LAH);HZ=z}
 // nozzles
 const q1=mEv/s.rv/3600+mRet/s.rl/3600,q1v=mEv/s.rv/3600,q4=mTot/f.rl/3600,qPs=qP/60;
 const nz=[['N1','Wet suction return (two-phase)',q1v,S.vWet,2,HO?'Top of shell, inlet end':'Shell',HO?null:zIn],['N2','Dry suction to compressors',qV,S.vDry,2,HO?'Top of shell, outlet end':'Top head',null],['N3','Pump suction (liquid)',qPs,S.vPump,2,HO?'Bottom of shell':'Bottom head',null],['N4','Make-up liquid feed',q4,S.vFeed,1,HO?'Top of shell':'Top head',null]].map(([t,sv,q,v,mn,on,el])=>{const r=pickPipe(q,v,mn);const id=r.p[2];return{t,sv,q,v,mn,on,el,p:r.p,ok:r.ok,vel:q/(Math.PI*id*id/4/144)}});
 nz.push({t:'N5',sv:'Relief valve (size by others)',p:PIPE[3],on:HO?'Top of shell':'Top head',fixed:1},{t:'N6',sv:'Level column, top',p:PIPE[3],on:HO?'Outlet head':'Shell',el:HO?Math.min(L.LAHH+4,D-4):L.LAHH+10,fixed:1},{t:'N7',sv:'Level column, bottom',p:PIPE[3],on:HO?'Outlet head':'Shell',el:HO?3:6,fixed:1},{t:'N8',sv:'Oil drain',p:PIPE[0],on:HO?'Bottom of shell':'Bottom head',fixed:1});
 // mechanical (ASME VIII-1 UG-27, UG-32(d))
 const P=S.P,SE=S.S*S.E,Rc=D/2+S.CA,Dc=D+2*S.CA;
 const tS=P*Rc/(SE-0.6*P),tH=P*Dc/(2*SE-0.2*P);
 const tSn=plate(Math.max(tS+S.CA,0.25)),tHreq=tH+S.CA,tHn=plate(Math.max(tHreq,0.25)/0.9),tHf=tHn*0.9;
 const mS=SE*(tSn-S.CA)/(Rc+0.6*(tSn-S.CA)),mH=2*SE*(tHf-S.CA)/(Dc+0.2*(tHf-S.CA)),mawp=Math.min(mS,mH),gov=mS<=mH?'Shell':'Heads';
 const st=0.2836,wS=Math.PI*(D+tSn)*tSn*TT*st,wH=2*(1.084*(D+tHn)**2*tHn*st+Math.PI*(D+tHn)*tHn*2*st),dry=(wS+wH)*1.10;
 const op=dry+charge,hyd=dry+vol*62.4;
 const npsha=(S.hLL+S.pd)/12-S.loss;
 // checks
 const add=(st,sev,t)=>W.push({st,sev,t});
 if(S.Te<-60||S.Te>60)add('process','r','Suction temperature outside the property table (−60 to 60 °F).');
 if(S.n<1)add('process','r','Recirculation rate must be at least 1.');
 if(!HO){if(ratio>1)add('vessel','r',`Vapor velocity ${fm(vAct,2)} ft/s exceeds allowable ${fm(vAl,2)} ft/s — liquid carryover risk. Increase diameter.`);
 else if(ratio<0.45)add('vessel','a',`Vessel is oversized for separation (${fm(ratio*100)} % of allowable velocity).`);
 const LD=TT/D;if(LD>5)add('vessel','a',`Tall, slender vessel (T/T ÷ ID = ${fm(LD,1)}). Consider a larger diameter or a horizontal vessel.`);
 if(LD<1.5)add('vessel','a',`Short vessel (T/T ÷ ID = ${fm(LD,1)}). Check disengagement and level control span.`)}
 else{if(!HZ.fit)add('vessel','r',`Only ${fm(HZ.hv,1)}" of vapor space above LAHH (need ≥ ${fm(HZ.need,1)}"). Increase ID or L/D.`);
 if(HZ.vv>vAllow)add('vessel','r',`Horizontal vapor velocity ${fm(HZ.vv,2)} ft/s exceeds allowable ${fm(vAllow,2)} ft/s.`);
 if(HZ.tres<HZ.tset)add('vessel','r',`Droplet settling time ${fm(HZ.tset,1)} s exceeds vapor residence time ${fm(HZ.tres,1)} s. Lengthen the vessel or increase ID.`);
 if(HZ.fit&&ratio<0.45)add('vessel','a',`Vessel is oversized for separation (${fm(ratio*100)} % of the governing limit).`);
 if(S.LD<2||S.LD>6)add('vessel','a',`L/D of ${fm(S.LD,1)} is outside the usual 2–6 range for horizontal vessels.`)}
 if(npsha<S.npshr)add('vessel','r',`NPSH available ${fm(npsha,1)} ft is below required ${fm(S.npshr,1)} ft. Lower the pump or raise LALL.`);
 else if(npsha<S.npshr+2)add('vessel','a',`NPSH margin only ${fm(npsha-S.npshr,1)} ft (aim for ≥ 2 ft with saturated ammonia).`);
 nz.filter(z=>!z.fixed&&!z.ok).forEach(z=>add('nozzles','r',`${z.t} needs more than NPS 24 at the velocity limit.`));
 if(P<150)add('mech','a','Design pressure below 150 psig, the commonly used IIAR 2 minimum for low-side vessels — verify the current edition.');
 if(S.mdmt<-20)add('mech','a',`MDMT ${S.mdmt} °F: check UCS-66 impact-test exemption for SA-516-70 at ${frac(tHn)}; normalized plate (SA-516-70N) is typical.`);
 if(tHn>=2)add('mech','r','Head thickness at the plate list limit (2").');
 add('mech','i','Local stresses at nozzles and supports (WRC 107) are not checked here.');
 const streams=[[1,'Make-up liquid from HP side','Liquid',mTot,S.Tf,f.P],[2,'Vapor to compressors','Vapor',mTot,S.Te,s.P],[3,'Pumped liquid to evaporators','Liquid',mPump,S.Te,s.P],[4,'Wet return from evaporators',`Two-phase, x = ${fm(x,2)}`,mPump,S.Te,s.P]];
 const o={typ:'lpr',ori:HO?'h':'v',HZ,vAllow,s,f,hfg,mEv,mTot,mFlash,mPump,mRet,x,vAl,qV,dReq,D,A,vAct,ratio,qP,gpm,vBand,hBand,vSurge,hSurge,L,zIn,dis,TT,vh,vol,charge,chargeH,nz,tS,tH,tSn,tHn,tHf,tHreq,mS,mH,mawp,gov,wS,wH,dry,op,hyd,npsha,W,streams};o.q=qcalc(o);if(o.q.pwht)add('quote','i','Thickness above 1.5": post-weld heat treatment included (UCS-56).');if(S.mdmt<-20)add('quote','i','Impact testing and normalized plate premium included for the low MDMT.');return o}

function qcalc(o){const tm=(o.tSn+o.tHn)/2,lt=S.mdmt<-20?1.08:1,nps_=o.nz.reduce((a,z)=>a+z.p[0],0);
 const plate=o.wS*1.15*S.cPl*lt,heads=o.wH*S.cHd*lt,noz=o.nz.reduce((a,z)=>a+Math.max(300,S.cNz*z.p[0]),0),sup=o.dry*0.08*S.cSup;
 const courses=Math.max(1,Math.ceil(o.TT/96)),weldIn=o.TT+Math.PI*o.D*(courses+1);
 const hW=weldIn*0.08*(tm/0.375)**1.5,hF=30+0.02*(o.wS+o.wH),hN=o.nz.reduce((a,z)=>a+3+0.5*z.p[0],0),hM=10+(o.ori==='h'?16:12)+8,hrs=hW+hF+hN+hM;
 const nde=S.E===1?4000+0.5*weldIn:S.E===0.85?1500:0,imp=S.mdmt<-20?1800:0,pwht=Math.max(o.tSn,o.tHn)>1.5?(o.wS+o.wH)*0.6:0;
 const area=Math.PI*(o.D/12)*(o.TT/12)+2*1.084*(o.D/12)**2,paint=area*S.cPaint,ins=S.ins==='yes'?area*S.cIns:0,eng=S.hEng*S.cEng,fr=o.dry*S.cFr;
 const coilC=o.cl?o.cl.len*S.cCoil:0;const lines=[['Shell plate',plate,`${fm(o.wS)} lb × 1.15${lt>1?' · normalized':''}`],['Formed heads',heads,`${fm(o.wH)} lb`],['Nozzles',noz,`${o.nz.length} nozzles · ${fm(nps_,1)}" NPS total`],['Supports',o.sup?o.sup.w*S.cSup:sup,o.sup?`${o.sup.desc} · ${fm(o.sup.w)} lb`:(o.ori==='h'?'2 saddles':'legs/skirt')],['Reinforcing pads',o.rf?o.rf.filter(x=>x.pad).reduce((a,x)=>a+x.pad.w*S.cPl*1.3+4*S.rate,0):0,o.rf?`${o.rf.filter(x=>x.pad).length} pads`:''],['Relief valves',o.rv?(o.rv.dual?2*S.cRV+S.c3W:S.cRV):0,o.rv?`${o.rv.dual?'2 × ':''}API ${o.rv.orf[0]}${o.rv.dual?' + three-way valve':''}`:''],['Internal coil',coilC,o.cl?`${fm(o.cl.len)} ft of 1¼" at $${S.cCoil}/ft`:'None'],['Shop labor',hrs*S.rate,`${fm(hrs)} h · ${fm(weldIn)} in of seams`],['NDE',nde,S.E===1?'Full RT':S.E===0.85?'Spot RT':'None'],['Impact testing',imp,imp?'Charpy, MDMT '+S.mdmt+' °F':'Not required'],['PWHT',pwht,pwht?'UCS-56':'Not required'],['Hydro, stamp, NB',S.cStamp,'ASME U'],['Prime & paint',paint,`${fm(area)} ft²`],['Cold insulation',ins,S.ins==='yes'?`${fm(area)} ft²`:'Excluded'],['Engineering',eng,`${S.hEng} h`],['Freight',fr,`${fm(o.dry)} lb`]];
 const sub=lines.reduce((a,l)=>a+l[1],0),cont=sub*S.pCont/100,mar=(sub+cont)*S.pMar/100,total=sub+cont+mar;
 return{lines,hrs,weldIn,area,sub,cont,mar,total,lo:total*0.75,hi:total*1.35,perlb:total/o.dry,pwht}}
const usd=x=>'$'+fm(x);
function field([k,lab,u,stp,hint]){
 let ctl;
 if(k==='Dsel')ctl=`<select id="i_${k}"><option value="auto">Auto</option>${(S.typ==='op'?OP_ID:STD_ID).map(d=>`<option value="${d}" ${+S.Dsel===d?'selected':''}>${d}</option>`).join('')}</select>`;
 else if(k==='ori')ctl=`<select id="i_ori"><option value="v" ${S.ori==='v'?'selected':''}>Vertical</option><option value="h" ${S.ori==='h'?'selected':''}>Horizontal</option></select>`;
 else if(k==='ins')ctl=`<select id="i_ins"><option value="yes" ${S.ins==='yes'?'selected':''}>Included</option><option value="no" ${S.ins==='no'?'selected':''}>Excluded</option></select>`;
 else if(k==='icMode')ctl=`<select id="i_icMode"><option value="open" ${S.icMode==='open'?'selected':''}>Open flash</option><option value="coil" ${S.icMode==='coil'?'selected':''}>Subcooling coil</option></select>`;
 else if(k==='supType')ctl=`<select id="i_supType">${[['auto','Auto'],['legs','Pipe legs'],['skirt','Skirt']].map(([v,t])=>`<option value="${v}" ${S.supType===v?'selected':''}>${t}</option>`).join('')}</select>`;
 else if(k==='E')ctl=`<select id="i_${k}">${[1,0.85,0.7].map(e=>`<option value="${e}" ${S.E===e?'selected':''}>${e.toFixed(2)}</option>`).join('')}</select>`;
 else if(['npMfr','npSerial','npNB'].includes(k))ctl=`<input id="i_${k}" type="text" style="text-align:left" value="${esc(S[k]||'')}" placeholder="To be assigned">`;
 else ctl=`<input id="i_${k}" type="number" inputmode="decimal" step="${stp}" value="${S[k]}">`;
 return `<div class="f"><label for="i_${k}">${lab}${hint?`<small>${hint}</small>`:''}</label>${ctl}<span class="u">${u}</span></div>`}

function rail(){const W=R.W;$('#rail').innerHTML=STEPS.map(([id,nm])=>{const w=W.filter(x=>x.st===id&&x.sev!=='i'),r=w.some(x=>x.sev==='r');const b=id==='report'?(W.filter(x=>x.sev!=='i').length?`<span class="badge">${W.filter(x=>x.sev!=='i').length}</span>`:''):(w.length?`<span class="badge ${r?'r':''}">${w.length}</span>`:`<span class="badge ok">✓</span>`);return `<button data-s="${id}" aria-current="${id===step}">${nm}${b}</button>`}).join('')}

function chkList(list){return list.length?`<ul class="chk">${list.map(w=>`<li class="${w.sev}">${esc(w.t)}</li>`).join('')}</ul>`:'<p class="lede" style="margin:0">No checks open in this step.</p>'}

function results(){const r=R,s=r.s;
 if(r.typ!=='lpr'&&step==='process')return r.resP;
 if(step==='process')return `<div class="card"><h3>Ammonia at ${fm(S.Te)} °F (saturated)</h3><dl class="kv"><dt>Pressure</dt><dd>${fm(s.P,1)} psia · ${fm(s.P-14.696,1)} psig</dd><dt>Liquid density</dt><dd>${fm(s.rl,2)} lb/ft³</dd><dt>Vapor density</dt><dd>${fm(s.rv,4)} lb/ft³</dd><dt>Latent heat</dt><dd>${fm(r.hfg,1)} BTU/lb</dd></dl></div>
 <div class="card"><h3>Mass balance</h3><dl class="kv"><dt>Liquid evaporated in coils</dt><dd>${fm(r.mEv)} lb/h</dd><dt>Flash gas from make-up</dt><dd>${fm(r.mFlash)} lb/h</dd><dt>Vapor to compressors</dt><dd>${fm(r.mTot)} lb/h</dd><dt>Pumped liquid</dt><dd>${fm(r.mPump)} lb/h · ${fm(r.gpm,1)} gpm</dd><dt>Liquid returning</dt><dd>${fm(r.mRet)} lb/h</dd></dl></div>`;
 if(r.typ!=='lpr'&&step==='vessel')return r.resV;
 if(step==='vessel'){const lv=`<dt>LAHH high-high</dt><dd>${fm(r.L.LAHH,1)} in</dd><dt>LAH surge top</dt><dd>${fm(r.L.LAH,1)} in · +${fm(r.vSurge,1)} ft³</dd><dt>NLL normal</dt><dd>${fm(r.L.NLL,1)} in · +${fm(r.vBand,1)} ft³</dd><dt>LALL low-low</dt><dd>${fm(r.L.LALL,1)} in</dd>`;
  if(r.ori==='h'){const z=r.HZ;return `<div class="card"><h3>Horizontal separation</h3><dl class="kv"><dt>Allowable velocity (K × 1.25)</dt><dd>${fm(r.vAllow,2)} ft/s</dd><dt>Vapor area above LAHH</dt><dd>${fm(z.Av,2)} ft²</dd><dt>Actual vapor velocity</dt><dd>${fm(z.vv,2)} ft/s</dd><dt>Droplet settling time</dt><dd>${fm(z.tset,1)} s</dd><dt>Vapor residence time</dt><dd>${fm(z.tres,1)} s</dd><dt>Governing ratio</dt><dd>${fm(r.ratio*100)} %</dd><dt>Selected size</dt><dd>${r.D}" ID × ${r.TT}" T/T</dd></dl></div>
  <div class="card"><h3>Levels above vessel bottom</h3><dl class="kv">${lv}<dt>Vapor space above LAHH</dt><dd>${fm(z.hv,1)} in</dd><dt>NPSH available</dt><dd>${fm(r.npsha,1)} ft</dd></dl></div>`}
  return `<div class="card"><h3>Diameter by vapor velocity</h3><dl class="kv"><dt>Allowable velocity</dt><dd>${fm(r.vAl,2)} ft/s</dd><dt>Vapor volume flow</dt><dd>${fm(r.qV*60)} cfm</dd><dt>Required ID</dt><dd>${fm(r.dReq,1)} in</dd><dt>Selected ID</dt><dd>${r.D} in</dd><dt>Actual velocity</dt><dd>${fm(r.vAct,2)} ft/s · ${fm(r.ratio*100)} %</dd></dl></div>
 <div class="card"><h3>Levels above bottom tangent</h3><dl class="kv">${lv}<dt>Wet return inlet</dt><dd>${fm(r.zIn,1)} in</dd><dt>Disengagement to top tangent</dt><dd>${fm(r.TT-r.zIn,1)} in</dd><dt>Tangent to tangent</dt><dd>${r.TT} in</dd><dt>NPSH available</dt><dd>${fm(r.npsha,1)} ft</dd></dl></div>`}
 if(step==='nozzles')return `<div class="card scroll"><h3>Nozzle schedule</h3><table><thead><tr><th>Tag</th><th>Service</th><th class="n">Size</th><th class="n">Velocity</th><th>Location</th><th>UG-37</th></tr></thead><tbody>${r.nz.map((z,k)=>`<tr><td><b>${z.t}</b></td><td>${esc(z.sv)}</td><td class="n">NPS ${nps(z.p[0])} S${z.p[3]}</td><td class="n">${z.fixed?'–':fm(z.vel,1)+' / '+z.v+' ft/s'}</td><td>${z.on}${z.el!=null?' · EL '+fm(z.el,1)+'"':''}</td><td>${esc(r.rf?r.rf[k].txt:'')}</td></tr>`).join('')}</tbody></table><p class="note">Neck schedule is the lightest of Sch 40/80/160 that meets UG-45 with the corrosion allowance. Reinforcement by UG-37 area replacement with SA-106 B necks (S = 17,100 psi), set-in nozzles, E = 1, F = 1, outward fillet weld only; pads limited to twice the opening diameter. Openings under UG-36(c)(3) limits are exempt.</p><p class="note">Flanges ASME B16.5 Class 300 RFWN suggested for ${S.P} psig ammonia service; verify against project specs.</p></div>`;
 if(step==='sup')return `<div class="card"><h3>${r.sup.type==='saddles'?'Saddles · Zick analysis':r.sup.type==='legs'?'Pipe legs':'Skirt'}</h3><p class="lede" style="margin:0 0 8px">${esc(r.sup.desc)} · ${fm(r.sup.ratio*100)} % of allowable</p><dl class="kv">${r.sup.rows.map(x=>`<dt>${esc(x[0])}</dt><dd style="white-space:normal">${esc(x[1])}</dd>`).join('')}</dl></div>`;
 if(step==='mech')return `<div class="card"><h3>Thickness · ASME VIII-1</h3><dl class="kv"><dt>Shell required (UG-27) + CA</dt><dd>${fm(r.tS+S.CA,3)} in</dd><dt>Shell plate</dt><dd>${frac(r.tSn)} (${fm(r.tSn,4)})</dd><dt>2:1 heads required (UG-32) + CA</dt><dd>${fm(r.tHreq,3)} in</dd><dt>Head plate · min after forming</dt><dd>${frac(r.tHn)} · ${fm(r.tHf,3)} in</dd><dt>MAWP shell / heads</dt><dd>${fm(r.mS)} / ${fm(r.mH)} psig</dd><dt>Governing MAWP</dt><dd>${fm(r.mawp)} psig (${r.gov})</dd><dt>Hydrotest (UG-99, 1.3×)</dt><dd>${fm(r.mawp*1.3)} psig</dd></dl></div>
 ${r.ext.rated?`<div class="card"><h3>External pressure · UG-28 / UG-33</h3><dl class="kv"><dt>Design external pressure</dt><dd>${S.Pext} psi${S.Pext>=15?' (full vacuum)':''}</dd><dt>Shell L / Do · Do / t</dt><dd>${fm(r.ext.sh.LD,2)} · ${fm(r.ext.sh.Dot)}</dd><dt>Shell factor A · B</dt><dd>${r.ext.sh.A.toExponential(2)} · ${fm(r.ext.sh.B)} psi</dd><dt>Shell allowable</dt><dd>${fm(r.ext.sh.Pa,1)} psi${r.ext.rings?` · needs ${r.ext.rings} ring${r.ext.rings>1?'s':''} at ${fm(r.ext.Ls,1)}"`:''}</dd><dt>Heads Ro / t · A · B</dt><dd>${fm(r.ext.Ro/r.ext.th)} · ${r.ext.A2.toExponential(2)} · ${fm(r.ext.B2)} psi</dd><dt>Heads allowable</dt><dd>${fm(r.ext.Pah,1)} psi</dd><dt>Heads by UG-33(a)(1)</dt><dd>needs ${fm(r.ext.tInt,3)} in, has ${fm(r.tHf,3)} in</dd><dt>Result</dt><dd>${r.ext.ok?(r.ext.fv?'Full vacuum OK':'OK'):'Fails'}</dd></dl><p class="note">Factor A from the Windenburg–Trilling buckling equations behind ASME Fig. G; factor B from an approximation of Fig. CS-2 (300 °F). L = T/T + ⅓ of each head depth.</p></div>`:''}
 <div class="card"><h3>Pressure relief · fire case</h3><dl class="kv"><dt>Capacity (ASHRAE 15 / IIAR 2)</dt><dd>C = f·D·L, f = 0.5 for R-717</dd><dt>Outside D × length</dt><dd>${fm(r.rv.Do,2)} × ${fm(r.rv.Lft,2)} ft</dd><dt>Required capacity</dt><dd>${fm(r.rv.C,1)} lb/min air</dd><dt>Set / relieving pressure</dt><dd>${S.P} psig / ${fm(r.rv.Prel,1)} psia</dd><dt>Required area (K = 0.975, UG-131)</dt><dd>${fm(r.rv.A,3)} in²</dd><dt>Suggested orifice</dt><dd>API ${r.rv.orf[0]} · ${r.rv.orf[1]} in² · ${nps(r.rv.orf[2])} inlet</dd><dt>Arrangement</dt><dd>${r.rv.dual?'Dual valves on a three-way valve':'Single valve'}</dd></dl><p class="note">Pick the actual valve from the maker's certified air capacity at ${S.P} psig, and size the discharge line separately.</p></div>
 <div class="card"><h3>Weights and volume</h3><dl class="kv"><dt>Vessel volume</dt><dd>${fm(r.vol,1)} ft³ · ${fm(r.vol*7.4805)} gal</dd><dt>Dry (+10 % nozzles, no supports)</dt><dd>${fm(r.dry)} lb</dd><dt>NH₃ charge at NLL / LAH</dt><dd>${fm(r.charge)} / ${fm(r.chargeH)} lb</dd><dt>Operating</dt><dd>${fm(r.op)} lb</dd><dt>Hydrotest (water full)</dt><dd>${fm(r.hyd)} lb</dd></dl></div>`;
 if(step==='quote'){const q=r.q,mx=Math.max(...q.lines.map(l=>l[1]));return `<div class="card"><h3>Budget price</h3><p class="big">${usd(q.total)}</p><p class="lede" style="margin:0">Range ${usd(q.lo)} – ${usd(q.hi)} · ${usd(q.perlb)}/lb dry · ${fm(q.hrs)} shop hours</p></div>
 <div class="card"><h3>Breakdown</h3>${q.lines.filter(l=>l[1]>0).map(l=>`<div class="bar"><span>${l[0]}<small>${esc(l[2])}</small></span><i style="--w:${(l[1]/mx*100).toFixed(1)}%"></i><b>${usd(l[1])}</b></div>`).join('')}
 <dl class="kv" style="margin-top:10px"><dt>Subtotal</dt><dd>${usd(q.sub)}</dd><dt>Contingency ${S.pCont} %</dt><dd>${usd(q.cont)}</dd><dt>Overhead & margin ${S.pMar} %</dt><dd>${usd(q.mar)}</dd><dt><b>Total</b></dt><dd><b>${usd(q.total)}</b></dd></dl></div>
 <p class="note">Budgetary estimate (about −25 % / +35 %). Rates are placeholders, not market quotes: replace them with your mill, head-forming and shop prices. Excludes relief valves, level instruments, isolation valves, field installation and the ammonia charge.</p>
 <div class="nav2"><button class="btn" id="copyq">Copy quote</button><span class="note" id="copiedq"></span></div>`}
 return report()}

function plateData(r){const rt=S.E===1?'RT 1':S.E===0.85?'RT 3':'RT 4',T=v=>v&&String(v).trim()?String(v).trim():'TO BE ASSIGNED';
 return{main:[['CERTIFIED BY',T(S.npMfr).toUpperCase()],['MAWP',`${fm(r.mawp)} PSI AT ${S.Tmax} °F`],['EXTERNAL',r.ext&&r.ext.rated&&r.ext.ok?(r.ext.fv?`FULL VACUUM AT ${S.Tmax} °F`:`${fm(S.Pext)} PSI AT ${S.Tmax} °F`):'NOT RATED'],['MDMT',`${S.mdmt} °F AT ${fm(r.mawp)} PSI`],['MFR SERIAL NO.',T(S.npSerial)],['YEAR BUILT',String(S.npYear||'')],['CONSTRUCTION',`W · ${rt}${r.q&&r.q.pwht?' · HT':''}`],['NAT. BD. NO.',T(S.npNB)]],
  extra:[['TAG',name.toUpperCase()],['SERVICE',TYPES[r.typ].short.toUpperCase()+' · R-717'],['SIZE',`${r.D}" ID × ${r.TT}" T/T`],['SHELL / HEADS',`${frac(r.tSn)} / ${frac(r.tHn)} SA-516-70`],['HYDROTEST',`${fm(r.mawp*1.3)} PSI`],['VOLUME',`${fm(r.vol,1)} FT³ · ${fm(r.vol*7.4805)} GAL`],['WEIGHT EMPTY',`${fm(r.dry)} LB`]]}}
function plateSVG(r){const d=plateData(r),W=600,H=400;let y=118,o=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Vessel nameplate preview" style="width:100%;max-width:640px;display:block;margin:4px auto"><defs><linearGradient id="ss" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9edee"/><stop offset=".5" stop-color="#c9d1d3"/><stop offset="1" stop-color="#e2e7e8"/></linearGradient></defs>
 <rect x="4" y="4" width="${W-8}" height="${H-8}" rx="14" fill="url(#ss)" stroke="#5d6a6e" stroke-width="2"/>${[[24,24],[W-24,24],[24,H-24],[W-24,H-24]].map(([x,yy])=>`<circle cx="${x}" cy="${yy}" r="7" fill="#fff" stroke="#5d6a6e" stroke-width="1.5"/>`).join('')}
 <rect x="40" y="30" width="96" height="70" rx="4" fill="none" stroke="#1d2a2c" stroke-width="1.5" stroke-dasharray="4 3"/><text x="88" y="56" text-anchor="middle" font-size="9" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif">CERTIFICATION</text><text x="88" y="67" text-anchor="middle" font-size="9" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif">MARK</text><text x="88" y="92" text-anchor="middle" font-size="18" font-weight="700" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif">U</text>
 <text x="158" y="58" font-size="20" font-weight="700" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif" letter-spacing="1">PRESSURE VESSEL</text><text x="158" y="80" font-size="11" fill="#3b4a4c" font-family="Helvetica,Arial,sans-serif">ASME BPVC SECTION VIII, DIVISION 1</text><line x1="40" y1="106" x2="${W-40}" y2="106" stroke="#5d6a6e"/>`;
 d.main.forEach(([k,v])=>{o+=`<text x="40" y="${y}" font-size="10" fill="#3b4a4c" font-family="Helvetica,Arial,sans-serif">${esc(k)}</text><text x="146" y="${y}" font-size="12" font-weight="700" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif">${esc(v)}</text>`;y+=22});
 y=128;d.extra.forEach(([k,v])=>{o+=`<text x="372" y="${y}" font-size="8.5" fill="#3b4a4c" font-family="Helvetica,Arial,sans-serif">${esc(k)}</text><text x="372" y="${y+11}" font-size="9.5" font-weight="700" fill="#1d2a2c" font-family="Helvetica,Arial,sans-serif">${esc(v)}</text>`;y+=34});
 return o+`<line x1="360" y1="114" x2="360" y2="${H-36}" stroke="#5d6a6e" stroke-width=".8"/></svg>`}
async function exportPlate(){const b=$('#plate');if(b){b.disabled=true;b.textContent='Building…'}
 try{const{jsPDF}=await import('jspdf'),r=R,d=plateData(r),doc=new jsPDF({unit:'pt',format:'letter'}),x0=90,y0=110,W=432,H=288;
  doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text(san(`Nameplate · ${name}`),x0,70);doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(86,104,102);
  doc.text('Actual size 6 in × 4 in. Stainless steel, about 0.031 in thick; characters stamped or etched at least 5/32 in high (UG-118).',x0,86);doc.setTextColor(19,32,31);
  doc.setDrawColor(93,106,110);doc.setLineWidth(1.2);doc.setFillColor(226,231,232);doc.roundedRect(x0,y0,W,H,10,10,'FD');[[16,16],[W-16,16],[16,H-16],[W-16,H-16]].forEach(([x,y])=>{doc.setFillColor(255,255,255);doc.circle(x0+x,y0+y,4.5,'FD')});
  doc.setLineDashPattern([3,2],0);doc.rect(x0+26,y0+20,66,50);doc.setLineDashPattern([],0);doc.setFontSize(6.5);doc.text('CERTIFICATION',x0+59,y0+31,{align:'center'});doc.text('MARK',x0+59,y0+39,{align:'center'});doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text('U',x0+59,y0+60,{align:'center'});
  doc.setFontSize(15);doc.text('PRESSURE VESSEL',x0+104,y0+40);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text('ASME BPVC SECTION VIII, DIVISION 1',x0+104,y0+56);doc.line(x0+26,y0+78,x0+W-26,y0+78);
  let y=y0+96;d.main.forEach(([k,v])=>{doc.setFont('helvetica','normal');doc.setFontSize(7);doc.text(san(k),x0+26,y);doc.setFont('helvetica','bold');doc.setFontSize(11.25);doc.text(san(v),x0+102,y);y+=25});
  doc.line(x0+262,y0+86,x0+262,y0+H-22);y=y0+94;d.extra.forEach(([k,v])=>{doc.setFont('helvetica','normal');doc.setFontSize(6.5);doc.text(san(k),x0+272,y);doc.setFont('helvetica','bold');doc.setFontSize(8.5);doc.text(san(v),x0+272,y+10);y+=25});
  doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(86,104,102);
  doc.text(doc.splitTextToSize('The Certification Mark box is a placeholder: only an ASME certificate holder may apply the actual mark and stamp the plate. Left column: data required by UG-116 (MAWP, MDMT, serial number, year built, W for welded construction, radiography and heat-treatment marks). Right column: supplementary refrigeration data. Values come from this design and are preliminary until the vessel is designed and built by the certificate holder.',W),x0,y0+H+24);
  await savePDF((name.replace(/[^A-Za-z0-9 _.-]/g,'').trim()||'vessel')+' nameplate.pdf',doc.output('arraybuffer'))}catch(e){console.error(e);toast('Nameplate failed: '+(e&&e.message?e.message:e))}finally{const b2=$('#plate');if(b2){b2.disabled=false;b2.textContent='Download nameplate PDF'}}}
function report(){const r=R;return `<div class="card"><h3>Nameplate</h3>${plateSVG(r)}<p class="note">Fill in the manufacturer, serial and National Board numbers above. The certification mark box is a placeholder for the certificate holder's stamp.</p><div class="nav2" style="justify-content:flex-start"><button class="btn" id="plate">Download nameplate PDF</button></div></div><div class="card"><h3>Design summary</h3><dl class="kv"><dt>Service</dt><dd>${r.typ!=='lpr'?r.svc:`NH₃ recirculator, ${fm(S.Q)} TR at ${fm(S.Te)} °F, ${S.n}:1`}</dd><dt>Vessel</dt><dd>${r.D}" ID × ${r.TT}" T/T, ${r.ori==='h'?'horizontal on saddles':'vertical'}, 2:1 SE heads</dd><dt>Material</dt><dd>SA-516-70 · ${frac(r.tSn)} shell · ${frac(r.tHn)} heads</dd><dt>Design</dt><dd>${S.P} psig @ ${S.Tmax} °F · MDMT ${S.mdmt} °F · CA ${S.CA}"</dd><dt>MAWP</dt><dd>${fm(r.mawp)} psig (${r.gov})</dd><dt>Supports</dt><dd>${esc(r.sup.desc)}</dd><dt>Relief</dt><dd>${r.rv.dual?'2 × ':''}API ${r.rv.orf[0]} · ${fm(r.rv.C,1)} lb/min air</dd><dt>${r.flowLab||'Pumped liquid'}</dt><dd>${fm(r.gpm,1)} ${r.flowUnit||'gpm'}</dd><dt>NH₃ charge (NLL)</dt><dd>${fm(r.charge)} lb</dd><dt>Dry / operating weight</dt><dd>${fm(r.dry)} / ${fm(r.op)} lb</dd><dt>Budget price</dt><dd>${usd(r.q.total)}</dd></dl></div>
 <div class="card"><h3>Open checks</h3>${chkList(r.W)}</div>
 <div class="card"><h3>Method</h3><p class="lede" style="margin:0">Saturated NH₃ properties from CoolProp (5 °F table, linear interpolation). Mass balance: vapor out = load ÷ (h<sub>g</sub> at suction − h<sub>f</sub> of make-up liquid). Vertical: diameter by Souders-Brown allowable velocity on all vapor leaving. Horizontal: K × 1.25 on the vapor area above LAHH, plus droplet settling time ≤ vapor residence time over the length less 24". Levels from pump holdup and evaporator surge, 6" alarm spacing, 18" to the inlet, disengagement ≥ max(36", ID). Thickness by ASME VIII-1 UG-27(c)(1) and UG-32(d), 10 % forming allowance on heads. External pressure by UG-28 (shell) and UG-33 (2:1 heads as spheres, Ro = 0.9 Do) with an approximation of Fig. CS-2. Relief capacity C = 0.5·D·L lb/min air (ASHRAE 15 / IIAR 2, R-717), area by UG-131 for air at 110 % of set pressure with K = 0.975, orifice letters per API 526. Piping and flanges to ASME B31.5; system design to IIAR 2. HP receiver: volume = charge ÷ (liquid density at condensing temperature × fill limit); levels at 10 %, operating, fill-limit and fill + 5 % of volume; drain nozzle at about 100 fpm. Intercooler: open-flash or coil heat balance with superheated discharge-gas enthalpy and density from a CoolProp table (intermediate −30 to 60 °F, up to 400 °F); diameter by Souders-Brown on the high-stage suction vapor; coil area from U × LMTD. Oil pot: volume for one drain interval of oil plus carried-in ammonia at the fill limit; boil-off heat = ammonia mass × latent heat ÷ boil-off time. Transfer vessel: usable volume = average liquid flow ÷ cycles per hour; hot gas per cycle ≈ 1.5 × vessel volume × vapor density at condensing pressure. Controlled-pressure receiver: flash fraction from an enthalpy balance between condensing and controlled pressure; volume for the pump-down charge at the controlled temperature. Thermosiphon receiver: reserve volume = thermosiphon liquid flow × reserve time between LALL (10 % volume) and the overflow weir, limited to 55 % of the vessel. Preliminary sizing only; not for fabrication without review by a qualified engineer.</p></div>
 <div class="nav2" style="flex-wrap:wrap;justify-content:flex-start"><button class="btn pri" id="pdf">Download PDF datasheet</button><button class="btn" id="copy">Copy as Markdown</button><span class="note" id="copied"></span></div>`}

function mdq(){const q=R.q;return `# Budget quote · ${name}\n${R.D}" ID x ${R.TT}" T/T ${R.ori==='h'?'horizontal':'vertical'} NH3 ${TYPES[R.typ].short.toLowerCase()}, SA-516-70, ${S.P} psig\n\n| Item | Basis | USD |\n|---|---|---:|\n${q.lines.filter(l=>l[1]>0).map(l=>`| ${l[0]} | ${l[2]} | ${usd(l[1])} |`).join('\n')}\n| Subtotal | | ${usd(q.sub)} |\n| Contingency | ${S.pCont} % | ${usd(q.cont)} |\n| Overhead & margin | ${S.pMar} % | ${usd(q.mar)} |\n| **Total** | | **${usd(q.total)}** |\n\nBudgetary, about -25 % / +35 %. Excludes relief valves, level instruments, isolation valves, field installation and the ammonia charge.\n`}
function md(){const r=R;return `# ${name}\n${R.typ!=='lpr'?R.mdLine:`NH3 recirculator · ${S.Q} TR at ${S.Te} °F · ${S.n}:1 recirculation`}\n\n| Item | Value |\n|---|---|\n| Vessel | ${r.D}" ID x ${r.TT}" T/T, ${r.ori==='h'?'horizontal':'vertical'}, 2:1 SE heads |\n| Shell / heads | SA-516-70 ${frac(r.tSn)} / ${frac(r.tHn)} |\n| Design | ${S.P} psig @ ${S.Tmax} °F, MDMT ${S.mdmt} °F, CA ${S.CA} in |\n| MAWP | ${fm(r.mawp)} psig (${r.gov}) |\n| Supports | ${r.sup.desc} |\n| External pressure | ${r.ext.rated?(r.ext.ok?(r.ext.fv?'Full vacuum':S.Pext+' psi'):'Fails'):'Not rated'} |\n| Relief (fire case) | ${r.rv.dual?'2 x ':''}API ${r.rv.orf[0]}, ${fm(r.rv.C,1)} lb/min air, required ${fm(r.rv.A,3)} in2 |\n| Vapor velocity | ${fm(r.vAct,2)} of ${fm(r.vAllow,2)} ft/s |\n| Levels (in above BTL) | LALL ${fm(r.L.LALL,1)}, NLL ${fm(r.L.NLL,1)}, LAH ${fm(r.L.LAH,1)}, LAHH ${fm(r.L.LAHH,1)} |\n| ${r.flowLab||'Pumped liquid'} | ${fm(r.gpm,1)} ${r.flowUnit||'gpm'} |\n| NH3 charge at NLL | ${fm(r.charge)} lb |\n| Weights | dry ${fm(r.dry)} lb, operating ${fm(r.op)} lb, hydrotest ${fm(r.hyd)} lb |\n| Budget price | ${usd(r.q.total)} (range ${usd(r.q.lo)} – ${usd(r.q.hi)}) |\n\n## Nozzles\n| Tag | Service | Size |\n|---|---|---|\n${r.nz.map(z=>`| ${z.t} | ${z.sv} | NPS ${nps(z.p[0])} Sch ${z.p[3]} |`).join('\n')}\n\n## Open checks\n${r.W.map(w=>'- '+w.t).join('\n')||'- None'}\n\nPreliminary sizing by Green's Lab; verify before fabrication.\n`}

function panel(){const p=$('#panel'),idx=STEPS.findIndex(x=>x[0]===step);$('#main').classList.toggle('wide',false);
 const intro=R.typ!=='lpr'?(R.intro[step]||{mech:'Pressure design of shell and heads to ASME VIII Division 1.',sup:'Legs, skirt or saddles checked for operating, hydrotest and lateral loads.',quote:'Budget price from weights, weld length and nozzles. Every rate is editable.',report:'Everything on one sheet, ready to copy.'}[step]):{process:'Load, suction temperature and how the vessel is fed.',vessel:R.ori==='h'?'Diameter and length from vapor velocity and droplet settling; levels from holdup volumes.':'Diameter from vapor velocity; height from levels and disengagement.',nozzles:'Velocity limits set each nozzle size.',mech:'Pressure design of shell and heads to ASME VIII Division 1.',sup:'Legs, skirt or saddles checked for operating, hydrotest and lateral loads.',quote:'Budget price from weights, weld length and nozzles. Every rate is editable.',report:'Everything on one sheet, ready to copy.'}[step];
 p.innerHTML=`<h2>${STEPS[idx][1]}</h2><p class="lede">${intro}</p><div id="chk">${chkCard()}</div>${FF()[step]?`<div class="card">${FF()[step].map(field).join('')}</div>`:''}<div id="res">${results()}</div><div class="nav2">${idx>0?`<button class="btn" data-s="${STEPS[idx-1][0]}">← ${STEPS[idx-1][1]}</button>`:'<span></span>'}${idx<STEPS.length-1?`<button class="btn pri" data-s="${STEPS[idx+1][0]}">Next: ${STEPS[idx+1][1]} →</button>`:''}</div>`}

function kpis(){const r=R;const k=r.kp||[['Vessel',`${r.D}" × ${r.TT}"`,'ID × T/T'],[r.ori==='h'?'Separation':'Vapor velocity',`${fm(r.ratio*100)} %`,`${fm(r.vAct,2)} / ${fm(r.vAllow,2)} ft/s`,r.ratio>1],['Pumped liquid',`${fm(r.gpm,1)}`,'gpm'],['NH₃ charge',`${fm(r.charge)}`,'lb at NLL'],['MAWP',`${fm(r.mawp)}`,`psig · ${frac(r.tSn)} shell`],['Dry weight',`${fm(r.dry)}`,'lb']];
 $('#kpis').innerHTML=k.map(([a,b,c,bad])=>`<div class="kpi ${bad?'bad':''}"><small>${a}</small><b>${b}</b> <i>${c}</i></div>`).join('')}

let svg=$('#svg');
function txt(x,y,t,o={}){return `<text x="${x}" y="${y}" font-size="${o.fs||12}" fill="${o.c||'var(--ink)'}" text-anchor="${o.a||'start'}" font-weight="${o.w||400}" ${o.r?`transform="rotate(-90 ${x} ${y})"`:''} font-family="Inter,sans-serif">${t}</text>`}
function drawEl(){const r=R,W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;const nar=W<560;
 const Lm=nar?46:180,Rm=nar?96:200,D=r.D,TT=r.TT,hd=D/4,totIn=16+hd+TT+hd+Math.max(r.pd??S.pd,S.Hleg)+26;
 const sc=Math.min((H-40)/totIn,(W-Lm-Rm)/(D+16));const cx=Lm+(W-Lm-Rm)/2,rr=D/2*sc,hh=hd*sc,yB=24+(16+hd+TT)*sc,yT=yB-TT*sc,Y=e=>yB-e*sc;
 const vp=`M${cx-rr},${yB} L${cx-rr},${yT} A${rr},${hh} 0 0 1 ${cx+rr},${yT} L${cx+rr},${yB} A${rr},${hh} 0 0 1 ${cx-rr},${yB} Z`;
 let o=`<defs><clipPath id="cp"><path d="${vp}"/></clipPath><linearGradient id="sg" x1="0" x2="1"><stop offset="0" stop-color="var(--steel)"/><stop offset=".5" stop-color="var(--panel)"/><stop offset="1" stop-color="var(--steel)"/></linearGradient></defs>`;
 o+=`<path d="${vp}" fill="url(#sg)"/><rect clip-path="url(#cp)" x="${cx-rr}" y="${Y(r.L.NLL)}" width="${2*rr}" height="${yB+hh-Y(r.L.NLL)}" fill="var(--liq)"/>`;
 o+=`<rect clip-path="url(#cp)" x="${cx-rr}" y="${Y(r.L.LAH)}" width="${2*rr}" height="${Y(r.L.NLL)-Y(r.L.LAH)}" fill="var(--acc)" opacity=".10"/>`;
 if(r.sup&&r.sup.type==='legs'){const lw=Math.max(r.sup.leg.od*sc,4),yG=Y(-S.Hleg);[-1,1].forEach(d=>{const x=cx+d*(rr+lw/2);o+=`<rect x="${x-lw/2}" y="${Y(12)}" width="${lw}" height="${yG-Y(12)}" fill="var(--steel)" stroke="var(--ink)"/><line x1="${x-lw}" y1="${yG}" x2="${x+lw}" y2="${yG}" stroke="var(--ink)" stroke-width="3"/>`})}
 if(r.sup&&r.sup.type==='skirt'){const yG=Y(-S.Hleg);o+=`<path d="M${cx-rr},${yB} L${cx-rr},${yG} M${cx+rr},${yB} L${cx+rr},${yG}" stroke="var(--ink)" stroke-width="2"/><line x1="${cx-rr-8}" y1="${yG}" x2="${cx+rr+8}" y2="${yG}" stroke="var(--ink)" stroke-width="3"/>`}
 o+=`<path d="${vp}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
 o+=`<line x1="${cx}" y1="${yT-hh-14}" x2="${cx}" y2="${yB+hh+8}" stroke="var(--mute)" stroke-dasharray="10 3 2 3" stroke-width=".8"/>`;
 [[yT,'TTL'],[yB,'BTL · EL 0']].forEach(([y,t])=>{o+=`<line x1="${cx-rr-10}" y1="${y}" x2="${cx+rr+10}" y2="${y}" stroke="var(--mute)" stroke-width=".7" stroke-dasharray="4 3"/>`;if(!nar)o+=txt(cx-rr-14,y+4,t,{a:'end',c:'var(--mute)',fs:11})});
 // levels + bridle
 const bx=cx+rr+(nar?16:26);
 const bt=Math.min(r.L.LAHH+10,TT);o+=`<line x1="${cx+rr}" y1="${Y(bt)}" x2="${bx}" y2="${Y(bt)}" stroke="var(--ink)" stroke-width="2"/><line x1="${cx+rr}" y1="${Y(6)}" x2="${bx}" y2="${Y(6)}" stroke="var(--ink)" stroke-width="2"/><rect x="${bx-3}" y="${Y(bt)}" width="6" height="${Y(6)-Y(bt)}" fill="var(--panel2)" stroke="var(--ink)"/>`;
 const lv=[['LAHH',r.L.LAHH,'var(--bad)'],['LAH',r.L.LAH,'var(--warn)'],['NLL',r.L.NLL,'var(--acc)'],['LALL',r.L.LALL,'var(--bad)']];
 let lastY=-99;lv.forEach(([t,e,c])=>{const y=Y(e);o+=`<line x1="${cx-rr}" y1="${y}" x2="${bx+8}" y2="${y}" stroke="${c}" stroke-width="1.2" stroke-dasharray="${t==='NLL'?'':'5 3'}"/>`;let ty=Math.max(y+4,lastY+14);lastY=ty;o+=txt(bx+12,ty,`${t}${nar?'':' · '+fm(e,1)+'"'}`,{c,fs:nar?10:12,w:600})});
 if(!nar){o+=txt(bx+12,Y(bt)+4,'N6',{c:'var(--mute)',fs:11});if(Math.abs(Y(6)+14-Y(r.L.LALL)-4)>14)o+=txt(bx+12,Y(6)+14,'N7',{c:'var(--mute)',fs:11})}
 // nozzles
 const nzW=z=>Math.max(z.p[1]*sc,5),nl=Math.max(8*sc,12);
 const N=t=>r.nz.find(z=>z.t===t);
 const topAt=dx=>yT-hh*Math.sqrt(Math.max(0,1-(dx/rr)**2));
 const vStub=(x,y,w,dir,t,lab)=>{const y2=y+dir*nl;return `<rect x="${x-w/2}" y="${Math.min(y,y2)}" width="${w}" height="${nl}" fill="var(--steel)" stroke="var(--ink)"/><line x1="${x-w/2-3}" y1="${y2}" x2="${x+w/2+3}" y2="${y2}" stroke="var(--ink)" stroke-width="3"/>`+txt(x,dir<0?y2-6:y2+14,t,{a:'middle',fs:11,w:600})+(lab&&!nar?txt(x,dir<0?y2-19:y2+27,lab,{a:'middle',fs:10,c:'var(--mute)'}):'')};
 if(r.typ!=='lpr'){const yBot=x=>yB+hh*Math.sqrt(Math.max(0,1-(x/rr)**2)),it=r.intern||{};
 if(it.dip){const x=cx+it.dip.x*rr;o+=`<line x1="${x}" y1="${topAt(it.dip.x*rr)}" x2="${x}" y2="${Y(it.dip.el)}" stroke="var(--mute)" stroke-width="3"/><line x1="${x-rr*.3}" y1="${Y(it.dip.el)}" x2="${x+rr*.3}" y2="${Y(it.dip.el)}" stroke="var(--mute)" stroke-width="4" stroke-dasharray="2 5"/>`}
 if(it.weir){const x=cx+it.weir.x*rr;o+=`<line x1="${x}" y1="${yBot(it.weir.x*rr)}" x2="${x}" y2="${Y(it.weir.el)}" stroke="var(--mute)" stroke-width="4"/>`+(nar?'':txt(x-6,Y(it.weir.el)-4,'overflow weir',{a:'end',fs:10,c:'var(--mute)'}))}
 if(it.coil){const k=it.coil,hw=Math.min(k.dh/2*sc,rr-4),n=Math.max(2,Math.min(16,Math.round(k.turns))),y0=Y(k.bot),y1=Y(k.top);let pts=[];for(let q=0;q<=n;q++){const y=y0+(y1-y0)*q/n;pts.push(`${q%2?cx+hw:cx-hw},${y}`)}o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="var(--warn)" stroke-width="1.6"/>`}
 r.nz.forEach(z=>{const p=z.pos&&z.pos.v;if(!p)return;const[loc,fr,lab]=p,x=cx+fr*rr,w=nzW(z);
  if(loc==='top')o+=vStub(x,topAt(fr*rr),w,-1,z.t,Math.abs(fr)<.3?lab:'');
  else if(loc==='bot'){const b=yBot(fr*rr);o+=`<line x1="${x}" y1="${b}" x2="${x}" y2="${b+12}" stroke="var(--ink)" stroke-width="3"/>`+(nar?'':txt(x+(fr<0?-6:6),b+12,`${z.t} ${lab}`,{a:fr<0?'end':'start',fs:10,c:'var(--mute)'}))}
  else if(loc==='out'){const b=yBot(fr*rr),yV=b+nl+30;o+=vStub(x,b,w,1,'',null)+`<line x1="${x}" y1="${b+nl}" x2="${x}" y2="${yV+12}" stroke="var(--ink)" stroke-width="2"/><path d="M${x-7},${yV-8} L${x+7},${yV-8} L${x-7},${yV+8} L${x+7},${yV+8}Z" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.4"/>`+txt(x+14,b+nl+12,z.t,{fs:11,w:600})+(nar?'':txt(x+14,yV+4,lab,{fs:11,c:'var(--mute)'}))}
  else if(loc==='side'){const y=Y(z.el);o+=`<rect x="${cx-rr-nl}" y="${y-w/2}" width="${nl}" height="${w}" fill="var(--steel)" stroke="var(--ink)"/><line x1="${cx-rr-nl}" y1="${y-w/2-3}" x2="${cx-rr-nl}" y2="${y+w/2+3}" stroke="var(--ink)" stroke-width="3"/>`+txt(cx-rr-nl-6,y-4,z.t,{a:'end',fs:11,w:600})+(nar?'':txt(cx-rr-nl-6,y+10,`${lab} · EL ${fm(z.el,1)}"`,{a:'end',fs:10,c:'var(--mute)'}))}})
 }else{
 o+=vStub(cx,yT-hh,nzW(N('N2')),-1,'N2',`NPS ${nps(N('N2').p[0])} to comp.`);
 o+=vStub(cx-rr*.55,topAt(rr*.55),nzW(N('N4')),-1,'N4','');
 o+=vStub(cx+rr*.55,topAt(rr*.55),nzW(N('N5')),-1,'N5','');
 const n1=N('N1'),w1=nzW(n1),y1=Y(r.zIn);o+=`<rect x="${cx-rr-nl}" y="${y1-w1/2}" width="${nl}" height="${w1}" fill="var(--steel)" stroke="var(--ink)"/><line x1="${cx-rr-nl}" y1="${y1-w1/2-3}" x2="${cx-rr-nl}" y2="${y1+w1/2+3}" stroke="var(--ink)" stroke-width="3"/>`;
 o+=txt(cx-rr-nl-6,y1-4,'N1',{a:'end',fs:11,w:600});if(!nar)o+=txt(cx-rr-nl-6,y1+10,`wet return · EL ${fm(r.zIn,1)}"`,{a:'end',fs:10,c:'var(--mute)'});
 // inlet baffle
 o+=`<path d="M${cx-rr+4},${y1-w1/2-4} q${rr*.35},0 ${rr*.35},${w1+14}" fill="none" stroke="var(--mute)" stroke-width="1.4"/>`;
 // bottom: N3 to pump, N8
 const n3=N('N3'),yP=Y(-S.pd);o+=vStub(cx,yB+hh,nzW(n3),1,'',null);o+=`<line x1="${cx}" y1="${yB+hh+nl}" x2="${cx}" y2="${yP-11}" stroke="var(--ink)" stroke-width="2"/><circle cx="${cx}" cy="${yP}" r="11" fill="var(--panel2)" stroke="var(--ink)" stroke-width="1.6"/><path d="M${cx-6},${yP+4} L${cx},${yP-7} L${cx+6},${yP+4}" fill="none" stroke="var(--ink)"/>`;
 o+=txt(cx+16,yB+hh+nl+12,'N3',{fs:11,w:600});if(!nar)o+=txt(cx+16,yP+4,`pump · NPSHa ${fm(r.npsha,1)} ft`,{fs:11,c:r.npsha<S.npshr?'var(--bad)':'var(--mute)'});
 const x8=cx-rr*.6;o+=`<line x1="${x8}" y1="${yB+hh*.8}" x2="${x8}" y2="${yB+hh*.8+12}" stroke="var(--ink)" stroke-width="3"/>`+(nar?'':txt(x8-6,yB+hh*.8+12,'N8 oil',{a:'end',fs:10,c:'var(--mute)'}));
 }
 // dimensions
 const dx=cx-rr-(nar?24:nl+132);o+=`<g stroke="var(--mute)" stroke-width=".8"><line x1="${dx}" y1="${yT}" x2="${dx}" y2="${yB}"/><line x1="${dx-4}" y1="${yT}" x2="${dx+4}" y2="${yT}"/><line x1="${dx-4}" y1="${yB}" x2="${dx+4}" y2="${yB}"/></g>`;
 o+=txt(dx-6,(yT+yB)/2,`${TT}" T/T`,{a:'middle',r:1,fs:12,w:600});
 const yd=r.typ!=='lpr'?(yT+Y(r.L.LAHH))/2:(yT+Y(r.zIn))/2;o+=`<g stroke="var(--mute)" stroke-width=".8"><line x1="${cx-rr+4}" y1="${yd}" x2="${cx+rr-4}" y2="${yd}"/></g>`+txt(cx,yd-6,`Ø ${D}" ID`,{a:'middle',fs:13,w:600});
 if(!nar&&rr>95&&isFinite(r.vAct))o+=txt(cx,yd+16,`vapor ${fm(r.vAct,2)} ft/s · allow ${fm(r.vAllow,2)}`,{a:'middle',fs:11,c:r.ratio>1?'var(--bad)':'var(--mute)'});
 if(Y(r.L.LALL)-Y(r.L.NLL)>22&&rr>50)o+=txt(cx,(Y(r.L.NLL)+Y(r.L.LALL))/2+4,`NH₃ · ${fm(r.Tliq??S.Te)} °F`,{a:'middle',fs:nar?10:12,c:'var(--ink)'});
 svg.innerHTML=o}

function drawElH(){const r=R,W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;const nar=W<560;
 const Lm=nar?34:80,Rm=nar?74:170,D=r.D,TT=r.TT,hd=D/4,sad=18,totV=16+D+Math.max(r.pd??S.pd,sad)+34;
 const sc=Math.min((W-Lm-Rm)/(TT+2*hd+8),(H-40)/totV),tw=(TT+2*hd)*sc,x0=Lm+((W-Lm-Rm)-tw)/2+hd*sc,x1=x0+TT*sc,yT=26+16*sc,yB=yT+D*sc,yc=(yT+yB)/2,ry=D/2*sc,rx=hd*sc,Y=e=>yB-e*sc,X=f=>x0+f*TT*sc;
 const vp=`M${x0},${yT} L${x1},${yT} A${rx},${ry} 0 0 1 ${x1},${yB} L${x0},${yB} A${rx},${ry} 0 0 1 ${x0},${yT} Z`;
 let o=`<defs><clipPath id="cph"><path d="${vp}"/></clipPath><linearGradient id="sgh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--steel)"/><stop offset=".45" stop-color="var(--panel)"/><stop offset="1" stop-color="var(--steel)"/></linearGradient></defs>`;
 // saddles
 [.2,.8].forEach(f=>{const x=X(f),w=.32*D*sc,ys=yB+sad*sc;o+=`<path d="M${x-w},${yB-ry*.25} L${x+w},${yB-ry*.25} L${x+w*.75},${ys} L${x-w*.75},${ys}Z" fill="var(--panel2)" stroke="var(--mute)"/><line x1="${x-w}" y1="${ys}" x2="${x+w}" y2="${ys}" stroke="var(--ink)" stroke-width="2"/>`});
 o+=`<path d="${vp}" fill="url(#sgh)"/><rect clip-path="url(#cph)" x="${x0-rx}" y="${Y(r.L.NLL)}" width="${x1-x0+2*rx}" height="${yB-Y(r.L.NLL)}" fill="var(--liq)"/><rect clip-path="url(#cph)" x="${x0-rx}" y="${Y(r.L.LAH)}" width="${x1-x0+2*rx}" height="${Y(r.L.NLL)-Y(r.L.LAH)}" fill="var(--acc)" opacity=".10"/>`;
 o+=`<line x1="${x0-rx-10}" y1="${yc}" x2="${x1+rx+10}" y2="${yc}" stroke="var(--mute)" stroke-dasharray="10 3 2 3" stroke-width=".8"/>`;
 [x0,x1].forEach(x=>{o+=`<line x1="${x}" y1="${yT-8}" x2="${x}" y2="${yB+8}" stroke="var(--mute)" stroke-width=".7" stroke-dasharray="4 3"/>`});
 // bridle on outlet head
 const hx=y=>x1+rx*Math.sqrt(Math.max(0,1-((y-yc)/ry)**2)),bx=x1+rx+(nar?14:24),n6=r.nz.find(z=>z.t==='N6').el,n7=r.nz.find(z=>z.t==='N7').el;
 [n6,n7].forEach(e=>{o+=`<line x1="${hx(Y(e))}" y1="${Y(e)}" x2="${bx}" y2="${Y(e)}" stroke="var(--ink)" stroke-width="2"/>`});
 o+=`<rect x="${bx-3}" y="${Y(n6)}" width="6" height="${Y(n7)-Y(n6)}" fill="var(--panel2)" stroke="var(--ink)"/>`;
 const lv=[['LAHH',r.L.LAHH,'var(--bad)'],['LAH',r.L.LAH,'var(--warn)'],['NLL',r.L.NLL,'var(--acc)'],['LALL',r.L.LALL,'var(--bad)']];let last=-99;
 lv.forEach(([t,e,c])=>{const y=Y(e);o+=`<line clip-path="url(#cph)" x1="${x0-rx}" y1="${y}" x2="${x1+rx}" y2="${y}" stroke="${c}" stroke-width="1.2" stroke-dasharray="${t==='NLL'?'':'5 3'}"/><line x1="${hx(y)}" y1="${y}" x2="${bx+8}" y2="${y}" stroke="${c}" stroke-width="1" stroke-dasharray="2 2"/>`;const ty=Math.max(y+4,last+14);last=ty;o+=txt(bx+12,ty,`${t}${nar?'':' · '+fm(e,1)+'"'}`,{c,fs:nar?10:12,w:600})});
 o+=`<path d="${vp}" fill="none" stroke="var(--ink)" stroke-width="1.6"/>`;
 // nozzles
 const N=t=>r.nz.find(z=>z.t===t),nzW=z=>Math.max(z.p[1]*sc,5),nl=Math.max(8*sc,12);
 const stub=(x,y,w,dir,t,lab)=>{const y2=y+dir*nl;return `<rect x="${x-w/2}" y="${Math.min(y,y2)}" width="${w}" height="${nl}" fill="var(--steel)" stroke="var(--ink)"/><line x1="${x-w/2-3}" y1="${y2}" x2="${x+w/2+3}" y2="${y2}" stroke="var(--ink)" stroke-width="3"/>`+(t?txt(x,dir<0?y2-6:y2+14,t,{a:'middle',fs:11,w:600}):'')+(lab&&!nar?txt(x,dir<0?y2-19:y2+27,lab,{a:'middle',fs:10,c:'var(--mute)'}):'')};
 if(r.typ!=='lpr'){const it=r.intern||{};
 if(it.dip){const x=X(it.dip.x);o+=`<line x1="${x}" y1="${yT}" x2="${x}" y2="${Y(it.dip.el)}" stroke="var(--mute)" stroke-width="3"/>`}
 if(it.weir){const x=X(it.weir.x);o+=`<line x1="${x}" y1="${yB}" x2="${x}" y2="${Y(it.weir.el)}" stroke="var(--mute)" stroke-width="4"/>`+(nar?'':txt(x-6,Y(it.weir.el)-4,'overflow weir',{a:'end',fs:10,c:'var(--mute)'}))}
 r.nz.forEach(z=>{const p=z.pos&&z.pos.h;if(!p)return;const[loc,fr,lab]=p,x=X(fr),w=nzW(z);
  if(loc==='top')o+=stub(x,yT,w,-1,z.t,lab);
  else if(loc==='bot')o+=`<line x1="${x}" y1="${yB}" x2="${x}" y2="${yB+12}" stroke="var(--ink)" stroke-width="3"/>`+(nar?'':txt(x,yB+24,`${z.t} ${lab}`,{a:'middle',fs:10,c:'var(--mute)'}));
  else if(loc==='out'){const yV=yB+nl+30;o+=stub(x,yB,w,1,'',null)+`<line x1="${x}" y1="${yB+nl}" x2="${x}" y2="${yV+12}" stroke="var(--ink)" stroke-width="2"/><path d="M${x-7},${yV-8} L${x+7},${yV-8} L${x-7},${yV+8} L${x+7},${yV+8}Z" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.4"/>`+txt(x-10,yB+nl+12,z.t,{a:'end',fs:11,w:600})+(nar?'':txt(x+12,yV+4,lab,{fs:11,c:'var(--mute)'}))}})
 }else{
 o+=stub(X(.1),yT,nzW(N('N1')),-1,'N1','wet return')+stub(X(.9),yT,nzW(N('N2')),-1,'N2','to comp.')+stub(X(.38),yT,nzW(N('N4')),-1,'N4','')+stub(X(.6),yT,nzW(N('N5')),-1,'N5','');
 o+=`<line x1="${X(.1)+nzW(N('N1'))}" y1="${yT+4}" x2="${X(.1)+nzW(N('N1'))}" y2="${Math.min(Y(r.L.LAHH)-4,yT+ry*.7)}" stroke="var(--mute)" stroke-width="1.6"/>`;
 const x3=X(.7),yP=Y(-S.pd);o+=stub(x3,yB,nzW(N('N3')),1,'',null)+`<line x1="${x3}" y1="${yB+nl}" x2="${x3}" y2="${yP-11}" stroke="var(--ink)" stroke-width="2"/><circle cx="${x3}" cy="${yP}" r="11" fill="var(--panel2)" stroke="var(--ink)" stroke-width="1.6"/><path d="M${x3-6},${yP+4} L${x3},${yP-7} L${x3+6},${yP+4}" fill="none" stroke="var(--ink)"/>`;
 o+=txt(x3-10,yB+nl+12,'N3',{a:'end',fs:11,w:600})+(nar?'':txt(x3+16,yP+4,`pump · NPSHa ${fm(r.npsha,1)} ft`,{fs:11,c:r.npsha<S.npshr?'var(--bad)':'var(--mute)'}));
 const x8=X(.35);o+=`<line x1="${x8}" y1="${yB}" x2="${x8}" y2="${yB+12}" stroke="var(--ink)" stroke-width="3"/>`+(nar?'':txt(x8,yB+24,'N8 oil',{a:'middle',fs:10,c:'var(--mute)'}));
 }
 // dims
 const yd=yB+sad*sc+18;o+=`<g stroke="var(--mute)" stroke-width=".8"><line x1="${x0}" y1="${yd}" x2="${x1}" y2="${yd}"/><line x1="${x0}" y1="${yd-4}" x2="${x0}" y2="${yd+4}"/><line x1="${x1}" y1="${yd-4}" x2="${x1}" y2="${yd+4}"/></g>`+txt((x0+x1)/2,yd+16,`${TT}" T/T`,{a:'middle',fs:12,w:600});
 const dxl=x0-rx-(nar?12:22);o+=`<g stroke="var(--mute)" stroke-width=".8"><line x1="${dxl}" y1="${yT}" x2="${dxl}" y2="${yB}"/><line x1="${dxl-4}" y1="${yT}" x2="${dxl+4}" y2="${yT}"/><line x1="${dxl-4}" y1="${yB}" x2="${dxl+4}" y2="${yB}"/></g>`+txt(dxl-6,yc,`Ø ${D}" ID`,{a:'middle',r:1,fs:12,w:600});
 const yv=(yT+Y(r.L.LAHH))/2;if(!nar&&isFinite(r.vAct)&&Y(r.L.LAHH)-yT>30)o+=txt((x0+x1)/2,yv+4,`vapor → ${fm(r.vAct,2)} ft/s · allow ${fm(r.vAllow,2)}`,{a:'middle',fs:11,c:r.ratio>1?'var(--bad)':'var(--mute)'});
 if(Y(r.L.LALL)-Y(r.L.NLL)>18)o+=txt((x0+x1)/2,(Y(r.L.NLL)+Y(r.L.LALL))/2+4,`NH₃ liquid · ${fm(r.Tliq??S.Te)} °F`,{a:'middle',fs:nar?10:12});
 svg.innerHTML=o}
function drawPfRec(){const r=R,W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;const nar=W<560,c='var(--ink)';
 let o=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="${c}"/></marker></defs>`;
 const ln=(pts,col=c,dash='')=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.8" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#ar)"/>`;
 const dia=(x,y,n)=>`<g><rect x="${x-9}" y="${y-9}" width="18" height="18" transform="rotate(45 ${x} ${y})" fill="var(--panel)" stroke="${c}"/>`+txt(x,y+4,n,{a:'middle',fs:11,w:600})+'</g>';
 const kx=W*.14,ky=H*.16,cx=W*.52,cy=H*.16,cw=Math.max(110,W*.24),vx=W*.34,vw=Math.max(150,W*.34),vt=H*.46,vb=H*.66,sx=W*.94,sy=H*.86;
 o+=`<path d="M${kx-26},${ky-18} L${kx+26},${ky-10} L${kx+26},${ky+10} L${kx-26},${ky+18}z" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/>`+txt(kx,ky+36,'Compressors',{a:'middle',fs:12,w:600});
 o+=`<rect x="${cx-cw/2}" y="${cy-22}" width="${cw}" height="44" rx="6" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/><path d="M${cx-cw/2+12},${cy} h${cw-24}" stroke="var(--acc)" stroke-width="1.6" stroke-dasharray="8 4"/>`+txt(cx,cy-30,'Evaporative condenser',{a:'middle',fs:12,w:600});
 const vsh=`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${(vb-vt)/4}" ry="${(vb-vt)/2}"`;
 o+=`<clipPath id="pfr">${vsh}/></clipPath>${vsh} fill="var(--steel)"/><rect clip-path="url(#pfr)" x="${vx}" y="${vt+(vb-vt)*(1-S.op/100)}" width="${vw}" height="${vb-vt}" fill="var(--liq)"/>${vsh} fill="none" stroke="${c}" stroke-width="1.6"/>`+txt(vx+vw/2,vb+20,`HP receiver · ${r.D}"×${r.TT}"`,{a:'middle',fs:12,w:600});
 o+=ln([[kx+26,ky],[cx-cw/2,cy]],'var(--warn)')+ln([[cx-cw*.2,cy+22],[cx-cw*.2,H*.32],[vx+vw*.15,H*.32],[vx+vw*.15,vt+2]])+ln([[vx+vw*.85,vt],[vx+vw*.85,H*.32],[cx+cw*.3,H*.32],[cx+cw*.3,cy+24]],'var(--mute)','5 4')+ln([[vx+vw*.85,vb],[vx+vw*.85,sy],[sx,sy]]);
 o+=txt(sx,sy-10,'To LPR / expansion',{a:'end',fs:12,w:600})+dia((kx+26+cx-cw/2)/2,ky,1)+dia(vx+vw*.15,H*.39,2)+dia((vx+vw*.85+sx)/2,sy,3)+dia(cx+cw*.3,H*.25,4);
 if(!nar)o+=txt((kx+26+cx-cw/2)/2,ky+26,`${fm(r.mTot)} lb/h hot gas`,{a:'middle',fs:11,c:'var(--mute)'})+txt((vx+vw*.85+sx)/2,sy+26,`${fm(r.gpm,1)} gpm`,{a:'middle',fs:11,c:'var(--mute)'})+txt(cx+cw*.3+14,H*.25+4,'equalizer',{fs:11,c:'var(--mute)'});
 svg.innerHTML=o}
function pfKit(){const W=svg.clientWidth,H=svg.clientHeight,c='var(--ink)';
 const head=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="${c}"/></marker></defs>`;
 const ln=(pts,col=c,dash='')=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.8" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#ar)"/>`;
 const dia=(x,y,n)=>`<g><rect x="${x-9}" y="${y-9}" width="18" height="18" transform="rotate(45 ${x} ${y})" fill="var(--panel)" stroke="${c}"/>`+txt(x,y+4,n,{a:'middle',fs:11,w:600})+'</g>';
 const comp=(x,y,lab)=>`<path d="M${x-26},${y-18} L${x+26},${y-10} L${x+26},${y+10} L${x-26},${y+18}z" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/>`+txt(x,y+36,lab,{a:'middle',fs:12,w:600});
 const box=(x,y,w,h,lab,ly)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="6" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/>`+txt(x,ly??y-h/2-8,lab,{a:'middle',fs:12,w:600});
 const valve=(x,y)=>`<path d="M${x-10},${y-8} L${x+10},${y+8} L${x+10},${y-8} L${x-10},${y+8}z" fill="var(--panel)" stroke="${c}" stroke-width="1.4"/>`;
 return{W,H,c,nar:W<560,head,ln,dia,comp,box,valve}}
function drawPfIC(){const r=R,{W,H,nar,head,ln,dia,comp,box,valve}=pfKit();if(!W||!H)return;const coil=S.icMode==='coil';
 const vw=Math.max(60,W*.12),vx=W*.42-vw/2,vt=H*.26,vb=H*.72,px=vx+vw/2,lx=W*.12,ly=H*.58,hx=W*.66,hy=H*.08,cx=W*.88,cy=H*.08,rx=W*.88,ry=H*.42;
 let o=head+`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${vw/2}" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/><rect x="${vx+2}" y="${vt+(vb-vt)*.55}" width="${vw-4}" height="${(vb-vt)*.45-2}" rx="${vw/2-2}" fill="var(--liq)"/>`+txt(vx-8,vb-10,'Intercooler',{a:'end',fs:12,w:600});
 o+=`<line x1="${vx+vw*.5}" y1="${vt}" x2="${vx+vw*.5}" y2="${vb-(vb-vt)*.12}" stroke="var(--mute)" stroke-width="2"/>`;
 if(coil){let pts=[];for(let q=0;q<=8;q++)pts.push(`${q%2?vx+vw*.85:vx+vw*.15},${vb-(vb-vt)*(.08+.3*q/8)}`);o+=`<polyline points="${pts.join(' ')}" fill="none" stroke="var(--warn)" stroke-width="1.6"/>`}
 o+=comp(lx,ly,'Low-stage comp.')+comp(hx,hy,'High-stage comp.')+box(cx,cy,Math.max(70,W*.12),36,'Condenser',cy+36)+`<rect x="${rx-40}" y="${ry-14}" width="80" height="28" rx="14" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/>`+txt(rx,ry+30,'HP receiver',{a:'middle',fs:12,w:600});
 o+=ln([[W*.01,ly],[lx-28,ly]])+txt(W*.01,ly-8,'from low stage',{fs:11,c:'var(--mute)'});
 o+=ln([[lx+26,ly],[W*.24,ly],[W*.24,H*.17],[vx+vw*.5,H*.17],[vx+vw*.5,vt+2]],'var(--warn)')+dia(W*.24,(ly+H*.17)/2,1);
 o+=ln([[vx+vw*.8,vt+6],[vx+vw*.8,hy],[hx-28,hy]],'var(--acc)')+dia(vx+vw*.8,(vt+hy)/2,2)+ln([[hx+26,hy],[cx-Math.max(70,W*.12)/2,cy]],'var(--warn)')+ln([[cx,cy+18],[cx,ry-14]]);
 o+=ln([[rx-40,ry],[vx+vw+2,ry]])+valve(W*.68,ry)+dia(W*.58,ry,3);
 if(coil){o+=ln([[rx,ry+14],[rx,H*.62],[vx+vw+2,H*.62]],'var(--ink)','5 3')}
 o+=ln([[px,vb],[px,H*.9],[W*.95,H*.9]])+txt(W*.95,H*.9-10,'To low stage (LPR)',{a:'end',fs:12,w:600})+dia(W*.7,H*.9,4);
 if(!nar){const st=r.streams;o+=txt(W*.24+14,(ly+H*.17)/2+4,`${fm(st[0][3])} lb/h · ${fm(S.Td)} °F`,{fs:11,c:'var(--mute)'})+txt(vx+vw*.8+14,(vt+hy)/2+4,`${fm(st[1][3])} lb/h`,{fs:11,c:'var(--mute)'})+txt(W*.58,ry+26,`${fm(st[2][3])} lb/h`,{a:'middle',fs:11,c:'var(--mute)'})+txt(W*.7,H*.9+26,`${fm(r.gpm,1)} gpm${coil?' · subcooled':''}`,{a:'middle',fs:11,c:'var(--mute)'})}
 svg.innerHTML=o}
function drawPfTSR(){const r=R,{W,H,nar,head,ln,dia,box}=pfKit();if(!W||!H)return;
 const cw=Math.max(120,W*.26),cx=W*.47,cy=H*.10,vw=Math.max(150,W*.32),vx=W*.47-vw/2,vt=H*.36,vb=H*.54,ox=W*.12,oy=H*.80,hx=W*.84,hy=H*.80;
 let o=head+box(cx,cy,cw,40,'Condenser')+`<path d="M${cx-cw/2+12},${cy} h${cw-24}" stroke="var(--acc)" stroke-width="1.6" stroke-dasharray="8 4"/>`;
 const vsh=`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${(vb-vt)/4}" ry="${(vb-vt)/2}"`;
 o+=`<clipPath id="pft">${vsh}/></clipPath>${vsh} fill="var(--steel)"/><rect clip-path="url(#pft)" x="${vx}" y="${vt+(vb-vt)*.5}" width="${vw}" height="${vb-vt}" fill="var(--liq)"/>${vsh} fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+txt(vx-8,vt+6,'Thermosiphon',{a:'end',fs:12,w:600})+txt(vx-8,vt+20,`receiver ${r.D}"×${r.TT}"`,{a:'end',fs:11,c:'var(--mute)'});
 o+=box(ox,oy,72,44,'Oil cooler',oy+40)+`<rect x="${hx-44}" y="${hy-14}" width="88" height="28" rx="14" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/>`+txt(hx,hy+30,'HP receiver',{a:'middle',fs:12,w:600});
 o+=ln([[W*.02,cy],[cx-cw/2,cy]],'var(--warn)')+txt(W*.02,cy-10,'hot gas',{fs:11,c:'var(--mute)'});
 o+=ln([[cx-cw*.3,cy+20],[cx-cw*.3,vt+2]])+dia(cx-cw*.3,(cy+20+vt)/2,1);
 o+=ln([[vx+vw*.3,vb],[vx+vw*.3,oy],[ox+38,oy]])+dia((vx+vw*.3+ox+38)/2,oy,2);
 o+=ln([[ox,oy-22],[ox,(vt+vb)/2],[vx-2,(vt+vb)/2]],'var(--warn)','6 3')+dia(ox,(oy-22+(vt+vb)/2)/2,3);
 o+=ln([[vx+vw*.75,vt],[vx+vw*.75,cy+22]],'var(--mute)','5 4')+dia(vx+vw*.75,(vt+cy+22)/2,4);
 o+=ln([[vx+vw*.9,vb],[vx+vw*.9,hy],[hx-46,hy]])+dia((vx+vw*.9+hx-46)/2,hy,5);
 if(!nar)o+=txt((vx+vw*.3+ox+38)/2,oy+26,`${fm(r.gpm,1)} gpm`,{a:'middle',fs:11,c:'var(--mute)'})+txt(vx+vw*.75+14,(vt+cy+22)/2+4,'vent',{fs:11,c:'var(--mute)'})+txt((vx+vw*.9+hx-46)/2,hy+26,'overflow',{a:'middle',fs:11,c:'var(--mute)'});
 svg.innerHTML=o}
function drawPfOP(){const r=R,{W,H,nar,head,ln,dia,box,valve}=pfKit();if(!W||!H)return;
 const vw=Math.max(54,W*.1),vx=W*.45-vw/2,vt=H*.42,vb=H*.74,px=vx+vw/2;
 let o=head+box(W*.2,H*.18,Math.max(120,W*.22),44,'Low-side vessels (LPR, intercooler)')+`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${vw/2}" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/><rect x="${vx+2}" y="${vt+(vb-vt)*.45}" width="${vw-4}" height="${(vb-vt)*.55-2}" rx="${vw/2-2}" fill="var(--warn)" opacity=".35"/>`+txt(vx-8,vb-6,'Oil pot',{a:'end',fs:12,w:600});
 o+=ln([[W*.2,H*.18+22],[W*.2,H*.32],[px-vw*.25,H*.32],[px-vw*.25,vt+2]])+dia(W*.2,H*.26,1);
 o+=ln([[px,vt],[px,H*.12],[W*.9,H*.12]],'var(--acc)')+txt(W*.9,H*.12-10,'To suction',{a:'end',fs:12,w:600})+dia(px,H*.24,2);
 o+=ln([[px,vb],[px,H*.9],[W*.8,H*.9]],'var(--warn)')+valve(px+(W*.8-px)*.35,H*.9)+txt(W*.8+6,H*.9+4,'Oil drum',{fs:12,w:600})+dia(px+(W*.8-px)*.65,H*.9,3);
 o+=`<path d="M${vx+vw+4},${vb-(vb-vt)*.15} h20 l6,-8 6,16 6,-16 6,16 6,-8 h12" fill="none" stroke="var(--bad)" stroke-width="1.6"/>`+txt(vx+vw+72,vb-(vb-vt)*.15+4,'heater / hot-gas coil',{fs:11,c:'var(--mute)'});
 svg.innerHTML=o}
function drawPfTV(){const r=R,{W,H,nar,head,ln,dia,box,valve}=pfKit();if(!W||!H)return;
 const vw=Math.max(60,W*.12),vx=W*.42-vw/2,vt=H*.40,vb=H*.76,px=vx+vw/2;
 let o=head+box(W*.16,H*.14,Math.max(110,W*.2),40,'Source (suction accumulator)')+box(W*.84,H*.14,Math.max(90,W*.16),40,'Hot gas header')+`<rect x="${W*.84-44}" y="${H*.58-14}" width="88" height="28" rx="14" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/>`+txt(W*.84,H*.58+30,'HP receiver',{a:'middle',fs:12,w:600});
 o+=`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${vw/2}" fill="var(--steel)" stroke="var(--ink)" stroke-width="1.6"/><rect x="${vx+2}" y="${vt+(vb-vt)*.5}" width="${vw-4}" height="${(vb-vt)*.5-2}" rx="${vw/2-2}" fill="var(--liq)"/>`+txt(vx-8,vb-6,'Transfer vessel',{a:'end',fs:12,w:600});
 o+=ln([[W*.16,H*.14+20],[W*.16,H*.3],[vx+vw*.2,H*.3],[vx+vw*.2,vt+2]])+dia(W*.16,H*.24,1)+valve(W*.27,H*.3);
 o+=ln([[W*.84,H*.14+20],[W*.84,H*.3],[vx+vw*.8,H*.3],[vx+vw*.8,vt+2]],'var(--warn)')+valve(W*.66,H*.3)+dia(W*.75,H*.3,3);
 o+=ln([[px,vt],[px,H*.22],[W*.4,H*.22],[W*.4,H*.06],[W*.24,H*.06]],'var(--mute)','5 4')+dia(W*.4,H*.14,4)+(nar?'':txt(W*.4+14,H*.14+4,'vent',{fs:11,c:'var(--mute)'}));
 o+=ln([[px,vb],[px,H*.88],[W*.7,H*.88],[W*.7,H*.58],[W*.84-46,H*.58]])+valve(W*.58,H*.88)+dia(W*.7,H*.74,2);
 if(!nar)o+=txt(W*.58,H*.88+26,'check valve',{a:'middle',fs:11,c:'var(--mute)'})+txt(W*.27,H*.3+26,'check valve',{a:'middle',fs:11,c:'var(--mute)'});
 svg.innerHTML=o}
function drawPfCPR(){const r=R,{W,H,nar,head,ln,dia,comp,box,valve}=pfKit();if(!W||!H)return;
 const cw=Math.max(110,W*.22),cx=W*.5,cy=H*.12,vx=W*.32,vw=Math.max(150,W*.36),vt=H*.46,vb=H*.66;
 let o=head+comp(W*.12,cy,'Compressors')+box(cx,cy,cw,40,'Condenser');
 const vsh=`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${(vb-vt)/4}" ry="${(vb-vt)/2}"`;
 o+=`<clipPath id="pfc2">${vsh}/></clipPath>${vsh} fill="var(--steel)"/><rect clip-path="url(#pfc2)" x="${vx}" y="${vt+(vb-vt)*(1-S.op/100)}" width="${vw}" height="${vb-vt}" fill="var(--liq)"/>${vsh} fill="none" stroke="var(--ink)" stroke-width="1.6"/>`+txt(vx+vw/2,vb+20,`CPR at ${fm(S.Tcp)} °F · ${r.D}"×${r.TT}"`,{a:'middle',fs:12,w:600});
 o+=ln([[W*.12+26,cy],[cx-cw/2,cy]],'var(--warn)')+ln([[cx-cw*.25,cy+20],[cx-cw*.25,H*.34],[vx+vw*.1,H*.34],[vx+vw*.1,vt+2]])+`<circle cx="${cx-cw*.25}" cy="${H*.27}" r="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.4"/>`+(nar?'':txt(cx-cw*.25+14,H*.27+4,'HP float',{fs:11,c:'var(--mute)'}))+dia(vx+vw*.1+40,H*.34,1);
 o+=ln([[vx+vw*.85,vt],[vx+vw*.85,H*.34],[W*.95,H*.34]],'var(--acc)')+valve(W*.84,H*.34)+txt(W*.95,H*.34-12,'To intermediate / economizer',{a:'end',fs:12,w:600})+dia(W*.9,H*.34,2);
 o+=ln([[vx+vw*.85,vb],[vx+vw*.85,H*.86],[W*.95,H*.86]])+txt(W*.95,H*.86-18,'Liquid to system',{a:'end',fs:12,w:600})+dia(W*.88,H*.86,3);
 if(!nar)o+=txt(W*.84,H*.34+26,'back-pressure reg.',{a:'middle',fs:11,c:'var(--mute)'})+txt(W*.88,H*.86+26,`${fm(r.gpm,1)} gpm`,{a:'middle',fs:11,c:'var(--mute)'});
 svg.innerHTML=o}
function drawPf(){const r=R,W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;const nar=W<560,c='var(--ink)';
 const hz=r.ori==='h',vx=hz?W*.30:W*.40,vw=hz?Math.max(120,W*.26):Math.max(56,W*.13),vt=hz?H*.36:H*.30,vb=hz?H*.62:H*.66,px=vx+vw/2,py=H*.86,ex=W*.80,ey=H*.60,cxp=W*.80,cyp=H*.14,fx=W*.03,fy=H*.30,valx=W*.22;
 let o=`<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10z" fill="${c}"/></marker></defs>`;
 const ln=(pts,col=c,dash='')=>`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="1.8" ${dash?`stroke-dasharray="${dash}"`:''} marker-end="url(#ar)"/>`;
 const dia=(x,y,n)=>`<g><rect x="${x-9}" y="${y-9}" width="18" height="18" transform="rotate(45 ${x} ${y})" fill="var(--panel)" stroke="${c}"/>`+txt(x,y+4,n,{a:'middle',fs:11,w:600})+'</g>';
 // vessel
 const vrx=hz?(vb-vt)/4:vw/2,vry=hz?(vb-vt)/2:vw/2,vsh=`<rect x="${vx}" y="${vt}" width="${vw}" height="${vb-vt}" rx="${vrx}" ry="${vry}"`;
 o+=`<clipPath id="pfc">${vsh}/></clipPath>${vsh} fill="var(--steel)"/><rect clip-path="url(#pfc)" x="${vx}" y="${vt+(vb-vt)*.58}" width="${vw}" height="${(vb-vt)*.42}" fill="var(--liq)"/>${vsh} fill="none" stroke="${c}" stroke-width="1.6"/>`+txt(vx-8,vt+(vb-vt)*.25,'Recirculator',{a:'end',fs:12,w:600})+txt(px,vt+(vb-vt)*.35,`${r.D}"×${r.TT}"`,{a:'middle',fs:11,c:'var(--mute)'});
 // compressor
 o+=`<path d="M${cxp-26},${cyp-18} L${cxp+26},${cyp-10} L${cxp+26},${cyp+10} L${cxp-26},${cyp+18}z" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/>`+txt(cxp,cyp+36,'Compressors',{a:'middle',fs:12,w:600});
 // evaporators
 o+=`<rect x="${ex-40}" y="${ey-34}" width="80" height="68" rx="6" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/><path d="M${ex-28},${ey-20} h56 v10 h-56 v10 h56 v10 h-56 v10 h56" fill="none" stroke="var(--acc)" stroke-width="1.6"/>`+txt(ex+48,ey+4,'Evaporators',{fs:12,w:600});
 // pump
 o+=`<circle cx="${px}" cy="${py}" r="14" fill="var(--panel2)" stroke="${c}" stroke-width="1.6"/><path d="M${px-8},${py+6} L${px},${py-9} L${px+8},${py+6}" fill="none" stroke="${c}"/>`+txt(px-22,py+5,'Pump',{a:'end',fs:12,w:600});
 // valve
 o+=`<path d="M${valx-10},${fy-8} L${valx+10},${fy+8} L${valx+10},${fy-8} L${valx-10},${fy+8}z" fill="var(--panel)" stroke="${c}" stroke-width="1.4"/>`+txt(valx,fy-14,'LCV',{a:'middle',fs:11,c:'var(--mute)'});
 o+=txt(fx,fy-10,'HP liquid',{fs:12,w:600});
 // lines
 o+=ln([[fx,fy],[valx-10,fy]])+ln([[valx+10,fy],[vx+vw*.3,fy],[vx+vw*.3,vt+4]]);
 o+=ln([[px,vt],[px,cyp],[cxp-28,cyp]],'var(--acc)');
 o+=ln([[px,vb],[px,py-15]])+ln([[px+14,py],[ex,py],[ex,ey+36]]);
 o+=ln([[ex,ey-34],[ex,vt+(vb-vt)*.4],[vx+vw+2,vt+(vb-vt)*.4]],'var(--warn)','6 3');
 o+=dia(fx+(valx-fx)/2,fy,1)+dia(px,(vt+cyp)/2,2)+dia((px+ex)/2,py,3)+dia(ex,(ey-34+vt+(vb-vt)*.4)/2,4);
 if(!nar){const st=r.streams;o+=txt(fx+(valx-fx)/2,fy+26,`${fm(st[0][3])} lb/h`,{a:'middle',fs:11,c:'var(--mute)'})+txt(px+16,(vt+cyp)/2+4,`${fm(st[1][3])} lb/h · ${fm(S.Te)} °F`,{fs:11,c:'var(--mute)'})+txt((px+ex)/2,py+26,`${fm(r.gpm,1)} gpm`,{a:'middle',fs:11,c:'var(--mute)'})+txt(ex+14,(ey-34+vt+(vb-vt)*.4)/2+4,`x = ${fm(r.x,2)}`,{fs:11,c:'var(--mute)'})}
 svg.innerHTML=o}
function streamsTbl(){$('#streams').innerHTML=`<div class="scroll"><table><thead><tr><th>No.</th><th>Stream</th><th>Phase</th><th class="n">lb/h</th><th class="n">°F</th><th class="n">psia</th></tr></thead><tbody>${R.streams.map(s=>`<tr><td>${s[0]}</td><td>${s[1]}</td><td>${s[2]}</td><td class="n">${fm(s[3])}</td><td class="n">${fm(s[4])}</td><td class="n">${R.typ!=='rec'&&s[0]===1?'≥ ':''}${fm(s[5],1)}</td></tr>`).join('')}</tbody></table></div>`}

let T3=null,lastR3=null,slice=false,spin=true,camSet=false;
function col(v){const e=document.createElement('i');e.style.color=`var(${v})`;document.body.appendChild(e);const c=getComputedStyle(e).color;e.remove();return new THREE.Color(c)}
async function init3(){if(T3)return;const m=$('#msg3');
 const c=$('#c3'),ren=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true});ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.localClippingEnabled=true;
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,1,0.1,800);
 sc.add(new THREE.HemisphereLight(0xffffff,0x2b3a3f,2.0));const d1=new THREE.DirectionalLight(0xffffff,2.2);d1.position.set(10,16,12);sc.add(d1);const d2=new THREE.DirectionalLight(0x9fdcff,0.9);d2.position.set(-12,5,-8);sc.add(d2);
 const ctl=new OrbitControls(cam,c);ctl.enableDamping=true;ctl.autoRotate=spin;ctl.autoRotateSpeed=0.7;
 c.addEventListener('pointerdown',()=>{if(spin){spin=false;ctl.autoRotate=false;$('#bSp').setAttribute('aria-pressed','false')}});
 T3={ren,sc,cam,ctl,plane:new THREE.Plane(new THREE.Vector3(0,0,-1),0),grp:null};m.hidden=true;
 const loop=()=>{if(view==='3d'){ctl.update();ren.render(sc,cam)}requestAnimationFrame(loop)};loop();draw()}
function build3(){const r=R,T=T3;if(T.grp){T.sc.remove(T.grp);T.grp.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()})}
 const g=new THREE.Group(),f=1/12,rad=r.D*f/2,TT=r.TT*f,clip=slice?[T.plane]:[],P=Math.PI;
 if(r.ori==='h')return build3H(g,f,rad,TT,clip,P);
 const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:o.m??.25,roughness:o.r??.42,transparent:!!o.t,opacity:o.t||1,side:THREE.DoubleSide,clippingPlanes:clip});
 const add=(geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
 const st=new THREE.Color('#d5dee1'),liq=col('--acc'),dark=new THREE.Color('#5d6a6e');
 add(new THREE.CylinderGeometry(rad,rad,TT,72,1,true),M(st),0,TT/2);
 add(new THREE.SphereGeometry(rad,72,24,0,2*P,0,P/2),M(st),0,TT).scale.y=.5;
 add(new THREE.SphereGeometry(rad,72,24,0,2*P,P/2,P/2),M(st)).scale.y=.5;
 const nl=r.L.NLL*f,lm=M(liq,{m:0,r:.15,t:.55});add(new THREE.CylinderGeometry(rad*.985,rad*.985,nl,64),lm,0,nl/2);add(new THREE.SphereGeometry(rad*.985,64,16,0,2*P,P/2,P/2),lm).scale.y=.5;
 [['LAHH','--bad'],['LAH','--warn'],['NLL','--acc'],['LALL','--bad']].forEach(([k,v])=>{const t=add(new THREE.TorusGeometry(rad*1.004,.03,8,120),M(col(v),{m:.1,r:.5}),0,r.L[k]*f);t.rotation.x=P/2});
 const pipe=(x,y,z,od,len,axis,sign)=>{const ro=od*f/2,c=add(new THREE.CylinderGeometry(ro,ro,len,28),M(st));const fl=add(new THREE.CylinderGeometry(ro*1.9,ro*1.9,.09,32),M(dark,{m:.5,r:.5}));
  const e=len/2*sign;if(axis==='y'){c.position.set(x,y+e,z);fl.position.set(x,y+2*e,z)}else{c.rotation.z=P/2;fl.rotation.z=P/2;c.position.set(x+e,y,z);fl.position.set(x+2*e,y,z)}};
 const N=t=>r.nz.find(z=>z.t===t).p[1],hy=dx=>TT+rad/2*Math.sqrt(Math.max(0,1-(dx/rad)**2));
 const REC=r.typ!=='lpr';if(REC){r.nz.forEach(z=>{const p=z.pos&&z.pos.v;if(!p||z.t==='N8')return;const fx=p[1]*rad;
  if(p[0]==='top')pipe(fx,hy(Math.abs(fx))-.05,0,z.p[1],.7,'y',1);else if(p[0]==='bot'||p[0]==='out')pipe(fx,-rad/2*Math.sqrt(Math.max(0,1-p[1]**2))+.05,0,z.p[1],p[0]==='out'?1.2:.5,'y',-1);else if(p[0]==='side')pipe(-rad+.05,z.el*f,0,z.p[1],.8,'x',-1)});
  const it=r.intern||{},ip=M(st,{m:.3,r:.5});
  if(it.dip){const x=it.dip.x*rad,y0=it.dip.el*f,y1=hy(Math.abs(x));add(new THREE.CylinderGeometry(.08,.08,y1-y0,16),ip,x,(y0+y1)/2);add(new THREE.CylinderGeometry(rad*.3,rad*.3,.05,24),ip,x,y0)}
  if(it.weir){const x=it.weir.x*rad,y0=-rad/2*Math.sqrt(Math.max(0,1-it.weir.x**2)),y1=it.weir.el*f;add(new THREE.CylinderGeometry(.09,.09,y1-y0,16),ip,x,(y0+y1)/2)}
  if(it.coil){const k=it.coil,n=Math.max(2,Math.min(14,Math.round(k.turns)));for(let q=0;q<n;q++){const t=add(new THREE.TorusGeometry(k.dh/2*f,.06,8,64),M(col('--warn'),{m:.4,r:.4}),0,(k.bot+(k.top-k.bot)*q/(n-1))*f);t.rotation.x=P/2}}
 }else{
 pipe(0,TT+rad/2-.05,0,N('N2'),.8,'y',1);pipe(-.55*rad,hy(.55*rad)-.05,0,N('N4'),.7,'y',1);pipe(.55*rad,hy(.55*rad)-.05,0,N('N5'),.7,'y',1);
 pipe(-rad+.05,r.zIn*f,0,N('N1'),.8,'x',-1)}
 const bx=rad+.55,y6=6*f,yT=Math.min(r.L.LAHH+10,r.TT)*f,br=1.2*f;add(new THREE.CylinderGeometry(br,br,yT-y6+.3,20),M(st),bx,(yT+y6)/2);
 [y6,yT].forEach(y=>{const h=add(new THREE.CylinderGeometry(br*.8,br*.8,.6,16),M(st),rad+.27,y);h.rotation.z=P/2});
 const yp=-(r.pd??S.pd)*f;if(!REC){add(new THREE.CylinderGeometry(N('N3')*f/2,N('N3')*f/2,rad/2+(-yp)-.35,24),M(st),0,(-rad/2+yp+.35)/2);
 const pc=add(new THREE.CylinderGeometry(.42,.42,.5,32),M(col('--mill'),{m:.3,r:.5}),0,yp);pc.rotation.x=P/2;
 const mo=add(new THREE.CylinderGeometry(.3,.3,.9,32),M(dark,{m:.4,r:.45}),.75,yp);mo.rotation.z=P/2}
 pipe(-.6*rad,-rad/2*Math.sqrt(1-.36)+.05,0,N('N8'),.5,'y',-1);
 const yg=-S.Hleg*f;if(r.sup&&r.sup.type==='legs'){const lr=r.sup.leg.od*f/2,rr0=rad+lr;[1,3,5,7].forEach(k=>{const a=k*P/4;add(new THREE.CylinderGeometry(lr,lr,1+(-yg),20),M(col('--mill'),{m:.3,r:.5}),Math.cos(a)*rr0,(1+yg)/2,Math.sin(a)*rr0)})}
 if(r.sup&&r.sup.type==='skirt')add(new THREE.CylinderGeometry(rad,rad,-yg,64,1,true),M(col('--mill'),{m:.3,r:.5}),0,yg/2);
 const grid=new THREE.GridHelper(Math.max(10,r.D*f*4),20,0x5b6b69,0x5b6b69);grid.position.y=Math.min(yp-.45,yg);grid.material.transparent=true;grid.material.opacity=.25;g.add(grid);
 T.sc.add(g);T.grp=g;
 if(camSet!==r.ori+r.typ+r.TT+r.D){resetCam();camSet=r.ori+r.typ+r.TT+r.D}}
function build3H(g,f,rad,TT,clip,P){const r=R,T=T3;
 const M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,metalness:o.m??.25,roughness:o.r??.42,transparent:!!o.t,opacity:o.t||1,side:THREE.DoubleSide,clippingPlanes:o.cp||clip});
 const add=(geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);g.add(m);return m};
 const st=new THREE.Color('#d5dee1'),dark=new THREE.Color('#5d6a6e'),yc=1.5+rad,yb=yc-rad;
 add(new THREE.CylinderGeometry(rad,rad,TT,72,1,true),M(st),0,yc).rotation.z=P/2;
 add(new THREE.SphereGeometry(rad,64,32,P/2,P,0,P),M(st),TT/2,yc).scale.x=.5;
 add(new THREE.SphereGeometry(rad,64,32,-P/2,P,0,P),M(st),-TT/2,yc).scale.x=.5;
 const lp=new THREE.Plane(new THREE.Vector3(0,-1,0),yb+r.L.NLL*f),lm=M(col('--acc'),{m:0,r:.15,t:.55,cp:[lp,...clip]}),rl=rad*.985;
 add(new THREE.CylinderGeometry(rl,rl,TT,64),lm,0,yc).rotation.z=P/2;
 add(new THREE.SphereGeometry(rl,48,24,P/2,P,0,P),lm,TT/2,yc).scale.x=.5;add(new THREE.SphereGeometry(rl,48,24,-P/2,P,0,P),lm,-TT/2,yc).scale.x=.5;
 [['LAHH','--bad'],['LAH','--warn'],['NLL','--acc'],['LALL','--bad']].forEach(([k,v])=>{const h=r.L[k]*f,zc=Math.sqrt(Math.max(0,rad*rad-(rad-h)**2))*1.004;[zc,-zc].forEach(z=>add(new THREE.BoxGeometry(TT,.04,.04),M(col(v),{m:.1,r:.5}),0,yb+h,z))});
 const pipe=(x,y,z,od,len,sign)=>{const ro=od*f/2;add(new THREE.CylinderGeometry(ro,ro,len,28),M(st),x,y+len/2*sign,z);add(new THREE.CylinderGeometry(ro*1.9,ro*1.9,.09,32),M(dark,{m:.5,r:.5}),x,y+len*sign,z)};
 const N=t=>r.nz.find(z=>z.t===t).p[1],top=yc+rad-.05;
 const REC=r.typ!=='lpr';if(REC){r.nz.forEach(z=>{const p=z.pos&&z.pos.h;if(!p||z.t==='N8')return;const x=(p[1]-.5)*TT;if(p[0]==='top')pipe(x,top,0,z.p[1],.7,1);else pipe(x,yb+.05,0,z.p[1],p[0]==='out'?1.2:.5,-1)});
  const it=r.intern||{},ip=M(st,{m:.3,r:.5});if(it.weir){const x=(it.weir.x-.5)*TT,h=it.weir.el*f;add(new THREE.CylinderGeometry(.09,.09,h,16),ip,x,yb+h/2)}
 }else{
 pipe(-.4*TT,top,0,N('N1'),.8,1);pipe(.4*TT,top,0,N('N2'),.8,1);pipe(-.12*TT,top,0,N('N4'),.7,1);pipe(.1*TT,top,0,N('N5'),.7,1)}
 const x3=.2*TT,yp=yb-S.pd*f;if(!REC){add(new THREE.CylinderGeometry(N('N3')*f/2,N('N3')*f/2,yb-yp-.35,24),M(st),x3,(yb+yp+.35)/2);
 const pc=add(new THREE.CylinderGeometry(.42,.42,.5,32),M(col('--mill'),{m:.3,r:.5}),x3,yp);pc.rotation.x=P/2;const mo=add(new THREE.CylinderGeometry(.3,.3,.9,32),M(dark,{m:.4,r:.45}),x3+.75,yp);mo.rotation.z=P/2}
 pipe(-.15*TT,yb+.05,0,N('N8'),.5,-1);
 const bx=TT/2+rad/2+.55,e6=r.nz.find(z=>z.t==='N6').el*f,e7=r.nz.find(z=>z.t==='N7').el*f,br=1.2*f;add(new THREE.CylinderGeometry(br,br,e6-e7+.3,20),M(st),bx,yb+(e6+e7)/2);
 [e6,e7].forEach(e=>{const hx=TT/2+rad/2*Math.sqrt(Math.max(0,1-((e-rad)/rad)**2));const l=bx-hx+.05;add(new THREE.CylinderGeometry(br*.8,br*.8,l,16),M(st),hx+l/2,yb+e).rotation.z=P/2});
 [-.3*TT,.3*TT].forEach(x=>add(new THREE.BoxGeometry(.35,yb+rad*.3,rad*1.6),M(col('--mill'),{m:.2,r:.6}),x,(yb+rad*.3)/2));
 const grid=new THREE.GridHelper(Math.max(12,TT*1.6),24,0x5b6b69,0x5b6b69);grid.material.transparent=true;grid.material.opacity=.25;g.add(grid);
 T.sc.add(g);T.grp=g;if(camSet!==r.ori+r.typ+r.TT+r.D){resetCam();camSet=r.ori+r.typ+r.TT+r.D}}
function resetCam(){if(R.ori==='h'){const f=1/12,rad=R.D*f/2,yc=1.5+rad,span=R.TT*f+rad*2,d=span*1.25+R.D*f;T3.cam.position.set(d*.45,yc+d*.32,d);T3.ctl.target.set(0,yc-.3,0);T3.ctl.update();return}const r=R,f=1/12,lo=-Math.max(r.pd??S.pd,S.Hleg)*f-.5,hi=r.TT*f+r.D*f/4+.8,cy=(lo+hi)/2,h=hi-lo,d=h*1.4+r.D*f;T3.cam.position.set(d*.55,cy+h*.18,d);T3.ctl.target.set(0,cy,0);T3.ctl.update()}
function draw3(){const c=$('#c3'),w=c.parentElement.clientWidth,h=c.parentElement.clientHeight;if(!T3||!w)return;T3.ren.setSize(w,h,false);T3.cam.aspect=w/h;T3.cam.updateProjectionMatrix();if(lastR3!==R){build3();lastR3=R}}
function toast(t){const e=$('#toast');e.textContent=t;e.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>e.hidden=true,2200)}
function calcFor(ds){const keep=S;S={...DEF,...ds};let r;try{r=calc()}finally{S=keep}return r}
function libBtn(){$('#bLib').textContent=`Designs${LIB.length?' ('+LIB.length+')':''}`}
let sel=new Set(),delArm=null;
function libList(){$('#dlist').innerHTML=LIB.length?LIB.map(d=>{const r=calcFor(d.S);return `<div class="drow"><input type="checkbox" data-c="${d.id}" ${sel.has(d.id)?'checked':''} aria-label="Select ${esc(d.name)}"><div><b>${esc(d.name)}</b><small>${r.D}" × ${r.TT}" ${r.ori==='h'?'horizontal':'vertical'} ${TYPES[r.typ].short.toLowerCase()} · ${r.duty||fm(d.S.Q)+' TR'} · ${usd(r.q.total)} · saved ${esc(new Date(d.ts).toLocaleString())}</small></div><div class="acts"><button class="btn" data-ld="${d.id}">Load</button><button class="btn danger" data-dl="${d.id}">${delArm===d.id?'Confirm delete':'Delete'}</button></div></div>`}).join(''):'<p class="lede">No saved designs yet. Use Save in the top bar.</p>';
 $('#bCmp').disabled=sel.size<2||sel.size>4}
function compare(){const ds=LIB.filter(d=>sel.has(d.id)),rs=ds.map(d=>calcFor(d.S));
 const rows=[['Type',r=>TYPES[r.typ].short],['Orientation',r=>r.ori==='h'?'Horizontal':'Vertical'],['Duty',(r,d)=>r.typ!=='lpr'?r.duty:`${fm(d.S.Q)} TR at ${fm(d.S.Te)} °F`],['Size (ID × T/T)',r=>`${r.D}" × ${r.TT}"`],['Separation / fill',r=>(r.ratioLab||'')+fm(r.ratio*100)+' %',r=>r.ratio,0],['Liquid flow',r=>fm(r.gpm,1)+' gpm'],['NH₃ charge at NLL',r=>fm(r.charge)+' lb',r=>r.charge,1],['Shell / heads',r=>`${frac(r.tSn)} / ${frac(r.tHn)}`],['MAWP',r=>fm(r.mawp)+' psig'],['Dry weight',r=>fm(r.dry)+' lb',r=>r.dry,1],['Operating weight',r=>fm(r.op)+' lb',r=>r.op,1],['Budget price',r=>usd(r.q.total),r=>r.q.total,1],['Open checks',r=>String(r.W.filter(w=>w.sev!=='i').length),r=>r.W.filter(w=>w.sev!=='i').length,1]];
 $('#cmp').innerHTML=`<h3 style="margin:16px 0 6px;font-size:20px">Comparison</h3><table class="cmp"><thead><tr><th></th>${ds.map(d=>`<th class="n">${esc(d.name)}</th>`).join('')}</tr></thead><tbody>${rows.map(([lab,fn,key,lowBest])=>{let best=-1;if(key&&lowBest){const v=rs.map(key);best=v.indexOf(Math.min(...v))}return `<tr><td>${lab}</td>${rs.map((r,i)=>`<td class="n ${i===best?'best':''}">${esc(fn(r,ds[i]))}</td>`).join('')}</tr>`}).join('')}</tbody></table><p class="note">Green marks the lowest charge, weight, price and open checks.</p>`}
const PAL={'--ink':'#13201f','--mute':'#566866','--line':'#d3dddb','--acc':'#0b7480','--mill':'#1f5f4a','--warn':'#a35f00','--bad':'#c2381f','--liq':'#c6e8ee','--steel':'#e6ecec','--panel':'#ffffff','--panel2':'#eaf0ef','--bg':'#ffffff'};
async function renderImg(fn,w,h){const tmp=document.createElementNS('http://www.w3.org/2000/svg','svg');tmp.setAttribute('xmlns','http://www.w3.org/2000/svg');tmp.setAttribute('width',w);tmp.setAttribute('height',h);tmp.style.cssText=`position:fixed;left:-20000px;top:0;width:${w}px;height:${h}px`;document.body.appendChild(tmp);
 const keep=svg;svg=tmp;try{fn()}finally{svg=keep}
 tmp.removeAttribute('style');let str=new XMLSerializer().serializeToString(tmp).replace(/var\((--[a-z0-9]+)\)/g,(m,k)=>PAL[k]||'#13201f').replace(/Inter,sans-serif/g,'Helvetica,Arial,sans-serif');tmp.remove();
 const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=no;img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(str)});
 const cv=document.createElement('canvas'),k=2;cv.width=w*k;cv.height=h*k;const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.scale(k,k);cx.drawImage(img,0,0,w,h);return{data:cv.toDataURL('image/png'),w,h}}
const san=t=>String(t??'').replace(/NH₃/g,'NH3').replace(/[−–]/g,'-').replace(/→/g,'->').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/≈/g,'~').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/²/g,'2').replace(/³/g,'3').replace(/[^\x00-\xFF]/g,'');
async function exportPDF(){const b=$('#pdf');if(b){b.disabled=true;b.textContent='Building PDF…'}
 try{const[{jsPDF},{default:autoTable}]=await Promise.all([import('jspdf'),import('jspdf-autotable')]);const r=R,hz=r.ori==='h';
 const el=await renderImg(hz?drawElH:drawEl,hz?1000:640,hz?560:960),pf=await renderImg(({rec:drawPfRec,ic:drawPfIC,tsr:drawPfTSR,op:drawPfOP,tv:drawPfTV,cpr:drawPfCPR}[r.typ])||drawPf,1000,600);
 const doc=new jsPDF({unit:'pt',format:'letter'}),PW=612,PH=792,M=36,teal=[11,116,128],ink=[19,32,31],mute=[86,104,102];
 const today=new Date(),ds=`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
 const header=(sub)=>{doc.setFillColor(13,19,21);doc.rect(0,0,PW,50,'F');doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text("Green's Lab",M,31);doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text(san(sub),PW-M,31,{align:'right'});doc.setTextColor(...ink)};
 const tbl=(o)=>autoTable(doc,{theme:'grid',styles:{fontSize:7.5,cellPadding:3,textColor:ink,lineColor:[211,221,219]},headStyles:{fillColor:teal,textColor:255,fontStyle:'bold'},margin:{left:M,right:M,bottom:40},...o});
 header(`Vessel datasheet · ${TYPES[r.typ].short}`);
 doc.setFont('helvetica','bold');doc.setFontSize(14);doc.text(san(name),M,74);doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(...mute);
 doc.text(san(r.typ==='lpr'?`NH3 recirculator, ${fm(S.Q)} TR at ${fm(S.Te)} °F, ${S.n}:1`:r.svc),M,88);doc.text(`Rev 0 · ${ds}`,PW-M,74,{align:'right'});doc.setTextColor(...ink);
 const iw=hz?PW-2*M:228,ih=Math.min(hz?250:420,iw*el.h/el.w),iw2=ih*el.w/el.h;doc.addImage(el.data,'PNG',M,100,iw2,ih);
 const half=(PW-2*M-12)/2,rx=hz?M:M+240,rw=hz?half:PW-M-rx,y0=hz?100+ih+10:100,cw0=hz?120:110;
 const design=[['Service',r.typ==='lpr'?`Recirculator ${fm(S.Q)} TR at ${fm(S.Te)} °F`:r.svc],['Vessel',`${r.D}" ID x ${r.TT}" T/T, ${hz?'horizontal':'vertical'}, 2:1 SE heads`],['Material','SA-516-70 plate'],['Shell / heads (nominal)',`${frac(r.tSn)} / ${frac(r.tHn)}`],['Design pressure / temperature',`${S.P} psig @ ${S.Tmax} °F`],['MDMT',`${S.mdmt} °F`],['Corrosion allowance · E',`${S.CA} in · ${S.E}`],['MAWP',`${fm(r.mawp)} psig (${r.gov})`],['Hydrotest (UG-99)',`${fm(r.mawp*1.3)} psig`],['Supports',r.sup.desc],['External pressure',r.ext.rated?(r.ext.ok?(r.ext.fv?'Full vacuum':`${S.Pext} psi`)+(r.ext.rings?`, ${r.ext.rings} stiffening rings`:''):'Fails'):'Not rated'],['Relief (fire case)',`${r.rv.dual?'2 x ':''}API ${r.rv.orf[0]}, ${fm(r.rv.C,1)} lb/min air, set ${S.P} psig`],['Codes','ASME VIII-1 · ASME B31.5 · IIAR 2']];
 tbl({startY:y0,margin:{left:rx,right:M,bottom:40},tableWidth:rw,head:[['Design data','']],body:design.map(x=>x.map(san)),columnStyles:{0:{cellWidth:cw0,fontStyle:'bold'}}});const dEnd=doc.lastAutoTable.finalY,rx2=hz?M+half+12:rx;
 const kp=(r.kp||[['Vessel',`${r.D}" × ${r.TT}"`,''],['Vapor velocity',`${fm(r.ratio*100)} %`,`${fm(r.vAct,2)} / ${fm(r.vAllow,2)} ft/s`],['Pumped liquid',`${fm(r.gpm,1)}`,'gpm'],['NH₃ charge',`${fm(r.charge)}`,'lb at NLL']]).map(k=>[k[0],`${k[1]} ${k[2]||''}`]);
 tbl({startY:hz?y0:dEnd+8,margin:{left:rx2,right:M,bottom:40},tableWidth:rw,head:[['Performance','']],body:kp.map(x=>x.map(san)),columnStyles:{0:{cellWidth:cw0,fontStyle:'bold'}}});
 tbl({startY:doc.lastAutoTable.finalY+8,margin:{left:rx2,right:M,bottom:40},tableWidth:rw,head:[['Levels and weights','']],body:[['LAHH / LAH',`${fm(r.L.LAHH,1)} / ${fm(r.L.LAH,1)} in`],['NLL / LALL',`${fm(r.L.NLL,1)} / ${fm(r.L.LALL,1)} in`],['Volume',`${fm(r.vol,1)} ft³ · ${fm(r.vol*7.4805)} gal`],['NH₃ at NLL',`${fm(r.charge)} lb`],['Dry / operating / hydrotest',`${fm(r.dry)} / ${fm(r.op)} / ${fm(r.hyd)} lb`]].map(x=>x.map(san)),columnStyles:{0:{cellWidth:cw0,fontStyle:'bold'}}});
 const ny=Math.max(doc.lastAutoTable.finalY,dEnd,hz?0:100+ih)+14;
 tbl({startY:ny,head:[['Tag','Service','Size','Rating','Location','UG-37']],body:r.nz.map((z,k)=>[z.t,z.sv,`NPS ${nps(z.p[0])} Sch ${z.p[3]}`,'CL300 RFWN',`${z.on}${z.el!=null?' · EL '+fm(z.el,1)+'"':''}`,r.rf?r.rf[k].txt:''].map(san))});
 doc.addPage();header(`${san(name)} · process`);
 const pw=PW-2*M,ph=pw*pf.h/pf.w;doc.addImage(pf.data,'PNG',M,62,pw,ph);
 tbl({startY:62+ph+10,head:[['No.','Stream','Phase','lb/h','°F','psia']],body:r.streams.map(x=>[x[0],x[1],x[2],fm(x[3]),fm(x[4]),fm(x[5],1)].map(san)),columnStyles:{3:{halign:'right'},4:{halign:'right'},5:{halign:'right'}}});
 const chk=r.W.filter(w=>w.sev!=='i');tbl({startY:doc.lastAutoTable.finalY+10,head:[['Open checks and notes']],body:(r.W.length?r.W:[{t:'None'}]).map(w=>[san((w.sev==='r'?'[!] ':w.sev==='a'?'[check] ':'[note] ')+w.t)])});
 {const pdt=plateData(r);tbl({startY:doc.lastAutoTable.finalY+10,head:[['Nameplate data (UG-116)','']],body:[...pdt.main,...pdt.extra.slice(4)].map(x=>x.map(san)),columnStyles:{0:{cellWidth:150,fontStyle:'bold'}}})}
 let y=doc.lastAutoTable.finalY+16;if(y>PH-120){doc.addPage();header(san(name));y=70}
 doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text(san(`Budget price: ${usd(r.q.total)} (range ${usd(r.q.lo)} - ${usd(r.q.hi)}), ${fm(r.q.hrs)} shop hours`),M,y);
 doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(...mute);
 const note='Preliminary sizing by Green\'s Lab. Saturated and superheated ammonia properties from CoolProp tables. Thickness by ASME VIII-1 UG-27 and UG-32 with 10 % forming allowance on heads. Relief capacity is the ASHRAE 15 / IIAR 2 fire case only; supports and nozzle reinforcement are simplified checks; local attachment stresses (WRC 107) are not checked. Not for fabrication without review and stamp by a qualified engineer.';
 doc.text(doc.splitTextToSize(note,PW-2*M),M,y+16);
 const n=doc.getNumberOfPages();for(let i=1;i<=n;i++){doc.setPage(i);doc.setFontSize(7);doc.setTextColor(...mute);doc.text(san(`${name} · ${TYPES[r.typ].short} · ${ds}`),M,PH-22);doc.text(`Page ${i} of ${n}`,PW-M,PH-22,{align:'right'})}
 const fname=(name.replace(/[^A-Za-z0-9 _.-]/g,'').trim()||'vessel')+' datasheet.pdf',buf=doc.output('arraybuffer');
 await savePDF(fname,buf)}catch(e){console.error(e);toast('PDF failed: '+(e&&e.message?e.message:e))}finally{const b2=$('#pdf');if(b2){b2.disabled=false;b2.textContent='Download PDF datasheet'}}}
async function savePDF(fname,buf){const bytes=new Uint8Array(buf);
 if(window.__TAURI_INTERNALS__){const{invoke}=await import('@tauri-apps/api/core');const p=await invoke('save_pdf',{name:fname,data:Array.from(bytes)});toast(p?`Saved ${p}`:'Save cancelled.');return}
 if(Capacitor.isNativePlatform()){const[{Filesystem,Directory},{Share}]=await Promise.all([import('@capacitor/filesystem'),import('@capacitor/share')]);let bin='';for(let i=0;i<bytes.length;i+=0x8000)bin+=String.fromCharCode.apply(null,bytes.subarray(i,i+0x8000));
  const w=await Filesystem.writeFile({path:fname,data:btoa(bin),directory:Directory.Cache});await Share.share({title:fname,url:w.uri,dialogTitle:'Save or send the datasheet'});return}
 const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'})),a=document.createElement('a');a.href=url;a.download=fname;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('PDF downloaded.')}
function draw(){view==='el'?(R.ori==='h'?drawElH():drawEl()):view==='pf'?(({rec:drawPfRec,ic:drawPfIC,tsr:drawPfTSR,op:drawPfOP,tv:drawPfTV,cpr:drawPfCPR}[R.typ])||drawPf)():draw3()}
function chkCard(){const own=R.W.filter(w=>w.st===step);return step!=='report'&&own.length?`<div class="card"><h3>Check ${own.length} item${own.length>1?'s':''}</h3>${chkList(own)}</div>`:''}
function all(full){R=calc();$('#vtype').value=S.typ;$('#sub').textContent='NH₃ Vessel Lab · '+TYPES[S.typ].short;document.querySelector('.draw').classList.toggle('hz',R.ori==='h');rail();if(full)panel();else{const res=$('#res');if(res)res.innerHTML=results();const c=$('#chk');if(c)c.innerHTML=chkCard()}kpis();streamsTbl();draw()}

$('#dname').value=name;libBtn();
$('#vtype').addEventListener('change',e=>{const v=e.target.value;if(v===S.typ)return;const keepQ={};['cPl','cHd','cNz','cSup','rate','hEng','cEng','cStamp','cPaint','ins','cIns','cFr','pCont','pMar'].forEach(k=>keepQ[k]=S[k]);S={...DEF,...TYPES[v].def,...keepQ};name=`${TYPES[v].short} ${TYPES[v].tag}-101`;$('#dname').value=name;step='process';save();lastR3=null;all(true);toast(`Switched to ${TYPES[v].short.toLowerCase()}.`)});
let COL=null;
const syncNote=()=>{$('#libnote').textContent='Designs are kept on this device.'};
const push=d=>{if(COL)COL.doc(d.id).set({id:d.id,name:d.name,S:d.S,ts:d.ts}).catch(()=>toast('Cloud sync failed; kept in this browser.'))};

$('#bSave').addEventListener('click',()=>{const ex=LIB.find(d=>d.name===name);let d=ex;if(ex){ex.S={...S};ex.ts=Date.now()}else{d={id:'d'+Date.now(),name,S:{...S},ts:Date.now()};LIB.unshift(d)}saveLib();push(d);libBtn();toast(ex?`Updated “${name}”.`:`Saved “${name}”.`)});
$('#bLib').addEventListener('click',()=>{delArm=null;syncNote();$('#cmp').innerHTML='';libList();$('#lib').hidden=false;$('#bClose').focus()});
$('#bClose').addEventListener('click',()=>{$('#lib').hidden=true});
$('#lib').addEventListener('click',e=>{if(e.target.id==='lib'){$('#lib').hidden=true;return}
 const c=e.target.dataset.c;if(c){e.target.checked?sel.add(c):sel.delete(c);$('#bCmp').disabled=sel.size<2||sel.size>4;return}
 const ld=e.target.dataset.ld;if(ld){const d=LIB.find(x=>x.id===ld);S={...DEF,...d.S};name=d.name;$('#dname').value=name;save();$('#lib').hidden=true;lastR3=null;all(true);toast(`Loaded “${name}”.`);return}
 const dl=e.target.dataset.dl;if(dl){if(delArm===dl){LIB=LIB.filter(x=>x.id!==dl);if(COL)COL.doc(dl).delete().catch(()=>{});sel.delete(dl);delArm=null;saveLib();libBtn();$('#cmp').innerHTML=''}else delArm=dl;libList();return}
 if(e.target.id==='bCmp')compare()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#lib').hidden)$('#lib').hidden=true});
$('#dname').addEventListener('input',e=>{name=e.target.value||'Untitled';save()});
$('#preset').addEventListener('change',e=>{if(e.target.value==='')return;S={...DEF,...PRESETS[+e.target.value]};if(/-101$/.test(name)){name=`${TYPES[S.typ].short} ${TYPES[S.typ].tag}-101`;$('#dname').value=name}lastR3=null;e.target.value='';save();all(true)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b){step=b.dataset.s;save();all(true);if(innerWidth<1000)$('#panel').scrollIntoView({behavior:'smooth',block:'start'});return}
 if(e.target.id==='pdf'){exportPDF();return}
 if(e.target.id==='plate'){exportPlate();return}
 if(e.target.id==='copyq'){navigator.clipboard.writeText(mdq()).then(()=>$('#copiedq').textContent='Copied.',()=>$('#copiedq').textContent='Copy was blocked.')}
 if(e.target.id==='copy'){navigator.clipboard.writeText(md()).then(()=>$('#copied').textContent='Copied.',()=>$('#copied').textContent='Copy was blocked; select the report text instead.')}});
$('#panel').addEventListener('input',e=>{const id=e.target.id;if(!id.startsWith('i_'))return;const k=id.slice(2);const v=e.target.value;if(['Dsel','ori','ins','icMode','supType','npMfr','npSerial','npNB'].includes(k))S[k]=v;else{const n=parseFloat(v);if(!isFinite(n))return;S[k]=n}save();all(false)});
const setView=v=>{view=v;$('#vEl').setAttribute('aria-pressed',v==='el');$('#vPf').setAttribute('aria-pressed',v==='pf');$('#v3d').setAttribute('aria-pressed',v==='3d');$('#streams').hidden=v!=='pf';$('#svg').style.display=v==='3d'?'none':'';$('#c3').hidden=v!=='3d';$('#ov').hidden=v!=='3d'||!T3;if(v==='3d'&&!T3)init3().then(()=>{$('#ov').hidden=view!=='3d'||!T3});draw()};
$('#vEl').addEventListener('click',()=>setView('el'));$('#v3d').addEventListener('click',()=>setView('3d'));
$('#bSl').addEventListener('click',e=>{slice=!slice;e.target.setAttribute('aria-pressed',slice);lastR3=null;draw()});
$('#bSp').addEventListener('click',e=>{spin=!spin;e.target.setAttribute('aria-pressed',spin);if(T3)T3.ctl.autoRotate=spin});
$('#bRs').addEventListener('click',()=>{if(T3)resetCam()});$('#vPf').addEventListener('click',()=>setView('pf'));
const ro=new ResizeObserver(draw);ro.observe(svg);
all(true);
}
