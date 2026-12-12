import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/LeadFormBuilder.module.css';



const DKEY='prowess.crm.formbuilder.draft.v1';
const BT=['Manufacturer','EPC contractor','Trader','Distributor','Service provider','OEM'];
const IND=['Manufacturing','Engineering','EPC contractor','Trading','Distribution','IT services','Pharma & chemicals','Food processing'];
const SRC=['Trade exhibition','Referral','Website enquiry','IndiaMART','TradeIndia','WhatsApp','Cold calling','Channel partner','LinkedIn','Existing customer'];
const PROD=['Conveyor systems','Control panels','Industrial automation','Material handling','Cold-storage units','Racking systems','Robotic welding','SCADA & IIoT'];
const STATES=['Maharashtra','Gujarat','Goa','Karnataka','Tamil Nadu','Telangana','Kerala','Haryana','Delhi','Uttar Pradesh','Punjab','Rajasthan','Madhya Pradesh','West Bengal','Jharkhand','Odisha'];
const ROLES=[['sales','Sales executive'],['manager','Sales manager'],['director','Management']];
const RSHORT={sales:'Sales',manager:'Managers',director:'Management'};
const ALLR=['sales','manager','director'];
const TYPES={text:['Single line','short_text'],area:['Paragraph','notes'],number:['Number','pin'],currency:['Currency (₹)','currency_rupee'],date:['Date','calendar_today'],select:['Dropdown','arrow_drop_down_circle'],multi:['Multi-select','checklist'],chips:['Choice chips','radio_button_checked'],check:['Checkbox','check_box'],phone:['Phone','call'],email:['Email','mail'],url:['URL','link']};
const CHOICE=['select','multi','chips'];
const STD={name:['Lead name','text',1],company:['Company name','text',1],contact:['Contact person','text',1],designation:['Designation','text'],mobile:['Mobile number','phone',1],alt:['Alternate mobile','phone'],email:['Email','email'],website:['Website','url'],
 btype:['Business type','select',1,BT,'Business type master'],industry:['Industry','select',0,IND,'Industry master'],source:['Lead source','select',0,SRC,'Lead source master'],value:['Estimated business potential (₹ lakh)','currency'],product:['Product / service interest','select',0,PROD,'Product catalogue'],req:['Requirement description','area'],
 country:['Country','text'],state:['State','select',0,STATES,'State master'],city:['City','text'],pincode:['Pincode','text'],address:['Address','area'],
 owner:['Assigned employee','select',1,['Assigned by lead rules'],'Employee master'],branch:['Branch','select',0,['Pune HQ','Mumbai','Ahmedabad','Bengaluru','Gurugram','Kolkata'],'Branch master'],priority:['Priority','chips',0,['Hot','Warm','Cold'],'Priority master'],status:['Lead status','chips',1,['New','Contacted','Qualified'],'Lead status master']};
const LOCKREQ=['name','company','contact','mobile','owner'];
const clone=o=>JSON.parse(JSON.stringify(o));
const sf=(key,o)=>({key,std:true,label:STD[key][0],req:false,full:false,ph:'',help:'',roles:ALLR.slice(),mobile:true,cond:null,...(o||{})});
const cf=(key,type,label,o)=>({key:'cf_'+key,std:false,type,label,req:false,full:false,ph:'',help:'',roles:ALLR.slice(),mobile:true,cond:null,opts:[],...(o||{})});
const baseSecs=()=>[
 {id:'s1',title:'Basic information',sub:'Who the lead is and how to reach them',cols:2,fields:[sf('name',{req:true,full:true,ph:'e.g. Conveyor systems for new plant'}),sf('company',{req:true,ph:'Registered business name'}),sf('contact',{req:true}),sf('designation',{ph:'e.g. Purchase Head'}),sf('mobile',{req:true,ph:'10-digit mobile'}),sf('alt'),sf('email',{ph:'name@company.in'}),sf('website',{ph:'www.company.in'})]},
 {id:'s2',title:'Business information',sub:'What they need and how large the opportunity is',cols:2,fields:[sf('btype',{help:'Decides which form layout is used'}),sf('industry',{req:true}),sf('source',{req:true}),sf('value',{ph:'e.g. 45'}),sf('product',{full:true}),sf('req',{full:true,ph:'Scope, quantities, timelines, decision makers'})]},
 {id:'s3',title:'Location',sub:'Where the customer is based',cols:2,fields:[sf('country'),sf('state',{req:true}),sf('city',{req:true}),sf('pincode',{ph:'6 digits'}),sf('address',{full:true})]},
 {id:'s4',title:'Assignment',sub:'Owner, branch, priority and status',cols:2,fields:[sf('owner',{req:true,roles:ALLR.slice()}),sf('branch',{roles:['manager','director']}),sf('priority'),sf('status')]}];
const mkL=(id,name,desc,extra,mut)=>{const secs=baseSecs();if(mut)mut(secs);if(extra)secs.splice(2,0,extra);return{id,name,desc,secs};};
const DEF=()=>({version:3,def:'std',
 rules:{Manufacturer:'mfg',OEM:'mfg','EPC contractor':'epc',Trader:'trd',Distributor:'trd','Service provider':'svc'},
 layouts:[
  mkL('std','Standard','Default form for all leads'),
  mkL('mfg','Manufacturing','Plant buyers and OEMs',{id:'x1',title:'Plant & process',sub:'Capacity, application and buying timeline',cols:2,fields:[cf('capacity','number','Plant capacity (TPD)',{lib:'cf1',min:'0'}),cf('process','select','Process / application',{opts:['Bulk material handling','Assembly line','Packaging','Warehousing','Process plant']}),cf('volume','number','Annual production volume (units)'),cf('automation','chips','Current automation level',{opts:['Manual','Semi-automatic','Fully automatic']}),cf('timeline','select','Decision timeline',{req:true,opts:['This quarter','Next quarter','6–12 months','Over a year']})]},s=>{s[0].fields=s[0].fields.filter(f=>f.key!=='website');}),
  mkL('epc','EPC projects','Project-based enquiries through consultants and tenders',{id:'x2',title:'Project details',sub:'Project, consultant and tender stage',cols:2,fields:[cf('project','text','Project name',{req:true,full:true,ph:'e.g. 2×660 MW thermal plant, coal handling'}),cf('endclient','text','End client'),cf('pmc','text','Consultant / PMC'),cf('pvalue','currency','Project value (₹ crore)'),cf('stage','chips','Project stage',{req:true,opts:['Concept','DPR','Tender','Award','Execution']}),cf('tenderdue','date','Tender due date',{req:true,cond:{f:'cf_stage',op:'is',v:'Tender'}}),cf('scope','area','Scope of supply',{full:true,ph:'Equipment, quantities and battery limits'})]}),
  mkL('trd','Trading & distribution','Repeat buyers ordering catalogue items',{id:'x3',title:'Trade terms',sub:'Volumes, brands and commercial terms',cols:2,fields:[cf('gstin','text','GSTIN',{ph:'15-character GSTIN'}),cf('monthly','number','Monthly requirement (units)'),cf('brands','multi','Preferred brands',{full:true,opts:['Siemens','ABB','Schneider','Rockwell','Mitsubishi','Delta']}),cf('credit','select','Credit terms requested',{opts:['Advance','30 days','45 days','60 days']}),cf('delivery','text','Delivery location')]}),
  mkL('svc','Service & AMC','Breakdown, spares and maintenance enquiries',{id:'x4',title:'Equipment & service',sub:'What is installed and what service is needed',cols:2,fields:[cf('make','text','Equipment make'),cf('model','text','Model / serial no.'),cf('since','date','Installed since'),cf('warranty','chips','Under warranty',{opts:['Yes','No','Not sure']}),cf('service','chips','Service required',{req:true,full:true,opts:['Breakdown','Preventive maintenance','AMC','Spares','Retrofit']}),cf('amc','check','Interested in an annual maintenance contract',{full:true,cond:{f:'cf_service',op:'not',v:'AMC'}})]})],
 history:[{v:3,by:'Rahul Joshi · Prowess support',at:'2026-11-24T16:40',note:'Added Plant & process section to the Manufacturing layout'},{v:2,by:'Rahul Joshi · Prowess support',at:'2026-11-12T11:05',note:'Created EPC projects, Trading & distribution and Service & AMC layouts'},{v:1,by:'Prowess onboarding',at:'2026-10-28T10:00',note:'Initial lead form from the Standard template'}]});
const ftype=f=>f.std?STD[f.key][1]:f.type;
const fopts=f=>f.std?(STD[f.key][3]||[]):(f.opts||[]);
const isCore=f=>f.std&&!!STD[f.key][2];
const filled=v=>Array.isArray(v)?v.length>0:!!v;
const condOK=(c,d)=>{if(!c)return true;const v=d[c.f];if(c.op==='filled')return filled(v);if(c.op==='empty')return !filled(v);const has=Array.isArray(v)?v.includes(c.v):v===c.v;return c.op==='is'?has:!has;};
const fmtAt=iso=>{const d=new Date(iso);return d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'})+', '+iso.slice(11,16);};
const nowISO=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes());};
const LIBT={Number:'number',Text:'text',Dropdown:'select','Yes / No':'check',Date:'date','Multi-select':'multi',Currency:'currency'};
const seg=(on)=>({bg:on?'#fff':'transparent',fg:on?'#0B1630':'#4F5B76',sh:on?'0 1px 2px rgba(11,22,48,.12)':'none'});
const sw=(on,dis)=>({bg:on?'#1747C4':'#C9D3E6',j:on?'flex-end':'flex-start',op:dis?.5:1,cursor:dis?'not-allowed':'pointer'});

class LeadFormBuilder extends React.Component {
  state=(()=>{const pc=this.props.config;const pub=pc&&pc.layouts?clone(pc):DEF();let sv=null;try{sv=JSON.parse(localStorage.getItem(DKEY)||'null');}catch(e){}
    const ok=sv&&sv.draft&&sv.base===pub.version;
    return{pub,draft:ok?sv.draft:clone(pub),log:ok?(sv.log||[]):[],lid:(sv&&sv.lid)||'std',sel:{kind:'layout'},mode:'design',libTab:'types',q:'',drag:null,over:null,menu:null,drawer:false,pubOpen:false,pubNote:'',pv:{role:'sales',device:'desktop',data:{}},vw:window.innerWidth,toast:''};})();
  componentDidMount(){this._rs=()=>this.setState({vw:window.innerWidth});window.addEventListener('resize',this._rs);if(this.props.embedded&&!(this.props.config&&this.props.config.layouts)&&this.props.publish)this.props.publish(clone(this.state.pub));}
  componentWillUnmount(){window.removeEventListener('resize',this._rs);clearTimeout(this._tt);}
  componentDidUpdate(){const s=this.state;try{localStorage.setItem(DKEY,JSON.stringify({base:s.pub.version,draft:s.draft,log:s.log,lid:s.lid}));}catch(e){}}
  say(m){if(this.props.toast){this.props.toast(m);return;}clearTimeout(this._tt);this.setState({toast:m});this._tt=setTimeout(()=>this.setState({toast:''}),3200);}
  curL(d){d=d||this.state.draft;return d.layouts.find(l=>l.id===this.state.lid)||d.layouts[0];}
  findF(L,key){for(const sec of L.secs){const i=sec.fields.findIndex(f=>f.key===key);if(i>=0)return{sec,i,f:sec.fields[i]};}return null;}
  mut(desc,fn){this.setState(s=>{const d=clone(s.draft);const L=d.layouts.find(l=>l.id===s.lid)||d.layouts[0];const r=fn(d,L,s)||{};const t=desc?L.name+': '+desc:'';const log=t?s.log.filter(x=>x!==t).concat([t]).slice(-40):s.log;return{draft:d,log,...r};});}
  targetSec(L){const s=this.state;if(s.sel.kind==='section'&&L.secs.find(x=>x.id===s.sel.sec))return s.sel.sec;if(s.sel.kind==='field'){const p=this.findF(L,s.sel.key);if(p)return p.sec.id;}const c=L.secs.filter(x=>!x.fields.some(f=>f.key==='owner'));return (c[c.length-1]||L.secs[0]).id;}
  uniq(d,base){const used=new Set();d.layouts.forEach(l=>l.secs.forEach(s=>s.fields.forEach(f=>used.add(f.key))));if(!used.has(base))return base;let n=2;while(used.has(base+'_'+n))n++;return base+'_'+n;}
  ins(L,f,secId,idx){const sec=L.secs.find(x=>x.id===secId)||L.secs[0];if(idx==null||idx>sec.fields.length)sec.fields.push(f);else sec.fields.splice(idx,0,f);}
  addCustom(type,secId,idx){const nm='New '+TYPES[type][0].toLowerCase().replace(' (₹)','')+' field';this.mut('Added "'+nm+'"',(d,L)=>{const k=this.uniq(d,'cf_field');this.ins(L,cf(k.slice(3),type,nm,CHOICE.includes(type)?{opts:['Option 1','Option 2']}:{}),secId||this.targetSec(L),idx);return{sel:{kind:'field',key:k},drawer:true};});}
  addStd(key,secId,idx){this.mut('Added "'+STD[key][0]+'"',(d,L)=>{if(this.findF(L,key))return;this.ins(L,sf(key),secId||this.targetSec(L),idx);return{sel:{kind:'field',key},drawer:true};});}
  addLib(it,secId,idx){this.mut('Added "'+it.label+'"',(d,L)=>{if(this.findF(L,it.key))return;this.ins(L,{...clone(it.f),cond:null},secId||this.targetSec(L),idx);return{sel:{kind:'field',key:it.key},drawer:true};});}
  drop(secId,idx){const dg=this.state.drag;this.setState({drag:null,over:null});if(!dg)return;
    if(dg.from==='canvas')this.mut('Moved "'+dg.label+'"',(d,L)=>{const p=this.findF(L,dg.key);if(!p)return;const t=L.secs.find(x=>x.id===secId);if(!t)return;p.sec.fields.splice(p.i,1);let j=idx;if(p.sec===t&&p.i<idx)j--;t.fields.splice(Math.max(0,j),0,p.f);});
    else if(dg.from==='type')this.addCustom(dg.type,secId,idx);else if(dg.from==='std')this.addStd(dg.key,secId,idx);else if(dg.from==='lib')this.addLib(dg.it,secId,idx);}
  moveF(key,dir){this.mut('Reordered fields',(d,L)=>{const p=this.findF(L,key);if(!p)return;const j=p.i+dir;if(j>=0&&j<p.sec.fields.length){p.sec.fields.splice(p.i,1);p.sec.fields.splice(j,0,p.f);return;}const si=L.secs.indexOf(p.sec)+dir;if(si<0||si>=L.secs.length)return;p.sec.fields.splice(p.i,1);const ns=L.secs[si];if(dir<0)ns.fields.push(p.f);else ns.fields.unshift(p.f);});}
  removeF(key){const L=this.curL();const p=this.findF(L,key);if(!p)return;if(isCore(p.f)){this.say(p.f.label+' is a core field. You can rename or move it, but not remove it.');return;}
    this.mut((p.f.std?'Removed "':'Deleted "')+p.f.label+'"',(d,L2)=>{const q=this.findF(L2,key);q.sec.fields.splice(q.i,1);L2.secs.forEach(s=>s.fields.forEach(f=>{if(f.cond&&f.cond.f===key)f.cond=null;}));return{sel:{kind:'section',sec:q.sec.id}};});}
  dupF(key){this.mut('Duplicated a field',(d,L)=>{const p=this.findF(L,key);if(!p||p.f.std)return;const k=this.uniq(d,p.f.key);p.sec.fields.splice(p.i+1,0,{...clone(p.f),key:k,label:p.f.label+' (copy)',lib:undefined});return{sel:{kind:'field',key:k}};});}
  setF(key,patch,desc){this.mut(desc,(d,L)=>{const p=this.findF(L,key);if(p)Object.assign(p.f,patch);});}
  renameKey(old,raw){let nk='cf_'+raw.replace(/^cf_?/,'').toLowerCase().replace(/[^a-z0-9_]/g,'_').slice(0,40);if(nk==='cf_'||nk===old)return;
    this.mut('Changed a field key',(d,L)=>{if(L.secs.some(s=>s.fields.some(f=>f.key===nk)))return;const p=this.findF(L,old);if(!p)return;p.f.key=nk;L.secs.forEach(s=>s.fields.forEach(f=>{if(f.cond&&f.cond.f===old)f.cond.f=nk;}));return{sel:{kind:'field',key:nk}};});}
  setSec(id,patch,desc){this.mut(desc,(d,L)=>{const s=L.secs.find(x=>x.id===id);if(s)Object.assign(s,patch);});}
  moveSec(id,dir){this.mut('Reordered sections',(d,L)=>{const i=L.secs.findIndex(x=>x.id===id),j=i+dir;if(i<0||j<0||j>=L.secs.length)return;const [x]=L.secs.splice(i,1);L.secs.splice(j,0,x);});}
  addSection(){this.mut('Added a section',(d,L)=>{const id='s'+Date.now().toString(36);const ai=L.secs.findIndex(x=>x.fields.some(f=>f.key==='owner'));const sec={id,title:'New section',sub:'Describe what this section captures',cols:2,fields:[]};if(ai>=0)L.secs.splice(ai,0,sec);else L.secs.push(sec);return{sel:{kind:'section',sec:id},drawer:true};});}
  delSec(id){const L=this.curL();const sec=L.secs.find(x=>x.id===id);if(!sec)return;if(sec.fields.some(isCore)){this.say('Move the core fields out of this section before deleting it.');return;}
    this.mut('Deleted section "'+sec.title+'"',(d,L2)=>{const i=L2.secs.findIndex(x=>x.id===id);const gone=L2.secs[i].fields.map(f=>f.key);L2.secs.splice(i,1);L2.secs.forEach(s=>s.fields.forEach(f=>{if(f.cond&&gone.includes(f.cond.f))f.cond=null;}));return{sel:{kind:'layout'}};});}
  newLayout(dupName){const s=this.state;const src=this.curL();const id='l'+Date.now().toString(36);const name=dupName?src.name+' (copy)':'Untitled layout';
    this.setState(st=>{const d=clone(st.draft);d.layouts.push({...clone(src),id,name,desc:''});return{draft:d,lid:id,sel:{kind:'layout'},menu:null,drawer:true,log:st.log.concat([name+': Created from '+src.name])};});}
  delLayout(){const s=this.state,d0=s.draft,L=this.curL();if(L.id===d0.def){this.say('Make another layout the default before deleting this one.');return;}
    this.setState(st=>{const d=clone(st.draft);d.layouts=d.layouts.filter(l=>l.id!==L.id);Object.keys(d.rules).forEach(k=>{if(d.rules[k]===L.id)delete d.rules[k];});return{draft:d,lid:d.def,sel:{kind:'layout'},log:st.log.concat(['Deleted layout "'+L.name+'"'])};});}
  toggleBT(bt){const L=this.curL();this.mut((this.state.draft.rules[bt]===L.id?'Unassigned ':'Assigned ')+bt,(d,L2)=>{if(d.rules[bt]===L2.id)delete d.rules[bt];else d.rules[bt]=L2.id;});}
  appliesTxt(d,L){const b=BT.filter(x=>d.rules[x]===L.id);const def=d.def===L.id;const un=BT.filter(x=>!d.rules[x]||!d.layouts.find(l=>l.id===d.rules[x]));if(def)return (b.length?b.join(', ')+' · ':'')+(un.length?un.join(', ')+' · ':'')+'blank (default)';return b.length?b.join(', '):'Not assigned to any business type';}
  condTxt(L,c){const p=this.findF(L,c.f);const n=p?p.f.label:'missing field';return n+(c.op==='is'?' is '+c.v:c.op==='not'?' is not '+c.v:c.op==='filled'?(p&&ftype(p.f)==='check'?' is ticked':' has a value'):(p&&ftype(p.f)==='check'?' is not ticked':' is empty'));}
  issues(){const d=this.state.draft;const err=[],warn=[];
    d.layouts.forEach(L=>{const keys={};L.secs.forEach(sec=>{if(!sec.title.trim())err.push(L.name+': a section has no title');sec.fields.forEach(f=>{if(keys[f.key])err.push(L.name+': field key '+f.key+' is used twice');keys[f.key]=1;if(!f.label.trim())err.push(L.name+': a field ('+f.key+') has no label');if(!f.std&&CHOICE.includes(f.type)&&(f.opts||[]).filter(o=>o.trim()).length<2)err.push(L.name+': "'+f.label+'" needs at least two options');if(f.cond){if(!this.findF(L,f.cond.f))err.push(L.name+': "'+f.label+'" depends on a field that is no longer on the form');else if((f.cond.op==='is'||f.cond.op==='not')&&!f.cond.v)err.push(L.name+': "'+f.label+'" needs a value for its condition');}});if(!sec.fields.length)warn.push(L.name+': section "'+sec.title+'" is empty and will be hidden');});
      if(L.id!==d.def&&!BT.some(b=>d.rules[b]===L.id))warn.push(L.name+' is not assigned to any business type, so nobody will see it');});
    return{err,warn};}
  publish(){const s=this.state;if(this.issues().err.length)return;const v=s.pub.version+1;const note=s.pubNote.trim()||s.log.slice(-2).join('; ')||'Published without changes';
    const pub={...clone(s.draft),version:v,history:[{v,by:this.props.userName||'Rahul Joshi · Prowess support',at:nowISO(),note}].concat(s.pub.history||[])};
    this.setState({pub,draft:clone(pub),log:[],pubOpen:false,pubNote:''});if(this.props.publish)this.props.publish(pub);this.say('Version '+v+' is live. New and edited leads now use these layouts.');}
  pvSet(k,v){this.setState(s=>({pv:{...s.pv,data:{...s.pv.data,[k]:v}}}));}

  renderVals(){
    const s=this.state,d=s.draft,L=this.curL(),pub=s.pub;
    const avail=this.props.avail||s.vw;const wide=avail>=1240,mid=avail>=820;
    const dirty=JSON.stringify([d.layouts,d.rules,d.def])!==JSON.stringify([pub.layouts,pub.rules,pub.def]);
    const iss=s.pubOpen?this.issues():{err:[],warn:[]};
    const stop=fn=>e=>{if(e&&e.stopPropagation)e.stopPropagation();fn();};
    const pubKeys=new Set();pub.layouts.forEach(l=>l.secs.forEach(x=>x.fields.forEach(f=>pubKeys.add(f.key))));
    const r={rootPad:this.props.embedded?'0':'24px',dirty,stBg:dirty?'#FFF4E0':'#E5F4EC',stFg:dirty?'#7A4A00':'#127A4D',stDot:dirty?'#E8A23B':'#2FB37A',
      stLabel:dirty?'Draft · '+s.log.length+' unpublished change'+(s.log.length===1?'':'s'):'Published · v'+pub.version,
      discard:()=>{if(!window.confirm||window.confirm('Discard all unpublished changes?'))this.setState({draft:clone(pub),log:[],sel:{kind:'layout'},lid:pub.layouts.find(l=>l.id===s.lid)?s.lid:pub.def});},
      pubBg:dirty?'#1747C4':'#9AB0E6',pubCursor:dirty?'pointer':'default',pubBtn:'Publish',openPub:()=>{if(dirty)this.setState({pubOpen:true,menu:null});else this.say('Nothing to publish. The live form matches this draft.');},
      curName:L.name,curApplies:this.appliesTxt(d,L),layoutMenuOpen:s.menu==='layouts',toggleLayoutMenu:()=>this.setState({menu:s.menu==='layouts'?null:'layouts'}),
      layoutItems:d.layouts.map(l=>({name:l.name+(l.id===d.def?' · Default':''),applies:this.appliesTxt(d,l),n:l.secs.reduce((a,x)=>a+x.fields.length,0)+' fields',check:l.id===L.id?'check':'',bg:l.id===L.id?'#EEF3FD':'transparent',onClick:()=>this.setState({lid:l.id,menu:null,sel:{kind:'layout'}})})),
      newLayout:()=>this.newLayout(false),
      modeTabs:[['design','Design','edit'],['preview','Preview','visibility'],['history','History','history']].map(([k,l,i])=>({label:l,icon:i,...seg(s.mode===k),onClick:()=>this.setState({mode:k,menu:null})})),
      isDesign:s.mode==='design',isPreview:s.mode==='preview',isHistory:s.mode==='history',
      cols:wide?'252px minmax(0,1fr) 320px':mid?'236px minmax(0,1fr)':'minmax(0,1fr)',showLib:true,libPos:mid?'sticky':'static',panelMaxH:mid?'calc(100vh - 140px)':'340px'};
    const all=[];L.secs.forEach(x=>x.fields.forEach(f=>all.push(f)));const onForm=new Set(all.map(f=>f.key));
    const q=s.q.trim().toLowerCase();const m=t=>!q||t.toLowerCase().includes(q);
    const dragIt=(dg)=>({ds:e=>{try{e.dataTransfer.setData('text/plain','x');e.dataTransfer.effectAllowed='copyMove';}catch(x){}this.setState({drag:dg});},de:()=>this.setState({drag:null,over:null})});
    let items=[];
    if(s.libTab==='types')items=Object.keys(TYPES).filter(k=>m(TYPES[k][0])).map(k=>({icon:TYPES[k][1],label:TYPES[k][0],sub:'New custom field',onClick:()=>this.addCustom(k),...dragIt({from:'type',type:k})}));
    else if(s.libTab==='std')items=Object.keys(STD).filter(k=>!onForm.has(k)&&m(STD[k][0])).map(k=>({icon:TYPES[STD[k][1]][1],label:STD[k][0],sub:'Standard · '+TYPES[STD[k][1]][0],onClick:()=>this.addStd(k),...dragIt({from:'std',key:k})}));
    else{const lib=[];const seen=new Set();(this.props.customLib||[{id:'cf1',label:'Plant capacity (TPD)',type:'Number',opts:'',req:false}]).forEach(c=>{const t=LIBT[c.type]||'text';const key='cf_'+c.label.toLowerCase().replace(/\(.*?\)/g,'').trim().replace(/[^a-z0-9]+/g,'_').slice(0,30);const exists=d.layouts.some(l=>this.findF(l,key))||d.layouts.some(l=>l.secs.some(x=>x.fields.some(f=>f.lib===c.id)));if(exists)return;seen.add(key);lib.push({key,label:c.label,sub:'Settings · '+TYPES[t][0],f:cf(key.slice(3),t,c.label,{req:!!c.req,lib:c.id,opts:t==='select'||t==='multi'?String(c.opts||'').split(',').map(x=>x.trim()).filter(Boolean):[]})});});
      d.layouts.forEach(l=>{if(l.id===L.id)return;l.secs.forEach(x=>x.fields.forEach(f=>{if(f.std||onForm.has(f.key)||seen.has(f.key))return;seen.add(f.key);lib.push({key:f.key,label:f.label,sub:'Used in '+l.name+' · '+TYPES[f.type][0],f});}));});
      items=lib.filter(it=>m(it.label)).map(it=>({icon:TYPES[ftype(it.f)][1],label:it.label,sub:it.sub,onClick:()=>this.addLib(it),...dragIt({from:'lib',it})}));}
    const libCount={types:Object.keys(TYPES).length,std:Object.keys(STD).filter(k=>!onForm.has(k)).length};
    r.libTabs=[['types','Field types'],['std','Standard'+(libCount.std?' '+libCount.std:'')],['lib','Reuse']].map(([k,l])=>({label:l,...seg(s.libTab===k),onClick:()=>this.setState({libTab:k})}));
    r.q=s.q;r.onQ=e=>this.setState({q:e.target.value});r.libItems=items;r.libEmpty=!items.length;
    r.libEmptyTxt=q?'No fields match "'+s.q+'".':s.libTab==='std'?'All standard fields are already on this layout.':'No other custom fields to reuse. Fields you add to other layouts, or define under Settings › Custom fields, appear here.';
    const tsId=this.targetSec(L);r.targetSecName=(L.secs.find(x=>x.id===tsId)||{}).title||'the form';
    const cw=avail-(wide?604:mid?252:0);
    r.secs=L.secs.map((sec,si)=>{const selS=s.sel.kind==='section'&&s.sel.sec===sec.id;const endOv=s.over&&s.over.sec===sec.id&&s.over.i===sec.fields.length;
      return{id:sec.id,title:sec.title||'Untitled section',sub:sec.sub,count:sec.fields.length+' field'+(sec.fields.length===1?'':'s'),border:selS?'#1747C4':'#E2E7F0',onSelect:()=>this.setState({sel:{kind:'section',sec:sec.id},drawer:true}),
        up:stop(()=>this.moveSec(sec.id,-1)),down:stop(()=>this.moveSec(sec.id,1)),upOp:si===0?.35:1,downOp:si===L.secs.length-1?.35:1,
        grid:sec.cols===1||cw<560?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',
        endOver:e=>{e.preventDefault();if(!endOv)this.setState({over:{sec:sec.id,i:sec.fields.length}});},endDrop:e=>{e.preventDefault();this.drop(sec.id,sec.fields.length);},
        endDisplay:s.drag||!sec.fields.length?'flex':'none',endH:'44px',endBorder:endOv?'#1747C4':'#C9D3E6',endBg:endOv?'#EEF3FD':'transparent',endTxt:s.drag?'Drop here':'Drag fields here, or pick a field type on the left',
        fields:sec.fields.map((f,i)=>{const t=ftype(f),core=isCore(f),selF=s.sel.kind==='field'&&s.sel.key===f.key,ov=s.over&&s.over.sec===sec.id&&s.over.i===i;const badges=[];
          if(core)badges.push({t:'Core',icon:'lock',bg:'#F0F3F8',fg:'#4F5B76'});else if(!f.std)badges.push({t:'Custom',icon:'tune',bg:'#EEF3FD',fg:'#11379E'});
          if(f.cond)badges.push({t:'When '+this.condTxt(L,f.cond),icon:'alt_route',bg:'#FFF4E0',fg:'#7A4A00'});
          if(f.roles&&f.roles.length<3)badges.push({t:f.roles.map(x=>RSHORT[x]).join(' & ')+' only',icon:'lock_person',bg:'#F0F3F8',fg:'#2E3A55'});
          if(f.mobile===false)badges.push({t:'Web only',icon:'desktop_windows',bg:'#F0F3F8',fg:'#2E3A55'});
          const ph=f.ph||(CHOICE.includes(t)?(fopts(f).slice(0,3).join(' · ')||'Select'):t==='check'?f.label:t==='date'?'dd-mm-yyyy':'');
          return{label:f.label||'Untitled field',req:f.req||LOCKREQ.includes(f.key),icon:TYPES[t][1],typeLabel:TYPES[t][0],ph,span:f.full?'1 / -1':'auto',fauxH:t==='area'?'60px':'36px',fauxAlign:t==='area'?'flex-start':'center',
            border:selF?'#1747C4':'#E2E7F0',bg:selF?'#F7F9FE':'#fff',dropSh:ov?'0 -4px 0 0 #1747C4':'none',op:s.drag&&s.drag.from==='canvas'&&s.drag.key===f.key?.4:1,
            sel:selF,canDup:!f.std,canDel:!core,up:stop(()=>this.moveF(f.key,-1)),down:stop(()=>this.moveF(f.key,1)),dup:stop(()=>this.dupF(f.key)),del:stop(()=>this.removeF(f.key)),
            hasBadges:badges.length>0,badges,onClick:()=>this.setState({sel:{kind:'field',key:f.key},drawer:true,menu:null}),
            ds:e=>{try{e.dataTransfer.setData('text/plain',f.key);e.dataTransfer.effectAllowed='move';}catch(x){}this.setState({drag:{from:'canvas',key:f.key,label:f.label}});},
            dov:e=>{e.preventDefault();if(!ov)this.setState({over:{sec:sec.id,i}});},dr:e=>{e.preventDefault();e.stopPropagation();this.drop(sec.id,i);},de:()=>this.setState({drag:null,over:null})};})};});
    r.addSection=()=>this.addSection();
    const showP=wide||s.drawer;r.showProps=showP;r.showScrim=!wide&&s.drawer;
    Object.assign(r,wide?{pPos:'sticky',pBottom:'auto',pW:'auto',pMaxH:'calc(100vh - 140px)',pZ:'2',pRadius:'12px',pShadow:'none'}:{pPos:'fixed',pBottom:'0',pW:'min(380px,100%)',pMaxH:'100%',pZ:'60',pRadius:'0',pShadow:'-12px 0 40px rgba(11,22,48,.18)'});
    r.pCanClose=!wide||s.sel.kind!=='layout';r.closeProps=()=>this.setState({drawer:false,sel:{kind:'layout'}});
    let sel=s.sel;if(sel.kind==='field'&&!this.findF(L,sel.key))sel={kind:'layout'};if(sel.kind==='section'&&!L.secs.find(x=>x.id===sel.sec))sel={kind:'layout'};
    r.isPL=sel.kind==='layout';r.isPS=sel.kind==='section';r.isPF=sel.kind==='field';
    if(r.isPL){r.pIcon='dynamic_form';r.pTitle='Layout settings';r.pSub=L.name;const nF=all.length;
      r.pl={name:L.name,onName:e=>{const v=e.target.value;this.mut('Renamed layout',(d2,L2)=>{L2.name=v;});},desc:L.desc||'',onDesc:e=>{const v=e.target.value;this.mut('Edited description',(d2,L2)=>{L2.desc=v;});},
        bts:BT.map(b=>{const own=d.rules[b]===L.id;const other=d.rules[b]&&!own?(d.layouts.find(l=>l.id===d.rules[b])||{}).name:'';return{label:other?b+' · '+other:b,icon:own?'check':'add',bg:own?'#EEF3FD':'#fff',fg:own?'#11379E':'#4F5B76',border:own?'#1747C4':'#C9D3E6',onClick:()=>this.toggleBT(b)};}),
        btNote:'Each business type uses one layout. Picking a type here moves it from its current layout.',
        defBg:d.def===L.id?'#1747C4':'#C9D3E6',defJ:d.def===L.id?'flex-end':'flex-start',setDef:()=>{if(d.def===L.id){this.say('Pick another layout and make it the default instead.');return;}this.mut('Set as default layout',(d2,L2)=>{d2.def=L2.id;});},
        stats:[{v:L.secs.length,l:'Sections'},{v:nF,l:'Fields'},{v:all.filter(f=>f.req||LOCKREQ.includes(f.key)).length,l:'Required'},{v:all.filter(f=>!f.std).length,l:'Custom fields'}],
        dup:()=>this.newLayout(true),canDel:L.id!==d.def,del:()=>{if(!window.confirm||window.confirm('Delete layout "'+L.name+'"? Its business types fall back to the default layout.'))this.delLayout();}};}
    if(r.isPS){const sec=L.secs.find(x=>x.id===sel.sec);r.pIcon='view_agenda';r.pTitle='Section';r.pSub=sec.title;const hasCore=sec.fields.some(isCore);
      r.ps={title:sec.title,onTitle:e=>this.setSec(sec.id,{title:e.target.value},'Renamed section'),sub:sec.sub,onSub:e=>this.setSec(sec.id,{sub:e.target.value},'Edited section description'),
        colBtns:[[2,'Two columns'],[1,'One column']].map(([n,l])=>({label:l,...seg((sec.cols||2)===n),onClick:()=>this.setSec(sec.id,{cols:n},'Changed columns in "'+sec.title+'"')})),
        canDel:!hasCore,del:()=>this.delSec(sec.id),note:hasCore?'This section holds core fields, so it can\'t be deleted. You can rename it or move the fields elsewhere.':'Deleting a section removes its fields from this layout. Standard fields go back to the library.'};}
    if(r.isPF){const p=this.findF(L,sel.key),f=p.f,t=ftype(f),core=isCore(f),lockReq=LOCKREQ.includes(f.key);r.pIcon=TYPES[t][1];r.pTitle=f.label||'Untitled field';r.pSub=TYPES[t][0]+' · in '+p.sec.title;
      const cands=all.filter(x=>x.key!==f.key&&(CHOICE.includes(ftype(x))||ftype(x)==='check'));const c=f.cond;const cf0=c?all.find(x=>x.key===c.f):null;const isChk=cf0&&ftype(cf0)==='check';
      const keyRO=f.std||pubKeys.has(f.key);const roles=f.roles||ALLR;
      r.pf={tag:core?'Core field':f.std?'Standard field':'Custom field',tagIcon:core?'lock':f.std?'inventory_2':'tune',tagBg:core?'#F0F3F8':f.std?'#F0F3F8':'#EEF3FD',tagFg:core?'#4F5B76':f.std?'#2E3A55':'#11379E',
        label:f.label,onLabel:e=>this.setF(f.key,{label:e.target.value},'Edited "'+(f.std?STD[f.key][0]:f.key)+'"'),
        keyVal:f.key,keyRO,keyBg:keyRO?'#F5F7FB':'#fff',onKey:e=>{if(!keyRO)this.renameKey(f.key,e.target.value);},keyNote:f.std?'Standard key, used in reports, exports and ERP sync.':keyRO?'Locked because this key is live. Saved lead values are stored under it.':'Used in reports, exports and ERP sync. Locked once published.',
        ph:f.ph||'',onPh:e=>this.setF(f.key,{ph:e.target.value},'Edited "'+f.label+'"'),help:f.help||'',onHelp:e=>this.setF(f.key,{help:e.target.value},'Edited "'+f.label+'"'),
        widthBtns:[[false,'Half width'],[true,'Full width']].map(([v,l])=>({label:l,...seg(!!f.full===v),onClick:()=>this.setF(f.key,{full:v},'Resized "'+f.label+'"')})),
        toggles:[{label:'Required',sub:lockReq?'Always required for this core field':f.cond?'Enforced only when the field is shown':'Users must fill this before saving',...sw(f.req||lockReq,lockReq),onClick:()=>{if(lockReq)return;this.setF(f.key,{req:!f.req},(f.req?'Made optional: "':'Made required: "')+f.label+'"');}},
          {label:'Show in mobile app',sub:core?'Core fields are always on mobile':'Off keeps the mobile form short',...sw(f.mobile!==false||core,core),onClick:()=>{if(core)return;this.setF(f.key,{mobile:f.mobile===false},'Changed mobile visibility of "'+f.label+'"');}}],
        roles:ROLES.map(([k,l])=>{const on=roles.includes(k);return{label:l,icon:on?'check':'add',bg:on?'#EEF3FD':'#fff',fg:on?'#11379E':'#66718A',border:on?'#1747C4':'#C9D3E6',cursor:core?'not-allowed':'pointer',onClick:()=>{if(core)return;const nr=on?roles.filter(x=>x!==k):roles.concat([k]);if(!nr.length){this.say('At least one role must see this field.');return;}this.setF(f.key,{roles:ALLR.filter(x=>nr.includes(x))},'Changed who sees "'+f.label+'"');}};}),rolesLocked:core,
        isChoice:CHOICE.includes(t),optsEditable:!f.std,optsMaster:f.std,optsMasterTxt:f.std?fopts(f).length+' options from the '+(STD[f.key][4]||'master')+'. Edit them under Settings › Masters.':'',
        opts:(f.opts||[]).map((o,i)=>({v:o,onChange:e=>{const a=f.opts.slice();a[i]=e.target.value;this.setF(f.key,{opts:a},'Edited options of "'+f.label+'"');},onDel:()=>this.setF(f.key,{opts:f.opts.filter((x,j)=>j!==i)},'Edited options of "'+f.label+'"')})),
        addOpt:()=>this.setF(f.key,{opts:(f.opts||[]).concat(['Option '+((f.opts||[]).length+1)])},'Edited options of "'+f.label+'"'),
        isNum:!f.std&&(t==='number'||t==='currency'),min:f.min||'',max:f.max||'',onMin:e=>this.setF(f.key,{min:e.target.value},'Set limits on "'+f.label+'"'),onMax:e=>this.setF(f.key,{max:e.target.value},'Set limits on "'+f.label+'"'),
        condOn:!!c,...sw(!!c,!c&&!cands.length),condBg:c?'#9A5C00':'#C9D3E6',condJ:c?'flex-end':'flex-start',condOp:!c&&!cands.length?.5:1,
        condSub:c?'Hidden until '+this.condTxt(L,c):cands.length?'Always shown':'Add a dropdown, chips or checkbox field first',
        condToggle:()=>{if(c){this.setF(f.key,{cond:null},'Removed condition on "'+f.label+'"');return;}if(!cands.length)return;const x=cands[0];const ck=ftype(x)==='check';this.setF(f.key,{cond:{f:x.key,op:ck?'filled':'is',v:ck?'':(fopts(x)[0]||'')}},'Added condition on "'+f.label+'"');},
        condFields:cands.map(x=>({v:x.key,label:x.label})),condF:c?c.f:'',onCondF:e=>{const x=all.find(y=>y.key===e.target.value);if(!x)return;const ck=ftype(x)==='check';this.setF(f.key,{cond:{f:x.key,op:ck?'filled':'is',v:ck?'':(fopts(x)[0]||'')}},'Changed condition on "'+f.label+'"');},
        condOps:isChk?[{v:'filled',label:'is ticked'},{v:'empty',label:'is not ticked'}]:[{v:'is',label:'is'},{v:'not',label:'is not'},{v:'filled',label:'has any value'},{v:'empty',label:'is empty'}],
        condOpV:c?c.op:'',onCondOp:e=>this.setF(f.key,{cond:{...c,op:e.target.value}},'Changed condition on "'+f.label+'"'),
        showCondVal:!!c&&(c.op==='is'||c.op==='not'),condVals:cf0?fopts(cf0).map(o=>({v:o,label:o})):[],condV:c?c.v:'',onCondV:e=>this.setF(f.key,{cond:{...c,v:e.target.value}},'Changed condition on "'+f.label+'"'),
        canRemove:!core,remove:()=>this.removeF(f.key),removeLabel:f.std?'Remove from form':'Delete field',removeSub:f.std?'The field goes back to Standard fields, so you can add it again later.':'Values already saved on leads are kept and still appear in exports.'};}
    // preview
    const pv=s.pv,pd=pv.data;const pl=pd.btype?(d.layouts.find(l=>l.id===(d.rules[pd.btype]||d.def))||L):L;let hid=0;
    r.pvRoles=ROLES.map(([k,l])=>({label:l,...seg(pv.role===k),onClick:()=>this.setState({pv:{...pv,role:k}})}));
    r.pvDevices=[['desktop','Web','desktop_windows'],['mobile','Mobile','smartphone']].map(([k,l,i])=>({label:l,icon:i,...seg(pv.device===k),onClick:()=>this.setState({pv:{...pv,device:k}})}));
    r.pvReset=()=>this.setState({pv:{...pv,data:{}}});r.pvLayoutName=pl.name;r.pvMaxW=pv.device==='mobile'?'400px':'880px';
    r.pvSecs=s.mode!=='preview'?[]:pl.secs.map(sec=>{const fs=sec.fields.filter(f=>{const ok=(f.roles||ALLR).includes(pv.role)&&(pv.device!=='mobile'||f.mobile!==false||isCore(f))&&condOK(f.cond,pd);if(!ok)hid++;return ok;});
      return{title:sec.title,sub:sec.sub,grid:pv.device==='mobile'||sec.cols===1?'minmax(0,1fr)':'repeat(2,minmax(0,1fr))',fields:fs.map(f=>{const t=ftype(f),v=pd[f.key],o=fopts(f);
        return{label:f.label,showLabel:t!=='check',req:f.req||LOCKREQ.includes(f.key),help:f.help||'',hasHelp:!!f.help,span:f.full&&pv.device!=='mobile'?'1 / -1':'auto',
          isInput:['text','number','currency','date','phone','email','url'].includes(t),itype:{number:'number',currency:'number',date:'date',phone:'tel',email:'email',url:'url'}[t]||'text',value:v||'',ph:f.ph||'',onChange:e=>this.pvSet(f.key,e.target.value),
          isArea:t==='area',isSelect:t==='select',selOpts:[{v:'',label:f.ph||'Select'}].concat(o.map(x=>({v:x,label:x}))),isChips:t==='chips',isMulti:t==='multi',
          chips:o.map(x=>{const a=t==='multi'?(v||[]).includes(x):v===x;return{label:x,bg:a?'#1747C4':'#fff',fg:a?'#fff':'#0B1630',mbg:a?'#EEF3FD':'#fff',mfg:a?'#11379E':'#0B1630',border:a?'#1747C4':'#C9D3E6',icon:a?'check_box':'check_box_outline_blank',onClick:()=>this.pvSet(f.key,t==='multi'?(a?(v||[]).filter(y=>y!==x):(v||[]).concat([x])):(a?'':x))};}),
          isCheck:t==='check',chkBg:v?'#1747C4':'#fff',chkBorder:v?'#1747C4':'#9AA6BE',chkIcon:v?'check':'',onCheck:()=>this.pvSet(f.key,!v)};})};}).filter(x=>x.fields.length);
    r.pvHiddenTxt=hid?hid+' field'+(hid===1?'':'s')+' hidden by role, device or conditions':'all fields visible';
    // history + publish
    r.draftTitle=s.log.length+' unpublished change'+(s.log.length===1?'':'s');r.draftLog=s.log.slice().reverse();r.logCount=s.log.length;
    r.histRows=(pub.history||[]).map((h,i)=>({v:h.v,note:h.note,by:h.by,at:fmtAt(h.at),live:i===0,vBg:i===0?'#1747C4':'#F0F3F8',vFg:i===0?'#fff':'#2E3A55'}));
    r.pubOpen=s.pubOpen;r.nextV=pub.version+1;r.errs=iss.err;r.warns=iss.warn;r.hasErr=iss.err.length>0;r.hasWarn=iss.warn.length>0;r.doPubBg=iss.err.length?'#9AB0E6':'#1747C4';r.doPubCursor=iss.err.length?'not-allowed':'pointer';
    r.pubNote=s.pubNote;r.onPubNote=e=>this.setState({pubNote:e.target.value});r.closePub=()=>this.setState({pubOpen:false});r.doPublish=()=>this.publish();
    r.hasToast=!!s.toast;r.toastTxt=s.toast;
    return r;
  }

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div data-screen-label="Lead form builder" className={S.s1} style={{'--v0': v?.rootPad}}>

<div className={S.s2}>
<div className={S.s3}>
<h1 className={S.s4}>Lead form builder</h1>
<span title="Set up a lead form for each business scope. The business type chosen on a lead decides which layout the sales team fills in. Changes reach users only after you publish." className={S.s5}>One layout per business type · changes reach users after you publish</span>
</div>
<div className={S.s6}>
<span className={S.s7} style={{'--v0': v?.stBg, '--v1': v?.stFg}}><span className={S.s8} style={{'--v0': v?.stDot}}></span>{v?.stLabel}</span>
{(v?.dirty) ? (<><button onClick={v?.discard} className={S.s9}>Discard draft</button></>) : null}
<button onClick={v?.openPub} className={S.s10} style={{'--v0': v?.pubBg, '--v1': v?.pubCursor}}><span className={S.s11}>publish</span>{v?.pubBtn}</button>
</div>
</div>

<div className={S.s12}>
<div className={S.s13}>
<button onClick={v?.toggleLayoutMenu} className={S.s14}>
<span className={S.s15}>dynamic_form</span>
<span className={S.s16}><span className={S.s17}>Layout</span><span className={S.s18}>{v?.curName}</span></span>
<span className={S.s19}>expand_more</span>
</button>
{(v?.layoutMenuOpen) ? (<>
<div className={S.s20}>
{(v?.layoutItems || []).map((it, $index) => (<React.Fragment key={$index}><button onClick={it?.onClick} className={S.s21} style={{'--v0': it?.bg}}>
<span className={S.s22}>{it?.check}</span>
<span className={S.s23}><span className={S.s24}>{it?.name}</span><span className={S.s25}>{it?.applies}</span></span>
<span className={S.s26}>{it?.n}</span>
</button></React.Fragment>))}
<div className={S.s27}></div>
<button onClick={v?.newLayout} className={S.s28}><span className={S.s11}>add</span>New layout from this one</button>
</div>
</>) : null}
</div>
<div className={S.s29}><span className={S.s30}>Used when business type is</span><span className={S.s31}>{v?.curApplies}</span></div>
<div className={S.s32}>
{(v?.modeTabs || []).map((m, $index) => (<React.Fragment key={$index}><button onClick={m?.onClick} className={S.s33} style={{'--v0': m?.bg, '--v1': m?.fg, '--v2': m?.sh}}><span className={S.s11}>{m?.icon}</span>{m?.label}</button></React.Fragment>))}
</div>
</div>

{(v?.isDesign) ? (<>
<div className={S.s34} style={{'--v0': v?.cols}}>

{(v?.showLib) ? (<>
<aside className={S.s35} style={{'--v0': v?.libPos, '--v1': v?.panelMaxH}}>
<div className={S.s36}>
<span className={S.s37}>Add fields</span>
<div className={S.s38}>
{(v?.libTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s39} style={{'--v0': t?.bg, '--v1': t?.fg, '--v2': t?.sh}}>{t?.label}</button></React.Fragment>))}
</div>
<div className={S.s40}><span className={S.s41}>search</span><input value={v?.q} onChange={v?.onQ} placeholder="Search fields" className={S.s42} /></div>
</div>
<div data-scroll="1" className={S.s43}>
{(v?.libItems || []).map((it, $index) => (<React.Fragment key={$index}><button draggable="true" onDragStart={it?.ds} onDragEnd={it?.de} onClick={it?.onClick} className={S.s44}>
<span className={S.s45}><span className={S.s11}>{it?.icon}</span></span>
<span className={S.s46}><span className={S.s47}>{it?.label}</span><span className={S.s48}>{it?.sub}</span></span>
<span className={S.s49}>add</span>
</button></React.Fragment>))}
{(v?.libEmpty) ? (<><span className={S.s50}>{v?.libEmptyTxt}</span></>) : null}
</div>
<div className={S.s51}>Drag onto the form, or click to add to <b className={S.s52}>{v?.targetSecName}</b>.</div>
</aside>
</>) : null}

<div className={S.s53}>
{(v?.secs || []).map((sec, $index) => (<React.Fragment key={$index}>
<section className={S.s54} style={{'--v0': `1.5px solid ${sec?.border ?? ''}`}}>
<div onClick={sec?.onSelect} className={S.s55}>
<div className={S.s56}><span className={S.s37}>{sec?.title}</span><span className={S.s57}>{sec?.sub}</span></div>
<span className={S.s58}>{sec?.count}</span>
<button onClick={sec?.up} aria-label="Move section up" className={S.s59} style={{'--v0': sec?.upOp}}><span className={S.s11}>arrow_upward</span></button>
<button onClick={sec?.down} aria-label="Move section down" className={S.s59} style={{'--v0': sec?.downOp}}><span className={S.s11}>arrow_downward</span></button>
</div>
<div className={S.s60} style={{'--v0': sec?.grid}}>
{(sec?.fields || []).map((f, $index) => (<React.Fragment key={$index}>
<div draggable="true" onDragStart={f?.ds} onDragOver={f?.dov} onDrop={f?.dr} onDragEnd={f?.de} onClick={f?.onClick} className={S.s61} style={{'--v0': f?.span, '--v1': `1.5px solid ${f?.border ?? ''}`, '--v2': f?.bg, '--v3': f?.dropSh, '--v4': f?.op}}>
<div className={S.s62}>
<span className={S.s63}>drag_indicator</span>
<span className={S.s64}>{f?.label}{(f?.req) ? (<><span className={S.s65}> *</span></>) : null}</span>
{(f?.sel) ? (<><div className={S.s66}>
<button onClick={f?.up} aria-label="Move up" className={S.s67}><span className={S.s68}>arrow_upward</span></button>
<button onClick={f?.down} aria-label="Move down" className={S.s67}><span className={S.s68}>arrow_downward</span></button>
{(f?.canDup) ? (<><button onClick={f?.dup} aria-label="Duplicate" className={S.s67}><span className={S.s68}>content_copy</span></button></>) : null}
{(f?.canDel) ? (<><button onClick={f?.del} aria-label="Remove" className={S.s69}><span className={S.s68}>delete</span></button></>) : null}
</div></>) : null}
</div>
<div className={S.s70} style={{'--v0': f?.fauxH, '--v1': f?.fauxAlign}}>
<span className={S.s71}>{f?.icon}</span><span className={S.s72}>{f?.ph}</span><span className={S.s73}>{f?.typeLabel}</span>
</div>
{(f?.hasBadges) ? (<><div className={S.s74}>{(f?.badges || []).map((b, $index) => (<React.Fragment key={$index}><span className={S.s75} style={{'--v0': b?.bg, '--v1': b?.fg}}><span className={S.s76}>{b?.icon}</span>{b?.t}</span></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
<div onDragOver={sec?.endOver} onDrop={sec?.endDrop} className={S.s77} style={{'--v0': sec?.endH, '--v1': `1.5px dashed ${sec?.endBorder ?? ''}`, '--v2': sec?.endBg, '--v3': sec?.endDisplay}}>{sec?.endTxt}</div>
</div>
</section>
</React.Fragment>))}
<div className={S.s78}><span className={S.s11}>lock</span><span className={S.s79}><b className={S.s52}>First follow-up</b> is a system section added to new leads after your layout. It schedules the first follow-up and can't be edited here.</span></div>
<button onClick={v?.addSection} className={S.s80}><span className={S.s81}>add</span>Add section</button>
</div>

{(v?.showScrim) ? (<><div onClick={v?.closeProps} className={S.s82}></div></>) : null}
{(v?.showProps) ? (<>
<aside data-scroll="1" className={S.s83} style={{'--v0': v?.pPos, '--v1': v?.pBottom, '--v2': v?.pW, '--v3': v?.pMaxH, '--v4': v?.pZ, '--v5': v?.pRadius, '--v6': v?.pShadow}}>
<div className={S.s84}>
<span className={S.s85}><span className={S.s81}>{v?.pIcon}</span></span>
<div className={S.s46}><span className={S.s37}>{v?.pTitle}</span><span className={S.s25}>{v?.pSub}</span></div>
{(v?.pCanClose) ? (<><button onClick={v?.closeProps} aria-label="Close" className={S.s86}><span className={S.s81}>close</span></button></>) : null}
</div>

{(v?.isPL) ? (<>
<div className={S.s87}>
<label className={S.s88}>Layout name<input value={v?.pl?.name} onChange={v?.pl?.onName} className={S.s89} /></label>
<label className={S.s88}>Description<textarea value={v?.pl?.desc} onChange={v?.pl?.onDesc} rows="2" placeholder="Who uses this layout" className={S.s90}></textarea></label>
<div className={S.s91}>
<span className={S.s92}>Use for business types</span>
<div className={S.s93}>{(v?.pl?.bts || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s94} style={{'--v0': `1px solid ${b?.border ?? ''}`, '--v1': b?.bg, '--v2': b?.fg}}><span className={S.s95}>{b?.icon}</span>{b?.label}</button></React.Fragment>))}</div>
<span className={S.s96}>{v?.pl?.btNote}</span>
</div>
<div className={S.s97}>
<div className={S.s98}><span className={S.s99}>Default layout</span><span className={S.s100}>Used when business type is blank or not assigned</span></div>
<button onClick={v?.pl?.setDef} aria-label="Default layout" className={S.s101} style={{'--v0': v?.pl?.defBg, '--v1': v?.pl?.defJ}}><span className={S.s102}></span></button>
</div>
<div className={S.s103}>
{(v?.pl?.stats || []).map((st, $index) => (<React.Fragment key={$index}><div className={S.s104}><span className={S.s105}>{st?.v}</span><span className={S.s57}>{st?.l}</span></div></React.Fragment>))}
</div>
<div className={S.s106}>
<button onClick={v?.pl?.dup} className={S.s107}><span className={S.s68}>content_copy</span>Duplicate</button>
{(v?.pl?.canDel) ? (<><button onClick={v?.pl?.del} className={S.s108}><span className={S.s68}>delete</span>Delete layout</button></>) : null}
</div>
<span className={S.s109}>Select a section or field on the form to edit it.</span>
</div>
</>) : null}

{(v?.isPS) ? (<>
<div className={S.s87}>
<label className={S.s88}>Section title<input value={v?.ps?.title} onChange={v?.ps?.onTitle} className={S.s89} /></label>
<label className={S.s88}>Description<input value={v?.ps?.sub} onChange={v?.ps?.onSub} className={S.s110} /></label>
<div className={S.s111}><span className={S.s92}>Columns</span><div className={S.s38}>{(v?.ps?.colBtns || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s112} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.sh}}>{c?.label}</button></React.Fragment>))}</div></div>
<div className={S.s106}>
{(v?.ps?.canDel) ? (<><button onClick={v?.ps?.del} className={S.s108}><span className={S.s68}>delete</span>Delete section</button></>) : null}
</div>
<span className={S.s109}>{v?.ps?.note}</span>
</div>
</>) : null}

{(v?.isPF) ? (<>
<div className={S.s87}>
<span className={S.s113} style={{'--v0': v?.pf?.tagBg, '--v1': v?.pf?.tagFg}}><span className={S.s76}>{v?.pf?.tagIcon}</span>{v?.pf?.tag}</span>
<label className={S.s88}>Label<input value={v?.pf?.label} onChange={v?.pf?.onLabel} className={S.s89} /></label>
<label className={S.s88}>Field key<input value={v?.pf?.keyVal} onChange={v?.pf?.onKey} readOnly={v?.pf?.keyRO} className={S.s114} style={{'--v0': v?.pf?.keyBg}} /><span className={S.s115}>{v?.pf?.keyNote}</span></label>
<div className={S.s116}>
<label className={S.s88}>Placeholder<input value={v?.pf?.ph} onChange={v?.pf?.onPh} placeholder="Shown inside the empty field" className={S.s110} /></label>
<label className={S.s88}>Help text<input value={v?.pf?.help} onChange={v?.pf?.onHelp} placeholder="Shown under the field" className={S.s110} /></label>
</div>
<div className={S.s111}><span className={S.s92}>Width</span><div className={S.s38}>{(v?.pf?.widthBtns || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s112} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.sh}}>{c?.label}</button></React.Fragment>))}</div></div>

<div className={S.s117}>
{(v?.pf?.toggles || []).map((tg, $index) => (<React.Fragment key={$index}><div className={S.s118}>
<div className={S.s23}><span className={S.s99}>{tg?.label}</span><span className={S.s100}>{tg?.sub}</span></div>
<button onClick={tg?.onClick} aria-label={tg?.label} className={S.s119} style={{'--v0': tg?.bg, '--v1': tg?.j, '--v2': tg?.cursor, '--v3': tg?.op}}><span className={S.s102}></span></button>
</div></React.Fragment>))}
</div>

<div className={S.s91}>
<span className={S.s92}>Visible to</span>
<div className={S.s93}>{(v?.pf?.roles || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s120} style={{'--v0': `1px solid ${r?.border ?? ''}`, '--v1': r?.bg, '--v2': r?.fg, '--v3': r?.cursor}}><span className={S.s95}>{r?.icon}</span>{r?.label}</button></React.Fragment>))}</div>
{(v?.pf?.rolesLocked) ? (<><span className={S.s121}>Core fields are visible to every role.</span></>) : null}
</div>

{(v?.pf?.isChoice) ? (<>
<div className={S.s91}>
<span className={S.s92}>Options</span>
{(v?.pf?.optsEditable) ? (<>
{(v?.pf?.opts || []).map((o, $index) => (<React.Fragment key={$index}><div className={S.s122}><span className={S.s123}>drag_indicator</span><input value={o?.v} onChange={o?.onChange} className={S.s124} /><button onClick={o?.onDel} aria-label="Remove option" className={S.s125}><span className={S.s11}>close</span></button></div></React.Fragment>))}
<button onClick={v?.pf?.addOpt} className={S.s126}><span className={S.s11}>add</span>Add option</button>
</>) : null}
{(v?.pf?.optsMaster) ? (<><div className={S.s127}>{v?.pf?.optsMasterTxt}</div></>) : null}
</div>
</>) : null}

{(v?.pf?.isNum) ? (<>
<div className={S.s103}>
<label className={S.s88}>Minimum<input type="number" value={v?.pf?.min} onChange={v?.pf?.onMin} className={S.s128} /></label>
<label className={S.s88}>Maximum<input type="number" value={v?.pf?.max} onChange={v?.pf?.onMax} className={S.s128} /></label>
</div>
</>) : null}

<div className={S.s129}>
<div className={S.s130}>
<div className={S.s23}><span className={S.s131}><span className={S.s132}>alt_route</span>Show only when…</span><span className={S.s100}>{v?.pf?.condSub}</span></div>
<button onClick={v?.pf?.condToggle} aria-label="Conditional display" className={S.s133} style={{'--v0': v?.pf?.condBg, '--v1': v?.pf?.condJ, '--v2': v?.pf?.condOp}}><span className={S.s102}></span></button>
</div>
{(v?.pf?.condOn) ? (<>
<div className={S.s111}>
<select value={v?.pf?.condF} onChange={v?.pf?.onCondF} className={S.s134}>{(v?.pf?.condFields || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<select value={v?.pf?.condOpV} onChange={v?.pf?.onCondOp} className={S.s134}>{(v?.pf?.condOps || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
{(v?.pf?.showCondVal) ? (<><select value={v?.pf?.condV} onChange={v?.pf?.onCondV} className={S.s134}>{(v?.pf?.condVals || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></>) : null}
</div>
</>) : null}
</div>

{(v?.pf?.canRemove) ? (<>
<div className={S.s135}>
<button onClick={v?.pf?.remove} className={S.s136}><span className={S.s68}>delete</span>{v?.pf?.removeLabel}</button>
<span className={S.s96}>{v?.pf?.removeSub}</span>
</div>
</>) : null}
</div>
</>) : null}
</aside>
</>) : null}
</div>
</>) : null}

{(v?.isPreview) ? (<>
<div className={S.s137}>
<div className={S.s138}>
<div className={S.s38}>{(v?.pvRoles || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s139} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.sh}}>{c?.label}</button></React.Fragment>))}</div>
<div className={S.s38}>{(v?.pvDevices || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s140} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.sh}}><span className={S.s68}>{c?.icon}</span>{c?.label}</button></React.Fragment>))}</div>
<div className={S.s141}></div>
<span className={S.s142}>Showing <b className={S.s52}>{v?.pvLayoutName}</b> · {v?.pvHiddenTxt}</span>
<button onClick={v?.pvReset} className={S.s143}>Clear values</button>
</div>
<div className={S.s144}>
<div className={S.s145} style={{'--v0': v?.pvMaxW}}>
<div className={S.s146}><span className={S.s147}>New lead</span><span className={S.s142}>Fields marked * are required. Try changing Business type to see the layout switch.</span></div>
{(v?.pvSecs || []).map((sec, $index) => (<React.Fragment key={$index}>
<section className={S.s148}>
<div className={S.s149}><span className={S.s37}>{sec?.title}</span><span className={S.s57}>{sec?.sub}</span></div>
<div className={S.s150} style={{'--v0': sec?.grid}}>
{(sec?.fields || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s151} style={{'--v0': f?.span}}>
{(f?.showLabel) ? (<><span className={S.s152}>{f?.label}{(f?.req) ? (<><span className={S.s65}> *</span></>) : null}</span></>) : null}
{(f?.isInput) ? (<><input type={f?.itype} value={f?.value} onChange={f?.onChange} placeholder={f?.ph} className={S.s153} /></>) : null}
{(f?.isArea) ? (<><textarea value={f?.value} onChange={f?.onChange} placeholder={f?.ph} rows="3" className={S.s154}></textarea></>) : null}
{(f?.isSelect) ? (<><select value={f?.value} onChange={f?.onChange} className={S.s155}>{(f?.selOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></>) : null}
{(f?.isChips) ? (<><div className={S.s93}>{(f?.chips || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s156} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isMulti) ? (<><div className={S.s93}>{(f?.chips || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s157} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.mbg, '--v2': o?.mfg}}><span className={S.s68}>{o?.icon}</span>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isCheck) ? (<><button onClick={f?.onCheck} className={S.s158}><span className={S.s159} style={{'--v0': `1.5px solid ${f?.chkBorder ?? ''}`, '--v1': f?.chkBg}}><span className={S.s76}>{f?.chkIcon}</span></span>{f?.label}{(f?.req) ? (<><span className={S.s65}> *</span></>) : null}</button></>) : null}
{(f?.hasHelp) ? (<><span className={S.s160}>{f?.help}</span></>) : null}
</div>
</React.Fragment>))}
</div>
</section>
</React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isHistory) ? (<>
<div className={S.s161}>
<div className={S.s162}><span className={S.s37}>Version history</span><span className={S.s57}>Every publish creates a version. Leads keep the values they were saved with.</span></div>
{(v?.dirty) ? (<>
<div className={S.s163}>
<span className={S.s164}>Draft</span>
<div className={S.s165}><span className={S.s24}>{v?.draftTitle}</span>
<div className={S.s166}>{(v?.draftLog || []).map((x, $index) => (<React.Fragment key={$index}><span className={S.s167}><span className={S.s168}>•</span>{x}</span></React.Fragment>))}</div></div>
</div>
</>) : null}
{(v?.histRows || []).map((h, $index) => (<React.Fragment key={$index}>
<div className={S.s169}>
<span className={S.s170} style={{'--v0': h?.vBg, '--v1': h?.vFg}}>v{h?.v}</span>
<div className={S.s171}><span className={S.s172}>{h?.note}</span><span className={S.s121}>{h?.by} · {h?.at}</span></div>
{(h?.live) ? (<><span className={S.s173}>Live</span></>) : null}
</div>
</React.Fragment>))}
</div>
</>) : null}

{(v?.pubOpen) ? (<>
<div className={S.s174}>
<div className={S.s175}>
<div className={S.s176}><span className={S.s177}>Publish version {v?.nextV}</span><span className={S.s178}>New and edited leads will use these layouts for all users, on web and mobile. Values already saved on leads are kept.</span></div>
{(v?.hasErr) ? (<><div className={S.s179}><span className={S.s180}><span className={S.s11}>error</span>Fix these before publishing</span>{(v?.errs || []).map((x, $index) => (<React.Fragment key={$index}><span className={S.s181}>{x}</span></React.Fragment>))}</div></>) : null}
{(v?.hasWarn) ? (<><div className={S.s182}><span className={S.s183}><span className={S.s11}>warning</span>Check before publishing</span>{(v?.warns || []).map((x, $index) => (<React.Fragment key={$index}><span className={S.s184}>{x}</span></React.Fragment>))}</div></>) : null}
<div className={S.s185}><span className={S.s92}>Changes in this draft · {v?.logCount}</span><div className={S.s186}>{(v?.draftLog || []).map((x, $index) => (<React.Fragment key={$index}><span className={S.s187}><span className={S.s188}>•</span>{x}</span></React.Fragment>))}</div></div>
<label className={S.s189}>Release note<textarea value={v?.pubNote} onChange={v?.onPubNote} rows="2" placeholder="e.g. Added project stage and tender date for EPC leads" className={S.s90}></textarea></label>
<div className={S.s190}><button onClick={v?.closePub} className={S.s191}>Cancel</button><button onClick={v?.doPublish} className={S.s192} style={{'--v0': v?.doPubBg, '--v1': v?.doPubCursor}}>Publish v{v?.nextV}</button></div>
</div>
</div>
</>) : null}

{(v?.hasToast) ? (<><div className={S.s193}>{v?.toastTxt}</div></>) : null}
</div>
</>
    );
  }
}

export default LeadFormBuilder;
