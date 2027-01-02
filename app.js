(function(){"use strict";
var BUILD="270102144034";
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
  {k:"contact",l:"Client\u2019s name",t:"text",half:1,e:"Enter the client\u2019s name"},
  {k:"clientPhone",l:"Client\u2019s WhatsApp number",t:"tel",half:1,e:"Enter the client\u2019s mobile number"},
  {k:"form",l:"Business form",t:"select",g:FORMS,e:"Choose the business form"},
  {k:"formOther",r:"Business form, detail",l:"What is the other business form?",t:"text",oth:1,e:"Enter the business form",show:function(){return v("form")==="Other"}},
  {k:"hasFs",l:"Any earlier financial statements?",t:"yn",half:1,e:"Choose Yes or No"},
  {k:"existing",r:"Existing financing",l:"Any existing financing?",t:"yn",half:1,e:"Choose Yes or No"}]},
 {name:"Sales and tax",f:[
  {k:"sector",l:"Sector",t:"combo",o:SECTORS,last:"Other",half:1,e:"Choose the sector"},
  {k:"years",l:"Years in business",t:"select",o:["Less than 1 year","1 to 2 years","3 to 5 years","6 to 10 years","More than 10 years"],half:1,e:"Choose the years in business"},
  {k:"sectorOther",r:"Sector, detail",l:"What is the other sector?",t:"text",oth:1,e:"Enter the sector",show:function(){return v("sector")==="Other"}},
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
  {k:"fs",l:"Financial statements available",t:"select",o:["Management accounts","Audited accounts"],half:1,e:"Choose what is available",show:hadFs},
  {k:"fsYear",l:"Latest year available",t:"select",o:[String(FY),String(FY-1),String(FY-2),"Older"],half:1,e:"Choose the year",show:hadFs},
  {k:"fsPrev",r:"Previous years available",l:"Previous years\u2019 statements available",t:"select",o:["None","1 previous year","2 previous years","3 or more"],half:1,e:"Choose what is available",show:hadFs}]},
 {name:"Your details",f:BANKER}];
function hadFs(){return v("hasFs")==="Yes"}
// Clients entered before this question existed answer it from what was chosen then.
function asked(x){if(!x.hasFs&&x.fs)x.hasFs=x.fs==="None yet"?"No":"Yes";return x}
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
var P={doc:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M8 13h8M8 17h5",chat:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",down:"M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5",plus:"M5 12h14M12 5v14",back:"m15 18-6-6 6-6",home:"M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z",help:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9.2 9.2a2.9 2.9 0 0 1 5.6 1c0 1.9-2.8 2.4-2.8 4.1M12 17.3v.1",ok:"m5 12.5 4.5 4.5L19 7.5",me:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4.5 20.5a7.5 7.5 0 0 1 15 0",share:"M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7",eye:"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z",fold:"m6 9 6 6 6-6",x:"M18 6 6 18M6 6l12 12",clip:"m21 11-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9",cam:"M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1ZM12 9.900a3.600 3.600 0 1 0 0 7.200 3.600 3.600 0 0 0 0-7.200Z",phone:"M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18.5h2"};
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
function count(n,w,many){return n+" "+(n===1?w:many||w+"s")}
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
 if(hit&&!/^#\/(add|edit|more|account)/.test(location.hash))route()});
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
 if(x.hasFs?x.hasFs==="Yes":x.fs&&x.fs!=="None yet"){var pr=FSP[x.fsPrev]||FSP[""];L.push({id:"fs",en:"Financial statements",enh:pr[0]+", audited or not audited",ur:"فنانشل اسٹیٹمنٹس",urh:pr[1]+"، آڈٹ شدہ یا بغیر آڈٹ"})}
 L.push({id:"fig",en:"One-page business figures",enh:"Sales, purchases, main expenses, stock, receivables and payables",ur:"ایک صفحے پر کاروباری اعداد",urh:"فروخت، خریداری، بڑے اخراجات، اسٹاک، وصولیاں اور واجبات"});
 var f=FORM[x.form],known=f&&x.form!=="Other";
 L.push({id:"reg",en:f?f[1]:"Business registration proof",enh:known?"Proof of business registration":"Any document that shows the business is registered",ur:f?f[2]:"کاروبار کی رجسٹریشن کا ثبوت",urh:known?"کاروبار کی رجسٹریشن کا ثبوت":"کوئی بھی دستاویز جس سے رجسٹریشن ظاہر ہو",need:f?f[3]:[]});
 if(x.existing==="Yes")L.push({id:"fac",en:"Facility letter with repayment schedule",enh:"For each existing financing",ur:"فیسیلٹی لیٹر اور ادائیگی کا شیڈول",urh:"ہر موجودہ فنانسنگ کے لیے"});
 return L}
function pending(c){return docs(c).filter(function(d){return!c.tick[d.id]})}
// What can still be asked for: not the documents the client has said they do not have.
function toAsk(c){return pending(c).filter(function(d){return!(c.none||{})[d.id]})}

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
 if(o.ntnStatus!=="Available")o.ntn="";if(x.hasFs==="No")o.fs="None yet";else if(!o.fs&&x.hasFs)o.fs="Available";if(o.fs==="None yet")o.fsYear=o.fsPrev="";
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
  for(i in j.none||{}){c=me.list[i];if(c&&JSON.stringify(c.none||{})!==JSON.stringify(j.none[i])){c.none=j.none[i];c.at=Date.now();c.c=0;hit=1}}
  for(i in j.figures||{}){c=me.list[i];if(c&&!c.tick.fig){c.tick.fig=iso(new Date());c.at=Date.now();c.s=0;c.c=0;hit=1}}
  if(hit&&A===me){keep();later(500);paint("status")}},function(){polled=0})}
var hooks=[];
/* Files that have reached R&A Consultants: count them and tick the document. */
function gotFiles(c,f){if(!c)return 0;var hit=JSON.stringify(c.files||{})!==JSON.stringify(f)?1:0;c.files=f;for(var k in f){if(k!=="other"&&k!=="mix"&&!c.tick[k]){c.tick[k]=iso(new Date());c.s=0;hit=1}}if(hit){c.at=Date.now();c.c=0}return hit}
var MAXF=10*1048576;
function b64(b){return new Promise(function(ok,no){var r=new FileReader();r.onload=function(){ok(String(r.result).split(",")[1]||"")};r.onerror=no;r.readAsDataURL(b)})}
async function ready(f){ // photos are made smaller, other files go as they are
 if(/^image\//.test(f.type)||/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)){var m;try{m=await createImageBitmap(f,{imageOrientation:"from-image"})}catch(e){throw"photo"}
  var k=Math.min(1,2200/Math.max(m.width,m.height)),v=document.createElement("canvas");v.width=Math.round(m.width*k);v.height=Math.round(m.height*k);var x=v.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,v.width,v.height);x.drawImage(m,0,0,v.width,v.height);
  return b64(await new Promise(function(o){v.toBlob(o,"image/jpeg",.85)}))}
 if(!/\.(pdf|xlsx?|docx)$/i.test(f.name))throw"type";if(f.size>MAXF)throw"big";if(!f.size)throw"type";return b64(f)}
var FERR={photo:"This photo could not be read. Take a screenshot of it, or send a PDF.",type:"Send a PDF, photo, Excel or Word file.",macro:"This Excel file has macros in it. Save it as a normal Excel file or a PDF, then send that.",locked:"This Excel file has a password. Save it without the password, or send a PDF.",big:"This file is over 10 MB. Send a smaller one.",many:"This client already has 40 files. Send the rest on WhatsApp.",closed:"This request is finished, so nothing more can be sent here. Please message your banker.",busy:"Too many files right now. Try again in a few minutes."};
// The client's page sends everything together. One file failing does not stop the others, and what failed can be sent again.
async function sendAll(auth,doc,list,tell){
 var left=[],n=0,files=null,lost=0;for(var i=0;i<list.length;i++){tell(i+1,list.length);
  try{files=(await post(Object.assign({action:"file"},auth,{doc:doc,name:list[i].name,data:await ready(list[i])}),18e4)).files;n++;lost=0}
  catch(e){var w=typeof e==="string"&&has(FERR,e)?e:"net";left.push({f:list[i],why:w});lost=w==="net"?lost+1:0;
   if(w==="closed"||w==="many"||w==="busy"||lost>1){for(i++;i<list.length;i++)left.push({f:list[i],why:w})}}}
 return{n:n,left:left,files:files}}
async function sendFiles(auth,doc,files,tell){
 var L=[].slice.call(files),last=null;for(var i=0;i<L.length;i++){tell("Sending "+(L.length>1?i+1+" of "+L.length:"")+"\u2026");
  try{last=(await post(Object.assign({action:"file"},auth,{doc:doc,name:L[i].name,data:await ready(L[i])}),18e4)).files}catch(e){tell(L[i].name+": "+(FERR[e]||"Not sent. Check your internet and try again."),true);return last}}
 tell("");return last}
function paint(w){hooks.forEach(function(h){h(w)})}

/* ---------- messages ---------- */
function figLink(c){return c.ct?SITE+"#c="+c.id+"."+c.ct+(c.lang==="ur"?"&l=ur":""):SITE+"#figures="+c.id+"&b="+encodeURIComponent(c.v.business.trim().slice(0,60))}
function wa(num,t){return"https://wa.me/"+(num||"")+"?text="+encodeURIComponent(t)}
function message(c){
 var L=toAsk(c),x=c.v,b=x.business.trim(),n=(x.contact||"").trim(),first=!c.sent,late=days(c.due)<0,fig=L.length?figLink(c):"",sig=x.bankerName.trim()+"\n"+x.bank.trim()+", "+x.branch.trim(),d=when(c.due);
 if(c.lang==="ur")return"السلام علیکم"+(n?" "+n:"")+"،\n\n"+(first?"*"+b+"* کے فنانشل اسٹیٹمنٹس کی تیاری کے لیے یہ دستاویزات درکار ہیں:":"یاد دہانی: *"+b+"* کے فنانشل اسٹیٹمنٹس کے لیے یہ دستاویزات باقی ہیں:")+"\n\n"+L.map(function(q,i){return(i+1)+". *"+q.ur+"*\n"+q.urh}).join("\n\n")+(fig?"\n\nدستاویزات یہاں اپ لوڈ کریں، یا واٹس ایپ پر بھیج دیں:\n"+fig:"")+"\n\n"+(late?"براہِ کرم جلد از جلد بھیج دیں۔":"براہِ کرم "+UD[d.getDay()]+" "+d.getDate()+" "+UM[d.getMonth()]+" تک بھیج دیں۔")+"\n\nشکریہ\n"+sig;
 return"Assalam o Alaikum"+(n?" "+n:"")+",\n\n"+(first?"To prepare the financial statements of *"+b+"*, please send me these documents:":"A reminder: these documents are still pending for the financial statements of *"+b+"*:")+"\n\n"+L.map(function(q,i){return(i+1)+". *"+q.en+"*\n"+q.enh}).join("\n\n")+(fig?"\n\nUpload them here, or send them on WhatsApp:\n"+fig:"")+"\n\n"+(late?"Please send them as soon as you can.":"Please send them by "+nice(c.due)+".")+"\n\nThank you\n"+sig}
function remindBtn(c,label,cls){
 var a=el("a",{class:"btn "+(cls||""),target:"_blank",rel:"noopener",href:"#"},icon("chat"),label);
 a.setAttribute("aria-label",(c.sent?"Remind ":"Send the document list to ")+c.v.business+" on WhatsApp");
 function link(){a.href=wa(mobile(c.v.clientPhone),message(c))}link();
 function log(){var t=iso(new Date());setTimeout(function(){if(c.sent)c.remind=t;else c.sent=t;touch(c);paint("status")},400)}
 if(c.sent&&(c.remind||c.sent)===iso(new Date()))a.classList.add("did");
 function sure(e,h,p){e.preventDefault();dialog(h,p,null,[["Send it anyway",function(){window.open(a.href,"_blank","noopener");log()},"sec"],["Leave it for today"]])}
 a.onclick=function(e){link();var m=(c.files||{}).mix;
  if(m){sure(e,"R&A Consultants is sorting photos","This client sent "+count(m,"photo or file","photos or files")+". What is on your list may already be among them.");return}
  if((c.remind||c.sent)===iso(new Date())){sure(e,"Already sent today","You messaged "+(x0(c)||"this client")+" today. Too many reminders can annoy a client.");return}log()};return a}
function x0(c){return(c.v.contact||"").trim()}
function dueText(c){var n=days(c.due);return n<0?"Was due "+nice(c.due):n===0?"Due today":n===1?"Due tomorrow":"Due "+nice(c.due)}
var WITH={"New":"Sent to R&A Consultants","Contacted":"R&A Consultants has been in touch","Documents received":"R&A Consultants has the documents","In progress":"Financial statements in progress","Completed":"Financial statements completed","Closed":"Closed"};
function stage(c){return c.ref==="yes"||c.status&&c.status!=="New"?WITH[c.status||"New"]||c.status:""}
function finished(c){return c.status==="Closed"||c.status==="Completed"}
function usWa(){var m=A.me;return wa(CONFIG.WHATSAPP,"Assalam o Alaikum"+(m.bankerName?", this is "+m.bankerName.trim()+", "+m.bank.trim()+", "+m.branch.trim()+".":"."))}
function dialog(h,p,body,acts){
 var d=el("dialog",{"aria-labelledby":"dh"},el("h2",{id:"dh",text:h}),p&&el("p",{text:p}),body,el("div",{class:"stack"},acts.map(function(a){return el("button",{type:"button",class:"btn "+(a[2]||""),text:a[0],onclick:function(){if(a[1]&&a[1]()===false)return;d.close()}})})));
 d.onclose=function(){d.remove()};document.body.appendChild(d);d.showModal();recede(d);return d}
var SHARE="I use this to list and follow up client documents for financial statements. It writes the WhatsApp reminders for you:\n"+SITE,SHAREU="فنانشل اسٹیٹمنٹس کے لیے کلائنٹ کی دستاویزات منگوانے کا آسان طریقہ۔ واٹس ایپ پیغام اور یاد دہانی یہ خود لکھ دیتا ہے:\n"+SITE;
function shareText(){return LANG==="ur"?SHAREU:SHARE}

/* ---------- send a client to R&A Consultants ---------- */
var refering={};
function askRefer(c){if(!detailed(c)){go("#/more/"+c.id+"/1");return}dialog("Get the financials prepared","Send "+c.v.business.trim()+" to R&A Consultants. We will contact you shortly.",null,[["Send",function(){refer(c)}],["Not now",null,"sec"]])}
async function refer(c){
 if(refering[c.id])return;refering[c.id]=1;c.ref="wait";keep();go("#/client/"+c.id);paint("status");
 try{for(var n=0;!c.s&&n<3;n++){if(busy)await new Promise(function(r){var k=0,t=setInterval(function(){if(!busy||++k>120){clearInterval(t);r()}},250)});if(!c.s)await flush()}
  if(!c.s)throw 0;await post({action:"refer",id:c.id,key:c.key,bankerPhone:c.v.bankerPhone,business:c.v.business});c.ref="yes"}catch(e){c.ref="fail"}
 delete refering[c.id];c.at=Date.now();c.c=0;keep();later(300);paint("status")}
Object.keys(A.list).forEach(function(i){if(A.list[i].ref==="wait")A.list[i].ref="fail"});
/* ---------- English or Urdu for the banker's screens ---------- */
// Everything is written once, in English. When Urdu is on, each piece of text is changed as it appears on the screen.
// What is saved, and what goes to the Google Sheet, stays in English. Names and words typed by people are never changed.
var LANG=read("lang_ui")||(/^ur/i.test(navigator.language||"")?"ur":"en");
var U={
"Home":"ہوم","Main":"مرکزی مینو","Add client":"نیا کلائنٹ","Share":"شیئر","Help":"مدد","Main":"مینو","This page":"یہ صفحہ","My clients":"میرے کلائنٹس","WhatsApp us":"ہمیں واٹس ایپ کریں","WhatsApp":"واٹس ایپ",
"R&A Consultants, taxation and accounting services":"R&A Consultants، ٹیکس اور اکاؤنٹنگ خدمات","Back to the start":"شروع پر واپس","Loading":"انتظار کریں",
// first visit
"Get client documents in on time":"کلائنٹ کی دستاویزات وقت پر حاصل کریں","Add a client, send the document list on WhatsApp, and see what has arrived.":"کلائنٹ شامل کریں، دستاویزات کی فہرست واٹس ایپ پر بھیجیں، اور دیکھیں کیا کیا موصول ہو گیا۔",
"Continue adding your client":"کلائنٹ کا اندراج جاری رکھیں","Add your first client":"پہلا کلائنٹ شامل کریں","6 short answers. No account needed.":"صرف 6 مختصر جواب۔ اکاؤنٹ کی ضرورت نہیں۔","Sign in":"سائن ان کریں",
"R&A Consultants prepares financial statements for bank submission. Other bankers cannot see the clients you add.":"R&A Consultants بینک میں جمع کروانے کے لیے فنانشل اسٹیٹمنٹس تیار کرتا ہے۔ آپ کے کلائنٹس کوئی دوسرا بینکر نہیں دیکھ سکتا۔","How it works":"طریقہ کار",
// home
"Assalamualaikum":"السلام علیکم","Assalamualaikum,":"السلام علیکم،","Your account":"آپ کا اکاؤنٹ","Active clients":"موجودہ کلائنٹس","Documents pending":"باقی دستاویزات","No active clients right now.":"اس وقت کوئی کلائنٹ موجود نہیں۔","Your clients will show here, with the documents still pending.":"آپ کے کلائنٹس اور ان کی باقی دستاویزات یہاں نظر آئیں گی۔","Add a client":"کلائنٹ شامل کریں","Not finished yet":"اندراج ابھی مکمل نہیں","Continue":"جاری رکھیں",
"Remind":"یاد دہانی","Send list":"فہرست بھیجیں","All documents received":"تمام دستاویزات موصول ہو گئیں","Get financials prepared":"اسٹیٹمنٹس تیار کروائیں","Due today":"آج آخری تاریخ ہے","Due tomorrow":"کل آخری تاریخ ہے",
"Shared computer?":"کمپیوٹر مشترکہ ہے؟ کام ختم کر کے","Clear this device":"اس ڈیوائس سے سب ہٹا دیں","when you finish.":"۔",
"Create an account to keep this client":"یہ کلائنٹ محفوظ رکھنے کے لیے اکاؤنٹ بنائیں","Create an account to keep these clients":"یہ کلائنٹس محفوظ رکھنے کے لیے اکاؤنٹ بنائیں","Right now your list opens on this device only. With an account, it opens on any phone or computer.":"ابھی آپ کی فہرست صرف اسی ڈیوائس پر کھلتی ہے۔ اکاؤنٹ بنانے سے ہر فون اور کمپیوٹر پر کھلے گی۔","Create an account":"اکاؤنٹ بنائیں","Create account":"اکاؤنٹ بنائیں",
"Clear this device?":"اس ڈیوائس سے سب ہٹا دیں؟","Your client list and details are removed from this device.":"آپ کے کلائنٹس کی فہرست اور تفصیلات اس ڈیوائس سے ہٹ جائیں گی۔","They stay in your account.":"آپ کے اکاؤنٹ میں یہ موجود رہیں گی۔","Without an account you cannot get the list back.":"اکاؤنٹ کے بغیر یہ فہرست واپس نہیں مل سکتی۔","Some changes have not been saved yet and will be lost.":"کچھ تبدیلیاں ابھی محفوظ نہیں ہوئیں، وہ ضائع ہو جائیں گی۔","Keep it":"رہنے دیں","This device is clear":"ڈیوائس سے سب ہٹ گیا","You were signed out after 30 minutes without use.":"30 منٹ استعمال نہ ہونے پر آپ کو سائن آؤٹ کر دیا گیا۔",
// sending to the client
"Send it anyway":"پھر بھی بھیجیں","Leave it for today":"آج رہنے دیں","R&A Consultants is sorting photos":"R&A Consultants تصویریں ترتیب دے رہا ہے","Already sent today":"آج پیغام بھیجا جا چکا ہے","Send the list on WhatsApp":"فہرست واٹس ایپ پر بھیجیں","Message language":"پیغام کی زبان",
"Sent to R&A Consultants":"R&A Consultants کو بھیج دیا گیا","R&A Consultants has been in touch":"R&A Consultants رابطہ کر چکا ہے","R&A Consultants has the documents":"دستاویزات R&A Consultants کے پاس ہیں","Financial statements in progress":"فنانشل اسٹیٹمنٹس تیار ہو رہے ہیں","Financial statements completed":"فنانشل اسٹیٹمنٹس مکمل ہو گئے","Closed":"بند",
// one client
"Documents due":"دستاویزات کی آخری تاریخ:","Change":"تبدیل کریں","Change the due date":"آخری تاریخ تبدیل کریں","Saved":"محفوظ ہو گیا","Saving\u2026":"محفوظ ہو رہا ہے","Not saved yet. It will try again by itself.":"ابھی محفوظ نہیں ہوا۔ خود دوبارہ کوشش ہو گی۔","No internet. Kept on this device, and sent by itself when you are back online.":"انٹرنیٹ نہیں ہے۔ معلومات اسی ڈیوائس پر محفوظ ہیں، انٹرنیٹ آتے ہی خود چلی جائیں گی۔","Try now":"ابھی کوشش کریں",
"We will contact you shortly.":"ہم جلد آپ سے رابطہ کریں گے۔","Keep collecting the pending documents.":"باقی دستاویزات جمع کرتے رہیں۔","Message us about this client":"اس کلائنٹ کے بارے میں پیغام بھیجیں","Add next client":"اگلا کلائنٹ شامل کریں","Share with a colleague":"ساتھی کو بھیجیں","Not sent yet":"ابھی نہیں بھیجا گیا","The request did not reach us. Try again, or tell us on WhatsApp.":"آپ کی درخواست ہم تک نہیں پہنچی۔ دوبارہ کوشش کریں، یا واٹس ایپ پر بتائیں۔","Try again":"دوبارہ کوشش کریں","Tell us on WhatsApp":"واٹس ایپ پر بتائیں",
"Sending\u2026":"بھیجا جا رہا ہے","Get the financials prepared":"فنانشل اسٹیٹمنٹس تیار کروائیں","Documents due by":"دستاویزات کی آخری تاریخ","Due date":"آخری تاریخ","Save":"محفوظ کریں","Cancel":"رہنے دیں","Choose today or a later date":"آج یا بعد کی تاریخ چنیں","Choose today or a later date.":"آج یا بعد کی تاریخ چنیں۔",
"Client does not have this":"کلائنٹ کے پاس یہ نہیں ہے","Pending":"باقی","Attach":"فائل لگائیں","Anything else":"کوئی اور دستاویز","another document":"کوئی اور دستاویز","Attach a file to send it to R&A Consultants, or tick a document you have on paper. The bank may ask for others.":"فائل لگائیں گے تو R&A Consultants کو پہنچ جائے گی۔ جو دستاویز کاغذ پر آپ کے پاس ہو، اس پر نشان لگا دیں۔ بینک مزید دستاویزات بھی مانگ سکتا ہے۔",
"Edit details":"تفصیلات بدلیں","Save as PDF":"PDF محفوظ کریں","Remove client":"کلائنٹ ہٹائیں","It leaves your list on every device. R&A Consultants keeps its own record.":"یہ کلائنٹ ہر ڈیوائس پر آپ کی فہرست سے ہٹ جائے گا۔ R&A Consultants کے پاس اپنا ریکارڈ رہے گا۔","Remove":"ہٹائیں","Client removed":"کلائنٹ ہٹا دیا گیا","Not now":"ابھی نہیں","Send":"بھیجیں",
"Not sent. Check your internet and try again.":"فائل نہیں گئی۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔",
// documents
"Bank statements":"بینک اسٹیٹمنٹس","All business accounts, last 2 years, or since opening":"تمام کاروباری اکاؤنٹس، پچھلے 2 سال، یا اکاؤنٹ کھلنے سے اب تک","Income tax returns":"انکم ٹیکس ریٹرنز","Last 3 years, or the years available":"پچھلے 3 سال، یا جتنے سال کے موجود ہوں","Financial statements":"فنانشل اسٹیٹمنٹس","One-page business figures":"ایک صفحے پر کاروباری اعداد","Sales, purchases, main expenses, stock, receivables and payables":"فروخت، خریداری، بڑے اخراجات، اسٹاک، وصولیاں اور واجبات","Business registration proof":"کاروبار کی رجسٹریشن کا ثبوت","Proof of business registration":"کاروبار کی رجسٹریشن کا ثبوت","Any document that shows the business is registered":"کوئی بھی دستاویز جس سے رجسٹریشن ظاہر ہو","Facility letter with repayment schedule":"فیسیلٹی لیٹر اور ادائیگی کا شیڈول","For each existing financing":"ہر موجودہ فنانسنگ کے لیے",
// questions
"New client":"نیا کلائنٹ","The client":"کلائنٹ","Sales and tax":"فروخت اور ٹیکس","The financing":"فنانسنگ","Your details":"آپ کی تفصیلات","Your name":"آپ کا نام","Bank":"بینک","Branch":"برانچ","City":"شہر","Your contact number":"آپ کا رابطہ نمبر",
"Enter your name":"اپنا نام لکھیں","Choose or type your bank":"اپنا بینک چنیں یا لکھیں","Enter your branch":"اپنی برانچ لکھیں","Choose or type your city":"اپنا شہر چنیں یا لکھیں","Enter your contact number":"اپنا رابطہ نمبر لکھیں",
"Business name":"کاروبار کا نام","Client\u2019s name":"کلائنٹ کا نام","Client\u2019s WhatsApp number":"کلائنٹ کا واٹس ایپ نمبر","Business form":"کاروبار کی قسم","What is the other business form?":"کاروبار کی دوسری قسم کیا ہے؟","Any earlier financial statements?":"کیا پہلے کے فنانشل اسٹیٹمنٹس موجود ہیں؟","Any existing financing?":"کیا پہلے سے کوئی فنانسنگ ہے؟","Yes":"ہاں","No":"نہیں",
"Enter the business name":"کاروبار کا نام لکھیں","Enter the client\u2019s name":"کلائنٹ کا نام لکھیں","Enter the client\u2019s mobile number":"کلائنٹ کا موبائل نمبر لکھیں","Choose the business form":"کاروبار کی قسم چنیں","Enter the business form":"کاروبار کی قسم لکھیں","Choose Yes or No":"ہاں یا نہیں چنیں",
"Sector":"شعبہ","Years in business":"کاروبار کو کتنے سال ہوئے","What is the other sector?":"دوسرا شعبہ کون سا ہے؟","Annual turnover":"سالانہ فروخت","Gross profit margin":"مجموعی منافع (Gross margin)","Net profit margin":"خالص منافع (Net margin)","NTN number":"NTN نمبر","Registered for sales tax?":"کیا سیلز ٹیکس میں رجسٹرڈ ہیں؟","Registered with":"کہاں رجسٹرڈ ہیں","Registration papers the client already has":"رجسٹریشن کے جو کاغذات کلائنٹ کے پاس ہیں",
"Choose the sector":"شعبہ چنیں","Choose the years in business":"سال چنیں","Enter the sector":"شعبہ لکھیں","Enter the annual turnover":"سالانہ فروخت لکھیں","Enter the margin, or tick Not sure":"منافع لکھیں، یا معلوم نہیں پر نشان لگائیں","Choose the NTN status":"NTN کی صورتحال چنیں","Enter the NTN":"NTN لکھیں","Tick at least one":"کم از کم ایک پر نشان لگائیں",
"What is the financing for?":"فنانسنگ کس کام کے لیے ہے؟","What is the other purpose?":"دوسرا مقصد کیا ہے؟","Tenor":"مدت","Financing required":"کتنی فنانسنگ چاہیے","Security":"سیکیورٹی","(choose all that apply)":"(جو جو ہو سب چنیں)","(optional)":"(اختیاری)","What is the other security?":"دوسری سیکیورٹی کیا ہے؟","Financial statements available":"کون سے فنانشل اسٹیٹمنٹس موجود ہیں","Latest year available":"تازہ ترین سال","Previous years\u2019 statements available":"پچھلے سالوں کے اسٹیٹمنٹس",
"Choose the purpose":"مقصد چنیں","Enter the purpose":"مقصد لکھیں","Choose the tenor":"مدت چنیں","Enter the amount required":"رقم لکھیں","Choose at least one":"کم از کم ایک چنیں","Enter the security":"سیکیورٹی لکھیں","Choose what is available":"جو موجود ہے وہ چنیں","Choose the year":"سال چنیں",
"Type":"قسم","What is the other type?":"دوسری قسم کیا ہے؟","Outstanding amount":"باقی رقم","Monthly payment":"ماہانہ ادائیگی","Remaining tenor":"باقی مدت","Choose or type the bank":"بینک چنیں یا لکھیں","Choose the type":"قسم چنیں","Enter the type":"قسم لکھیں","Enter the amount, or tick Not sure":"رقم لکھیں، یا معلوم نہیں پر نشان لگائیں","Enter the payment, or tick Not sure":"ادائیگی لکھیں، یا معلوم نہیں پر نشان لگائیں","Choose the remaining tenor":"باقی مدت چنیں",
"Choose":"چنیں","choose":"چنیں","Not sure":"معلوم نہیں","not sure":"معلوم نہیں","Search":"تلاش کریں","Search or type another":"تلاش کریں یا خود لکھیں","Nothing matches.":"کوئی نتیجہ نہیں ملا۔","Close":"بند کریں",
"Enter a mobile number like 0300 1234567":"موبائل نمبر ایسے لکھیں: 0300\u00a01234567","Enter a number like 0300 1234567":"نمبر ایسے لکھیں: 0300\u00a01234567","Please explain in a word or two.":"ایک دو لفظوں میں وضاحت کریں۔","This looks like a CNIC. Choose \u201cSame as owner\u2019s CNIC\u201d instead.":"یہ شناختی کارڈ نمبر لگتا ہے۔ اس کی جگہ \u201cمالک کے CNIC والا\u201d چنیں۔","Enter an NTN like 1234567-8":"NTN ایسے لکھیں: \u20661234567-8\u2069","Please check this figure.":"یہ عدد دوبارہ دیکھ لیں۔","Net is usually below gross.":"خالص منافع عام طور پر مجموعی منافع سے کم ہوتا ہے۔",
// moving through the form
"Edit client":"کلائنٹ کی تفصیلات","Back to the client":"کلائنٹ پر واپس","Start again":"نئے سرے سے","Start again?":"نئے سرے سے شروع کریں؟","This clears what you have entered for this client.":"اس کلائنٹ کے لیے جو لکھا ہے وہ مٹ جائے گا۔","Clear and start again":"مٹا کر نئے سرے سے شروع کریں","Two short steps, then we prepare the statements.":"دو مختصر مرحلے، پھر ہم اسٹیٹمنٹس تیار کریں گے۔","Documents to collect":"یہ دستاویزات چاہئیں","Next":"آگے","Save changes":"تبدیلیاں محفوظ کریں","Send to R&A Consultants":"R&A Consultants کو بھیجیں","Get the list":"فہرست حاصل کریں","Turnover":"سالانہ فروخت","Financing":"فنانسنگ","Client so far":"اب تک کی تفصیلات","Changes saved":"تبدیلیاں محفوظ ہو گئیں",
"Total monthly payments":"کل ماہانہ ادائیگی","Choose the type for at least one facility. They cannot all be Other.":"کم از کم ایک فیسیلٹی کی قسم چنیں۔ سب \u201cدیگر\u201d نہیں ہو سکتیں۔","Add another facility":"ایک اور فیسیلٹی شامل کریں","Edit":"بدلیں","Existing financing":"موجودہ فنانسنگ","payment not sure":"ادائیگی معلوم نہیں",
"Change your details":"اپنی تفصیلات تبدیل کریں","Tick this box to continue":"آگے بڑھنے کے لیے یہاں نشان لگائیں","My client has agreed to share these details with R&A Consultants for the preparation of financial statements.":"میرے کلائنٹ نے فنانشل اسٹیٹمنٹس کی تیاری کے لیے یہ تفصیلات R&A Consultants کو دینے کی اجازت دے دی ہے۔",
"Already in your list":"یہ کلائنٹ پہلے سے موجود ہے","Open this client":"یہ کلائنٹ کھولیں","Add it again":"دوبارہ شامل کریں","Is this right?":"کیا یہ درست ہے؟","Yes, it is right":"ہاں، درست ہے","Change it":"تبدیل کریں",
// answers
"Owner or partners":"مالک یا پارٹنرز","Companies":"کمپنیاں","Not-for-profit and others":"غیر منافع بخش اور دیگر","Sole proprietorship":"واحد ملکیت (Sole proprietorship)","Partnership (registered)":"پارٹنرشپ (رجسٹرڈ)","Partnership (not registered)":"پارٹنرشپ (غیر رجسٹرڈ)","AOP or joint venture":"AOP یا جوائنٹ وینچر","Limited liability partnership (LLP)":"لمیٹڈ لائبلٹی پارٹنرشپ (LLP)","Single member company (SMC)":"سنگل ممبر کمپنی (SMC)","Private limited company":"پرائیویٹ لمیٹڈ کمپنی","Public limited company (unlisted)":"پبلک لمیٹڈ کمپنی (غیر لسٹڈ)","Public limited company (listed)":"پبلک لمیٹڈ کمپنی (لسٹڈ)","Company limited by guarantee":"گارنٹی کے ساتھ لمیٹڈ کمپنی","Unlimited company":"اَن لمیٹڈ کمپنی","Branch of a foreign company":"غیر ملکی کمپنی کی برانچ","Section 42 company (not-for-profit)":"سیکشن 42 کمپنی (غیر منافع بخش)","Trust":"ٹرسٹ","Society or NGO":"سوسائٹی یا NGO","Cooperative society":"کوآپریٹو سوسائٹی","Other":"دیگر",
"Incorporation certificate":"انکارپوریشن سرٹیفکیٹ","Memorandum and Articles":"میمورنڈم اور آرٹیکلز","Latest SECP filing":"SECP کی تازہ ترین فائلنگ","Proprietorship declaration":"ملکیت کا اقرارنامہ","Partnership deed":"پارٹنرشپ ڈیڈ","Firm registration certificate":"فرم رجسٹریشن سرٹیفکیٹ","AOP or joint venture agreement":"AOP یا جوائنٹ وینچر کا معاہدہ","LLP agreement":"LLP معاہدہ","SECP registration":"SECP رجسٹریشن","Board of Investment permission":"بورڈ آف انویسٹمنٹ کا اجازت نامہ","Section 42 licence":"سیکشن 42 لائسنس","Trust deed":"ٹرسٹ ڈیڈ","Trust registration":"ٹرسٹ رجسٹریشن","Registration certificate":"رجسٹریشن سرٹیفکیٹ","Constitution or rules":"آئین یا قواعد","By-laws":"بائی لاز","Registration document":"رجسٹریشن کی دستاویز","NTN certificate":"NTN سرٹیفکیٹ",
"Agriculture and livestock":"زراعت اور مویشی","Auto parts and vehicles":"آٹو پارٹس اور گاڑیاں","Chemicals and plastics":"کیمیکل اور پلاسٹک","Construction and real estate":"تعمیرات اور پراپرٹی","Education":"تعلیم","Engineering and metals":"انجینئرنگ اور دھاتیں","Food and beverages":"کھانے پینے کی اشیا","Fuel and CNG stations":"پیٹرول اور CNG اسٹیشن","Healthcare and pharmaceuticals":"صحت اور ادویات","Import and export":"درآمد اور برآمد","IT and software":"آئی ٹی اور سافٹ ویئر","Packaging and printing":"پیکجنگ اور پرنٹنگ","Professional services":"پیشہ ورانہ خدمات","Restaurants and hotels":"ریسٹورنٹ اور ہوٹل","Retail":"ریٹیل","Rice, flour and grain mills":"چاول، آٹا اور اناج کی ملیں","Textile and garments":"ٹیکسٹائل اور گارمنٹس","Transport and logistics":"ٹرانسپورٹ اور لاجسٹکس","Wholesale and distribution":"ہول سیل اور ڈسٹری بیوشن",
"Less than 1 year":"1 سال سے کم","1 to 2 years":"1 سے 2 سال","1 to 3 years":"1 سے 3 سال","3 to 5 years":"3 سے 5 سال","6 to 10 years":"6 سے 10 سال","More than 10 years":"10 سال سے زیادہ","Up to 6 months":"6 ماہ تک","1 year":"1 سال","2 years":"2 سال","3 years":"3 سال","4 years":"4 سال","5 years":"5 سال","6 to 7 years":"6 سے 7 سال","8 to 10 years":"8 سے 10 سال","More than 5 years":"5 سال سے زیادہ","Renewed every year":"ہر سال تجدید ہوتی ہے","Not decided":"ابھی طے نہیں",
"Available":"موجود ہے","Same as owner's CNIC":"مالک کے CNIC والا","Applied for":"درخواست دی ہوئی ہے","Not yet":"ابھی نہیں","Older":"اس سے پرانا","None":"کوئی نہیں","1 previous year":"پچھلا 1 سال","2 previous years":"پچھلے 2 سال","3 or more":"3 یا زیادہ","Management accounts":"مینجمنٹ اکاؤنٹس","Audited accounts":"آڈٹ شدہ اکاؤنٹس",
"Working capital":"ورکنگ کیپٹل","Stock or raw materials":"اسٹاک یا خام مال","Machinery or equipment":"مشینری یا آلات","Vehicles":"گاڑیاں","Property or premises":"پراپرٹی یا جگہ","Business expansion":"کاروبار بڑھانا","Import or export":"درآمد یا برآمد","Moving existing financing":"موجودہ فنانسنگ کی منتقلی",
"Residential property":"رہائشی پراپرٹی","Commercial property":"کمرشل پراپرٹی","Industrial property":"صنعتی پراپرٹی","Agricultural land":"زرعی زمین","Stock and receivables":"اسٹاک اور وصولیاں","Cash or deposits":"نقد یا ڈپازٹ","Personal guarantee":"ذاتی ضمانت",
"Running finance":"رننگ فنانس","Running Musharakah":"رننگ مشارکہ","Cash finance":"کیش فنانس","Term loan":"ٹرم لون","Murabaha":"مرابحہ","Musawamah":"مساومہ","Salam":"سلم","Istisna":"استصناع","Tijarah":"تجارہ","Diminishing Musharakah":"شرکت متناقصہ (Diminishing Musharakah)","Ijarah or lease":"اجارہ یا لیز","Vehicle finance":"گاڑی کی فنانسنگ","House finance":"ہاؤس فنانسنگ","Import or export finance":"درآمد یا برآمد کی فنانسنگ","Bill discounting":"بل ڈسکاؤنٹنگ","LC or guarantee":"LC یا گارنٹی","SBP refinance scheme":"SBP ری فنانس اسکیم",
"Karachi":"کراچی","Lahore":"لاہور","Islamabad":"اسلام آباد","Rawalpindi":"راولپنڈی","Faisalabad":"فیصل آباد","Multan":"ملتان","Peshawar":"پشاور","Quetta":"کوئٹہ","Hyderabad":"حیدرآباد","Sialkot":"سیالکوٹ","Gujranwala":"گوجرانوالہ","Gujrat":"گجرات","Bahawalpur":"بہاولپور","Sargodha":"سرگودھا","Sukkur":"سکھر","Larkana":"لاڑکانہ","Nawabshah":"نوابشاہ","Mirpurkhas":"میرپور خاص","Rahim Yar Khan":"رحیم یار خان","Sahiwal":"ساہیوال","Okara":"اوکاڑہ","Kasur":"قصور","Sheikhupura":"شیخوپورہ","Jhelum":"جہلم","Jhang":"جھنگ","Dera Ghazi Khan":"ڈیرہ غازی خان","Abbottabad":"ایبٹ آباد","Mardan":"مردان","Swat":"سوات","Mirpur (AJK)":"میرپور (آزاد کشمیر)","Muzaffarabad":"مظفرآباد","Gilgit":"گلگت","Gwadar":"گوادر",
// help and share
"Add a client, send the list, and follow what is still pending.":"کلائنٹ شامل کریں، فہرست بھیجیں، اور باقی دستاویزات پر نظر رکھیں۔","Add a client with 6 answers. The document list is made from them.":"6 جواب دے کر کلائنٹ شامل کریں۔ دستاویزات کی فہرست انہی سے بنتی ہے۔","Send the list on WhatsApp, in English or Urdu. The client opens the link and sends all the photos together.":"فہرست اردو یا انگریزی میں واٹس ایپ پر بھیجیں۔ کلائنٹ لنک کھول کر ساری تصویریں ایک ساتھ بھیج دیتا ہے۔","Attach files that reach you, or tick what you have on paper. Reminders name only what is still pending.":"جو فائلیں آپ کے پاس آئیں وہ لگا دیں، اور جو کاغذ پر ہوں ان پر نشان لگا دیں۔ یاد دہانی میں صرف باقی دستاویزات کا ذکر ہوتا ہے۔","Press \u201cGet the financials prepared\u201d. Two short steps the first time, and we will contact you shortly.":"\u201cفنانشل اسٹیٹمنٹس تیار کروائیں\u201d دبائیں۔ پہلی بار دو مختصر مرحلے ہیں، پھر ہم جلد آپ سے رابطہ کریں گے۔","WhatsApp 0334\u00a03832314":"واٹس ایپ: 0334\u00a03832314","Sign in or create an account":"سائن ان کریں یا اکاؤنٹ بنائیں","Keep your list on any phone or computer":"اپنی فہرست ہر فون اور کمپیوٹر پر رکھیں","Add to your home screen":"فون کی ہوم اسکرین پر رکھیں","Opens like an app":"ایپ کی طرح کھلے گا","iPhone: open this page in Safari, tap Share, then Add to Home Screen.":"آئی فون: یہ صفحہ Safari میں کھولیں، Share دبائیں، پھر Add to Home Screen چنیں۔","Android: open this page in Chrome, tap the three dots, then Add to Home screen.":"اینڈرائیڈ: یہ صفحہ Chrome میں کھولیں، تین نقطے دبائیں، پھر Add to Home screen چنیں۔","Removes your list from this phone or computer":"آپ کی فہرست اس فون یا کمپیوٹر سے ہٹ جائے گی",
"Who sees your clients":"آپ کے کلائنٹس کون دیکھ سکتا ہے","You and R&A Consultants. Each client\u2019s details, files, pending documents and due date are saved in our records so we can prepare the financial statements.":"آپ اور R&A Consultants۔ ہر کلائنٹ کی تفصیلات، فائلیں، باقی دستاویزات اور آخری تاریخ ہمارے ریکارڈ میں محفوظ ہوتی ہیں تاکہ ہم فنانشل اسٹیٹمنٹس تیار کر سکیں۔","Other bankers cannot see your list. A client leaves your list 60 days after the last change.":"دوسرے بینکر آپ کی فہرست نہیں دیکھ سکتے۔ آخری تبدیلی کے 60 دن بعد کلائنٹ آپ کی فہرست سے ہٹ جاتا ہے۔","To have a client\u2019s record deleted, message us on WhatsApp.":"کسی کلائنٹ کا ریکارڈ ختم کروانا ہو تو ہمیں واٹس ایپ کریں۔",
"They get this message with the link. Your clients are not shared.":"انہیں لنک کے ساتھ یہ پیغام ملے گا۔ آپ کے کلائنٹس ان سے شیئر نہیں ہوں گے۔","Share on WhatsApp":"واٹس ایپ پر بھیجیں","Share another way":"کسی اور طریقے سے بھیجیں","Copy the message":"پیغام کاپی کریں","Copied":"کاپی ہو گیا","Press and hold the message to copy it":"کاپی کرنے کے لیے پیغام کو دبا کر رکھیں",
// account
"That email or password is not right. Try again, or reset your password.":"ای میل یا پاس ورڈ درست نہیں۔ دوبارہ کوشش کریں، یا پاس ورڈ بدل لیں۔","This email already has an account. Sign in instead.":"اس ای میل کا اکاؤنٹ پہلے سے موجود ہے۔ سائن ان کریں۔","Please check the email address.":"ای میل دوبارہ دیکھ لیں۔","Choose a stronger password.":"اس سے مضبوط پاس ورڈ چنیں۔","Too many tries. Wait a few minutes, or reset your password.":"بہت زیادہ کوششیں ہو گئیں۔ چند منٹ انتظار کریں، یا پاس ورڈ بدل لیں۔","This browser blocked the Google window. Use your email and a password instead.":"اس براؤزر نے گوگل کی ونڈو روک دی۔ ای میل اور پاس ورڈ استعمال کریں۔","No connection. Check your internet and try again.":"رابطہ نہیں ہو سکا۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔","That did not work. Please try again.":"کام نہیں ہوا۔ دوبارہ کوشش کریں۔",
"Confirm your email":"اپنی ای میل کی تصدیق کریں","I have confirmed it":"میں نے تصدیق کر دی","Not confirmed yet. Open the link in the email first.":"ابھی تصدیق نہیں ہوئی۔ پہلے ای میل میں دیا گیا لنک کھولیں۔","Send the link again":"لنک دوبارہ بھیجیں","Sent. Check your inbox.":"لنک بھیج دیا گیا۔ اپنی ای میل دیکھیں۔","Check your spam folder too.":"اسپیم فولڈر بھی دیکھ لیں۔",
"Email":"ای میل","Password":"پاس ورڈ","Show password":"پاس ورڈ دکھائیں","Hide password":"پاس ورڈ چھپائیں","At least 8 characters. Do not use your bank password here.":"کم از کم 8 حروف۔ اپنے بینک کا پاس ورڈ یہاں استعمال نہ کریں۔","Please wait\u2026":"انتظار کریں","Continue with Google":"گوگل سے جاری رکھیں","See which clients still owe you documents.":"دیکھیں کن کلائنٹس کی دستاویزات باقی ہیں۔","Forgot password?":"پاس ورڈ بھول گئے؟","Enter your password.":"اپنا پاس ورڈ لکھیں۔","or":"یا","New here?":"نئے ہیں؟","Open your client list on any phone or computer.":"اپنے کلائنٹس کی فہرست ہر فون اور کمپیوٹر پر کھولیں۔","Choose a password":"پاس ورڈ چنیں","Use at least 8 characters.":"کم از کم 8 حروف لکھیں۔","Have an account?":"اکاؤنٹ موجود ہے؟","Continue without an account":"اکاؤنٹ کے بغیر جاری رکھیں","Your account holds your name, branch, number and client list. You can delete it at any time.":"اکاؤنٹ میں آپ کا نام، برانچ، نمبر اور کلائنٹس کی فہرست ہوتی ہے۔ آپ اسے کسی بھی وقت ختم کر سکتے ہیں۔",
"Reset your password":"پاس ورڈ بدلیں","We will email you a link to choose a new one.":"نیا پاس ورڈ بنانے کے لیے ہم آپ کو ای میل پر لنک بھیجیں گے۔","Send the link":"لنک بھیجیں","If this email has an account, the link is on its way. Check your spam folder too.":"اگر اس ای میل کا اکاؤنٹ ہے تو لنک بھیج دیا گیا ہے۔ اسپیم فولڈر بھی دیکھ لیں۔","Back to sign in":"سائن ان پر واپس","Yes, add":"ہاں، شامل کریں","No, leave it":"نہیں، رہنے دیں","No, leave them":"نہیں، رہنے دیں","This device has a client saved without an account.":"اس ڈیوائس پر ایک کلائنٹ اکاؤنٹ کے بغیر محفوظ ہے۔","This device has clients saved without an account.":"اس ڈیوائس پر کچھ کلائنٹس اکاؤنٹ کے بغیر محفوظ ہیں۔","Please sign in again to see your clients.":"اپنے کلائنٹس دیکھنے کے لیے دوبارہ سائن ان کریں۔",
"Save details":"تفصیلات محفوظ کریں","Details saved":"تفصیلات محفوظ ہو گئیں","Sign out":"سائن آؤٹ کریں","Signed out":"سائن آؤٹ ہو گیا","Sign out now?":"ابھی سائن آؤٹ کریں؟","Some changes have not been saved to your account yet. They will be lost.":"کچھ تبدیلیاں ابھی آپ کے اکاؤنٹ میں محفوظ نہیں ہوئیں۔ وہ ضائع ہو جائیں گی۔","Stay signed in":"سائن ان رہیں","Sign out anyway":"پھر بھی سائن آؤٹ کریں","Signing out clears your client list from this device.":"سائن آؤٹ کرنے سے کلائنٹس کی فہرست اس ڈیوائس سے ہٹ جائے گی۔","Delete my account":"میرا اکاؤنٹ ختم کریں","Your password":"آپ کا پاس ورڈ","Delete your account?":"اپنا اکاؤنٹ ختم کریں؟","Your login and client list are deleted from every device. R&A Consultants keeps its own record of clients already sent.":"آپ کا لاگ اِن اور کلائنٹس کی فہرست ہر ڈیوائس سے ختم ہو جائے گی۔ جو کلائنٹس بھیجے جا چکے ہیں ان کا ریکارڈ R&A Consultants کے پاس رہے گا۔","Account deleted":"اکاؤنٹ ختم ہو گیا"};
FORMS.forEach(function(g){g[1].forEach(function(f){if(!U[f[1]])U[f[1]]=f[2]})}); // registration papers, already in Urdu in the document list
Object.keys(FSP).forEach(function(k){U[FSP[k][0]+", audited or not audited"]=FSP[k][1]+"، آڈٹ شدہ یا بغیر آڈٹ"});
function dur(s){return s.replace(/\b(Sun|Mon|Tue|Wed|Thu|Fri|Sat)\b/,function(d){return UD[DN.indexOf(d)]}).replace(/(\d) (?=[A-Z][a-z]{2}\b)/,"$1\u00a0").replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/,function(m){return UM[MN.indexOf(m)]})}
function nd(n,one,many){return n+"\u00a0"+(+n===1?one:many)}
function dn(n){return nd(n,"دستاویز","دستاویزات")} function pf(n){return nd(n,"تصویر یا فائل","تصویریں یا فائلیں")} function cn(n){return nd(n,"کلائنٹ","کلائنٹس")}
function iso0(x){return"\u2068"+x+"\u2069"} // a name keeps its own direction inside an Urdu sentence
var D1="((?:(?:"+DN.join("|")+") )?\\d{1,2} (?:"+MN.join("|")+"))",UP=[
 [/^(\d+) documents? pending$/,function(m){return dn(m[1])+" باقی"}],[/^(\d+) documents? to collect$/,function(m){return dn(m[1])+(+m[1]===1?" چاہیے":" چاہئیں")}],[/^Client does not have (\d+) documents?$/,function(m){return"کلائنٹ کے پاس "+dn(m[1])+" نہیں"}],
 [/^(\d+) (?:photo or file|photos or files) being sorted$/,function(m){return pf(m[1])+(+m[1]===1?" ترتیب دی جا رہی ہے":" ترتیب دی جا رہی ہیں")}],[/^The client sent (\d+) .+ together\. .+itself\.$/,function(m){return"کلائنٹ نے "+pf(m[1])+" ایک ساتھ بھیجیں۔ R&A Consultants انہیں ترتیب دے رہا ہے، یہ فہرست خود اپ ڈیٹ ہو جائے گی۔"}],[/^This client sent (\d+) (?:photo|photos) .+ them\.$/,function(m){return"اس کلائنٹ نے "+pf(m[1])+" بھیجی ہیں۔ فہرست کی دستاویزات شاید ان میں پہلے سے موجود ہوں۔"}],
 [new RegExp("^Was due "+D1+"$"),function(m){return"آخری تاریخ "+dur(m[1])+" تھی"}],[new RegExp("^Due "+D1+"$"),function(m){return"آخری تاریخ: "+dur(m[1])}],[new RegExp("^(today|tomorrow), "+D1+"$"),function(m){return(m[1]==="today"?"آج، ":"کل، ")+dur(m[2])}],[new RegExp("^"+D1+"$"),function(m){return dur(m[1])}],[new RegExp("^Last WhatsApp message: "+D1+"$"),function(m){return"آخری واٹس ایپ پیغام: "+dur(m[1])}],
 [/^of (\d+) received$/,function(m){return"موصول، کل "+m[1]}],[/^Sent today: (\d+) pending$/,function(m){return"آج بھیج دیا، "+m[1]+" باقی"}],[/^Remind client: (\d+) pending$/,function(m){return"یاد دہانی بھیجیں: "+m[1]+" باقی"}],[/^(\d+) files? with R&A Consultants$/,function(m){return nd(m[1],"فائل","فائلیں")+" R&A Consultants کے پاس"}],
 [/^Sending (\d+) of (\d+)\u2026$/,function(m){return m[2]+" میں سے "+m[1]+" بھیجی جا رہی ہے"}],[/^Sending \u2026$/,function(){return"بھیجا جا رہا ہے"}],[/^Finished \((\d+)\)$/,function(m){return"مکمل ("+m[1]+")"}],[/^Step (\d+) of (\d+)$/,function(m){return"مرحلہ "+m[1]+"، کل "+m[2]}],[/^(Edit |Remove )?[Ff]acility (\d+)$/,function(m){return(m[1]?U[m[1].trim()]+": ":"")+"فیسیلٹی "+m[2]}],
 [/^PKR (-?[\d.,]+) (crore|lakh)( a year)?\.?$/,function(m){return m[1]+" "+(m[2]==="crore"?"کروڑ":"لاکھ")+" روپے"+(m[3]?" سالانہ":"")}],[/^PKR (-?[\d.,]*\d)( a month| a year| of financing)?(\.)?$/,function(m){return m[1]+" روپے"+({" a month":" ماہانہ"," a year":" سالانہ"," of financing":" کی فنانسنگ"}[m[2]]||"")+(m[3]?"۔":"")}],[/^PKR ([\d.,]+) plus (\d+) not sure$/,function(m){return m[1]+" روپے، اور "+m[2]+" معلوم نہیں"}],
 [/^([^]+), ([^,]+), (payment not sure|PKR [\d,]+ a month)$/,function(m){return iso0(tr(m[1])||m[1])+"، "+(tr(m[2])||iso0(m[2]))+"، "+tr(m[3])}],
 [/^Send ([^]+) to R&A Consultants\. We will contact you shortly\.$/,function(m){return iso0(m[1])+" کی تفصیلات R&A Consultants کو بھیجیں؟ ہم جلد آپ سے رابطہ کریں گے۔"}],[/^([^]+) is one of your clients\.$/,function(m){return iso0(m[1])+" آپ کے کلائنٹس میں پہلے سے موجود ہے۔"}],[/^Remove ([^]+)\?$/,function(m){return iso0(m[1])+" کو ہٹائیں؟"}],[/^You messaged ([^]+) today\. Too many reminders can annoy a client\.$/,function(m){return"آپ آج "+(m[1]==="this client"?"اس کلائنٹ":iso0(m[1]))+" کو پیغام بھیج چکے ہیں۔ بار بار یاد دہانی کلائنٹ کو ناگوار گزر سکتی ہے۔"}],
 [/^Use \u201c([^]+)\u201d$/,function(m){return"\u201c"+iso0(m[1])+"\u201d ہی رکھیں"}],[/^Attach ([^]+)$/,function(m){return"فائل لگائیں: "+(tr(m[1])||m[1])}],[/^Remind ([^]+) on WhatsApp$/,function(m){return iso0(m[1])+" کو واٹس ایپ پر یاد دہانی بھیجیں"}],[/^Send the document list to ([^]+) on WhatsApp$/,function(m){return iso0(m[1])+" کو دستاویزات کی فہرست واٹس ایپ پر بھیجیں"}],
 [/^Add (\d+) clients? to your account\?$/,function(m){return cn(m[1])+" اپنے اکاؤنٹ میں شامل کریں؟"}],[/^Keep your (?:(\d+) )?clients? and open your list on any phone or computer\.$/,function(m){return"اپنے "+(m[1]?cn(m[1]):"کلائنٹ")+" محفوظ رکھیں اور فہرست ہر فون اور کمپیوٹر پر کھولیں۔"}],
 [/^Open the link we sent to (\S+) to see your saved clients on this device\. .+$/,function(m){return"جو لنک "+iso0(m[1])+" پر بھیجا گیا ہے اسے کھولیں، پھر آپ کے محفوظ کلائنٹس یہاں نظر آئیں گے۔ اسپیم فولڈر بھی دیکھ لیں۔"}],[/^Open the link we sent to (\S+), so you can reset your password if you forget it\. .+$/,function(m){return"جو لنک "+iso0(m[1])+" پر بھیجا گیا ہے اسے کھولیں، تاکہ پاس ورڈ بھول جائیں تو بدل سکیں۔ اسپیم فولڈر بھی دیکھ لیں۔"}]];
function tr(s){ // the Urdu for a piece of text, or nothing if there is none
 var k=s.trim(),i,m;if(!k||!/[A-Za-z]/.test(k)||/[\u0600-\u06ff]/.test(k))return"";if(has(U,k))return U[k];
 for(i=0;i<UP.length;i++)if(m=k.match(UP[i][0]))return UP[i][1](m);
 m=k.match(/^([^:]+\.(?:pdf|jpe?g|png|heic|webp|xlsx?|docx)): (.+)$/i);if(m&&tr(m[2]))return iso0(m[1])+": "+tr(m[2]);
 m=k.match(/[^.?]+[.?]*\s*/g);if(m&&m.length>1){for(i=0;i<m.length;i++){var q=m[i].trim(),w=tr(q);if(!w&&/\.$/.test(q)&&(w=tr(q.slice(0,-1))))w+="۔";if(!w)return"";m[i]=w}return m.join(" ")}return""}
function inL(s){return LANG==="ur"&&tr(s)||s}
var ATT=["aria-label","placeholder","label","alt"];
function own(n){return n&&n.closest&&n.closest('[translate=no],[lang]:not(html),script,style')}
function trText(n){if(own(n.parentNode))return;var s=n.data,w=tr(s);if(w&&w!==s.trim())n.data=(/^\s/.test(s)?" ":"")+w+(/\s$/.test(s)?" ":"")}
function trAtt(n){if(own(n))return;ATT.forEach(function(a){var s=n.getAttribute(a),w,m;if(!s)return;w=tr(s);if(!w&&(m=s.match(/^([^:]+): ([^]+)$/))&&tr(m[1]))w=tr(m[1])+": "+(tr(m[2])||m[2]);if(w&&w!==s)n.setAttribute(a,w)})}
function trTree(n){if(n.nodeType===3){trText(n);return}if(n.nodeType!==1)return;trAtt(n);var k=document.createTreeWalker(n,5),x;while(x=k.nextNode())x.nodeType===3?trText(x):trAtt(x)}
var watch=new MutationObserver(function(L){L.forEach(function(r){if(r.type==="childList")r.addedNodes.forEach(trTree);else if(r.type==="characterData")trText(r.target);else trAtt(r.target)})}),watching=0;
var NASTALIQ='@font-face{font-family:"Noto Nastaliq Urdu";font-weight:400 700;font-display:swap;src:url(urdu.woff2) format("woff2")}';
function urduFont(){if(!$("nq"))document.head.appendChild(el("style",{id:"nq",text:NASTALIQ}))}
function docLang(l){var h=document.documentElement;h.lang=l;h.dir=l==="ur"?"rtl":"ltr";
 if(l==="ur"){urduFont();if(!watching){watching=1;watch.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT})}}else if(watching){watch.disconnect();watching=0}}
/* the slider: both languages are always in view, and the white part sits under the one in use. Tap the other side, or slide across. */
function langSlide(cur,pick,busy){var x0=null,d,t=0;
 function b(l,w){return el("button",{type:"button",lang:l,translate:"no","aria-pressed":String(l===cur),text:w,onclick:function(){to(l)}})}
 function to(l){if(t||l===cur||busy&&busy())return;t=1;d.classList.toggle("ur",l==="ur");[].forEach.call(d.querySelectorAll("button"),function(q){q.setAttribute("aria-pressed",String(q.lang===l))});
  setTimeout(function(){pick(l);var n=document.querySelector(".lgb [aria-pressed=true]");if(n)n.focus({preventScroll:true})},still.matches?0:190)}
 d=el("div",{class:"lgb"+(cur==="ur"?" ur":""),role:"group","aria-label":"Language / \u0632\u0628\u0627\u0646",onpointerdown:function(e){x0=e.clientX},onpointerup:function(e){var m=x0===null?0:e.clientX-x0;x0=null;if(Math.abs(m)>18)to(m>0?"ur":"en")}},el("i",{}),b("en","English"),b("ur","\u0627\u0631\u062f\u0648"));return d}
function langBtn(){return langSlide(LANG,function(o){LANG=o;store("lang_ui",o);nav.textContent="";var y=window.scrollY;route();window.scrollTo(0,y)})}
/* Made by tools/make-land.cjs. Landmarks as silhouettes: Faisal Mosque, Mazar-e-Quaid, Minar-e-Pakistan, Badshahi Mosque, Lahore Fort, Bab-e-Khyber. */
var LAND='<mask id="k-mazar" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-9.5-9.6V-33.3C-9.5-44.9-3.3-49.6 0-52.6C3.3-49.6 9.5-44.9 9.5-33.3V-9.6Z" fill="#000"/></mask><g id="l-mazar" mask="url(#k-mazar)"><path d="M-66 0h132v-5h-132Z"/><path d="M-58-4h116v-5.8h-116Z"/><path d="M-51-9.6L-45.5-71L-38.5-71L-38.5-68L38.5-68L38.5-71L45.5-71L51-9.6Z"/><path d="M-36.5-64V-80A36.5 37 0 0 1 36.5-80V-64Z"/><path d="M-0.5-116h1v-9h-1Z"/></g><mask id="k-faisal" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-44-12.5L-3.4-54L-2.6-54L-41.4-12.5ZM44-12.5L3.4-54L2.6-54L41.4-12.5ZM-15.6-12.5L-1.5-54L-0.8-54L-13-12.5ZM15.6-12.5L1.5-54L0.8-54L13-12.5Z" fill="#000"/></mask><g id="l-faisal" mask="url(#k-faisal)"><path d="M-98 0h196v-7h-196Z"/><path d="M-84-6h168v-4.3h-168Z"/><path d="M-54 0L-53.2-9.6L-52.7-71L-53.2-71.5L-53.2-73.9L-52.3-74.9L-50-96L-47.7-74.9L-46.8-73.9L-46.8-71.5L-47.3-71L-46.8-9.6L-46 0Z"/><path d="M46 0L46.8-9.6L47.3-71L46.8-71.5L46.8-73.9L47.7-74.9L50-96L52.3-74.9L53.2-73.9L53.2-71.5L52.7-71L53.2-9.6L54 0Z"/><path d="M-70-10L-5-56L-3.5-60L-1.5-56.5L0-61L1.5-56.5L3.5-60L5-56L70-10Z"/><path d="M-89 0L-88-12.2L-87.4-90.3L-88-90.9L-88-93.9L-86.9-95.2L-84-122L-81.1-95.2L-80-93.9L-80-90.9L-80.6-90.3L-80-12.2L-79 0Z"/><path d="M79 0L80-12.2L80.6-90.3L80-90.9L80-93.9L81.1-95.2L84-122L86.9-95.2L88-93.9L88-90.9L87.4-90.3L88-12.2L89 0Z"/><path d="M-0.5-60h0.9v-5h-0.9Z"/><path d="M-3.400-71.200A3.700 3.700 0 1 0 3.400-71.200A3.300 3.300 0 1 1-3.400-71.200Z"/></g><mask id="k-badshahi" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-9-2V-19.1C-9-27.4-3.1-30.8 0-33C3.1-30.8 9-27.4 9-19.1V-2ZM19.9-2V-8.9C19.9-12.3 21.9-13.6 23-14.5C24.1-13.6 26.1-12.3 26.1-8.9V-2ZM-26.1-2V-8.9C-26.1-12.3-24.1-13.6-23-14.5C-21.9-13.6-19.9-12.3-19.9-8.9V-2ZM29.5-2V-8.9C29.5-12.3 31.5-13.6 32.6-14.5C33.7-13.6 35.7-12.3 35.7-8.9V-2ZM-35.7-2V-8.9C-35.7-12.3-33.7-13.6-32.6-14.5C-31.5-13.6-29.5-12.3-29.5-8.9V-2ZM39.1-2V-8.9C39.1-12.3 41.1-13.6 42.2-14.5C43.3-13.6 45.3-12.3 45.3-8.9V-2ZM-45.3-2V-8.9C-45.3-12.3-43.3-13.6-42.2-14.5C-41.1-13.6-39.1-12.3-39.1-8.9V-2ZM48.7-2V-8.9C48.7-12.3 50.7-13.6 51.8-14.5C52.9-13.6 54.9-12.3 54.9-8.9V-2ZM-54.9-2V-8.9C-54.9-12.3-52.9-13.6-51.8-14.5C-50.7-13.6-48.7-12.3-48.7-8.9V-2ZM58.3-2V-8.9C58.3-12.3 60.3-13.6 61.4-14.5C62.5-13.6 64.5-12.3 64.5-8.9V-2ZM-64.5-2V-8.9C-64.5-12.3-62.5-13.6-61.4-14.5C-60.3-13.6-58.3-12.3-58.3-8.9V-2Z" fill="#000"/></mask><g id="l-badshahi" mask="url(#k-badshahi)"><path d="M-112.4 0L-111.6-31L-112.8-32L-112.8-34L-111.3-35L-110.6-62L-112-63.5L-112-65.5L-110.2-66.5L-109.8-84L-102.2-84L-101.8-66.5L-100-65.5L-100-63.5L-101.4-62L-100.7-35L-99.2-34L-99.2-32L-100.4-31L-99.6 0Z"/><path d="M-111.3-84h10.7v-1.4h-10.7ZM-110.1-85.2h0.9v-8h-0.9ZM-107.7-85.2h0.9v-8h-0.9ZM-105.3-85.2h0.9v-8h-0.9ZM-102.9-85.2h0.9v-8h-0.9ZM-111.7-93.1h11.4v-1.5h-11.4ZM-110-94.4C-110-97.8-108-99.2-106-99.2C-104-99.2-102-97.8-102-94.4ZM-106.3-98.9h0.7v-2.6h-0.7Z"/><path d="M99.6 0L100.4-31L99.2-32L99.2-34L100.7-35L101.4-62L100-63.5L100-65.5L101.8-66.5L102.2-84L109.8-84L110.2-66.5L112-65.5L112-63.5L110.6-62L111.3-35L112.8-34L112.8-32L111.6-31L112.4 0Z"/><path d="M100.7-84h10.7v-1.4h-10.7ZM101.9-85.2h0.9v-8h-0.9ZM104.3-85.2h0.9v-8h-0.9ZM106.7-85.2h0.9v-8h-0.9ZM109.1-85.2h0.9v-8h-0.9ZM100.3-93.1h11.4v-1.5h-11.4ZM102-94.4C102-97.8 104-99.2 106-99.2C108-99.2 110-97.8 110-94.4ZM105.7-98.9h0.7v-2.6h-0.7Z"/><path d="M-104 0h208v-11h-208Z"/><path d="M-100-10.8h1.6v-2h-1.6ZM-96.8-10.8h1.6v-2h-1.6ZM-93.6-10.8h1.6v-2h-1.6ZM-90.4-10.8h1.6v-2h-1.6ZM-87.2-10.8h1.6v-2h-1.6ZM-84-10.8h1.6v-2h-1.6ZM-80.8-10.8h1.6v-2h-1.6ZM-77.6-10.8h1.6v-2h-1.6Z"/><path d="M76-10.8h1.6v-2h-1.6ZM79.2-10.8h1.6v-2h-1.6ZM82.4-10.8h1.6v-2h-1.6ZM85.6-10.8h1.6v-2h-1.6ZM88.8-10.8h1.6v-2h-1.6ZM92-10.8h1.6v-2h-1.6ZM95.2-10.8h1.6v-2h-1.6ZM98.4-10.8h1.6v-2h-1.6Z"/><path d="M-75 0h150v-27h-150Z"/><path d="M-71-26.8h1.8v-2.4h-1.8ZM-67.4-26.8h1.8v-2.4h-1.8ZM-63.8-26.8h1.8v-2.4h-1.8ZM-60.2-26.8h1.8v-2.4h-1.8ZM-56.7-26.8h1.8v-2.4h-1.8ZM-53.1-26.8h1.8v-2.4h-1.8ZM-49.5-26.8h1.8v-2.4h-1.8ZM-45.9-26.8h1.8v-2.4h-1.8ZM-42.3-26.8h1.8v-2.4h-1.8ZM-38.7-26.8h1.8v-2.4h-1.8ZM-35.1-26.8h1.8v-2.4h-1.8ZM-31.6-26.8h1.8v-2.4h-1.8ZM-28-26.8h1.8v-2.4h-1.8ZM-24.4-26.8h1.8v-2.4h-1.8ZM-20.8-26.8h1.8v-2.4h-1.8Z"/><path d="M19-26.8h1.8v-2.4h-1.8ZM22.6-26.8h1.8v-2.4h-1.8ZM26.2-26.8h1.8v-2.4h-1.8ZM29.8-26.8h1.8v-2.4h-1.8ZM33.3-26.8h1.8v-2.4h-1.8ZM36.9-26.8h1.8v-2.4h-1.8ZM40.5-26.8h1.8v-2.4h-1.8ZM44.1-26.8h1.8v-2.4h-1.8ZM47.7-26.8h1.8v-2.4h-1.8ZM51.3-26.8h1.8v-2.4h-1.8ZM54.9-26.8h1.8v-2.4h-1.8ZM58.4-26.8h1.8v-2.4h-1.8ZM62-26.8h1.8v-2.4h-1.8ZM65.6-26.8h1.8v-2.4h-1.8ZM69.2-26.8h1.8v-2.4h-1.8Z"/><path d="M-36-26h22v-4h-22Z"/><path d="M14-26h22v-4h-22Z"/><path d="M-54-26h18v-5h-18Z"/><path d="M36-26h18v-5h-18Z"/><path d="M-57.4-29C-63.3-37.4-60.8-47.5-51.5-53.6C-47.8-55.6-45.9-56.4-45-57C-44.1-56.4-42.2-55.6-38.5-53.6C-29.2-47.5-26.7-37.4-32.6-29Z"/><path d="M-45.5-55.5h0.9v-9h-0.9ZM-46.3-59a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0ZM-45.9-61.5a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0-1.8 0Z"/><path d="M32.6-29C26.7-37.4 29.2-47.5 38.5-53.6C42.2-55.6 44.1-56.4 45-57C45.9-56.4 47.8-55.6 51.5-53.6C60.8-47.5 63.3-37.4 57.4-29Z"/><path d="M44.5-55.5h0.9v-9h-0.9ZM43.7-59a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0ZM44.1-61.5a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0-1.8 0Z"/><path d="M-14-40h28v-4h-28Z"/><path d="M-15.5-41h31v-6.5h-31Z"/><path d="M-17.2-45.5C-25.4-56.6-21.9-69.9-9-78.1C-3.9-80.7-1.3-81.8 0-82.5C1.3-81.8 3.9-80.7 9-78.1C21.9-69.9 25.4-56.6 17.2-45.5Z"/><path d="M-0.5-81h0.9v-11h-0.9ZM-1.3-85.1a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0-2.6 0ZM-0.9-88a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0-1.8 0Z"/><path d="M-17 0h34v-43h-34Z"/><path d="M-16-42.8h1.7v-2.4h-1.7ZM-12.6-42.8h1.7v-2.4h-1.7ZM-9.3-42.8h1.7v-2.4h-1.7ZM-5.9-42.8h1.7v-2.4h-1.7ZM-2.5-42.8h1.7v-2.4h-1.7ZM0.8-42.8h1.7v-2.4h-1.7ZM4.2-42.8h1.7v-2.4h-1.7ZM7.6-42.8h1.7v-2.4h-1.7ZM10.9-42.8h1.7v-2.4h-1.7ZM14.3-42.8h1.7v-2.4h-1.7Z"/><path d="M-19 0h3.4v-46h-3.4Z"/><path d="M15.6 0h3.4v-46h-3.4Z"/><path d="M-19.7-46h4.7v-0.6h-4.7ZM-19.1-46.5h0.4v-3.2h-0.4ZM-18-46.5h0.4v-3.2h-0.4ZM-17-46.5h0.4v-3.2h-0.4ZM-15.9-46.5h0.4v-3.2h-0.4ZM-19.8-49.7h5v-0.6h-5ZM-19-50.3C-19-51.8-18.2-52.4-17.3-52.4C-16.4-52.4-15.6-51.8-15.6-50.3ZM-17.7-52.3h0.7v-1.1h-0.7Z"/><path d="M14.9-46h4.7v-0.6h-4.7ZM15.5-46.5h0.4v-3.2h-0.4ZM16.6-46.5h0.4v-3.2h-0.4ZM17.6-46.5h0.4v-3.2h-0.4ZM18.7-46.5h0.4v-3.2h-0.4ZM14.8-49.7h5v-0.6h-5ZM15.6-50.3C15.6-51.8 16.4-52.4 17.3-52.4C18.2-52.4 19-51.8 19-50.3ZM16.9-52.3h0.7v-1.1h-0.7Z"/><path d="M-80.8 0L-80.3-36L-71.7-36L-71.2 0Z"/><path d="M-81.2-36h10.4v-1.3h-10.4ZM-80-37.2h0.9v-7.1h-0.9ZM-77.6-37.2h0.9v-7.1h-0.9ZM-75.3-37.2h0.9v-7.1h-0.9ZM-72.9-37.2h0.9v-7.1h-0.9ZM-81.5-44.1h11.1v-1.4h-11.1ZM-79.9-45.4C-79.9-48.8-77.9-50.1-76-50.1C-74.1-50.1-72.1-48.8-72.1-45.4ZM-76.3-49.9h0.7v-2.5h-0.7Z"/><path d="M71.2 0L71.7-36L80.3-36L80.8 0Z"/><path d="M70.8-36h10.4v-1.3h-10.4ZM72-37.2h0.9v-7.1h-0.9ZM74.4-37.2h0.9v-7.1h-0.9ZM76.7-37.2h0.9v-7.1h-0.9ZM79.1-37.2h0.9v-7.1h-0.9ZM70.5-44.1h11.1v-1.4h-11.1ZM72.1-45.4C72.1-48.8 74.1-50.1 76-50.1C77.9-50.1 79.9-48.8 79.9-45.4ZM75.7-49.9h0.7v-2.5h-0.7Z"/></g><mask id="k-minar" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-4-7.8V-13.9C-4-16.8-1.4-18 0-18.8C1.4-18 4-16.8 4-13.9V-7.8ZM-11.6-7.8V-12.5C-11.6-14.8-10.2-15.7-9.5-16.3C-8.8-15.7-7.4-14.8-7.4-12.5V-7.8ZM7.4-7.8V-12.5C7.4-14.8 8.8-15.7 9.5-16.3C10.2-15.7 11.6-14.8 11.6-12.5V-7.8ZM-3.2-36L-2.4-48L-1.1-48L-1.1-36ZM3.2-36L2.4-48L1.1-48L1.1-36ZM-3-52L-2.2-64L-1.1-64L-1.1-52ZM3-52L2.2-64L1.1-64L1.1-52ZM-2.8-68L-2.1-79L-1.1-79L-1.1-68ZM2.8-68L2.1-79L1.1-79L1.1-68ZM-2.6-82L-1.9-91L-1.1-91L-1.1-82ZM2.6-82L1.9-91L1.1-91L1.1-82Z" fill="#000"/></mask><g id="l-minar" mask="url(#k-minar)"><path d="M-62 0h124v-4h-124Z"/><path d="M-50-3h100v-4.8h-100Z"/><path d="M-28-7.500C-17-11-12-16-13.500-22C-14.500-26-18-28-22.500-28.300L-21.500-30C-16-31.500-12-30.500-10.500-30.500C-7.500-47-5.300-66-4.700-92L-7.200-94.500V-98H7.200V-94.500L4.700-92C5.300-66 7.500-47 10.500-30.500C12-30.500 16-31.500 21.500-30L22.500-28.300C18-28 14.500-26 13.500-22C12-16 17-11 28-7.500Z"/><path d="M-4-97.5h8v-13h-8Z"/><path d="M-5.2-110h10.4v-2.6h-10.4Z"/><path d="M-2.8-112L-2.5-123L2.5-123L2.8-112Z"/><path d="M-2.7-122.5C-2.7-125.7-1.4-127 0-127C1.4-127 2.7-125.7 2.7-122.5Z"/><path d="M-0.3-126h0.7v-5h-0.7Z"/></g><mask id="k-fort" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-7 0V-16C-7-23.8-2.4-27 0-29C2.4-27 7-23.8 7-16V0ZM-9-42h4v-6h-4ZM-2-42h4v-6h-4ZM5-42h4v-6h-4Z" fill="#000"/></mask><g id="l-fort" mask="url(#k-fort)"><path d="M-98 0h60v-36h-60Z"/><path d="M-98-35.8h2.5v-3.2h-2.5ZM-93.1-35.8h2.5v-3.2h-2.5ZM-88.1-35.8h2.5v-3.2h-2.5ZM-83.2-35.8h2.5v-3.2h-2.5ZM-78.2-35.8h2.5v-3.2h-2.5ZM-73.3-35.8h2.5v-3.2h-2.5ZM-68.4-35.8h2.5v-3.2h-2.5ZM-63.4-35.8h2.5v-3.2h-2.5ZM-58.5-35.8h2.5v-3.2h-2.5Z"/><path d="M38 0h60v-36h-60Z"/><path d="M56-35.8h2.5v-3.2h-2.5ZM60.9-35.8h2.5v-3.2h-2.5ZM65.9-35.8h2.5v-3.2h-2.5ZM70.8-35.8h2.5v-3.2h-2.5ZM75.8-35.8h2.5v-3.2h-2.5ZM80.7-35.8h2.5v-3.2h-2.5ZM85.6-35.8h2.5v-3.2h-2.5ZM90.6-35.8h2.5v-3.2h-2.5ZM95.5-35.8h2.5v-3.2h-2.5Z"/><path d="M-22 0h44v-58h-44Z"/><path d="M-20-57.8h2.4v-3.2h-2.4ZM-15.3-57.8h2.4v-3.2h-2.4ZM-10.6-57.8h2.4v-3.2h-2.4ZM-5.9-57.8h2.4v-3.2h-2.4ZM-1.2-57.8h2.4v-3.2h-2.4ZM3.5-57.8h2.4v-3.2h-2.4ZM8.2-57.8h2.4v-3.2h-2.4ZM12.9-57.8h2.4v-3.2h-2.4ZM17.6-57.8h2.4v-3.2h-2.4Z"/><path d="M-0.4-60h0.8v-38h-0.8ZM0.4-98c4-1.600 6 1.400 11-.2v6.800c-5 1.600-7-1.400-11 .2Z"/><path d="M-60 0C-60-5-56.5-7-56.5-11L-55-62H-21L-19.5-11C-19.5-7-16-5-16 0Z"/><path d="M-56.3-61h36.6v-3h-36.6Z"/><path d="M-56-63.8h2.4v-3.2h-2.4ZM-51.2-63.8h2.4v-3.2h-2.4ZM-46.4-63.8h2.4v-3.2h-2.4ZM-41.6-63.8h2.4v-3.2h-2.4ZM-36.8-63.8h2.4v-3.2h-2.4ZM-32-63.8h2.4v-3.2h-2.4ZM-27.2-63.8h2.4v-3.2h-2.4ZM-22.4-63.8h2.4v-3.2h-2.4Z"/><path d="M-47-63h18v-5h-18Z"/><path d="M-46.4-67h16.7v-2.2h-16.7ZM-44.4-68.9h1.5v-12h-1.5ZM-40.6-68.9h1.5v-12h-1.5ZM-36.9-68.9h1.5v-12h-1.5ZM-33.1-68.9h1.5v-12h-1.5ZM-46.9-80.7h17.8v-2.3h-17.8ZM-44.2-82.7C-44.2-88.1-41.1-90.3-38-90.3C-34.9-90.3-31.8-88.1-31.8-82.7ZM-38.4-89.8h0.7v-4h-0.7Z"/><path d="M16 0C16-5 19.5-7 19.5-11L21-62H55L56.5-11C56.5-7 60-5 60 0Z"/><path d="M19.7-61h36.6v-3h-36.6Z"/><path d="M20-63.8h2.4v-3.2h-2.4ZM24.8-63.8h2.4v-3.2h-2.4ZM29.6-63.8h2.4v-3.2h-2.4ZM34.4-63.8h2.4v-3.2h-2.4ZM39.2-63.8h2.4v-3.2h-2.4ZM44-63.8h2.4v-3.2h-2.4ZM48.8-63.8h2.4v-3.2h-2.4ZM53.6-63.8h2.4v-3.2h-2.4Z"/><path d="M29-63h18v-5h-18Z"/><path d="M29.6-67h16.7v-2.2h-16.7ZM31.6-68.9h1.5v-12h-1.5ZM35.4-68.9h1.5v-12h-1.5ZM39.1-68.9h1.5v-12h-1.5ZM42.9-68.9h1.5v-12h-1.5ZM29.1-80.7h17.8v-2.3h-17.8ZM31.8-82.7C31.8-88.1 34.9-90.3 38-90.3C41.1-90.3 44.2-88.1 44.2-82.7ZM37.6-89.8h0.7v-4h-0.7Z"/></g><mask id="k-khyber" maskUnits="userSpaceOnUse" x="-130" y="-140" width="260" height="141"><path d="M-130-140H130V1H-130Z" fill="#fff"/><path d="M-50 0h8v-18h-8ZM42 0h8v-18h-8Z" fill="#000"/></mask><g id="l-khyber" mask="url(#k-khyber)"><path d="M-46-38V-58H46V-38H34C26-45 12-47.500 0-47.500S-26-45-34-38Z"/><path d="M-32-57.8h2.6v-3.8h-2.6ZM-26.9-57.8h2.6v-3.8h-2.6ZM-21.8-57.8h2.6v-3.8h-2.6ZM-16.6-57.8h2.6v-3.8h-2.6ZM-11.5-57.8h2.6v-3.8h-2.6ZM-6.4-57.8h2.6v-3.8h-2.6ZM-1.3-57.8h2.6v-3.8h-2.6ZM3.8-57.8h2.6v-3.8h-2.6ZM9-57.8h2.6v-3.8h-2.6ZM14.1-57.8h2.6v-3.8h-2.6ZM19.2-57.8h2.6v-3.8h-2.6ZM24.3-57.8h2.6v-3.8h-2.6ZM29.4-57.8h2.6v-3.8h-2.6Z"/><path d="M-0.4-60h0.8v-32h-0.8ZM0.4-92c4-1.600 6 1.400 11-.2v6.800c-5 1.600-7-1.400-11 .2Z"/><path d="M-60 0L-57.5-64L-34.5-64L-32 0Z"/><path d="M-58-63.8h2.7v-4.2h-2.7ZM-52.7-63.8h2.7v-4.2h-2.7ZM-47.3-63.8h2.7v-4.2h-2.7ZM-42-63.8h2.7v-4.2h-2.7ZM-36.7-63.8h2.7v-4.2h-2.7Z"/><path d="M32 0L34.5-64L57.5-64L60 0Z"/><path d="M34-63.8h2.7v-4.2h-2.7ZM39.3-63.8h2.7v-4.2h-2.7ZM44.7-63.8h2.7v-4.2h-2.7ZM50-63.8h2.7v-4.2h-2.7ZM55.3-63.8h2.7v-4.2h-2.7Z"/></g>',
HILLS='<path class="h1" d="M0 120V85Q17 82.1 34 94.6Q58.3 88.1 82.6 77.9Q113.9 73.9 145.2 91.5Q184.5 59.3 223.9 74.6Q263.5 51.7 303.2 96.1Q338.3 50.8 373.4 84.5Q402.4 81 431.4 95.4Q468.7 69.4 506 83.2Q526.5 56.8 547.1 97Q572.2 87.6 597.3 74.7Q616.4 50.2 635.6 93.9Q667.7 50.8 699.7 92.3Q733.1 75.5 766.6 91.4Q786.6 88.1 806.6 82.9Q838.4 88.9 870.2 94.9Q901 53.2 931.7 96Q971.7 55 1011.6 98.5Q1046.7 71.8 1081.8 94.9Q1114 42.7 1146.3 87.7Q1166 88.9 1185.8 82.7Q1217.9 41.1 1250.1 80.5Q1280.1 34.1 1310.1 98.1Q1338.4 33.3 1366.8 75Q1399.4 57.8 1432 84.8Q1456.7 68.7 1481.4 79.6Q1515.9 63.5 1550.5 78Q1582.1 72 1613.8 80.8Q1645.8 76.8 1677.8 98.7Q1714.5 62.4 1751.1 82.1V120Z"/><path class="h2" d="M0 120V98Q17.7 68.1 35.4 102.3Q57.8 91.6 80.1 100.1Q101 75.2 121.8 99.9Q148 98.5 174.2 98Q198.4 100.2 222.5 91.9Q260.8 76 299.1 92.1Q332.5 73.1 365.9 95.8Q394.7 90.9 423.5 102.4Q450.6 72.8 477.6 94.6Q504 74.5 530.4 99.3Q556.6 72.2 582.8 101.8Q619.5 72.7 656.1 94Q692.4 81.9 728.7 92Q746.4 88.5 764 93.9Q799.8 92 835.6 95.2Q858.8 72 882 100.5Q912 71.8 942.1 105.6Q981.1 97.5 1020.2 100.6Q1051.1 82 1082 102.4Q1110 67.7 1137.9 98.7Q1168.9 76.2 1200 106.6Q1236.1 90.5 1272.2 102.5Q1293.1 70.8 1313.9 92Q1343.4 88.5 1373 97Q1393.3 84.3 1413.7 105Q1443 76.4 1472.4 100.8Q1490.5 65.3 1508.6 96.7Q1527.8 72 1546.9 102.5Q1569 86.7 1591.1 101.3Q1628.4 71.4 1665.7 92.2Q1698.3 75 1730.8 100.1V120Z"/>',
ROW='<svg class="land ph1" viewBox="0 0 390 110"><g class="md"><path d="M-36.5 110C-10.5 110 -8.5 94.5 8 94.5H92C108.5 94.5 110.5 110 136.5 110ZM273.9 110C299.9 110 301.9 89.5 318.7 89.5H405.3C422.1 89.5 424.1 110 450.1 110Z"/><use href="#l-faisal" transform="translate(50 95) scale(0.5)"/><use href="#l-fort" transform="translate(362 90) scale(0.52)"/></g><g class="nr"><use href="#l-mazar" transform="translate(135 110) scale(0.54)"/><use href="#l-minar" transform="translate(190 110) scale(0.8)"/><use href="#l-badshahi" transform="translate(273 110) scale(0.52)"/></g></svg><svg class="land wd1" viewBox="0 0 1170 202"><g class="md"><path d="M120.5 202C146.5 202 148.5 175.5 177.6 175.5H362.4C391.5 175.5 393.5 202 419.5 202ZM916.8 202C942.8 202 944.8 171.5 972.6 171.5H1147.4C1175.2 171.5 1177.2 202 1203.2 202Z"/><use href="#l-faisal" transform="translate(270 176) scale(1.1)"/><use href="#l-fort" transform="translate(1060 172) scale(1.05)"/></g><g class="nr"><use href="#l-khyber" transform="translate(60 202) scale(0.86)"/><use href="#l-mazar" transform="translate(500 202) scale(1.15)"/><use href="#l-minar" transform="translate(640 202) scale(1.5)"/><use href="#l-badshahi" transform="translate(840 202) scale(1.15)"/></g></svg>';
/* ---------- the sky and the national landmarks behind every screen ---------- */
var still=matchMedia("(prefers-reduced-motion: reduce)");
var STARS=(function(){var s=911,o="";function r(){s=(s*16807)%2147483647;return s/2147483647}for(var i=0;i<46;i++)o+='<circle cx="'+(r()*1680).toFixed(0)+'" cy="'+(r()*150).toFixed(0)+'" r="'+(.6+r()).toFixed(1)+'" opacity="'+(.35+r()*.5).toFixed(2)+'"/>';return o})();
document.body.appendChild((function(){var d=el("div",{"aria-hidden":"true",style:"position:absolute;width:0;height:0;overflow:hidden"});d.innerHTML='<svg width="0" height="0"><defs>'+LAND+"</defs></svg>";return d})());
function scene(){var d=el("div",{class:"scene","aria-hidden":"true"});d.innerHTML='<i class="sun"></i><svg class="stars" viewBox="0 0 1680 170">'+STARS+'</svg><svg class="far" viewBox="0 0 1680 120">'+HILLS+"</svg>"+ROW;return d}
/* ---------- each client is a small building, each document a floor, and a floor lights up when its document is received ---------- */
function hash(t){var h=7,i;for(i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))%9973;return h}
function tower(n,got,seed,cls){var H=26+n*17+5,t=document.createElement("div"),R=["M14 27V17H34V27ZM38 27V6h2.4V27Z","M4 27V21C26 20 46 14 56 4V27Z","M10 27V16H28V9H48V27Z"][seed%3],o="",i,k;
 for(i=0;i<n;i++){var y=26+(n-1-i)*17+5,a="",b="";for(k=0;k<3;k++){var q='<rect x="'+(10+k*15)+'" y="'+y+'" width="10" height="10" rx="1.5"/>';a+=q;b+=q}o+='<g class="fl"><g class="dk">'+a+'</g><g class="lt">'+b+"</g></g>"}
 t.innerHTML='<svg class="tw c'+seed%4+" "+(cls||"")+'" viewBox="0 0 60 '+H+'" width="60" height="'+H+'" aria-hidden="true"><path class="bd" d="'+R+"M4 26H56V"+H+'H4Z"/><path class="sh" d="M40 26H56V'+H+'H40Z"/><circle class="bc" cx="'+[39,55,38][seed%3]+'" cy="'+[5,5,8][seed%3]+'" r="3.2"/>'+o+"</svg>";
 var s=t.firstChild;lights(s,got);return s}
function lights(s,got){var f=s.querySelectorAll(".fl");[].forEach.call(f,function(g,i){g.setAttribute("class","fl"+(i<got?" on":""))});s.classList.toggle("full",got>=f.length)}
function towerOf(c,cls){var n=docs(c).length;return tower(n,n-pending(c).length,hash(c.id),cls)}
function buzz(p){try{if(navigator.vibrate&&!still.matches)navigator.vibrate(p)}catch(e){}}
/* Rolls only the digits that changed. */
function roll(n,t){t=String(t);var old=n._t;if(old===t)return;n._t=t;n.textContent="";t.split("").forEach(function(ch,i){var o=old===undefined?ch:old[i+old.length-t.length];n.appendChild(el("span",{class:"dg"+(o===ch?"":" nw"),"data-o":o&&o!==ch?o:null,text:ch}))})}
/* The top of a screen: sky, landmarks and title. */
function crown(title,lead,wide){return el("header",{class:"hero sub"},scene(),el("div",{class:"wrap",style:wide?"max-width:1080px":null},typeof title==="string"?el("h1",{tabindex:"-1","data-focus":true,text:title}):title,lead&&(typeof lead==="string"?el("p",{class:"lead",text:lead}):lead)))}

/* ---------- moving between screens ---------- */
var homeY=0,last0="";
function place(h){return/^#\/client/.test(h)?.5:/^#\/(add|edit|more)\//.test(h)?1+(+(h.match(/\d+$/)||[1])[0])/10:/^#\/share/.test(h)?2:/^#\/help/.test(h)?3:/^#\/(signin|join|reset|account)/.test(h)?4:0}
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
 var inp,base={id:id,class:"in","aria-describedby":errId,autocomplete:f.ac||"off",maxlength:120,dir:f.t==="text"?"auto":f.t==="tel"||f.t==="money"||f.t==="pct"?"ltr":null};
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
 function draw(){var s=q.value.trim(),k=s.toLowerCase(),L=list.filter(function(o){return o!==last&&(o.toLowerCase().indexOf(k)>-1||inL(o).indexOf(s)>-1)});ul.textContent="";ft.textContent="";
  L.forEach(function(o){ul.appendChild(el("li",{},el("button",{type:"button","aria-current":o===now?"true":null,onclick:function(){pick(o)}},o,o===now&&icon("ok"))))});
  if(!L.length)ul.appendChild(el("li",{class:"hint",text:"Nothing matches."}));
  if(last)ft.appendChild(el("button",{type:"button",class:"btn sec",text:last,onclick:function(){pick(last)}}));
  else if(s.length>1&&!list.some(function(o){return o.toLowerCase()===k||inL(o)===s}))ft.appendChild(el("button",{type:"button",class:"btn",text:"Use \u201c"+s+"\u201d",onclick:function(){pick(s)}}));ft.hidden=!ft.firstChild}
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
function changed(k){if(k==="hasFs"){["fs","fsYear","fsPrev"].forEach(function(q){delete S.v[q]});if(v("hasFs")==="No")S.v.fs="None yet"}keep();
 if(stepBox)stepBox.querySelectorAll(".f").forEach(function(w){if(!w._f)return;if(w._f.show){var hid=w.hidden;w.hidden=!w._f.show();if(hid&&!w.hidden&&w._f.oth&&w._f.k.indexOf(k)===0){var ti=w.querySelector("input");setTimeout(function(){ti.focus()},60)}};if(w._fill)w._fill();if(k==="turnover"&&w._word)w._word();if(k==="gp"&&w._f.k==="np")clear(w)});
 paint(k)}
function complete(s){var ff=STEPS[s].f.slice();if(s===2&&v("existing")==="Yes"){if(!S.fac.length)return false;S.fac.forEach(function(i){ff=ff.concat(facFields(i))})}
 return ff.every(function(f){if(f.opt||f.t==="note"||f.show&&!f.show())return true;var x=v(f.k);return!(x==null||x===""||Array.isArray(x)&&!x.length)||f.ns&&S.ns[f.k]})}

// True when everything needed for the financial statements has been answered.
function detailed(c){var o=S,r;S={v:asked(Object.assign({},c.v)),ns:c.ns||{},fac:c.fac||[]};r=complete(1)&&complete(2);S=o;return r}

/* ---------- add or edit a client ---------- */
function newDraft(){return{v:{},ns:{},fac:[],n:0,due:week(),consent:false,edit:"",lang:"en"}}
function edit(c){A.ed=JSON.parse(JSON.stringify({v:asked(Object.assign({},c.v)),ns:c.ns,fac:c.fac,n:c.n,due:c.due,consent:true,edit:c.id,lang:c.lang}));if(!Array.isArray(A.ed.v.security))A.ed.v.security=[];if(A.ed.v.sector==="Others")A.ed.v.sector="Other";keep()}
// Adding asks only what the document list needs. The rest is asked once, when the financial statements are wanted.
function parts(mode,id){return mode==="more"?[1,2]:mode==="edit"?(detailed(A.list[id])?[0,1,2]:[0]):BANKER.every(function(f){return A.me[f.k]})?[0]:[0,3]}
function addScreen(i,id,mode){
 mode=mode||"add";var P="#/"+mode+"/"+(id?id+"/":""),w=(history.state||{}).w,D=id?A.ed:A.draft;
 // The phone's Back button lands here after the client was saved: pass over the finished form.
 if(w&&(!D||D.k!==w)){history.back();setTimeout(function(){if((history.state||{}).w===w&&location.hash.indexOf(P)===0)location.replace("#/")},400);return}
 if(id){if(!has(A.list,id)){home();return}if(!A.ed||A.ed.edit!==id)edit(A.list[id]);S=A.ed}
 else{if(!A.draft){if(i>1){location.replace("#/");return}A.draft=newDraft()}S=A.draft;asked(S.v)}
 if(!S.k)S.k=rid(6);history.replaceState({w:S.k},"");
 if(mode!=="more")BANKER.forEach(function(f){if(!S.v[f.k])S.v[f.k]=A.me[f.k]||""});
 var Q=parts(mode,id),N=Q.length;showNav(id?"home":"plus");
 i=Math.min(Math.max(i||1,1),N)-1;
 for(var s=0;s<i;s++)if(!complete(Q[s])){go(P+(s+1));return}
 var k=Q[i],st=STEPS[k],last=i===N-1,box=el("div");stepBox=box;
 bar(mode==="edit"?"Edit client":mode==="more"?"Back to the client":"Add client",function(){i?go(P+i):id?go("#/client/"+id):go("#/")},!id&&(S.v.business||i)?el("button",{type:"button",text:"Start again",onclick:function(){dialog("Start again?","This clears what you have entered for this client.",null,[["Clear and start again",function(){S=null;A.draft=null;keep();history.replaceState(null,"");go("#/add/1")}],["Keep it",null,"sec"]])}}):null);app.querySelector(".bar .wrap").style.maxWidth="1080px";
 app.appendChild(crown(el("div",{},N>1&&el("p",{class:"stepno",text:"Step "+(i+1)+" of "+N}),el("h1",{tabindex:"-1","data-focus":true,text:mode==="add"&&k===0?"New client":st.name}),mode==="more"&&!i&&el("p",{class:"lead",text:"Two short steps, then we prepare the statements."}),N>1&&el("ol",{class:"prog","aria-hidden":"true"},Q.map(function(_,n){return el("li",{class:n<=i?"on":""})}))),null,true));
 var g=el("div",{class:"grid"});box.appendChild(g);
 st.f.forEach(function(f){var w=field(f);if(f.show)w.hidden=!f.show();g.appendChild(w)});
 if(k===2)facilities(g);
 if(k===0){if(BANKER.every(function(f){return A.me[f.k]||S.v[f.k]})&&N!==2)mine(g);if(mode==="add")consent(g)}
 var cnt=el("span");function up(){cnt.textContent=count(docs(S).length,"document")+" to collect"}hooks.push(up);up();
 box.appendChild(el("div",{class:"nav"},mode!=="more"&&el("button",{type:"button",class:"txt count",onclick:function(){dialog("Documents to collect",null,mini(),[["Close",null,"sec"]])}},icon("doc"),cnt),
  el("button",{type:"submit",class:"btn",text:!last?"Next":mode==="edit"?"Save changes":mode==="more"?"Send to R&A Consultants":"Get the list"})));
 var form=el("form",{class:"form",novalidate:true,autocomplete:"off"},box);form.onsubmit=function(e){e.preventDefault();next(k,last,P+(i+2),mode)};
 var h=el("h2",{translate:"no"}),dl=el("dl",{class:"facts"}),ul=el("div");
 function side(){h.textContent=(v("business")||"").trim()||inL("New client");dl.textContent="";[["Business form",v("form")],["Turnover",v("turnover")&&"PKR "+words(v("turnover"))],["Financing",v("amount")&&"PKR "+words(v("amount"))]].forEach(function(r){if(r[1])dl.appendChild(el("div",{},el("dt",{text:r[0]}),el("dd",{text:r[1]})))});ul.textContent="";ul.appendChild(mini())}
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
 var hd=el("h2",{class:"f",style:"font-size:20px;margin-bottom:-4px",text:"Existing financing"});
 function vis(){var y=v("existing")==="Yes";hd.hidden=!y;if(y&&!S.fac.length)addF();if(box.hidden===y||!box.firstChild){box.hidden=!y;if(y)draw()}err.hidden=true;sum()}
 g.appendChild(hd);g.appendChild(box);hooks.push(vis);vis()}

// The banker's own details: one line, opened only to change them.
function mine(g){
 var b=el("div",{class:"grid",style:"grid-column:1/-1"});g.appendChild(b);
 b.appendChild(el("div",{class:"mine"},el("div",{},el("b",{translate:"no",text:v("bankerName")}),el("span",{translate:"no",text:v("bank")+", "+v("branch")})),el("button",{type:"button",class:"txt","aria-label":"Change your details",text:"Change",onclick:function(){
  b.textContent="";b.appendChild(el("h2",{class:"f",style:"font-size:20px",text:"Your details"}));BANKER.forEach(function(f){b.appendChild(field(f))});b.querySelector("input").focus()}})))}
function consent(g){
 var c=el("input",{type:"checkbox",id:"agree"}),er=el("p",{class:"err",hidden:true,text:"Tick this box to continue"});c.checked=S.consent;c.onchange=function(){S.consent=c.checked;er.hidden=true;keep()};
 g.appendChild(el("div",{class:"consent"},el("label",{class:"ck"},c,"My client has agreed to share these details with R&A Consultants for the preparation of financial statements."),er));
 g.appendChild(el("div",{style:"position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)","aria-hidden":"true"},el("input",{type:"text",tabindex:"-1",autocomplete:"off",oninput:function(){trap=this.value}})))}

function next(k,last,to,mode){
 var bad=[];stepBox.querySelectorAll(".f").forEach(function(w){if(w._f&&!w.closest("[hidden]")&&!check(w))bad.push(w)});
 if(k===2&&v("existing")==="Yes"){var e0=stepBox.querySelector(".facerr"),bl=S.fac.filter(blankFac);
  if(bl.length&&S.fac.length>bl.length){S.fac=S.fac.filter(function(x){return bl.indexOf(x)<0});keep();S._draw();bad=[];stepBox.querySelectorAll(".f").forEach(function(w){if(w._f&&!w.closest("[hidden]")&&!check(w))bad.push(w)})}
  if(!bad.length){var un=S.fac.filter(function(x){return!facDone(x)})[0];if(un!=null){S.fo=un;S._draw();next(k,last,to,mode);return}
   if(S.fac.length>1&&S.fac.every(function(x){return v("x"+x+"_type")==="Other"})){e0.hidden=false;S.fo=S.fac[0];S._draw();e0=stepBox.querySelector(".facerr");e0.hidden=false;e0.scrollIntoView({block:"center"});return}}}
 if(bad.length){var t=bad[0].querySelector("input:not(:disabled),select,button.in");t.focus({preventScroll:true});bad[0].scrollIntoView({block:"center"});return}
 if(k===0&&!S.edit&&!S.dup){var nn=function(x){return(x||"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,"")},same=Object.keys(A.list).filter(function(q){return nn(A.list[q].v.business)===nn(v("business"))})[0];
  if(same){dialog("Already in your list",A.list[same].v.business.trim()+" is one of your clients.",null,[["Open this client",function(){S=null;A.draft=null;keep();go("#/client/"+same)}],["Add it again",function(){S.dup=1;keep();next(k,last,to,mode)},"sec"]]);return}}
 var low=k===1&&v("turnover")<1e5?["turnover","a year"]:k===2&&v("amount")<5e4?["amount","of financing"]:null;
 if(low&&S.sure!==low[0]+v(low[0])){dialog("Is this right?",pkr(v(low[0]))+" "+low[1]+".",null,[["Yes, it is right",function(){S.sure=low[0]+v(low[0]);keep();next(k,last,to,mode)}],["Change it",function(){setTimeout(function(){var z=stepBox&&stepBox.querySelector('[data-k="'+low[0]+'"] input');if(z)z.focus()},50)},"sec"]]);return}
 if(mode==="add"&&!S.consent){var ag=$("agree");if(ag){stepBox.querySelector(".consent .err").hidden=false;ag.focus()}else go("#/add/1");return}
 if(!last){if(mode==="more"){var half=A.list[S.edit];["v","ns","fac","n"].forEach(function(q){half[q]=JSON.parse(JSON.stringify(S[q]))});touch(half)}go(to);return} // leaving half way keeps the answers
 var m=meOf(S.v);if(JSON.stringify(m)!==JSON.stringify(A.me)){A.me=m;A.meAt=Date.now();A.meC=0}
 var c=S.edit&&A.list[S.edit],fresh=!c;
 if(fresh){c={id:newId(),key:rid(20),ct:rid(16),files:{},tick:{},lang:LANG,sent:"",remind:"",ref:"",status:"New",fail:0,none:{}};S.due=week();A.list[c.id]=c}
 [["form"],["sector"],["purpose"]].forEach(function(k){if(S.v[k[0]]!=="Other")delete S.v[k[0]+"Other"]});if((S.v.security||[]).indexOf("Other")<0)delete S.v.securityOther;
 Object.keys(S.v).forEach(function(k){var q=k.match(/^x(\d+)_/);if(q&&S.fac.indexOf(+q[1])<0||/_typeOther$/.test(k)&&S.v[k.slice(0,-5)]!=="Other")delete S.v[k]});
 ["v","ns","fac","n","due"].forEach(function(k){c[k]=S[k]});
 var held=c.v.held||[],reg=docs(c).filter(function(d){return d.id==="reg"})[0];
 if(!c.tick.reg&&reg.need.length&&reg.need.every(function(n){return held.indexOf(n)>-1}))c.tick.reg=iso(new Date());
 if(S.edit)A.ed=null;else A.draft=null;S=null;touch(c);later(50);
 app.style.pointerEvents="none";setTimeout(function(){app.style.pointerEvents=""},600); // a double tap must not tick a document
 history.replaceState(null,"","#/client/"+c.id);last0=location.hash;route();if(mode==="more"){refer(c);return}if(!fresh)toast("Changes saved")}
/* ---------- shared parts of a screen ---------- */
function bar(label,back,right){app.appendChild(el("div",{class:"bar",role:"navigation","aria-label":"This page"},el("div",{class:"wrap"},el("button",{type:"button",class:right?"two":"",onclick:back},icon("back"),el("span",{text:label})),el("span",{class:"br"},right,langBtn()))))}
function logo(){return el("img",{src:"logo.png",width:"588",height:"122",alt:"R&A Consultants, taxation and accounting services"})}
var navOn="",TABS=[["#/","home","Home"],["#/add/1","plus","Add client"],["#/share","share","Share"],["#/help","help","Help"]];
function showNav(on){navOn=on;if(!on)return;nav.hidden=false;nav.setAttribute("aria-label",inL("Main")); // the bar stays, so the blue tab can slide to its new place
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
 showNav("home");app.appendChild(el("main",{class:"gate"},el("div",{class:"hero tall"},scene(),el("div",{class:"wrap"},el("div",{class:"r"},el("div",{class:"plate"},logo()),langBtn()),
  el("h1",{tabindex:"-1","data-focus":true,text:"Get client documents in on time"}),
  el("p",{class:"lead",text:"Add a client, send the document list on WhatsApp, and see what has arrived."}))),el("div",{class:"in0"},
  el("div",{class:"stack"},el("a",{class:"btn",href:"#/add/1",text:A.draft?"Continue adding your client":"Add your first client"}),el("p",{class:"small",text:"6 short answers. No account needed."}),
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
function home(){
 sweep();var all=Object.keys(A.list).map(function(i){return A.list[i]});
 if(!all.length&&!A.uid){welcome();return}
 showNav("home");
 var nm=first(A.me.bankerName||A.name),body=el("div",{class:"wrap"});
 app.appendChild(el("header",{class:"hero main"},scene(),el("div",{class:"wrap"},el("div",{class:"r"},el("div",{class:"mk"},el("img",{src:"mark.png",width:"248",height:"122",alt:"R&A Consultants"})),el("span",{class:"gap"}),langBtn(),CONFIG.FIREBASE&&el("button",{type:"button",class:"me","aria-label":A.uid?"Your account":"Sign in",onclick:function(){go(A.uid?"#/account":"#/signin")}},icon("me"))),
  el("h1",{tabindex:"-1","data-focus":true},"Assalamualaikum"+(nm?",":""),nm&&el("br"),nm&&el("span",{translate:"no",text:nm})),el("div",{class:"say"},waBtn("WhatsApp us","slim")))));
 app.appendChild(el("main",{class:"sheet"},body));
 function row(c){
  var w=toAsk(c),no=pending(c).length-w.length,mix=(c.files||{}).mix,n=days(c.due),s=stage(c),act=null,L=[];
  if(!finished(c)){
   if(mix)L.push(el("span",{text:count(mix,"photo or file","photos or files")+" being sorted"}));
   if(w.length){L.push(el("span",{text:count(w.length,"document")+" pending"}),el("span",{class:n<=0?"now":"",text:dueText(c)}));act=remindBtn(c,c.sent?"Remind":"Send list","sec")}
   else L.push(no?el("span",{text:"Client does not have "+count(no,"document")}):el("span",{class:"fine"},icon("ok"),"All documents received"));
   if(!w.length&&!s)act=el("button",{type:"button",class:"btn two",text:"Get financials prepared",onclick:function(){askRefer(c)}})}
  if(s)L.push(el("span",{text:s}));
  return el("li",{},el("a",{class:"open",href:"#/client/"+c.id,onclick:function(){homeY=window.scrollY}},towerOf(c,"mini"),el("span",{class:"tx"},el("b",{translate:"no",text:c.v.business}),L)),act)}
 var n1=el("b"),n2=el("b"),stats=el("div",{class:"stats"},el("div",{class:"hd"},el("h2",{text:"Active clients"}),n1),el("div",{class:"hd"},el("h2",{text:"Documents pending"}),n2));
 function up(w){if(w&&w!=="status")return;body.textContent="";all=Object.keys(A.list).map(function(i){return A.list[i]});
  var live=all.filter(function(c){return!finished(c)}),done=all.filter(finished);
  live.sort(function(a,b){var x=toAsk(a).length?0:1,y=toAsk(b).length?0:1;return x-y||(a.due<b.due?-1:a.due>b.due?1:b.at-a.at)});
  roll(n1,live.length);roll(n2,live.reduce(function(t,c){return t+toAsk(c).length},0));body.appendChild(stats);
  if(live.length)body.appendChild(el("ul",{class:"cl"},live.map(row)));
  else body.appendChild(el("div",{class:"none"},el("p",{style:"margin-bottom:18px",text:done.length?"No active clients right now.":"Your clients will show here, with the documents still pending."}),el("a",{class:"btn",href:"#/add/1",onclick:addClick,text:"Add a client"})));
  if(A.draft&&A.draft.v.business)body.insertBefore(el("section",{class:"box half"},el("p",{},el("b",{translate:"no",text:A.draft.v.business}),"Not finished yet"),el("a",{class:"btn sec",href:"#/add/1",text:"Continue"})),body.firstChild);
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
 var x=c.v,L=docs(c),due=el("div",{class:"due"}),pr=el("div",{class:"pr",role:"status"}),gn=el("b",{class:"gn"}),pt=document.createTextNode(""),pb=el("i"),mx=el("p",{class:"mx"}),st=el("div",{class:"save"}),foot=el("div",{class:"stack"}),top=el("div",{class:"stack"}),mid=el("div"),stg=el("p",{class:"fine",style:"margin-top:6px"});
 function up(){
  var w=pending(c),ask=toAsk(c),mix=(c.files||{}).mix,got=L.length-w.length,n=days(c.due),s=stage(c),ref=c.ref==="yes";
  mx.hidden=!mix;mx.textContent=mix?"The client sent "+count(mix,"photo or file","photos or files")+" together. R&A Consultants is sorting them, and this list updates by itself.":"";
  due.textContent="";if(ask.length){due.appendChild(el("span",{},"Documents due ",el("b",{class:n<=0?"now":"",text:(n===0?"today, ":n===1?"tomorrow, ":"")+(n===0||n===1?short(c.due):nice(c.due))})));due.appendChild(el("button",{type:"button",class:"txt noprint","aria-label":"Change the due date",text:"Change",onclick:changeDue}))}
  if(!pr.firstChild){pr.appendChild(gn);pr.appendChild(pt);pr.appendChild(el("div",{"aria-hidden":"true"},pb))}
  pr.className="pr"+(w.length?"":" all");gn.hidden=!w.length;roll(gn,got);pt.data=w.length?" of "+L.length+" received":"All documents received";pb.style.transform="scaleX("+got/L.length+")";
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
  foot.textContent="";top.textContent="";var low=ask.length;
  if(low&&!finished(c))top.appendChild(remindBtn(c,!c.sent?"Send the list on WhatsApp":(c.remind||c.sent)===iso(new Date())?"Sent today: "+low+" pending":"Remind client: "+low+" pending"));
  if(!ref&&c.ref!=="fail"&&!finished(c)){var wait=c.ref==="wait",to=low?foot:top;to.appendChild(el("button",{type:"button",class:"btn"+(low?" sec":""),disabled:wait,text:wait?"Sending\u2026":"Get the financials prepared",onclick:function(){askRefer(c)}},wait&&el("i",{class:"spin"})));to.appendChild(el("p",{class:"small",style:"margin-top:-4px;grid-column:1/-1",text:"We will contact you shortly."}))}
  ff.hidden=!foot.firstChild;tt.hidden=!top.firstChild;if(lg)lg.hidden=!low||finished(c)}
 function changeDue(){var i=el("input",{class:"in",type:"date",min:iso(new Date()),id:"nd"});i.value=c.due;
  dialog("Documents due by",null,el("div",{style:"margin-top:14px"},el("label",{class:"l",for:"nd",style:"position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)",text:"Due date"}),i),[["Save",function(){if(!i.value||i.value<iso(new Date())&&i.value!==c.due){toast("Choose today or a later date");return false}if(i.value!==c.due){c.due=i.value;touch(c);up()}}],["Cancel",null,"sec"]])}
 var seg=el("div",{class:"seg",role:"radiogroup","aria-label":"Message language"},[["en","English"],["ur","اردو"]].map(function(o){var r=el("input",{type:"radio",name:"lang"});r.checked=c.lang===o[0];r.onchange=function(){c.lang=o[0];c.at=Date.now();c.c=0;keep();later(900);up()};return el("label",{},r,el("span",{lang:o[0],text:o[1]}))}));
 var lg,ff=el("div",{class:"acts noprint"},foot),tt=el("div",{class:"acts noprint"},top);
 app.appendChild(el("div",{class:"ph"},el("img",{src:"logo.png",alt:"R&A Consultants"}),el("div",{translate:"no"},x.bankerName,el("br"),x.bank+", "+x.branch,el("br"),x.bankerPhone)));
 app.appendChild(crown(el("div",{},el("h1",{tabindex:"-1","data-focus":true,translate:"no",text:x.business}),
  el("p",{class:"who"},el("span",{translate:"no",text:(x.contact||"").trim()}),(x.contact||"").trim()&&mobile(x.clientPhone)?LANG==="ur"?"، ":", ":"",mobile(x.clientPhone)&&el("a",{href:"tel:+"+mobile(x.clientPhone),text:x.clientPhone})),
  pr,stg)));app.querySelector(".hero").classList.add("one");
 app.appendChild(el("main",{class:"page wrap"},
  due,lg=el("div",{class:"lang noprint"},el("span",{style:"font-weight:600;font-size:15px",text:"Message language"}),seg),tt,mx,
  el("ul",{class:"docs"},L.map(function(d){var i=el("input",{type:"checkbox"}),m=el("em");function t(){var no=(c.none||{})[d.id]&&!c.tick[d.id];m.className=no?"no":"";m.textContent=c.tick[d.id]?short(c.tick[d.id]):no?"Client does not have this":"Pending"}i.checked=!!c.tick[d.id];t();
   i.onchange=function(){buzz(8);if(i.checked)c.tick[d.id]=iso(new Date());else delete c.tick[d.id];t();touch(c);up()};
   hooks.push(function(){i.checked=!!c.tick[d.id];t()});
   return el("li",{},el("label",{},i,el("span",{},el("b",{text:d.en}),el("small",{text:d.enh})),m),attach(c,d.id,d.en))}),
   el("li",{},el("p",{class:"oth"},"Anything else"),attach(c,"other","another document"))),
  el("p",{class:"small noprint",style:"margin-top:12px",text:"Attach a file to send it to R&A Consultants, or tick a document you have on paper. The bank may ask for others."}),
  ff,st,mid,
  el("div",{class:"links noprint"},el("button",{type:"button",class:"txt",text:"Edit details",onclick:function(){edit(c);go("#/edit/"+c.id+"/1")}}),el("button",{type:"button",class:"txt",text:"Save as PDF",onclick:function(){window.print()}}),el("button",{type:"button",class:"txt red",text:"Remove client",onclick:function(){dialog("Remove "+x.business.trim()+"?","It leaves your list on every device. R&A Consultants keeps its own record.",null,[["Remove",function(){drop(c.id);keep();later(300);go("#/");toast("Client removed")}],["Keep it",null,"sec"]])}})),
  null));
 hooks.push(up);up()}

/* ---------- help ---------- */
var installer=null;window.addEventListener("beforeinstallprompt",function(e){e.preventDefault();installer=e});
function help(){
 showNav("help");bar("Help",function(){go("#/")});
 function r(ic,t,s,f,href){return el("li",{},href?el("a",{href:href,target:/^http/.test(href)?"_blank":null,rel:"noopener"},icon(ic),el("span",{},t,s&&el("small",{text:s}))):el("button",{type:"button",onclick:f},icon(ic),el("span",{},t,s&&el("small",{text:s}))))}
 app.appendChild(crown("How it works","Add a client, send the list, and follow what is still pending."));
 app.appendChild(el("main",{class:"page wrap"},
  el("ol",{class:"how"},["Add a client with 6 answers. The document list is made from them.","Send the list on WhatsApp, in English or Urdu. The client opens the link and sends all the photos together.","Attach files that reach you, or tick what you have on paper. Reminders name only what is still pending.","Press \u201cGet the financials prepared\u201d. Two short steps the first time, and we will contact you shortly."].map(function(t){return el("li",{text:t})})),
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
  el("blockquote",{class:"quote"},el("img",{src:"preview.png",width:"1200",height:"630",alt:""}),shareText().split("\n").map(function(t){return el("p",{text:t,dir:/^http/.test(t)?"ltr":null})})),
  el("div",{class:"stack",style:"margin-top:22px"},el("a",{class:"btn wa",target:"_blank",rel:"noopener",href:wa("",shareText())},icon("chat"),"Share on WhatsApp"),
   el("button",{type:"button",class:"btn sec",text:navigator.share?"Share another way":"Copy the message",onclick:function(){if(navigator.share)navigator.share({text:shareText()}).catch(function(){});else navigator.clipboard.writeText(shareText()).then(function(){toast("Copied")},function(){toast("Press and hold the message to copy it")})}}))))}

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
 app.appendChild(el("main",{class:"gate short"},el("div",{class:"hero sub"},scene(),el("div",{class:"wrap"},el("div",{class:"r"},el("a",{class:"plate",href:"#/","aria-label":"Back to the start"},logo()),langBtn()),el("h1",{tabindex:"-1","data-focus":true,text:title}),lead&&el("p",{class:"lead",text:lead}))),el("div",{class:"in0"},parts(m))));getAuth().catch(function(){})}
function say(m,t,good){m.textContent=t;m.hidden=!t;m.className="msg"+(good?" good":"")}
function emailF(){var i=el("input",{class:"in",type:"email",id:"em",name:"email",autocomplete:"username",inputmode:"email",maxlength:120,required:true});i.value=lastEmail;return[i,el("div",{},el("label",{class:"l",for:"em",style:"display:block;font-weight:600;font-size:15px;margin-bottom:7px",text:"Email"}),i)]}
function passF(isNew,label){var i=el("input",{class:"in",type:"password",id:"pw",name:"password",autocomplete:isNew?"new-password":"current-password",maxlength:100,style:"padding-right:52px"}),b=el("button",{type:"button",class:"eye","aria-label":"Show password","aria-pressed":"false",onclick:function(){var s=i.type==="password";i.type=s?"text":"password";b.setAttribute("aria-pressed",String(s));b.setAttribute("aria-label",s?"Hide password":"Show password")}},icon("eye"));
 return[i,el("div",{},el("label",{for:"pw",style:"display:block;font-weight:600;font-size:15px;margin-bottom:7px",text:label||"Password"}),el("div",{style:"position:relative;direction:ltr"},i,b),isNew&&el("p",{class:"hint",text:"At least 8 characters. Do not use your bank password here."}))]}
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
 app.appendChild(crown(el("h1",{tabindex:"-1","data-focus":true,translate:me.bankerName||A.name?"no":null,text:me.bankerName||A.name||"Your account"}),A.email));app.appendChild(el("main",{class:"page wrap"},vf,m,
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

/* ---------- the client's own page: say what is needed, send it all with one button ---------- */
var G={lang:"en",v:{}};
var T={en:{h:"Your business figures",s:"Use the last full year. Estimates are fine.",b:"Business name",y:"Year ended",f:["Total sales","Total purchases","Main expenses","Stock in hand","Money customers owe you","Money you owe suppliers"],go:"Send on WhatsApp",ra:"Send to R&A Consultants",e:"Enter the business name and at least one figure",e1:"Enter at least one figure",o:"\u0627\u0631\u062f\u0648",hint:"Rent, salaries, electricity and similar"},
 ur:{h:"آپ کے کاروباری اعداد",s:"پچھلے پورے سال کے اعداد لکھیں۔ اندازہ بھی ٹھیک ہے۔",b:"کاروبار کا نام",y:"سال کا اختتام",f:["کل فروخت","کل خریداری","بڑے اخراجات","موجودہ اسٹاک","گاہکوں سے وصول ہونے والی رقم","سپلائرز کو دینے والی رقم"],go:"واٹس ایپ پر بھیجیں",ra:"R&A Consultants کو بھیجیں",e:"کاروبار کا نام اور کم از کم ایک رقم لکھیں",e1:"کم از کم ایک رقم لکھیں",o:"English",hint:"کرایہ، تنخواہیں، بجلی وغیرہ"}};
var CT={en:{hi:"Assalamualaikum",need:function(n){return" needs "+(n===1?"1 document":n+" documents")+" to get your financial statements prepared."},none0:"Nothing more is needed from you. Thank you.",no:"I don\u2019t have this",told:" will be told",got:"Received: ",mix:function(n){return(n===1?"1 photo or file":n+" photos or files")+" received. We are sorting them."},
  send:"Send photos",more:"Send another photo",all:"Send them all together. We will sort them.",kinds:"Photos, PDF, Excel or Word",chat:"You can also send them in the same WhatsApp chat.",wait:function(i,n){return"Sending "+i+" of "+n+"\u2026"},now:"Sending",stay:"Please keep this page open.",
  ok:"Received, thank you",okn:function(n){return n===1?"1 file received":n+" files received"},okp:"If there is more to send, send it now, or later from the same link. If anything is missing, we will tell you.",
  part:function(n,m){return n?n+" received, "+m+" not sent":m===1?"Not sent":m+" files not sent"},again:function(n){return n===1?"Send it again":"Send these "+n+" again"},back:"Back to the list",
  fill:"Fill it in here",fign:"A photo of your own accounts is fine.",u:"Only R&A Consultants can open these files. They are used only for your financial statements. To have them deleted, WhatsApp 0334 3832314.",ask:"Ask a question on WhatsApp",w:"Please wait\u2026",bad:"This link did not open. Check your internet and try again, or ask your banker for a new message.",r:"Try again",endh:"This request is finished",end:"Nothing more can be sent from this link. If you still have a document to share, please message your banker or R&A Consultants.",figs:"Send the figures",net:"Not sent. Check your internet and try again.",err:FERR},
 ur:{hi:"السلام علیکم",need:function(n){return" کو آپ کے فنانشل اسٹیٹمنٹس کی تیاری کے لیے "+(n===1?"1\u00a0دستاویز چاہیے۔":n+"\u00a0دستاویزات چاہئیں۔")},none0:"آپ سے اب کچھ اور درکار نہیں۔ شکریہ۔",no:"میرے پاس نہیں",told:" کو بتا دیا جائے گا",got:"موصول: ",mix:function(n){return(n===1?"1 تصویر یا فائل موصول ہو گئی":n+" تصویریں یا فائلیں موصول ہو گئیں")+"۔ ہم انہیں ترتیب دے رہے ہیں۔"},
  send:"تصویریں بھیجیں",more:"ایک اور تصویر بھیجیں",all:"سب ایک ساتھ بھیج دیں، ترتیب ہم لگا لیں گے۔",kinds:"تصویریں، PDF، Excel یا Word",chat:"یا اسی واٹس ایپ چیٹ میں بھیج دیں۔",wait:function(i,n){return n+" میں سے "+i+" بھیجی جا رہی ہے"},now:"بھیجا جا رہا ہے",stay:"یہ صفحہ کھلا رکھیں۔",
  ok:"مل گیا، شکریہ",okn:function(n){return n===1?"1 فائل موصول ہو گئی":n+" فائلیں موصول ہو گئیں"},okp:"کچھ اور بھیجنا ہو تو ابھی بھیج دیں، یا بعد میں اسی لنک سے۔ کچھ رہ گیا تو آپ کو بتا دیا جائے گا۔",
  part:function(n,m){return n?n+" موصول ہو گئیں، "+m+" نہیں بھیجی جا سکیں":m===1?"فائل نہیں بھیجی جا سکی":m+" فائلیں نہیں بھیجی جا سکیں"},again:function(n){return n===1?"دوبارہ بھیجیں":"یہ "+n+" دوبارہ بھیجیں"},back:"فہرست پر واپس جائیں",
  fill:"یہاں لکھیں",fign:"اپنے حساب کتاب کی تصویر بھی ٹھیک ہے۔",u:"یہ فائلیں صرف R&A\u00a0Consultants دیکھ سکتا ہے اور صرف آپ کے فنانشل اسٹیٹمنٹس کے لیے استعمال ہوں گی۔ ختم کروانے کے لیے واٹس ایپ کریں: \u20660334 3832314\u2069",ask:"واٹس ایپ پر سوال پوچھیں",w:"انتظار کریں",bad:"لنک نہیں کھلا۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں، یا اپنے بینکر سے نیا پیغام منگوائیں۔",r:"دوبارہ کوشش کریں",endh:"یہ درخواست مکمل ہو چکی ہے",end:"اس لنک سے اب مزید کچھ نہیں بھیجا جا سکتا۔ اگر کوئی دستاویز باقی ہے تو اپنے بینکر یا R&A\u00a0Consultants کو پیغام بھیجیں۔",figs:"اعداد بھیجیں",net:"نہیں بھیجا جا سکا۔ انٹرنیٹ دیکھ کر دوبارہ کوشش کریں۔",
  err:{photo:"یہ تصویر نہیں کھل سکی۔ اس کا اسکرین شاٹ لے کر بھیجیں، یا PDF بھیجیں۔",type:"PDF، تصویر، Excel یا Word فائل بھیجیں۔",macro:"اس Excel فائل میں میکرو ہیں۔ اسے PDF بنا کر بھیجیں۔",locked:"اس Excel فائل پر پاس ورڈ ہے۔ پاس ورڈ ہٹا کر بھیجیں، یا PDF بھیجیں۔",big:"یہ فائل 10 MB سے بڑی ہے۔ چھوٹی فائل بھیجیں۔",many:"40 فائلیں پہلے ہی آ چکی ہیں۔ باقی واٹس ایپ پر بھیج دیں۔",closed:"یہ درخواست مکمل ہو چکی ہے۔ اپنے بینکر کو پیغام بھیجیں۔",busy:"اس وقت بہت سی فائلیں آ رہی ہیں۔ چند منٹ بعد دوبارہ کوشش کریں۔"}}};
var CV=null,CK="";
function guest(){
 var q=new URLSearchParams(location.hash.slice(1)),c=(q.get("c")||"").split("."),id=(c[0]||q.get("figures")||"").replace(/[^A-Z0-9-]/g,"").slice(0,24),tk=(c[1]||"").replace(/[^\w-]/g,"");
 if(tk&&q.has("b"))history.replaceState(null,"","#c="+id+"."+tk+(q.get("l")==="ur"?"&l=ur":"")); // older links carried the business name
 if(CK!==location.hash){CK=location.hash;CV=tk?{s:"load"}:null;G={lang:q.get("l")==="ur"||!q.get("l")&&/^ur/i.test(navigator.language||"")?"ur":"en",v:{b:tk?"":(q.get("b")||"").slice(0,60)}};if(tk)ask()}
 var ur=G.lang==="ur",t=T[G.lang],ct=CT[G.lang];
 if(ur)urduFont();
 function ask(){CV={s:"load"};post({action:"client",id:id,t:tk}).then(function(j){CV=j;CV.s="ok"},function(e){CV={s:e==="closed"?"closed":"bad"}}).then(function(){if(/^#(c|figures)=/.test(location.hash))guest()})}
 app.textContent="";hooks=[];stepBox=null;nav.hidden=true;document.title="R&A Consultants";
 var body=el("div",{class:ur?"ur":"",lang:G.lang}),hw=el("div",{class:ur?"ur":"",lang:G.lang});
 function head(h,p){hw.textContent="";hw.appendChild(h);if(p)hw.appendChild(p)}
 app.appendChild(el("header",{class:"hero sub guest"},scene(),el("div",{class:"wrap"},el("div",{class:"r"},el("div",{class:"plate"},logo()),langSlide(G.lang,function(l){G.lang=l;guest()},function(){return G.busy})),hw)));
 app.appendChild(el("main",{class:"fig"},body));
 function add(){for(var i=0;i<arguments.length;i++)if(arguments[i])body.appendChild(arguments[i])}
 function top(){window.scrollTo(0,0);var h=hw.querySelector("h1");if(h)h.focus({preventScroll:true})}
 function H(x){return el("h1",{tabindex:"-1",text:x})}
 var waq=el("a",{class:"txt qa",target:"_blank",rel:"noopener",href:wa(CONFIG.WHATSAPP,"Assalam o Alaikum.\nReference: "+id)},icon("chat"),ct.ask);
 if(CV&&CV.s==="load"){head(el("p",{class:"lead",role:"status",text:ct.w}));add(el("div",{class:"bones","aria-hidden":"true"},[1,2,3,4].map(function(){return el("i")})));return}
 if(CV&&CV.s==="bad"){head(el("p",{class:"lead",role:"alert",text:ct.bad}));add(el("button",{type:"button",class:"btn",text:ct.r,onclick:function(){ask();guest()}}));return}
 if(CV&&CV.s==="closed"){head(H(ct.endh),el("p",{class:"lead",role:"alert",text:ct.end}));add(el("a",{class:"btn wa",target:"_blank",rel:"noopener",href:wa(CONFIG.WHATSAPP,"")},icon("chat"),ct.ask));return}
 if(!CV){head(H(t.h),el("p",{class:"lead",text:t.s}));figures();return}
 CV.none=CV.none||{};CV.files=CV.files||{};
 function isIn(d){return!!CV.files[d.id]||d.id==="fig"&&CV.figures||(CV.received||"").toLowerCase().indexOf(d.en.toLowerCase()+" (")>-1}
 var L=docs({v:{form:CV.form.indexOf("Other")===0?"Other":CV.form,fs:CV.fs,fsPrev:CV.fsPrev,existing:CV.existing}}),open=L.filter(function(d){return!isIn(d)}),got=L.filter(isIn),want=open.filter(function(d){return!CV.none[d.id]}),name=CV.banker;
 function pick(label,cls){var i=el("input",{type:"file",multiple:true,accept:ACC,tabindex:"-1","aria-hidden":"true",class:"fi"});
  i.onchange=function(){if(i.files.length)go2([].slice.call(i.files),want.length===1&&!CV.files.mix?want[0].id:"mix",0)};
  return[el("button",{type:"button",class:"btn big "+(cls||""),onclick:function(){i.click()}},icon("cam"),label),i]}
 async function go2(list,doc,had){
  if(G.busy)return;G.busy=1;body.textContent="";var st=el("b",{role:"status"}),b=el("i");head(H(ct.now),el("p",{class:"lead",text:ct.stay}));
  body.appendChild(el("div",{class:"load"},st,el("div",{class:"pr","aria-hidden":"true"},el("div",{},b))));top();
  var r=await sendAll({id:id,t:tk},doc,list,function(i,n){st.textContent=ct.wait(i,n);b.style.transform="scaleX("+(i-.5)/n+")"});
  G.busy=0;G.doc=doc;G.n=had+r.n;G.left=r.left;G.view="sent";if(r.files)CV.files=r.files;guest();document.querySelector(".guest h1").focus({preventScroll:true});window.scrollTo(0,0);if(r.n)buzz(12)}
 if(G.view==="sent"){
  var bad=G.left,re=bad.filter(function(x){return x.why==="net"||x.why==="busy"});
  if(bad.length){head(H(ct.part(G.n,bad.length)));
   add(el("div",{role:"alert"},el("ul",{class:"fail"},bad.map(function(x){return el("li",{},el("bdi",{text:x.f.name}),el("span",{text:x.why==="net"?ct.net:ct.err[x.why]}))}))));
   if(re.length)add(el("button",{type:"button",class:"btn big",text:ct.again(re.length),onclick:function(){go2(re.map(function(x){return x.f}),G.doc,G.n)}}));
  }else{head(H(ct.ok),el("p",{class:"lead",text:ct.okn(G.n)}));add(el("p",{class:"say",text:ct.okp}))}
  var p0=pick(ct.more,"sec");add(el("div",{class:"stack"},p0,el("button",{type:"button",class:"txt",text:ct.back,onclick:function(){G.view="";guest();top()}})),waq);return}
 head(H(ct.hi),want.length?el("p",{class:"lead"},el("bdi",{text:name}),ct.need(want.length)):el("p",{class:"lead",text:ct.none0}));
 if(CV.files.mix)add(el("p",{class:"have"},icon("ok"),el("span",{text:ct.mix(CV.files.mix)})));
 if(got.length)add(el("p",{class:"have"},icon("ok"),el("span",{},ct.got+got.map(function(d){return ur?d.ur:d.en}).join(ur?"، ":", "))));
 if(open.length)add(el("ul",{class:"need"},open.map(function(d){var off=!!CV.none[d.id],nm=ur?d.ur:d.en,fig=d.id==="fig";
  var b=el("button",{type:"button",class:"non","aria-pressed":String(off),"aria-label":ct.no+": "+nm,onclick:function(){var was=off;b.disabled=true;
    function put(on){if(on)CV.none[d.id]=1;else delete CV.none[d.id]}put(!was);
    post({action:"none",id:id,t:tk,doc:d.id,on:!was}).catch(function(){put(was);G.oops=d.id}).then(function(){if(G.busy||G.view)return;var y=window.scrollY;guest();window.scrollTo(0,y);var z=document.querySelector('[data-d="'+d.id+'"] .non');if(z)z.focus({preventScroll:true});G.oops=""})}},off&&icon("ok"),ct.no);
  return el("li",{"data-d":d.id,class:off?"off":""},el("span",{},el("b",{text:nm}),off?el("small",{},el("bdi",{text:name}),ct.told):el("small",{text:fig?ct.fign:ur?d.urh:d.enh}),G.oops===d.id&&el("small",{class:"now",role:"alert",text:ct.net}),
   fig&&!off&&el("button",{type:"button",class:"txt",text:ct.fill,onclick:function(){G.view="fig";guest();top()}})),b)})));
 if(G.view==="fig"){body.textContent="";head(H(t.h),el("p",{class:"lead",text:t.s}));figures();add(el("button",{type:"button",class:"txt",style:"margin-top:10px",text:ct.back,onclick:function(){G.view="";guest();top()}}));return}
 var pk=pick(want.length?ct.send:ct.more,want.length?"":"sec");
 add(el("div",{class:"send"},pk,want.length>0&&el("p",{text:ct.all})),el("p",{class:"small mid",text:ct.chat}),el("p",{class:"small mid",text:ct.kinds}),waq,el("p",{class:"small",text:ct.u}));
 function figures(){
  var g=el("div",{class:"grid"}),er=el("p",{class:"err",role:"alert",hidden:true,text:CV?t.e1:t.e});
  if(!CV){var nm=el("input",{class:"in nm",id:"gb",maxlength:120,autocomplete:"organization"});nm.value=G.v.b||"";nm.oninput=function(){G.v.b=nm.value;er.hidden=true};g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:"gb",text:t.b}),nm))}
  var ys=["June "+FY,"June "+(FY-1),"December "+(Y-1),"December "+(Y-2)],sel=el("select",{class:"in",id:"gy"},ys.map(function(y){return el("option",{text:y,value:y})}));sel.value=G.v.y||(G.v.y=ys[0]);sel.onchange=function(){G.v.y=sel.value};
  g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:"gy",text:t.y}),sel));
  t.f.forEach(function(l,i){var k="g"+i,inp=el("input",{class:"in",id:k,inputmode:"numeric",maxlength:17,autocomplete:"off"}),w=el("b");
   function wd(){w.textContent=G.v[i]>=1e5?"PKR "+words(G.v[i]):""}
   inp.value=G.v[i]?commas(G.v[i]):"";inp.oninput=function(){var d=digits(inp.value).slice(0,13);inp.value=d?commas(+d):"";G.v[i]=d?+d:"";wd();er.hidden=true};wd();
   g.appendChild(el("div",{class:"f"},el("label",{class:"l",for:k},l,i===2&&el("span",{class:"opt",text:" ("+t.hint+")"})),el("div",{class:"aff pkr"},el("span",{class:"u",text:"PKR"}),inp),el("div",{class:"under"},w)))});
  function any(){return[0,1,2,3,4,5].some(function(i){return G.v[i]>0})}
  if(!CV){
   var msg=function(){return"*"+(G.v.b||"").trim()+"*\n"+T.en.y+": "+G.v.y+(id?"\nReference: "+id:"")+"\n\n"+T.en.f.map(function(l,i){return l+": "+(G.v[i]===undefined||G.v[i]===""?"not given":pkr(G.v[i]))}).join("\n")};
   var a=function(n,cls,l){return el("a",{class:"btn "+cls,target:"_blank",rel:"noopener",href:"https://wa.me/",onclick:function(e){if(!(G.v.b||"").trim()||!any()){e.preventDefault();er.hidden=false;return}this.href=wa(n,msg())}},icon("chat"),l)};
   add(g,er,el("div",{class:"stack"},a("","",t.go),a(CONFIG.WHATSAPP,"sec",t.ra)));return}
  add(g,er,el("div",{class:"stack"},el("button",{type:"button",class:"btn big",text:ct.figs,onclick:function(){var b=this;
   if(!any()){er.textContent=t.e1;er.hidden=false;return}er.hidden=true;b.disabled=true;b.textContent=ct.w;b.appendChild(el("i",{class:"spin"}));
   post({action:"figures",id:id,t:tk,year:G.v.y,values:[0,1,2,3,4,5].map(function(i){return G.v[i]||""})}).then(function(){CV.figures=true;G.view="";guest();top()},function(){er.textContent=ct.net;er.hidden=false;b.disabled=false;b.textContent=ct.figs})}})))}}

Object.keys(CT.ur.err).forEach(function(k){U[FERR[k]]=CT.ur.err[k]}); // the same words the client sees
U[FERR.many]="اس کلائنٹ کی 40 فائلیں پہلے ہی آ چکی ہیں۔ باقی واٹس ایپ پر بھیج دیں۔";U[FERR.closed]="یہ درخواست مکمل ہو چکی ہے، اب یہاں مزید کچھ نہیں بھیجا جا سکتا۔";
/* ---------- which screen ---------- */
var started=false;
var SCREENS={add:function(p){addScreen(+p[1])},edit:function(p){addScreen(+p[2],p[1],"edit")},more:function(p){addScreen(+p[2],p[1],"more")},client:function(p){client(p[1])},share:sharePage,help:help,signin:signin,join:join,reset:reset,account:account};
function route(){
 var h=location.hash;if(/^#(c|figures)=/.test(h)){docLang("en");guest();return}docLang(LANG);
 var p=h.replace(/^#\/?/,"").split("/");app.textContent="";hooks=[];stepBox=null;navOn="";document.documentElement.classList.remove("back");document.querySelectorAll("dialog").forEach(function(d){d.remove()});
 if(p[0]!=="add"&&p[0]!=="edit"&&p[0]!=="more"&&p[0]!=="account")S=null;
 if(p[0]!=="edit"&&p[0]!=="more"&&A.ed){A.ed=null;keep()}
 if(p[0]!=="join"&&p[0]!=="signin"&&p[0]!=="reset"&&after&&p[0]!=="add")after="";
 if(!CONFIG.FIREBASE&&/^(join|signin|reset|account)$/.test(p[0]))p=[""];
 if(A.uid&&/^(join|signin)$/.test(p[0]))p=[""];
 (has(SCREENS,p[0])?SCREENS[p[0]]:home)(p);
 nav.hidden=!navOn;var t=app.querySelector("h1");document.title=(p[0]?t&&(t.getAttribute("translate")?t.textContent:inL(t.textContent))+" | ":"")+"R&A Consultants";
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
