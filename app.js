(function(){"use strict";
var BUILD="270102093835";
var $=function(i){return document.getElementById(i)}, app=$("app"), nav=$("nav"), DAY=864e5, KEEP=60, SITE=/^https?:/.test(location.protocol)?location.href.split("#")[0].split("?")[0]:"https://mhaak1987.github.io/ra-consultants/";
function has(o,k){return Object.prototype.hasOwnProperty.call(o,k)}

/* ---------- lists ---------- */
var BANKS=["Al Baraka Bank","Allied Bank","Askari Bank","Bank AL Habib","Bank Alfalah","Bank Makramah","Bank of Khyber","Bank of Punjab","BankIslami","Dubai Islamic Bank","Faysal Bank","First Women Bank","HBL","HabibMetro Bank","JS Bank","MCB Bank","MCB Islamic Bank","Meezan Bank","National Bank of Pakistan","Sindh Bank","Soneri Bank","Standard Chartered","UBL","Zarai Taraqiati Bank"];
var CITIES=["Karachi","Lahore","Islamabad","Rawalpindi","Faisalabad","Multan","Peshawar","Quetta","Hyderabad","Sialkot","Gujranwala","Gujrat","Bahawalpur","Sargodha","Sukkur","Larkana","Nawabshah","Mirpurkhas","Rahim Yar Khan","Sahiwal","Okara","Kasur","Sheikhupura","Jhelum","Jhang","Dera Ghazi Khan","Abbottabad","Mardan","Swat","Mirpur (AJK)","Muzaffarabad","Gilgit","Gwadar"];
var SECTORS=["Agriculture and livestock","Auto parts and vehicles","Chemicals and plastics","Construction and real estate","Education","Engineering and metals","Food and beverages","Fuel and CNG stations","Healthcare and pharmaceuticals","Import and export","IT and software","Packaging and printing","Professional services","Restaurants and hotels","Retail","Rice, flour and grain mills","Textile and garments","Transport and logistics","Wholesale and distribution","Other"];
var SECURITY=["Residential property","Commercial property","Industrial property","Agricultural land","Stock and receivables","Machinery or equipment","Vehicles","Cash or deposits","Personal guarantee","Not decided","Other"];
var FT=["Running finance","Running Musharakah","Cash finance","Term loan","Murabaha","Musawamah","Salam","Istisna","Tijarah","Diminishing Musharakah","Ijarah or lease","Vehicle finance","House finance","Import or export finance","Bill discounting","LC or guarantee","SBP refinance scheme","Not sure","Other"];
/* Business forms: [name, registration paper asked for, Urdu, papers that together prove it, other papers the client may hold] */
var INC="Incorporation certificate", COMP=["Memorandum and Articles","Latest SECP filing"];
var FORMS=[
 ["Owner or partners",[
  ["Sole proprietorship","Proprietorship declaration","ملکیت کا اقرارنامہ (Proprietorship declaration)",["Proprietorship declaration"],[]],
  ["Partnership (registered)","Partnership deed and registration certificate","پارٹنرشپ ڈیڈ اور رجسٹریشن سرٹیفکیٹ",["Partnership deed","Firm registration certificate"],[]],
  ["Partnership (not registered)","Partnership deed","پارٹنرشپ ڈیڈ",["Partnership deed"],[]],
  ["AOP or joint venture","AOP or joint venture agreement","AOP یا جوائنٹ وینچر کا معاہدہ",["AOP or joint venture agreement"],[]],
  ["Limited liability partnership (LLP)","Incorporation certificate and LLP agreement","انکارپوریشن سرٹیفکیٹ اور LLP معاہدہ",[INC,"LLP agreement"],[]]]],
 ["Companies",[
  ["Single member company (SMC)",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Private limited company",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Public limited company (unlisted)",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Public limited company (listed)",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Company limited by guarantee",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Unlimited company",INC,"انکارپوریشن سرٹیفکیٹ",[INC],COMP],
  ["Branch of a foreign company","SECP registration and Board of Investment permission","SECP رجسٹریشن اور بورڈ آف انویسٹمنٹ کا اجازت نامہ",["SECP registration","Board of Investment permission"],[]]]],
 ["Not-for-profit and others",[
  ["Section 42 company (not-for-profit)","Incorporation certificate and Section 42 licence","انکارپوریشن سرٹیفکیٹ اور سیکشن 42 لائسنس",[INC,"Section 42 licence"],["Memorandum and Articles"]],
  ["Trust","Trust deed","ٹرسٹ ڈیڈ",["Trust deed"],["Trust registration"]],
  ["Society or NGO","Society registration certificate","سوسائٹی رجسٹریشن سرٹیفکیٹ",["Registration certificate"],["Constitution or rules"]],
  ["Cooperative society","Cooperative society registration certificate","کوآپریٹو سوسائٹی رجسٹریشن سرٹیفکیٹ",["Registration certificate"],["By-laws"]],
  ["Other","Business registration proof","کاروبار کی رجسٹریشن کا ثبوت",["Registration document"],[]]]]];
var FORM={};FORMS.forEach(function(g){g[1].forEach(function(f){FORM[f[0]]=f})});
FORM["Partnership"]=FORM["Partnership (not registered)"];FORM["LLP"]=FORM["Limited liability partnership (LLP)"];FORM["Single member company"]=FORM["Single member company (SMC)"]; // names used by the first version
var Y=new Date().getFullYear(),FY=new Date().getMonth()>5?Y:Y-1; // FY: the latest June year-end that has passed

/* ---------- questions ---------- */
var BANKER=[
  {k:"bankerName",l:"Your name",t:"text",ac:"name",e:"Enter your name"},
  {k:"bank",l:"Bank",t:"combo",o:BANKS,half:1,e:"Choose or type your bank"},
  {k:"branch",l:"Branch",t:"text",half:1,e:"Enter your branch"},
  {k:"city",l:"City",t:"combo",o:CITIES,half:1,e:"Choose or type your city"},
  {k:"bankerPhone",l:"Your contact number",t:"tel",ac:"tel",half:1,e:"Enter your contact number"}];
var STEPS=[
 {name:"The client",f:[
  {k:"business",l:"Business name",t:"text",e:"Enter the business name"},
  {k:"contact",l:"Client\u2019s name",t:"text",half:1,opt:1},
  {k:"clientPhone",l:"Client\u2019s WhatsApp number",t:"tel",half:1,e:"Enter the client\u2019s mobile number"},
  {k:"_note",t:"note",l:"Used only to send the document list and prepare the financial statements."},
  {k:"form",l:"Business form",t:"select",g:FORMS,half:1,e:"Choose the business form"},
  {k:"years",l:"Years in business",t:"select",o:["Less than 1 year","1 to 2 years","3 to 5 years","6 to 10 years","More than 10 years"],half:1,e:"Choose the years in business"},
  {k:"formOther",r:"Business form, detail",l:"What is the other business form?",t:"text",oth:1,e:"Enter the business form",show:function(){return v("form")==="Other"}},
  {k:"sector",l:"Sector",t:"combo",o:SECTORS,last:"Other",e:"Choose the sector"},
  {k:"sectorOther",r:"Sector, detail",l:"What is the other sector?",t:"text",oth:1,e:"Enter the sector",show:function(){return v("sector")==="Other"}}]},
 {name:"Sales and tax",f:[
  {k:"turnover",l:"Annual turnover",t:"money",e:"Enter the annual turnover"},
  {k:"gp",l:"Gross profit margin",t:"pct",half:1,ns:1,e:"Enter the margin, or tick Not sure"},
  {k:"np",l:"Net profit margin",t:"pct",half:1,ns:1,e:"Enter the margin, or tick Not sure"},
  {k:"ntnStatus",l:"NTN",t:"select",o:["Available","Same as owner's CNIC","Applied for","Not yet"],half:1,e:"Choose the NTN status"},
  {k:"ntn",l:"NTN number",t:"text",half:1,e:"Enter the NTN",show:function(){return v("ntnStatus")==="Available"}},
  {k:"salesTax",l:"Registered for sales tax?",t:"yn",e:"Choose Yes or No"},
  {k:"taxAuth",l:"Registered with",t:"checks",o:function(){return["FBR","SRB","PRA","KPRA","BRA"]},e:"Tick at least one",show:function(){return v("salesTax")==="Yes"}},
  {k:"held",l:"Registration papers the client already has",t:"checks",opt:1,o:function(){var f=FORM[v("form")];return f?f[3].concat(f[4],["NTN certificate"]):[]},show:function(){return!!FORM[v("form")]}}]},
 {name:"The financing",f:[
  {k:"purpose",r:"Purpose",l:"What is the financing for?",t:"select",o:["Working capital","Stock or raw materials","Machinery or equipment","Vehicles","Property or premises","Business expansion","Import or export","Moving existing financing","Other"],half:1,e:"Choose the purpose"},
  {k:"purposeOther",r:"Purpose, detail",l:"What is the other purpose?",t:"text",oth:1,e:"Enter the purpose",show:function(){return v("purpose")==="Other"}},
  {k:"tenor",l:"Tenor",t:"select",o:["Up to 6 months","1 year","2 years","3 years","4 years","5 years","6 to 7 years","8 to 10 years","More than 10 years","Not decided"],half:1,e:"Choose the tenor"},
  {k:"amount",l:"Financing required",t:"money",e:"Enter the amount required"},
  {k:"security",l:"Security",h:"Choose all that apply",t:"checks",boxed:1,solo:"Not decided",o:function(){return SECURITY},e:"Choose at least one"},
  {k:"securityOther",r:"Security, detail",l:"What is the other security?",t:"text",oth:1,e:"Enter the security",show:function(){return(v("security")||[]).indexOf("Other")>-1}},
  {k:"fs",l:"Financial statements available",t:"select",o:["None yet","Management accounts","Audited accounts"],half:1,e:"Choose what is available"},
  {k:"fsYear",l:"Latest year available",t:"select",o:[String(FY),String(FY-1),String(FY-2),"Older"],half:1,e:"Choose the year",show:function(){return v("fs")&&v("fs")!=="None yet"}},
  {k:"fsPrev",r:"Previous years available",l:"Previous years’ statements available",t:"select",o:["None","1 previous year","2 previous years","3 or more"],half:1,e:"Choose what is available",show:function(){return v("fs")&&v("fs")!=="None yet"}},
  {k:"existing",r:"Existing financing",l:"Does the business have existing financing?",t:"yn",e:"Choose Yes or No"}]},
 {name:"Finish",f:[]}];
function facFields(i){var p="x"+i+"_";return[
  {k:p+"bank",l:"Bank",t:"combo",o:BANKS,half:1,e:"Choose or type the bank"},
  {k:p+"type",l:"Type",t:"select",o:FT,half:1,e:"Choose the type"},
  {k:p+"typeOther",l:"What is the other type?",t:"text",oth:1,e:"Enter the type",show:function(){return v(p+"type")==="Other"}},
  {k:p+"out",l:"Outstanding amount",t:"money",half:1,ns:1,e:"Enter the amount, or tick Not sure"},
  {k:p+"pay",l:"Monthly payment",t:"money",half:1,ns:1,e:"Enter the payment, or tick Not sure"},
  {k:p+"ends",l:"Remaining tenor",t:"select",o:["Less than 1 year","1 to 3 years","3 to 5 years","More than 5 years","Renewed every year","Not sure"],half:1,e:"Choose the remaining tenor"}]}

/* ---------- small helpers ---------- */
function el(t,a){var n=document.createElement(t),i;for(i in a||{}){if(i==="text")n.textContent=a[i];else if(i.slice(0,2)==="on")n[i]=a[i];else if(a[i]===true)n.setAttribute(i,"");else if(a[i]!==false&&a[i]!=null)n.setAttribute(i,a[i])}
 for(i=2;i<arguments.length;i++){var c=arguments[i];if(c==null||c===false)continue;(Array.isArray(c)?c:[c]).forEach(function(x){if(x!=null&&x!==false)n.appendChild(typeof x==="string"?document.createTextNode(x):x)})}return n}
var P={doc:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M8 13h8M8 17h5",chat:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",down:"M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5",plus:"M5 12h14M12 5v14",back:"m15 18-6-6 6-6",home:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z",help:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4.1M12 17.3v.1",ok:"m5 12.5 4.5 4.5L19 7.5",me:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0",share:"M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7",eye:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",fold:"m6 9 6 6 6-6",x:"M18 6 6 18M6 6l12 12",clip:"m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9",phone:"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18.5h2"};
function icon(n){var N="http://www.w3.org/2000/svg",s=document.createElementNS(N,"svg"),p=document.createElementNS(N,"path");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("class","i");s.setAttribute("aria-hidden","true");p.setAttribute("d",P[n]);s.appendChild(p);return s}
function trim(n){return String(Math.round(n*100)/100)}
function commas(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,",")}
function words(n){var a=Math.abs(n),s=n<0?"-":"";if(a>=1e7)return s+trim(a/1e7)+" crore";if(a>=1e5)return s+trim(a/1e5)+" lakh";return s+commas(a)}
function pkr(n){return"PKR "+commas(n)}
function digits(s){return String(s||"").replace(/\D/g,"")}
function intl(s){var d=digits(s);if(d.slice(0,4)==="0092")d=d.slice(2);if(d[0]==="0")d="92"+d.slice(1);return d}
function mobile(s){return/^923\d{9}$/.test(intl(s))?intl(s):""}
function rid(n){var A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",r=new Uint8Array(n);crypto.getRandomValues(r);return Array.prototype.map.call(r,function(x){return A[x%32]}).join("")}
function p2(n){return("0"+n).slice(-2)}
function iso(d){return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())}
function when(s){var a=s.split("-");return new Date(+a[0],a[1]-1,+a[2])}
var DN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
 UD=["اتوار","پیر","منگل","بدھ","جمعرات","جمعہ","ہفتہ"],UM=["جنوری","فروری","مارچ","اپریل","مئی","جون","جولائی","اگست","ستمبر","اکتوبر","نومبر","دسمبر"];
function nice(s){var d=when(s);return DN[d.getDay()]+" "+d.getDate()+" "+MN[d.getMonth()]}
function short(s){var d=when(s);return d.getDate()+" "+MN[d.getMonth()]}
function days(s){return Math.round((when(s)-when(iso(new Date())))/DAY)}
function week(){var d=new Date();d.setDate(d.getDate()+7);if(!d.getDay())d.setDate(d.getDate()+1);return iso(d)}
function count(n,w){return n+" "+w+(n===1?"":"s")}
function toast(t){var o=$("toast");if(o)o.remove();o=el("div",{id:"toast",role:"status"},icon("ok"),el("span",{text:t}));document.body.appendChild(o);setTimeout(function(){o.remove()},3200)}
function go(h){if(location.hash===h)route();else location.hash=h}

/* ---------- what is kept on this device ---------- */
var A;
var note=null;
function store(k,x){try{x===null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(x))}catch(e){}}
function read(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function blank(u){return{uid:u?u.uid:"",email:u?u.email:"",google:!!(u&&u.google),verified:!!(u&&u.verified),me:{},meAt:0,meC:1,list:{},gone:[],draft:null,ed:null}}
function slot(uid){return"ra2_"+(uid||"guest")}
function keep(){store(slot(A.uid),A)}
// Another tab saved something: take its newer clients so that neither tab overwrites the other.
window.addEventListener("storage",function(e){
 if(e.key===null||e.key==="ra2_last"){location.reload();return}if(e.key!==slot(A.uid))return;if(!e.newValue){if(A.uid||Object.keys(A.list).length)location.reload();return}
 var x;try{x=JSON.parse(e.newValue)}catch(q){return}var hit=0;
 Object.keys(x.list).forEach(function(i){var c=A.list[i],n=x.list[i];if(!c){A.list[i]=n;hit=1}else if(n.at>c.at||n.at===c.at&&(n.s>c.s||n.c>c.c)){Object.keys(c).forEach(function(k){delete c[k]});Object.assign(c,n);hit=1}});
 Object.keys(A.list).forEach(function(i){if(!x.list[i]&&x.gone.indexOf(i)>-1){delete A.list[i];hit=1}});if(!S||A.draft!==S)A.draft=x.draft;
 if(hit&&!/^#\/(add|edit|account)/.test(location.hash))route()});
function load(uid){var x=read(slot(uid));return x&&x.list?x:null}
function newId(){var d=new Date();return"RA-"+String(d.getFullYear()).slice(2)+p2(d.getMonth()+1)+p2(d.getDate())+"-"+rid(7)}
A=load(read("ra2_last")||"")||load("")||blank();
(function(){ // bring over a client entered in the first version of this page
 var b=read("ra_banker_v1"),o=read("ra_case_v1");if(!b&&!o)return;
 if(b&&!A.me.bankerName){A.me={bankerName:b.bankerName,bank:b.bank,branch:b.branch,city:b.city,bankerPhone:b.bankerPhone};A.meAt=Date.now();A.meC=0}
 if(o&&o.v){var x=o.v;x.security=x.security?[x.security]:[];if(x.sector==="Others")x.sector="Other";if(x.form==="LLP"||x.form==="Single member company")x.form=FORM[x.form][0];
  if(o.done&&o.id&&!A.list[o.id]){var t={},on=iso(new Date(o.at||Date.now()));for(var i in o.tick||{})if(o.tick[i])t[i]=on;
   A.list[o.id]={id:o.id,key:rid(20),v:x,ns:o.ns||{},fac:o.fac||[],n:o.n||0,tick:t,due:week(),lang:o.lang||"en",sent:"",remind:"",ref:o.referred==="ok"?"yes":"",status:"New",at:Date.now(),s:0,c:0};
   if(!A.me.bankerName){A.me=meOf(x);A.meAt=Date.now();A.meC=0}}
  else if(!o.done&&x.business&&!A.draft)A.draft={v:x,ns:o.ns||{},fac:o.fac||[],n:o.n||0,due:week(),consent:false,edit:""}}
 store("ra_banker_v1",null);store("ra_case_v1",null);keep()})();
function meOf(x){var m={};BANKER.forEach(function(f){m[f.k]=x[f.k]||""});return m}
Object.keys(A.list).forEach(function(i){var c=A.list[i];if(!c.ct){c.ct=rid(16);c.s=0;c.c=0}});
function sweep(){var n=Date.now(),hit=0;Object.keys(A.list).forEach(function(i){if(n-A.list[i].at>KEEP*DAY){drop(i);hit=1}});if(hit)keep()}
function drop(i){delete A.list[i];A.gone.push(i);if(!A.uid)A.gone=A.gone.slice(-50)}

/* ---------- document list ---------- */
var FSP={"":["Latest year, and previous years if available","تازہ ترین سال، اور پچھلے سال اگر موجود ہوں"],"None":["Latest year","تازہ ترین سال"],"1 previous year":["Latest year and 1 previous year","تازہ ترین سال اور اس سے پچھلا 1 سال"],"2 previous years":["Latest year and 2 previous years","تازہ ترین سال اور اس سے پچھلے 2 سال"],"3 or more":["Latest year and 3 previous years","تازہ ترین سال اور اس سے پچھلے 3 سال"]};
function docs(c){
 var x=c.v,L=[{id:"bank",en:"Bank statements",enh:"All business accounts, last 2 years, or since opening",ur:"بینک اسٹیٹمنٹس",urh:"تمام کاروباری اکاؤنٹس، پچھلے 2 سال، یا اکاؤنٹ کھلنے سے اب تک"},
 {id:"tax",en:"Income tax returns",enh:"Last 3 years, or the years available",ur:"انکم ٹیکس ریٹرنز",urh:"پچھلے 3 سال، یا جتنے سال کے موجود ہوں"}];
 if(x.fs&&x.fs!=="None yet"){var pr=FSP[x.fsPrev]||FSP[""];L.push({id:"fs",en:"Financial statements",enh:pr[0]+", audited or not audited",ur:"فنانشل اسٹیٹمنٹس",urh:pr[1]+"، آڈٹ شدہ یا بغیر آڈٹ"})}
 L.push({id:"fig",en:"One-page business figures",enh:"Sales, purchases, main expenses, stock, receivables and payables",ur:"ایک صفحے پر کاروباری اعداد",urh:"فروخت، خریداری، بڑے اخراجات، اسٹاک، وصولیاں اور واجبات"});
 var f=FORM[x.form],known=f&&x.form!=="Other";
 L.push({id:"reg",en:f?f[1]:"Business registration proof",enh:known?"Proof of business registration":"Any document that shows the business is registered",ur:f?f[2]:"کاروبار کی رجسٹریشن کا ثبوت",urh:known?"کاروبار کی رجسٹریشن کا ثبوت":"کوئی بھی دستاویز جس سے رجسٹریشن ظاہر ہو",need:f?f[3]:[]});
 if(x.existing==="Yes")L.push({id:"fac",en:"Facility letter with repayment schedule",enh:"For each existing financing",ur:"فیسیلٹی لیٹر اور ادائیگی کا شیڈول",urh:"ہر موجودہ فنانسنگ کے لیے"});
 return L}
function pending(c){return docs(c).filter(function(d){return!c.tick[d.id]})}

/* ---------- saving: the Google Sheet, and the banker's account ---------- */
var busy=false,again=0,timer,tries=0,trap="";
function touch(c){c.at=Date.now();c.s=0;c.c=0;keep();later(900)}
function later(ms){clearTimeout(timer);timer=setTimeout(flush,ms)}
function payload(c){
 var x=c.v,L=docs(c),o={action:"save",id:c.id,key:c.key,ct:c.ct,consent:true,website:trap},w=pending(c);
 o.progress=L.length-w.length+" of "+L.length+" received";o.due=c.due;
 ["bankerName","bank","branch","city","bankerPhone","business","years","turnover","gp","np","ntnStatus","ntn","salesTax","contact","clientPhone","purpose","tenor","amount","fs","fsYear","fsPrev","existing"].forEach(function(k){o[k]=c.ns[k]?"Not sure":x[k]==null?"":x[k]});
 o.form=x.form==="Other"&&x.formOther?"Other: "+x.formOther:x.form;function oth(k){return x[k]==="Other"&&x[k+"Other"]?"Other: "+x[k+"Other"]:x[k]}
 o.sector=oth("sector");o.purpose=oth("purpose");o.security=(x.security||[]).map(function(q){return q==="Other"&&x.securityOther?"Other: "+x.securityOther:q}).join(", ");
 if(o.ntnStatus!=="Available")o.ntn="";if(o.fs==="None yet")o.fsYear=o.fsPrev="";
 o.taxAuth=o.salesTax==="Yes"?(x.taxAuth||[]).join(", "):"";o.held=(x.held||[]).join(", ");
 o.facilities=o.existing==="Yes"?c.fac.map(function(i){var p="x"+i+"_";return{bank:x[p+"bank"],type:oth(p+"type"),outstanding:c.ns[p+"out"]?"Not sure":x[p+"out"],monthly:c.ns[p+"pay"]?"Not sure":x[p+"pay"],ends:x[p+"ends"]}}):[];
 o.pending=w.map(function(d){return d.en}).join(", ");
 o.received=L.filter(function(d){return c.tick[d.id]}).map(function(d){return d.en+" ("+short(c.tick[d.id])+")"}).join(", ");
 o.reminded=c.remind||c.sent||"";return o}
/* ---------- faults: told to R&A Consultants, with no client details ---------- */
var told=0;
function plain(x){return String(x==null?"":x).replace(/(["'`\u201c\u2018]).*?["'`\u201d\u2019]/g,"\u2026").replace(/\S+@\S+/g,"@").replace(/\d{5,}/g,"#").replace(/\s+/g," ").slice(0,160)}
function phone(){var u=navigator.userAgent;return[(u.match(/iPhone|iPad|Android|Windows|Macintosh|Linux/)||["other"])[0],(u.match(/(?:Chrome|Firefox|Version)\/\d+/)||[""])[0]].join(" ").trim()}
function fault(e,at){
 var m=(String(e&&e.stack||"").match(/(app|auth|config)\.js[^:\s]*:(\d+:\d+)/)||[]);at=m[2]?m[1]+".js:"+m[2]:at;if(!at||told>2||!CONFIG.SCRIPT_URL)return;told++;
 try{fetch(CONFIG.SCRIPT_URL,{method:"POST",keepalive:true,headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"oops",what:plain((e&&e.name?e.name+": ":"")+(e&&e.message||e)),at:at,screen:/^#(c|figures)=/.test(location.hash)?"clientlink":(location.hash.match(/^#\/([a-z]+)/)||[])[1]||"home",phone:phone(),build:BUILD})}).catch(function(){})}catch(x){}}
window.addEventListener("error",function(e){var f=(e.filename||"").match(/\/(app|auth|config)\.js/);fault(e.error||{message:e.message},f&&f[1]+".js:"+e.lineno+":"+e.colno)});
window.addEventListener("unhandledrejection",function(e){fault(e.reason)});
async function post(o,ms){
 if(!CONFIG.SCRIPT_URL)throw"off";
 if(A.uid&&auth&&o.action==="save")try{o.token=await auth.token()}catch(e){}
 var ab=new AbortController(),t=setTimeout(function(){ab.abort()},ms||25000);
 return fetch(CONFIG.SCRIPT_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(o),signal:ab.signal,redirect:"follow"})
 .then(function(r){return r.json()}).then(function(j){clearTimeout(t);if(!j||j.ok!==true)throw j&&j.error||"no";return j},function(e){clearTimeout(t);throw e})}
function saved(c){var x=JSON.parse(JSON.stringify(c));delete x.c;delete x.s;delete x.told;x.s=c.s;return x}
async function flush(){
 if(busy){again=1;return}busy=true;again=0;clearTimeout(timer);var me=A,bad=0,down=0;paint();
 for(var i of Object.keys(me.list)){var c=me.list[i],at;if(!c)continue;
  if(!c.s&&down){bad=1;c.fail=1}
  if(!c.s&&!down){at=c.at;try{await post(payload(c));if(c.at===at){c.s=1;c.fail=0}}catch(e){bad=1;c.fail=1;if(typeof e!=="string")down=1;else if(!/^(busy|server|off|no)$/.test(e)&&c.told!==e){c.told=e;fault("Not saved: "+e,"app.js:0:0")}}
   if(c.s&&c.c&&me.uid){c.c=0}if(A===me)keep();paint()}
  if(me.uid&&!c.c&&auth&&A===me){at=c.at;try{await auth.putClient(c.id,saved(c),c.at);if(c.at===at)c.c=1}catch(e){bad=1}if(A===me)keep()}}
 if(me.uid&&auth&&A===me){
  while(me.gone.length&&A===me){try{await auth.dropClient(me.gone[0]);me.gone.shift();keep()}catch(e){bad=1;break}}
  if(!me.meC&&me.me.bankerName)try{var m=me.meAt;await auth.putProfile(me.me,m);if(me.meAt===m)me.meC=1;if(A===me)keep()}catch(e){bad=1}}
 busy=false;paint();
 if(again)later(300);else if(bad&&tries<8)later(Math.min(3e5,5000*Math.pow(2,tries++)));else if(!bad)tries=0}
window.addEventListener("online",function(){tries=0;later(500)});
document.addEventListener("visibilitychange",function(){if(!document.hidden){later(500);poll()}});
/* The status set in the R&A Consultants Sheet comes back to the banker's list. */
var polled=0;
function poll(){
 if(Date.now()-polled<2e4||!CONFIG.SCRIPT_URL)return;var L=Object.keys(A.list).filter(function(i){return A.list[i].s}),me=A;if(!L.length)return;polled=Date.now();
 post({action:"status",cases:L.slice(0,200).map(function(i){return[i,me.list[i].key]})}).then(function(j){var hit=0;
  for(var i in j.status||{}){var c=me.list[i];if(c&&j.status[i]&&c.status!==j.status[i]){c.status=j.status[i];c.at=Date.now();c.c=0;hit=1}}
  for(i in j.files||{})hit=gotFiles(me.list[i],j.files[i])||hit;
  for(i in j.figures||{}){c=me.list[i];if(c&&!c.tick.fig){c.tick.fig=iso(new Date());c.at=Date.now();c.s=0;c.c=0;hit=1}}
  if(hit&&A===me){keep();later(500);paint("status")}},function(){polled=0})}
var hooks=[];
/* Files that have reached R&A Consultants: count them and tick the document. */
function gotFiles(c,f){if(!c)return 0;c.files=c.files||{};var hit=0;for(var k in f){if(c.files[k]!==f[k]){c.files[k]=f[k];hit=1}if(k!=="other"&&!c.tick[k]){c.tick[k]=iso(new Date());c.s=0;hit=1}}if(hit){c.at=Date.now();c.c=0}return hit}
var MAXF=10*1048576;
function b64(b){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(",")[1]||"")};r.onerror=no;r.readAsDataURL(b)})}
async function ready(f){ // photos are made smaller, other files go as they are
 if(/^image\//.test(f.type)||/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)){var m;try{m=await createImageBitmap(f,{imageOrientation:"from-image"})}catch(e){throw"photo"}
  var k=Math.min(1,2200/Math.max(m.width,m.height)),v=document.createElement("canvas");v.width=Math.round(m.width*k);v.height=Math.round(m.height*k);var x=v.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,v.width,v.height);x.drawImage(m,0,0,v.width,v.height);
  return b64(await new Promise(function(o){v.toBlob(o,"image/jpeg",.85)}))}
 if(!/\.(pdf|xlsx?|docx)$/i.test(f.name))throw"type";if(f.size>MAXF)throw"big";if(!f.size)throw"type";return b64(f)}
var FERR={photo:"This photo could not be read. Take a screenshot of it, or send a PDF.",type:"Send a PDF, photo, Excel or Word file.",macro:"This Excel file has macros in it. Save it as a normal Excel file or a PDF, then send that.",locked:"This Excel file has a password. Save it without the password, or send a PDF.",big:"This file is over 10 MB. Send a smaller one.",many:"This client already has 40 files. Send the rest on WhatsApp.",closed:"This request is finished, so nothing more can be sent here. Please message your banker.",busy:"Too many files right now. Try again in a few minutes."};
async function sendFiles(auth,doc,files,tell){
 var L=[].slice.call(files),last=null;for(var i=0;i<L.length;i++){tell("Sending "+(L.length>1?i+1+" of "+L.length:"")+"\u2026");
  try{last=(await post(Object.assign({action:"file"},auth,{doc:doc,name:L[i].name,data:await ready(L[i])}),18e4)).files}catch(e){tell(L[i].name+": "+(FERR[e]||"Not sent. Check your internet and try again."),true);return last}}
 tell("");return last}
function paint(w){hooks.forEach(function(h){h(w)})}

/* ---------- messages ---------- */
function figLink(c){return c.ct?SITE+"#c="+c.id+"."+c.ct+"&b="+encodeURIComponent(c.v.business.trim().slice(0,60)):SITE+"#figures="+c.id+"&b="+encodeURIComponent(c.v.business.trim().slice(0,60))}
function wa(num,t){return"https://wa.me/"+(num||"")+"?text="+encodeURIComponent(t)}
function message(c){
 var L=pending(c),x=c.v,b=x.business.trim(),n=(x.contact||"").trim(),first=!c.sent,late=days(c.due)<0,fig=L.length?figLink(c):"",sig=x.bankerName.trim()+"\n"+x.bank.trim()+", "+x.branch.trim(),d=when(c.due);
 if(c.lang==="ur")return"السلام علیکم"+(n?" "+n:"")+"،\n\n"+(first?"*"+b+"* کے فنانشل اسٹیٹمنٹس کی تیاری کے لیے یہ دستاویزات درکار ہیں:":"یاد دہانی: *"+b+"* کے فنانشل اسٹیٹمنٹس کے لیے یہ دستاویزات باقی ہیں:")+"\n\n"+L.map(function(q,i){return(i+1)+". *"+q.ur+"*\n"+q.urh}).join("\n\n")+(fig?"\n\nدستاویزات یہاں اپ لوڈ کریں، یا واٹس ایپ پر بھیج دیں:\n"+fig:"")+"\n\n"+(late?"براہِ کرم جلد از جلد بھیج دیں۔":"براہِ کرم "+UD[d.getDay()]+" "+d.getDate()+" "+UM[d.getMonth()]+" تک بھیج دیں۔")+"\n\nشکریہ\n"+sig;
 return"Assalam o Alaikum"+(n?" "+n:"")+",\n\n"+(first?"To prepare the financial statements of *"+b+"*, please send me these documents:":"A reminder: these documents are still pending for the financial statements of *"+b+"*:")+"\n\n"+L.map(function(q,i){return(i+1)+". *"+q.en+"*\n"+q.enh}).join("\n\n")+(fig?"\n\nUpload them here, or send them on WhatsApp:\n"+fig:"")+"\n\n"+(late?"Please send them as soon as you can.":"Please send them by "+nice(c.due)+".")+"\n\nThank you\n"+sig}
function remindBtn(c,label,cls){
 var a=el("a",{class:"btn "+(cls||""),target:"_blank",rel:"noopener",href:"#"},icon("chat"),label);
 a.setAttribute("aria-label",(c.sent?"Remind ":"Send the document list to ")+c.v.business+" on WhatsApp");
 function link(){a.href=wa(mobile(c.v.clientPhone),message(c))}link();
 function log(){var t=iso(new Date());setTimeout(function(){if(c.sent)c.remind=t;else c.sent=t;touch(c);paint("status")},400)}
 if(c.sent&&(c.remind||c.sent)===iso(new Date()))a.classList.add("did");
 a.onclick=function(e){link();if((c.remind||c.sent)===iso(new Date())){e.preventDefault();dialog("Already sent today","You messaged "+(x0(c)||"this client")+" today. Too many reminders can annoy a client.",null,[["Send it again",function(){window.open(a.href,"_blank","noopener");log()},"sec"],["Leave it for today"]]);return}log()};return a}
function x0(c){return(c.v.contact||"").trim()}
function dueText(c){var n=days(c.due);return n<0?"Was due "+nice(c.due):n===0?"Due today":n===1?"Due tomorrow":"Due "+nice(c.due)}
var WITH={"New":"Sent to R&A Consultants","Contacted":"R&A Consultants has been in touch","Documents received":"R&A Consultants has the documents","In progress":"Financial statements in progress","Completed":"Financial statements completed","Closed":"Closed"};
function stage(c){return c.ref==="yes"||c.status&&c.status!=="New"?WITH[c.status||"New"]||c.status:""}
function finished(c){return c.status==="Closed"||c.status==="Completed"}
function usWa(){var m=A.me;return wa(CONFIG.WHATSAPP,"Assalam o Alaikum"+(m.bankerName?", this is "+m.bankerName.trim()+", "+m.bank.trim()+", "+m.branch.trim()+".":"."))}
function dialog(h,p,body,acts){
 var d=el("dialog",{"aria-labelledby":"dh"},el("h2",{id:"dh",text:h}),p&&el("p",{text:p}),body,el("div",{class:"stack"},acts.map(function(a){return el("button",{type:"button",class:"btn "+(a[2]||""),text:a[0],onclick:function(){if(a[1]&&a[1]()===false)return;d.close()}})})));
 d.onclose=function(){d.remove()};document.body.appendChild(d);d.showModal();recede(d);return d}
var SHARE="I use this to list and follow up client documents for financial statements. It writes the WhatsApp reminders for you:\n"+SITE;

/* ---------- send a client to R&A Consultants ---------- */
var refering={};
function askRefer(c){dialog("Get the financials prepared","Send "+c.v.business.trim()+" to R&A Consultants. We will contact you shortly.",null,[["Send",function(){refer(c)}],["Not now",null,"sec"]])}
async function refer(c){
 if(refering[c.id])return;refering[c.id]=1;c.ref="wait";keep();go("#/client/"+c.id);paint("status");
 try{for(var n=0;!c.s&&n<3;n++){if(busy)await new Promise(function(r){var k=0,t=setInterval(function(){if(!busy||++k>120){clearInterval(t);r()}},250)});if(!c.s)await flush()}
  if(!c.s)throw 0;await post({action:"refer",id:c.id,key:c.key,bankerPhone:c.v.bankerPhone,business:c.v.business});c.ref="yes"}catch(e){c.ref="fail"}
 delete refering[c.id];c.at=Date.now();c.c=0;keep();later(300);paint("status")}
Object.keys(A.list).forEach(function(i){if(A.list[i].ref==="wait")A.list[i].ref="fail"});
/* ---------- the skyline: each client is a building, each document a floor, and a floor lights up when its document is received ---------- */
var still=matchMedia("(prefers-reduced-motion: reduce)");
function skyNow(){var h=new Date().getHours(),s=h<5||h>=19?"night":h<7?"dawn":h<17?"day":"dusk";document.documentElement.setAttribute("data-sky",s);
 var m=document.querySelector('meta[name="theme-color"]'),c=getComputedStyle(document.documentElement).getPropertyValue("--s1").trim();if(m&&c)m.content=c}
function roofs(seed,top,lo,hi){var x=0,d="M0 120",s=seed;function r(){s=(s*16807)%2147483647;return s/2147483647}while(x<1680){var w=16+r()*28,h=lo+r()*(hi-lo);d+="V"+(120-h).toFixed(0);if(r()>.72)d+="h"+(w/2-1).toFixed(0)+"v-12h2v12";d+="H"+(x+=w).toFixed(0)}return d+"V120Z"}
var FAR=roofs(77,0,34,92),NEAR=roofs(4021,0,12,48),STARS=(function(){var s=911,o="";function r(){s=(s*16807)%2147483647;return s/2147483647}for(var i=0;i<46;i++)o+='<circle cx="'+(r()*1680).toFixed(0)+'" cy="'+(r()*150).toFixed(0)+'" r="'+(.6+r()).toFixed(1)+'" opacity="'+(.35+r()*.5).toFixed(2)+'"/>';return o})();
function scene(towers,cls){var d=el("div",{class:"scene "+(cls||""),"aria-hidden":"true"});
 d.innerHTML='<i class="sun"></i><svg class="stars" viewBox="0 0 1680 170">'+STARS+'</svg><svg class="far" viewBox="0 0 1680 120"><path d="'+FAR+'"/></svg><svg class="near" viewBox="0 0 1680 120"><path d="'+NEAR+'"/></svg>';
 if(towers)d.appendChild(el("div",{class:"city"},towers));return d}
function hash(t){var h=7,i;for(i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%9973;return h}
function tower(n,got,seed,cls){var H=26+n*17+5,t=document.createElement("div"),R=["M14 27V17H34V27ZM38 27V6h2.4V27Z","M4 27V21C26 20 46 14 56 4V27Z","M10 27V16H28V9H48V27Z"][seed%3],o="",i,k;
 for(i=0;i<n;i++){var y=26+(n-1-i)*17+5,a="",b="";for(k=0;k<3;k++){var q='<rect x="'+(10+k*15)+'" y="'+y+'" width="10" height="10" rx="1.5"/>';a+=q;b+=q}o+='<g class="fl"><g class="dk">'+a+'</g><g class="lt">'+b+"</g></g>"}
 t.innerHTML='<svg class="tw c'+seed%4+" "+(cls||"")+'" viewBox="0 0 60 '+H+'" width="60" height="'+H+'" aria-hidden="true"><path class="bd" d="'+R+"M4 26H56V"+H+'H4Z"/><path class="sh" d="M40 26H56V'+H+'H40Z"/><circle class="bc" cx="'+[39,55,38][seed%3]+'" cy="'+[5,5,8][seed%3]+'" r="3.2"/>'+o+"</svg>";
 var s=t.firstChild;lights(s,got);return s}
function lights(s,got){var f=s.querySelectorAll(".fl");[].forEach.call(f,function(g,i){g.setAttribute("class","fl"+(i<got?" on":""))});s.classList.toggle("full",got>=f.length)}
function towerOf(c,cls){var n=docs(c).length;return tower(n,n-pending(c).length,hash(c.id),cls)}
/* Small gold lights rise once from the roof when the last document is in. */
function lanterns(s){buzz([12,60,12,60,24]);if(still.matches||!s)return;var h=s.closest(".scene");if(!h)return;var a=s.getBoundingClientRect(),b=h.getBoundingClientRect(),i;
 for(i=0;i<14;i++){var l=el("i",{class:"lan",style:"left:"+(a.left-b.left+a.width*((i*37%100)/100))+"px;top:"+(a.top-b.top+10+i%4*16)+"px;--x:"+((i%2?1:-1)*(8+i*23%46))+"px;--d:"+i*70+"ms"});h.appendChild(l);setTimeout(function(q){q.remove()},2900,l)}}
function buzz(p){try{if(navigator.vibrate&&!still.matches)navigator.vibrate(p)}catch(e){}}
/* Rolls only the digits that changed. */
function roll(n,t){t=String(t);var old=n._t;if(old===t)return;n._t=t;n.textContent="";t.split("").forEach(function(ch,i){var o=old===undefined?ch:old[i+old.length-t.length];n.appendChild(el("span",{class:"dg"+(o===ch?"":" nw"),"data-o":o&&o!==ch?o:null,text:ch}))})}
/* The blue top of a screen: sky, title and what stands in front of it. */
function crown(title,lead,towers,wide){return el("header",{class:"hero sub"},scene(towers),el("div",{class:"wrap",style:wide?"max-width:1080px":null},typeof title==="string"?el("h1",{tabindex:"-1","data-focus":true,text:title}):title,lead&&(typeof lead==="string"?el("p",{class:"lead",text:lead}):lead)))}

/* ---------- moving between screens ---------- */
var hot="",homeY=0,last0="";
function mark(s){document.querySelectorAll(".tw.hot").forEach(function(x){x.classList.remove("hot")});if(s)s.classList.add("hot")}
function place(h){return/^#\/client/.test(h)?.5:/^#\/(add|edit)\//.test(h)?1+(+(h.match(/\d+$/)||[1])[0])/10:/^#\/share/.test(h)?2:/^#\/help/.test(h)?3:/^#\/(signin|join|reset|account)/.test(h)?4:0}
function travel(){var h=location.hash,a=place(last0),b=place(h),was=last0;last0=h;
 var back=b===0&&/^#\/client/.test(was);
 function go1(){route();if(back)window.scrollTo(0,homeY)}
 if(!document.startViewTransition||still.matches||document.hidden||/^#(c|figures)=/.test(h)){go1();return}
 document.documentElement.setAttribute("data-go",b<a?"b":"f");
 var t=document.startViewTransition(go1);["ready","finished","updateCallbackDone"].forEach(function(k){if(t[k])t[k].catch(function(e){if(k==="updateCallbackDone")throw e})})}
/* While a sheet is open the screen behind it steps back. */
function recede(d){document.querySelectorAll("dialog.out").forEach(function(x){x.remove()});var r=document.documentElement,y=window.scrollY+innerHeight/2;app.style.transformOrigin="50% "+y+"px";r.style.setProperty("--ct",window.scrollY+"px");r.style.setProperty("--cb",Math.max(0,app.offsetHeight-window.scrollY-innerHeight)+"px");r.classList.add("back");
 d.addEventListener("close",function(){if(!document.querySelector("dialog[open]:not(.out)"))r.classList.remove("back")})}
function shut(d){ // the page is free at once; what slides away is only the picture of the sheet
 if(!d.open||d._out)return;var m=new DOMMatrix(getComputedStyle(d).transform).m42;if(still.matches||!d.animate){d.close();return}
 d._out=1;d.close();d.setAttribute("open","");d.inert=true;d.classList.add("out");document.documentElement.classList.remove("back");
 d.animate([{transform:"translateY("+m+"px)"},{transform:"translateY(105%)"}],{duration:210,easing:"cubic-bezier(.4,0,1,1)"}).onfinish=function(){d.remove()}}
/* Drag the top of a sheet down to close it. */
function dragShut(d,hd){var y0=null,t0=0,dy=0;
 hd.addEventListener("pointerdown",function(e){if(e.target.closest("button")||matchMedia("(min-width:861px)").matches)return;y0=e.clientY;t0=Date.now();dy=0;hd.setPointerCapture(e.pointerId);d.style.transition="none";d.style.animation="none"});
 hd.addEventListener("pointermove",function(e){if(y0===null)return;dy=e.clientY-y0;d.style.transform="translateY("+(dy>0?dy:dy/6)+"px)"});
 function end(){if(y0===null)return;y0=null;if(dy>130||dy>30&&dy/(Date.now()-t0)>.6){shut(d);return}d.style.transition="transform .32s var(--spring)";d.style.transform=""}
 hd.addEventListener("pointerup",end);hd.addEventListener("pointercancel",end)}

/* ---------- question fields ---------- */
var S,uid=0,stepBox;                          // S is the client being entered
function v(k){return S.v[k]}
function field(f){
 if(f.t==="note"){var q=el("p",{class:"f hint",style:"margin-top:-12px",text:f.l});q._f=f;return q}
 var id="i"+(++uid),errId=id+"e",group=f.t==="yn"||f.t==="checks";
 var w=el(group?"fieldset":"div",{class:"f"+(f.half?" half":""),"data-k":f.k});w._f=f;
 var opt=f.opt?el("span",{class:"opt",text:" (optional)"}):f.h?el("span",{class:"opt",text:" ("+f.h.toLowerCase()+")"}):null;
 w.appendChild(group?el("legend",{},f.l,opt):el("label",{class:"l",for:id},f.l,opt));
 var inp,base={id:id,class:"in","aria-describedby":errId,autocomplete:f.ac||"off",maxlength:120};
 function set(x){S.v[f.k]=x;clear(w);changed(f.k)}
 if(f.t==="text"||f.t==="tel"){
  inp=el("input",base);inp.type=f.t;inp.value=v(f.k)||"";inp.oninput=function(){set(inp.value)};inp.onblur=function(){if(inp.value)check(w)};w.appendChild(inp);
 }else if(f.t==="select"){
  function o1(o){return el("option",{value:o,text:o})}
  inp=el("select",base,el("option",{value:"",text:"Choose"}),f.g?f.g.map(function(g){return el("optgroup",{label:g[0]},g[1].map(function(o){return o1(o[0])}))}):f.o.map(o1));
  inp.value=v(f.k)||"";inp.onchange=function(){set(inp.value)};w.appendChild(inp);
 }else if(f.t==="combo"){w.appendChild(combo(f,base,set));
 }else if(f.t==="money"||f.t==="pct"){
  var m=f.t==="money",word=el("b"),box=el("div",{class:"aff "+(m?"pkr":"pct")});
  inp=el("input",base);inp.type="text";inp.inputMode=m?"numeric":f.k==="np"?"text":"decimal";inp.maxLength=m?17:6;
  inp.value=v(f.k)==null||v(f.k)===""?"":m?commas(v(f.k)):v(f.k);
  w._word=function(){var x=v(f.k),s="";if(x!=null&&x!==""){if(m)s=x>=1e5?"PKR "+words(x):"";else if(v("turnover")&&!isNaN(+x))s="PKR "+words(v("turnover")*x/100)+" a year"}word.textContent=s};
  inp.oninput=function(){
   if(m){var pos=digits(inp.value.slice(0,inp.selectionStart)).length,d=digits(inp.value).replace(/^0+(?=\d)/,"").slice(0,13);inp.value=d?commas(+d):"";
     var i=0,c=0;while(c<pos&&i<inp.value.length){if(/\d/.test(inp.value[i]))c++;i++}inp.setSelectionRange(i,i);set(d?+d:"")}
   else{var t=inp.value.replace(/[^\d.\-]/g,"").replace(/(?!^)-/g,"").replace(/(\..*)\./g,"$1");if(t!==inp.value)inp.value=t;set(t)}
   w._word()};
  inp.onblur=function(){if(inp.value)check(w)};
  box.appendChild(el("span",{class:"u",text:m?"PKR":"%"}));box.appendChild(inp);w.appendChild(box);
  var un=el("div",{class:"under"},word);
  if(f.ns){var c=el("input",{type:"checkbox"});c.checked=!!S.ns[f.k];inp.disabled=c.checked;c.setAttribute("aria-label",f.l+": not sure");
   c.onchange=function(){S.ns[f.k]=c.checked;inp.disabled=c.checked;if(c.checked)inp.value="";set(c.checked?"":inp.value);w._word()};un.appendChild(el("label",{class:"ck"},c,"Not sure"))}
  w.appendChild(un);w._word();
 }else if(f.t==="yn"){
  w.appendChild(el("div",{class:"seg"},["Yes","No"].map(function(o){var r=el("input",{type:"radio",name:id,value:o,"aria-describedby":errId});r.checked=v(f.k)===o;r.onchange=function(){set(o)};return el("label",{},r,el("span",{text:o}))})));
 }else if(f.t==="checks"){
  var h=el("div",{class:"checks"+(f.boxed?" boxed":"")});w.appendChild(h);
  w._fill=function(){var O=f.o(),sig=O.join();if(w._sig===sig)return;w._sig=sig;h.textContent="";var cur=(v(f.k)||[]).filter(function(x){return O.indexOf(x)>-1});S.v[f.k]=cur;
   O.forEach(function(o){var c=el("input",{type:"checkbox",value:o,"aria-describedby":errId});c.checked=cur.indexOf(o)>-1;
    c.onchange=function(){if(f.solo&&c.checked)h.querySelectorAll("input").forEach(function(z){if(z!==c&&(o===f.solo||z.value===f.solo))z.checked=false}); // "Not decided" stands alone
     set(O.filter(function(q){return h.querySelector('input[value="'+q+'"]').checked}))};
    h.appendChild(el("label",{class:"ck"},c,o))})};w._fill();
 }else if(f.t==="date"){
  inp=el("input",base);inp.type="date";inp.min=iso(new Date());inp.value=S.due;inp.onchange=function(){S.due=inp.value;clear(w);keep()};w.appendChild(inp)}
 w.appendChild(el("p",{class:"err",id:errId,hidden:true}));return w}

function combo(f,base,set){ // a full-height list, so every choice can be seen and tapped
 var t=el("span"),b=el("button",{type:"button",id:base.id,class:"in pick","aria-haspopup":"dialog","aria-describedby":base["aria-describedby"]},t);
 function lab(){var x=v(f.k);t.textContent=x||"Choose";b.classList.toggle("none0",!x);b.setAttribute("aria-label",f.l+": "+(x||"choose"))}lab();
 b.onclick=function(){picker(f.l,f.o,v(f.k),f.last,function(x){set(x);lab();b.focus()})};return b}
function picker(title,list,now,last,done){
 var hd,q=el("input",{class:"in",type:"search",placeholder:"Search"+(last?"":" or type another"),"aria-label":"Search",autocomplete:"off",maxlength:60}),ul=el("ul",{"aria-label":title}),ft=el("div",{class:"pf"});
 var d=el("dialog",{class:"picker","aria-label":title},hd=el("header",{},el("h2",{text:title}),el("button",{type:"button",class:"x","aria-label":"Close",onclick:function(){shut(d)}},icon("x"))),q,ul,ft);dragShut(d,hd);
 function pick(o){buzz(8);done(o);shut(d)}
 function draw(){var s=q.value.trim(),k=s.toLowerCase(),L=list.filter(function(o){return o!==last&&o.toLowerCase().indexOf(k)>-1});ul.textContent="";ft.textContent="";
  L.forEach(function(o){ul.appendChild(el("li",{},el("button",{type:"button","aria-current":o===now?"true":null,onclick:function(){pick(o)}},o,o===now&&icon("ok"))))});
  if(!L.length)ul.appendChild(el("li",{class:"hint",text:"Nothing matches."}));
  if(last)ft.appendChild(el("button",{type:"button",class:"btn sec",text:last,onclick:function(){pick(last)}}));
  else if(s.length>1&&!list.some(function(o){return o.toLowerCase()===k}))ft.appendChild(el("button",{type:"button",class:"btn",text:"Use \u201c"+s+"\u201d",onclick:function(){pick(s)}}));ft.hidden=!ft.firstChild}
 q.oninput=draw;q.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();var b=ul.querySelector("button")||ft.querySelector("button");if(b&&q.value.trim())b.click()}};
 d.onclose=function(){if(!d._out)d.remove()};draw();document.body.appendChild(d);d.showModal();recede(d);var cur=ul.querySelector('[aria-current]');if(cur)cur.scrollIntoView({block:"center"});if(matchMedia("(pointer:fine)").matches)q.focus();else d.querySelector(".x").focus()}

function clear(w){var e=w.querySelector(".err");if(e&&!e.hidden){e.hidden=true;w.classList.remove("bad");mk(w,false)}}
function mk(w,b){w.querySelectorAll("input,select,button.in").forEach(function(i){b?i.setAttribute("aria-invalid","true"):i.removeAttribute("aria-invalid")})}
function check(w){
 var f=w._f;if(f.t==="note")return true;var x=f.t==="date"?S.due:v(f.k),m="",empty=x==null||x===""||(Array.isArray(x)&&!x.length)||(typeof x==="string"&&!x.trim());
 if(empty){if(!f.opt&&!(f.ns&&S.ns[f.k]))m=f.e}
 else if(f.t==="tel"){if(f.k==="clientPhone"?!mobile(x):!/^92\d{8,10}$/.test(intl(x)))m=f.k==="clientPhone"?"Enter a mobile number like 0300 1234567":"Enter a number like 0300 1234567"}
 else if(f.oth&&(x.match(/\p{L}/gu)||[]).length<3)m="Please explain in a word or two.";
 else if(f.t==="date"&&x<iso(new Date())&&x!==f.was)m="Choose today or a later date.";
 else if(f.k==="ntn"){var t=x.replace(/[\s-]/g,"");if(/^\d{13}$/.test(t))m="This looks like a CNIC. Choose \u201cSame as owner\u2019s CNIC\u201d instead.";else if(!/^[A-Za-z0-9]\d{6,7}$/.test(t))m="Enter an NTN like 1234567-8"}
 else if(f.t==="pct"){var n=+x;if(isNaN(n)||n>100||n< -100)m="Please check this figure.";else if(f.k==="np"&&v("gp")!==""&&v("gp")!=null&&!isNaN(+v("gp"))&&n>+v("gp"))m="Please check this figure. Net is usually below gross."}
 else if(f.t==="money"&&!(+x>0)&&!f.ns)m="Please check this figure.";
 var e=w.querySelector(".err");e.textContent=m;e.hidden=!m;w.classList.toggle("bad",!!m);mk(w,!!m);return!m}
function changed(k){keep();
 if(stepBox)stepBox.querySelectorAll(".f").forEach(function(w){if(!w._f)return;if(w._f.show){var hid=w.hidden;w.hidden=!w._f.show();if(hid&&!w.hidden&&w._f.oth&&w._f.k.indexOf(k)===0){var ti=w.querySelector("input");setTimeout(function(){ti.focus()},60)}};if(w._fill)w._fill();if(k==="turnover"&&w._word)w._word();if(k==="gp"&&w._f.k==="np")clear(w)});
 paint(k)}
function complete(s){var ff=STEPS[s].f.slice();if(s===2&&v("existing")==="Yes")S.fac.forEach(function(i){ff=ff.concat(facFields(i))});
 return ff.every(function(f){if(f.opt||f.t==="note"||f.show&&!f.show())return true;var x=v(f.k);return!(x==null||x===""||Array.isArray(x)&&!x.length)||f.ns&&S.ns[f.k]})}

/* ---------- add or edit a client ---------- */
function newDraft(){return{v:{},ns:{},fac:[],n:0,due:week(),consent:false,edit:"",lang:"en"}}
function edit(c){A.ed=JSON.parse(JSON.stringify({v:c.v,ns:c.ns,fac:c.fac,n:c.n,due:c.due,consent:true,edit:c.id,lang:c.lang}));if(!Array.isArray(A.ed.v.security))A.ed.v.security=[];if(A.ed.v.sector==="Others")A.ed.v.sector="Other";keep()}
function addScreen(i,id){
 var P=id?"#/edit/"+id+"/":"#/add/";
 if(id){if(!has(A.list,id)){home();return}if(!A.ed||A.ed.edit!==id)edit(A.list[id]);S=A.ed}
 else{if(!A.draft){if(i>1){location.replace("#/");return}A.draft=newDraft()}S=A.draft}
 showNav(id?"home":"plus");
 i=Math.min(Math.max(i||1,1),4)-1;
 for(var s=0;s<i;s++)if(!complete(s)){go(P+(s+1));return}
 var st=STEPS[i],box=el("div");stepBox=box;
 bar(S.edit?"Edit client":"Add client",function(){i?go(P+i):S.edit?go("#/client/"+S.edit):go("#/")},!S.edit&&(S.v.business||i)?el("button",{type:"button",text:"Start again",onclick:function(){dialog("Start again?","This clears what you have entered for this client.",null,[["Clear and start again",function(){S=null;A.draft=null;keep();go("#/add/1")}],["Keep it",null,"sec"]])}}):null);app.querySelector(".bar .wrap").style.maxWidth="1080px";
 var tw=tower(4,i,S.edit?hash(S.edit):1,"big hot");
 app.appendChild(crown(el("div",{},el("p",{class:"stepno",text:"Step "+(i+1)+" of 4"}),el("h1",{tabindex:"-1","data-focus":true,text:st.name}),el("ol",{class:"prog","aria-hidden":"true"},STEPS.map(function(_,n){return el("li",{class:n<=i?"on":""})}))),null,tw,true));
 requestAnimationFrame(function(){requestAnimationFrame(function(){lights(tw,i+1)})});
 var g=el("div",{class:"grid"});box.appendChild(g);
 if(i<3){st.f.forEach(function(f){var w=field(f);if(f.show)w.hidden=!f.show();g.appendChild(w)});if(i===2)facilities(g)}else finish(g);
 var cnt=el("span");function up(){cnt.textContent=count(docs(S).length,"document")+" to collect"}hooks.push(up);up();
 box.appendChild(el("div",{class:"nav"},el("button",{type:"button",class:"txt count",onclick:function(){dialog("Documents to collect",null,mini(),[["Close",null,"sec"]])}},icon("doc"),cnt),
  el("button",{type:"submit",class:"btn",text:i<3?"Next":S.edit?"Save changes":"Get the list"})));
 var form=el("form",{class:"form",novalidate:true,autocomplete:"off"},box);form.onsubmit=function(e){e.preventDefault();next(i)};
 var h=el("h2"),dl=el("dl",{class:"facts"}),ul=el("div");
 function side(){h.textContent=(v("business")||"").trim()||"New client";dl.textContent="";[["Business form",v("form")],["Turnover",v("turnover")&&"PKR "+words(v("turnover"))],["Financing",v("amount")&&"PKR "+words(v("amount"))]].forEach(function(r){if(r[1])dl.appendChild(el("div",{},el("dt",{text:r[0]}),el("dd",{text:r[1]})))});ul.textContent="";ul.appendChild(mini())}
 hooks.push(side);side();
 app.appendChild(el("main",{class:"page wrap",style:"max-width:1080px"},el("div",{class:"cols"},form,el("aside",{class:"side","aria-label":"Client so far"},h,dl,el("h3",{text:"Documents to collect"}),ul))))}
function mini(){return el("ul",{class:"mini"},docs(S).map(function(d){return el("li",{},icon("doc"),d.en)}))}

function facDone(i){return facFields(i).every(function(f){if(f.show&&!f.show())return true;var x=v(f.k);return f.ns&&S.ns[f.k]||x!=null&&x!==""&&(!f.oth||(String(x).match(/\p{L}/gu)||[]).length>2)})}
function blankFac(i){return facFields(i).every(function(f){var x=v(f.k);return!S.ns[f.k]&&(x==null||x==="")})}
function facName(i){var t=v("x"+i+"_type"),p="x"+i+"_pay";return[v("x"+i+"_bank"),t==="Other"?v("x"+i+"_typeOther"):t,S.ns[p]?"payment not sure":pkr(v(p))+" a month"].join(", ")}
function facilities(g){
 var box=el("div",{class:"grid",style:"grid-column:1/-1"}),tot=el("b"),row=el("div",{class:"total"},el("span",{text:"Total monthly payments"}),tot),err=el("p",{class:"err facerr",role:"alert",style:"grid-column:1/-1",hidden:true,text:"Choose the type for at least one facility. They cannot all be Other."});
 if(S.fo==null||S.fac.indexOf(S.fo)<0)S.fo=S.fac.filter(function(i){return!facDone(i)})[0];
 var add=el("button",{type:"button",class:"btn sec",style:"grid-column:1/-1",onclick:function(){
  var bad=[];box.querySelectorAll(".f").forEach(function(w){if(w._f&&!w.hidden&&!check(w))bad.push(w)});
  if(bad.length){bad[0].scrollIntoView({block:"center"});bad[0].querySelector("input:not(:disabled),select,button.in").focus({preventScroll:true});return}
  var un=S.fac.filter(function(i){return!facDone(i)})[0];if(un!=null){S.fo=un;draw();return}if(S.fac.length<8){addF();draw();var h=box.querySelector(".fac.open h2");h.scrollIntoView({block:"center"})}}},icon("plus"),"Add another facility");
 function addF(){S.fac.push(++S.n);S.fo=S.n;keep()}
 function sum(){var t=0,u=0;S.fac.forEach(function(i){t+=+v("x"+i+"_pay")||0;if(S.ns["x"+i+"_pay"])u++});tot.textContent=t||!u?pkr(t)+(u?" plus "+u+" not sure":""):"Not sure"}
 function draw(){box.textContent="";S.fac.forEach(function(i,n){
   var del=S.fac.length>1&&el("button",{type:"button",class:"txt","aria-label":"Remove facility "+(n+1),text:"Remove",onclick:function(){S.fac=S.fac.filter(function(x){return x!==i});if(S.fo===i)S.fo=null;keep();draw()}});
   if(i!==S.fo&&facDone(i)){box.appendChild(el("section",{class:"fac shut","aria-label":"Facility "+(n+1)},el("p",{},el("b",{text:"Facility "+(n+1)}),facName(i)),el("div",{},el("button",{type:"button",class:"txt","aria-label":"Edit facility "+(n+1),text:"Edit",onclick:function(){S.fo=i;draw()}}),del)));return}
   var gg=el("div",{class:"grid"});facFields(i).forEach(function(f){var w=field(f);if(f.show)w.hidden=!f.show();gg.appendChild(w)});
   box.appendChild(el("section",{class:"fac open","aria-label":"Facility "+(n+1)},el("header",{},el("h2",{text:"Facility "+(n+1)}),del),gg))});
  err.hidden=true;box.appendChild(err);add.hidden=S.fac.length>=8;box.appendChild(add);box.appendChild(row);sum()}
 Object.defineProperty(S,"_draw",{value:draw,configurable:true,enumerable:false});
 function vis(){var y=v("existing")==="Yes";if(y&&!S.fac.length)addF();if(box.hidden===y||!box.firstChild){box.hidden=!y;if(y)draw()}err.hidden=true;sum()}
 g.appendChild(box);hooks.push(vis);vis()}

function shown(f){var x=v(f.k);if(f.ns&&S.ns[f.k])return"Not sure";if(x==null||x===""||Array.isArray(x)&&!x.length)return"";
 return f.t==="money"?pkr(x):f.t==="pct"?x+"%":Array.isArray(x)?x.join(", "):String(x)}
function finish(g){
 BANKER.forEach(function(f){if(!S.v[f.k])S.v[f.k]=A.me[f.k]||""});
 var mine=el("div",{class:"grid",style:"grid-column:1/-1"});g.appendChild(mine);
 function form(){mine.textContent="";mine.appendChild(el("h2",{class:"f",style:"font-size:20px",text:"Your details"}));BANKER.forEach(function(f){mine.appendChild(field(f))})}
 if(BANKER.every(function(f){return S.v[f.k]}))mine.appendChild(el("div",{class:"mine"},el("div",{},el("b",{text:v("bankerName")}),el("span",{text:v("bank")+", "+v("branch")})),el("button",{type:"button",class:"txt","aria-label":"Change your details",text:"Change",onclick:function(){form();mine.querySelector("input").focus()}})));
 else form();
 g.appendChild(field({k:"_due",l:"Documents due by",t:"date",e:"Choose a date",was:S.edit?S.due:""}));
 g.appendChild(el("details",{class:"rev"},el("summary",{},"Check the client\u2019s details",icon("fold")),[0,1,2].map(function(s){var dl=el("dl",{class:"facts"});
  STEPS[s].f.forEach(function(f){if(f.t==="note"||f.show&&!f.show())return;var t=shown(f);if(t)dl.appendChild(el("div",{},el("dt",{text:f.r||f.l.replace(/\?$/,"")}),el("dd",{text:t})))});
  if(s===2&&v("existing")==="Yes")S.fac.forEach(function(i,n){var F=facFields(i);dl.appendChild(el("div",{},el("dt",{text:"Facility "+(n+1)}),el("dd",{},facName(i),el("br"),"Outstanding: "+shown(F[3]),el("br"),"Remaining tenor: "+shown(F[5]))))});
  return el("div",{},el("header",{},el("h3",{text:STEPS[s].name}),el("button",{type:"button",class:"txt","aria-label":"Edit "+STEPS[s].name,text:"Edit",onclick:function(){go((S.edit?"#/edit/"+S.edit+"/":"#/add/")+(s+1))}})),dl)})));
 var c=el("input",{type:"checkbox",id:"agree"}),er=el("p",{class:"err",hidden:true,text:"Tick this box to continue"});c.checked=S.consent;c.onchange=function(){S.consent=c.checked;er.hidden=true;keep()};
 g.appendChild(el("div",{class:"consent"},el("label",{class:"ck"},c,"My client has agreed to share these details with R&A Consultants for the preparation of financial statements."),er));
 g.appendChild(el("p",{class:"f hint",style:"margin-top:-8px",text:"You and R&A Consultants can see this client, the files and what is pending. Other bankers cannot."}));
 g.appendChild(el("div",{style:"position:absolute;left:-9999px","aria-hidden":"true"},el("input",{type:"text",tabindex:"-1",autocomplete:"off",oninput:function(){trap=this.value}})))}

function next(i){
 var bad=[];stepBox.querySelectorAll(".f").forEach(function(w){if(w._f&&!w.closest("[hidden]")&&!check(w))bad.push(w)});
 if(i===2&&v("existing")==="Yes"){var e0=stepBox.querySelector(".facerr"),bl=S.fac.filter(blankFac);
  if(bl.length&&S.fac.length>bl.length){S.fac=S.fac.filter(function(x){return bl.indexOf(x)<0});keep();S._draw();bad=[];stepBox.querySelectorAll(".f").forEach(function(w){if(w._f&&!w.closest("[hidden]")&&!check(w))bad.push(w)})}
  if(!bad.length){var un=S.fac.filter(function(x){return!facDone(x)})[0];if(un!=null){S.fo=un;S._draw();next(i);return}
   if(S.fac.length>1&&S.fac.every(function(x){return v("x"+x+"_type")==="Other"})){e0.hidden=false;S.fo=S.fac[0];S._draw();e0=stepBox.querySelector(".facerr");e0.hidden=false;e0.scrollIntoView({block:"center"});return}}}
 if(bad.length){var t=bad[0].querySelector("input:not(:disabled),select,button.in");t.focus({preventScroll:true});bad[0].scrollIntoView({block:"center"});return}
 if(i===0&&!S.edit&&!S.dup){var nn=function(x){return(x||"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"")},same=Object.keys(A.list).filter(function(q){return nn(A.list[q].v.business)===nn(v("business"))})[0];
  if(same){dialog("Already in your list",A.list[same].v.business.trim()+" is one of your clients.",null,[["Open this client",function(){S=null;A.draft=null;keep();go("#/client/"+same)}],["Add it again",function(){S.dup=1;keep();next(i)},"sec"]]);return}}
 var low=i===1&&v("turnover")<1e5?["turnover","a year"]:i===2&&v("amount")<5e4?["amount","of financing"]:null;
 if(low&&S.sure!==low[0]+v(low[0])){dialog("Is this right?",pkr(v(low[0]))+" "+low[1]+".",null,[["Yes, it is right",function(){S.sure=low[0]+v(low[0]);keep();next(i)}],["Change it",function(){setTimeout(function(){var z=stepBox&&stepBox.querySelector('[data-k="'+low[0]+'"] input');if(z)z.focus()},50)},"sec"]]);return}
 if(i<3){go((S.edit?"#/edit/"+S.edit+"/":"#/add/")+(i+2));return}
 if(!S.consent){stepBox.querySelector(".consent .err").hidden=false;$("agree").focus();return}
 var m=meOf(S.v);if(JSON.stringify(m)!==JSON.stringify(A.me)){A.me=m;A.meAt=Date.now();A.meC=0}
 var c=S.edit&&A.list[S.edit],fresh=!c;
 if(fresh){c={id:newId(),key:rid(20),ct:rid(16),files:{},tick:{},lang:"en",sent:"",remind:"",ref:"",status:"New",fail:0};A.list[c.id]=c}
 [["form"],["sector"],["purpose"]].forEach(function(k){if(S.v[k[0]]!=="Other")delete S.v[k[0]+"Other"]});if((S.v.security||[]).indexOf("Other")<0)delete S.v.securityOther;
 Object.keys(S.v).forEach(function(k){var q=k.match(/^x(\d+)_/);if(q&&S.fac.indexOf(+q[1])<0||/_typeOther$/.test(k)&&S.v[k.slice(0,-5)]!=="Other")delete S.v[k]});
 ["v","ns","fac","n","due"].forEach(function(k){c[k]=S[k]});
 var held=c.v.held||[],reg=docs(c).filter(function(d){return d.id==="reg"})[0];
 if(!c.tick.reg&&reg.need.length&&reg.need.every(function(n){return held.indexOf(n)>-1}))c.tick.reg=iso(new Date());
 if(S.edit)A.ed=null;else A.draft=null;S=null;touch(c);later(50);
 app.style.pointerEvents="none";setTimeout(function(){app.style.pointerEvents=""},600); // a double tap must not tick a document
 history.replaceState(null,"","#/client/"+c.id);route();if(!fresh)toast("Changes saved")}
/* ---------- shared parts of a screen ---------- */
function bar(label,back,right){app.appendChild(el("div",{class:"bar",role:"navigation","aria-label":"This page"},el("div",{class:"wrap"},el("button",{type:"button",onclick:back},icon("back"),label),right||null)))}
function logo(){return el("img",{src:"logo.png",width:"588",height:"122",alt:"R&A Consultants, taxation and accounting services"})}
var navOn="",TABS=[["#/","home","Home"],["#/add/1","plus","Add client"],["#/share","share","Share"],["#/help","help","Help"]];
function showNav(on){navOn=on;if(!on)return;nav.hidden=false; // the bar stays, so the blue tab can slide to its new place
 if(!nav.firstChild)nav.appendChild(el("div",{},el("i",{class:"pill","aria-hidden":"true"}),TABS.map(function(x){return el("a",{href:x[0],onclick:x[1]==="plus"?addClick:null},icon(x[1]),x[2])})));
 [].forEach.call(nav.querySelectorAll("a"),function(a,i){if(TABS[i][1]===on){a.setAttribute("aria-current","page");nav.style.setProperty("--i",i)}else a.removeAttribute("aria-current")})}
function tick(){var s=el("span",{class:"done","aria-hidden":"true"});s.appendChild(icon("ok"));return s}
function waBtn(t,c){return el("a",{class:"btn wa "+(c||""),target:"_blank",rel:"noopener",href:usWa()},icon("chat"),t||"WhatsApp us")}
function addClick(e){if(e)e.preventDefault();if(/^#\/add/.test(location.hash))return;
 if(CONFIG.FIREBASE&&!A.uid&&Object.keys(A.list).length&&!A.skip&&!A.draft){after="#/add/1";go("#/join");return}go("#/add/1")}
function first(n){n=(n||"").trim();if(n.length<=18)return n;var w=n.split(/\s+/),i=0;while(i<w.length-1&&/^(m|mr|ms|mrs|dr|muhammad|mohammad|mohammed|muhammed|mohd|syed|syeda)\.?$/i.test(w[i]))i++;return w[i]}
function accountBox(n){return el("section",{class:"box noprint"},el("h2",{text:"Create an account to keep "+(n===1?"this client":"these clients")}),el("p",{text:"Right now your list opens on this device only. With an account, it opens on any phone or computer."}),el("a",{class:"btn",href:"#/join",text:"Create an account"}))}

/* ---------- first visit ---------- */
function welcome(){
 showNav("home");app.appendChild(el("main",{class:"gate"},el("div",{class:"hero tall"},scene([[5,0],[6,3],[7,1],[6,4],[4,2]].map(function(x,i){var t=tower(x[0],x[0],x[1]+(i===2?4:0),"show");t.style.setProperty("--n",i);return t}),"first"),el("div",{class:"wrap"},el("div",{class:"plate"},logo()),
  el("h1",{tabindex:"-1","data-focus":true,text:"Get client documents in on time"}),
  el("p",{class:"lead",text:"Add a client, send the document list on WhatsApp, and watch each one light up as it arrives."}))),el("div",{class:"in0"},
  el("div",{class:"stack"},el("a",{class:"btn",href:"#/add/1",text:A.draft?"Continue adding your client":"Add your first client"}),el("p",{class:"small",text:"About 3 minutes. No account needed."}),
   CONFIG.FIREBASE&&el("a",{class:"btn sec",href:"#/signin",text:"Sign in"}),waBtn()),
  el("p",{class:"small trust",text:"R&A Consultants prepares financial statements for bank submission. Other bankers cannot see the clients you add."}),
  el("p",{class:"small",style:"margin-top:4px"},el("a",{class:"txt",href:"#/help",text:"How it works"})))))}

/* ---------- home ---------- */
function wipe(){var un=Object.keys(A.list).some(function(i){return A.uid?!A.list[i].c:!A.list[i].s});
 dialog("Clear this device?","Your client list and details are removed from this device."+(A.uid?" They stay in your account.":" Without an account you cannot get the list back.")+(un?" Some changes have not been saved yet and will be lost.":""),null,[["Clear this device",function(){var a=auth;Object.keys(localStorage).forEach(function(k){if(/^ra/.test(k))store(k,null)});A=blank();S=null;lastEmail="";if(a)a.leave().catch(function(){});go("#/");toast("This device is clear")}],["Keep it",null,"sec"]])}
/* On a computer, sign out after 30 minutes without use. */
var used=Date.now();["pointerdown","keydown","scroll"].forEach(function(e){window.addEventListener(e,function(){used=Date.now()},{passive:true,capture:true})});
function idle(){if(!A.uid||!auth||Date.now()-used<IDLE||!matchMedia("(pointer:fine)").matches||Object.keys(A.list).some(function(i){return!A.list[i].c}))return;var id=A.uid,m=A.email;auth.leave().catch(function(){}).then(function(){leaveTo(id,"#/signin");lastEmail=m;notice="You were signed out after 30 minutes without use."})}
var IDLE=18e5;setInterval(idle,3e4);
function city(all){return all.filter(function(c){return!finished(c)}).sort(function(a,b){return a.due<b.due?-1:a.due>b.due?1:b.at-a.at}).slice(0,7).map(function(c){var t=towerOf(c,"rise");t.onclick=function(){hot=c.id;homeY=window.scrollY;mark(t);go("#/client/"+c.id)};return t})}
function home(){
 sweep();var all=Object.keys(A.list).map(function(i){return A.list[i]});
 if(!all.length&&!A.uid){welcome();return}
 showNav("home");
 var nm=first(A.me.bankerName||A.name),body=el("div",{class:"wrap"});
 app.appendChild(el("header",{class:"hero main"},scene(city(all)),el("div",{class:"wrap"},el("div",{class:"r"},el("div",{class:"mk"},el("img",{src:"mark.png",width:"248",height:"122",alt:"R&A Consultants"})),el("span",{class:"gap"}),waBtn("WhatsApp us","slim"),CONFIG.FIREBASE&&el("button",{type:"button",class:"me","aria-label":A.uid?"Your account":"Sign in",onclick:function(){go(A.uid?"#/account":"#/signin")}},icon("me"))),
  el("h1",{tabindex:"-1","data-focus":true},"Assalamualaikum"+(nm?",":""),nm&&el("br"),nm))));
 app.appendChild(el("main",{class:"sheet"},body));
 function row(c){
  var w=pending(c),n=days(c.due),s=stage(c),act=null,L=[];
  if(!finished(c)){
   if(w.length){L.push(el("span",{text:count(w.length,"document")+" pending"}),el("span",{class:n<=0?"now":"",text:dueText(c)}));act=remindBtn(c,c.sent?"Remind":"Send list","sec")}
   else L.push(el("span",{class:"fine"},icon("ok"),"All documents received"));
   if(!w.length&&!s)act=el("button",{type:"button",class:"btn two",text:"Get financials prepared",onclick:function(){askRefer(c)}})}
  if(s)L.push(el("span",{text:s}));
  var t=towerOf(c,"mini"+(hot===c.id?" hot":""));return el("li",{},el("a",{class:"open",href:"#/client/"+c.id,onclick:function(){hot=c.id;homeY=window.scrollY;mark(t)}},t,el("span",{class:"tx"},el("b",{text:c.v.business}),L)),act)}
 var n1=el("b"),n2=el("b"),stats=el("div",{class:"stats"},el("div",{class:"hd"},el("h2",{text:"Active clients"}),n1),el("div",{class:"hd"},el("h2",{text:"Documents pending"}),n2));
 function up(w){if(w&&w!=="status")return;body.textContent="";all=Object.keys(A.list).map(function(i){return A.list[i]});
  var live=all.filter(function(c){return!finished(c)}),done=all.filter(finished);
  live.sort(function(a,b){var x=pending(a).length?0:1,y=pending(b).length?0:1;return x-y||(a.due<b.due?-1:a.due>b.due?1:b.at-a.at)});
  roll(n1,live.length);roll(n2,live.reduce(function(t,c){return t+pending(c).length},0));body.appendChild(stats);
  var ct=app.querySelector(".city");if(ct&&w){ct.textContent="";city(all).forEach(function(t){ct.appendChild(t)})}
  if(live.length)body.appendChild(el("ul",{class:"cl"},live.map(row)));
  else body.appendChild(el("div",{class:"none"},el("p",{style:"margin-bottom:18px",text:done.length?"No active clients right now.":"Your clients will show here, with the documents still pending."}),el("a",{class:"btn",href:"#/add/1",onclick:addClick,text:"Add a client"})));
  if(A.draft&&A.draft.v.business)body.insertBefore(el("section",{class:"box half"},el("p",{},el("b",{text:A.draft.v.business}),"Not finished yet"),el("a",{class:"btn sec",href:"#/add/1",text:"Continue"})),body.firstChild);
  if(A.uid&&!A.verified&&!A.google&&A.hold)body.appendChild(confirmBox());
  if(CONFIG.FIREBASE&&!A.uid)body.appendChild(accountBox(all.length));
  if(!A.uid&&all.length&&matchMedia("(pointer:fine)").matches)body.appendChild(el("p",{class:"small",style:"margin-top:16px"},"Shared computer? ",el("button",{type:"button",class:"txt",text:"Clear this device",onclick:wipe})," when you finish."))
  if(done.length)body.appendChild(el("details",{class:"fin"},el("summary",{},"Finished ("+done.length+")",icon("fold")),el("ul",{class:"cl",style:"margin:0"},done.map(row))))}
 hooks.push(up);up();poll()}

/* ---------- one client ---------- */
var ACC=".pdf,.jpg,.jpeg,.png,.heic,.webp,.xls,.xlsx,.docx,image/*,application/pdf";
function attach(c,doc,name){
 var note=el("span",{class:"fn",role:"status"}),inp=el("input",{type:"file",multiple:true,accept:ACC,tabindex:"-1","aria-hidden":"true",class:"fi"}),b=el("button",{type:"button",class:"btn sec slim","aria-label":"Attach "+name,onclick:function(){inp.click()}},icon("clip"),"Attach"),box=el("div",{class:"at noprint"},b,inp,note),err=0,on=0;
 function up(){if(on||err)return;var n=(c.files||{})[doc];note.className="fn"+(n?" fine":"");note.textContent=n?count(n,"file")+" with R&A Consultants":""}hooks.push(up);up();
 inp.onchange=async function(){var L=inp.files;if(!L.length)return;on=1;err=0;b.disabled=true;function tell(t,bad){note.className="fn"+(bad?" now":"");note.textContent=t;err=bad?1:0}
  tell("Sending\u2026");for(var k=0;!c.s&&k<3;k++){if(busy)await new Promise(function(r){setTimeout(r,700)});if(!c.s)await flush()}
  if(!c.s)tell("Not sent. Check your internet and try again.",true);else{var f=await sendFiles({id:c.id,key:c.key},doc,L,tell);if(f&&gotFiles(c,f)){keep();later(300)}}
  on=0;b.disabled=false;inp.value="";paint("status")};return box}
function client(id){
 var c=has(A.list,id)?A.list[id]:null;if(!c){location.replace("#/");return}showNav("home");
 bar("My clients",function(){go("#/")});poll();
 var x=c.v,L=docs(c),due=el("div",{class:"due"}),pr=el("div",{class:"pr",role:"status"}),gn=el("b",{class:"gn"}),pt=document.createTextNode(""),pb=el("i"),tw=towerOf(c,"big hot"),had=null,st=el("div",{class:"save"}),foot=el("div",{class:"stack"}),top=el("div",{class:"stack"}),mid=el("div"),stg=el("p",{class:"fine",style:"margin-top:6px"});
 function up(){
  var w=pending(c),got=L.length-w.length,n=days(c.due),s=stage(c),ref=c.ref==="yes";
  due.textContent="";if(w.length){due.appendChild(el("span",{},"Documents due ",el("b",{class:n<=0?"now":"",text:(n===0?"today, ":n===1?"tomorrow, ":"")+(n===0||n===1?short(c.due):nice(c.due))})));due.appendChild(el("button",{type:"button",class:"txt noprint","aria-label":"Change the due date",text:"Change",onclick:changeDue}))}
  if(!pr.firstChild){pr.appendChild(gn);pr.appendChild(pt);pr.appendChild(el("div",{"aria-hidden":"true"},pb))}
  pr.className="pr"+(w.length?"":" all");gn.hidden=!w.length;roll(gn,got);pt.data=w.length?" of "+L.length+" received":"All documents received";pb.style.transform="scaleX("+got/L.length+")";
  if(had!==got){lights(tw,got);if(had!==null&&!w.length)lanterns(tw);had=got}
  stg.textContent=s&&!(ref&&c.status==="New")?s:"";stg.hidden=!stg.textContent;
  st.className="save"+(c.s||!c.fail?"":" bad");st.textContent="";
  st.appendChild(el("span",{text:c.s?"Saved"+(c.remind||c.sent?". Last WhatsApp message: "+short(c.remind||c.sent):""):c.fail?navigator.onLine===false?"No internet. Kept on this device, and sent by itself when you are back online.":"Not saved yet. It will try again by itself.":"Saving\u2026"}));
  if(!c.s&&c.fail)st.appendChild(el("button",{type:"button",class:"txt",text:"Try now",onclick:function(){c.fail=0;tries=0;flush()}}));
  mid.textContent="";
  if(ref&&!finished(c))mid.appendChild(el("section",{class:"sent"},tick(),el("h2",{text:"Sent to R&A Consultants"}),el("p",{text:"We will contact you shortly."+(w.length?" Keep collecting the pending documents.":"")}),
    el("a",{class:"btn",target:"_blank",rel:"noopener",href:wa(CONFIG.WHATSAPP,"Assalam o Alaikum, this is about the financial statements of "+x.business.trim()+".\nReference: "+c.id+"\n"+x.bankerName.trim()+", "+x.bank.trim()+", "+x.branch.trim())},icon("chat"),"Message us about this client"),
    el("div",{class:"links"},el("button",{type:"button",class:"txt",text:"Add next client",onclick:function(){addClick()}}),el("a",{class:"txt",href:"#/share",text:"Share with a colleague"}))));
  if(c.ref==="fail")mid.appendChild(el("section",{class:"box"},el("h2",{text:"Not sent yet"}),el("p",{text:"The request did not reach us. Try again, or tell us on WhatsApp."}),el("div",{class:"stack"},el("button",{type:"button",class:"btn",text:"Try again",onclick:function(){refer(c)}}),el("a",{class:"btn sec",target:"_blank",rel:"noopener",href:wa(CONFIG.WHATSAPP,"Assalam o Alaikum, please prepare the financial statements of "+x.business.trim()+".\nReference: "+c.id+"\n"+x.bankerName.trim()+", "+x.bank.trim()+", "+x.branch.trim()),text:"Tell us on WhatsApp"}))));
  if(CONFIG.FIREBASE&&!A.uid)mid.appendChild(accountBox(Object.keys(A.list).length));
  foot.textContent="";top.textContent="";var low=w.length;
  if(w.length&&!finished(c))top.appendChild(remindBtn(c,!c.sent?"Send the list on WhatsApp":(c.remind||c.sent)===iso(new Date())?"Sent today: "+w.length+" pending":"Remind client: "+w.length+" pending"));
  if(!ref&&c.ref!=="fail"&&!finished(c)){var wait=c.ref==="wait",to=low?foot:top;to.appendChild(el("button",{type:"button",class:"btn"+(w.length?" sec":""),disabled:wait,text:wait?"Sending\u2026":"Get the financials prepared",onclick:function(){askRefer(c)}},wait&&el("i",{class:"spin"})));to.appendChild(el("p",{class:"small",style:"margin-top:-4px;grid-column:1/-1",text:"We will contact you shortly."}))}
  ff.hidden=!foot.firstChild;tt.hidden=!top.firstChild;if(lg)lg.hidden=!w.length||finished(c)}
 function changeDue(){var i=el("input",{class:"in",type:"date",min:iso(new Date()),id:"nd"});i.value=c.due;
  dialog("Documents due by",null,el("div",{style:"margin-top:14px"},el("label",{class:"l",for:"nd",style:"position:absolute;left:-9999px",text:"Due date"}),i),[["Save",function(){if(!i.value||i.value<iso(new Date())&&i.value!==c.due){toast("Choose today or a later date");return false}if(i.value!==c.due){c.due=i.value;touch(c);up()}}],["Cancel",null,"sec"]])}
 var seg=el("div",{class:"seg",role:"radiogroup","aria-label":"Message language"},[["en","English"],["ur","اردو"]].map(function(o){var r=el("input",{type:"radio",name:"lang"});r.checked=c.lang===o[0];r.onchange=function(){c.lang=o[0];c.at=Date.now();c.c=0;keep();later(900);up()};return el("label",{},r,el("span",{lang:o[0],text:o[1]}))}));
 var lg,ff=el("div",{class:"acts noprint"},foot),tt=el("div",{class:"acts noprint"},top);
 app.appendChild(el("div",{class:"ph"},el("img",{src:"logo.png",alt:"R&A Consultants"}),el("div",{},x.bankerName,el("br"),x.bank+", "+x.branch,el("br"),x.bankerPhone)));
 app.appendChild(crown(el("div",{},el("h1",{tabindex:"-1","data-focus":true,text:x.business}),
  el("p",{class:"who"},(x.contact||"").trim()+((x.contact||"").trim()&&mobile(x.clientPhone)?", ":""),mobile(x.clientPhone)&&el("a",{href:"tel:+"+mobile(x.clientPhone),text:x.clientPhone})),
  pr,stg),null,tw));app.querySelector(".hero").classList.add("one");
 app.appendChild(el("main",{class:"page wrap"},
  due,tt,
  el("ul",{class:"docs"},L.map(function(d){var i=el("input",{type:"checkbox"}),m=el("em");function t(){m.textContent=c.tick[d.id]?short(c.tick[d.id]):"Pending"}i.checked=!!c.tick[d.id];t();
   i.onchange=function(){buzz(8);if(i.checked)c.tick[d.id]=iso(new Date());else delete c.tick[d.id];t();touch(c);up()};
   hooks.push(function(){i.checked=!!c.tick[d.id];t()});
   return el("li",{},el("label",{},i,el("span",{},el("b",{text:d.en}),el("small",{text:d.enh})),m),attach(c,d.id,d.en))}),
   el("li",{},el("p",{class:"oth"},"Anything else"),attach(c,"other","another document"))),
  el("p",{class:"small noprint",style:"margin-top:12px",text:"Attach a file to send it to R&A Consultants, or tick a document you have on paper. The bank may ask for others."}),
  ff,st,mid,
  lg=el("div",{class:"lang noprint"},el("span",{style:"font-weight:600;font-size:15px",text:"Message language"}),seg),
  el("div",{class:"links noprint"},el("button",{type:"button",class:"txt",text:"Edit details",onclick:function(){edit(c);go("#/edit/"+c.id+"/1")}}),el("button",{type:"button",class:"txt",text:"Save as PDF",onclick:function(){window.print()}}),el("button",{type:"button",class:"txt red",text:"Remove client",onclick:function(){dialog("Remove "+x.business.trim()+"?","It leaves your list on every device. R&A Consultants keeps its own record.",null,[["Remove",function(){drop(c.id);keep();later(300);go("#/");toast("Client removed")}],["Keep it",null,"sec"]])}})),
  null));
 hooks.push(up);up()}

/* ---------- help ---------- */
var installer=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();installer=e});
function help(){
 showNav("help");bar("Help",function(){go("#/")});
 function r(ic,t,s,f,href){return el("li",{},href?el("a",{href:href,target:/^http/.test(href)?"_blank":null,rel:"noopener"},icon(ic),el("span",{},t,s&&el("small",{text:s}))):el("button",{type:"button",onclick:f},icon(ic),el("span",{},t,s&&el("small",{text:s}))))}
 app.appendChild(crown("How it works","Each client is a building. A floor lights up for every document received.",[tower(4,1,1,"rise"),tower(5,3,4,"rise"),tower(6,6,3,"rise")]));
 app.appendChild(el("main",{class:"page wrap"},
  el("ol",{class:"how"},["Add a client. The document list is made from your answers.","Send the list to the client on WhatsApp, in English or Urdu. They can upload files from the link.","Attach files that reach you, or tick what you have on paper. Reminders name only what is still pending.","Press \u201cGet the financials prepared\u201d and we will contact you shortly."].map(function(t){return el("li",{text:t})})),
  el("div",{class:"stack",style:"margin-top:22px"},waBtn("WhatsApp 0334\u00a03832314")),
  el("ul",{class:"rows"},
   CONFIG.FIREBASE&&r("me",A.uid?"Your account":"Sign in or create an account",A.uid?A.email:"Keep your list on any phone or computer",null,A.uid?"#/account":"#/signin"),
   r("phone","Add to your home screen","Opens like an app",function(){if(installer){installer.prompt();installer=null}else dialog("Add to your home screen",null,el("div",{class:"prose"},el("p",{text:"iPhone: open this page in Safari, tap Share, then Add to Home Screen."}),el("p",{text:"Android: open this page in Chrome, tap the three dots, then Add to Home screen."})),[["Close",null,"sec"]])}),
   r("x","Clear this device","Removes your list from this phone or computer",wipe)),
  el("h2",{class:"sub",text:"Who sees your clients"}),
  el("div",{class:"prose"},el("p",{text:"You and R&A Consultants. Each client\u2019s details, files, pending documents and due date are saved in our records so we can prepare the financial statements."}),el("p",{text:"Other bankers cannot see your list. A client leaves your list 60 days after the last change."}),el("p",{text:"To have a client\u2019s record deleted, message us on WhatsApp."}))))}

/* ---------- share ---------- */
function sharePage(){
 showNav("share");bar("Share",function(){go("#/")});
 app.appendChild(crown("Share with a colleague","They get this message with the link. Your clients are not shared."));
 app.appendChild(el("main",{class:"page wrap"},
  el("blockquote",{class:"quote"},el("img",{src:"preview.png",width:"1200",height:"630",alt:""}),SHARE.split("\n").map(function(t){return el("p",{text:t})})),
  el("div",{class:"stack",style:"margin-top:22px"},el("a",{class:"btn wa",target:"_blank",rel:"noopener",href:wa("",SHARE)},icon("chat"),"Share on WhatsApp"),
   el("button",{type:"button",class:"btn sec",text:navigator.share?"Share another way":"Copy the message",onclick:function(){if(navigator.share)navigator.share({text:SHARE}).catch(function(){});else navigator.clipboard.writeText(SHARE).then(function(){toast("Copied")},function(){toast("Press and hold the message to copy it")})}}))))}

/* ---------- account ---------- */
var auth=null,authP=null,after="",notice="";
function getAuth(){if(!CONFIG.FIREBASE)return Promise.reject("off");if(!authP)authP=import("./auth.js?v="+BUILD).then(function(m){m.start(CONFIG.FIREBASE);auth=m;return m}).catch(function(e){authP=null;throw e});return authP}
function why(e){var c=String(e&&e.code||e||"");
 if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c))return"That email or password is not right. Try again, or reset your password.";
 if(/email-already/.test(c))return"This email already has an account. Sign in instead.";
 if(/invalid-email|missing-email/.test(c))return"Please check the email address.";
 if(/weak-password|password-does-not/.test(c))return"Choose a stronger password.";
 if(/too-many/.test(c))return"Too many tries. Wait a few minutes, or reset your password.";
 if(/popup-closed|cancelled-popup|user-cancel/.test(c))return"";
 if(/popup-blocked|operation-not-supported|web-storage/.test(c))return"This browser blocked the Google window. Use your email and a password instead.";
 return navigator.onLine===false||/network|fetch|import/i.test(c+(e&&e.message||""))?"No connection. Check your internet and try again.":"That did not work. Please try again."}
function confirmBox(){var m=el("p",{class:"msg",role:"alert",hidden:true});return el("section",{class:"box"},el("h2",{text:"Confirm your email"}),el("p",{text:"Open the link we sent to "+A.email+" to see your saved clients on this device. Check your spam folder too."}),m,el("div",{class:"stack",style:"margin-top:12px"},el("button",{type:"button",class:"btn",text:"I have confirmed it",onclick:function(){run(this,m,async function(){var u=await auth.refresh();if(!u||!u.verified){say(m,"Not confirmed yet. Open the link in the email first.");return}A.verified=true;A.hold=0;keep();await pull();later(100);route()})}}),el("button",{type:"button",class:"btn sec",text:"Send the link again",onclick:function(){run(this,m,async function(){await auth.verify();say(m,"Sent. Check your inbox.",true)})}})))}
function gate(title,lead,parts){var m=el("p",{class:"msg",role:"alert",hidden:true});showNav("home");
 app.appendChild(el("main",{class:"gate short"},el("div",{class:"hero sub"},scene(),el("div",{class:"wrap"},el("a",{class:"plate",href:"#/","aria-label":"Back to the start"},logo()),el("h1",{tabindex:"-1","data-focus":true,text:title}),lead&&el("p",{class:"lead",text:lead}))),el("div",{class:"in0"},parts(m))));getAuth().catch(function(){})}
function say(m,t,good){m.textContent=t;m.hidden=!t;m.className="msg"+(good?" good":"")}
function emailF(){var i=el("input",{class:"in",type:"email",id:"em",name:"email",autocomplete:"username",inputmode:"email",maxlength:120,required:true});i.value=lastEmail;return[i,el("div",{},el("label",{class:"l",for:"em",style:"display:block;font-weight:600;font-size:15px;margin-bottom:7px",text:"Email"}),i)]}
function passF(isNew,label){var i=el("input",{class:"in",type:"password",id:"pw",name:"password",autocomplete:isNew?"new-password":"current-password",maxlength:100,style:"padding-right:52px"}),b=el("button",{type:"button",class:"eye","aria-label":"Show password","aria-pressed":"false",onclick:function(){var s=i.type==="password";i.type=s?"text":"password";b.setAttribute("aria-pressed",String(s));b.setAttribute("aria-label",s?"Hide password":"Show password")}},icon("eye"));
 return[i,el("div",{},el("label",{for:"pw",style:"display:block;font-weight:600;font-size:15px;margin-bottom:7px",text:label||"Password"}),el("div",{style:"position:relative"},i,b),isNew&&el("p",{class:"hint",text:"At least 8 characters. Do not use your bank password here."}))]}
var lastEmail="";
async function run(btn,m,f){var t=btn.textContent;btn.disabled=true;btn.textContent="Please wait\u2026";btn.appendChild(el("i",{class:"spin"}));say(m,"");try{await getAuth();await f()}catch(e){say(m,why(e))}btn.disabled=false;btn.textContent=t}
function googleBtn(mode,m){var b=el("button",{type:"button",class:"btn sec",text:"Continue with Google",onclick:function(){if(!auth){run(b,m,function(){throw{code:"x"}});return}run(b,m,async function(){await enter(await auth.google(),mode)})}});return b}
function signin(){gate("Sign in",notice||"See which clients still owe you documents.",function(m){
  var e=emailF(),p=passF(),b=el("button",{type:"submit",class:"btn",text:"Sign in"}),f=el("form",{novalidate:true},e[1],p[1],el("a",{class:"txt",style:"justify-self:end;margin-top:-8px",href:"#/reset",text:"Forgot password?"}),m,b);
  f.onsubmit=function(x){x.preventDefault();lastEmail=e[0].value.trim();if(!/^\S+@\S+\.\S+$/.test(lastEmail)){say(m,"Please check the email address.");e[0].focus();return}if(!p[0].value){say(m,"Enter your password.");p[0].focus();return}run(b,m,async function(){await enter(await auth.signin(lastEmail,p[0].value),"in")})};
  return el("div",{},f,el("div",{class:"or",text:"or"}),googleBtn("in",m),el("p",{class:"swap"},"New here? ",el("a",{class:"txt",href:"#/join",text:"Create an account"})))});notice=""}
function join(){var n=Object.keys(A.list).length;gate("Create an account",A.uid?"":n?"Keep your "+(n===1?"client":n+" clients")+" and open your list on any phone or computer.":"Open your client list on any phone or computer.",function(m){
  var e=emailF(),p=passF(true,"Choose a password"),b=el("button",{type:"submit",class:"btn",text:"Create account"}),f=el("form",{novalidate:true},e[1],p[1],m,b);
  f.onsubmit=function(x){x.preventDefault();lastEmail=e[0].value.trim();if(!/^\S+@\S+\.\S+$/.test(lastEmail)){say(m,"Please check the email address.");e[0].focus();return}if(p[0].value.length<8){say(m,"Use at least 8 characters.");p[0].focus();return}run(b,m,async function(){await enter(await auth.join(lastEmail,p[0].value),"new")})};
  return el("div",{},f,el("div",{class:"or",text:"or"}),googleBtn("new",m),el("p",{class:"swap"},"Have an account? ",el("a",{class:"txt",href:"#/signin",text:"Sign in"})),
   after&&el("p",{class:"swap",style:"margin-top:0"},el("button",{type:"button",class:"txt",text:"Continue without an account",onclick:function(){var t=after;after="";A.skip=1;keep();go(t)}})),
   el("p",{class:"small trust",text:"Your account holds your name, branch, number and client list. You can delete it at any time."}))})}
function reset(){gate("Reset your password","We will email you a link to choose a new one.",function(m){
  var e=emailF(),b=el("button",{type:"submit",class:"btn",text:"Send the link"}),f=el("form",{novalidate:true},e[1],m,b);
  f.onsubmit=function(x){x.preventDefault();lastEmail=e[0].value.trim();if(!/^\S+@\S+\.\S+$/.test(lastEmail)){say(m,"Please check the email address.");e[0].focus();return}run(b,m,async function(){try{await auth.reset(lastEmail)}catch(q){if(!/user-not-found/.test(q.code))throw q}say(m,"If this email has an account, the link is on its way. Check your spam folder too.",true)})};
  return el("div",{},f,el("p",{class:"swap"},el("a",{class:"txt",href:"#/signin",text:"Back to sign in"})))})}

/* Joins what is on this device with what is in the account. The newest copy of each client wins. */
async function enter(u,mode){
 var g=load("")||blank(),mine=load(u.uid)||blank(u);mine.email=u.email;mine.google=u.google;mine.verified=u.verified;if(u.name)mine.name=u.name;
 var ids=Object.keys(g.list),take=mode==="new"||after||!ids.length;
 if(!take)take=await new Promise(function(r){dialog("Add "+count(ids.length,"client")+" to your account?","This device has "+(ids.length===1?"a client":"clients")+" saved without an account.",null,[["Yes, add",function(){r(true)}],["No, leave "+(ids.length===1?"it":"them"),function(){r(false)},"sec"]]).oncancel=function(){r(false)}});
 if(take){ids.forEach(function(i){var c=g.list[i];if(!mine.list[i]||mine.list[i].at<c.at)mine.list[i]=c;mine.list[i].c=0;mine.list[i].s=0});if(g.draft&&!mine.draft)mine.draft=g.draft;if(!mine.me.bankerName&&g.me.bankerName){mine.me=g.me;mine.meAt=g.meAt;mine.meC=0}store(slot(""),null)}
 A=mine;store("ra2_last",u.uid);keep();var t=after||"#/";after="";
 try{await pull()}catch(e){if(e&&e.code==="data-403"&&!u.verified){A.hold=1;keep()}}
 go(t);later(100)}
async function pull(){
 var me=A;if(!me.uid||!auth)return;var far=await auth.clients(),seen={},pr=await auth.profile();if(A!==me)return;
 far.forEach(function(r){if(me.gone.indexOf(r.id)>-1)return;seen[r.id]=1;var c=me.list[r.id];if(r.j&&r.j.v&&(!c||c.at<r.at)){me.list[r.id]=r.j;r.j.at=r.at;r.j.c=1;if(r.j.ref==="wait")r.j.ref="fail"}});
 Object.keys(me.list).forEach(function(i){if(!seen[i]&&me.list[i].c)delete me.list[i]});       // removed on another device
 if(pr&&pr.j&&(!me.me.bankerName||pr.at>me.meAt)){me.me=pr.j;me.meAt=pr.at;me.meC=1}
 keep();paint("status")}
function leaveTo(uid,h,t){store(slot(uid),null);store("ra2_last",null);A=load("")||blank();lastEmail="";go(h);if(t)toast(t)}
function account(){
 if(!A.uid){go("#/signin");return}showNav("home");bar("Your account",function(){go("#/")});
 var m=el("p",{class:"msg",role:"alert",hidden:true}),vf=el("div"),me=A.me;
 function ver(){vf.textContent="";if(!A.verified&&!A.google)vf.appendChild(el("section",{class:"box"},el("h2",{text:"Confirm your email"}),el("p",{text:"Open the link we sent to "+A.email+", so you can reset your password if you forget it. Check your spam folder too."}),el("button",{type:"button",class:"btn sec",text:"Send the link again",onclick:function(){var b=this;run(b,m,async function(){await auth.verify();say(m,"Sent. Check your inbox.",true)})}})))}ver();
 getAuth().then(function(){return auth.refresh()}).then(function(u){if(u&&u.verified!==A.verified){A.verified=u.verified;keep();ver()}}).catch(function(){});
 S={v:Object.assign({},me),ns:{}};stepBox=el("div",{class:"grid"},BANKER.map(field));
 app.appendChild(crown(me.bankerName||A.name||"Your account",A.email));app.appendChild(el("main",{class:"page wrap"},vf,m,
  el("h2",{class:"sub",style:"margin-bottom:16px",text:"Your details"}),stepBox,
  el("div",{class:"stack",style:"margin-top:24px"},el("button",{type:"button",class:"btn",text:"Save details",onclick:function(){var bad=[].filter.call(stepBox.children,function(w){return!check(w)});if(bad.length){bad[0].querySelector("input").focus();return}A.me=meOf(S.v);A.meAt=Date.now();A.meC=0;keep();later(50);toast("Details saved")}}),
   el("button",{type:"button",class:"btn sec",text:"Sign out",onclick:async function(){await flush();var un=Object.keys(A.list).some(function(i){return!A.list[i].c});
     function out(){var id=A.uid;(auth?auth.leave():Promise.resolve()).catch(function(){}).then(function(){leaveTo(id,"#/","Signed out")})}
     if(un)dialog("Sign out now?","Some changes have not been saved to your account yet. They will be lost.",null,[["Stay signed in",null],["Sign out anyway",out,"sec"]]);else out()}})),
  el("p",{class:"small",style:"margin-top:14px",text:"Signing out clears your client list from this device."}),
  el("button",{type:"button",class:"txt red",style:"margin-top:14px",text:"Delete my account",onclick:function(){
   var p=A.google?null:passF(false,"Your password"),e=el("p",{class:"msg",style:"margin-top:10px",hidden:true});
   var d=dialog("Delete your account?","Your login and client list are deleted from every device. R&A Consultants keeps its own record of clients already sent.",el("div",{style:"margin-top:14px"},p&&p[1],e),[["Delete my account",null],["Keep it",null,"sec"]]);
   d.querySelector(".stack .btn").onclick=function(){var b=this;run(b,e,async function(){var id=A.uid;await auth.erase(p&&p[0].value,Object.keys(A.list).concat(A.gone));d.close();leaveTo(id,"#/","Account deleted")})}}})))}

/* ---------- the client's own page: agree first, then the one-page figures ---------- */
var G={lang:"en",v:{}};
var T={en:{h:"Your business figures",s:"Use the last full year. Estimates are fine.",b:"Business name",y:"Year ended",f:["Total sales","Total purchases","Main expenses","Stock in hand","Money customers owe you","Money you owe suppliers"],go:"Send on WhatsApp",ra:"Send to R&A Consultants",e:"Enter the business name and at least one figure",o:"اردو",hint:"Rent, salaries, electricity and similar"},
 ur:{h:"آپ کے کاروباری اعداد",s:"پچھلے پورے سال کے اعداد لکھیں۔ اندازہ بھی ٹھیک ہے۔",b:"کاروبار کا نام",y:"سال کا اختتام",f:["کل فروخت","کل خریداری","بڑے اخراجات","موجودہ اسٹاک","گاہکوں سے وصول ہونے والی رقم","سپلائرز کو دینے والی رقم"],go:"واٹس ایپ پر بھیجیں",ra:"R&A Consultants کو بھیجیں",e:"کاروبار کا نام اور کم از کم ایک رقم لکھیں",o:"English",hint:"کرایہ، تنخواہیں، بجلی وغیرہ"}};
var CT={en:{h:"Documents for ",by:" has asked for these so that R&A Consultants can prepare your financial statements.",up:"Upload",more:"Upload more",sent:"Received",u:"Only R&A Consultants can open these files. They are used only for your financial statements. To have them deleted, WhatsApp 0334 3832314.",ask:"Ask a question on WhatsApp",w:"Please wait\u2026",bad:"This link did not open. Check your internet and try again, or ask your banker for a new message.",r:"Try again",endh:"This request is finished",end:"Nothing more can be sent from this link. If you still have a document to share, please message your banker or R&A Consultants.",send:"Send the figures",done:"Received. Thank you.",no:"Not sent. Check your internet and try again.",other:"Any other document"},
 ur:{h:"دستاویزات: ",by:" نے یہ دستاویزات مانگی ہیں تاکہ R&A\u00a0Consultants آپ کے فنانشل اسٹیٹمنٹس تیار کر سکے۔",up:"اپ لوڈ کریں",more:"مزید اپ لوڈ کریں",sent:"موصول",u:"یہ فائلیں صرف R&A\u00a0Consultants دیکھ سکتا ہے اور صرف آپ کے فنانشل اسٹیٹمنٹس کے لیے استعمال ہوں گی۔ ختم کروانے کے لیے واٹس ایپ کریں: \u20660334 3832314\u2069",ask:"واٹس ایپ پر سوال پوچھیں",w:"انتظار کریں",bad:"لنک نہیں کھلا۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں، یا اپنے بینکر سے نیا پیغام منگوائیں۔",r:"دوبارہ کوشش کریں",endh:"یہ درخواست مکمل ہو چکی ہے",end:"اس لنک سے اب مزید کچھ نہیں بھیجا جا سکتا۔ اگر کوئی دستاویز باقی ہے تو اپنے بینکر یا R&A\u00a0Consultants کو پیغام بھیجیں۔",send:"اعداد بھیجیں",done:"موصول ہو گئے، شکریہ۔",no:"نہیں بھیجا جا سکا۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔",other:"کوئی اور دستاویز"}};
var CV=null,CK="";
function guest(){
 var q=new URLSearchParams(location.hash.slice(1)),c=(q.get("c")||"").split("."),id=(c[0]||q.get("figures")||"").replace(/[^A-Z0-9-]/g,"").slice(0,24),tk=c[1]||"",ur=G.lang==="ur",t=T[G.lang],ct=CT[G.lang];
 if(G.v.b===undefined)G.v.b=(q.get("b")||"").slice(0,60);
 if(CK!==location.hash){CK=location.hash;CV=tk?{s:"load"}:null;if(tk)ask()}
 if(ur&&!$("nq"))document.head.appendChild(el("style",{id:"nq",text:'@font-face{font-family:"Noto Nastaliq Urdu";font-weight:400 700;font-display:swap;src:url(urdu.woff2) format("woff2")}'}));
 function ask(){CV={s:"load"};post({action:"client",id:id,t:tk}).then(function(j){CV=j;CV.s="ok"},function(e){CV={s:e==="closed"?"closed":"bad"}}).then(function(){if(/^#(c|figures)=/.test(location.hash))guest()})}
 app.textContent="";hooks=[];stepBox=null;nav.hidden=true;document.title="R&A Consultants";
 var body=el("div",{class:ur?"ur":"",lang:G.lang});
 var hw=el("div",{class:ur?"ur":"",lang:G.lang});
 function head(h,p,tw){var b=app.querySelector(".scene");if(b)b.remove();app.firstChild.insertBefore(scene(tw),app.firstChild.firstChild);hw.textContent="";hw.appendChild(h);if(p)hw.appendChild(p)}
 app.appendChild(el("header",{class:"hero sub one guest"+(ur?" rt":"")},el("div",{class:"wrap"},el("div",{class:"r"},el("div",{class:"plate"},logo()),el("button",{type:"button",class:"txt lng",lang:ur?"en":"ur",text:t.o,onclick:function(){G.lang=ur?"en":"ur";guest()}})),hw)));
 app.appendChild(el("main",{class:"fig"},body));skyNow();
 function add(){for(var i=0;i<arguments.length;i++)if(arguments[i])body.appendChild(arguments[i])}
 if(CV&&CV.s==="load"){head(el("p",{class:"lead",role:"status",text:ct.w}));add(el("div",{class:"bones","aria-hidden":"true"},[1,2,3,4].map(function(){return el("i")})));return}
 if(CV&&CV.s==="bad"){head(el("p",{class:"lead",role:"alert",text:ct.bad}));add(el("button",{type:"button",class:"btn",text:ct.r,onclick:function(){ask();guest()}}));return}
 if(CV&&CV.s==="closed"){head(el("h1",{text:ct.endh}),el("p",{class:"lead",role:"alert",text:ct.end}),tower(6,6,1,"big"));add(el("a",{class:"btn wa",target:"_blank",rel:"noopener",href:wa(CONFIG.WHATSAPP,"")},icon("chat"),ct.ask));return}
 function isIn(d){return!!(CV.files||{})[d.id]||CV.received.toLowerCase().indexOf(d.en.toLowerCase()+" (")>-1}
 var who=CV&&[CV.banker,CV.bank,CV.branch].join(", "),num=CV?mobile(CV.phone):"";
 if(CV){
  if(CV.business)G.v.b=CV.business;
  var L=docs({v:{form:CV.form.indexOf("Other")===0?"Other":CV.form,fs:CV.fs,fsPrev:CV.fsPrev,existing:CV.existing}}).filter(function(d){return d.id!=="fig"});L.push({id:"other",en:ct.other,ur:ct.other,enh:"",urh:""});
  var in0=L.filter(function(d){return d.id!=="other"&&isIn(d)}).length,tw=tower(L.length-1,G.n===undefined?in0:Math.min(G.n,in0),hash(id),"big");
  head(el("h1",{},ct.h,el("bdi",{text:CV.business})),el("p",{class:"lead"},el("bdi",{text:who}),ct.by),tw);if(G.n!==undefined&&in0>G.n)requestAnimationFrame(function(){requestAnimationFrame(function(){lights(tw,in0);if(in0===L.length-1)lanterns(tw);else buzz(8)})});G.n=in0;
  add(   el("ul",{class:"docs up"},L.map(function(d){var n=(CV.files||{})[d.id],got=isIn(d),note=el("span",{class:"fn"+(got?" fine":""),role:"status",text:got?ct.sent+(n?" ("+n+")":""):""}),inp=el("input",{type:"file",multiple:true,accept:ACC,tabindex:"-1","aria-hidden":"true",class:"fi"}),b=el("button",{type:"button",class:"btn slim"+(got?" sec":""),"aria-label":(got?ct.more:ct.up)+": "+(ur?d.ur:d.en),onclick:function(){inp.click()}},got?ct.more:ct.up);
    inp.onchange=async function(){if(!inp.files.length)return;b.disabled=true;var bad=0,f=await sendFiles({id:id,t:tk},d.id,inp.files,function(t,e){bad=e||bad;note.className="fn"+(e?" now":"");note.textContent=t});b.disabled=false;inp.value="";if(f){CV.files=f;if(!bad)guest()}};
    return el("li",{class:"ur0"},el("span",{},el("b",{text:ur?d.ur:d.en}),(ur?d.urh:d.enh)&&el("small",{text:ur?d.urh:d.enh}),note),b,inp)})),
   el("h2",{style:"margin-top:34px;font-size:23px",text:t.h}),el("p",{class:"lead",text:t.s}))}
 var g=el("div",{class:"grid"}),nm=el("input",{class:"in nm",id:"gb",maxlength:120,autocomplete:"organization"});nm.value=G.v.b||"";nm.oninput=function(){G.v.b=nm.value;er.hidden=true};
 g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:"gb",text:t.b}),nm));
 var ys=["June "+FY,"June "+(FY-1),"December "+(Y-1),"December "+(Y-2)],sel=el("select",{class:"in",id:"gy"},ys.map(function(y){return el("option",{text:y,value:y})}));sel.value=G.v.y||(G.v.y=ys[0]);sel.onchange=function(){G.v.y=sel.value};
 g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:"gy",text:t.y}),sel));
 t.f.forEach(function(l,i){var k="g"+i,inp=el("input",{class:"in",id:k,inputmode:"numeric",maxlength:17,autocomplete:"off"}),w=el("b");
  function wd(){w.textContent=G.v[i]>=1e5?"PKR "+words(G.v[i]):""}
  inp.value=G.v[i]?commas(G.v[i]):"";inp.oninput=function(){var d=digits(inp.value).slice(0,13);inp.value=d?commas(+d):"";G.v[i]=d?+d:"";wd();er.hidden=true};wd();
  g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:k},l,i===2&&el("span",{class:"opt",text:" ("+t.hint+")"})),el("div",{class:"aff pkr"},el("span",{class:"u",text:"PKR"}),inp),el("div",{class:"under"},w)))});
 var er=el("p",{class:"err",role:"alert",hidden:true,text:t.e});
 function msg(){return"*"+(G.v.b||"").trim()+"*\n"+T.en.y+": "+G.v.y+(id?"\nReference: "+id:"")+"\n\n"+T.en.f.map(function(l,i){return l+": "+(G.v[i]===undefined||G.v[i]===""?"not given":pkr(G.v[i]))}).join("\n")}
 function a(n,cls,l){return el("a",{class:"btn "+cls,target:"_blank",rel:"noopener",href:"https://wa.me/",onclick:function(e){if(!(G.v.b||"").trim()||![0,1,2,3,4,5].some(function(i){return G.v[i]>0})){e.preventDefault();er.hidden=false;return}this.href=wa(n,msg())}},icon("chat"),l)}
 if(!CV){head(el("h1",{text:t.h}),el("p",{class:"lead",text:t.s}));add(g,er,el("div",{class:"stack"},a("","",t.go),a(CONFIG.WHATSAPP,"sec",t.ra)));return}
 var ok=el("p",{class:"fine",role:"status",style:"margin-top:10px",text:CV.fig?ct.done:""});
 add(g,er,ok,el("div",{class:"stack"},el("button",{type:"button",class:"btn",text:ct.send,onclick:function(){var b=this;ok.textContent="";
   if(!(G.v.b||"").trim()||![0,1,2,3,4,5].some(function(i){return G.v[i]>0})){er.textContent=t.e;er.hidden=false;return}er.hidden=true;b.disabled=true;b.textContent=ct.w;b.appendChild(el("i",{class:"spin"}));
   post({action:"figures",id:id,t:tk,business:G.v.b,year:G.v.y,values:[0,1,2,3,4,5].map(function(i){return G.v[i]||""})}).then(function(){CV.fig=1;ok.textContent=ct.done},function(){er.textContent=ct.no;er.hidden=false}).then(function(){b.disabled=false;b.textContent=ct.send})}}),
   el("a",{class:"btn sec",target:"_blank",rel:"noopener",href:wa(num||CONFIG.WHATSAPP,""),text:ct.ask})),el("p",{class:"small",style:"margin-top:22px",text:ct.u}))}

/* ---------- which screen ---------- */
var started=false;
var SCREENS={add:function(p){addScreen(+p[1])},edit:function(p){addScreen(+p[2],p[1])},client:function(p){client(p[1])},share:sharePage,help:help,signin:signin,join:join,reset:reset,account:account};
function route(){
 var h=location.hash;if(/^#(c|figures)=/.test(h)){guest();return}
 var p=h.replace(/^#\/?/,"").split("/");app.textContent="";hooks=[];stepBox=null;navOn="";skyNow();document.documentElement.classList.remove("back");document.querySelectorAll("dialog").forEach(function(d){d.remove()});
 if(p[0]!=="add"&&p[0]!=="edit"&&p[0]!=="account")S=null;
 if(p[0]!=="edit"&&A.ed){A.ed=null;keep()}
 if(p[0]!=="join"&&p[0]!=="signin"&&p[0]!=="reset"&&after&&p[0]!=="add")after="";
 if(!CONFIG.FIREBASE&&/^(join|signin|reset|account)$/.test(p[0]))p=[""];
 if(A.uid&&/^(join|signin)$/.test(p[0]))p=[""];
 (has(SCREENS,p[0])?SCREENS[p[0]]:home)(p);
 nav.hidden=!navOn;var t=app.querySelector("h1");document.title=(p[0]?t&&t.textContent+" | ":"")+"R&A Consultants";
 if(started){window.scrollTo(0,0);var f=app.querySelector("[data-focus]");if(f)f.focus({preventScroll:true})}started=true}
window.addEventListener("hashchange",travel);last0=location.hash;
route();
(function(){var s=$("splash");if(!s)return;var seen;try{seen=sessionStorage.getItem("ra2_seen");sessionStorage.setItem("ra2_seen","1")}catch(e){}
 if(seen||/^#(c|figures)=/.test(location.hash))s.remove();else setTimeout(function(){s.classList.add("go");setTimeout(function(){s.remove()},260)},Math.max(0,1000-performance.now()))})();
later(1500);poll();
if(A.uid)getAuth().then(function(){return auth.ready()}).then(function(u){
  if(!u||u.uid!==A.uid){store("ra2_last",null);lastEmail=A.email;A=load("")||blank();notice="Please sign in again to see your clients.";go("#/signin");return}
  return pull().then(function(){later(100)})}).catch(function(){});
/* A copy of the page is kept for bankers, so it opens without internet. Clients open their link once, so they are not asked to download it. */
if("serviceWorker"in navigator&&!/^#(c|figures)=/.test(location.hash))window.addEventListener("load",function(){setTimeout(function(){navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).catch(function(){})},2500)});
})();
