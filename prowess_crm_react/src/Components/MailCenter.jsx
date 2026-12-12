import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/MailCenter.module.css';



const MKEY='prowess.crm.mail.v1';
const AV=[['#DCE6FB','#11379E'],['#E5F4EC','#127A4D'],['#FFF4E0','#7A4A00'],['#F3EEFB','#5B3FC4'],['#FDECEA','#8F2219'],['#E3F2F5','#0E5E6F']];
const hav=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return AV[h%AV.length];};
const ini=n=>String(n||'?').split(/[\s.@]+/).filter(Boolean).slice(0,2).map(x=>x[0].toUpperCase()).join('');
const p2=n=>String(n).padStart(2,'0');
const D0=new Date();D0.setHours(0,0,0,0);
const at=(dd,h,m)=>{const d=new Date(D0.getTime()+dd*864e5);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+'T'+p2(h)+':'+p2(m);};
const nowISO=()=>{const d=new Date();return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())+'T'+p2(d.getHours())+':'+p2(d.getMinutes());};
const dd=iso=>Math.round((new Date(iso.slice(0,10)+'T00:00:00')-D0)/864e5);
const fmtT=iso=>{const k=dd(iso);if(k===0)return iso.slice(11,16);if(k===-1)return 'Yesterday';if(k===1)return 'Tomorrow '+iso.slice(11,16);return new Date(iso.slice(0,10)+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'});};
const fmtFull=iso=>new Date(iso.slice(0,10)+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+', '+iso.slice(11,16);
const FILE={pdf:['#FDECEA','#C2362B'],xlsx:['#E5F4EC','#127A4D'],dwg:['#EEF3FD','#11379E'],jpg:['#FFF4E0','#7A4A00'],zip:['#F0F3F8','#2E3A55']};
const SAMPLE_LEADS=[{id:'LD-1042',company:'Bharat Forge Components',contact:'Sameer Kulkarni',email:'sameer.k@bharatforgecomp.in',status:'Qualified',owner:'Arjun Mehta',value:4500000},{id:'LD-1038',company:'Deccan Packaging Pvt. Ltd.',contact:'Anita Joshi',email:'anita.joshi@deccanpack.in',status:'Contacted',owner:'Arjun Mehta',value:1800000},{id:'LD-1031',company:'Shree Cement Works',contact:'Mahesh Agarwal',email:'mahesh.a@shreecw.in',status:'Qualified',owner:'Neha Kulkarni',value:6200000},{id:'LD-1027',company:'Konkan Infra Projects',contact:'Rohit Sawant',email:'rohit.sawant@konkaninfra.com',status:'Qualified',owner:'Arjun Mehta',value:12500000},{id:'LD-1020',company:'Vardhman Auto Parts',contact:'Kiran Shah',email:'kiran.shah@vardhmanauto.in',status:'Contacted',owner:'Arjun Mehta',value:2200000},{id:'LD-1015',company:'Nashik Agro Foods',contact:'Pooja Deshmukh',email:'pooja.d@nashikagro.in',status:'New',owner:'Rohit Deshpande',value:900000}];
const SAMPLE_CUST=[{code:'CU-0112',name:'Tata Autocomp Systems',contact:'Vivek Iyer',email:'vivek.iyer@tacsl.in',city:'Pune'}];
const TPL=[['','Template'],['quote','Quotation follow-up'],['visit','Thank you for the visit'],['tender','Tender clarification'],['revised','Revised quotation']];
const TPLB={quote:['Quotation {{quote.no}} – follow-up','Dear {{contact.first_name}},\n\nI hope you had a chance to review our quotation {{quote.no}} for {{company.name}}. I would be glad to walk your team through the technical comparison or arrange a reference visit.\n\nCould we schedule a 20-minute call this week?'],
 visit:['Thank you for your time today','Dear {{contact.first_name}},\n\nThank you for meeting us at {{company.name}} today. As discussed, we will share the layout drawing and budgetary offer by Friday.\n\nPlease let me know if anyone else from your team should be copied.'],
 tender:['Clarification – {{tender.no}}','Dear Sir/Madam,\n\nWith reference to {{tender.no}}, we request clarification on the following points before the bid due date:\n\n1. \n2. \n\nKindly confirm at the earliest.'],
 revised:['Revised quotation {{quote.no}}','Dear {{contact.first_name}},\n\nFurther to our discussion, please find the revised quotation attached with a 12% discount on the supply portion, valid for 15 days.']};
const MERGE=['{{contact.first_name}}','{{company.name}}','{{lead.id}}','{{quote.no}}'];
const EMP0=[['AM','Arjun Mehta','West','Pune HQ'],['NK','Neha Kulkarni','West','Pune HQ'],['RD','Rohit Deshpande','West','Mumbai'],['SS','Sana Shaikh','West','Ahmedabad'],['KI','Karthik Iyer','South','Bengaluru'],['DN','Divya Nair','South','Bengaluru'],['AV','Aman Verma','North','Gurugram'],['SG','Sourav Ghosh','East','Kolkata']].map(([k,name,team,branch])=>({k,name,team,branch}));
const DOCS=[['Company_profile_2026.pdf','2.8 MB'],['Brochure_Conveyor_systems.pdf','4.1 MB'],['Case_study_Packaging_plant.pdf','1.6 MB'],['Standard_terms_and_conditions.pdf','310 KB'],['GA_drawing_line3.dwg','5.2 MB']];
const DUR={visit:90,meeting:60,fu:30,reminder:0};
const tmin=t=>{const [h,m]=String(t||'0:0').split(':').map(Number);return h*60+(m||0);};
const mtime=m=>p2(Math.floor(m/60))+':'+p2(m%60);
const isoAdd=(iso,n)=>{const d=new Date(iso+'T00:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const dayLbl=iso=>new Date(iso+'T00:00:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});
const fsz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
const SLOTS=[];for(let m=540;m<1080;m+=30)SLOTS.push(m);
const SMART=[[/quot|price|revis|offer/i,['We will share the revised offer by tomorrow.','The gearbox is Bonfiglioli. Datasheet attached.','Can we discuss this on a call today?']],[/visit|confirm|meeting/i,['Confirmed. See you on Thursday at 11 AM.','We will bring the layout and our automation lead.','Could we move this to 3 PM instead?']],[/\bPO\b|purchase order/i,['Thank you for the PO. The proforma invoice follows today.','Acknowledged. We will share the delivery schedule shortly.']],[/tender|NIT|BOQ/i,['Noted the extension. We will submit the EMD by Monday.','Thank you for the revised BOQ.']],[/enquiry|buy lead|requirement/i,['Thank you for your enquiry. Our team will call you today.','Could you share your expected timeline and budget?']],[/trip|urgent|breakdown/i,['An engineer will reach your plant today by 2 PM.','Please share the MCC-2 panel load readings.']]];
const sampleEv=()=>{const ev=[];const P={AM:[[0,'10:00','Call · Deccan Packaging','fu'],[0,'14:30','Visit · Bharat Forge','visit'],[1,'11:00','Review with Priya','meeting'],[2,'09:30','Visit · Shree Cement','visit']],NK:[[0,'11:00','Demo · Nashik Agro','meeting'],[0,'15:00','Call · Konkan Infra','fu'],[1,'10:00','Visit · Chakan plant','visit']],RD:[[0,'09:30','Call · Vardhman Auto','fu'],[0,'12:00','Visit · Navi Mumbai','visit'],[1,'16:00','Proposal review','meeting']],SS:[[0,'13:00','Visit · Vadodara','visit'],[1,'10:30','Call · Surat','fu']],KI:[[0,'10:30','Visit · Hosur','visit'],[1,'15:00','Demo · Bengaluru','meeting']]};
  Object.keys(P).forEach(k=>P[k].forEach(([d,t,title,kind])=>ev.push({date:at(d,0,0).slice(0,10),time:t,title,owner:k,kind})));return ev;};

class MailCenter extends React.Component {
  state=(()=>{let sv=null;try{sv=JSON.parse(localStorage.getItem(MKEY+(this.props.embedded?'.app':''))||'null');}catch(e){}
    return{threads:sv&&sv.v===2&&sv.threads?sv.threads:this.seed(),box:'me',folder:'inbox',open:{me:true,sales:true,support:false},chip:'all',q:'',selId:null,checked:{},cp:null,link:null,linkQ:'',toast:'',undoId:null,vw:window.innerWidth,openMsgs:{},lastSync:nowISO(),
      localEv:(sv&&sv.localEv)||[],sched:null,people:null,attMenu:false,calEmp:null,calDay:at(0,0,0).slice(0,10),ctxDrawer:false,listPin:false,listHover:false,railPin:false,railHover:false};})();
  bodyRef=React.createRef();fileRef=React.createRef();gridRef=React.createRef();
  fit(){if(this.props.fill)return;const el=this.gridRef.current;if(!el)return;const top=el.getBoundingClientRect().top;const h=Math.max(320,Math.floor(window.innerHeight-top-(this.props.embedded?10:16)));if(h!==this.state.fitH)this.setState({fitH:h});}
  componentDidMount(){setTimeout(()=>this.fit(),50);const sa=this.props.startAction;if(sa)setTimeout(()=>{if(sa==='sched')this.openSched({link:null,ext:[]});else if(sa==='people')this.setState({people:{tab:'recent',q:'',sel:null}});else if(sa==='compose')this.compose('new',null);},80);this._rs=()=>{this.setState({vw:window.innerWidth});this.fit();};window.addEventListener('resize',this._rs);this._tick=setInterval(()=>this.flush(),2000);}
  componentWillUnmount(){window.removeEventListener('resize',this._rs);clearInterval(this._tick);clearTimeout(this._tt);}
  componentDidUpdate(){if(!this._ft){this._ft=requestAnimationFrame(()=>{this._ft=null;this.fit();});}try{localStorage.setItem(MKEY+(this.props.embedded?'.app':''),JSON.stringify({v:2,threads:this.state.threads,localEv:this.state.localEv}));}catch(e){}}
  me(){return this.props.me||{name:'Arjun Mehta',email:'arjun.mehta@sahyadri-ind.in',designation:'Senior Sales Executive'};}
  leads(){return (this.props.leads&&this.props.leads.length?this.props.leads:SAMPLE_LEADS);}
  custs(){return (this.props.customers&&this.props.customers.length?this.props.customers:SAMPLE_CUST);}
  seed(){const L=this.leads(),C=this.custs(),me=this.me();const l=i=>L[i%L.length];const c0=C[0];const ME={n:me.name,e:me.email};
    const P=x=>({n:x.contact,e:x.email||(x.contact||'contact').toLowerCase().replace(/[^a-z]+/g,'.')+'@'+x.company.toLowerCase().replace(/[^a-z]/g,'').slice(0,14)+'.in'});
    const lk=x=>({k:'L',id:x.id,label:x.company});let n=0;const T=(o)=>({id:'m'+(++n),box:'me',folder:'inbox',unread:false,star:false,link:null,assignee:'',msgs:[],...o});
    const a=l(0),b=l(1),c=l(2),d=l(3),e=l(4),f=l(5);const S=x=>x.contact.split(' ')[0];
    return[
     T({unread:true,link:lk(a),subject:'Re: Quotation SIS/Q/2611 – conveyor line',msgs:[{f:ME,to:[P(a)],at:at(-3,17,20),body:'Dear '+S(a)+',\n\nPlease find attached our quotation SIS/Q/2611 for the 42 m belt conveyor line with control panel, including installation and commissioning.\n\nDelivery: 10–12 weeks from PO.\n\nRegards,\n'+me.name,atts:[['SIS-Q-2611.pdf','1.2 MB']],track:'Opened 4 times · last yesterday 18:05'},{f:P(a),to:[ME],cc:[{n:'Purchase Desk',e:'purchase@'+P(a).e.split('@')[1]}],at:at(0,9,48),body:'Dear '+me.name.split(' ')[0]+',\n\nThank you for the quotation. Our technical team has compared it with two other offers (sheet attached). Your price is about 8% higher than L1.\n\nCan you revise the offer and confirm whether the gearbox is Bonfiglioli or equivalent? We plan to close this by the 20th.\n\nRegards,\n'+a.contact,atts:[['Tech_comparison.xlsx','86 KB']]}]}),
     T({unread:true,box:'sales',link:null,subject:'Enquiry: cold storage 500 MT at Hosur',msgs:[{f:{n:'Rakesh Pillai',e:'rakesh.pillai@kaveriagro.in'},to:[{n:'Sales',e:'sales@sahyadri-ind.in'}],at:at(0,8,15),body:'Hello,\n\nWe are setting up a 500 MT multi-commodity cold storage at Hosur for fruits and vegetables. Please share a budgetary offer for racking, material handling and the control system.\n\nSite drawings attached. We would like a site visit next week.\n\nRakesh Pillai\nProjects Manager, Kaveri Agro Fresh Pvt. Ltd.\n+91 98450 66120',atts:[['Hosur_site_layout.dwg','3.4 MB']]}]}),
     T({unread:true,link:lk(b),subject:'Site visit confirmation – Thursday 11 AM',msgs:[{f:P(b),to:[ME],at:at(0,7,52),body:'Hi '+me.name.split(' ')[0]+',\n\nConfirming the plant visit on Thursday at 11 AM. Please bring the layout for the packaging line and someone from your automation team.\n\nGate pass will be at the main security. Parking is available near Gate 2.\n\nThanks,\n'+b.contact}]}),
     T({unread:true,box:'sales',subject:'Buy lead: Robotic welding cell, Ludhiana',msgs:[{f:{n:'IndiaMART Buy Leads',e:'buyleads@indiamart.com'},to:[{n:'Sales',e:'sales@sahyadri-ind.in'}],at:at(-1,19,4),body:'New buy requirement matching your catalogue\n\nProduct: Robotic MIG welding cell\nQuantity: 2 units\nBuyer: Gurpreet Singh, Singh Tractor Components, Ludhiana\nUsage: Tractor chassis parts\nContact: gurpreet@singhtractor.in\n\nRespond within 24 hours for better conversion.'}]}),
     T({link:lk(c),subject:'PO released – PO/4471/26',msgs:[{f:P(c),to:[ME],cc:[{n:'Accounts',e:'accounts@'+P(c).e.split('@')[1]}],at:at(-1,16,30),body:'Dear '+me.name.split(' ')[0]+',\n\nPlease find attached our purchase order PO/4471/26 against your offer. Advance of 30% will be released on receipt of your proforma invoice.\n\nKindly acknowledge.\n\nRegards,\n'+c.contact,atts:[['PO-4471-26.pdf','420 KB']]}]}),
     T({box:'support',unread:true,link:{k:'C',id:c0.code,label:c0.name},assignee:'Service team · Pune',subject:'Panel tripping after retrofit – urgent',msgs:[{f:{n:c0.contact||'Plant Maintenance',e:c0.email||'maintenance@customer.in'},to:[{n:'Support',e:'support@sahyadri-ind.in'}],at:at(0,6,40),body:'Team,\n\nSince the retrofit last week, the main control panel on Line 3 trips every 2–3 hours (overload on MCC-2). Production is affected.\n\nPlease send an engineer today. Photos attached.\n\nShift Incharge',atts:[['MCC2_trip_1.jpg','2.1 MB'],['MCC2_trip_2.jpg','1.9 MB']]}]}),
     T({link:lk(d),subject:'Tender clarification – NIT 23/2026',msgs:[{f:P(d),to:[ME],cc:[{n:'PMC – Tata Consulting Engineers',e:'pmc.nit23@tce.co.in'}],at:at(-2,12,10),body:'Dear Bidder,\n\nWith reference to your pre-bid queries, the bid due date is extended to the 18th. Revised BOQ is attached. Please note EMD of ₹4.5 lakh is mandatory.\n\n'+d.contact,atts:[['NIT23_Revised_BOQ.pdf','780 KB']]}]}),
     T({link:lk(e),subject:'Automatic reply: Follow-up on proposal',msgs:[{f:P(e),to:[ME],at:at(-1,10,2),body:'I am out of office until Monday with limited access to email. For urgent matters please contact purchase@'+P(e).e.split('@')[1]+'.'}]}),
     T({folder:'sent',link:lk(f),subject:'Budgetary offer – material handling',msgs:[{f:ME,to:[P(f)],at:at(-1,15,12),body:'Dear '+S(f)+',\n\nAs promised, attached is the budgetary offer for the material handling system. Final pricing depends on the layout freeze.\n\nRegards,\n'+me.name,atts:[['Budgetary_offer_MH.pdf','640 KB']],track:'Opened 2 times · clicked brochure link'}]}),
     T({folder:'sent',link:lk(e),subject:'Follow-up on proposal',msgs:[{f:ME,to:[P(e)],at:at(-1,9,58),body:'Dear '+S(e)+',\n\nFollowing up on our proposal sent last week. Happy to answer any questions.\n\nRegards,\n'+me.name,track:'Not opened yet'}]}),
     T({folder:'outbox',out:{st:'scheduled',at:at(1,9,30)},link:lk(d),subject:'Pre-bid queries – NIT 23/2026',msgs:[{f:ME,to:[P(d)],at:at(1,9,30),body:'Dear Sir,\n\nPlease find our pre-bid queries attached for NIT 23/2026.\n\nRegards,\n'+me.name,atts:[['Prebid_queries.pdf','210 KB']]}]}),
     T({folder:'outbox',out:{st:'approval',by:'Priya Raghavan'},link:lk(a),subject:'Revised quotation SIS/Q/2611-R1',msgs:[{f:ME,to:[P(a)],at:at(0,10,5),body:'Dear '+S(a)+',\n\nPlease find the revised quotation with a 12% discount on the supply portion, valid for 15 days.\n\nRegards,\n'+me.name,atts:[['SIS-Q-2611-R1.pdf','1.2 MB']]}]}),
     T({folder:'outbox',out:{st:'failed',err:'Rejected by recipient server: attachment over 25 MB. Share it as a link instead.'},link:lk(b),subject:'Brochure and case studies',msgs:[{f:ME,to:[P(b)],at:at(0,8,40),body:'Dear '+S(b)+',\n\nAs requested, attached are our brochure and three case studies from packaging plants.\n\nRegards,\n'+me.name,atts:[['Case_studies.zip','31.6 MB']]}]}),
     T({folder:'drafts',link:lk(c),subject:'Proforma invoice – PO/4471/26',msgs:[{f:ME,to:[P(c)],at:at(-1,17,2),body:'Dear '+S(c)+',\n\nThank you for the purchase order. Please find attached our proforma invoice for the 30% advance.'}]})];}
  say(m,undoId){clearTimeout(this._tt);this.setState({toast:m,undoId:undoId||null});this._tt=setTimeout(()=>this.setState({toast:'',undoId:null}),undoId?8000:3200);}
  upd(id,fn){this.setState(s=>({threads:s.threads.map(t=>t.id===id?fn({...t}):t)}));}
  flush(){const now=Date.now();const due=this.state.threads.filter(t=>t.folder==='outbox'&&t.out&&t.out.st==='sending'&&t.out.due<=now);if(!due.length)return;
    this.setState(s=>({threads:s.threads.map(t=>due.find(x=>x.id===t.id)?{...t,folder:'sent',out:null,msgs:t.msgs.map((m,i)=>i===t.msgs.length-1?{...m,at:nowISO(),track:m.trackOn===false?'Delivered · tracking off':'Delivered · not opened yet'}:m)}:t)}));}
  inFolder(t,box,folder){if(t.box!==box)return false;if(folder==='unlinked')return t.folder==='inbox'&&!t.link;if(folder==='assigned')return t.folder==='inbox'&&!!t.assignee;return t.folder===folder;}
  open(id){this.setState(s=>({selId:id,openMsgs:{},threads:s.threads.map(t=>t.id===id?{...t,unread:false}:t)}));}
  findRec(email){const dom=(email||'').split('@')[1];if(!dom)return null;const L=this.leads().find(x=>(x.email||'').split('@')[1]===dom);if(L)return{k:'L',id:L.id,label:L.company};const C=this.custs().find(x=>(x.email||'').split('@')[1]===dom);return C?{k:'C',id:C.code,label:C.name}:null;}
  contacts(){const a=[];this.leads().forEach(l=>{if(l.email)a.push({n:l.contact,e:l.email,co:l.company,id:l.id,k:'L'});});this.custs().forEach(c=>{if(c.email)a.push({n:c.contact||c.name,e:c.email,co:c.name,id:c.code,k:'C'});});return a;}
  compose(mode,t,o){const me=this.me();const last=t?t.msgs[t.msgs.length-1]:null;const ext=t?t.msgs.map(m=>m.f).find(f=>f.e!==me.email):null;
    let to=[],cc=[],subject='',body='',atts=[],link=t?t.link:null;
    let quote='';const inline=!!t&&['reply','all','fwd'].includes(mode)&&!this._popout;this._popout=false;
    const greet=()=>{const n=(ext&&ext.n||'').split(' ')[0];return n&&!/^(sales|support|purchase|indiamart)/i.test(n)?'Dear '+n+',\n\n':'Dear Sir/Madam,\n\n';};
    if(mode==='reply'||mode==='all'){to=ext?[ext]:(last?last.to:[]);subject=/^re:/i.test(t.subject)?t.subject:'Re: '+t.subject;if(mode==='all'){const seen=new Set([me.email].concat(to.map(x=>x.e)));t.msgs.forEach(m=>[m.f].concat(m.to||[],m.cc||[]).forEach(x=>{if(!seen.has(x.e)&&!/^(sales|support)@/.test(x.e)){seen.add(x.e);cc.push(x);}}));}body=greet();quote='On '+fmtFull(last.at)+', '+last.f.n+' <'+last.f.e+'> wrote:\n> '+last.body.split('\n').join('\n> ');}
    else if(mode==='fwd'){subject='Fwd: '+t.subject;quote='---------- Forwarded message ----------\nFrom: '+last.f.n+' <'+last.f.e+'>\nDate: '+fmtFull(last.at)+'\nSubject: '+t.subject+'\n\n'+last.body;atts=(last.atts||[]).slice();}
    else if(mode==='edit'){to=last.to;cc=last.cc||[];subject=t.subject;body=last.body;atts=(last.atts||[]).slice();}
    const from=t&&t.box!=='me'&&mode!=='edit'?t.box:'me';
    this.setState({attMenu:false,cp:{mode,tid:t?t.id:null,inline,from,to,cc,bcc:[],showCc:cc.length>0,q:{to:'',cc:'',bcc:''},subject,body,quote,showQuote:false,atts,link,tpl:'',track:true,sched:false,at:at(1,9,30),sig:true,fu:!!link&&mode!=='fwd',fuDays:3,...(o||{})}});
    setTimeout(()=>{const el=this.bodyRef.current;if(el){el.focus();const p=(o&&o.body||body).length;try{el.setSelectionRange(p,p);}catch(x){}}},60);}
  switchMode(mode){const s=this.state,c=s.cp,t=s.threads.find(x=>x.id===c.tid);if(!t)return;const keep=c.body;this.compose(mode,t);this.setState(st=>({cp:{...st.cp,body:mode==='fwd'||c.mode==='fwd'?st.cp.body:keep,atts:mode==='fwd'?st.cp.atts:c.atts.filter(a=>!(t.msgs[t.msgs.length-1].atts||[]).some(b=>b[0]===a[0]))}}));}
  insertAt(txt){const c=this.state.cp;if(!c)return;const el=this.bodyRef.current;const a=el?el.selectionStart:c.body.length,b=el?el.selectionEnd:c.body.length;const nb=c.body.slice(0,a)+txt+c.body.slice(b);this.setCp({body:nb});setTimeout(()=>{if(el){el.focus();try{el.setSelectionRange(a+txt.length,a+txt.length);}catch(x){}}},30);}
  addFiles(e){const fs=Array.from(e.target.files||[]);if(!fs.length)return;this.setState(s=>({attMenu:false,cp:s.cp?{...s.cp,atts:s.cp.atts.concat(fs.map(f=>[f.name,fsz(f.size)]))}:s.cp}));e.target.value='';}
  emps(){const E=(this.props.employees&&this.props.employees.length?this.props.employees:EMP0).slice();const mk=this.meKey();if(!E.find(x=>x.k===mk))E.unshift({k:mk,name:this.me().name,team:'',branch:''});return E;}
  meKey(){return this.props.meKey||'AM';}
  empMail(k){const e=this.emps().find(x=>x.k===k);return e?(k===this.meKey()?this.me().email:e.name.toLowerCase().split(' ').join('.')+'@sahyadri-ind.in'):'';}
  events(){return (this.props.events||sampleEv()).concat(this.state.localEv||[]);}
  busy(k,date){return this.events().filter(e=>e.owner===k&&e.date===date&&e.time).map(e=>{const s0=tmin(e.time);return{s:s0,e:s0+(e.dur||DUR[e.kind]||30),title:e.title,kind:e.kind};});}
  freeSlots(keys,date,dur){const now=new Date();const nm=date===at(0,0,0).slice(0,10)?now.getHours()*60+now.getMinutes():0;const B=keys.map(k=>this.busy(k,date));return SLOTS.filter(m=>m>=nm&&m+dur<=1080&&B.every(b=>b.every(x=>m+dur<=x.s||m>=x.e)));}
  openSched(o){const s=this.state,me=this.meKey();const th=s.threads.find(t=>t.id===s.selId);const ext=o&&o.ext?o.ext:th?th.msgs.map(m=>m.f).concat(...th.msgs.map(m=>m.to||[])).filter((x,i,a)=>!/@sahyadri-ind\.in$/.test(x.e)&&a.findIndex(y=>y.e===x.e)===i).slice(0,3):[];
    const rel=o&&o.link!==undefined?o.link:th?th.link:null;let att=[me];if(rel&&rel.k==='L'){const L=this.leads().find(x=>x.id===rel.id);const ok=L&&this.emps().find(e=>e.name===L.owner);if(ok&&ok.k!==me)att.push(ok.k);}
    let date=o&&o.date||at(1,0,0).slice(0,10);if(new Date(date+'T00:00:00').getDay()===0)date=isoAdd(date,1);
    this.setState({sched:{title:o&&o.title||(th?'Meeting: '+th.subject.replace(/^(re|fwd):\s*/i,''):'Meeting'),date,dur:o&&o.dur||30,mode:'Online · Microsoft Teams',att,ext,time:o&&o.time||'',rel,addQ:''},people:null});}
  bookMeeting(){const s=this.state,sc=s.sched,me=this.me();if(!sc.time){this.say('Pick a time slot first.');return;}if(!sc.title.trim()){this.say('Add a meeting title.');return;}
    const end=mtime(tmin(sc.time)+sc.dur);const names=sc.att.map(k=>(this.emps().find(e=>e.k===k)||{}).name).concat(sc.ext.map(x=>x.n));
    let crm=false;if(sc.rel&&this.props.addFu){const rel=(sc.rel.k==='L'?'L:':'C:')+sc.rel.id;crm=this.props.addFu(rel,{date:sc.date,time:sc.time,type:'Meeting',purpose:sc.title.trim(),remarks:sc.mode+' · '+names.join(', ')});}
    const loc=sc.att.filter(k=>!(crm&&k===this.meKey())).map(k=>({date:sc.date,time:sc.time,title:sc.title.trim(),owner:k,kind:'meeting',dur:sc.dur,local:true}));
    const inv=sc.ext.length?[{id:'m'+Date.now().toString(36),box:'me',folder:'outbox',out:{st:'sending',due:Date.now()+6000},unread:false,link:sc.rel,assignee:'',subject:'Invitation: '+sc.title.trim()+' · '+dayLbl(sc.date)+' '+sc.time,
      msgs:[{f:{n:me.name,e:me.email},to:sc.ext,cc:sc.att.filter(k=>k!==this.meKey()).map(k=>({n:(this.emps().find(e=>e.k===k)||{}).name,e:this.empMail(k)})),at:nowISO(),body:sc.title.trim()+'\n\nWhen: '+dayLbl(sc.date)+', '+sc.time+'–'+end+' IST\nWhere: '+sc.mode+(/Teams/.test(sc.mode)?'\nJoin: teams.microsoft.com/l/meetup-join/sahyadri':'')+'\nAttendees: '+names.join(', ')+'\n\nSent from Prowess CRM. Accept or decline from your calendar.',atts:[['invite.ics','2 KB']]}]}]:[];
    this.setState(st=>({localEv:(st.localEv||[]).concat(loc),threads:inv.concat(st.threads),sched:null,calDay:sc.date}));
    this.say('Meeting booked for '+dayLbl(sc.date)+' at '+sc.time+(crm?' and added to the CRM calendar':'')+(inv.length?'. Invite sent to '+sc.ext.map(x=>x.n).join(', ')+'.':'.'));}
  smart(th){const txt=th.subject+' '+th.msgs[th.msgs.length-1].body;const hit=SMART.find(([re])=>re.test(txt));return hit?hit[1]:['Thank you, received.','I will revert by end of day.','Could we discuss this on a call?'];}
  detect(th){const me=this.me();const last=th.msgs.slice().reverse().find(m=>m.f.e!==me.email);if(!last)return[];const b=last.body,out=[];const W=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
    const m1=b.match(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b[^.\n]{0,24}?\b(\d{1,2})(?::(\d{2}))?\s?(AM|PM)\b/i);
    if(m1){const wd=W.indexOf(m1[1].toLowerCase());const base=new Date(D0);let n=(wd-base.getDay()+7)%7;if(n===0)n=7;const date=isoAdd(at(0,0,0).slice(0,10),n);let h=+m1[2]%12+(/pm/i.test(m1[4])?12:0);const time=p2(h)+':'+(m1[3]||'00');out.push({kind:'meet',date,time,label:dayLbl(date)+' · '+time,title:/visit/i.test(b)?'Site visit · '+(th.link?th.link.label:last.f.n):'Meeting · '+(th.link?th.link.label:last.f.n)});}
    const m2=b.match(/\b(?:by|to|on|before) the (\d{1,2})(?:st|nd|rd|th)\b/i);if(m2){const d=new Date(D0);let day=+m2[1];let y=d.getFullYear(),mo=d.getMonth();if(day<d.getDate()){mo++;if(mo>11){mo=0;y++;}}const date=y+'-'+p2(mo+1)+'-'+p2(day);out.push({kind:'due',date,time:'10:00',label:'Deadline '+dayLbl(date),title:'Deadline · '+th.subject.replace(/^(re|fwd):\s*/i,'')});}
    return out;}
  recent(){const me=this.me(),seen={},out=[];this.state.threads.slice().sort((a,b)=>b.msgs[b.msgs.length-1].at.localeCompare(a.msgs[a.msgs.length-1].at)).forEach(t=>t.msgs.forEach(m=>[m.f].concat(m.to||[]).forEach(x=>{if(!x||!x.e||x.e===me.email||/@sahyadri-ind\.in$|indiamart/.test(x.e)||seen[x.e])return;seen[x.e]=1;const rec=t.link||this.findRec(x.e);out.push({n:x.n,e:x.e,co:rec?rec.label:x.e.split('@')[1],rec});})));return out;}
  setCp(p){this.setState(s=>({cp:{...s.cp,...p}}));}
  send(){const s=this.state,c=s.cp,me=this.me();const to=c.to.concat(this.parseQ(c.q.to));if(!to.length){this.say('Add at least one recipient.');return;}if(!c.subject.trim()){this.say('Add a subject.');return;}
    const boxAddr={me:{n:me.name,e:me.email},sales:{n:'Sahyadri Sales',e:'sales@sahyadri-ind.in'},support:{n:'Sahyadri Support',e:'support@sahyadri-ind.in'}}[c.from];
    const needsApproval=/discount/i.test(c.body)&&/\b(1[1-9]|[2-9]\d)\s?%/.test(c.body);
    const link=c.link||this.findRec(to[0].e);const sig=c.sig?'\n\n'+this.sigTxt():'';
    const msg={f:boxAddr,to,cc:c.cc.concat(this.parseQ(c.q.cc)),bcc:c.bcc.concat(this.parseQ(c.q.bcc)),at:c.sched?c.at:nowISO(),body:c.body.trim()+sig+(c.quote?'\n\n'+c.quote:''),atts:c.atts,trackOn:c.track};
    const out=needsApproval?{st:'approval',by:'Priya Raghavan'}:c.sched?{st:'scheduled',at:c.at}:{st:'sending',due:Date.now()+8000};
    let id;this.setState(st=>{let th=st.threads;const base=c.tid&&c.mode!=='fwd'?th.find(t=>t.id===c.tid):null;id=c.mode==='edit'&&base?base.id:'m'+Date.now().toString(36);
      if(c.mode==='edit'&&base){th=th.map(t=>t.id===base.id?{...t,folder:'outbox',out,subject:c.subject,link,msgs:t.msgs.slice(0,-1).concat([msg])}:t);}
      else{const nt={id,box:c.from,folder:'outbox',out,unread:false,link,assignee:'',subject:c.subject,msgs:(base&&c.mode!=='fwd'?base.msgs:[]).concat([msg])};th=[nt].concat(th);}
      return{threads:th,cp:null,selId:id};});
    if(link){const rel=(link.k==='L'?'L:':'C:')+link.id;if(this.props.logEmail)this.props.logEmail(rel,{subject:c.subject,to:to.map(x=>x.n).join(', ')});if(c.fu&&!needsApproval){const d=isoAdd((c.sched?c.at:nowISO()).slice(0,10),+c.fuDays||3);if(this.props.addFu)this.props.addFu(rel,{date:d,time:'10:00',type:'Email',purpose:'Chase reply: '+c.subject.replace(/^(re|fwd):\s*/i,''),remarks:'Set from Mail'});else this.setState(st=>({localEv:(st.localEv||[]).concat([{date:d,time:'10:00',title:'Chase reply · '+c.subject,owner:this.meKey(),kind:'fu',local:true}])}));}}
    this.say(needsApproval?'Discount above 10% needs approval. Sent to Priya Raghavan; it waits in Outbox.':c.sched?'Scheduled for '+fmtFull(c.at)+'. It waits in Outbox.':'Sending…'+(link?' Logged to '+link.id+(c.fu?', follow-up in '+c.fuDays+' days':'')+'.':''),needsApproval||c.sched?null:id);}
  parseQ(q){return String(q||'').split(/[,;\s]+/).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x)).map(e=>({n:e.split('@')[0],e}));}
  sigTxt(){const me=this.me();return me.name+'\n'+(me.designation||'')+' · Sahyadri Industrial Systems Pvt. Ltd.\n'+(me.phone||'+91 98220 41736')+' · www.sahyadri-ind.in';}
  merge(txt){const c=this.state.cp;const rec=c.link||(c.to[0]?this.findRec(c.to[0].e):null);const L=rec&&rec.k==='L'?this.leads().find(x=>x.id===rec.id):null;const first=(c.to[0]&&c.to[0].n||'').split(' ')[0];
    return txt.split('{{contact.first_name}}').join(first||'{{contact.first_name}}').split('{{company.name}}').join(rec?rec.label:'{{company.name}}').split('{{lead.id}}').join(L?L.id:'{{lead.id}}');}

  renderVals(){
    const s=this.state,me=this.me(),avail=this.props.avail||s.vw;const T=s.threads;
    const wide=avail>=1200,mid=avail>=900;const stop=e=>{if(e&&e.stopPropagation)e.stopPropagation();};
    const th=T.find(t=>t.id===s.selId&&this.inFolder(t,s.box,s.folder))||null;
    const r={rootPad:this.props.embedded?'0':'24px',syncTxt:'Microsoft 365 · synced '+s.lastSync.slice(11,16),sync:()=>{this.setState({lastSync:nowISO()});this.say('Mailboxes synced. No new mail.');},newMail:()=>this.compose('new',null),
      provider:'Connected to Microsoft 365 · '+me.email,rootH:this.props.fill?'100%':'auto',gridFlex:this.props.fill?'1 1 0':'0 0 auto',paneH:this.props.fill?'auto':s.fitH?s.fitH+'px':(this.props.embedded?'calc(100vh - 130px)':'calc(100vh - 100px)'),
      showList:mid||!th,showRead:mid||!!th,showBack:!mid,back:()=>this.setState({selId:null})};
    const lColl=!!th&&mid&&!s.listPin,lOver=lColl&&s.listHover,lW0=wide?(avail>=1500?360:340):320;
    r.cols=wide?'232px '+(lColl?'72px':lW0+'px')+' minmax(0,1fr)':mid?(lColl?'72px':lW0+'px')+' minmax(0,1fr)':'minmax(0,1fr)';
    const rColl=mid&&(!wide||!!th)&&!s.railPin,rOver=rColl&&s.railHover;
    r.cols=(rColl?'56px ':'232px ')+(lColl?'72px':lW0+'px')+' minmax(0,1fr)';if(!mid)r.cols='minmax(0,1fr)';
    r.showRail=mid;r.showFolderSelect=!mid;r.railCompact=rColl&&!rOver;r.railFull=!r.railCompact;r.railW=rColl?(rOver?'232px':'56px'):'100%';r.railMinW=rColl?'232px':'0';r.railZ=rOver?'9':'1';r.railSh=rOver?'12px 0 32px rgba(11,22,48,.16)':'none';
    r.showRailPin=mid&&(!wide||!!th);r.railPinIcon=s.railPin?'keep_off':'keep';r.railPinTitle=s.railPin?'Auto-collapse mailboxes':'Keep mailboxes open';r.toggleRailPin=()=>this.setState({railPin:!s.railPin,railHover:false});
    r.railEnter=()=>{clearTimeout(this._rt);if(rColl&&!s.railHover)this._rt=setTimeout(()=>this.setState({railHover:true}),250);};r.railLeave=()=>{clearTimeout(this._rt);if(this.state.railHover)this._rt=setTimeout(()=>this.setState({railHover:false}),300);};
    r.railFocus=()=>{clearTimeout(this._rt);if(rColl&&!s.railHover)this.setState({railHover:true});};r.railBlur=e=>{const n=e.relatedTarget;if(!n||!e.currentTarget.contains(n)){clearTimeout(this._rt);this.setState({railHover:false});}};
    r.listCompact=lColl&&!lOver;r.listFull=!r.listCompact;r.listMinW=lColl?lW0+'px':'0';r.listW=lColl?(lOver?lW0+'px':'72px'):'100%';r.listSh=lOver?'12px 0 32px rgba(11,22,48,.16)':'none';r.listZ=lOver?'8':'1';
    r.showPin=!!th&&mid;r.pinIcon=s.listPin?'keep_off':'keep';r.pinTitle=s.listPin?'Auto-collapse the list while reading':'Keep the list open';r.togglePin=()=>this.setState({listPin:!s.listPin,listHover:false});
    r.listEnter=()=>{clearTimeout(this._lt);if(lColl&&!s.listHover)this._lt=setTimeout(()=>this.setState({listHover:true}),250);};r.listLeave=()=>{clearTimeout(this._lt);if(this.state.listHover)this._lt=setTimeout(()=>this.setState({listHover:false}),300);};
    r.listFocus=()=>{clearTimeout(this._lt);if(lColl&&!s.listHover)this.setState({listHover:true});};r.listBlur=e=>{const n=e.relatedTarget;if(!n||!e.currentTarget.contains(n)){clearTimeout(this._lt);this.setState({listHover:false});}};
    const FD=[['inbox','Inbox','inbox'],['unlinked','Unlinked','link_off'],['assigned','Assigned','assignment_ind'],['sent','Sent','send'],['outbox','Outbox','outbox'],['drafts','Drafts','draft'],['archive','Archive','archive']];
    const BX=[['me','My mailbox',me.email,'person','#EEF3FD','#1747C4'],['sales','Sales (shared)','sales@sahyadri-ind.in','groups','#E5F4EC','#127A4D'],['support','Support (shared)','support@sahyadri-ind.in','support_agent','#FFF4E0','#7A4A00']];
    const cnt=(b,f)=>{const xs=T.filter(t=>this.inFolder(t,b,f));if(f==='inbox'||f==='unlinked'||f==='assigned')return{n:xs.filter(t=>t.unread).length,alert:false};if(f==='outbox')return{n:xs.length,alert:xs.some(t=>t.out&&t.out.st==='failed')};if(f==='drafts')return{n:xs.length,alert:false};return{n:0,alert:false};};
    r.boxes=BX.map(([k,l,a,i,ibg,ifg])=>{const op=s.open[k]!==false;const un=T.filter(t=>t.box===k&&t.folder==='inbox'&&t.unread).length;return{label:l,addr:a,icon:i,ibg,ifg,open:op,active:s.box===k,ring:s.box===k?'0 0 0 2px '+ifg:'none',unread:un,uDisp:un?'flex':'none',onPick:()=>this.setState({box:k,folder:'inbox',selId:null,checked:{},chip:'all'}),chev:op?'expand_less':'expand_more',onToggle:()=>this.setState({open:{...s.open,[k]:!op}}),
      folders:FD.filter(f=>k==='me'?f[0]!=='assigned':true).map(([fk,fl,fi])=>{const on=s.box===k&&s.folder===fk;const c=cnt(k,fk);return{label:fl,icon:fi,bg:on?'#DCE6FB':'transparent',fg:on?'#11379E':'#2E3A55',w:on||c.n&&fk!=='drafts'?800:600,fill:on?1:0,count:c.n,cDisp:c.n?'flex':'none',cBg:c.alert?'#C2362B':on?'#1747C4':'#E2E7F0',cFg:c.alert||on?'#fff':'#2E3A55',onClick:()=>this.setState({box:k,folder:fk,selId:null,checked:{},chip:'all',railHover:false})};})};});
    r.folderKey=s.box+'|'+s.folder;r.folderOpts=[];BX.forEach(([k,l])=>FD.filter(f=>k==='me'?f[0]!=='assigned':true).forEach(([fk,fl])=>{const c=cnt(k,fk);r.folderOpts.push({v:k+'|'+fk,label:l+' › '+fl+(c.n?' ('+c.n+')':'')});}));
    r.onFolderSelect=e=>{const [b,f]=e.target.value.split('|');this.setState({box:b,folder:f,selId:null,checked:{}});};
    const bxName=BX.find(b=>b[0]===s.box)[1];const fdName=FD.find(f=>f[0]===s.folder)[1];r.listTitle=fdName+(s.box==='me'?'':' · '+bxName.replace(' (shared)',''));
    let xs=T.filter(t=>this.inFolder(t,s.box,s.folder));const q=s.q.trim().toLowerCase();
    if(q)xs=xs.filter(t=>(t.subject+' '+t.msgs.map(m=>m.f.n+' '+m.f.e+' '+m.body).join(' ')+' '+(t.link?t.link.id+' '+t.link.label:'')).toLowerCase().includes(q));
    const CH=[['all','All',()=>true],['unread','Unread',t=>t.unread],['linked','Linked',t=>!!t.link],['unlinked','Not linked',t=>!t.link],['att','Attachments',t=>t.msgs.some(m=>m.atts&&m.atts.length)]];
    const chf=(CH.find(c=>c[0]===s.chip)||CH[0])[2];xs=xs.filter(chf);
    xs.sort((a,b)=>{const la=a.msgs[a.msgs.length-1].at,lb=b.msgs[b.msgs.length-1].at;return lb.localeCompare(la);});
    r.chips=CH.map(([k,l])=>({label:l,bg:s.chip===k?'#0B1630':'#fff',fg:s.chip===k?'#fff':'#2E3A55',border:s.chip===k?'#0B1630':'#C9D3E6',onClick:()=>this.setState({chip:k})}));
    r.q=s.q;r.onQ=e=>this.setState({q:e.target.value});
    const unreadN=xs.filter(t=>t.unread).length;r.unreadShort=unreadN?unreadN+' new':'';r.listCount=xs.length+' conversation'+(xs.length===1?'':'s')+(unreadN?' · '+unreadN+' unread':'');
    const ck=Object.keys(s.checked).filter(k=>s.checked[k]&&xs.find(t=>t.id===k));r.hasChecked=ck.length>0;r.checkedTxt=ck.length+' selected';
    const bulkUpd=fn=>{this.setState(st=>({threads:st.threads.map(t=>ck.includes(t.id)?fn({...t}):t),checked:{}}));};
    r.bulk=[{label:'Read',icon:'mark_email_read',onClick:()=>bulkUpd(t=>({...t,unread:false}))},{label:'Link',icon:'link',onClick:()=>this.setState({link:{ids:ck},linkQ:''})},{label:'Assign',icon:'assignment_ind',onClick:()=>{bulkUpd(t=>({...t,assignee:me.name}));this.say(ck.length+' conversation'+(ck.length>1?'s':'')+' assigned to you.');}},{label:'Archive',icon:'archive',onClick:()=>{bulkUpd(t=>({...t,folder:'archive'}));this.say('Archived '+ck.length+'.');}}];
    const OUT={sending:['Sending','schedule_send','#EEF3FD','#11379E'],scheduled:['Scheduled','schedule','#EEF3FD','#11379E'],approval:['Awaiting approval','approval','#FFF4E0','#7A4A00'],failed:['Failed','error','#FDECEA','#8F2219']};
    r.rows=xs.map(t=>{const last=t.msgs[t.msgs.length-1];const outward=s.folder==='sent'||s.folder==='outbox'||s.folder==='drafts';const who=outward?'To: '+(last.to||[]).map(x=>x.n).join(', '):(t.msgs.length>1?last.f.n+' ('+t.msgs.length+')':last.f.n);const av=hav(outward?(last.to[0]||{}).n:last.f.n);const sel=th&&th.id===t.id;const chk=!!s.checked[t.id];
      const tags=[];if(t.out){const o=OUT[t.out.st];tags.push({t:o[0]+(t.out.st==='scheduled'?' · '+fmtT(t.out.at):''),icon:o[1],bg:o[2],fg:o[3]});}
      if(t.link)tags.push({t:t.link.id,icon:t.link.k==='L'?'person_search':'apartment',bg:'#F0F3F8',fg:'#2E3A55'});else if(t.folder==='inbox')tags.push({t:'Not linked',icon:'link_off',bg:'#FFF4E0',fg:'#7A4A00'});
      if(t.msgs.some(m=>m.atts&&m.atts.length))tags.push({t:t.msgs.reduce((a,m)=>a+(m.atts||[]).length,0)+'',icon:'attach_file',bg:'#F0F3F8',fg:'#2E3A55'});
      if(last.track&&s.folder==='sent')tags.push({t:last.track.split(' · ')[0],icon:/Not opened/.test(last.track)?'visibility_off':'visibility',bg:/Not opened/.test(last.track)?'#F0F3F8':'#E5F4EC',fg:/Not opened/.test(last.track)?'#4F5B76':'#127A4D'});
      if(t.assignee&&s.box!=='me')tags.push({t:t.assignee,icon:'assignment_ind',bg:'#F0F3F8',fg:'#2E3A55'});
      return{who,time:fmtT(t.out&&t.out.st==='scheduled'?t.out.at:last.at),subject:t.subject,snippet:last.body.replace(/\s+/g,' ').slice(0,110),ini:ini(outward?(last.to[0]||{}).n:last.f.n),avBg:av[0],avFg:av[1],w:t.unread?800:600,timeFg:t.unread?'#1747C4':'#66718A',
        bg:sel?'#EEF3FD':chk?'#F7F9FE':'#fff',bar:t.unread?'inset 3px 0 0 #1747C4':'none',chkIcon:chk?'check_box':'check_box_outline_blank',chkFg:chk?'#1747C4':'#9AA6BE',
        onCheck:e=>{stop(e);this.setState({checked:{...s.checked,[t.id]:!chk}});},onOpen:()=>{this.open(t.id);this.setState({listHover:false});},dot:t.unread?'#1747C4':'transparent',cRing:sel?'0 0 0 2px #1747C4':'none',hasTags:tags.length>0,tags};});
    r.listEmpty=!xs.length;r.emptyIcon=q?'search_off':s.folder==='outbox'?'outbox':'inbox';r.emptyTitle=q?'No matches':s.folder==='outbox'?'Outbox is empty':'Nothing here';r.emptySub=q?'Try a company name, email address or record ID.':s.folder==='outbox'?'Scheduled, pending-approval and failed emails wait here until they are sent.':'New conversations will appear here.';
    const totalUnread=T.filter(t=>t.folder==='inbox'&&t.unread).length;r.unreadSummary=totalUnread?totalUnread+' unread across your mailboxes':'You are all caught up';
    r.hasThread=!!th;r.noThread=!th;
    if(th){const last=th.msgs[th.msgs.length-1];const isOut=th.folder==='outbox',isDraft=th.folder==='drafts';
      r.th={subject:th.subject,tags:[],hasTags:false,hasBanner:false,banActs:[]};
      if(th.link)r.th.tags.push({t:(th.link.k==='L'?'Lead ':'Customer ')+th.link.id+' · '+th.link.label,icon:th.link.k==='L'?'person_search':'apartment',bg:'#EEF3FD',fg:'#11379E'});
      if(th.box!=='me')r.th.tags.push({t:th.box==='sales'?'sales@ shared':'support@ shared',icon:'groups',bg:'#F0F3F8',fg:'#2E3A55'});r.th.hasTags=r.th.tags.length>0;
      if(isOut&&th.out){const o=th.out;r.th.hasBanner=true;
        if(o.st==='failed')Object.assign(r.th,{banBg:'#FDECEA',banFg:'#8F2219',banIcon:'error',banTxt:o.err,banActs:[{label:'Edit and resend',bg:'#C2362B',fg:'#fff',onClick:()=>this.compose('edit',th)},{label:'Retry',bg:'#fff',fg:'#8F2219',onClick:()=>{this.upd(th.id,t=>({...t,out:{st:'sending',due:Date.now()+6000}}));this.say('Retrying…');}}]});
        else if(o.st==='approval')Object.assign(r.th,{banBg:'#FFF4E0',banFg:'#5A3A00',banIcon:'approval',banTxt:'Waiting for approval from '+o.by+'. Discounts above 10% need a manager\'s approval before they go out.',banActs:this.props.role==='sales'?[{label:'Withdraw',bg:'#fff',fg:'#5A3A00',onClick:()=>{this.upd(th.id,t=>({...t,folder:'drafts',out:null}));this.say('Moved back to Drafts.');}}]:[{label:'Approve and send',bg:'#127A4D',fg:'#fff',onClick:()=>{this.upd(th.id,t=>({...t,out:{st:'sending',due:Date.now()+5000}}));this.say('Approved. Sending…');}},{label:'Reject',bg:'#fff',fg:'#5A3A00',onClick:()=>{this.upd(th.id,t=>({...t,folder:'drafts',out:null}));this.say('Rejected and returned to the sender\'s Drafts.');}}]});
        else if(o.st==='scheduled')Object.assign(r.th,{banBg:'#EEF3FD',banFg:'#11379E',banIcon:'schedule',banTxt:'Scheduled to send '+fmtFull(o.at)+'.',banActs:[{label:'Send now',bg:'#1747C4',fg:'#fff',onClick:()=>{this.upd(th.id,t=>({...t,out:{st:'sending',due:Date.now()+3000}}));this.say('Sending…');}},{label:'Edit',bg:'#fff',fg:'#11379E',onClick:()=>this.compose('edit',th)}]});
        else Object.assign(r.th,{banBg:'#EEF3FD',banFg:'#11379E',banIcon:'schedule_send',banTxt:'Sending. You can still undo for a few seconds.',banActs:[{label:'Undo send',bg:'#fff',fg:'#11379E',onClick:()=>{this.upd(th.id,t=>({...t,folder:'drafts',out:null}));this.say('Send cancelled. Moved to Drafts.');}}]});}
      if(isDraft){r.th.hasBanner=true;Object.assign(r.th,{banBg:'#F0F3F8',banFg:'#2E3A55',banIcon:'draft',banTxt:'Draft, not sent.',banActs:[{label:'Continue editing',bg:'#1747C4',fg:'#fff',onClick:()=>this.compose('edit',th)}]});}
      const ab=(icon,label,fn,primary)=>({icon,label,txt:primary?label:'',pad:primary?'0 12px 0 10px':'0',onClick:fn,bg:primary?'#EEF3FD':'transparent',fg:primary?'#11379E':'#4F5B76',border:'0'});
      r.tActs=isOut||isDraft?[ab('delete','Delete',()=>{this.setState(st=>({threads:st.threads.filter(t=>t.id!==th.id),selId:null}));this.say('Deleted.');})]
        :[ab('reply','Reply',()=>this.compose('reply',th),true),ab('reply_all','Reply all',()=>this.compose('all',th)),ab('forward','Forward',()=>this.compose('fwd',th)),ab('mark_email_unread','Unread',()=>{this.upd(th.id,t=>({...t,unread:true}));this.setState({selId:null});}),ab('assignment_ind',th.assignee?'Reassign':'Assign to me',()=>{this.upd(th.id,t=>({...t,assignee:me.name}));this.say('Assigned to you.');}),ab('archive',th.folder==='archive'?'Move to Inbox':'Archive',()=>{this.upd(th.id,t=>({...t,folder:t.folder==='archive'?'inbox':'archive'}));this.setState({selId:null});})];
      r.canQuickReply=!isOut&&!isDraft;r.reply=()=>this.compose('reply',th);r.replyAll=()=>this.compose('all',th);r.forward=()=>this.compose('fwd',th);
      r.msgs=th.msgs.map((m,i)=>{const lastI=i===th.msgs.length-1;const op=s.openMsgs[th.id+i]!=null?s.openMsgs[th.id+i]:lastI;const av=hav(m.f.n);const tr=m.track||'';
        return{from:m.f.n,fromE:m.f.e,ini:ini(m.f.n),avBg:av[0],avFg:av[1],at:fmtFull(m.at),toLine:'To '+(m.to||[]).map(x=>x.n).join(', ')+((m.cc||[]).length?' · Cc '+m.cc.map(x=>x.n).join(', '):''),open:op,closed:!op,snip:m.body.replace(/\s+/g,' ').slice(0,120),body:m.body,bg:op?'#fff':'#FAFBFD',
          onToggle:()=>this.setState({openMsgs:{...s.openMsgs,[th.id+i]:!op}}),hasAtt:!!(m.atts&&m.atts.length),atts:(m.atts||[]).map(([n,size])=>{const ext=n.split('.').pop().toLowerCase();const c=FILE[ext]||FILE.zip;return{n,size,ext:ext.toUpperCase(),bg:c[0],fg:c[1],onClick:()=>this.say(n+' saved to the record\'s Documents tab.')};}),
          hasTrack:!!tr,track:tr,trackIcon:/Not opened|not opened/.test(tr)?'visibility_off':'visibility',trackFg:/Not opened|not opened/.test(tr)?'#66718A':'#127A4D'};});
      const ext=th.msgs.map(m=>m.f).find(f=>f.e!==me.email&&!/@sahyadri-ind\.in$/.test(f.e))||(last.to||[])[0]||last.f;const cav=hav(ext.n);
      const ctx={linked:!!th.link,unlinked:!th.link,cName:ext.n,cEmail:ext.e,cIni:ini(ext.n),cAvBg:cav[0],cAvFg:cav[1],cCompany:th.link?th.link.label:ext.e.split('@')[1],hasAssign:!!th.assignee,assignee:th.assignee};
      if(th.link){const k=th.link.k;const L=k==='L'?this.leads().find(x=>x.id===th.link.id):null;const C=k==='C'?this.custs().find(x=>x.code===th.link.id):null;const rel=k==='L'?'L:'+th.link.id:'C:'+th.link.id;
        Object.assign(ctx,{icon:k==='L'?'person_search':'apartment',kind:k==='L'?'Lead':'Customer',id:th.link.id,name:th.link.label,openLabel:k==='L'?'Open lead':'Open customer 360',
          facts:L?[{k:'Status',v:L.status},{k:'Owner',v:L.owner||'—'},{k:'Potential',v:L.value?'₹ '+(L.value/1e5).toFixed(1)+' lakh':'—'}]:C?[{k:'City',v:C.city||'—'},{k:'Contact',v:C.contact||'—'}]:[],
          logged:th.msgs.length+' email'+(th.msgs.length>1?'s':'')+' logged to the '+(k==='L'?'lead':'customer')+' timeline',
          open:()=>{if(k==='L'&&this.props.openLead)this.props.openLead(th.link.id);else if(k==='C'&&this.props.openCust)this.props.openCust(th.link.id);else this.say('Opens '+th.link.id+' in the CRM.');},
          fu:()=>{if(this.props.newFu)this.props.newFu(rel);else this.say('Opens a new follow-up for '+th.link.id+'.');},act:()=>{if(this.props.logAct)this.props.logAct(rel);else this.say('Opens a new email activity for '+th.link.id+'.');}});}
      else{const dom=ext.e.split('@')[1]||'';const sug=/indiamart/.test(dom)?'IndiaMART buy lead. Create a lead with the buyer\'s details from the message.':'No lead or customer uses '+dom+'. Create a lead, or link this conversation to an existing record.';
        ctx.why=sug;ctx.createLead=()=>{const im=/indiamart/.test(dom);const b=last.body;const g=(re)=>{const m=b.match(re);return m?m[1].trim():'';};
          const over=im?{company:g(/Buyer:[^,]+,\s*([^,\n]+)/),contact:g(/Buyer:\s*([^,\n]+)/),email:g(/Contact:\s*(\S+@\S+)/),source:'IndiaMART',req:th.subject.replace(/^Buy lead:\s*/,'')+'. '+g(/Usage:\s*([^\n]+)/),city:g(/,\s*([A-Za-z]+)\s*$/m)}:{company:(b.match(/,\s*([^,\n]*(Pvt\. Ltd\.|Ltd\.|LLP)[^\n]*)/)||[])[1]||'',contact:ext.n,email:ext.e,source:'Website enquiry',req:th.subject.replace(/^Enquiry:\s*/,'')+'. '+b.split('\n').slice(2,4).join(' ').trim(),mobile:(b.match(/(\+91[\d\s]{10,14})/)||[])[1]||''};
          if(this.props.newLeadFrom)this.props.newLeadFrom(over);else this.say('Opens New lead with '+(over.company||ext.n)+' pre-filled from this email.');};}
      r.ctx=ctx;r.showCtx=avail>=(wide?1360:1080);r.unlink=()=>{this.upd(th.id,t=>({...t,link:null}));this.say('Unlinked.');};r.openLink=()=>this.setState({link:{ids:[th.id]},linkQ:''});}
    else{r.th={tags:[],banActs:[]};r.msgs=[];r.tActs=[];r.ctx={facts:[]};r.showCtx=false;}
    // link dialog
    r.linkOpen=!!s.link;r.closeLink=()=>this.setState({link:null});r.stop=stop;r.linkQ=s.linkQ;r.onLinkQ=e=>this.setState({linkQ:e.target.value});
    if(s.link){const lq=s.linkQ.trim().toLowerCase();const all=this.leads().map(l=>({k:'L',id:l.id,name:l.company,sub:'Lead · '+l.contact+' · '+(l.status||''),icon:'person_search'})).concat(this.custs().map(c=>({k:'C',id:c.code,name:c.name,sub:'Customer · '+(c.city||''),icon:'apartment'})));
      r.linkTitle='Link '+(s.link.ids.length>1?s.link.ids.length+' conversations':'conversation')+' to a record';
      r.linkRows=all.filter(x=>!lq||(x.name+' '+x.id+' '+x.sub).toLowerCase().includes(lq)).slice(0,30).map(x=>({...x,onClick:()=>{const ids=s.link.ids;this.setState(st=>({threads:st.threads.map(t=>ids.includes(t.id)?{...t,link:{k:x.k,id:x.id,label:x.name}}:t),link:null,checked:{}}));this.say('Linked to '+x.id+'. Emails now show on its timeline.');}}));}
    else{r.linkRows=[];r.linkTitle='';}
    // compose
    r.composeOpen=!!s.cp&&!s.cp.inline;
    if(s.cp){const c=s.cp;const CT=this.contacts();
      const rc=(key,label,ph)=>{const qv=c.q[key]||'';const lq=qv.trim().toLowerCase();const used=new Set(c[key].map(x=>x.e));const sug=lq.length>=1?CT.filter(x=>!used.has(x.e)&&(x.n+' '+x.e+' '+x.co).toLowerCase().includes(lq)).slice(0,5):[];
        const add=x=>this.setCp({[key]:c[key].concat([x]),q:{...c.q,[key]:''},link:c.link||(x.id?{k:x.k,id:x.id,label:x.co}:this.findRec(x.e))});
        return{label,ph,q:qv,onQ:e=>this.setCp({q:{...c.q,[key]:e.target.value}}),showCcBtn:key==='to'&&!c.showCc,
          onKey:e=>{if((e.key==='Enter'||e.key===','||e.key===';')&&qv.trim()){e.preventDefault();if(sug[0])add({n:sug[0].n,e:sug[0].e,id:sug[0].id,k:sug[0].k,co:sug[0].co});else{const p=this.parseQ(qv);if(p.length)this.setCp({[key]:c[key].concat(p),q:{...c.q,[key]:''},link:c.link||this.findRec(p[0].e)});}}else if(e.key==='Backspace'&&!qv&&c[key].length)this.setCp({[key]:c[key].slice(0,-1)});},
          onBlur:()=>{const p=this.parseQ(qv);if(p.length)this.setCp({[key]:c[key].concat(p),q:{...c.q,[key]:''}});},
          chips:c[key].map((x,i)=>{const internal=/@sahyadri-ind\.in$/.test(x.e);const known=CT.find(y=>y.e===x.e);return{label:x.n&&x.n!==x.e.split('@')[0]?x.n:x.e,bg:internal?'#F0F3F8':known?'#EEF3FD':'#FFF4E0',fg:internal?'#2E3A55':known?'#11379E':'#7A4A00',onDel:()=>this.setCp({[key]:c[key].filter((y,j)=>j!==i)})};}),
          hasSug:sug.length>0,sug:sug.map(x=>({n:x.n,e:x.e,co:x.co,id:x.id,ini:ini(x.n),onPick:e=>{e.preventDefault();add({n:x.n,e:x.e,id:x.id,k:x.k,co:x.co});}}))};};
      const rcpt=[rc('to','To','Name, email or company')];if(c.showCc){rcpt.push(rc('cc','Cc',''));rcpt.push(rc('bcc','Bcc',''));}
      const disc=/discount/i.test(c.body)&&/\b(1[1-9]|[2-9]\d)\s?%/.test(c.body);const unknown=c.to.concat(c.cc).filter(x=>!/@sahyadri-ind\.in$/.test(x.e)&&!CT.find(y=>y.e===x.e));const big=c.atts.some(a=>/MB/.test(a[1])&&parseFloat(a[1])>25);
      const warn=disc?'This email offers a discount above 10%. It will go to Priya Raghavan for approval and wait in Outbox until approved.':big?'An attachment is over 25 MB and will likely bounce. Share it as a link instead.':unknown.length?unknown.map(x=>x.e).join(', ')+' is not in the CRM. The email will still send, and you can create a lead from it later.':'';
      r.cp={title:{new:'New email',reply:'Reply',all:'Reply all',fwd:'Forward',edit:'Edit email'}[c.mode],from:c.from,onFrom:e=>this.setCp({from:e.target.value}),fromOpts:[{v:'me',label:me.name+' <'+me.email+'>'},{v:'sales',label:'Sahyadri Sales <sales@sahyadri-ind.in>'},{v:'support',label:'Sahyadri Support <support@sahyadri-ind.in>'}],
        rcpt,showCc:()=>this.setCp({showCc:true}),subject:c.subject,onSubject:e=>this.setCp({subject:e.target.value}),body:c.body,onBody:e=>this.setCp({body:e.target.value}),
        tpl:c.tpl,tplOpts:TPL.map(([v,l])=>({v,label:l})),onTpl:e=>{const k=e.target.value;if(!k)return;const t=TPLB[k];const sub=this.merge(t[0]),bd=this.merge(t[1]);this.setCp({tpl:k,subject:c.subject||sub,body:bd+(c.body.trim()?'\n\n'+c.body:''),atts:k==='revised'||k==='quote'?c.atts.concat([['SIS-Q-2611'+(k==='revised'?'-R1':'')+'.pdf','1.2 MB']]):c.atts});},
        merge:MERGE.map(m=>({label:m,onClick:()=>this.setCp({body:c.body+this.merge(m)})})),
        hasSig:c.sig,sig:this.sigTxt(),hasAtt:c.atts.length>0,atts:c.atts.map((a,i)=>({n:a[0],size:a[1],onDel:()=>this.setCp({atts:c.atts.filter((x,j)=>j!==i)})})),
        hasWarn:!!warn,warn,warnIcon:disc?'approval':big?'error':'person_alert',
        linkTxt:c.link?'Logs to '+c.link.id+' · '+c.link.label:'Not linked to a record',linkBg:c.link?'#E5F4EC':'#F0F3F8',linkFg:c.link?'#127A4D':'#4F5B76',
        opts:[{label:'Attach',icon:'attach_file',title:'Attach files',on:s.attMenu,onClick:()=>this.setState({attMenu:!s.attMenu})},{label:'Track opens',icon:c.track?'visibility':'visibility_off',title:'Open and link tracking',on:c.track,onClick:()=>this.setCp({track:!c.track})},{label:'Signature',icon:'signature',title:'Include signature',on:c.sig,onClick:()=>this.setCp({sig:!c.sig})},{label:'Send later',icon:'schedule',title:'Schedule',on:c.sched,onClick:()=>this.setCp({sched:!c.sched})}].map(o=>({...o,bg:o.on?'#EEF3FD':'#fff',fg:o.on?'#11379E':'#2E3A55',border:o.on?'#1747C4':'#C9D3E6'})),
        showSched:c.sched,at:c.at,onAt:e=>this.setCp({at:e.target.value}),sendLabel:disc?'Send for approval':c.sched?'Schedule':'Send',sendIcon:disc?'approval':c.sched?'schedule_send':'send',send:()=>this.send(),
        close:()=>this.setState({cp:null}),saveDraft:()=>{const t0={id:'m'+Date.now().toString(36),box:c.from,folder:'drafts',unread:false,link:c.link,assignee:'',subject:c.subject||'(no subject)',msgs:[{f:{n:me.name,e:me.email},to:c.to,cc:c.cc,at:nowISO(),body:c.body,atts:c.atts}]};this.setState(st=>({threads:(c.mode==='edit'?st.threads.filter(t=>t.id!==c.tid):st.threads).concat([t0]),cp:null}));this.say('Saved to Drafts.');}};}
    else r.cp={rcpt:[],fromOpts:[],tplOpts:[],merge:[],atts:[],opts:[]};

    const me2=this.meKey(),E=this.emps(),role=this.props.role||'sales';
    r.bodyRef=this.bodyRef;r.gridRef=this.gridRef;r.fileRef=this.fileRef;r.onFiles=e=>this.addFiles(e);
    r.openPeople=()=>this.setState({people:{tab:'recent',q:'',sel:null}});r.openCalendar=()=>{if(this.props.openCalendar)this.props.openCalendar();else this.say('Opens the CRM calendar.');};r.newMeeting=()=>this.openSched({link:null,ext:[]});
    r.quick=this.recent().slice(0,6).map(x=>{const a=hav(x.n);return{n:x.n,co:x.co,ini:ini(x.n),avBg:a[0],avFg:a[1],onClick:()=>this.setState({people:{tab:'recent',q:'',sel:x.e}})};});
    const allSel=xs.length>0&&xs.every(t=>s.checked[t.id]);r.allIcon=allSel?'check_box':ck.length?'indeterminate_check_box':'check_box_outline_blank';r.allFg=ck.length?'#1747C4':'#9AA6BE';
    r.toggleAll=()=>{const n={};if(!allSel)xs.forEach(t=>n[t.id]=true);this.setState({checked:n});};
    // inline reply
    r.showInline=!!(s.cp&&s.cp.inline&&th&&s.cp.tid===th.id);r.showQuick=!!th&&!r.showInline&&r.canQuickReply;
    if(th){r.smart=this.smart(th).map(txt=>({t:txt,onClick:()=>{this.compose('reply',th);setTimeout(()=>this.setState(st=>({cp:st.cp?{...st.cp,body:st.cp.body+txt+'\n\n'}:st.cp})),0);}}));r.schedFromThread=()=>this.openSched({});}else r.smart=[];
    if(s.cp){const c=s.cp;Object.assign(r.cp,{modeBtns:[['reply','Reply','reply'],['all','Reply all','reply_all'],['fwd','Forward','forward']].map(([k,l,i])=>({label:l,icon:i,bg:c.mode===k?'#fff':'transparent',fg:c.mode===k?'#0B1630':'#4F5B76',sh:c.mode===k?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>{if(c.mode!==k)this.switchMode(k);}})),
      popOut:()=>this.setCp({inline:false}),discard:()=>this.setState({cp:null,attMenu:false}),hasQuote:!!c.quote,showQuote:!!c.showQuote,quote:c.quote,quoteLbl:c.showQuote?'Hide quoted text':'Show quoted text',toggleQuote:()=>this.setCp({showQuote:!c.showQuote}),
      canFu:!!c.link,fuIcon:c.fu?'check_box':'check_box_outline_blank',fuFg:c.fu?'#1747C4':'#66718A',toggleFu:()=>this.setCp({fu:!c.fu}),fuDays:String(c.fuDays),onFuDays:e=>this.setCp({fuDays:+e.target.value}),fuOpts:[1,2,3,5,7].map(n=>({v:String(n),label:n+' day'+(n>1?'s':'')})),
      attMenu:s.attMenu,fromDevice:()=>{if(this.fileRef.current)this.fileRef.current.click();},docs:DOCS.map(d=>({n:d[0],size:d[1],onClick:()=>this.setState(st=>({attMenu:false,cp:{...st.cp,atts:st.cp.atts.concat([d])}}))})),
      avail:()=>{const sl=this.freeSlots([me2],isoAdd(at(0,0,0).slice(0,10),1),30).slice(0,2).map(m=>dayLbl(isoAdd(at(0,0,0).slice(0,10),1))+', '+mtime(m)).concat(this.freeSlots([me2],isoAdd(at(0,0,0).slice(0,10),2),30).slice(0,2).map(m=>dayLbl(isoAdd(at(0,0,0).slice(0,10),2))+', '+mtime(m)));this.insertAt('I am available at any of these times (IST):\n'+sl.map(x=>'• '+x).join('\n')+'\n');},
      meet:()=>this.openSched({ext:c.to.concat(c.cc),link:c.link,title:'Meeting: '+(c.subject||'').replace(/^(re|fwd):\s*/i,'')}),
      mergeAt:MERGE.map(m=>({label:m,onClick:()=>this.insertAt(this.merge(m))}))});r.cp.merge=r.cp.mergeAt;}
    // calendar panel
    const ce=s.calEmp||me2,cd=s.calDay;const own=ce===me2||role!=='sales';
    r.calEmpOpts=E.map(e=>({v:e.k,label:e.k===me2?'My calendar':e.name+(e.branch?' · '+e.branch:'')}));r.calEmp=ce;r.onCalEmp=e=>this.setState({calEmp:e.target.value});
    r.calDayLbl=cd===at(0,0,0).slice(0,10)?'Today · '+dayLbl(cd):dayLbl(cd);r.prevDay=()=>this.setState({calDay:isoAdd(cd,-1)});r.nextDay=()=>this.setState({calDay:isoAdd(cd,1)});
    const ag=this.events().filter(e=>e.owner===ce&&e.date===cd).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    const KC={visit:['#E5F4EC','#127A4D','location_on'],meeting:['#F3EEFB','#5B3FC4','groups'],fu:['#EEF3FD','#11379E','event_repeat'],reminder:['#FFF4E0','#7A4A00','flag']};
    r.agenda=ag.map(e=>{const k=KC[e.kind]||KC.fu;return{time:e.time||'All day',title:own?e.title:'Busy',bg:k[0],fg:k[1],icon:own?k[2]:'lock'};});r.agEmpty=!ag.length;
    const fr=this.freeSlots([ce],cd,30);r.calFree=fr.length?fr.length/2+' h free · next slot '+mtime(fr[0]):'No free slots between 9:00 and 18:00';
    r.calPrivacy=!own;r.calSched=()=>this.openSched(ce===me2?{date:cd}:{date:cd,link:th?th.link:null});
    r.detected=th?this.detect(th).map(d=>({label:d.label,title:d.title,icon:d.kind==='due'?'flag':'event',btn:d.kind==='due'?'Add reminder':'Schedule',onClick:()=>{if(d.kind==='due'){if(th.link&&this.props.addFu){this.props.addFu((th.link.k==='L'?'L:':'C:')+th.link.id,{date:isoAdd(d.date,-2),time:'10:00',type:'Call',purpose:d.title,remarks:'Two days before the deadline · set from Mail'});this.say('Reminder added to the CRM calendar for '+dayLbl(isoAdd(d.date,-2))+'.');}else{this.setState(st=>({localEv:(st.localEv||[]).concat([{date:isoAdd(d.date,-2),time:'10:00',title:d.title,owner:me2,kind:'reminder',local:true}])}));this.say('Reminder added for '+dayLbl(isoAdd(d.date,-2))+'.');}}else this.openSched({date:d.date,time:d.time,title:d.title,dur:60});}})):[];
    r.hasDetected=r.detected.length>0;
    const inlineCtx=r.showCtx;r.showCtx=!!th&&(inlineCtx||s.ctxDrawer);r.ctxScrim=!!th&&!inlineCtx&&s.ctxDrawer;r.closeCtx=()=>this.setState({ctxDrawer:false});
    Object.assign(r,inlineCtx?{cxPos:'static',cxW:'288px',cxZ:'1',cxSh:'none'}:{cxPos:'fixed',cxW:'min(340px,100%)',cxZ:'61',cxSh:'-12px 0 40px rgba(11,22,48,.18)'});
    if(th&&!inlineCtx)r.tActs=r.tActs.concat([{icon:'side_navigation',label:'Details',txt:'',pad:'0',onClick:()=>this.setState({ctxDrawer:true}),bg:'transparent',fg:'#4F5B76',border:'0'}]);
    // contacts drawer
    r.peopleOpen=!!s.people;
    if(s.people){const P=s.people,pq=P.q.trim().toLowerCase();const mt=x=>!pq||(x.n+' '+x.e+' '+(x.co||'')).toLowerCase().includes(pq);
      const lists={recent:this.recent(),crm:this.contacts().map(x=>({n:x.n,e:x.e,co:x.co,rec:{k:x.k,id:x.id,label:x.co}})),team:E.filter(e=>e.k!==me2).map(e=>({n:e.name,e:this.empMail(e.k),co:(e.team?e.team+' · ':'')+e.branch,emp:e.k}))};
      r.pTabs=[['recent','Recent'],['crm','CRM contacts'],['team','Colleagues']].map(([k,l])=>({label:l+' '+lists[k].length,bg:P.tab===k?'#fff':'transparent',fg:P.tab===k?'#0B1630':'#4F5B76',sh:P.tab===k?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>this.setState({people:{...P,tab:k,sel:null}})}));
      r.pq=P.q;r.onPq=e=>this.setState({people:{...P,q:e.target.value}});r.closePeople=()=>this.setState({people:null});
      const all=lists.recent.concat(lists.crm,lists.team);const sel=P.sel?all.find(x=>x.e===P.sel):null;r.isPList=!sel;r.isPD=!!sel;
      r.pRows=lists[P.tab].filter(mt).slice(0,60).map(x=>{const a=hav(x.n);return{n:x.n,e:x.e,co:x.co,ini:ini(x.n),avBg:a[0],avFg:a[1],tag:x.rec?x.rec.id:x.emp?'Team':'',onClick:()=>this.setState({people:{...P,sel:x.e}}),mail:e=>{stop(e);this.setState({people:null});this.compose('new',null,{to:[{n:x.n,e:x.e}],link:x.rec||null});}};});
      r.pEmpty=!r.pRows.length;
      if(sel){const a=hav(sel.n);const convs=T.filter(t=>t.msgs.some(m=>[m.f].concat(m.to||[],m.cc||[]).some(y=>y.e===sel.e))).slice(0,6);const empK=sel.emp;
        r.pd={n:sel.n,e:sel.e,co:sel.co,ini:ini(sel.n),avBg:a[0],avFg:a[1],back:()=>this.setState({people:{...P,sel:null}}),hasRec:!!sel.rec,recTxt:sel.rec?(sel.rec.k==='L'?'Lead ':'Customer ')+sel.rec.id:'',
          mail:()=>{this.setState({people:null});this.compose('new',null,{to:[{n:sel.n,e:sel.e}],link:sel.rec||null});},
          meet:()=>{if(empK){this.setState({people:null});this.openSched({link:null,ext:[]});this.setState(st=>({sched:{...st.sched,att:[me2,empK],title:'Meeting with '+sel.n}}));}else this.openSched({ext:[{n:sel.n,e:sel.e}],link:sel.rec||null,title:'Meeting with '+sel.n+(sel.rec?' · '+sel.rec.label:'')});},
          openRec:()=>{if(!sel.rec)return;this.setState({people:null});if(sel.rec.k==='L'&&this.props.openLead)this.props.openLead(sel.rec.id);else if(sel.rec.k==='C'&&this.props.openCust)this.props.openCust(sel.rec.id);else this.say('Opens '+sel.rec.id+'.');},
          showMail:()=>this.setState({people:null,q:sel.e,box:'me',folder:'inbox',chip:'all',selId:null}),isEmp:!!empK,calView:()=>this.setState({people:null,calEmp:empK}),
          noConvs:!convs.length,convs:convs.map(t=>({subject:t.subject,when:fmtT(t.msgs[t.msgs.length-1].at),folder:t.folder,onClick:()=>this.setState({people:null,box:t.box,folder:t.folder==='inbox'&&!t.link?'inbox':t.folder,selId:t.id,chip:'all',q:''})})),hasConvs:convs.length>0};}
      else r.pd={convs:[]};}
    else{r.pTabs=[];r.pRows=[];r.pd={convs:[]};}
    // scheduler
    r.schedOpen=!!s.sched;
    if(s.sched){const sc=s.sched,setS=p=>this.setState(st=>({sched:{...st.sched,...p}}));const fr2=this.freeSlots(sc.att,sc.date,sc.dur);
      r.sc={title:sc.title,onTitle:e=>setS({title:e.target.value}),date:sc.date,onDate:e=>setS({date:e.target.value,time:''}),dateLbl:dayLbl(sc.date),
        durBtns:[30,45,60,90].map(n=>({label:n+' min',bg:sc.dur===n?'#fff':'transparent',fg:sc.dur===n?'#0B1630':'#4F5B76',sh:sc.dur===n?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>setS({dur:n,time:''})})),
        modeBtns:['Online · Microsoft Teams','At customer site','At our office'].map(m=>({label:m,bg:sc.mode===m?'#EEF3FD':'#fff',fg:sc.mode===m?'#11379E':'#2E3A55',border:sc.mode===m?'#1747C4':'#C9D3E6',onClick:()=>setS({mode:m})})),
        att:sc.att.map(k=>{const e=E.find(x=>x.k===k)||{name:k};return{label:k===me2?'You':e.name,canDel:k!==me2,onDel:()=>setS({att:sc.att.filter(x=>x!==k),time:''})};}),
        addOpts:[{v:'',label:'Add colleague'}].concat(E.filter(e=>!sc.att.includes(e.k)).map(e=>({v:e.k,label:e.name+(e.branch?' · '+e.branch:'')}))),onAdd:e=>{if(e.target.value)setS({att:sc.att.concat([e.target.value]),time:''});},
        ext:sc.ext.map((x,i)=>({label:x.n||x.e,onDel:()=>setS({ext:sc.ext.filter((y,j)=>j!==i)})})),hasExt:sc.ext.length>0,
        hours:[9,10,11,12,13,14,15,16,17].map(h=>({label:h>12?(h-12)+' PM':h+(h===12?' PM':' AM')})),
        rows:sc.att.map(k=>{const e=E.find(x=>x.k===k)||{name:k};const B=this.busy(k,sc.date);const st0=sc.time?tmin(sc.time):-1;
          return{name:k===me2?'You':e.name.split(' ')[0],cells:SLOTS.map(m=>{const b=B.find(x=>m<x.e&&m+30>x.s);const inSel=st0>=0&&m>=st0&&m<st0+sc.dur;const showT=k===me2||role!=='sales';return{bg:inSel?(b?'#C2362B':'#1747C4'):b?'#C9D3E6':'#F5F7FB',title:mtime(m)+(b?' · '+(showT?b.title:'Busy'):' · free'),onClick:()=>setS({time:mtime(m)})};})};}),
        sugg:fr2.slice(0,6).map(m=>({label:mtime(m),bg:sc.time===mtime(m)?'#1747C4':'#fff',fg:sc.time===mtime(m)?'#fff':'#0B1630',border:sc.time===mtime(m)?'#1747C4':'#C9D3E6',onClick:()=>setS({time:mtime(m)})})),hasSugg:fr2.length>0,
        clash:!!sc.time&&!fr2.includes(tmin(sc.time)),summary:sc.time?dayLbl(sc.date)+', '+sc.time+'–'+mtime(tmin(sc.time)+sc.dur)+' · '+(sc.att.length+sc.ext.length)+' people':'Pick a slot on the grid or a suggestion',
        crmTxt:sc.rel?'Adds to the CRM calendar on '+sc.rel.id+' · '+sc.rel.label:'Not linked to a record. Saved to the attendees\' calendars only.',
        book:()=>this.bookMeeting(),close:()=>this.setState({sched:null}),bookLbl:sc.ext.length?'Book and send invite':'Book meeting'};}
    else r.sc={durBtns:[],modeBtns:[],att:[],addOpts:[],ext:[],hours:[],rows:[],sugg:[]};
    r.hasToast=!!s.toast;r.toastTxt=s.toast;r.hasUndo=!!s.undoId;r.undo=()=>{const id=s.undoId;this.upd(id,t=>({...t,folder:'drafts',out:null}));this.setState({toast:'Send cancelled. Moved to Drafts.',undoId:null});};
    return r;
  }

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div data-screen-label="Mail" className={S.s1} style={{'--v0': v?.rootH, '--v1': v?.rootPad}}>

<div className={S.s2}>
<button onClick={v?.sync} title="Sync now" className={S.s3}><span className={S.s4}></span>{v?.syncTxt}<span className={S.s5}>sync</span></button>
<div className={S.s6}></div>
<button onClick={v?.openPeople} title="Contacts" className={S.s7}><span className={S.s8}>contacts</span>Contacts</button><button onClick={v?.openCalendar} title="Calendar" className={S.s7}><span className={S.s8}>calendar_month</span>Calendar</button>
<button onClick={v?.newMail} className={S.s9}><span className={S.s8}>edit_square</span>New email</button>
</div>

<div ref={v?.gridRef} className={S.s10} style={{'--v0': v?.gridFlex, '--v1': v?.cols, '--v2': v?.paneH}}>

{(v?.showRail) ? (<>
<div className={S.s11}>
<div onMouseEnter={v?.railEnter} onMouseLeave={v?.railLeave} onFocus={v?.railFocus} onBlur={v?.railBlur} className={S.s12} style={{'--v0': v?.railW, '--v1': v?.railZ, '--v2': v?.railSh}}>
{(v?.railCompact) ? (<>
<div data-scroll="1" className={S.s13}>
<button onClick={v?.toggleRailPin} title={v?.railPinTitle} className={S.s14}><span className={S.s15}>left_panel_open</span></button>
{(v?.boxes || []).map((b, $index) => (<React.Fragment key={$index}>
<div className={S.s16}>
<button onClick={b?.onPick} title={b?.label} className={S.s17} style={{'--v0': b?.ibg, '--v1': b?.ifg, '--v2': b?.ring}}><span className={S.s18}>{b?.icon}</span><span className={S.s19} style={{'--v0': b?.uDisp}}>{b?.unread}</span></button>
{(b?.active) ? (<>{(b?.folders || []).map((f, $index) => (<React.Fragment key={$index}><button onClick={f?.onClick} title={f?.label} className={S.s20} style={{'--v0': f?.bg, '--v1': f?.fg}}><span className={S.s21} style={{'--v0': `'FILL' ${f?.fill ?? ''}`}}>{f?.icon}</span><span className={S.s22} style={{'--v0': f?.cBg, '--v1': f?.cDisp}}></span></button></React.Fragment>))}</>) : null}
</div>
</React.Fragment>))}
</div>
</>) : null}
{(v?.railFull) ? (<>
<nav data-scroll="1" className={S.s23} style={{'--v0': v?.railMinW}}>
<div className={S.s24}>{(v?.showRailPin) ? (<><button onClick={v?.toggleRailPin} title={v?.railPinTitle} className={S.s25}><span className={S.s26}>{v?.railPinIcon}</span></button></>) : null}</div>
{(v?.boxes || []).map((b, $index) => (<React.Fragment key={$index}>
<div className={S.s27}>
<button onClick={b?.onToggle} className={S.s28}>
<span className={S.s29} style={{'--v0': b?.ibg, '--v1': b?.ifg}}><span className={S.s8}>{b?.icon}</span></span>
<span className={S.s30}><span className={S.s31}>{b?.label}</span><span className={S.s32}>{b?.addr}</span></span>
<span className={S.s33}>{b?.chev}</span>
</button>
{(b?.open) ? (<>
{(b?.folders || []).map((f, $index) => (<React.Fragment key={$index}><button onClick={f?.onClick} className={S.s34} style={{'--v0': f?.bg, '--v1': f?.fg, '--v2': f?.w}}><span className={S.s21} style={{'--v0': `'FILL' ${f?.fill ?? ''}`}}>{f?.icon}</span><span className={S.s35}>{f?.label}</span><span className={S.s36} style={{'--v0': f?.cBg, '--v1': f?.cFg, '--v2': f?.cDisp}}>{f?.count}</span></button></React.Fragment>))}
</>) : null}
</div>
</React.Fragment>))}
<div className={S.s37}>
<div className={S.s38}><span className={S.s39}>Quick contacts</span><button onClick={v?.openPeople} className={S.s40}>All</button></div>
{(v?.quick || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s41}><span className={S.s42} style={{'--v0': c?.avBg, '--v1': c?.avFg}}>{c?.ini}</span><span className={S.s43}><span className={S.s44}>{c?.n}</span><span className={S.s32}>{c?.co}</span></span></button></React.Fragment>))}
</div>
<div className={S.s45}>
<span className={S.s46}><span className={S.s47}>verified_user</span>{v?.provider}</span>
<span>Mail stays in your company mailbox. Prowess CRM keeps a linked copy for the record timeline, retained for 7 years.</span>
</div>
</nav>
</>) : null}
</div>
</div>
</>) : null}

{(v?.showList) ? (<>
<div className={S.s11}>
<div onMouseEnter={v?.listEnter} onMouseLeave={v?.listLeave} onFocus={v?.listFocus} onBlur={v?.listBlur} className={S.s48} style={{'--v0': v?.listW, '--v1': v?.listZ, '--v2': v?.listSh}}>
{(v?.listCompact) ? (<>
<div className={S.s49}>
<button onClick={v?.togglePin} title={v?.pinTitle} className={S.s50}><span className={S.s15}>left_panel_open</span></button>
<span className={S.s51}>{v?.unreadShort}</span>
</div>
<div data-scroll="1" className={S.s52}>
{(v?.rows || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onOpen} title={r?.subject} className={S.s53} style={{'--v0': r?.bg}}><span className={S.s54} style={{'--v0': r?.avBg, '--v1': r?.avFg, '--v2': r?.cRing}}>{r?.ini}</span><span className={S.s55} style={{'--v0': r?.dot}}></span></button></React.Fragment>))}
</div>
</>) : null}
{(v?.listFull) ? (<>
<div className={S.s56} style={{'--v0': v?.listMinW}}>
<div className={S.s57}>
{(v?.showFolderSelect) ? (<><select value={v?.folderKey} onChange={v?.onFolderSelect} className={S.s58}>{(v?.folderOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></>) : null}
<div className={S.s59}><button onClick={v?.toggleAll} aria-label="Select all" className={S.s60} style={{'--v0': v?.allFg}}><span className={S.s15}>{v?.allIcon}</span></button><span className={S.s61}>{v?.listTitle}</span><span className={S.s62}>{v?.listCount}</span>{(v?.showPin) ? (<><button onClick={v?.togglePin} title={v?.pinTitle} className={S.s63}><span className={S.s26}>{v?.pinIcon}</span></button></>) : null}</div>
<div className={S.s64}><span className={S.s65}>search</span><input value={v?.q} onChange={v?.onQ} placeholder="Search mail, company or record ID" className={S.s66} /></div>
<div className={S.s67}>{(v?.chips || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s68} style={{'--v0': `1px solid ${c?.border ?? ''}`, '--v1': c?.bg, '--v2': c?.fg}}>{c?.label}</button></React.Fragment>))}</div>
</div>
{(v?.hasChecked) ? (<>
<div className={S.s69}>
<span className={S.s70}>{v?.checkedTxt}</span>
{(v?.bulk || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} title={a?.label} className={S.s71}><span className={S.s8}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}
</div>
</>) : null}
<div data-scroll="1" className={S.s72}>
{(v?.rows || []).map((r, $index) => (<React.Fragment key={$index}>
<div onClick={r?.onOpen} className={S.s73} style={{'--v0': r?.bg, '--v1': r?.bar}}>
<button onClick={r?.onCheck} aria-label="Select" className={S.s74} style={{'--v0': r?.chkFg}}><span className={S.s18}>{r?.chkIcon}</span></button>
<span className={S.s75} style={{'--v0': r?.avBg, '--v1': r?.avFg}}>{r?.ini}</span>
<div className={S.s76}>
<div className={S.s77}><span className={S.s78} style={{'--v0': r?.w}}>{r?.who}</span><span className={S.s79} style={{'--v0': r?.timeFg, '--v1': r?.w}}>{r?.time}</span></div>
<span className={S.s80} style={{'--v0': r?.w}}>{r?.subject}</span>
<span className={S.s81}>{r?.snippet}</span>
{(r?.hasTags) ? (<><div className={S.s82}>{(r?.tags || []).map((t, $index) => (<React.Fragment key={$index}><span className={S.s83} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s84}>{t?.icon}</span>{t?.t}</span></React.Fragment>))}</div></>) : null}
</div>
</div>
</React.Fragment>))}
{(v?.listEmpty) ? (<><div className={S.s85}><span className={S.s86}>{v?.emptyIcon}</span><span className={S.s87}>{v?.emptyTitle}</span><span className={S.s88}>{v?.emptySub}</span></div></>) : null}
</div>
</div>
</>) : null}
</div>
</div>
</>) : null}

{(v?.showRead) ? (<>
<div className={S.s89}>
{(v?.hasThread) ? (<>
<div data-scroll="1" className={S.s90}>
<div className={S.s91}>
<div className={S.s92}>
{(v?.showBack) ? (<><button onClick={v?.back} className={S.s93}><span className={S.s26}>arrow_back</span>Back</button></>) : null}
{(v?.tActs || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} title={a?.label} aria-label={a?.label} className={S.s94} style={{'--v0': a?.border, '--v1': a?.bg, '--v2': a?.fg, '--v3': a?.pad}}><span className={S.s95}>{a?.icon}</span>{a?.txt}</button></React.Fragment>))}
</div>
<h2 className={S.s96}>{v?.th?.subject}</h2>
{(v?.th?.hasTags) ? (<><div className={S.s97}>{(v?.th?.tags || []).map((t, $index) => (<React.Fragment key={$index}><span className={S.s98} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s47}>{t?.icon}</span>{t?.t}</span></React.Fragment>))}</div></>) : null}
</div>
{(v?.th?.hasBanner) ? (<><div className={S.s99} style={{'--v0': v?.th?.banBg, '--v1': v?.th?.banFg}}><span className={S.s15}>{v?.th?.banIcon}</span><span className={S.s100}>{v?.th?.banTxt}</span>{(v?.th?.banActs || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s101} style={{'--v0': a?.bg, '--v1': a?.fg}}>{a?.label}</button></React.Fragment>))}</div></>) : null}
<div className={S.s102}>
{(v?.msgs || []).map((m, $index) => (<React.Fragment key={$index}>
<div className={S.s103} style={{'--v0': m?.bg}}>
<div onClick={m?.onToggle} className={S.s104}>
<span className={S.s75} style={{'--v0': m?.avBg, '--v1': m?.avFg}}>{m?.ini}</span>
<div className={S.s105}><div className={S.s106}><span className={S.s87}>{m?.from}</span><span className={S.s107}>{m?.fromE}</span></div><span className={S.s108}>{m?.toLine}</span></div>
<span className={S.s62}>{m?.at}</span>
</div>
{(m?.open) ? (<>
<div className={S.s109}>
<div className={S.s110}>{m?.body}</div>
{(m?.hasAtt) ? (<><div className={S.s111}>{(m?.atts || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s112}><span className={S.s113} style={{'--v0': a?.bg, '--v1': a?.fg}}>{a?.ext}</span><span className={S.s114}><span className={S.s115}>{a?.n}</span><span className={S.s116}>{a?.size}</span></span></button></React.Fragment>))}</div></>) : null}
{(m?.hasTrack) ? (<><span className={S.s117} style={{'--v0': m?.trackFg}}><span className={S.s5}>{m?.trackIcon}</span>{m?.track}</span></>) : null}
</div>
</>) : null}
{(m?.closed) ? (<><span className={S.s118}>{m?.snip}</span></>) : null}
</div>
</React.Fragment>))}
{(v?.showQuick) ? (<>
<div className={S.s119}>
<div className={S.s97}>{(v?.smart || []).map((x, $index) => (<React.Fragment key={$index}><button onClick={x?.onClick} className={S.s120}><span className={S.s121}>auto_awesome</span>{x?.t}</button></React.Fragment>))}</div>
<div className={S.s111}>
<button onClick={v?.reply} className={S.s122}><span className={S.s26}>reply</span>Reply</button>
<button onClick={v?.replyAll} className={S.s122}><span className={S.s26}>reply_all</span>Reply all</button>
<button onClick={v?.forward} className={S.s122}><span className={S.s26}>forward</span>Forward</button>
<button onClick={v?.schedFromThread} className={S.s122}><span className={S.s26}>event</span>Schedule meeting</button>
</div>
</div>
</>) : null}
{(v?.showInline) ? (<>
<div className={S.s123}>
<div className={S.s124}>
<div className={S.s125}>{(v?.cp?.modeBtns || []).map((m, $index) => (<React.Fragment key={$index}><button onClick={m?.onClick} className={S.s126} style={{'--v0': m?.bg, '--v1': m?.fg, '--v2': m?.sh}}><span className={S.s5}>{m?.icon}</span>{m?.label}</button></React.Fragment>))}</div>
<select value={v?.cp?.from} onChange={v?.cp?.onFrom} className={S.s127}>{(v?.cp?.fromOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>From: {o?.label}</option></React.Fragment>))}</select>
<button onClick={v?.cp?.popOut} title="Open in a larger window" className={S.s128}><span className={S.s26}>open_in_full</span></button>
<button onClick={v?.cp?.discard} title="Discard" className={S.s129}><span className={S.s26}>delete</span></button>
</div>
{(v?.cp?.rcpt || []).map((rc, $index) => (<React.Fragment key={$index}>
<div className={S.s130}>
<span className={S.s131}>{rc?.label}</span>
<div className={S.s132}>
{(rc?.chips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s133} style={{'--v0': c?.bg, '--v1': c?.fg}}>{c?.label}<button onClick={c?.onDel} aria-label="Remove" className={S.s134}><span className={S.s47}>close</span></button></span></React.Fragment>))}
<input value={rc?.q} onChange={rc?.onQ} onKeyDown={rc?.onKey} onBlur={rc?.onBlur} placeholder={rc?.ph} className={S.s135} />
</div>
{(rc?.showCcBtn) ? (<><button onClick={v?.cp?.showCc} className={S.s136}>Cc / Bcc</button></>) : null}
{(rc?.hasSug) ? (<><div className={S.s137}>{(rc?.sug || []).map((s, $index) => (<React.Fragment key={$index}><button onMouseDown={s?.onPick} className={S.s138}><span className={S.s139}>{s?.ini}</span><span className={S.s43}><span className={S.s140}>{s?.n}</span><span className={S.s81}>{s?.e} · {s?.co}</span></span><span className={S.s141}>{s?.id}</span></button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
<div className={S.s142}><span className={S.s143}>Subject</span><input value={v?.cp?.subject} onChange={v?.cp?.onSubject} className={S.s144} /></div>
<div className={S.s145}>
<select value={v?.cp?.tpl} onChange={v?.cp?.onTpl} className={S.s146}>{(v?.cp?.tplOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
{(v?.cp?.merge || []).map((mf, $index) => (<React.Fragment key={$index}><button onClick={mf?.onClick} title="Insert at cursor" className={S.s147}>{mf?.label}</button></React.Fragment>))}
<button onClick={v?.cp?.avail} className={S.s148}><span className={S.s47}>event_available</span>My free slots</button>
<button onClick={v?.cp?.meet} className={S.s148}><span className={S.s47}>groups</span>Meeting</button>
</div>
<textarea ref={v?.bodyRef} value={v?.cp?.body} onChange={v?.cp?.onBody} placeholder="Write your reply" rows="7" className={S.s149}></textarea>
{(v?.cp?.hasQuote) ? (<><div className={S.s150}><button onClick={v?.cp?.toggleQuote} className={S.s151}><span className={S.s5}>more_horiz</span>{v?.cp?.quoteLbl}</button>{(v?.cp?.showQuote) ? (<><div className={S.s152}>{v?.cp?.quote}</div></>) : null}</div></>) : null}
{(v?.cp?.hasSig) ? (<><div className={S.s153}>{v?.cp?.sig}</div></>) : null}
{(v?.cp?.hasAtt) ? (<><div className={S.s154}>{(v?.cp?.atts || []).map((a, $index) => (<React.Fragment key={$index}><span className={S.s155}><span className={S.s156}>description</span>{a?.n}<span className={S.s157}>{a?.size}</span><button onClick={a?.onDel} aria-label="Remove" className={S.s158}><span className={S.s5}>close</span></button></span></React.Fragment>))}</div></>) : null}
{(v?.cp?.attMenu) ? (<><div className={S.s159}>
<button onClick={v?.cp?.fromDevice} className={S.s160}><span className={S.s26}>upload_file</span>Upload from this device</button>
<span className={S.s161}>CRM documents</span>
{(v?.cp?.docs || []).map((d, $index) => (<React.Fragment key={$index}><button onClick={d?.onClick} className={S.s162}><span className={S.s163}>description</span><span className={S.s6}>{d?.n}</span><span className={S.s116}>{d?.size}</span></button></React.Fragment>))}
</div></>) : null}
{(v?.cp?.hasWarn) ? (<><div className={S.s164}><span className={S.s26}>{v?.cp?.warnIcon}</span>{v?.cp?.warn}</div></>) : null}
<div className={S.s165}>
<span className={S.s166} style={{'--v0': v?.cp?.linkBg, '--v1': v?.cp?.linkFg}}><span className={S.s47}>link</span>{v?.cp?.linkTxt}</span>
{(v?.cp?.canFu) ? (<><div className={S.s167}><button onClick={v?.cp?.toggleFu} className={S.s168} style={{'--v0': v?.cp?.fuFg}}><span className={S.s26}>{v?.cp?.fuIcon}</span>Follow up if no reply in</button><select value={v?.cp?.fuDays} onChange={v?.cp?.onFuDays} className={S.s169}>{(v?.cp?.fuOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></div></>) : null}
<div className={S.s6}></div>
{(v?.cp?.opts || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} title={o?.title} className={S.s170} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}><span className={S.s5}>{o?.icon}</span>{o?.label}</button></React.Fragment>))}
{(v?.cp?.showSched) ? (<><input type="datetime-local" value={v?.cp?.at} onChange={v?.cp?.onAt} className={S.s171} /></>) : null}
<button onClick={v?.cp?.send} className={S.s172}><span className={S.s8}>{v?.cp?.sendIcon}</span>{v?.cp?.sendLabel}</button>
</div>
</div>
</>) : null}
</div>
</div>
{(v?.showCtx) ? (<>
{(v?.ctxScrim) ? (<><div onClick={v?.closeCtx} className={S.s173}></div></>) : null}
<aside data-scroll="1" className={S.s174} style={{'--v0': v?.cxPos, '--v1': v?.cxZ, '--v2': v?.cxSh, '--v3': v?.cxW}}>
<div className={S.s175}><span className={S.s39}>CRM record</span>{(v?.ctxScrim) ? (<><button onClick={v?.closeCtx} aria-label="Close" className={S.s176}><span className={S.s18}>close</span></button></>) : null}</div>
{(v?.ctx?.linked) ? (<>
<div className={S.s177}>
<div className={S.s178}><span className={S.s179}><span className={S.s18}>{v?.ctx?.icon}</span></span><div className={S.s180}><span className={S.s181}>{v?.ctx?.kind} · <span className={S.s182}>{v?.ctx?.id}</span></span><span className={S.s183}>{v?.ctx?.name}</span></div></div>
<div className={S.s184}>{(v?.ctx?.facts || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s185}><span className={S.s186}>{x?.k}</span><span className={S.s187}>{x?.v}</span></div></React.Fragment>))}</div>
<button onClick={v?.ctx?.open} className={S.s188}>{v?.ctx?.openLabel}<span className={S.s5}>open_in_new</span></button>
<div className={S.s189}>
<button onClick={v?.ctx?.fu} className={S.s190}><span className={S.s5}>event_upcoming</span>Follow-up</button>
<button onClick={v?.ctx?.act} className={S.s190}><span className={S.s5}>add_task</span>Activity</button>
</div>
<span className={S.s191}><span className={S.s192}>check_circle</span>{v?.ctx?.logged}</span>
<button onClick={v?.unlink} className={S.s193}>Unlink</button>
</div>
</>) : null}
{(v?.ctx?.unlinked) ? (<>
<div className={S.s194}>
<span className={S.s195}>Not linked</span>
<span className={S.s196}>{v?.ctx?.why}</span>
<button onClick={v?.ctx?.createLead} className={S.s197}><span className={S.s8}>person_add</span>Create lead from email</button>
<button onClick={v?.openLink} className={S.s198}><span className={S.s8}>link</span>Link to existing record</button>
</div>
</>) : null}
<span className={S.s199}>Contact</span>
<div className={S.s200}>
<div className={S.s178}><span className={S.s201} style={{'--v0': v?.ctx?.cAvBg, '--v1': v?.ctx?.cAvFg}}>{v?.ctx?.cIni}</span><div className={S.s180}><span className={S.s195}>{v?.ctx?.cName}</span><span className={S.s108}>{v?.ctx?.cEmail}</span></div></div>
<span className={S.s202}>{v?.ctx?.cCompany}</span>
</div>
{(v?.ctx?.hasAssign) ? (<><span className={S.s199}>Assigned to</span><div className={S.s203}><span className={S.s204}>assignment_ind</span>{v?.ctx?.assignee}</div></>) : null}
{(v?.hasDetected) ? (<><span className={S.s199}>Found in this email</span>
{(v?.detected || []).map((d, $index) => (<React.Fragment key={$index}><div className={S.s205}><span className={S.s206}><span className={S.s8}>{d?.icon}</span></span><div className={S.s180}><span className={S.s207}>{d?.label}</span><span className={S.s32}>{d?.title}</span></div><button onClick={d?.onClick} className={S.s208}>{d?.btn}</button></div></React.Fragment>))}</>) : null}
<span className={S.s199}>Calendar</span>
<div className={S.s209}>
<select value={v?.calEmp} onChange={v?.onCalEmp} className={S.s210}>{(v?.calEmpOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<div className={S.s211}><button onClick={v?.prevDay} aria-label="Previous day" className={S.s212}><span className={S.s26}>chevron_left</span></button><span className={S.s213}>{v?.calDayLbl}</span><button onClick={v?.nextDay} aria-label="Next day" className={S.s212}><span className={S.s26}>chevron_right</span></button></div>
{(v?.agenda || []).map((e, $index) => (<React.Fragment key={$index}><div className={S.s214}><span className={S.s215}>{e?.time}</span><span className={S.s216} style={{'--v0': e?.bg, '--v1': e?.fg}}><span className={S.s192}>{e?.icon}</span>{e?.title}</span></div></React.Fragment>))}
{(v?.agEmpty) ? (<><span className={S.s107}>Nothing scheduled.</span></>) : null}
<span className={S.s217}>{v?.calFree}</span>
{(v?.calPrivacy) ? (<><span className={S.s116}>Colleagues' event details are private. You see free and busy only.</span></>) : null}
<div className={S.s189}><button onClick={v?.calSched} className={S.s218}>Schedule</button><button onClick={v?.openCalendar} className={S.s219}>Full calendar</button></div>
</div>
</aside>
</>) : null}
</>) : null}
{(v?.noThread) ? (<><div className={S.s220}><span className={S.s221}>mail</span><span className={S.s87}>Select an email to read</span><span className={S.s222}>{v?.unreadSummary}</span></div></>) : null}
</div>
</>) : null}
</div>

{(v?.linkOpen) ? (<>
<div onClick={v?.closeLink} className={S.s223}>
<div onClick={v?.stop} className={S.s224}>
<div className={S.s225}><span className={S.s226}>{v?.linkTitle}</span>
<div className={S.s64}><span className={S.s227}>search</span><input value={v?.linkQ} onChange={v?.onLinkQ} placeholder="Search leads and customers" className={S.s228} /></div></div>
<div data-scroll="1" className={S.s229}>
{(v?.linkRows || []).map((x, $index) => (<React.Fragment key={$index}><button onClick={x?.onClick} className={S.s230}><span className={S.s231}>{x?.icon}</span><span className={S.s180}><span className={S.s195}>{x?.name}</span><span className={S.s107}>{x?.sub}</span></span><span className={S.s141}>{x?.id}</span></button></React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.composeOpen) ? (<>
<div className={S.s223}>
<div className={S.s232}>
<div className={S.s233}><span className={S.s234}>{v?.cp?.title}</span><button onClick={v?.cp?.saveDraft} className={S.s235}>Save draft</button><button onClick={v?.cp?.close} aria-label="Close" className={S.s236}><span className={S.s15}>close</span></button></div>
<div data-scroll="1" className={S.s237}>
<div className={S.s238}><span className={S.s239}>From</span><select value={v?.cp?.from} onChange={v?.cp?.onFrom} className={S.s240}>{(v?.cp?.fromOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></div>
{(v?.cp?.rcpt || []).map((rc, $index) => (<React.Fragment key={$index}>
<div className={S.s241}>
<span className={S.s242}>{rc?.label}</span>
<div className={S.s132}>
{(rc?.chips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s133} style={{'--v0': c?.bg, '--v1': c?.fg}}>{c?.label}<button onClick={c?.onDel} aria-label="Remove" className={S.s134}><span className={S.s47}>close</span></button></span></React.Fragment>))}
<input value={rc?.q} onChange={rc?.onQ} onKeyDown={rc?.onKey} onBlur={rc?.onBlur} placeholder={rc?.ph} className={S.s243} />
</div>
{(rc?.showCcBtn) ? (<><button onClick={v?.cp?.showCc} className={S.s244}>Cc / Bcc</button></>) : null}
{(rc?.hasSug) ? (<><div className={S.s245}>{(rc?.sug || []).map((s, $index) => (<React.Fragment key={$index}><button onMouseDown={s?.onPick} className={S.s138}><span className={S.s139}>{s?.ini}</span><span className={S.s43}><span className={S.s140}>{s?.n}</span><span className={S.s81}>{s?.e} · {s?.co}</span></span><span className={S.s141}>{s?.id}</span></button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
<div className={S.s246}><span className={S.s239}>Subject</span><input value={v?.cp?.subject} onChange={v?.cp?.onSubject} placeholder="Subject" className={S.s247} /></div>
<div className={S.s248}>
<select value={v?.cp?.tpl} onChange={v?.cp?.onTpl} className={S.s249}>{(v?.cp?.tplOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<span className={S.s250}>Insert:</span><button onClick={v?.cp?.avail} className={S.s251}>My free slots</button><button onClick={v?.cp?.meet} className={S.s251}>Meeting</button>
{(v?.cp?.merge || []).map((mf, $index) => (<React.Fragment key={$index}><button onClick={mf?.onClick} className={S.s252}>{mf?.label}</button></React.Fragment>))}
</div>
<textarea ref={v?.bodyRef} value={v?.cp?.body} onChange={v?.cp?.onBody} placeholder="Write your message" className={S.s253}></textarea>
{(v?.cp?.hasQuote) ? (<><div className={S.s150}><button onClick={v?.cp?.toggleQuote} className={S.s151}><span className={S.s5}>more_horiz</span>{v?.cp?.quoteLbl}</button>{(v?.cp?.showQuote) ? (<><div className={S.s152}>{v?.cp?.quote}</div></>) : null}</div></>) : null}
{(v?.cp?.hasSig) ? (<><div className={S.s254}>{v?.cp?.sig}</div></>) : null}
{(v?.cp?.hasAtt) ? (<><div className={S.s255}>{(v?.cp?.atts || []).map((a, $index) => (<React.Fragment key={$index}><span className={S.s256}><span className={S.s156}>picture_as_pdf</span>{a?.n}<span className={S.s157}>{a?.size}</span><button onClick={a?.onDel} aria-label="Remove" className={S.s158}><span className={S.s5}>close</span></button></span></React.Fragment>))}</div></>) : null}
{(v?.cp?.attMenu) ? (<><div className={S.s159}>
<button onClick={v?.cp?.fromDevice} className={S.s160}><span className={S.s26}>upload_file</span>Upload from this device</button>
<span className={S.s161}>CRM documents</span>
{(v?.cp?.docs || []).map((d, $index) => (<React.Fragment key={$index}><button onClick={d?.onClick} className={S.s162}><span className={S.s163}>description</span><span className={S.s6}>{d?.n}</span><span className={S.s116}>{d?.size}</span></button></React.Fragment>))}
</div></>) : null}
{(v?.cp?.hasWarn) ? (<><div className={S.s257}><span className={S.s26}>{v?.cp?.warnIcon}</span>{v?.cp?.warn}</div></>) : null}
</div>
<div className={S.s258}>
<div className={S.s259}>
<span className={S.s260} style={{'--v0': v?.cp?.linkBg, '--v1': v?.cp?.linkFg}}><span className={S.s5}>link</span>{v?.cp?.linkTxt}</span>{(v?.cp?.canFu) ? (<><div className={S.s167}><button onClick={v?.cp?.toggleFu} className={S.s168} style={{'--v0': v?.cp?.fuFg}}><span className={S.s26}>{v?.cp?.fuIcon}</span>Follow up if no reply in</button><select value={v?.cp?.fuDays} onChange={v?.cp?.onFuDays} className={S.s169}>{(v?.cp?.fuOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select></div></>) : null}
{(v?.cp?.opts || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} title={o?.title} className={S.s261} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}><span className={S.s5}>{o?.icon}</span>{o?.label}</button></React.Fragment>))}
</div>
{(v?.cp?.showSched) ? (<><input type="datetime-local" value={v?.cp?.at} onChange={v?.cp?.onAt} className={S.s262} /></>) : null}
<button onClick={v?.cp?.send} className={S.s263}><span className={S.s26}>{v?.cp?.sendIcon}</span>{v?.cp?.sendLabel}</button>
</div>
</div>
</div>
</>) : null}

<input type="file" multiple={true} ref={v?.fileRef} onChange={v?.onFiles} className={S.s264} />

{(v?.peopleOpen) ? (<>
<div onClick={v?.closePeople} className={S.s265}></div>
<aside className={S.s266}>
<div className={S.s267}>
<div className={S.s59}><span className={S.s268}>Contacts</span><button onClick={v?.closePeople} aria-label="Close" className={S.s236}><span className={S.s15}>close</span></button></div>
{(v?.isPList) ? (<>
<div className={S.s269}>
<div className={S.s125}>{(v?.pTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s270} style={{'--v0': t?.bg, '--v1': t?.fg, '--v2': t?.sh}}>{t?.label}</button></React.Fragment>))}</div>
<div className={S.s64}><span className={S.s65}>search</span><input value={v?.pq} onChange={v?.onPq} placeholder="Search name, company or email" className={S.s271} /></div>
</div>
</>) : null}
</div>
{(v?.isPList) ? (<>
<div data-scroll="1" className={S.s272}>
{(v?.pRows || []).map((p, $index) => (<React.Fragment key={$index}><div onClick={p?.onClick} className={S.s273}>
<span className={S.s274} style={{'--v0': p?.avBg, '--v1': p?.avFg}}>{p?.ini}</span>
<div className={S.s180}><span className={S.s31}>{p?.n}</span><span className={S.s81}>{p?.co}</span></div>
<span className={S.s141}>{p?.tag}</span>
<button onClick={p?.mail} aria-label="Email" className={S.s275}><span className={S.s8}>mail</span></button>
</div></React.Fragment>))}
{(v?.pEmpty) ? (<><span className={S.s276}>No contacts match.</span></>) : null}
</div>
</>) : null}
{(v?.isPD) ? (<>
<div data-scroll="1" className={S.s277}>
<button onClick={v?.pd?.back} className={S.s278}><span className={S.s26}>arrow_back</span>All contacts</button>
<div className={S.s279}><span className={S.s280} style={{'--v0': v?.pd?.avBg, '--v1': v?.pd?.avFg}}>{v?.pd?.ini}</span><div className={S.s105}><span className={S.s226}>{v?.pd?.n}</span><span className={S.s281}>{v?.pd?.co}</span><span className={S.s282}>{v?.pd?.e}</span></div></div>
<div className={S.s283}>
<button onClick={v?.pd?.mail} className={S.s284}><span className={S.s8}>mail</span>Email</button>
<button onClick={v?.pd?.meet} className={S.s285}><span className={S.s8}>event</span>Meeting</button>
<button onClick={v?.pd?.showMail} className={S.s285}><span className={S.s8}>forum</span>All emails</button>
{(v?.pd?.hasRec) ? (<><button onClick={v?.pd?.openRec} className={S.s285}><span className={S.s8}>open_in_new</span>{v?.pd?.recTxt}</button></>) : null}
{(v?.pd?.isEmp) ? (<><button onClick={v?.pd?.calView} className={S.s285}><span className={S.s8}>calendar_month</span>View calendar</button></>) : null}
</div>
<span className={S.s39}>Recent conversations</span>
{(v?.pd?.convs || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s286}><span className={S.s287}>{c?.subject}</span><span className={S.s288}>{c?.when}</span></button></React.Fragment>))}
{(v?.pd?.noConvs) ? (<><span className={S.s222}>No emails with this contact yet.</span></>) : null}
</div>
</>) : null}
</aside>
</>) : null}

{(v?.schedOpen) ? (<>
<div className={S.s289}>
<div className={S.s290}>
<div className={S.s291}><span className={S.s292}>event</span><span className={S.s268}>Schedule meeting</span><button onClick={v?.sc?.close} aria-label="Close" className={S.s236}><span className={S.s15}>close</span></button></div>
<div data-scroll="1" className={S.s293}>
<input value={v?.sc?.title} onChange={v?.sc?.onTitle} placeholder="Meeting title" className={S.s294} />
<div className={S.s295}>
<input type="date" value={v?.sc?.date} onChange={v?.sc?.onDate} className={S.s262} />
<div className={S.s125}>{(v?.sc?.durBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s296} style={{'--v0': b?.bg, '--v1': b?.fg, '--v2': b?.sh}}>{b?.label}</button></React.Fragment>))}</div>
<div className={S.s97}>{(v?.sc?.modeBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s297} style={{'--v0': `1px solid ${b?.border ?? ''}`, '--v1': b?.bg, '--v2': b?.fg}}>{b?.label}</button></React.Fragment>))}</div>
</div>
<div className={S.s298}>
<span className={S.s299}>Attendees</span>
<div className={S.s300}>
{(v?.sc?.att || []).map((a, $index) => (<React.Fragment key={$index}><span className={S.s301}><span className={S.s47}>badge</span>{a?.label}{(a?.canDel) ? (<><button onClick={a?.onDel} aria-label="Remove" className={S.s134}><span className={S.s47}>close</span></button></>) : null}</span></React.Fragment>))}
{(v?.sc?.ext || []).map((a, $index) => (<React.Fragment key={$index}><span className={S.s302}><span className={S.s47}>person</span>{a?.label}<button onClick={a?.onDel} aria-label="Remove" className={S.s134}><span className={S.s47}>close</span></button></span></React.Fragment>))}
<select value="" onChange={v?.sc?.onAdd} className={S.s303}>{(v?.sc?.addOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
</div>
</div>
<div className={S.s304}>
<div className={S.s305}><span className={S.s207}>Team availability · {v?.sc?.dateLbl}</span><span className={S.s306}><span className={S.s211}><span className={S.s307}></span>Busy</span><span className={S.s211}><span className={S.s308}></span>Selected</span><span className={S.s211}><span className={S.s309}></span>Clash</span></span></div>
<div className={S.s310}>
<div className={S.s311}><span></span>{(v?.sc?.hours || []).map((h, $index) => (<React.Fragment key={$index}><span>{h?.label}</span></React.Fragment>))}</div>
{(v?.sc?.rows || []).map((row, $index) => (<React.Fragment key={$index}><div className={S.s312}><span className={S.s313}>{row?.name}</span>{(row?.cells || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} title={c?.title} className={S.s314} style={{'--v0': c?.bg}}></button></React.Fragment>))}</div></React.Fragment>))}
</div>
</div>
<div className={S.s298}>
<span className={S.s299}>Times when everyone is free</span>
<div className={S.s97}>{(v?.sc?.sugg || []).map((g, $index) => (<React.Fragment key={$index}><button onClick={g?.onClick} className={S.s315} style={{'--v0': `1px solid ${g?.border ?? ''}`, '--v1': g?.bg, '--v2': g?.fg}}>{g?.label}</button></React.Fragment>))}</div>
{(v?.sc?.clash) ? (<><span className={S.s316}>Someone is busy at this time. Pick a suggested slot to avoid a clash.</span></>) : null}
</div>
</div>
<div className={S.s317}>
<div className={S.s318}><span className={S.s195}>{v?.sc?.summary}</span><span className={S.s202}>{v?.sc?.crmTxt}</span></div>
<button onClick={v?.sc?.close} className={S.s319}>Cancel</button>
<button onClick={v?.sc?.book} className={S.s320}><span className={S.s26}>event_available</span>{v?.sc?.bookLbl}</button>
</div>
</div>
</div>
</>) : null}

{(v?.hasToast) ? (<><div className={S.s321}>{v?.toastTxt}{(v?.hasUndo) ? (<><button onClick={v?.undo} className={S.s322}>Undo</button></>) : null}</div></>) : null}
</div>
</>
    );
  }
}

export default MailCenter;
