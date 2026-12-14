import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/UserMaster.module.css';

const ROLES0=[['sales','Sales executive'],['manager','Sales manager'],['director','Management'],['admin','Administrator']];
const MODS=[['leads','Leads'],['assign','Lead assignment'],['customers','Customers & contacts'],['opps','Opportunities'],['fus','Follow-ups & activities'],['visits','Visits & calendar'],['mail','Mail'],['industry','Industry modules'],['reports','Reports'],['settings','Settings']];
const ACTS=['View','Create','Edit','Delete','Export'];
const BR0=['Pune HQ','Mumbai','Ahmedabad','Bengaluru','Gurugram','Kolkata'];
const CITY={'Pune HQ':'Pune, MH','Mumbai':'Navi Mumbai, MH','Ahmedabad':'Ahmedabad, GJ','Bengaluru':'Bengaluru, KA','Gurugram':'Gurugram, HR','Kolkata':'Kolkata, WB'};
const TERR={'Pune HQ':'Pune & Western Maharashtra','Mumbai':'Mumbai & Konkan','Ahmedabad':'Gujarat','Bengaluru':'Karnataka & Kerala','Gurugram':'Delhi NCR & North','Kolkata':'East & North-East'};
const MGR={'Pune HQ':'Priya Raghavan','Mumbai':'Priya Raghavan','Ahmedabad':'Priya Raghavan','Bengaluru':'Karthik Iyer','Gurugram':'Karthik Iyer','Kolkata':'Karthik Iyer'};
const SRC=['Trade exhibition','Referral','Website enquiry','IndiaMART','TradeIndia','JustDial','WhatsApp','LinkedIn','Google Ads','Channel partner'];
const IND=['Manufacturing','Engineering','EPC contractor','Trading','Pharma & chemicals','Food processing'];
const DEPT=['Sales','Pre-sales','Service','Marketing','Management','Finance','IT'];
const LANGS=['English','Hindi','Marathi','Gujarati','Tamil','Kannada','Telugu','Bengali','Malayalam','Arabic'];
const TZ=['Asia/Kolkata (IST)','Asia/Dubai (GST)','Asia/Singapore (SGT)'];
const SCOPES=['Inherit from role','Own records','Team','Branch','Company'];
const SIGNIN=['Password','Mobile OTP','Single sign-on (Google Workspace)','Single sign-on (Microsoft Entra ID)'];
const MFA=['Follow company policy','Always required','Not required'];
const ST={Active:['#E5F4EC','#127A4D'],Invited:['#FFF4E0','#7A4A00'],Disabled:['#F0F3F8','#66718A']};
const AV=[['#EEF3FD','#11379E'],['#E5F4EC','#127A4D'],['#FFF4E0','#7A4A00'],['#F3ECFB','#5B2E91'],['#FDECEA','#9E2A20']];
const LBL={name:'name',emp:'employee ID',desig:'designation',dept:'department',empType:'employment type',doj:'joining date',email:'email',mobile:'mobile',alt:'alternate phone',lang:'language',tz:'time zone',branch:'branch',manager:'manager',territory:'territory',cost:'cost centre',assignable:'lead assignment',maxLeads:'max open leads',target:'target',sources:'lead sources',industries:'industries',role:'role',scopeOv:'data scope',delegate:'delegate',extraBr:'extra branches',signin:'sign-in method',mfa:'two-step',web:'web access',mob:'mobile access',mail:'mail sync',ipExempt:'IP exemption',expiry:'access end date'};
const TABOF={name:'profile',emp:'profile',email:'profile',mobile:'profile',alt:'profile',manager:'org',maxLeads:'org',role:'access',expiry:'access',delegate:'access'};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const clone=o=>JSON.parse(JSON.stringify(o));
const hs=s=>{let x=7;for(const c of String(s))x=(x*31+c.charCodeAt(0))>>>0;return x;};
const fmtD=s=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return '—';const p=s.split('-');return +p[2]+' '+MON[+p[1]-1]+' '+p[0];};
const stamp=()=>{const n=new Date();return n.getDate()+' '+MON[n.getMonth()]+' '+n.getFullYear()+', '+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');};
const today=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');};
const inr=v=>!v?'No target set':v>=1e7?'₹'+(v/1e7).toFixed(2).replace(/\.00$/,'')+' Cr per month':'₹'+(v/1e5).toFixed(2).replace(/\.00$/,'')+' lakh per month';
const ini=n=>(n||'?').trim().split(/\s+/).map(x=>x[0]).slice(0,2).join('').toUpperCase()||'?';
const DEMO=[['Vikram Shah','SIS-0001','vikram.shah','director','Pune HQ','Active','Today, 09:12'],['Priya Raghavan','SIS-0318','priya.raghavan','manager','Pune HQ','Active','Today, 10:40'],['Arjun Mehta','SIS-1042','arjun.mehta','sales','Pune HQ','Active','Today, 08:55'],['Neha Kulkarni','SIS-1077','neha.kulkarni','sales','Pune HQ','Active','Yesterday'],['Rohit Deshpande','SIS-1103','rohit.deshpande','sales','Mumbai','Active','Today, 11:02'],['Sana Shaikh','SIS-1121','sana.shaikh','sales','Ahmedabad','Active','2 days ago'],['Karthik Iyer','SIS-1150','karthik.iyer','manager','Bengaluru','Active','Today, 09:47'],['Divya Nair','SIS-1168','divya.nair','sales','Bengaluru','Active','Yesterday'],['Aman Verma','SIS-1184','aman.verma','sales','Gurugram','Active','Today, 10:05'],['Sourav Ghosh','SIS-1201','sourav.ghosh','sales','Kolkata','Active','5 days ago'],['Rahul Joshi','PRW-SUP-07','rahul.joshi@prowess.app','admin','Pune HQ','Active','Today, 12:20'],['Meera Pillai','SIS-1230','meera.pillai','sales','Bengaluru','Invited','Not signed in yet']].map(([name,emp,em,role,branch,status,last])=>({name,emp,email:em.includes('@')?em:em+'@sahyadri-ind.in',role,branch,status,last}));
function defs(u){const k=hs(u.name||u.email||'x'),r=u.role||'sales',br=u.branch||BR0[0],ext=String(u.emp||'').startsWith('PRW'),act=u.status==='Active';
  const doj=(2011+k%14)+'-'+String(1+k%12).padStart(2,'0')+'-'+String(1+k%27).padStart(2,'0');
  return{name:'',emp:'',email:'',role:'sales',branch:br,status:'Invited',last:'Not signed in yet',
    desig:{sales:'Sales Executive',manager:'Regional Sales Manager',director:'Managing Director',admin:'CRM Administrator'}[r]||'',dept:r==='admin'?'IT':r==='director'?'Management':'Sales',empType:ext?'Contract':'Permanent',doj:u.name?doj:today(),
    mobile:u.name?'9'+String(k%1000000000).padStart(9,'0'):'',alt:'',lang:'English',tz:TZ[0],
    manager:r==='director'?'':r==='sales'?(MGR[br]||'Priya Raghavan'):'Vikram Shah',territory:TERR[br]||'Not assigned',cost:'CC-'+br.slice(0,3).toUpperCase()+'-'+(r==='admin'?'IT':'SAL'),
    assignable:r==='sales',maxLeads:r==='sales'?60:r==='manager'?25:0,target:r==='sales'?2500000:r==='manager'?15000000:0,
    sources:r==='sales'&&u.name?[SRC[k%SRC.length],SRC[(k>>4)%SRC.length]].filter((v,i,a)=>a.indexOf(v)===i):[],industries:r==='sales'&&u.name?[IND[k%IND.length]]:[],
    scopeOv:'Inherit from role',extraBr:[],delegate:'',signin:ext?'Password':'Single sign-on (Google Workspace)',mfa:'Follow company policy',web:true,mob:r!=='admin',mail:r!=='admin',ipExempt:r==='admin',expiry:ext?'2027-03-31':'',
    pwChanged:act?(1+k%27)+' '+MON[(k>>2)%10]+' 2026':'—',
    devices:act?[{id:'w',icon:'computer',dev:'Chrome · Windows 11',where:CITY[br]||'Pune, MH',ip:'103.21.58.'+(10+k%200),last:u.last}].concat(r!=='admin'?[{id:'m',icon:'smartphone',dev:'Prowess app · Android 14',where:CITY[br]||'Pune, MH',ip:'49.36.'+(k%90)+'.'+(k%250),last:'Yesterday, 18:40'}]:[]):[],
    hist:u.name?[{when:'2 Dec 2026, 16:20',by:'Vikram Shah',what:'Branch set to '+br+', territory '+(TERR[br]||'not assigned')},{when:fmtD(doj)+', 10:00',by:'Rahul Joshi',what:'User created and invited'}]:[]};}
const ext=u=>Object.assign(defs(u),clone(u));
const owned=u=>{const k=hs(u.name),s=u.role==='sales',m=u.role==='manager';return{leads:s?6+k%28:m?k%6:0,opps:s?2+k%9:m?k%4:0,fus:s?4+k%19:m?k%7:0,cust:s?3+k%14:m?k%5:0};};
const defPerms=()=>{const p={};const base={sales:['View','Create','Edit'],manager:['View','Create','Edit','Export'],director:ACTS.slice(),admin:ACTS.slice()};ROLES0.forEach(([r])=>{p[r]={};MODS.forEach(([m])=>{let a=base[r].slice();if(r==='sales'&&['assign','settings'].includes(m))a=[];if(r==='sales'&&m==='reports')a=['View'];if(r==='manager'&&m==='settings')a=['View'];p[r][m]=a;});});return p;};

class UserMaster extends React.Component {
  state={api:null,local:DEMO,view:'list',idx:-1,draft:null,err:{},tab:'profile',q:'',fr:'All roles',fb:'All branches',fs:'All statuses',chk:{},dm:null,toast:'',vw:window.innerWidth};
  componentDidMount(){this._rs=()=>this.setState({vw:window.innerWidth});window.addEventListener('resize',this._rs);this._on=true;this.load();}
  load(){return api.get('/users').then(r=>{if(this._on)this.setState({api:Array.isArray(r)?r:[]});}).catch(e=>{this.say('Could not load users from the server ('+((e&&e.message)||'error')+'). Showing sample data.');});}
  sync(list,msg){const old=this.state.api||[];
    const key=u=>JSON.stringify([u.name,u.emp,u.email,u.mobile||'',u.role,u.branch,u.manager||'',u.status,u.lang||'English']);
    const body=u=>({name:u.name,emp:u.emp,email:u.email,mobile:u.mobile||'',role:u.role,branch:u.branch,manager:u.manager||'',status:u.status,lang:u.lang||'English'});
    const jobs=[];let temp='';
    list.forEach(u=>{if(!u.id){jobs.push(api.post('/users',body(u)).then(r=>{if(r&&r.tempPassword)temp=' Temporary password for '+u.email+': '+r.tempPassword;}));}
      else{const o=old.find(x=>x.id===u.id);if(!o||key(o)!==key(u))jobs.push(api.put('/users/'+u.id,body(u)));}});
    if(!jobs.length){if(msg)this.say(msg);return;}
    Promise.all(jobs).then(()=>this.load()).then(()=>this.say((msg||'Saved.')+temp)).catch(e=>{this.say((e&&e.message)||'Could not save.');this.load();});}
  componentWillUnmount(){this._on=false;window.removeEventListener('resize',this._rs);clearTimeout(this._tt);}
  users(){return (this.state.api||this.props.users||this.state.local).map(ext);}
  me(){return this.props.userName||'Vikram Shah';}
  say(m){if(this.props.toast){this.props.toast(m);return;}clearTimeout(this._tt);this.setState({toast:m});this._tt=setTimeout(()=>this.setState({toast:''}),3200);}
  put(list,msg){if(this.props.readOnly){this.say(this.props.readOnlyMsg||'Only Management can change users.');return false;}if(this.state.api){this.sync(list,msg);return true;}if(this.props.setUsers)this.props.setUsers(list,msg);else{this.setState({local:list});if(msg)this.say(msg);}return true;}
  admins(list){return list.filter(u=>u.role==='admin'&&u.status==='Active').length;}
  openDm(ids){const U=this.users(),me=this.me();if(ids.some(i=>U[i].name===me)){this.say('You can\'t deactivate your own account.');return;}const left=U.filter((u,i)=>!ids.includes(i));if(ids.some(i=>U[i].role==='admin'&&U[i].status==='Active')&&this.admins(left)<1){this.say('At least one active administrator is required.');return;}
    const act=ids.filter(i=>U[i].status!=='Disabled');if(!act.length){this.say('Already deactivated.');return;}this.setState({dm:{ids:act,to:'',take:{leads:1,opps:1,fus:1,cust:1},err:''}});}
  renderVals(){const s=this.state,U=this.users(),brs=this.props.branches||BR0,RL=this.props.roles||ROLES0,rl=k=>(RL.find(x=>x[0]===k)||[k,k])[1],me=this.me();
    const avail=this.props.avail||s.vw,seats=this.props.seats||25,used=U.filter(u=>u.status!=='Disabled').length;
    const sw=on=>({swBg:on?'#1747C4':'#C9D3E6',swJ:on?'flex-end':'flex-start'});const av=n=>AV[hs(n)%AV.length];
    const r={isList:s.view==='list',isEdit:s.view==='edit',rootPad:this.props.embedded?'0':'24px',hasToast:!!s.toast,toastTxt:s.toast};
    // list
    const q=s.q.trim().toLowerCase();
    const rows=U.map((u,i)=>({u,i})).filter(({u})=>(!q||(u.name+' '+u.emp+' '+u.email+' '+u.mobile+' '+u.desig).toLowerCase().includes(q))&&(s.fr==='All roles'||rl(u.role)===s.fr)&&(s.fb==='All branches'||u.branch===s.fb)&&(s.fs==='All statuses'||u.status===s.fs));
    r.q=s.q;r.onQ=e=>this.setState({q:e.target.value});
    const FL=(key,aria,all,opts)=>({aria,value:s[key],opts:[all].concat(opts),onChange:e=>this.setState({[key]:e.target.value}),bd:s[key]===all?'#C9D3E6':'#1747C4',bg:s[key]===all?'#fff':'#EEF3FD',fg:s[key]===all?'#2E3A55':'#11379E'});
    r.filters=[FL('fr','Role','All roles',RL.map(x=>x[1])),FL('fb','Branch','All branches',brs),FL('fs','Status','All statuses',['Active','Invited','Disabled'])];
    r.seatTxt=used+' of '+seats+' licences in use';r.seatFg=used>=seats?'#C2362B':'#4F5B76';
    r.countTxt='Showing '+rows.length+' of '+U.length+' users · '+U.filter(u=>u.status==='Active').length+' active, '+U.filter(u=>u.status==='Invited').length+' invited, '+U.filter(u=>u.status==='Disabled').length+' deactivated';
    r.heads=['User','Employee ID','Designation','Role','Branch & territory','Reports to','Status','Last sign-in'];
    const ck=s.chk,chkIdx=U.map((u,i)=>i).filter(i=>ck[U[i].email]);
    r.rows=rows.map(({u,i})=>{const on=!!ck[u.email],c=av(u.name);return{name:u.name,email:u.email,emp:u.emp,ini:ini(u.name),avBg:c[0],avFg:c[1],desig:u.desig||'—',dept:u.dept,role:rl(u.role),branch:u.branch,territory:u.territory,manager:u.manager||'—',status:u.status==='Disabled'?'Deactivated':u.status,stBg:ST[u.status][0],stFg:ST[u.status][1],last:u.last,op:u.status==='Disabled'?.6:1,rowBg:on?'#F5F8FE':'transparent',
      chkIcon:on?'check_box':'check_box_outline_blank',chkFg:on?'#1747C4':'#9AA5BC',onChk:e=>{e.stopPropagation();this.setState(st=>{const c2={...st.chk};if(c2[u.email])delete c2[u.email];else c2[u.email]=1;return{chk:c2};});},
      open:()=>this.setState({view:'edit',idx:i,draft:clone(u),err:{},tab:'profile'})};});
    const allOn=rows.length>0&&rows.every(({u})=>ck[u.email]);r.allIcon=allOn?'check_box':chkIdx.length?'indeterminate_check_box':'check_box_outline_blank';r.allFg=chkIdx.length?'#1747C4':'#9AA5BC';
    r.chkAll=()=>this.setState(()=>{if(allOn)return{chk:{}};const c2={};rows.forEach(({u})=>c2[u.email]=1);return{chk:c2};});
    r.anyChk=chkIdx.length>0;r.chkTxt=chkIdx.length+' selected';r.clearChk=()=>this.setState({chk:{}});r.isEmpty=!rows.length;
    r.bulkRoleOpts=[{v:'',l:'Change role…'}].concat(RL.map(([v,l])=>({v,l})));r.bulkBrOpts=[{v:'',l:'Move to branch…'}].concat(brs.map(b=>({v:b,l:b})));
    r.bulkRole=e=>{const v=e.target.value;if(!v)return;const L=U.map(clone);chkIdx.forEach(i=>{if(L[i].role!==v){L[i].hist.unshift({when:stamp(),by:me,what:'Role changed from '+rl(L[i].role)+' to '+rl(v)+' (bulk update)'});L[i].role=v;}});if(this.admins(L)<1){this.say('At least one active administrator is required.');return;}if(this.put(L,chkIdx.length+' users are now '+rl(v)+'.'))this.setState({chk:{}});};
    r.bulkBr=e=>{const v=e.target.value;if(!v)return;const L=U.map(clone);chkIdx.forEach(i=>{if(L[i].branch!==v){L[i].hist.unshift({when:stamp(),by:me,what:'Moved from '+L[i].branch+' to '+v+' (bulk update)'});L[i].branch=v;L[i].territory=TERR[v]||L[i].territory;}});if(this.put(L,chkIdx.length+' users moved to '+v+'.'))this.setState({chk:{}});};
    r.bulkOff=()=>this.openDm(chkIdx);
    r.exportU=()=>this.say('Exported '+rows.length+' users to Excel.');
    r.newUser=()=>{if(used>=seats){this.say('All '+seats+' licences are in use. Deactivate a user or add licences in Billing.');return;}const n=Math.max(0,...U.map(u=>+(String(u.emp).match(/^SIS-(\d+)$/)||[0,0])[1]))+1;
      this.setState({view:'edit',idx:-1,tab:'profile',err:{},draft:ext({name:'',emp:'SIS-'+String(n).padStart(4,'0'),email:'',role:'sales',branch:brs[0],status:'Invited',last:'Not signed in yet',devices:[],hist:[]})});};
    // edit
    r.hd={};r.tabs=[];r.groups=[];r.hist=[];r.devices=[];r.creds=[];r.effRows=[];r.acts=ACTS;r.stAct={};
    if(s.view==='edit'&&s.draft){const dr=s.draft,isNew=s.idx<0,orig=isNew?null:U[s.idx],E=s.err;
      const dirty=isNew||JSON.stringify(dr)!==JSON.stringify(orig);
      const set=(k,v)=>this.setState(st=>{const d2={...st.draft,[k]:v};if(k==='branch'&&TERR[v]&&st.draft.territory===TERR[st.draft.branch])d2.territory=TERR[v];if(k==='branch')d2.extraBr=(d2.extraBr||[]).filter(b=>b!==v);return{draft:d2,err:{...st.err,[k]:''}};});
      const F=(k,label,kind,o={})=>{const v=dr[k];const f={label,req:!!o.req,isLabeled:kind!=='sw',err:E[k]||'',hasErr:!!E[k],hint:o.hint||'',hasHint:!!o.hint&&!E[k],span:o.full?'1 / -1':'auto',isText:['text','date','num'].includes(kind),isSel:kind==='sel',isSw:kind==='sw',isChips:kind==='chips',type:kind==='num'?'number':kind==='date'?'date':kind==='email'?'email':'text',font:o.mono?"'IBM Plex Mono',monospace":'inherit',border:E[k]?'#C2362B':'#C9D3E6',hasPrefix:!!o.prefix,prefix:o.prefix||'',padL:o.prefix?'48px':'10px',value:v==null?'':v};
        if(f.isText)f.onChange=e=>{let x=e.target.value;if(kind==='num')x=x===''?0:Math.max(0,Math.round(+x)||0);if(o.up)x=x.toUpperCase();set(k,x);};
        if(f.isSel){f.opts=(o.opts||[]).map(x=>Array.isArray(x)?{v:x[0],l:x[1]}:{v:x,l:x});f.onChange=e=>set(k,e.target.value);}
        if(f.isSw){f.sub=o.sub||'';Object.assign(f,sw(!!v));f.toggle=()=>set(k,!v);}
        if(f.isChips){const L=v||[];f.chips=(o.opts||[]).map(c=>{const on=L.includes(c);return{label:c,bg:on?'#EEF3FD':'#fff',fg:on?'#11379E':'#4F5B76',bd:on?'#1747C4':'#C9D3E6',icon:on?'check':'add',onClick:()=>set(k,on?L.filter(z=>z!==c):L.concat([c]))};});}
        return f;};
      const selfNames=[dr.name,orig&&orig.name].filter(Boolean);const live=U.filter(u=>u.status!=='Disabled'&&!selfNames.includes(u.name));
      const scopeOf=k=>(this.props.scope||{sales:'Own records',manager:'Team',director:'Company',admin:'Company'})[k]||'Own records';
      const G={profile:[{title:'Identity',sub:'As on HR records. Employee ID is used in exports and ERP sync.',fields:[F('name','Full name','text',{req:1}),F('emp','Employee ID','text',{req:1,mono:1,up:1}),F('desig','Designation','text'),F('dept','Department','sel',{opts:DEPT}),F('empType','Employment type','sel',{opts:['Permanent','Contract','Intern','Channel partner']}),F('doj','Date of joining','date')]},
          {title:'Contact and language',sub:'Mobile is used for OTP sign-in, WhatsApp and click-to-call.',fields:[F('email','Work email','text',{req:1,hint:'Sign-in ID. Invites and alerts go here.'}),F('mobile','Mobile','text',{req:1,prefix:'+91',mono:1}),F('alt','Alternate phone','text',{mono:1}),F('lang','Language','sel',{opts:LANGS}),F('tz','Time zone','sel',{opts:TZ})]}],
        org:[{title:'Reporting',sub:'Decides team data scope, approval routing and target roll-ups.',fields:[F('branch','Branch','sel',{opts:brs}),F('manager','Reports to','sel',{opts:[['','No manager']].concat(live.filter(u=>u.role!=='sales').map(u=>[u.name,u.name+' · '+(u.desig||rl(u.role))]))}),F('territory','Territory','sel',{opts:Object.values(TERR).concat(['Not assigned'])}),F('cost','Cost centre','text',{mono:1,up:1})]},
          {title:'Lead assignment and targets',sub:'Used by assignment rules and the target vs achievement report.',fields:[F('assignable','Receives new leads','sw',{sub:'Included in round robin and territory rules',full:1}),F('maxLeads','Max open leads','num',{hint:'Assignment skips this user above the limit. 0 means no limit.'}),F('target','Monthly target (₹)','num',{hint:inr(+dr.target)}),F('sources','Lead sources handled','chips',{opts:SRC,full:1,hint:'Leave empty to receive leads from every source.'}),F('industries','Industries handled','chips',{opts:IND,full:1})]}],
        access:[{title:'Role and data access',sub:'The role sets permissions. Data scope can be widened or narrowed for this user only.',fields:[F('role','Role','sel',{opts:RL}),F('scopeOv','Data scope','sel',{opts:SCOPES,hint:'Role default: '+scopeOf(dr.role)}),F('delegate','Out-of-office delegate','sel',{opts:[['','None']].concat(live.map(u=>u.name)),hint:'Gets this user\'s approvals and alerts while they are away.'}),F('extraBr','Also sees records of','chips',{opts:brs.filter(b=>b!==dr.branch),full:1})]},
          {title:'Sign-in and apps',sub:'Overrides company security settings for this user.',fields:[F('signin','Sign-in method','sel',{opts:SIGNIN}),F('mfa','Two-step verification','sel',{opts:MFA}),F('expiry','Access ends on','date',{hint:'Leave blank for permanent staff.'}),F('web','Web app','sw',{sub:'Sign in from a browser'}),F('mob','Mobile app','sw',{sub:'Android and iOS'}),F('mail','Mail sync','sw',{sub:'Two-way sync of the work mailbox'}),F('ipExempt','Exempt from IP restriction','sw',{sub:'Can sign in outside office networks'})]}]};
      const TB=[['profile','Profile','person'],['org','Organisation & sales','account_tree'],['access','Access & sign-in','shield_person']].concat(isNew?[]:[['devices','Devices','devices'],['history','History','history']]);
      const errTabs={};Object.keys(E).forEach(k=>{if(E[k])errTabs[TABOF[k]||'profile']=1;});
      r.tabs=TB.map(([k,l,i])=>({label:l,icon:i,err:!!errTabs[k],fg:s.tab===k?'#1747C4':'#4F5B76',w:s.tab===k?800:600,sh:s.tab===k?'inset 0 -2px 0 #1747C4':'none',onClick:()=>this.setState({tab:k})}));
      r.isForm=!!G[s.tab];r.groups=G[s.tab]||[];r.isAccess=s.tab==='access';r.isDevices=s.tab==='devices';r.isHist=s.tab==='history';
      const P=this.props.perms||defPerms(),eff=dr.scopeOv==='Inherit from role'?scopeOf(dr.role):dr.scopeOv;
      r.effScope='Sees: '+eff+(dr.extraBr&&dr.extraBr.length?' + '+dr.extraBr.join(', '):'');r.effSub='What '+(dr.name||'this user')+' can do as '+rl(dr.role)+'.';
      r.effRows=MODS.map(([m,l])=>({label:l,cells:ACTS.map(a=>{const on=((P[dr.role]||{})[m]||[]).includes(a);return{icon:on?'check':'remove',fg:on?'#127A4D':'#C9D3E6'};})}));
      const c=av(dr.name||'New');r.hd={ini:ini(dr.name||'New user'),avBg:c[0],avFg:c[1],name:dr.name||'New user',sub:[dr.desig,dr.emp,dr.branch].filter(Boolean).join(' · '),hasStatus:!isNew,status:dr.status==='Disabled'?'Deactivated':dr.status,stBg:(ST[dr.status]||ST.Invited)[0],stFg:(ST[dr.status]||ST.Invited)[1]};
      r.posTxt=isNew?'':(s.idx+1)+' of '+U.length;
      r.saveLbl=isNew?'Save and send invite':dirty?'Save changes':'Saved';r.saveBg=dirty?'#1747C4':'#9AB0E6';r.canDiscard=dirty&&!isNew;
      r.discard=()=>this.setState({draft:clone(orig),err:{}});
      r.back=()=>{if(dirty&&!isNew)this.say('Unsaved changes discarded.');this.setState({view:'list',draft:null,err:{}});};
      const refresh=L=>{if(!isNew)this.setState({draft:clone(ext(L[s.idx]))});};
      r.hasStAct=!isNew;
      if(!isNew){const st=orig.status;r.stAct=st==='Invited'?{label:'Resend invite',icon:'send',fg:'#1747C4',bd:'#C9D3E6',onClick:()=>{const L=U.map(clone);L[s.idx].hist.unshift({when:stamp(),by:me,what:'Invite sent again'});if(this.put(L,'Invite sent again to '+orig.email+'.'))refresh(L);}}
        :st==='Active'?{label:'Deactivate',icon:'person_off',fg:'#C2362B',bd:'#E7B4AE',onClick:()=>this.openDm([s.idx])}
        :{label:'Reactivate',icon:'person_check',fg:'#1747C4',bd:'#C9D3E6',onClick:()=>{if(used>=seats){this.say('All '+seats+' licences are in use. Free one first.');return;}const L=U.map(clone);L[s.idx].status='Active';L[s.idx].hist.unshift({when:stamp(),by:me,what:'Reactivated'});if(this.put(L,orig.name+' reactivated.'))refresh(L);}};}
      r.save=()=>{if(!dirty)return;const e={},nm=(dr.name||'').trim(),em=(dr.email||'').trim(),emp=(dr.emp||'').trim().toUpperCase(),mob=String(dr.mobile||'').replace(/\D/g,'').replace(/^91(?=\d{10}$)/,'');
        if(!nm)e.name='Enter the full name';else if(U.some((u,j)=>j!==s.idx&&u.name.toLowerCase()===nm.toLowerCase()))e.name='Another user has this name. Add an initial to tell them apart.';
        if(!emp)e.emp='Enter the employee ID';else if(U.some((u,j)=>j!==s.idx&&String(u.emp).toUpperCase()===emp))e.emp='Another user has this employee ID';
        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))e.email='Enter a valid work email';else if(U.some((u,j)=>j!==s.idx&&u.email.toLowerCase()===em.toLowerCase()))e.email='Another user has this email';
        if(!/^[6-9]\d{9}$/.test(mob))e.mobile='Enter a 10-digit Indian mobile number';
        if(dr.alt&&!/^\+?[\d\s-]{8,16}$/.test(dr.alt))e.alt='Enter a valid phone number';
        if(dr.manager){let cur=dr.manager,g=0;while(cur&&g<60){if(selfNames.concat([nm]).includes(cur)){e.manager=dr.manager===cur&&g===0?'A user can\'t report to themselves':dr.manager+' already reports to '+nm+'. Choose another manager.';break;}const m=U.find(x=>x.name===cur);cur=m&&m.manager;g++;}}
        if(dr.expiry&&dr.expiry<=today())e.expiry='Choose a future date';
        if(!isNew&&orig.role==='admin'&&dr.role!=='admin'&&orig.status==='Active'&&this.admins(U)<2)e.role='At least one active administrator is required';
        if(Object.keys(e).length){const order=['profile','org','access'];const t=order.find(x=>Object.keys(e).some(k=>(TABOF[k]||'profile')===x));this.setState({err:e,tab:t||s.tab});this.say('Fix the highlighted fields to save.');return;}
        const L=U.map(clone),rec={...clone(dr),name:nm,email:em,emp,mobile:mob};
        if(isNew){rec.hist=[{when:stamp(),by:me,what:'User created and invited as '+rl(rec.role)+', '+rec.branch}];L.push(rec);if(this.put(L,'Invite sent to '+em+'.'))this.setState({view:'list',draft:null,err:{}});return;}
        const ch=Object.keys(LBL).filter(k=>JSON.stringify(rec[k])!==JSON.stringify(orig[k])).map(k=>LBL[k]);
        if(orig.name!==nm)L.forEach(x=>{if(x.manager===orig.name)x.manager=nm;if(x.delegate===orig.name)x.delegate=nm;});
        rec.hist=[{when:stamp(),by:me,what:'Changed '+(ch.join(', ')||'details')}].concat(rec.hist||[]);L[s.idx]=rec;if(this.put(L,nm+' saved.'))this.setState({draft:clone(ext(rec)),err:{}});};
      // devices
      const devAct=(fn,msg,h)=>{const L=U.map(clone);fn(L[s.idx]);L[s.idx].hist.unshift({when:stamp(),by:me,what:h});if(this.put(L,msg))refresh(L);};
      r.devCols=avail>=1100?'minmax(0,1.4fr) minmax(0,1fr)':'minmax(0,1fr)';
      r.devices=(dr.devices||[]).map(d=>({...d,signOut:()=>devAct(x=>{x.devices=x.devices.filter(z=>z.id!==d.id);},'Signed out of '+d.dev+'.','Signed out of '+d.dev)}));
      r.noDevices=!r.devices.length;r.devSub=r.devices.length?r.devices.length+' active session'+(r.devices.length>1?'s':''):'No active sessions';
      r.signOutAll=()=>{if(!r.devices.length){this.say('No active sessions.');return;}devAct(x=>{x.devices=[];},orig.name+' signed out everywhere.','Signed out on all devices');};
      r.creds=[{l:'Sign-in method',v:dr.signin},{l:'Two-step verification',v:dr.mfa},{l:'Password last changed',v:dr.signin==='Password'?dr.pwChanged:'Managed by identity provider'},{l:'Access ends',v:dr.expiry?fmtD(dr.expiry):'No end date'}];
      r.resetPw=()=>{if(dr.signin!=='Password'){this.say(dr.name+' signs in with '+dr.signin+'. Reset the password there.');return;}if(this.state.api&&dr.id){api.post('/users/'+dr.id+'/reset-password',{}).then(x=>{this.say('New temporary password for '+dr.email+': '+(x&&x.tempPassword||''));this.load();}).catch(e=>this.say((e&&e.message)||'Could not reset the password.'));return;}devAct(x=>{x.devices=[];},'Reset link sent to '+dr.email+'. Existing sessions were signed out.','Password reset link sent');};
      r.resetMfa=()=>devAct(()=>{},'Two-step verification reset. '+dr.name+' sets it up again at next sign-in.','Two-step verification reset');
      r.hist=(dr.hist||[]).map(h=>h);
    }
    // deactivate modal
    r.hasDm=!!s.dm;r.dm={rows:[],toOpts:[]};
    if(s.dm){const D=s.dm,sel=D.ids.map(i=>U[i]),tot={leads:0,opps:0,fus:0,cust:0};sel.forEach(u=>{const o=owned(u);Object.keys(tot).forEach(k=>tot[k]+=o[k]);});
      const setD=p=>this.setState(st=>({dm:{...st.dm,...p,err:''}}));const names=sel.map(u=>u.name);
      const reps=U.filter(u=>u.status!=='Disabled'&&names.includes(u.manager)&&!names.includes(u.name));
      const any=Object.keys(tot).some(k=>D.take[k]&&tot[k]);
      r.dm={title:sel.length===1?'Deactivate '+sel[0].name+'?':'Deactivate '+sel.length+' users?',btn:sel.length===1?'Deactivate':'Deactivate '+sel.length,
        rows:[['leads','Open leads'],['opps','Open opportunities'],['fus','Pending follow-ups and visits'],['cust','Customers owned']].map(([k,l])=>({label:l,n:tot[k],icon:D.take[k]?'check_box':'check_box_outline_blank',fg:D.take[k]?'#1747C4':'#9AA5BC',toggle:()=>setD({take:{...D.take,[k]:D.take[k]?0:1}})})),
        to:D.to,onTo:e=>setD({to:e.target.value}),toOpts:[{v:'',l:'Choose a user…'}].concat(U.filter(u=>u.status==='Active'&&!names.includes(u.name)).map(u=>({v:u.name,l:u.name+' · '+u.branch}))),
        hasRep:reps.length>0,repTxt:reps.length+' direct report'+(reps.length>1?'s':'')+' ('+reps.map(u=>u.name).join(', ')+') will report to the person chosen above.',
        err:D.err,hasErr:!!D.err,bd:D.err?'#C2362B':'#C9D3E6',cancel:()=>this.setState({dm:null}),
        confirm:()=>{if((any||reps.length)&&!D.to){this.setState({dm:{...D,err:'Choose who takes over their work.'}});return;}
          const L=U.map(clone),moved=Object.keys(tot).filter(k=>D.take[k]&&tot[k]).map(k=>({leads:'leads',opps:'opportunities',fus:'follow-ups',cust:'customers'})[k]);
          D.ids.forEach(i=>{const x=L[i];x.status='Disabled';x.devices=[];x.assignable=false;x.last=x.last;x.hist.unshift({when:stamp(),by:me,what:'Deactivated'+(D.to&&moved.length?'. Open '+moved.join(', ')+' transferred to '+D.to:'')});});
          if(D.to)L.forEach(x=>{if(names.includes(x.manager)&&!names.includes(x.name))x.manager=D.to;if(names.includes(x.delegate))x.delegate='';});
          if(this.put(L,(sel.length===1?sel[0].name+' deactivated':sel.length+' users deactivated')+(D.to?'. Work moved to '+D.to+'.':'.'))){this.setState({dm:null,chk:{}});if(s.view==='edit'&&s.idx>=0)this.setState({draft:clone(ext(L[s.idx]))});}}};}
    return r;}

  render(){const v=this.renderVals();
    return (<div className={S.root} style={{padding:v.rootPad}}>
{v.isList ? (<section className={S.card}>
<div className={S.toolbar}>
<div className={S.searchWrap}><span className={S.ic} style={{fontSize:18}}>search</span><input className={S.search} value={v.q} onChange={v.onQ} placeholder="Name, ID, email or mobile" aria-label="Search users" /></div>
{v.filters.map((f,i)=>(<select key={i} className={S.filter} value={f.value} onChange={f.onChange} aria-label={f.aria} style={{borderColor:f.bd,background:f.bg,color:f.fg}}>{f.opts.map(o=>(<option key={o} value={o}>{o}</option>))}</select>))}
<span className={S.grow}></span>
<span className={S.seat} style={{color:v.seatFg}}><span className={S.ic} style={{fontSize:16}}>badge</span>{v.seatTxt}</span>
<button className={S.btnOutline} onClick={v.exportU}><span className={S.ic} style={{fontSize:18}}>download</span>Export</button>
<button className={S.btnPrimary} onClick={v.newUser}><span className={S.ic} style={{fontSize:18}}>person_add</span>New user</button>
</div>
{v.anyChk ? (<div className={S.bulk}>
<span className={S.bulkTxt}>{v.chkTxt}</span>
<select className={S.bulkSel} value="" onChange={v.bulkRole} aria-label="Change role">{v.bulkRoleOpts.map(o=>(<option key={o.v} value={o.v}>{o.l}</option>))}</select>
<select className={S.bulkSel} value="" onChange={v.bulkBr} aria-label="Move to branch">{v.bulkBrOpts.map(o=>(<option key={o.v} value={o.v}>{o.l}</option>))}</select>
<button className={S.bulkOff} onClick={v.bulkOff}>Deactivate</button>
<button className={S.link} onClick={v.clearChk}>Clear selection</button>
</div>) : null}
<div className={S.scroll}><table className={S.table}>
<thead><tr><th className={S.thChk}><button className={S.chk} onClick={v.chkAll} aria-label="Select all" style={{color:v.allFg}}><span className={S.ic} style={{fontSize:20}}>{v.allIcon}</span></button></th>{v.heads.map(h=>(<th key={h} className={S.th}>{h}</th>))}</tr></thead>
<tbody>{v.rows.map(u=>(<tr key={u.email} className={S.tr} onClick={u.open} style={{opacity:u.op,background:u.rowBg}}>
<td className={S.tdChk}><button className={S.chk} onClick={u.onChk} aria-label={'Select '+u.name} style={{color:u.chkFg}}><span className={S.ic} style={{fontSize:20}}>{u.chkIcon}</span></button></td>
<td className={S.td}><div className={S.userCell}><span className={S.av} style={{background:u.avBg,color:u.avFg}}>{u.ini}</span><div className={S.stack}><span className={S.strongNw}>{u.name}</span><span className={S.mutedNw}>{u.email}</span></div></div></td>
<td className={S.tdMono}>{u.emp}</td>
<td className={S.tdNw}><div className={S.stack}><span className={S.bold}>{u.desig}</span><span className={S.muted}>{u.dept}</span></div></td>
<td className={S.tdNw}><span className={S.rolePill}>{u.role}</span></td>
<td className={S.tdNw}><div className={S.stack}><span className={S.bold}>{u.branch}</span><span className={S.muted}>{u.territory}</span></div></td>
<td className={S.tdNw}>{u.manager}</td>
<td className={S.td}><span className={S.pill} style={{background:u.stBg,color:u.stFg}}>{u.status}</span></td>
<td className={S.tdSmall}>{u.last}</td>
</tr>))}</tbody>
</table></div>
{v.isEmpty ? (<div className={S.empty}>No users match these filters.</div>) : null}
<div className={S.foot}><span>{v.countTxt}</span><span>Click a user to open their record.</span></div>
</section>) : null}

{v.isEdit ? (<div className={S.col}>
<div className={S.backRow}><button className={S.back} onClick={v.back}><span className={S.ic} style={{fontSize:18}}>arrow_back</span>All users</button><span className={S.pos}>{v.posTxt}</span></div>
<section className={S.header}>
<span className={S.avLg} style={{background:v.hd.avBg,color:v.hd.avFg}}>{v.hd.ini}</span>
<div className={S.hdText}><div className={S.hdTitleRow}><span className={S.hdName}>{v.hd.name}</span>{v.hd.hasStatus ? (<span className={S.pill} style={{background:v.hd.stBg,color:v.hd.stFg}}>{v.hd.status}</span>) : null}</div><span className={S.hdSub}>{v.hd.sub}</span></div>
<div className={S.hdActions}>
{v.hasStAct ? (<button className={S.btnOutline} onClick={v.stAct.onClick} style={{borderColor:v.stAct.bd,color:v.stAct.fg}}><span className={S.ic} style={{fontSize:18}}>{v.stAct.icon}</span>{v.stAct.label}</button>) : null}
{v.canDiscard ? (<button className={S.link} onClick={v.discard}>Discard</button>) : null}
<button className={S.btnSave} onClick={v.save} style={{background:v.saveBg}}>{v.saveLbl}</button>
</div>
</section>
<div className={S.tabs}>{v.tabs.map(t=>(<button key={t.label} className={S.tab} onClick={t.onClick} style={{color:t.fg,fontWeight:t.w,boxShadow:t.sh}}><span className={S.ic} style={{fontSize:18}}>{t.icon}</span>{t.label}{t.err ? (<span className={S.errDot}></span>) : null}</button>))}</div>

{v.isForm ? v.groups.map(g=>(<section key={g.title} className={S.formCard}>
<div className={S.stack2}><span className={S.cardTitle}>{g.title}</span><span className={S.cardSub}>{g.sub}</span></div>
<div className={S.grid}>{g.fields.map(f=>(<div key={f.label} className={S.field} style={{gridColumn:f.span}}>
{f.isSw ? (<div className={S.swRow}><div className={S.swText}><span className={S.swLabel}>{f.label}</span><span className={S.muted2}>{f.sub}</span></div><button className={S.sw} onClick={f.toggle} aria-label={f.label} style={{background:f.swBg,justifyContent:f.swJ}}><span className={S.knob}></span></button></div>) : null}
{f.isLabeled ? (<span className={S.label}>{f.label}{f.req ? (<span className={S.req}> *</span>) : null}</span>) : null}
{f.isText ? (<div className={S.inputWrap}>{f.hasPrefix ? (<span className={S.prefix}>{f.prefix}</span>) : null}<input className={S.input} type={f.type} value={f.value} onChange={f.onChange} aria-label={f.label} style={{borderColor:f.border,paddingLeft:f.padL,fontFamily:f.font}} /></div>) : null}
{f.isSel ? (<select className={S.select} value={f.value} onChange={f.onChange} aria-label={f.label} style={{borderColor:f.border}}>{f.opts.map(o=>(<option key={o.v} value={o.v}>{o.l}</option>))}</select>) : null}
{f.isChips ? (<div className={S.chips}>{f.chips.map(c=>(<button key={c.label} className={S.chip} onClick={c.onClick} style={{borderColor:c.bd,background:c.bg,color:c.fg}}><span className={S.ic} style={{fontSize:16}}>{c.icon}</span>{c.label}</button>))}</div>) : null}
{f.hasHint ? (<span className={S.hint}>{f.hint}</span>) : null}
{f.hasErr ? (<span className={S.err}>{f.err}</span>) : null}
</div>))}</div>
</section>)) : null}

{v.isAccess ? (<section className={S.card}>
<div className={S.effHead}><div className={S.stack2}><span className={S.cardTitle}>Effective access</span><span className={S.cardSub}>{v.effSub}</span></div><span className={S.scope}><span className={S.ic} style={{fontSize:16}}>visibility</span>{v.effScope}</span></div>
<div className={S.scroll}><table className={S.effTable}>
<thead><tr><th className={S.effTh}>Module</th>{v.acts.map(a=>(<th key={a} className={S.effThC}>{a}</th>))}</tr></thead>
<tbody>{v.effRows.map(m=>(<tr key={m.label}><td className={S.effTd}>{m.label}</td>{m.cells.map((c,i)=>(<td key={i} className={S.effTdC} style={{color:c.fg}}><span className={S.ic} style={{fontSize:18}}>{c.icon}</span></td>))}</tr>))}</tbody>
</table></div>
<div className={S.note}>Permissions come from the role. Change them in Roles &amp; permissions.</div>
</section>) : null}

{v.isDevices ? (<div className={S.devGrid} style={{gridTemplateColumns:v.devCols}}>
<section className={S.card}>
<div className={S.devHead}><div className={S.stack2}><span className={S.cardTitle}>Signed-in devices</span><span className={S.cardSub}>{v.devSub}</span></div><button className={S.btnDanger} onClick={v.signOutAll}>Sign out everywhere</button></div>
{v.devices.map(d=>(<div key={d.id} className={S.devRow}><span className={S.devIc}><span className={S.ic} style={{fontSize:20}}>{d.icon}</span></span><div className={S.swText}><span className={S.swLabel}>{d.dev}</span><span className={S.muted2}>{d.where} · <span className={S.mono}>{d.ip}</span> · {d.last}</span></div><button className={S.btnSmDanger} onClick={d.signOut}>Sign out</button></div>))}
{v.noDevices ? (<div className={S.noDev}>Not signed in on any device.</div>) : null}
</section>
<section className={S.card}>
<div className={S.credTitle}>Credentials</div>
{v.creds.map(c=>(<div key={c.l} className={S.credRow}><span className={S.credL}>{c.l}</span><span className={S.credV}>{c.v}</span></div>))}
<div className={S.credActs}><button className={S.btnSm} onClick={v.resetPw}>Send password reset</button><button className={S.btnSm} onClick={v.resetMfa}>Reset two-step</button></div>
</section>
</div>) : null}

{v.isHist ? (<section className={S.card}>
<div className={S.histHead}><span className={S.cardTitle}>Change history</span><span className={S.cardSub}>Changes to this user record, newest first.</span></div>
{v.hist.map((h,i)=>(<div key={i} className={S.histRow}><span className={S.histWhen}>{h.when}</span><div className={S.stack}><span className={S.histWhat}>{h.what}</span><span className={S.muted}>by {h.by}</span></div></div>))}
</section>) : null}
</div>) : null}

{v.hasDm ? (<div className={S.overlay}><div className={S.dialog} role="dialog" aria-label={v.dm.title}>
<div className={S.dmHead}><span className={S.dmTitle}>{v.dm.title}</span><span className={S.dmSub}>They are signed out on all devices and can't sign in. The licence is freed. History and audit entries are kept.</span></div>
<div className={S.dmSec}>Transfer their work</div>
{v.dm.rows.map(x=>(<button key={x.label} className={S.dmRow} onClick={x.toggle}><span className={S.ic} style={{fontSize:20,color:x.fg}}>{x.icon}</span><span className={S.dmRowL}>{x.label}</span><span className={S.dmRowN}>{x.n}</span></button>))}
<label className={S.dmTo}>Transfer to<select className={S.select} value={v.dm.to} onChange={v.dm.onTo} style={{borderColor:v.dm.bd}}>{v.dm.toOpts.map(o=>(<option key={o.v} value={o.v}>{o.l}</option>))}</select></label>
{v.dm.hasRep ? (<span className={S.dmRep}>{v.dm.repTxt}</span>) : null}
{v.dm.hasErr ? (<span className={S.dmErr}>{v.dm.err}</span>) : null}
<div className={S.dmActs}><button className={S.link} onClick={v.dm.cancel}>Cancel</button><button className={S.btnRed} onClick={v.dm.confirm}>{v.dm.btn}</button></div>
</div></div>) : null}
{v.hasToast ? (<div className={S.toast}>{v.toastTxt}</div>) : null}
</div>);}
}

export default UserMaster;