import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/AdminSettings.module.css';
import './i18n.js';
import EnterpriseSettings from './EnterpriseSettings.jsx';


const AKEY='prowess.crm.admin.v1';
const clone=o=>JSON.parse(JSON.stringify(o));
const ROLES=[['sales','Sales executive'],['manager','Sales manager'],['director','Management'],['admin','Administrator']];
const MODS=[['leads','Leads'],['assign','Lead assignment'],['customers','Customers & contacts'],['opps','Opportunities'],['fus','Follow-ups & activities'],['visits','Visits & calendar'],['mail','Mail'],['industry','Industry modules'],['reports','Reports'],['settings','Settings']];
const ACTS=['View','Create','Edit','Delete','Export'];
const MT=[['source','Lead sources','hub','Where leads come from. Used on the lead form, assignment rules and source reports.'],['industry','Industries','factory','Customer industry. Used on leads, customers and reports.'],['btype','Business types','category','Decides which lead form layout is used.'],['lstatus','Lead statuses','flag','Lead lifecycle. Conversion and pipeline reports depend on these.',1],['stage','Opportunity stages','view_kanban','Sales stages with default win probability.',1],['act','Activity types','task_alt','Types for logged activities and follow-ups.'],['lost','Lost reasons','do_not_disturb_on','Required when a lead or opportunity is marked lost.']];
const V=a=>a.map(n=>({n,active:true}));
const DEF=()=>({company:{name:'Sahyadri Industrial Systems Pvt. Ltd.',brand:'Sahyadri Industrial',gstin:'27AAKCS4821M1Z6',pan:'AAKCS4821M',cin:'U29299PN2009PTC134512',addr:'Plot 42, MIDC Bhosari, Pune 411026, Maharashtra',fy:'April – March',cur:'INR (₹)',tz:'Asia/Kolkata (IST)',num:'Indian (lakh, crore)',date:'DD-MM-YYYY'},
 branches:[['Pune HQ','Pune','Maharashtra','Priya Raghavan'],['Mumbai','Navi Mumbai','Maharashtra','Rohit Deshpande'],['Ahmedabad','Ahmedabad','Gujarat','Sana Shaikh'],['Bengaluru','Bengaluru','Karnataka','Karthik Iyer'],['Gurugram','Gurugram','Haryana','Aman Verma'],['Kolkata','Kolkata','West Bengal','Sourav Ghosh']].map(([name,city,state,head],i)=>({id:'b'+i,name,city,state,head,active:true})),
 users:[['Vikram Shah','SIS-0001','vikram.shah','director','Pune HQ','Active','Today, 09:12'],['Priya Raghavan','SIS-0318','priya.raghavan','manager','Pune HQ','Active','Today, 10:40'],['Arjun Mehta','SIS-1042','arjun.mehta','sales','Pune HQ','Active','Today, 08:55'],['Neha Kulkarni','SIS-1077','neha.kulkarni','sales','Pune HQ','Active','Yesterday'],['Rohit Deshpande','SIS-1103','rohit.deshpande','sales','Mumbai','Active','Today, 11:02'],['Sana Shaikh','SIS-1121','sana.shaikh','sales','Ahmedabad','Active','2 days ago'],['Karthik Iyer','SIS-1150','karthik.iyer','manager','Bengaluru','Active','Today, 09:47'],['Divya Nair','SIS-1168','divya.nair','sales','Bengaluru','Active','Yesterday'],['Aman Verma','SIS-1184','aman.verma','sales','Gurugram','Active','Today, 10:05'],['Sourav Ghosh','SIS-1201','sourav.ghosh','sales','Kolkata','Active','5 days ago'],['Rahul Joshi','PRW-SUP-07','rahul.joshi@prowess.app','admin','Pune HQ','Active','Today, 12:20'],['Meera Pillai','SIS-1230','meera.pillai','sales','Bengaluru','Invited','Not signed in yet']].map(([name,emp,em,role,branch,status,last])=>({name,emp,email:em.includes('@')?em:em+'@sahyadri-ind.in',role,branch,status,last})),
 perms:(()=>{const p={};const base={sales:['View','Create','Edit'],manager:['View','Create','Edit','Export'],director:['View','Create','Edit','Delete','Export'],admin:ACTS};ROLES.forEach(([r])=>{p[r]={};MODS.forEach(([m])=>{let a=base[r].slice();if(r==='sales'&&['assign','settings'].includes(m))a=[];if(r==='sales'&&m==='reports')a=['View'];if(r==='manager'&&m==='settings')a=['View'];p[r][m]=a;});});return p;})(),
 scope:{sales:'Own records',manager:'Team',director:'Company',admin:'Company'},
 masters:{source:V(['Trade exhibition','Referral','Website enquiry','IndiaMART','TradeIndia','JustDial','WhatsApp','LinkedIn','Facebook','Instagram','Google Ads','YouTube','Email enquiry','Phone / IVR','Cold calling','Channel partner','Existing customer']),industry:V(['Manufacturing','Engineering','EPC contractor','Trading','Distribution','IT services','Pharma & chemicals','Food processing']),btype:V(['Manufacturer','EPC contractor','Trader','Distributor','Service provider','OEM']),lstatus:V(['New','Contacted','Qualified','Converted','Lost']),
  stage:[['Qualification',10],['Need Analysis',20],['Solution Discussion',35],['Technical Evaluation / Demo',50],['Proposal / Quotation',65],['Negotiation',80],['Decision Pending',90]].map(([n,prob])=>({n,prob,active:true})),act:V(['Call','Meeting','Visit','Email','WhatsApp','Demo','Online meeting']),lost:V(['Price too high','Lost to competitor','Project deferred','No budget','No response','Requirement changed'])},
 prefs:{oppLayout:'Manufacturing (capital equipment)',nAssign:true,nOverdue:true,nWin:true,nDigest:true,nEmail:true,remind:'30 minutes before',autoAssign:true,dupCheck:true,lostReason:true,geo:true,visitRadius:'500 m',mfa:true,session:'8 hours',ipList:false,export:'Managers and above',retain:'7 years'},
 audit:'Last change by Vikram Shah · 2 Dec 2026, 16:20'});

class AdminSettings extends React.Component {
  state=(()=>{const t=this.props.tenant&&this.props.tenant.admin;let sv=null;if(!t){try{sv=JSON.parse(localStorage.getItem(AKEY)||'null');}catch(e){}}const d=t||sv||DEF();return{d:clone(d),co:clone(d.company),coErr:{},tab:'company',rq:'',uq:'',inv:null,role:'sales',mk:'source',newVal:'',toast:'',vw:window.innerWidth};})();
  componentDidMount(){const I=window.ProwessI18n,P0=this.state.d.prefs;if(I&&P0.lang){const l=I.LANGS.find(x=>this.langLbl(x)===P0.lang);if(l)I.setCompany(l.code,P0.langUser!==false);}this._rs=()=>this.setState({vw:window.innerWidth});window.addEventListener('resize',this._rs);if(!this.props.readOnly&&this.props.setTenant&&!(this.props.tenant&&this.props.tenant.admin))this.props.setTenant({admin:clone(this.state.d)});}
  componentWillUnmount(){window.removeEventListener('resize',this._rs);clearTimeout(this._tt);}
  langLbl(l){return l.code==='en'?'English':l.english+' · '+l.native;}
  say(m){if(this.props.toast){this.props.toast(m);return;}clearTimeout(this._tt);this.setState({toast:m});this._tt=setTimeout(()=>this.setState({toast:''}),3000);}
  commit(fn,msg){if(this.props.readOnly){this.say(this.props.readOnlyMsg||'View only on mobile. Change settings in the web app.');return;}this.setState(s=>{const d=clone(s.d);fn(d);const now=new Date();d.audit='Last change by '+(this.props.userName||'Vikram Shah')+' · '+now.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+', '+String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0');if(this.props.setTenant)this.props.setTenant({admin:d});else try{localStorage.setItem(AKEY,JSON.stringify(d));}catch(e){}return{d};});if(msg)this.say(msg);}
  renderVals(){const s=this.state,d=s.d,avail=this.props.avail||s.vw;const wide=avail>=900,inner=avail-(wide?264:0);const sw=on=>({swBg:on?'#1747C4':'#C9D3E6',swJ:on?'flex-end':'flex-start'});
    const TABS=[['company','Company & branches','domain'],['users','Users','group'],['roles','Roles & permissions','admin_panel_settings'],['masters','Masters','list_alt'],['prefs','Preferences','tune'],['custom','Customization','dashboard_customize']];
    const r={rootPad:this.props.embedded?'0':'24px',auditTxt:d.audit,twoCol:inner>=1100?'minmax(0,1.2fr) minmax(0,1fr)':'minmax(0,1fr)',mCols:inner>=820?'240px minmax(0,1fr)':'minmax(0,1fr)',
      tabs:TABS.map(([k,l,i])=>({label:l,icon:i,fg:s.tab===k?'#1747C4':'#4F5B76',w:s.tab===k?800:600,sh:s.tab===k?'inset 0 -2px 0 #1747C4':'none',onClick:()=>this.setState({tab:k})})),
      isCompany:s.tab==='company',isUsers:s.tab==='users',isRoles:s.tab==='roles',isMasters:s.tab==='masters',isPrefs:s.tab==='prefs',isCustom:s.tab==='custom',hasToast:!!s.toast,toastTxt:s.toast};
    const brNames=d.branches.filter(b=>b.active).map(b=>b.name);r.branchOpts=brNames;r.roleOpts=ROLES.map(([v,label])=>({v,label}));
    // company
    const co=s.co,dirty=JSON.stringify(co)!==JSON.stringify(d.company);const setCo=(k,v)=>this.setState({co:{...co,[k]:v},coErr:{...s.coErr,[k]:''}});
    const F=(k,label,o)=>({label,value:co[k]||'',onChange:e=>setCo(k,o&&o.up?e.target.value.toUpperCase():e.target.value),isText:!(o&&o.opts),isSel:!!(o&&o.opts),opts:(o&&o.opts)||[],span:o&&o.full?'1 / -1':'auto',font:o&&o.mono?"'IBM Plex Mono',monospace":'inherit',err:s.coErr[k]||'',hasErr:!!s.coErr[k],border:s.coErr[k]?'#C2362B':'#C9D3E6'});
    r.coFields=[F('name','Registered name',{full:true}),F('brand','Display name'),F('gstin','GSTIN',{mono:true,up:true}),F('pan','PAN',{mono:true,up:true}),F('cin','CIN',{mono:true,up:true}),F('addr','Registered address',{full:true}),F('fy','Financial year',{opts:['April – March','January – December']}),F('cur','Base currency',{opts:['INR (₹)','USD ($)','EUR (€)']}),F('tz','Time zone',{opts:['Asia/Kolkata (IST)','Asia/Dubai (GST)','Asia/Singapore (SGT)']}),F('num','Number format',{opts:['Indian (lakh, crore)','International (million)']}),F('date','Date format',{opts:['DD-MM-YYYY','DD MMM YYYY','YYYY-MM-DD']})];
    r.coBtn=dirty?'Save changes':'Saved';r.coBtnBg=dirty?'#1747C4':'#9AB0E6';
    r.saveCo=()=>{if(!dirty)return;const e={};if(!co.name.trim())e.name='Enter the registered name';if(!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(co.gstin||''))e.gstin='Enter a valid 15-character GSTIN';if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(co.pan||''))e.pan='Enter a valid 10-character PAN';else if(co.gstin&&co.gstin.slice(2,12)!==co.pan)e.pan='PAN must match characters 3–12 of the GSTIN';
      if(Object.keys(e).length){this.setState({coErr:e});return;}this.commit(x=>{x.company=clone(co);},'Company profile saved.');};
    r.brSub=brNames.length+' active of '+d.branches.length;
    r.branches=d.branches.map((b,i)=>({name:b.name,sub:b.city+', '+b.state+' · head '+(b.head||'not set'),users:d.users.filter(u=>u.branch===b.name&&u.status!=='Disabled').length+' users',op:b.active?1:.55,...sw(b.active),
      onName:e=>{if(this.props.readOnly)return;const v=e.target.value;this.setState(st=>{const dd=clone(st.d);const old=dd.branches[i].name;dd.branches[i].name=v;dd.users.forEach(u=>{if(u.branch===old)u.branch=v;});if(this.props.setTenant)this.props.setTenant({admin:dd});return{d:dd};});},
      toggle:()=>{const n=d.users.filter(u=>u.branch===b.name&&u.status==='Active').length;if(b.active&&n){this.say('Move the '+n+' active user'+(n>1?'s':'')+' out of '+b.name+' before deactivating it.');return;}this.commit(x=>{x.branches[i].active=!b.active;},b.name+(b.active?' deactivated.':' activated.'));}}));
    r.addBranch=()=>this.commit(x=>{x.branches.push({id:'b'+Date.now(),name:'New branch',city:'City',state:'State',head:'',active:true});},'Branch added. Click its name to rename it.');
    // users
    const uq=s.uq.trim().toLowerCase();const U=d.users.map((u,i)=>({u,i})).filter(({u})=>!uq||(u.name+' '+u.emp+' '+u.email).toLowerCase().includes(uq));
    r.uq=s.uq;r.onUq=e=>this.setState({uq:e.target.value});r.uCount=d.users.filter(u=>u.status==='Active').length+' active · '+d.users.filter(u=>u.status==='Invited').length+' invited · '+d.users.filter(u=>u.status==='Disabled').length+' disabled';
    r.uHeads=['User','Employee ID','Role','Branch','Status','Last sign-in',''];
    const ST={Active:['#E5F4EC','#127A4D'],Invited:['#FFF4E0','#7A4A00'],Disabled:['#F0F3F8','#66718A']};
    r.users=U.map(({u,i})=>({name:u.name,email:u.email,emp:u.emp,ini:u.name.split(' ').map(x=>x[0]).slice(0,2).join(''),role:u.role,branch:u.branch,status:u.status,stBg:ST[u.status][0],stFg:ST[u.status][1],last:u.last,op:u.status==='Disabled'?.6:1,
      onRole:e=>{const v=e.target.value;if(u.role==='admin'&&d.users.filter(x=>x.role==='admin'&&x.status==='Active').length<2&&v!=='admin'){this.say('At least one active administrator is required.');return;}this.commit(x=>{x.users[i].role=v;},u.name+' is now '+ROLES.find(r0=>r0[0]===v)[1]+'.');},
      onBranch:e=>{const v=e.target.value;this.commit(x=>{x.users[i].branch=v;},u.name+' moved to '+v+'.');},
      actLbl:u.status==='Invited'?'Resend invite':u.status==='Disabled'?'Enable':'Disable',actFg:u.status==='Active'?'#C2362B':'#1747C4',
      act:()=>{if(u.status==='Invited'){this.say('Invite sent again to '+u.email+'.');return;}if(u.status==='Active'&&u.role==='admin'&&d.users.filter(x=>x.role==='admin'&&x.status==='Active').length<2){this.say('At least one active administrator is required.');return;}this.commit(x=>{x.users[i].status=u.status==='Active'?'Disabled':'Active';},u.name+(u.status==='Active'?' disabled. Their records stay with them until reassigned.':' enabled.'));}}));
    r.inviteOpen=!!s.inv;r.openInvite=()=>this.setState({inv:{name:'',email:'',role:'sales',branch:brNames[0]||'',err:''}});
    if(s.inv){const iv=s.inv,set=p=>this.setState({inv:{...iv,...p,err:''}});r.inv={...iv,hasErr:!!iv.err,onName:e=>set({name:e.target.value}),onEmail:e=>set({email:e.target.value.trim()}),onRole:e=>set({role:e.target.value}),onBranch:e=>set({branch:e.target.value}),cancel:()=>this.setState({inv:null}),
      send:()=>{if(!iv.name.trim()){this.setState({inv:{...iv,err:'Enter the user\'s name.'}});return;}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(iv.email)){this.setState({inv:{...iv,err:'Enter a valid work email.'}});return;}if(d.users.some(u=>u.email.toLowerCase()===iv.email.toLowerCase())){this.setState({inv:{...iv,err:'A user with this email already exists.'}});return;}
        this.commit(x=>{x.users.push({name:iv.name.trim(),emp:'SIS-'+(1231+x.users.length),email:iv.email,role:iv.role,branch:iv.branch,status:'Invited',last:'Not signed in yet'});},'Invite sent to '+iv.email+'.');this.setState({inv:null});}};}else r.inv={};
    // roles
    const ro=s.role,lock=ro==='admin';r.roleLocked=lock;
    r.roleTabs=ROLES.map(([k,l])=>({label:l+' · '+d.users.filter(u=>u.role===k).length,bg:ro===k?'#fff':'transparent',fg:ro===k?'#0B1630':'#4F5B76',sh:ro===k?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>this.setState({role:k})}));
    r.scopeBtns=['Own records','Team','Branch','Company'].map(x=>{const on=d.scope[ro]===x;return{label:x,bg:on?'#EEF3FD':'#fff',fg:on?'#11379E':'#2E3A55',border:on?'#1747C4':'#C9D3E6',cursor:lock?'not-allowed':'pointer',onClick:()=>{if(lock||on)return;this.commit(y=>{y.scope[ro]=x;},ROLES.find(q=>q[0]===ro)[1]+' now sees '+x.toLowerCase()+'.');}};});
    r.permCols=ACTS;r.permRows=MODS.map(([m,l])=>({label:l,cells:ACTS.map(a=>{const on=(d.perms[ro][m]||[]).includes(a);return{icon:on?'check_box':'check_box_outline_blank',fg:on?'#1747C4':'#C9D3E6',bg:'transparent',cursor:lock?'not-allowed':'pointer',aria:a+' '+l,
      onClick:()=>{if(lock)return;this.commit(y=>{let L=y.perms[ro][m]||[];if(on){L=a==='View'?[]:L.filter(z=>z!==a);}else{L=L.concat([a]);if(!L.includes('View'))L.push('View');}y.perms[ro][m]=ACTS.filter(z=>L.includes(z));},null);}};})}));
    // masters
    const mk=s.mk,mt=MT.find(x=>x[0]===mk),list=d.masters[mk]||[];const usage=this.props.usage||{};const locked=!!mt[4];
    r.masterList=MT.map(([k,l,i])=>({label:l,icon:i,n:(d.masters[k]||[]).filter(x=>x.active).length,bg:mk===k?'#DCE6FB':'transparent',fg:mk===k?'#11379E':'#2E3A55',w:mk===k?800:600,onClick:()=>this.setState({mk:k,newVal:''})}));
    r.mst={label:mt[1],desc:mt[3],locked,canAdd:!locked||mk==='stage',rows:list.map((x,i)=>{const used=(usage[mk]||{})[x.n]||0;return{n:x.n,op:x.active?1:.55,...sw(x.active),swCursor:locked?'not-allowed':'pointer',hasProb:mk==='stage',prob:x.prob,used:used?used+' in use':'',delFg:locked||used?'#C9D3E6':'#C2362B',
      onName:e=>{if(this.props.readOnly)return;const v=e.target.value;this.setState(st=>{const dd=clone(st.d);dd.masters[mk][i].n=v;if(this.props.setTenant)this.props.setTenant({admin:dd});return{d:dd};});},
      onProb:e=>{const v=Math.max(0,Math.min(100,+e.target.value||0));this.commit(y=>{y.masters[mk][i].prob=v;},null);},
      up:()=>{if(i===0)return;this.commit(y=>{const a=y.masters[mk];[a[i-1],a[i]]=[a[i],a[i-1]];},null);},down:()=>{if(i===list.length-1)return;this.commit(y=>{const a=y.masters[mk];[a[i+1],a[i]]=[a[i],a[i+1]];},null);},
      toggle:()=>{if(locked){this.say('System values can be renamed but not switched off.');return;}if(x.active&&list.filter(z=>z.active).length<2){this.say('Keep at least one active value.');return;}this.commit(y=>{y.masters[mk][i].active=!x.active;},x.n+(x.active?' hidden from new records. Existing records keep it.':' is active again.'));},
      del:()=>{if(locked){this.say('System values can\'t be deleted.');return;}if(used){this.say(x.n+' is used on '+used+' records. Switch it off instead.');return;}this.commit(y=>{y.masters[mk].splice(i,1);},x.n+' deleted.');}};})};
    r.newVal=s.newVal;r.onNewVal=e=>this.setState({newVal:e.target.value});
    const add=()=>{const v=s.newVal.trim();if(!v)return;if(list.some(x=>x.n.toLowerCase()===v.toLowerCase())){this.say(v+' already exists.');return;}this.commit(y=>{y.masters[mk].push(mk==='stage'?{n:v,prob:50,active:true}:{n:v,active:true});},v+' added to '+mt[1].toLowerCase()+'.');this.setState({newVal:''});};
    r.addVal=add;r.onNewKey=e=>{if(e.key==='Enter')add();};
    // prefs
    const P=d.prefs;const S=(k,label,sub)=>({label,sub,isSw:true,isSel:false,...sw(!!P[k]),toggle:()=>this.commit(y=>{y.prefs[k]=!P[k];},label+(P[k]?' off.':' on.'))});const L=(k,label,sub,opts)=>({label,sub,isSw:false,isSel:true,value:P[k],opts,onChange:e=>{const v=e.target.value;this.commit(y=>{y.prefs[k]=v;},label+': '+v+'.');}});
    r.prefGroups=[{title:'Notifications',sub:'Company defaults. Users can change their own in My profile.',items:[S('nAssign','Lead assigned','Tell the owner when a lead is assigned to them'),S('nOverdue','Overdue follow-ups','Daily alert for follow-ups past their due time'),S('nWin','Won opportunities','Announce wins to the team and management'),S('nDigest','Weekly digest','Monday summary of pipeline and activity'),S('nEmail','Email copies','Send notifications by email as well as in the app'),L('remind','Reminder time','Before scheduled follow-ups and visits',['15 minutes before','30 minutes before','1 hour before','1 day before'])]},
      {title:'Sales process',sub:'Rules applied to every user',items:[L('oppLayout','Opportunity layout','Stages, fields and labels on opportunity screens, web and mobile',['Manufacturing (capital equipment)','Trading & distribution','Software & IIoT solutions']),S('autoAssign','Auto-assign new leads','Use lead assignment rules for new leads'),S('dupCheck','Duplicate check','Warn on matching mobile, email or company'),S('lostReason','Require lost reason','When a lead or opportunity is closed as lost'),S('geo','GPS check-in for visits','Record location at check-in and check-out'),L('visitRadius','Check-in radius','Distance from the site that counts as on-site',['200 m','500 m','1 km','2 km'])]},
      {title:'Language',sub:'Company default for web and mobile. Indian and global languages.',items:[{label:'Default language',sub:'Used by every user who has not picked their own',isSw:false,isSel:true,value:P.lang||'English',opts:(window.ProwessI18n?window.ProwessI18n.LANGS:[{code:'en'}]).map(l=>this.langLbl(l)),onChange:e=>{const v=e.target.value;if(this.props.readOnly){this.commit(()=>{});return;}this.commit(y=>{y.prefs.lang=v;},'Default language: '+v+'.');const I=window.ProwessI18n,l=I&&I.LANGS.find(x=>this.langLbl(x)===v);if(l)I.setCompany(l.code);}},
        {label:'Users can choose their language',sub:'From the top bar on web and Profile on mobile',isSw:true,isSel:false,...sw(P.langUser!==false),toggle:()=>{const on=P.langUser===false;if(this.props.readOnly){this.commit(()=>{});return;}this.commit(y=>{y.prefs.langUser=on;},'Personal language choice '+(on?'on.':'off.'));if(window.ProwessI18n)window.ProwessI18n.setAllowUser(on);}}]},
      {title:'Security and data',sub:'Applies to all users',items:[S('mfa','Two-step verification','Require a code from an authenticator app at sign-in'),L('session','Session timeout','Sign users out after inactivity',['1 hour','4 hours','8 hours','24 hours']),S('ipList','Restrict to office networks','Allow sign-in only from approved IP ranges'),L('export','Who can export data','Excel and PDF exports from lists and reports',['Everyone','Managers and above','Management only']),L('retain','Data retention','Keep closed records and email copies for',['3 years','5 years','7 years','10 years'])]}];
    r.links=[{icon:'extension',title:'Industry modules and integrations',sub:'Industry template, add-on modules, lead source connections, ERP sync and custom fields.',onClick:()=>{if(this.props.openModules)this.props.openModules();else this.say('Opens industry modules and integrations.');}},{icon:'dynamic_form',title:'Lead form builder',sub:'Layouts per business type, field rules, conditions and version history.',onClick:()=>{if(this.props.openFormBuilder)this.props.openFormBuilder();else this.say('Opens the lead form builder.');}}];
    const RAIL=[
     ['Organization',[['company','Company & branches','domain','Registered details, statutory IDs and branches.','gstin pan cin address branch'],['users','Users','group','Invite, disable and move users between roles and branches.','invite employee people'],['teams','Teams & territories','account_tree','Sales hierarchy used for data scope, assignment and target roll-ups.','region zone hierarchy territory'],['hours','Holidays & working hours','event_available','Business hours and holiday calendar used by SLAs, reminders and visit plans.','calendar leave holiday']]],
     ['Access & security',[['roles','Roles & permissions','admin_panel_settings','What each role can do, and whose records it can see.','permission access scope'],['fls','Field-level security','visibility_lock','Hide or lock sensitive fields per role.','field hide margin'],['security','Sign-in & security','shield_lock','Single sign-on, two-step verification, password policy and IP restrictions.','sso 2fa mfa otp password ip okta google microsoft'],['audit','Audit log & login history','manage_search','Every settings change and sign-in, with export.','history log login']]],
     ['Sales process',[['masters','Masters','list_alt','Lead sources, industries, statuses, stages, activity types and lost reasons.','lead source industry stage lost reason activity dropdown'],['approvals','Approval workflows','approval','Multi-level approvals for discounts, big deals, lost deals and credit changes.','discount approve'],['automation','Automation rules','bolt','Trigger actions when records are created, updated or go quiet.','workflow trigger rule'],['sla','Assignment & SLA','timer','Default assignment method and response-time targets with escalation.','round robin escalation response'],['dup','Duplicate & merge rules','merge','Rules that warn, block or merge duplicate records.','dedupe duplicate merge']]],
     ['Communication',[['tpl','Templates','forward_to_inbox','Email, WhatsApp and SMS templates with variables, in any language.','email whatsapp sms dlt message'],['ntf','Notification rules','notifications_active','Who is told about what, on which channel and when.','alert push notification']]],
     ['Finance',[['num','Numbering series','pin','Auto-numbering for leads, customers, opportunities, quotations and visits.','prefix sequence id number'],['tax','Taxes, currencies & fiscal year','currency_rupee','GST rates, currencies, exchange rates and the financial year.','gst tds fx currency tax fiscal']]],
     ['Data & platform',[['data','Import, export & bulk update','swap_vert','Bring data in, take it out, or change many records at once.','csv excel upload import export bulk'],['privacy','Data retention & privacy','policy','Retention, consent, data residency and DPDP data-subject requests.','dpdp gdpr consent erasure retention'],['api','API keys & webhooks','api','Keys for integrations, and webhooks that push events to other systems.','integration developer api webhook'],['sandbox','Sandbox & change history','science','Test configuration changes in a sandbox, then deploy them.','deploy rollback sandbox'],['custom','Customization','dashboard_customize','Industry modules, integrations and the lead form builder.','form builder module integration']]],
     ['General',[['prefs','Preferences','tune','Notification defaults, sales rules and language.','language notification'],['billing','Billing, plan & licences','receipt_long','Plan, seat usage, add-on licences and invoices.','invoice subscription seats licence plan']]]];
    const flat=[].concat(...RAIL.map(g=>g[1]));const rq=s.rq.trim().toLowerCase();
    r.rail=RAIL.map(([g,items])=>({title:g,items:items.filter(it=>!rq||(it[1]+' '+it[3]+' '+it[4]).toLowerCase().includes(rq)).map(([k,l,ic])=>({label:l,icon:ic,bg:s.tab===k?'#DCE6FB':'transparent',fg:s.tab===k?'#11379E':'#2E3A55',w:s.tab===k?800:600,onClick:()=>this.setState({tab:k})}))})).filter(g=>g.items.length);
    r.railEmpty=!r.rail.length;r.rq=s.rq;r.onRq=e=>this.setState({rq:e.target.value});r.railCount=flat.length;
    r.showRail=wide;r.showRailSel=!wide;r.railCols=wide?'248px minmax(0,1fr)':'minmax(0,1fr)';r.tab=s.tab;
    r.railFlat=flat.map(([k,l])=>({k,label:l}));r.onTabSel=e=>this.setState({tab:e.target.value});
    const cu=flat.find(x=>x[0]===s.tab)||flat[0];r.cur={label:cu[1],icon:cu[2],desc:cu[3]};
    r.isEnt=!['company','users','roles','masters','prefs','custom'].includes(s.tab);
    r.ro=!!this.props.readOnly;r.uName=this.props.userName||'Vikram Shah';r.uCount2=d.users.filter(u=>u.status!=='Disabled').length;
    if(!this._toastFn)this._toastFn=m=>this.say(m);r.toastFn=this._toastFn;r.openAssign=this.props.openAssign||null;
    return r;}

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div data-screen-label="Administration" className={S.s1} style={{'--v0': v?.rootPad}}>
<div className={S.s2}>
<div className={S.s3}><h1 className={S.s4}>Settings</h1><span className={S.s5}>Sahyadri Industrial Systems · {v?.railCount} areas</span></div>
<span className={S.s6}><span className={S.s7}>history</span>{v?.auditTxt}</span>
</div>
<div className={S.s8} style={{'--v0': v?.railCols}}>
{(v?.showRail) ? (<>
<aside className={S.s9}>
<div className={S.s10}><span className={S.s11}>search</span><input value={v?.rq} onChange={v?.onRq} placeholder="Search settings" aria-label="Search settings" className={S.s12} /></div>
{(v?.rail || []).map((g, $index) => (<React.Fragment key={$index}><div className={S.s13}><span className={S.s14}>{g?.title}</span>{(g?.items || []).map((m, $index) => (<React.Fragment key={$index}><button onClick={m?.onClick} className={S.s15} style={{'--v0': m?.bg, '--v1': m?.fg, '--v2': m?.w}}><span className={S.s16}>{m?.icon}</span><span className={S.s17}>{m?.label}</span></button></React.Fragment>))}</div></React.Fragment>))}
{(v?.railEmpty) ? (<><div className={S.s18}>No settings match "{v?.rq}".</div></>) : null}
</aside>
</>) : null}
<div className={S.s19}>
{(v?.showRailSel) ? (<><select value={v?.tab} onChange={v?.onTabSel} aria-label="Settings area" className={S.s20}>{(v?.railFlat || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.k}>{o?.label}</option></React.Fragment>))}</select></>) : null}
<div className={S.s21}><span className={S.s22}><span className={S.s23}>{v?.cur?.icon}</span></span><div className={S.s24}><span className={S.s25}>{v?.cur?.label}</span><span className={S.s26}>{v?.cur?.desc}</span></div></div>

{(v?.isCompany) ? (<>
<div className={S.s8} style={{'--v0': v?.twoCol}}>
<section className={S.s27}>
<div className={S.s28}><span className={S.s29}>Company profile</span><span className={S.s30}>Printed on quotations, emails and reports</span></div>
<div className={S.s31}>
{(v?.coFields || []).map((f, $index) => (<React.Fragment key={$index}><label className={S.s32} style={{'--v0': f?.span}}>{f?.label}{(f?.isText) ? (<><input value={f?.value} onChange={f?.onChange} className={S.s33} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.font}} /></>) : null}{(f?.isSel) ? (<><select value={f?.value} onChange={f?.onChange} className={S.s34}>{(f?.opts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></>) : null}{(f?.hasErr) ? (<><span className={S.s35}>{f?.err}</span></>) : null}</label></React.Fragment>))}
</div>
<div className={S.s36}><button onClick={v?.saveCo} className={S.s37} style={{'--v0': v?.coBtnBg}}>{v?.coBtn}</button></div>
</section>
<section className={S.s38}>
<div className={S.s39}><div className={S.s28}><span className={S.s29}>Branches</span><span className={S.s30}>{v?.brSub}</span></div><button onClick={v?.addBranch} className={S.s40}><span className={S.s41}>add</span>Branch</button></div>
{(v?.branches || []).map((b, $index) => (<React.Fragment key={$index}><div className={S.s42} style={{'--v0': b?.op}}>
<div className={S.s43}><input value={b?.name} onChange={b?.onName} className={S.s44} /><span className={S.s30}>{b?.sub}</span></div>
<span className={S.s45}>{b?.users}</span>
<button onClick={b?.toggle} aria-label="Active" className={S.s46} style={{'--v0': b?.swBg, '--v1': b?.swJ}}><span className={S.s47}></span></button>
</div></React.Fragment>))}
</section>
</div>
</>) : null}

{(v?.isUsers) ? (<>
<section className={S.s48}>
<div className={S.s49}>
<div className={S.s50}><span className={S.s51}>search</span><input value={v?.uq} onChange={v?.onUq} placeholder="Search name, ID or email" className={S.s52} /></div>
<span className={S.s53}>{v?.uCount}</span>
<button onClick={v?.openInvite} className={S.s54}><span className={S.s55}>person_add</span>Invite user</button>
</div>
{(v?.inviteOpen) ? (<>
<div className={S.s56}>
<input value={v?.inv?.name} onChange={v?.inv?.onName} placeholder="Full name" className={S.s57} />
<input value={v?.inv?.email} onChange={v?.inv?.onEmail} placeholder="name@sahyadri-ind.in" className={S.s58} />
<select value={v?.inv?.role} onChange={v?.inv?.onRole} className={S.s59}>{(v?.roleOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<select value={v?.inv?.branch} onChange={v?.inv?.onBranch} className={S.s59}>{(v?.branchOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select>
<button onClick={v?.inv?.send} className={S.s60}>Send invite</button>
<button onClick={v?.inv?.cancel} className={S.s61}>Cancel</button>
{(v?.inv?.hasErr) ? (<><span className={S.s62}>{v?.inv?.err}</span></>) : null}
</div>
</>) : null}
<div data-scroll="1" className={S.s63}>
<table className={S.s64}>
<thead><tr>{(v?.uHeads || []).map((h, $index) => (<React.Fragment key={$index}><th className={S.s65}>{h}</th></React.Fragment>))}</tr></thead>
<tbody>{(v?.users || []).map((u, $index) => (<React.Fragment key={$index}><tr className={S.s66} style={{'--v0': u?.op}}>
<td className={S.s67}><div className={S.s68}><span className={S.s69}>{u?.ini}</span><div className={S.s70}><span className={S.s71}>{u?.name}</span><span className={S.s72}>{u?.email}</span></div></div></td>
<td className={S.s73}>{u?.emp}</td>
<td className={S.s67}><select value={u?.role} onChange={u?.onRole} className={S.s74}>{(v?.roleOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></td>
<td className={S.s67}><select value={u?.branch} onChange={u?.onBranch} className={S.s75}>{(v?.branchOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></td>
<td className={S.s67}><span className={S.s76} style={{'--v0': u?.stBg, '--v1': u?.stFg}}>{u?.status}</span></td>
<td className={S.s77}>{u?.last}</td>
<td className={S.s78}><button onClick={u?.act} className={S.s79} style={{'--v0': u?.actFg}}>{u?.actLbl}</button></td>
</tr></React.Fragment>))}</tbody>
</table>
</div>
</section>
</>) : null}

{(v?.isRoles) ? (<>
<section className={S.s48}>
<div className={S.s80}><div className={S.s28}><span className={S.s29}>Roles and permissions</span><span className={S.s30}>Click a cell to switch an action on or off for that role. Data scope decides whose records a role sees.</span></div>
<div className={S.s81}>{(v?.roleTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s82} style={{'--v0': t?.bg, '--v1': t?.fg, '--v2': t?.sh}}>{t?.label}</button></React.Fragment>))}</div></div>
<div className={S.s83}><span className={S.s84}>Data scope</span><div className={S.s85}>{(v?.scopeBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s86} style={{'--v0': `1px solid ${b?.border ?? ''}`, '--v1': b?.bg, '--v2': b?.fg, '--v3': b?.cursor}}>{b?.label}</button></React.Fragment>))}</div>{(v?.roleLocked) ? (<><span className={S.s87}><span className={S.s88}>lock</span>Administrator always has full access.</span></>) : null}</div>
<div data-scroll="1" className={S.s63}>
<table className={S.s89}>
<thead><tr><th className={S.s90}>Module</th>{(v?.permCols || []).map((h, $index) => (<React.Fragment key={$index}><th className={S.s91}>{h}</th></React.Fragment>))}</tr></thead>
<tbody>{(v?.permRows || []).map((r, $index) => (<React.Fragment key={$index}><tr><td className={S.s92}>{r?.label}</td>{(r?.cells || []).map((c, $index) => (<React.Fragment key={$index}><td className={S.s93}><button onClick={c?.onClick} aria-label={c?.aria} className={S.s94} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.cursor}}><span className={S.s95}>{c?.icon}</span></button></td></React.Fragment>))}</tr></React.Fragment>))}</tbody>
</table>
</div>
</section>
</>) : null}

{(v?.isMasters) ? (<>
<div className={S.s8} style={{'--v0': v?.mCols}}>
<aside className={S.s96}>
{(v?.masterList || []).map((m, $index) => (<React.Fragment key={$index}><button onClick={m?.onClick} className={S.s97} style={{'--v0': m?.bg, '--v1': m?.fg, '--v2': m?.w}}><span className={S.s55}>{m?.icon}</span><span className={S.s98}>{m?.label}</span><span className={S.s99}>{m?.n}</span></button></React.Fragment>))}
</aside>
<section className={S.s38}>
<div className={S.s100}><div className={S.s101}><span className={S.s29}>{v?.mst?.label}</span><span className={S.s102}>{v?.mst?.desc}</span></div>{(v?.mst?.locked) ? (<><span className={S.s87}><span className={S.s88}>lock</span>System values. Labels can change, values can't be removed.</span></>) : null}</div>
{(v?.mst?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s103} style={{'--v0': r?.op}}>
<div className={S.s104}><button onClick={r?.up} aria-label="Move up" className={S.s105}><span className={S.s7}>keyboard_arrow_up</span></button><button onClick={r?.down} aria-label="Move down" className={S.s105}><span className={S.s7}>keyboard_arrow_down</span></button></div>
<input value={r?.n} onChange={r?.onName} className={S.s106} />
{(r?.hasProb) ? (<><label className={S.s107}><input type="number" value={r?.prob} onChange={r?.onProb} className={S.s108} />%</label></>) : null}
<span className={S.s109}>{r?.used}</span>
<button onClick={r?.toggle} aria-label="Active" className={S.s110} style={{'--v0': r?.swBg, '--v1': r?.swJ, '--v2': r?.swCursor}}><span className={S.s47}></span></button>
<button onClick={r?.del} aria-label="Delete" className={S.s111} style={{'--v0': r?.delFg}}><span className={S.s55}>delete</span></button>
</div></React.Fragment>))}
{(v?.mst?.canAdd) ? (<><div className={S.s112}><input value={v?.newVal} onChange={v?.onNewVal} onKeyDown={v?.onNewKey} placeholder="Add a value" className={S.s113} /><button onClick={v?.addVal} className={S.s114}>Add</button></div></>) : null}
</section>
</div>
</>) : null}

{(v?.isPrefs) ? (<>
<div className={S.s8} style={{'--v0': v?.twoCol}}>
{(v?.prefGroups || []).map((g, $index) => (<React.Fragment key={$index}>
<section className={S.s38}>
<div className={S.s115}><span className={S.s29}>{g?.title}</span><span className={S.s30}>{g?.sub}</span></div>
{(g?.items || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s116}>
<div className={S.s117}><span className={S.s118}>{p?.label}</span><span className={S.s119}>{p?.sub}</span></div>
{(p?.isSw) ? (<><button onClick={p?.toggle} aria-label={p?.label} className={S.s46} style={{'--v0': p?.swBg, '--v1': p?.swJ}}><span className={S.s47}></span></button></>) : null}
{(p?.isSel) ? (<><select value={p?.value} onChange={p?.onChange} className={S.s120}>{(p?.opts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></>) : null}
</div></React.Fragment>))}
</section>
</React.Fragment>))}
</div>
</>) : null}

{(v?.isCustom) ? (<>
<div className={S.s121}>
{(v?.links || []).map((l, $index) => (<React.Fragment key={$index}><button onClick={l?.onClick} className={S.s122}><span className={S.s123}><span className={S.s124}>{l?.icon}</span></span><span className={S.s125}><span className={S.s29}>{l?.title}</span><span className={S.s126}>{l?.sub}</span></span><span className={S.s127}>chevron_right</span></button></React.Fragment>))}
</div>
</>) : null}

{(v?.isEnt) ? (<><EnterpriseSettings section={v?.tab} embedded={true} readOnly={v?.ro} userName={v?.uName} userCount={v?.uCount2} toast={v?.toastFn} openAssign={v?.openAssign} /></>) : null}
</div>
</div>
{(v?.hasToast) ? (<><div className={S.s128}>{v?.toastTxt}</div></>) : null}
</div>
</>
    );
  }
}

export default AdminSettings;
