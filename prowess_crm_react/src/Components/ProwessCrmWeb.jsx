import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL, setUnauthorizedHandler } from '../api';
import S from '../Style/ProwessCrmWeb.module.css';
import './i18n.js';
import Reports from './Reports.jsx';
import AdminSettings from './AdminSettings.jsx';
import MailCenter from './MailCenter.jsx';
import LeadFormBuilder from './LeadFormBuilder.jsx';
import IndustryModules from './IndustryModules.jsx';


const LS='prowess.crm.web.v1';
const H=React.createElement;
function mark(size,bg,fg){return H('svg',{width:size,height:size,viewBox:'0 0 40 40',style:{display:'block',flexShrink:0}},H('rect',{width:40,height:40,rx:11,fill:bg}),H('rect',{x:11,y:9,width:5.5,height:22,rx:1.5,fill:fg}),H('circle',{cx:20.5,cy:16.5,r:6,fill:'none',stroke:fg,strokeWidth:5}));}
const inr=v=>v>=1e7?'₹'+(v/1e7).toFixed(2)+' Cr':v>=1e5?'₹'+(v/1e5).toFixed(1)+' L':'₹'+Math.round(v).toLocaleString('en-IN');
const num=v=>Math.round(v).toLocaleString('en-IN');
const R=v=>Math.max(0,Math.round(v));
const USERS={
  sales:{name:'Arjun Mehta',initials:'AM',role:'Salesperson',designation:'Senior Sales Executive',empId:'SIS-1042',email:'arjun.mehta@sahyadri-ind.in',phone:'+91 98220 41736',reportsTo:'Priya Raghavan',branch:'Pune HQ',dept:'Sales – Industrial Products',territory:'Pune & Nashik',scope:'My pipeline',owners:['AM'],companies:['sis']},
  manager:{name:'Priya Raghavan',initials:'PR',role:'Sales manager',designation:'Regional Sales Manager',empId:'SIS-0318',email:'priya.raghavan@sahyadri-ind.in',phone:'+91 98450 22914',reportsTo:'Vikram Shah',branch:'Pune HQ',dept:'Sales – West Region',territory:'Maharashtra, Gujarat & Goa',scope:'West team · 4 reps',owners:['AM','NK','RD','SS'],companies:['sis']},
  director:{name:'Vikram Shah',initials:'VS',role:'Management',designation:'Director – Sales & Marketing',empId:'SIS-0007',email:'vikram.shah@sahyadri-ind.in',phone:'+91 98200 10457',reportsTo:'Managing Director',branch:'Corporate office, Mumbai',dept:'Management',territory:'All India',scope:'Company-wide · 4 regions',owners:null,companies:['sis','sal']}
};
const ORDER=['sales','manager','director'];
const COMPANIES={
  sis:{id:'sis',name:'Sahyadri Industrial Systems Pvt. Ltd.',label:'Sahyadri Industrial',short:'SI',code:'SAHYADRI',plan:'CRM Professional',seats:'64 of 75 seats',renews:'31 Mar 2027',factor:1,features:[['Field visits & GPS check-in',1],['Reports & analytics',1],['Prowess Connect integration',0]],
    branches:{sales:['Pune HQ'],manager:['Pune HQ','Mumbai','Ahmedabad'],director:['Pune HQ','Mumbai','Ahmedabad','Bengaluru','Gurugram','Kolkata']}},
  sal:{id:'sal',name:'Sahyadri Automation LLP',label:'Sahyadri Automation',short:'SA',code:'SAHYAUTO',plan:'CRM Standard',seats:'18 of 25 seats',renews:'30 Jun 2027',factor:.14,features:[['Field visits & GPS check-in',0],['Reports & analytics',1],['Prowess Connect integration',0]],
    branches:{director:['Nashik','Aurangabad']}}
};
const BSHARE={manager:{'Pune HQ':.45,'Mumbai':.33,'Ahmedabad':.22},director:{'Pune HQ':.12,'Mumbai':.1,'Ahmedabad':.04,'Bengaluru':.33,'Gurugram':.24,'Kolkata':.17,'Nashik':.62,'Aurangabad':.38}};
const PERIODS=[['today','Today',.045],['week','This week',.23],['month','This month',1],['quarter','This quarter',2.85],['custom','Custom',1]];
const TEAM=[{n:'Neha Kulkarni',i:'NK',leads:96,conv:24,due:148,done:139,od:3,vp:82,vd:74,share:.33},{n:'Rohit Deshpande',i:'RD',leads:82,conv:17,due:128,done:112,od:7,vp:70,vd:59,share:.28},{n:'Sana Shaikh',i:'SS',leads:63,conv:15,due:162,done:141,od:4,vp:74,vd:58,share:.22},{n:'Arjun Mehta',i:'AM',leads:48,conv:21,due:74,done:66,od:3,vp:36,vd:30,share:.17}];
const REGIONS=[{n:'South',b:'Bengaluru',leads:392,cust:41,opps:108,value:114e6,conv:23,share:.33},{n:'West',b:'Pune HQ · Mumbai · Ahmedabad',leads:312,cust:34,opps:86,value:98e6,conv:20,share:.26},{n:'North',b:'Gurugram',leads:284,cust:22,opps:79,value:72e6,conv:16,share:.24},{n:'East',b:'Kolkata',leads:196,cust:12,opps:54,value:39e6,conv:13,share:.17}];
const RANK=[{n:'Karthik Iyer',i:'KI',r:'South',won:34.2e6,opps:31,conv:27},{n:'Neha Kulkarni',i:'NK',r:'West',won:21.0e6,opps:24,conv:24},{n:'Divya Nair',i:'DN',r:'South',won:20.6e6,opps:22,conv:23},{n:'Aman Verma',i:'AV',r:'North',won:19.4e6,opps:26,conv:19},{n:'Arjun Mehta',i:'AM',r:'West',won:18.6e6,opps:14,conv:21},{n:'Sourav Ghosh',i:'SG',r:'East',won:13.8e6,opps:19,conv:16}];
const STAGEC=['#B9C8EE','#7C98DF','#1747C4','#0A8F7F'];
const STAGES={manager:[['Qualification',31,26.2e6,.2],['Needs analysis',22,21.8e6,.35],['Proposal',18,24.6e6,.6],['Negotiation',15,25.4e6,.8]],director:[['Qualification',118,86e6,.2],['Needs analysis',84,74e6,.35],['Proposal',69,81e6,.6],['Negotiation',56,82e6,.8]]};
const MONTHS=['Jun','Jul','Aug','Sep','Oct','Nov'];
const PAIR={manager:{a:[61,74,66,88,92,78],b:[11,14,12,18,19,16]},director:{a:[228,264,241,310,322,286],b:[38,47,43,60,64,55]}};
const ACT={calls:[42,48,45,56,61,38],meet:[14,16,13,19,21,12],visits:[18,20,17,24,26,14]};
const SOURCES=[['Trade exhibitions',286,24],['Referrals',241,31],['Website enquiries',212,17],['IndiaMART',188,11],['Cold calling',139,9],['Channel partners',118,22]];
const INDS=[['Manufacturing',114e6],['EPC contractors',82e6],['Engineering',56e6],['Trading & distribution',41e6],['IT services',30e6]];
const TYPE={visit:['location_on','#08705F','#E3F4F1','Visit'],call:['call','#1747C4','#EEF3FD','Call'],demo:['slideshow','#08705F','#E3F4F1','Demo'],followup:['event_repeat','#9A5C00','#FFF4E0','Follow-up'],whatsapp:['chat','#127A4D','#E5F4EC','WhatsApp'],email:['mail','#1747C4','#EEF3FD','Email'],meeting:['handshake','#5B3FC4','#EEEAFB','Meeting']};
const SCHED=[['10:00','Today','visit','Conveyor retrofit site survey','Deccan Fabricators, Chakan'],['12:30','Today','call','Technical clarification on moulds','Shreeji Polymers, Vapi'],['15:00','Today','demo','Control panel demonstration','Kaveri Tech Solutions, Pune'],['17:30','Today','followup','Confirm decision timeline','Narmada Infra Projects, Vadodara'],['11:00','Tomorrow','meeting','Commercial discussion','Vasudha Agro Traders, Nashik']];
const RECENT=[['whatsapp','Shreeji Polymers','2 h ago','Shared revised technical datasheet with the purchase head.'],['call','Vasudha Agro Traders','Yesterday','Requirement confirmed for three cold-storage units.'],['email','Coastline Logistics','Yesterday','Sent minutes of the warehouse racking meeting.'],['visit','Deccan Fabricators','6 Nov','Site walk-through with plant head; layout drawings requested.']];
const OVERDUE=[['Vasudha Agro Traders','Discuss revised budget for cold-storage units','Meera Joshi · Plant Head','1 day late'],['Kaveri Tech Solutions','Share demo recording and pricing note','Anil Rao · IT Manager','2 days late'],['Orbit Engineering Works','Check status of tender submission','Sunita Pawar · Purchase','4 days late']];
const NOTIFS={
  sales:[['n1','lead','Lead assigned','Priya Raghavan assigned Shreeji Polymers, Vapi to you.','12 min ago'],['n2','followup','Follow-up at 17:30','Confirm decision timeline with Narmada Infra Projects.','1 h ago'],['n3','overdue','Overdue follow-up','Vasudha Agro Traders – budget discussion was due yesterday.','3 h ago'],['n4','visit','Upcoming visit','Deccan Fabricators, Chakan at 10:00 today.','08:00'],['n5','opportunity','Opportunity updated','Cold-storage units (3) moved to Negotiation.','Yesterday'],['n6','announcement','Announcement · Priya Raghavan','West team review moves to Friday, 16:00.','2 days ago']],
  manager:[['m1','lead','23 leads awaiting assignment','New leads from IndiaMART and the website have no owner.','20 min ago'],['m2','overdue','Overdue follow-ups in your team','Rohit Deshpande has 7 overdue follow-ups.','1 h ago'],['m3','visit','Joint visit tomorrow','With Arjun Mehta at Deccan Fabricators, Chakan, 11:00.','2 h ago'],['m4','opportunity','Opportunity updated','Neha Kulkarni moved Line automation – Orion Pharma to Proposal.','Yesterday'],['m5','activity','Activity assigned','Vikram Shah asked you to review the West region forecast.','Yesterday'],['m6','announcement','Announcement · Vikram Shah','Q3 pipeline review on 14 Nov at the corporate office.','3 days ago']],
  director:[['d1','opportunity','High-value opportunity','Robotic welding cells – Bharat Steel, ₹2.40 Cr, moved to Negotiation.','35 min ago'],['d2','overdue','Overdue follow-ups across regions','58 overdue this month; North has 21.','2 h ago'],['d3','activity','Activity assigned','Approve revised discount policy for EPC customers.','Yesterday'],['d4','lead','Lead conversion','Indus Agro Distributors converted to customer by North region.','Yesterday'],['d5','announcement','Announcement · Managing Director','Annual sales meet on 12 Dec, Lonavala.','4 days ago']]
};
const NTYPE={lead:['person_add','#1747C4','#EEF3FD','Leads'],followup:['event_repeat','#9A5C00','#FFF4E0','Follow-ups'],overdue:['schedule','#C2362B','#FDECEA','Follow-ups'],visit:['location_on','#08705F','#E3F4F1','Visits'],opportunity:['trending_up','#5B3FC4','#EEEAFB','Opportunities'],activity:['task_alt','#1747C4','#EEF3FD','Activities'],announcement:['campaign','#4F5B76','#EEF1F6','Announcements']};
const SEARCH=[
 ['Lead','person_search','leads','Shreeji Polymers','Injection moulding · Vapi · Hot','AM'],['Lead','person_search','leads','Kaveri Tech Solutions','Control panels · Pune · Warm','AM'],['Lead','person_search','leads','Orion Pharma Packaging','Line automation · Ahmedabad','NK'],['Lead','person_search','leads','Bharat Steel Components','Robotic welding · Coimbatore','KI'],['Lead','person_search','leads','Ganga Agro Exports','Cold chain · Kanpur','AV'],
 ['Customer','apartment','customers','Deccan Fabricators','Engineering · Chakan, Pune','AM'],['Customer','apartment','customers','Vasudha Agro Traders','Trading · Nashik','AM'],['Customer','apartment','customers','Coastline Logistics','Distribution · Navi Mumbai','RD'],['Customer','apartment','customers','Narmada Infra Projects','EPC · Vadodara','AM'],['Customer','apartment','customers','Indus Agro Distributors','Distribution · Ludhiana','AV'],
 ['Contact','contacts','contacts','Rakesh Patil','Purchase Head · Deccan Fabricators','AM'],['Contact','contacts','contacts','Meera Joshi','Plant Head · Vasudha Agro Traders','AM'],['Contact','contacts','contacts','Sunil Shah','Managing Director · Coastline Logistics','RD'],['Contact','contacts','contacts','Lakshmi Narayanan','GM Projects · Bharat Steel Components','KI'],
 ['Opportunity','trending_up','opportunities','Conveyor line retrofit','Deccan Fabricators · ₹68.4 L · Proposal','AM'],['Opportunity','trending_up','opportunities','Cold-storage units (3)','Vasudha Agro Traders · ₹1.12 Cr · Negotiation','AM'],['Opportunity','trending_up','opportunities','Plant automation panels','Narmada Infra Projects · ₹2.40 Cr','AM'],['Opportunity','trending_up','opportunities','Line automation','Orion Pharma Packaging · ₹84.0 L · Proposal','NK'],['Opportunity','trending_up','opportunities','Robotic welding cells','Bharat Steel Components · ₹2.40 Cr','KI'],
 ['Follow-up','event_repeat','followups','Confirm decision timeline','Narmada Infra Projects · Today 17:30','AM'],['Follow-up','event_repeat','followups','Discuss revised budget','Vasudha Agro Traders · Overdue','AM'],['Follow-up','event_repeat','followups','Proposal walkthrough','Orion Pharma Packaging · 12 Nov','NK'],
 ['Activity','task_alt','activities','Control panel demonstration','Kaveri Tech Solutions · Today 15:00','AM'],['Activity','task_alt','activities','Conveyor retrofit site survey','Deccan Fabricators · Today 10:00','AM'],['Activity','task_alt','activities','Warehouse racking review','Coastline Logistics · 8 Nov','RD']
];
const SICON={Lead:['#1747C4','#EEF3FD'],Customer:['#08705F','#E3F4F1'],Contact:['#5B3FC4','#EEEAFB'],Opportunity:['#9A5C00','#FFF4E0'],'Follow-up':['#C2362B','#FDECEA'],Activity:['#127A4D','#E5F4EC']};
const NAV=[
 ['',[['dashboard','Dashboard','space_dashboard']]],
 ['Sales',[['leads','Leads','person_search'],['assign','Lead assignment','assignment_ind','mgr'],['customers','Customers','apartment'],['contacts','Contacts','contacts'],['opportunities','Opportunities','trending_up']]],
 ['Engagement',[['mail','Mail','mail'],['followups','Follow-ups','event_repeat'],['activities','Activities','task_alt'],['visits','Visits','location_on'],['calendar','Calendar','calendar_month']]],
 ['Industry',[['tenders','Tenders & RFQs','gavel','ext'],['projects','Projects & stakeholders','domain','ext'],['installed','Installed base & AMC','precision_manufacturing','ext'],['service','Service & complaints','support_agent','ext'],['dealers','Dealers & partners','storefront','ext'],['competitors','Competitors','compare_arrows','ext']]],
 ['Insights',[['reports','Reports','bar_chart'],['targets','Targets','track_changes','ext'],['notifications','Notifications','notifications']]],
 ['Administration',[['settings','Settings','settings'],['formbuilder','Lead form builder','dynamic_form','dir']]]
];
const MODS={
 leads:['Phase 2','Lead management','person_search',['Lead listing','List and Kanban views','Advanced and saved filters','Lead registration with duplicate check','Lead workspace and history','Bulk assignment and status update','Convert to customer']],
 assign:['Phase 2','Lead assignment','assignment_ind',['Unassigned queue with SLA timers','Owner suggestions by territory, industry and load','Assignment rules and auto-assign on arrival','Capacity and availability','Assignment history']],
 customers:['Phase 3','Customer management','apartment',['Customer listing','Customer registration with GSTIN and PAN','Customer 360 view','Interaction timeline','Documents and notes']],
 contacts:['Phase 3','Contact management','contacts',['Contacts across customers','Primary contact indicator','Department and designation','Contact status']],
 opportunities:['Phase 4','Opportunity management','trending_up',['Opportunity listing','Kanban pipeline','Stage movement and history','Won and lost with reason','Employee-wise view']],
 followups:['Phase 5','Follow-up management','event_repeat',['My, team, today, upcoming, overdue and completed views','Complete, reschedule, cancel','Schedule next follow-up','Follow-up history']],
 activities:['Phase 5','Activity management','task_alt',['Calls, meetings, visits, emails, WhatsApp','Demos and online meetings','Activity registration','Filters and history']],
 visits:['Phase 6','Customer visits','location_on',['Visit planning calendar','Simulated GPS check-in and check-out','Meeting notes and feedback','Photo and document attachments','Employee-wise tracking']],
 calendar:['Phase 6','Calendar','calendar_month',['Day, week and month views','Follow-ups, meetings, visits and reminders','Event details']],
 reports:['Phase 7','Reports and analytics','bar_chart',['Lead summary, source and conversion','Opportunity pipeline and conversion','Follow-up and visit reports','Employee and branch performance','Excel and PDF export']],
 notifications:['Phase 6','Notification centre','notifications',['All notification types','Read and unread states','Filter by type','Notification preferences']],
 mail:['Phase 6','Mail','mail',['Inbox, Sent, Outbox, Drafts','Shared mailboxes','Link email to leads and customers','Templates and tracking']],
 formbuilder:['Phase 7','Lead form builder','dynamic_form',['Layouts per business type','Standard and custom fields','Required, role and mobile visibility','Conditional display','Draft, publish and version history']],
 settings:['Phase 7','Administration and settings','settings',['Company profile and branches','Employees, users, roles, permissions','Lead source, industry, status masters','Opportunity stage and activity type masters','Notification and application preferences']]
};
const CREATE=[['lead','New lead','person_add','L'],['customers','New customer','add_business','C'],['contacts','New contact','person_add_alt','T'],['opportunities','New opportunity','add_chart','O'],['followups','New follow-up','event_upcoming','F'],['activities','New activity','add_task','A'],['visits','New visit','add_location_alt','V']];
const DEF_PROFILE=u=>({phone:u.phone,alt:'',period:'month',email:true,inapp:true,remind:true,digest:false});
const LKEY='prowess.crm.web.leads.v2',CKEY='prowess.crm.web.customers.v2';
const MONO="'IBM Plex Mono',monospace";
const D0=new Date();D0.setHours(0,0,0,0);
const p2=n=>String(n).padStart(2,'0');
const dISO=o=>{const d=new Date(D0.getTime()+o*864e5);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const dDiff=iso=>Math.round((new Date(iso.slice(0,10)+'T00:00:00')-D0)/864e5);
const fmtD=iso=>iso?new Date(iso.slice(0,10)+'T00:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'}):'—';
const fmtDS=iso=>new Date(iso.slice(0,10)+'T00:00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short'});
const fmtDT=iso=>fmtD(iso)+(iso&&iso.length>10?' · '+iso.slice(11,16):'');
const nowISO=()=>{const d=new Date();return dISO(0)+'T'+p2(d.getHours())+':'+p2(d.getMinutes());};
const EMP={AM:['Arjun Mehta','West','Pune HQ'],NK:['Neha Kulkarni','West','Pune HQ'],RD:['Rohit Deshpande','West','Mumbai'],SS:['Sana Shaikh','West','Ahmedabad'],KI:['Karthik Iyer','South','Bengaluru'],DN:['Divya Nair','South','Bengaluru'],AV:['Aman Verma','North','Gurugram'],SG:['Sourav Ghosh','East','Kolkata']};
const LSTAT=['New','Contacted','Qualified','Converted','Lost'];
const OPEN=['New','Contacted','Qualified'];
const PRI={Hot:0,Warm:1,Cold:2};
const CITY_BR={Pune:'Pune HQ',Chakan:'Pune HQ',Nashik:'Pune HQ',Aurangabad:'Pune HQ',Verna:'Pune HQ',Mumbai:'Mumbai','Navi Mumbai':'Mumbai',Ahmedabad:'Ahmedabad',Vadodara:'Ahmedabad',Surat:'Ahmedabad',Vapi:'Ahmedabad',Bengaluru:'Bengaluru',Hosur:'Bengaluru',Chennai:'Bengaluru',Coimbatore:'Bengaluru',Hyderabad:'Bengaluru',Gurugram:'Gurugram',Noida:'Gurugram',Ludhiana:'Gurugram',Kanpur:'Gurugram',Kolkata:'Kolkata',Jamshedpur:'Kolkata',Bhubaneswar:'Kolkata'};
const AKEY='prowess.crm.web.asg.v1';
const PMOD={leads:'leads',assign:'assign',customers:'customers',contacts:'customers',opportunities:'opps',followups:'fus',activities:'fus',visits:'visits',calendar:'visits',mail:'mail',tenders:'industry',projects:'industry',installed:'industry',service:'industry',dealers:'industry',competitors:'industry',reports:'reports',targets:'reports'};
const EXT_P=['tenders','projects','installed','service','dealers','competitors','targets'];
const TEN0=()=>({industry:'custom',mods:{tenders:true,projects:true,installed:true,service:true,dealers:true,competitors:true,targets:true},erp:'none',erpSync:{cust:true,prod:true,out:true,ord:false},src:{indiamart:true,tradeindia:false,whatsapp:true,website:true},lastSync:'',fields:{lead:[{id:'cf1',label:'Plant capacity (TPD)',type:'Number',opts:'',req:false}],customer:[{id:'cf2',label:'Udyam registration no.',type:'Text',opts:'',req:false},{id:'cf3',label:'Credit terms',type:'Dropdown',opts:'Advance, 30 days, 45 days, 60 days',req:true}],opportunity:[{id:'cf4',label:'Consultant approval required',type:'Yes / No',opts:'',req:false}],tender:[{id:'cf5',label:'Tender fee paid',type:'Yes / No',opts:'',req:false}],equipment:[{id:'cf6',label:'Running hours at installation',type:'Number',opts:'',req:false}],ticket:[],dealer:[]}});
const RFIELD={city:'City',state:'State',source:'Lead source',industry:'Industry',priority:'Priority',value:'Estimated value'};
const AMETH=[['smart','Smart match','Prefers the salesperson whose branch covers the lead’s city and who has worked the same industry, then the lightest workload.'],['balance','Balance workload','Each lead goes to the person in the lead’s region with the fewest open leads.'],['round','Round robin','Leads are dealt in turn across the available people, regardless of current load.']];
const REASSIGN_R=['Territory change','Workload balancing','Employee on leave','Customer request','Product expertise needed','Employee left the company'];
const AMC={Manual:['#4F5B76','#EEF1F6'],Suggestion:['#1747C4','#EEF3FD'],Rule:['#5B3FC4','#EEEAFB'],Distribution:['#08705F','#E3F4F1'],Auto:['#127A4D','#E5F4EC'],Reassignment:['#9A5C00','#FFF4E0']};
const ASG0=()=>({rules:[{id:'r1',field:'state',val:'Gujarat',to:'SS',on:true},{id:'r2',field:'city',val:'Mumbai, Navi Mumbai',to:'RD',on:true},{id:'r3',field:'value',val:'100',to:'NK',on:true},{id:'r4',field:'priority',val:'Hot',to:'AM',on:false}],method:'smart',cap:40,sla:24,auto:true,away:{},rr:0});
const AQ0=()=>({q:'',pri:'',sort:'old',breach:false,sel:{},tab:'queue',hf:'All',hn:30});
function loadAsg(){try{const x=JSON.parse(localStorage.getItem(AKEY));if(x&&Array.isArray(x.rules))return{...ASG0(),...x};}catch(e){}return ASG0();}
const STC={New:['#1747C4','#EEF3FD'],Contacted:['#5B3FC4','#EEEAFB'],Qualified:['#08705F','#E3F4F1'],Converted:['#127A4D','#E5F4EC'],Lost:['#4F5B76','#EEF1F6']};
const PRC={Hot:['#C2362B','#FDECEA'],Warm:['#9A5C00','#FFF4E0'],Cold:['#4F5B76','#EEF1F6']};
const SRC_L=['Trade exhibition','Referral','Website enquiry','IndiaMART','TradeIndia','WhatsApp','Cold calling','Channel partner','LinkedIn','Existing customer'];
const IND_L=['Manufacturing','Engineering','EPC contractor','Trading','Distribution','IT services','Pharma & chemicals','Food processing'];
const BTYPES=['Manufacturer','EPC contractor','Trader','Distributor','Service provider','OEM'];
const PRODUCTS=['Conveyor systems','Control panels','Industrial automation','Material handling','Cold-storage units','Racking systems','Robotic welding','SCADA & IIoT'];
const STATES=['Maharashtra','Gujarat','Goa','Karnataka','Tamil Nadu','Telangana','Kerala','Haryana','Delhi','Uttar Pradesh','Punjab','Rajasthan','Madhya Pradesh','West Bengal','Jharkhand','Odisha'];
const LOST_R=['Budget not approved','Chose a competitor','No current requirement','Not reachable','Project cancelled','Price too high'];
const FU_T=['Call','Visit','Meeting','WhatsApp','Email'];
const ATYPE={call:['call','#1747C4','#EEF3FD','Phone call'],meeting:['handshake','#5B3FC4','#EEEAFB','Meeting'],visit:['location_on','#08705F','#E3F4F1','Customer visit'],email:['mail','#1747C4','#EEF3FD','Email'],whatsapp:['chat','#127A4D','#E5F4EC','WhatsApp'],demo:['slideshow','#08705F','#E3F4F1','Product demonstration'],online:['videocam','#5B3FC4','#EEEAFB','Online meeting'],internal:['groups','#4F5B76','#EEF1F6','Internal discussion'],other:['more_horiz','#4F5B76','#EEF1F6','Other']};
const HK={created:['add_circle','#1747C4','#EEF3FD'],assign:['assignment_ind','#5B3FC4','#EEEAFB'],status:['swap_horiz','#08705F','#E3F4F1'],note:['sticky_note_2','#9A5C00','#FFF4E0'],file:['attach_file','#4F5B76','#EEF1F6'],fu:['event_repeat','#9A5C00','#FFF4E0'],act:['task_alt','#1747C4','#EEF3FD'],convert:['verified','#127A4D','#E5F4EC'],lost:['block','#C2362B','#FDECEA'],edit:['edit','#4F5B76','#EEF1F6'],contact:['person_add_alt','#5B3FC4','#EEEAFB'],hold:['pause_circle','#9A5C00','#FFF4E0'],cstatus:['swap_horiz','#08705F','#E3F4F1'],stage:['swap_horiz','#1747C4','#EEF3FD'],won:['emoji_events','#127A4D','#E5F4EC'],reopen:['undo','#4F5B76','#EEF1F6']};
const PRE=['Shreeji','Deccan','Vasudha','Narmada','Kaveri','Sahyog','Orion','Bharat','Ganga','Indus','Coastline','Trimurti','Mahalaxmi','Godavari','Shivam','Jyoti','Kalyani','Rudra','Siddhi','Vishwa','Pragati','Sunrise','Nilgiri','Konark','Ajanta','Everest','Sahyadri Agro','Matrix','Precision','Unitech','Apex','Saraswati','Tapi','Krishna','Om Sai'];
const SUF=['Polymers','Fabricators','Agro Traders','Infra Projects','Tech Solutions','Engineering Works','Pharma Packaging','Steel Components','Exports','Logistics','Auto Components','Food Products','Chemicals','Electricals','Distributors','Castings','Textiles','Plastics'];
const FN=['Rakesh','Meera','Sunil','Anil','Sunita','Prakash','Kavita','Vijay','Deepa','Manoj','Sneha','Ramesh','Pooja','Ajay','Nitin','Swati','Harish','Lakshmi','Ganesh','Farhan','Imran','Jasleen','Gurpreet','Debashish','Ananya','Rahul','Kiran','Suresh','Vandana','Mahesh'];
const LN=['Patil','Joshi','Shah','Rao','Pawar','Iyer','Nair','Kulkarni','Desai','Mehta','Reddy','Gupta','Verma','Singh','Banerjee','Das','Khan','Menon','Agarwal','Jain','Bhosale','Chavan','Pillai','Sethi'];
const DESIG=['Purchase Head','Plant Head','Managing Director','GM Projects','Maintenance Manager','Director','Operations Head','Procurement Manager'];
const CITIES={West:[['Pune','Maharashtra','4110'],['Chakan','Maharashtra','4105'],['Mumbai','Maharashtra','4000'],['Navi Mumbai','Maharashtra','4007'],['Nashik','Maharashtra','4220'],['Aurangabad','Maharashtra','4310'],['Ahmedabad','Gujarat','3800'],['Vadodara','Gujarat','3900'],['Surat','Gujarat','3950'],['Vapi','Gujarat','3961'],['Verna','Goa','4037']],South:[['Bengaluru','Karnataka','5600'],['Hosur','Tamil Nadu','6351'],['Chennai','Tamil Nadu','6000'],['Coimbatore','Tamil Nadu','6410'],['Hyderabad','Telangana','5000']],North:[['Gurugram','Haryana','1220'],['Noida','Uttar Pradesh','2013'],['Ludhiana','Punjab','1410'],['Kanpur','Uttar Pradesh','2080']],East:[['Kolkata','West Bengal','7000'],['Jamshedpur','Jharkhand','8310'],['Bhubaneswar','Odisha','7510']]};
const ASUM=['Discussed technical requirement and site constraints.','Shared company profile and reference installations.','Customer asked for a budgetary estimate.','Plant walk-through done; layout drawings requested.','Decision expected after the next board meeting.','Demonstrated control features to the maintenance team.'];
const FUP=['Confirm decision timeline','Share budgetary estimate','Schedule plant visit','Discuss technical clarifications','Check status of internal approval','Introduce application engineer'];
const LPLAN=[['AM',48],['NK',30],['RD',26],['SS',20],['',23,'West'],['KI',18],['DN',14],['AV',16],['SG',12],['',6,'South'],['',5,'North']];
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function genLeads(){
  const r=rng(1208),pick=a=>a[Math.floor(r()*a.length)],used=new Set(),out=[];let n=1000;
  const amS=[].concat(Array(11).fill('New'),Array(22).fill('Contacted'),Array(9).fill('Qualified'),Array(4).fill('Converted'),Array(2).fill('Lost'));
  const W=[['New',.22],['Contacted',.4],['Qualified',.2],['Converted',.1],['Lost',.08]];
  const pickW=()=>{let x=r();for(const w of W){if((x-=w[1])<=0)return w[0];}return 'Contacted';};
  const times=['10:00','11:30','12:30','15:00','16:30','17:30'];
  const mgrOf={West:'Priya Raghavan',South:'Lakshmi Menon',North:'Harpreet Sethi',East:'Anirban Das'};
  let amOpen=0;
  LPLAN.forEach(([o,cnt,tm])=>{for(let i=0;i<cnt;i++){
    let co;do{co=pick(PRE)+' '+pick(SUF);}while(used.has(co));used.add(co);
    const team=o?EMP[o][1]:tm,branch=o?EMP[o][2]:(team==='West'?pick(['Pune HQ','Mumbai','Ahmedabad']):team==='South'?'Bengaluru':'Gurugram');
    const st=o==='AM'?amS[(i*7)%48]:!o?'New':pickW();
    const c=pick(CITIES[team]);const fn=pick(FN),ln=pick(LN);const prod=pick(PRODUCTS);
    const slug=co.toLowerCase().replace(/[^a-z]/g,'').slice(0,16);
    const age=st==='New'?Math.floor(r()*24):Math.floor(r()*110)+8;
    const created=dISO(-age)+'T'+pick(['09:40','10:15','11:05','14:20','16:45']);
    const ownerN=o?EMP[o][0]:'';const by=ownerN||'Website form';
    const hist=[{k:'created',d:created,by:o?ownerN:'System',t:'Lead registered · source '+''}];
    const src=pick(SRC_L);hist[0].t='Lead registered · source '+src;
    if(o)hist.push({k:'assign',d:dISO(-age+1)+'T10:00',by:mgrOf[team],t:'Assigned to '+ownerN});
    const acts=[],fus=[],notes=[];
    const steps=st==='New'?[]:st==='Contacted'?['Contacted']:st==='Qualified'?['Contacted','Qualified']:st==='Converted'?['Contacted','Qualified','Converted']:['Contacted'];
    let prev='New';steps.forEach((x,j)=>{const d=dISO(-age+3+j*Math.max(2,Math.floor(age/5)))+'T15:30';
      if(x==='Converted'){hist.push({k:'convert',d,by,t:'Converted to customer'});}else hist.push({k:'status',d,by,t:'Status changed from '+prev+' to '+x});prev=x;
      const at=pick(['call','email','whatsapp','visit','meeting']);acts.push({id:'A'+n+j,type:at,d:d.slice(0,10),summary:pick(ASUM),by,outcome:pick(['Positive','Neutral','Positive'])});hist.push({k:'act',d,by,t:ATYPE[at][3]+' logged · '+acts[acts.length-1].summary});
      fus.push({id:'F'+n+j,d:d.slice(0,10),time:'11:00',type:pick(FU_T),purpose:pick(FUP),status:'Completed',remarks:'Done. '+pick(ASUM)});});
    if(st==='Lost')hist.push({k:'lost',d:dISO(-Math.floor(age/3))+'T12:00',by,t:'Marked as lost · '+pick(LOST_R)});
    let nextFu='';
    if(o&&OPEN.includes(st)){let off;if(o==='AM'){off=amOpen<3?[-1,-2,-4][amOpen]:amOpen<7?0:1+((amOpen*5)%14);amOpen++;}else off=r()<.12?-Math.ceil(r()*5):Math.floor(r()*15);
      const tt=pick(times);nextFu=dISO(off)+'T'+tt;const pu=pick(FUP);fus.push({id:'F'+n+'n',d:dISO(off),time:tt,type:pick(FU_T),purpose:pu,status:'Scheduled',remarks:''});hist.push({k:'fu',d:dISO(Math.min(off,0)-1)+'T18:10',by,t:'Follow-up scheduled · '+pu});}
    if(r()<.3)notes.push({id:'N'+n,d:dISO(-Math.floor(age/2))+'T13:00',by,text:pick(['Prefers communication on WhatsApp before 11 am.','Budget approval sits with the group CFO in Mumbai.','Competing quote from a Chennai vendor; price-sensitive.','Wants a reference visit to an existing installation.'])});
    hist.sort((a,b)=>a.d.localeCompare(b.d));
    out.push({id:'LD-'+(++n),name:prod+' '+pick(['for new plant','upgrade','– phase 2','retrofit','enquiry','for expansion']),company:co,contact:fn+' '+ln,designation:pick(DESIG),
      mobile:'+91 '+pick(['98','97','99','90','88','70'])+String(Math.floor(r()*900)+100)+' '+String(Math.floor(r()*90000)+10000),alt:'',email:fn.toLowerCase()+'.'+ln.toLowerCase()+'@'+slug+'.in',website:'www.'+slug+'.in',
      industry:pick(IND_L),btype:pick(BTYPES),source:src,value:Math.round(5+r()*r()*295)*1e5,product:prod,req:'Requirement for '+prod.toLowerCase()+' at the '+c[0]+' facility. '+pick(['Tender expected next quarter.','Budget approved for FY 2026-27.','Replacing an ageing system.','Capacity expansion planned.']),
      country:'India',state:c[1],city:c[0],pincode:c[2]+String(Math.floor(r()*90)+10),address:'Plot '+(Math.floor(r()*180)+1)+', '+pick(['MIDC Industrial Area','GIDC Estate','Industrial Estate','SIPCOT Phase II','Sector 37']),
      owner:o,team,branch,priority:st==='Lost'?'Cold':pick(['Hot','Warm','Warm','Cold']),status:st,created,nextFu,lostReason:st==='Lost'?hist[hist.length-1].t.split('· ')[1]:'',custCode:st==='Converted'?'CUS-'+(4000+n):'',hist,fus,acts,notes,files:r()<.25?[{id:'D'+n,name:pick(['Enquiry_letter.pdf','Site_layout.dwg','Technical_spec.xlsx','Visiting_card.jpg']),size:pick(['248 KB','1.2 MB','86 KB','3.4 MB']),d:created,by}]:[]});
  }});
  return out.sort((a,b)=>b.created.localeCompare(a.created));
}
function loadLeads(){try{const x=JSON.parse(localStorage.getItem(LKEY));if(Array.isArray(x)&&x.length)return x;}catch(e){}return genLeads();}
const F0={priority:[],source:'',industry:'',owner:'',value:'',created:'',fu:''};
const LV0=()=>({q:'',status:'all',f:{...F0},sort:['created','desc'],page:1,per:10,sel:{},showF:false,view:'list',saved:''});
const LCOLS=[['id','Lead ID',112],['name','Lead',230],['company','Company',210],['contact','Contact person',170],['mobile','Mobile',140],['email','Email',230],['industry','Industry',150],['source','Lead source',150],['status','Status',124],['priority','Priority',100],['owner','Assigned to',170],['value','Est. value',120],['nextFu','Next follow-up',160],['created','Created',120]];
const DEFCOLS={id:true,name:true,company:true,contact:true,mobile:true,email:false,industry:true,source:false,status:true,priority:true,owner:true,value:true,nextFu:true,created:true};
const PRESETS=[{id:'p-hot',name:'Hot leads',status:'all',f:{priority:['Hot']}},{id:'p-od',name:'Overdue follow-ups',status:'all',f:{fu:'overdue'}},{id:'p-hv',name:'High value · above ₹1 Cr',status:'all',f:{value:'gt1cr'}},{id:'p-new',name:'New in the last 7 days',status:'New',f:{created:'7'}}];
const VALF=[['','Any value'],['lt25','Below ₹25 L'],['25to1','₹25 L – ₹1 Cr'],['gt1cr','Above ₹1 Cr']];
const CREF=[['','Any time'],['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days']];
const FUF=[['','Any'],['overdue','Overdue'],['today','Due today'],['week','Next 7 days'],['none','Not scheduled']];
const CSTAT=['Active','On hold','Inactive'];
const CSC={Active:['#127A4D','#E5F4EC'],'On hold':['#9A5C00','#FFF4E0'],Inactive:['#4F5B76','#EEF1F6']};
const CCAT=['Key account','Regular','Distributor / channel'];
const CCC={'Key account':['#5B3FC4','#EEEAFB'],Regular:['#1747C4','#EEF3FD'],'Distributor / channel':['#08705F','#E3F4F1']};
const HOLD_R=['Payment overdue','Credit limit exceeded','Dispute or complaint open','KYC documents pending','Customer request'];
const INACT_R=['No business in 12 months','Business closed','Merged with another customer','Duplicate record'];
const DEPTS=['Purchase','Projects','Maintenance','Production','Finance & accounts','Management','Quality','Stores'];
const GSTC={Maharashtra:'27',Gujarat:'24',Goa:'30',Karnataka:'29','Tamil Nadu':'33',Telangana:'36',Kerala:'32',Haryana:'06',Delhi:'07','Uttar Pradesh':'09',Punjab:'03',Rajasthan:'08','Madhya Pradesh':'23','West Bengal':'19',Jharkhand:'20',Odisha:'21'};
const GSTN=Object.fromEntries(Object.entries(GSTC).map(([k,v])=>[v,k]));
const CSUM=['Reviewed spares consumption for the quarter.','Discussed annual maintenance contract renewal.','Plant visit; met the new maintenance head.','Shared catalogue for the new product range.','Collected feedback on the last installation.','Discussed expansion plans for next year.'];
const CFUP=['AMC renewal discussion','Quarterly account review','Introduce new product range','Collect installation feedback','Discuss expansion requirement'];
const CV0=()=>({q:'',status:'all',f:{category:'',industry:'',state:'',owner:''},sort:['name','asc'],page:1,per:10});
const KV0=()=>({q:'',dept:'',status:'',primary:false,page:1,per:10});
function gstCk(s){const c='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';let sum=0;for(let i=0;i<14;i++){const v=c.indexOf(s[i])*(i%2?2:1);sum+=Math.floor(v/36)+v%36;}return c[(36-sum%36)%36];}
function mkPan(r,name,kind){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ',L=()=>A[Math.floor(r()*26)];return L()+L()+L()+kind+name[0].toUpperCase()+String(Math.floor(r()*9000)+1000)+L();}
function genCustomers(leads){
  const r=rng(4711),pick=a=>a[Math.floor(r()*a.length)],out=[],used=new Set(leads.map(l=>l.company));
  const mob=()=>'+91 '+pick(['98','97','99','90','88','70','94'])+String(Math.floor(r()*900)+100)+' '+String(Math.floor(r()*90000)+10000);
  const make=x=>{const slug=x.name.toLowerCase().replace(/[^a-z]/g,'').slice(0,16);const pan=mkPan(r,x.name,/Traders|Distributors|Exports/.test(x.name)?'F':'C');const reg=r()>.06;
    const contacts=[];const nC=1+Math.floor(r()*3);
    for(let i=0;i<nC;i++){const nm=i===0&&x.contact?x.contact:pick(FN)+' '+pick(LN);const pr=nm.toLowerCase().split(' ');contacts.push({id:'CT-'+x.code.slice(4)+i,name:nm,designation:i===0&&x.designation?x.designation:pick(DESIG),dept:i===0?'Purchase':pick(DEPTS),mobile:i===0&&x.mobile?x.mobile:mob(),email:pr[0]+'.'+(pr[1]||'x')+'@'+slug+'.in',primary:i===0,status:i>0&&r()<.1?'Inactive':'Active'});}
    const status=x.status||(r()<.08?'On hold':r()<.07?'Inactive':'Active');const by=x.owner?EMP[x.owner][0]:'System';
    const hist=[{k:'created',d:x.since,by:x.lead?by:'System',t:x.lead?'Customer created from lead '+x.lead:'Customer record migrated from the order system'}];
    if(x.owner)hist.push({k:'assign',d:x.since,by:'System',t:'Account owner · '+by});
    const acts=[],fus=[];const age=Math.max(1,-dDiff(x.since));const nA=Math.floor(r()*4);
    for(let i=0;i<nA;i++){const off=-Math.floor(r()*Math.min(age,120));const at=pick(['call','visit','meeting','email','whatsapp']);const a={id:'CA'+x.code.slice(4)+i,type:at,d:dISO(off),summary:pick(CSUM),by,outcome:pick(['Positive','Neutral','Positive']),contact:contacts[0].name};acts.push(a);hist.push({k:'act',d:a.d+'T12:00',by,t:ATYPE[at][3]+' logged · '+a.summary});}
    let holdReason='';
    if(status==='On hold'){holdReason=pick(HOLD_R);hist.push({k:'hold',d:dISO(-Math.floor(r()*20)-1)+'T11:00',by:'Priya Raghavan',t:'Put on hold · '+holdReason});}
    if(status==='Inactive'){holdReason=pick(INACT_R);hist.push({k:'hold',d:dISO(-Math.floor(r()*60)-10)+'T11:00',by:'Vikram Shah',t:'Marked inactive · '+holdReason});}
    if(status==='Active'&&x.owner&&r()<.55){const off=Math.floor(r()*18)-3,t=pick(['10:30','11:30','15:00','16:30']),pu=pick(CFUP);fus.push({id:'CF'+x.code.slice(4),d:dISO(off),time:t,type:pick(FU_T),purpose:pu,status:'Scheduled',remarks:''});hist.push({k:'fu',d:dISO(Math.min(off,0)-1)+'T17:00',by,t:'Follow-up scheduled · '+pu});}
    hist.sort((a,b)=>a.d.localeCompare(b.d));
    const gin=reg?(()=>{const s=(GSTC[x.state]||'27')+pan+'1Z';return s+gstCk(s);})():'';
    return{code:x.code,name:x.name,category:x.category||pick(['Key account','Regular','Regular','Regular','Distributor / channel']),status,holdReason,industry:x.industry,btype:x.btype,website:'www.'+slug+'.in',email:'info@'+slug+'.in',gstType:reg?'Registered':'Unregistered',gstin:gin,pan,address:x.address,city:x.city,state:x.state,pincode:x.pincode,owner:x.owner,team:x.team,branch:x.branch,since:x.since,lead:x.lead||'',contacts,hist,acts,fus,notes:[],files:[]};};
  leads.filter(l=>l.status==='Converted'&&l.custCode).forEach(l=>{const cv=l.hist.find(h=>h.k==='convert');out.push(make({code:l.custCode,name:l.company,contact:l.contact,designation:l.designation,mobile:l.mobile,industry:l.industry,btype:l.btype,address:l.address,city:l.city,state:l.state,pincode:l.pincode,owner:l.owner,team:l.team,branch:l.branch,since:cv?cv.d:l.created,lead:l.id,status:'Active',category:'Regular'}));});
  let k=3100;[['AM',12],['NK',9],['RD',8],['SS',7],['KI',10],['DN',7],['AV',9],['SG',6]].forEach(([o,cnt])=>{for(let i=0;i<cnt;i++){let co;do{co=pick(PRE)+' '+pick(SUF);}while(used.has(co));used.add(co);const E=EMP[o],c=pick(CITIES[E[1]]);
    out.push(make({code:'CUS-'+(k+=7),name:co,industry:pick(IND_L),btype:pick(BTYPES),address:'Plot '+(Math.floor(r()*180)+1)+', '+pick(['MIDC Industrial Area','GIDC Estate','Industrial Estate','SIPCOT Phase II','Sector 37']),city:c[0],state:c[1],pincode:c[2]+String(Math.floor(r()*90)+10),owner:o,team:E[1],branch:E[2],since:dISO(-Math.floor(r()*900)-120)+'T10:00'}));}});
  return out;
}
function loadCusts(leads){try{const x=JSON.parse(localStorage.getItem(CKEY));if(Array.isArray(x)&&x.length&&x[0].contacts)return x;}catch(e){}return genCustomers(leads);}
const OSTG=['Qualification','Need Analysis','Solution Discussion','Technical Evaluation / Demo','Proposal / Quotation','Negotiation','Decision Pending'];
const OSHORT={Qualification:'Qualification','Need Analysis':'Need analysis','Solution Discussion':'Solution','Technical Evaluation / Demo':'Tech eval / demo','Proposal / Quotation':'Proposal','Negotiation':'Negotiation','Decision Pending':'Decision pending'};
const OPROB0={Qualification:10,'Need Analysis':20,'Solution Discussion':30,'Technical Evaluation / Demo':45,'Proposal / Quotation':60,Negotiation:75,'Decision Pending':85};
const OSTAT=['Open','On Hold','Won','Lost'];
const OSTC={Open:['#1747C4','#EEF3FD'],'On Hold':['#9A5C00','#FFF4E0'],Won:['#127A4D','#E5F4EC'],Lost:['#C2362B','#FDECEA']};
const OSGC=['#B9C8EE','#93AAE6','#6E8CDD','#4A6ED4','#1747C4','#0F3699','#0A8F7F'];
const OSC=Object.assign({},OSTC,Object.fromEntries(OSTG.map(x=>[x,['#1747C4','#EEF3FD']])));
const OTYPES=['New business','Upsell','Cross-sell','Renewal / AMC','Replacement'];
const PCAT={'Material handling':['Belt conveyors','Roller conveyors','Racking systems','Stackers and AGVs'],'Automation and controls':['PLC control panels','MCC / PCC panels','Robotic welding cells','Line automation'],'Cold chain':['Cold-storage units','Blast freezers','Temperature monitoring'],'Software and IIoT':['SCADA','Production monitoring','OEE dashboards','Energy monitoring','Predictive maintenance','ERP / MES integration'],'Services':['Annual maintenance contract','Retrofit and upgrade','Commissioning','Operator training']};
const SW_MODS=['SCADA','Production monitoring','OEE dashboards','Energy monitoring','Predictive maintenance','ERP / MES integration','Mobile app','Analytics and reports'];
const CURR={INR:['₹',1],USD:['US$ ',84.2],EUR:['€',91.5],AED:['AED ',22.9],GBP:['£',107.3]};
const SH_ROLE=['Decision maker','Economic buyer','Technical evaluator','Influencer','User','Gatekeeper','Champion'];
const SHRC={'Decision maker':['#5B3FC4','#EEEAFB'],'Economic buyer':['#127A4D','#E5F4EC'],'Technical evaluator':['#1747C4','#EEF3FD'],Influencer:['#9A5C00','#FFF4E0'],User:['#4F5B76','#EEF1F6'],Gatekeeper:['#C2362B','#FDECEA'],Champion:['#08705F','#E3F4F1']};
const INFL=['High','Medium','Low'];
const HOLD_O=['Budget freeze at customer','Customer reorganisation','Project deferred by customer','Awaiting board approval','Site not ready'];
const OLOST_R=['Lost to competitor','Price too high','Budget cut or deferred','No decision taken','Requirement changed','Delivery timeline not acceptable'];
const NEXT_A=['Schedule discovery call','Share solution note','Arrange product demo','Submit proposal','Commercial negotiation meeting','Follow up on decision','Site survey'];
const MGR_OF={West:'Priya Raghavan',South:'Lakshmi Menon',North:'Harpreet Sethi',East:'Anirban Das'};
const COMPS=['Coromandel Conveyors','Western Automation Co.','Deccan Controls','An imported vendor','A local fabricator'];
const PROBS=['Manual handling causing delays and damage','Frequent breakdowns on ageing equipment','No real-time visibility of production','High energy cost per unit','Capacity constraint for new orders'];
const CURSW=['None','Excel sheets','Legacy SCADA','Tally only','Paper logbooks'];
const ADVS=['Service engineer within 2 hours of site','Proven installations in the same industry','Hardware and software from one vendor','Lower lifecycle cost'];
const CRITS=['Price and payment terms','Delivery within 12 weeks','After-sales support','Technical compliance to specification'];
const EXPS=['Reduce manual handling by 60%','Live OEE and downtime tracking','30% faster throughput','Energy savings of 15%'];
const OSUM=['Discovery meeting with plant head','Shared solution note and layout','Demo at reference site','Technical clarifications closed','Commercial discussion with purchase'];
const RULES0={term:3,base:'tcv'};
const OPROF={
 mfg:{label:'Manufacturing (capital equipment)',stages:['Enquiry received','Requirement study','Technical offer','Drawing / spec approval','Commercial offer','Negotiation','PO awaited'],shorts:['Enquiry','Req. study','Tech offer','Drawing approval','Commercial offer','Negotiation','PO awaited'],probs:[10,20,35,50,65,80,90],
  types:['New project','Capacity expansion','Replacement','Retrofit / upgrade','Spares and AMC'],next:['Site visit and measurement','Share technical offer','Submit GA drawing for approval','Arrange reference-site visit','Submit commercial offer','Negotiation meeting with purchase','Follow up for PO'],
  pcat:{'Material handling':['Belt conveyors','Roller conveyors','Racking systems','Stackers and AGVs'],'Automation and controls':['PLC control panels','MCC / PCC panels','Robotic welding cells','Line automation'],'Process equipment':['Paint booths','Shot blasting machines','Industrial ovens','Hydraulic presses'],'Cold chain':['Cold-storage units','Blast freezers','Temperature monitoring'],'Spares and service':['Annual maintenance contract','Retrofit and upgrade','Critical spares kit','Operator training']},
  problems:['Manual handling causing delays and damage','Frequent breakdowns on ageing equipment','Capacity constraint for new orders','High energy cost per unit','Quality rejections on current line'],curLbl:'Current equipment',curOpts:['None (new line)','Manual handling','Ageing equipment (10+ years)','Locally fabricated system','Imported machine (2012)'],
  exps:['Reduce manual handling by 60%','30% higher throughput','Energy savings of 15%','Rejection rate below 1%'],osum:['Site visit with plant head','Technical offer shared','GA drawing submitted for approval','Reference-site visit completed','Commercial offer submitted'],
  comps:['Coromandel Conveyors','Western Automation Co.','Deccan Controls','An imported OEM','A local fabricator'],scopes:['Design, supply, installation and commissioning','Supply and supervision of installation','Supply only, ex-works','Turnkey including civil interface'],suffix:['– phase 1','for new line','replacement','expansion','upgrade','– plant 2'],rdesc:p=>'Design, supply, installation and commissioning of '+p+'.',
  prodLbl:'Equipment and scope',catLbl:'Equipment category',prodsLbl:'Equipment / models',oneLbl:'Supply value',oneSub:'Equipment, installation and commissioning',recLbl:'AMC / spares per year',recSub:'Annual maintenance or spares contract',
  implTitle:'Technical and delivery',implSub:'Specification, inspection, delivery and payment terms',
  impl:[['model','Model / configuration','text'],['qty','Quantity (units)','num'],['cap','Capacity / throughput','text'],['drg','Drawing approval','chips',['Required','Not required']],['fat','Inspection','chips',['FAT at our works','Third-party inspection','None']],['inco','Delivery terms','chips',['Ex-works','FOR site','CIF port']],['lead','Lead time (weeks)','num'],['inst','Installation','chips',['By us','Supervision only','By customer']],['warr','Warranty (months)','num'],['pay','Payment terms','text']]},
 trade:{label:'Trading & distribution',stages:['Enquiry received','Rates shared','Sample / trial','Quotation sent','Negotiation','Order confirmation','PO awaited'],shorts:['Enquiry','Rates shared','Sample / trial','Quotation','Negotiation','Order confirm','PO awaited'],probs:[10,25,40,55,70,85,90],
  types:['New account','Repeat order','Rate contract','Cross-sell','Brand replacement'],next:['Share rates','Send sample for trial','Confirm stock and dispatch date','Send revised quotation','Credit approval from accounts','Follow up for PO','Arrange dispatch'],
  pcat:{'Bearings and transmission':['Deep-groove ball bearings','Taper roller bearings','V-belts and pulleys','Gear couplings'],'Motors and drives':['IE3 induction motors','Variable frequency drives','Geared motors'],'Valves and piping':['Butterfly valves','SS 316 ball valves','MS ERW pipes'],'Electricals':['Power and control cables','LT switchgear','LED high-bay fittings'],'Consumables':['Welding electrodes','Cutting and grinding wheels','Industrial lubricants']},
  problems:['Frequent stock-outs from current supplier','Long delivery times','Price increase by current supplier','Quality complaints on current make','Wants one vendor for many items'],curLbl:'Current supplier',curOpts:['Local dealer','Direct from manufacturer','Another distributor','Online marketplace','None (new requirement)'],
  exps:['12-month rate contract','Delivery within 48 hours from local stock','Consignment stock at plant','Consolidated monthly billing'],osum:['Rates shared on WhatsApp','Sample delivered for trial','Trial feedback received','Quotation sent with stock position','Credit terms discussed with accounts'],
  comps:['Local dealer','Authorised distributor, Mumbai','Online B2B marketplace','Direct from manufacturer'],scopes:['Supply only','Supply with door delivery','Rate contract with scheduled call-offs','Consignment stock at customer site'],suffix:['– monthly requirement','rate contract','– plant stock','annual requirement','trial order','– new line'],rdesc:p=>'Supply of '+p+' as per customer specification.',
  prodLbl:'Items',catLbl:'Item group',prodsLbl:'Items / SKUs',oneLbl:'Order value',oneSub:'This order or first supply',recLbl:'Repeat value per year',recSub:'Rate contract or expected repeat orders',
  implTitle:'Supply and logistics',implSub:'Quantity, make, stock, delivery and credit',
  impl:[['qty','Quantity','num'],['uom','Unit','chips',['Nos','Sets','Kg','Metres','Litres']],['make','Brand / make','text'],['stock','Stock position','chips',['In stock','Partial stock','Import / factory order']],['loc','Delivery location','text'],['sched','Delivery schedule','chips',['One-time','Monthly schedule','Call-off against rate contract']],['freight','Freight','chips',['Included','Extra at actuals']],['credit','Credit days','num'],['rcv','Rate validity','chips',['15 days','30 days','Quarterly','12 months']]]},
 sw:{label:'Software & IIoT solutions',raw:1,stages:OSTG.slice(),shorts:OSTG.map(x=>OSHORT[x]),probs:OSTG.map(x=>OPROB0[x]),types:OTYPES.slice(),next:NEXT_A.slice(),pcat:JSON.parse(JSON.stringify(PCAT)),problems:PROBS.slice(),curLbl:'Current system / software',curOpts:CURSW.slice(),exps:EXPS.slice(),osum:OSUM.slice(),comps:COMPS.slice(),
  scopes:['Licences, implementation and training','Design, supply, installation and commissioning','Supply and supervision of installation','Turnkey including civil interface'],suffix:['– phase 1','for new line','replacement','expansion','upgrade','– plant 2'],rdesc:p=>'Supply, implementation and commissioning of '+p+'.',
  prodLbl:'Products and modules',catLbl:'Product category',prodsLbl:'Products / modules',oneLbl:'One-time value',oneSub:'Hardware, licences, installation',recLbl:'Recurring annual value',recSub:'AMC, subscription or support per year',
  implTitle:'Implementation assessment',implSub:'Size and complexity of delivery',
  impl:[['users','Number of users','num'],['branchesN','Branches','num'],['warehouses','Warehouses','num'],['entities','Legal entities','num'],['modules','Required modules','multi',SW_MODS.slice()],['migration','Data migration','chips',['Yes','No']],['deploy','Cloud / on-premise','chips',['Cloud','On-premise','Hybrid']],['customization','Customisation','chips',['None','Low','Medium','High']],['training','Training','chips',['None','Operators','Operators and maintenance','Train the trainer']],['integration','Integration','text'],['duration','Expected implementation (months)','num']]}};
let OP_CUR='sw';const OPP=()=>OPROF[OP_CUR];
const OPKEY='prowess.crm.web.oppProfile';
function applyProf(p){const P=OPROF[p]||OPROF.mfg;OP_CUR=OPROF[p]?p:'mfg';OSTG.splice(0,OSTG.length,...P.stages);Object.keys(OSHORT).forEach(k=>delete OSHORT[k]);Object.keys(OPROB0).forEach(k=>delete OPROB0[k]);Object.keys(OSC).forEach(k=>{if(!OSTC[k])delete OSC[k];});P.stages.forEach((s,i)=>{OSHORT[s]=P.shorts[i];OPROB0[s]=P.probs[i];OSC[s]=['#1747C4','#EEF3FD'];});
  Object.keys(PCAT).forEach(k=>delete PCAT[k]);Object.assign(PCAT,JSON.parse(JSON.stringify(P.pcat)));[[OTYPES,P.types],[NEXT_A,P.next],[PROBS,P.problems],[CURSW,P.curOpts],[EXPS,P.exps],[OSUM,P.osum],[COMPS,P.comps]].forEach(([a,b])=>a.splice(0,a.length,...b));}
function genX(r,pick,prods,c){if(OP_CUR==='mfg')return{x_model:prods[0].split(' ')[0]+' '+pick(['SX','HD','PRO'])+'-'+(100+Math.floor(r()*900)),x_qty:String(1+Math.floor(r()*4)),x_cap:pick(['2 t/hr','500 parts/shift','12 m/min','40 pallets/hr','1,200 kg/batch']),x_drg:pick(['Required','Required','Not required']),x_fat:pick(['FAT at our works','Third-party inspection','None']),x_inco:pick(['Ex-works','FOR site','FOR site']),x_lead:String(pick([8,10,12,14,16,20])),x_inst:pick(['By us','By us','Supervision only']),x_warr:String(pick([12,12,18,24])),x_pay:pick(['30% advance, 60% before dispatch, 10% after commissioning','40% advance, balance before dispatch','10% advance, 80% LC at sight, 10% after commissioning'])};
  if(OP_CUR==='trade')return{x_qty:String(pick([20,50,100,200,500,1000])),x_uom:pick(['Nos','Nos','Sets','Metres','Litres']),x_make:pick(['SKF','Timken','ABB','Siemens','Polycab','L&T','Fenner','Castrol']),x_stock:pick(['In stock','In stock','Partial stock','Import / factory order']),x_loc:c.city+' plant',x_sched:pick(['One-time','Monthly schedule','Call-off against rate contract']),x_freight:pick(['Included','Extra at actuals']),x_credit:String(pick([0,15,30,45,60])),x_rcv:pick(['15 days','30 days','Quarterly','12 months'])};return{};}
const OKEY='prowess.crm.web.opps.v2';
const OV0=()=>({view:'dash',q:'',status:'Open',f:{stage:'',owner:'',type:'',industry:'',cur:'',close:'',value:'',next:'',rec:''},sort:['close','asc'],page:1,per:10});
const OCLOSE=[['','Any close date'],['overdue','Close date passed'],['month','This month'],['30','Next 30 days'],['90','Next 90 days']];
function ocalc(o,R){const rate=o.cur==='INR'?1:(+o.rate||CURR[o.cur||'INR'][1]);const one=+o.one||0,rec=+o.rec||0;const term=Math.max(1,+(o.term||R.term)||1);const tcv=one+rec*term,y1=one+rec;const base=R.base==='year1'?y1:R.base==='onetime'?one:tcv;const p=Math.max(0,Math.min(100,+o.prob||0))/100;
  return{rate,one,rec,term,tcv,y1,w:base*p,inr:{one:one*rate,rec:rec*rate,tcv:tcv*rate,y1:y1*rate,w:base*p*rate}};}
function fcur(v,cur){return !cur||cur==='INR'?inr(v):CURR[cur][0]+Math.round(v).toLocaleString('en-IN');}
function genOpps(custs){const r=rng(9191),pick=a=>a[Math.floor(r()*a.length)],out=[];let n=3000;
  const W=[['Open',.62],['On Hold',.06],['Won',.2],['Lost',.12]];const pw=()=>{let x=r();for(const w of W){if((x-=w[1])<=0)return w[0];}return 'Open';};const CAT=Object.keys(PCAT);
  custs.forEach(c=>{if(!c.owner||c.status==='Inactive')return;const cnt=c.status==='On hold'?(r()<.4?1:0):1+Math.floor(r()*2.2);
    for(let i=0;i<cnt;i++){const status=i===0&&c.lead?'Open':pw();const by=EMP[c.owner][0];
      const cat=pick(CAT);const prods=[...new Set([pick(PCAT[cat]),pick(PCAT[cat]),r()<.4?pick(PCAT[cat]):''].filter(Boolean))];const sw=OP_CUR==='sw'&&cat==='Software and IIoT';
      const cur=r()<.88?'INR':r()<.65?'USD':'EUR';const rate=CURR[cur][1];
      let oneI=Math.round(6+r()*r()*220)*1e5;let recI=sw||/Services|service/.test(cat)?Math.round(1+r()*22)*1e5:(r()<.3?Math.round(1+r()*7)*1e5:0);if(OP_CUR==='trade'){oneI=Math.round(1+r()*r()*40)*1e5;recI=r()<.5?Math.round(2+r()*30)*1e5:0;}
      const one=cur==='INR'?oneI:Math.round(oneI/rate/1000)*1000,rec=cur==='INR'?recI:Math.round(recI/rate/1000)*1000;const term=rec?pick([3,3,3,5,1]):'';
      const si=status==='Open'?Math.floor(r()*7):status==='On Hold'?Math.floor(r()*5):status==='Won'?6:Math.floor(r()*6);const stage=OSTG[si];
      const age=Math.max(8,Math.min(Math.max(8,-dDiff(c.since)),Math.floor(r()*170)+14));const created=dISO(-age)+'T10:'+p2(Math.floor(r()*50)+10);
      const hist=[{k:'created',d:created,by,t:'Opportunity created'},{k:'stage',d:created,by,t:'Stage set to '+OSTG[0],to:OSTG[0]}];
      for(let j=1;j<=si;j++){const d=dISO(-age+Math.round(age*j/(si+2)))+'T15:00';hist.push({k:'stage',d,by,t:'Stage moved from '+OSTG[j-1]+' to '+OSTG[j],to:OSTG[j]});}
      const cts=c.contacts.filter(x=>x.status==='Active');const sh=cts.slice(0,1+Math.floor(r()*Math.min(3,cts.length))).map((x,k)=>({id:'SH'+n+k,name:x.name,desig:x.designation,dept:x.dept,role:k===0?pick(['Decision maker','Economic buyer']):pick(SH_ROLE),mobile:x.mobile,email:x.email,infl:k===0?'High':pick(INFL)}));
      let close=dISO(Math.floor(r()*110)-12),closure=null,lostReason='',lostComp='',holdReason='',holdUntil='';
      if(status==='Won'){const d=dISO(-Math.floor(r()*age*.3));close=d;closure={date:d,remarks:'Purchase order received',ref:'PO/'+(2600+Math.floor(r()*400))};hist.push({k:'won',d:d+'T16:00',by,t:'Marked won · '+closure.ref});}
      if(status==='Lost'){const d=dISO(-Math.floor(r()*age*.3));close=d;lostReason=pick(OLOST_R);if(lostReason==='Lost to competitor')lostComp=pick(COMPS);closure={date:d,remarks:''};hist.push({k:'lost',d:d+'T16:00',by,t:'Marked lost · '+lostReason+(lostComp?' · to '+lostComp:'')});}
      if(status==='On Hold'){holdReason=pick(HOLD_O);holdUntil=dISO(Math.floor(r()*40)+5);hist.push({k:'hold',d:dISO(-Math.floor(r()*15)-1)+'T12:00',by,t:'Put on hold · '+holdReason});}
      const nextDate=status==='Open'?dISO(Math.floor(r()*24)-6):'';const acts=[],fus=[];
      if(status!=='Lost'){const na=Math.floor(r()*3);for(let k=0;k<na;k++){const at=pick(['call','meeting','demo','email','visit','online']);const d=dISO(-Math.floor(r()*Math.min(age,60)));const a={id:'OA'+n+k,type:at,d,summary:pick(OSUM),by,outcome:pick(['Positive','Neutral','Positive']),contact:sh[0]?sh[0].name:''};acts.push(a);hist.push({k:'act',d:d+'T12:30',by,t:ATYPE[at][3]+' logged · '+a.summary});}}
      if(status==='Open'&&r()<.5)fus.push({id:'OF'+n,d:nextDate<dISO(0)?dISO(1):nextDate,time:pick(['10:30','11:30','15:00','16:30']),type:pick(FU_T),purpose:pick(NEXT_A),status:'Scheduled',remarks:''});
      hist.sort((a,b)=>a.d.localeCompare(b.d));
      const o={id:'OP-'+(++n),name:prods[0]+' '+pick(OPP().suffix),cust:c.code,contact:sh[0]?sh[0].name:'',lead:i===0?c.lead:'',type:i===0&&c.lead?'New business':pick(OTYPES),industry:c.industry,branch:c.branch,owner:c.owner,team:c.team,manager:MGR_OF[c.team],
        rtitle:prods.join(' + ')+' for '+c.city+' plant',rdesc:OPP().rdesc(prods.join(', ').toLowerCase()),problem:pick(PROBS),current:pick(CURSW),expected:pick(EXPS),scope:pick(OPP().scopes),category:cat,products:prods,custom:pick(['None','Minor changes to standard design','Custom fixtures for product variants','Customer-specific reports']),integ:sw?pick(['SAP Business One','Tally','Existing PLCs','None']):'None',
        cur,rate,one,rec,term,prob:status==='Won'?100:status==='Lost'?0:OPROB0[stage],probTouched:false,close,stage,status,nextAction:status==='Open'?pick(NEXT_A):'',nextDate,holdReason,holdUntil,lostReason,lostComp,closure,
        competitor:pick(COMPS),vendor:pick(['None','Local fabricator','In-house maintenance team','Imported system (2014)']),strength:pick(['High','Medium','Low']),advantage:pick(ADVS),criteria:pick(CRITS),
        users:sw?String(10+Math.floor(r()*80)):'',branchesN:String(1+Math.floor(r()*3)),warehouses:String(Math.floor(r()*3)),entities:'1',modules:sw?[...new Set([pick(SW_MODS),pick(SW_MODS)])]:[],migration:sw?pick(['Yes','No']):'No',integration:sw?pick(['ERP','PLC / SCADA','None']):'None',customization:pick(['Low','Medium','None']),training:pick(['Operators','Operators and maintenance','None']),deploy:sw?pick(['Cloud','On-premise','Hybrid']):'On-premise',duration:String(pick([2,3,4,6,8])),
        extRef:si>=4?'QTN/'+(2600+Math.floor(r()*400)):'',sh,hist,notes:[],files:[],acts,fus,created};
      Object.assign(o,genX(r,pick,prods,c));o.value=ocalc(o,RULES0).inr.tcv;out.push(o);}});
  return out.sort((a,b)=>b.created.localeCompare(a.created));}
function loadOpps(custs){try{const x=JSON.parse(localStorage.getItem(OKEY+'.'+OP_CUR));if(Array.isArray(x)&&x.length&&x[0].sh)return x;}catch(e){}return genOpps(custs);}
const FUV0=()=>({tab:'today',q:'',owner:'',type:'',rel:'',page:1,per:10});
const ACV0=()=>({q:'',type:'',period:'30',owner:'',outcome:'',rel:'',page:1,per:10});
const RESCH_R=['Customer asked to reschedule','Contact not reachable','Clash with another meeting','Waiting on internal input','Travel or weather'];
const CANCEL_R=['No longer needed','Duplicate follow-up','Handled in another interaction','Customer declined'];
const FU2A={Call:'call',Visit:'visit',Meeting:'meeting',WhatsApp:'whatsapp',Email:'email'};
const FUT_I={Call:['call','#1747C4','#EEF3FD'],Visit:['location_on','#08705F','#E3F4F1'],Meeting:['handshake','#5B3FC4','#EEEAFB'],WhatsApp:['chat','#127A4D','#E5F4EC'],Email:['mail','#1747C4','#EEF3FD']};
const CITY_LL={Pune:[18.5204,73.8567],Chakan:[18.7606,73.8636],Mumbai:[19.076,72.8777],'Navi Mumbai':[19.033,73.0297],Nashik:[19.9975,73.7898],Aurangabad:[19.8762,75.3433],Ahmedabad:[23.0225,72.5714],Vadodara:[22.3072,73.1812],Surat:[21.1702,72.8311],Vapi:[20.3893,72.9106],Verna:[15.3647,73.9406],Bengaluru:[12.9716,77.5946],Hosur:[12.7409,77.8253],Chennai:[13.0827,80.2707],Coimbatore:[11.0168,76.9558],Hyderabad:[17.385,78.4867],Gurugram:[28.4595,77.0266],Noida:[28.5355,77.391],Ludhiana:[30.901,75.8573],Kanpur:[26.4499,80.3319],Kolkata:[22.5726,88.3639],Jamshedpur:[22.8046,86.2029],Bhubaneswar:[20.2961,85.8245]};
const GEO=300;
const VTYPE=['Relationship visit','Site survey','Product demo','Technical discussion','Commercial negotiation','Installation review','Complaint resolution'];
const VPURP=['Review layout drawings with plant head','Discuss AMC renewal terms','Demonstrate control panel features','Site survey for conveyor routing','Close technical clarifications','Commercial discussion with purchase','Collect feedback on recent installation'];
const VNOTES=['Walked the line with the plant head. They want the layout revised for a second loading bay.','Purchase team confirmed budget; technical sign-off is pending from maintenance.','Demo went well. Operators asked for Marathi labels on the HMI.','Measured the site; civil work needs two weeks before installation can start.','Customer raised a delivery concern; agreed to share a revised schedule.'];
const VNEXT=['Send revised layout by Friday','Share commercial offer','Arrange a reference-site visit','Confirm installation dates','Escalate delivery query to projects'];
const VCANCEL_R=['Customer unavailable','Rescheduled at customer request','Travel disruption','Clash with an urgent escalation'];
const VRESCH_R=['Customer asked to reschedule','Travel disruption','Clash with another visit','Contact unavailable'];
const GEO_R=['Met at the customer’s other plant','GPS drift inside the building','Met at the customer’s head office','Location services were slow'];
const VSC={Planned:['#1747C4','#EEF3FD'],'Checked in':['#08705F','#E3F4F1'],Completed:['#127A4D','#E5F4EC'],Missed:['#C2362B','#FDECEA'],Cancelled:['#4F5B76','#EEF1F6']};
const VKEY='prowess.crm.web.visits.v1';
const VV0=()=>({view:'list',tab:'today',q:'',owner:'',type:'',rel:'',page:1,per:10,week:0,emp:''});
const CALV0=()=>({view:'month',anchor:dISO(0),types:{fu:true,meeting:true,visit:true,reminder:true},owner:'',sel:''});
const NPREF0=()=>({inapp:{lead:true,followup:true,overdue:true,visit:true,opportunity:true,activity:true,announcement:true},email:{lead:true,followup:false,overdue:true,visit:false,opportunity:true,activity:false,announcement:true},push:{lead:true,followup:true,overdue:true,visit:true,opportunity:false,activity:false,announcement:false},remind:'30',digest:'08:00',quiet:true});
const EVC={fu:['#1747C4','#EEF3FD','Follow-up'],meeting:['#5B3FC4','#EEEAFB','Meeting'],visit:['#08705F','#E3F4F1','Visit'],reminder:['#9A5C00','#FFF4E0','Reminder']};
function hsh(s){let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h);}
function siteLL(city,key){const b=CITY_LL[city]||[18.5204,73.8567];const h=hsh(key);return[+(b[0]+((h%200)-100)/3500).toFixed(5),+(b[1]+(((h>>8)%200)-100)/3500).toFixed(5)];}
function hav(a,b){const R=6371000,t=x=>x*Math.PI/180;const dLa=t(b[0]-a[0]),dLo=t(b[1]-a[1]);const x=Math.sin(dLa/2)**2+Math.cos(t(a[0]))*Math.cos(t(b[0]))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(x));}
function simLoc(site,mode,key){const h=hsh(key+mode);const ang=(h%360)*Math.PI/180;const m=mode==='far'?6000+h%3000:mode==='near'?480+h%320:18+h%70;const p=[+(site[0]+m*Math.cos(ang)/111320).toFixed(5),+(site[1]+m*Math.sin(ang)/(111320*Math.cos(site[0]*Math.PI/180))).toFixed(5)];return{lat:p[0],lng:p[1],acc:mode==='far'?40:mode==='near'?28:10+h%14,dist:Math.round(hav(site,p))};}
const fmtM=m=>m>=1000?(m/1000).toFixed(1)+' km':Math.round(m)+' m';
const minOf=hm=>+hm.slice(0,2)*60+ +hm.slice(3,5);
const addMin=(hm,m)=>{const t=Math.max(0,minOf(hm)+m);return p2(Math.floor(t/60)%24)+':'+p2(t%60);};
const isoAdd=(iso,n)=>{const d=new Date(iso+'T00:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const monOf=iso=>{const d=new Date(iso+'T00:00:00');return isoAdd(iso,-((d.getDay()+6)%7));};
function genVisits(custs,leads,opps){const r=rng(5151),pick=a=>a[Math.floor(r()*a.length)],out=[];let n=7000;const now=new Date(),nowM=now.getHours()*60+now.getMinutes();
  const plan={AM:26,NK:12,RD:11,SS:10,KI:11,DN:9,AV:10,SG:8};const TIMES=['10:00','11:30','12:30','14:30','16:00','17:00'];
  Object.keys(plan).forEach(o=>{const E=EMP[o];const cs=custs.filter(c=>c.owner===o&&c.status!=='Inactive');if(!cs.length)return;const ls=leads.filter(l=>l.owner===o&&OPEN.includes(l.status));const os=opps.filter(x=>x.owner===o&&x.status==='Open');const used={};
    for(let i=0;i<plan[o];i++){const fixed=o==='AM'&&i<3;const off=fixed?0:Math.min(14,Math.floor(r()*50)-35);const date=dISO(off);const time=fixed?['10:00','12:30','16:30'][i]:pick(TIMES);if(used[date+time])continue;used[date+time]=1;
      const x=r();let rel,name,city,addr,sub='';
      if(x<.2&&ls.length){const l=pick(ls);rel='L:'+l.id;name=l.company;city=l.city;addr=l.address;sub=l.name;}
      else if(x<.5&&os.length){const op=pick(os);const c=custs.find(cc=>cc.code===op.cust);if(!c)continue;rel='O:'+op.id;name=c.name;city=c.city;addr=c.address;sub=op.name;}
      else{const c=pick(cs);rel='C:'+c.code;name=c.name;city=c.city;addr=c.address;}
      const id='VS-'+(++n),site=siteLL(city,rel),by=E[0],dur=pick([30,60,60,90,120]);
      let status='Planned';if(off<0){const y=r();status=y<.76?'Completed':y<.88?'Planned':'Cancelled';}else if(off===0){const dm=minOf(time)-nowM;status=dm<-120?'Completed':dm<0?'Checked in':'Planned';}
      const joint=r()<.15?MGR_OF[E[1]]:'';const crt=dISO(off-3-Math.floor(r()*7))+'T17:'+p2(Math.floor(r()*50)+10);
      const hist=[{k:'created',d:crt,by:joint&&r()<.5?joint:by,t:'Visit planned for '+fmtD(date)+' at '+time}];
      const v={id,rel,name,sub,city,addr:addr+', '+city,lat:site[0],lng:site[1],owner:o,team:E[1],date,time,dur,vtype:pick(VTYPE),purpose:pick(VPURP),joint,status,checkIn:null,checkOut:null,notes:'',outcome:'',rating:0,nextStep:'',cancelReason:'',files:[],hist,created:crt};
      if(status==='Completed'||status==='Checked in'){const mode=r()<.1?'near':'site';const ci=simLoc(site,mode,id);const t=addMin(time,Math.floor(r()*15)-5);const ok=ci.dist<=GEO;v.checkIn={t,...ci,ok,reason:ok?'':pick(GEO_R)};hist.push({k:'act',d:date+'T'+t,by,t:'Checked in · '+fmtM(ci.dist)+' from site'+(ok?'':' · outside geofence · '+v.checkIn.reason)});}
      if(status==='Completed'){const co=simLoc(site,'site',id+'o');const mins=25+Math.floor(r()*85);const t=addMin(v.checkIn.t,mins);v.checkOut={t,...co,ok:co.dist<=GEO,mins};v.notes=pick(VNOTES);v.outcome=pick(['Positive','Positive','Neutral','Negative']);v.rating=v.outcome==='Positive'?pick([4,5]):v.outcome==='Neutral'?3:pick([2,3]);v.nextStep=pick(VNEXT);hist.push({k:'act',d:date+'T'+t,by,t:'Checked out after '+mins+' min · '+v.outcome});
        if(r()<.3)v.files.push({id:'VF'+n,name:pick(['Site_photo_1.jpg','Panel_room.jpg','Layout_markup.pdf','Visiting_card.jpg']),size:pick(['1.4 MB','820 KB','2.1 MB','96 KB']),d:date+'T'+t,by});}
      if(status==='Cancelled'){v.cancelReason=pick(VCANCEL_R);hist.push({k:'lost',d:dISO(off-1)+'T18:00',by,t:'Visit cancelled · '+v.cancelReason});}
      hist.sort((a,b)=>a.d.localeCompare(b.d));out.push(v);}});
  return out.sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));}
function loadVisits(c,l,o){try{const x=JSON.parse(localStorage.getItem(VKEY));if(Array.isArray(x)&&x.length)return x;}catch(e){}return genVisits(c,l,o);}
function load(){let s={};try{s=JSON.parse(localStorage.getItem(LS)||'{}')}catch(e){}return s;}
class ProwessCrmWeb extends React.Component {
  state=(()=>{const sv=load();const role=sv.role||'sales';const pr=(sv.profiles||{})[role];const LD0=loadLeads();const C0=loadCusts(LD0);let OPR0='mfg';try{OPR0=localStorage.getItem(OPKEY)||'mfg';}catch(e){}applyProf(OPR0);const O0=loadOpps(C0);return{tenant:{...TEN0(),...(sv.tenant||{})},asg:loadAsg(),aq:AQ0(),screen:this.props.startAtLogin===false?'app':(sv.screen||'login'),role,page:({leadform:'leads',custform:'customers',oppform:'opportunities'})[sv.page]||sv.page||'dashboard',collapsed:sv.pinned!==true,sbHover:false,drawer:false,menu:null,q:'',mSearch:false,period:(pr&&pr.period)||'month',from:'2026-11-01',to:'2026-11-10',branch:'all',emp:'all',team:'all',company:sv.company||'sis',drill:null,read:sv.read||{},nf:'all',profiles:sv.profiles||{},draft:null,phoneErr:'',pw:{cur:'',nw:'',cf:''},pwErr:{},toast:'',lid:'',lpw:'',showPw:false,remember:true,errId:'',errPw:'',loading:false,vw:window.innerWidth,leads:LD0,customers:C0,opps:O0,oprof:OP_CUR,visits:loadVisits(C0,LD0,O0),vv:VV0(),calv:CALV0(),visitId:sv.visitId||null,nprefs:{...NPREF0(),...(sv.nprefs||{})},ncv:{f:'all',prefs:false},orules:{...RULES0,...(sv.orules||{})},ov:OV0(),fuv:FUV0(),acv:ACV0(),oppId:sv.oppId||null,otab:'overview',onote:'',cv:CV0(),kv:KV0(),custId:sv.custId||null,ctab:'timeline',cnote:'',lv:LV0(),cols:{...DEFCOLS,...(sv.cols||{})},savedViews:sv.savedViews||[],leadId:sv.leadId||null,ltab:'timeline',form:null,modal:null,noteText:'',dragOver:null};})();
  searchRef=React.createRef();fileRef=React.createRef();cfileRef=React.createRef();ofileRef=React.createRef();offileRef=React.createRef();vfileRef=React.createRef();
  componentDidMount(){
    this.onResize=()=>this.setState({vw:window.innerWidth});window.addEventListener('resize',this.onResize);
    this.onKey=e=>{if(e.key==='Escape'){this.setState({menu:null,drawer:false,mSearch:false,modal:null});}
      const t=e.target.tagName;if(e.key==='/'&&t!=='INPUT'&&t!=='TEXTAREA'&&this.state.screen==='app'){e.preventDefault();if(this.searchRef.current)this.searchRef.current.focus();else this.setState({mSearch:true});}};
    window.addEventListener('keydown',this.onKey);
    // JWT: an expired or invalid token (401) sends the user back to the login screen
    setUnauthorizedHandler(()=>{
      if(this.state.screen==='app'){
        api.logout();
        this.setState({screen:'login',menu:null,drawer:false,lid:'',lpw:'',loginStep:'creds',otp:'',sso:null});
        this.toast('Session expired. Please sign in again.');
      }
    });
    // A saved "app" screen with a dead token: this call returns 401 and triggers the handler above
    if(this.state.screen==='app')api.get('/auth/me').catch(()=>{});
  }
  componentWillUnmount(){setUnauthorizedHandler(null);window.removeEventListener('resize',this.onResize);window.removeEventListener('keydown',this.onKey);clearTimeout(this.tt);}
  componentDidUpdate(){const s=this.state;{const pl=s.tenant&&s.tenant.admin&&s.tenant.admin.prefs&&s.tenant.admin.prefs.oppLayout;if(pl!==this._pl){const first=this._pl===undefined;this._pl=pl;if(!first&&pl){const k=Object.keys(OPROF).find(x=>OPROF[x].label===pl);if(k)setTimeout(()=>this.switchProf(k,true),0);}}}try{localStorage.setItem(LS,JSON.stringify({screen:s.screen,role:s.role,page:s.page,collapsed:s.collapsed,pinned:!s.collapsed,company:s.company,read:s.read,profiles:s.profiles,cols:s.cols,savedViews:s.savedViews,leadId:s.leadId,custId:s.custId,oppId:s.oppId,orules:s.orules,visitId:s.visitId,nprefs:s.nprefs,tenant:s.tenant}));if(s.visits!==this._sv){this._sv=s.visits;localStorage.setItem(VKEY,JSON.stringify(s.visits));}if(s.opps!==this._so){this._so=s.opps;localStorage.setItem(OKEY+'.'+OP_CUR,JSON.stringify(s.opps));}if(s.asg!==this._sa){this._sa=s.asg;localStorage.setItem(AKEY,JSON.stringify(s.asg));}if(s.leads!==this._sl){this._sl=s.leads;localStorage.setItem(LKEY,JSON.stringify(s.leads));}if(s.customers!==this._sc){this._sc=s.customers;localStorage.setItem(CKEY,JSON.stringify(s.customers));}}catch(e){}}
  switchProf(p,fromSettings){if(!OPROF[p]||p===this.state.oprof)return;applyProf(p);try{localStorage.setItem(OPKEY,p);}catch(e){}const O=loadOpps(this.state.customers);const lbl=OPROF[p].label;if(!fromSettings)this._pl=lbl;
    this.setState(s=>({oprof:p,opps:O,ov:OV0(),form:s.form&&s.form.kind==='opp'?null:s.form,oppId:O.some(o=>o.id===s.oppId)?s.oppId:null,tenant:!fromSettings&&s.tenant&&s.tenant.admin?{...s.tenant,admin:{...s.tenant.admin,prefs:{...s.tenant.admin.prefs,oppLayout:lbl}}}:s.tenant}));this.toast('Opportunity layout: '+lbl+'. Showing demo opportunities for this layout.');}
  toast(m){clearTimeout(this.tt);this.setState({toast:m});this.tt=setTimeout(()=>this.setState({toast:''}),2800);}
  profile(role){return this.state.profiles[role]||DEF_PROFILE(USERS[role]);}
  go(page,drill,lvp){const cur=this.state.page,ov=this.state.lv.view;const lvU=page==='assign'?{...LV0(),view:ov,f:{...F0,owner:'none'}}:lvp?{...LV0(),view:ov,...lvp,f:{...F0,...(lvp.f||{})}}:(page==='leads'&&cur==='assign')?{...LV0(),view:ov}:this.state.lv;this.setState({lv:lvU,page,drill:drill||null,menu:null,drawer:false,mSearch:false,q:page==='dashboard'?'':this.state.q});const m=document.querySelector('main');if(m)m.scrollTop=0;}
  setRole(role){const u=USERS[role];this.setState({role,company:u.companies.includes(this.state.company)?this.state.company:'sis',branch:'all',emp:'all',team:'all',period:this.profile(role).period,menu:null,draft:null,phoneErr:'',drill:null,page:['lead','leadform'].includes(this.state.page)?'leads':['customer','custform'].includes(this.state.page)?'customers':['opp','oppform'].includes(this.state.page)?'opportunities':this.state.page==='visit'?'visits':this.allowed(role,this.state.page)?this.state.page:'dashboard',lv:LV0(),cv:CV0(),kv:KV0(),ov:OV0(),fuv:FUV0(),acv:ACV0(),vv:VV0(),calv:CALV0(),form:null,modal:null});this.toast('Viewing as '+u.name+' · '+u.role);}
  allowed(role,page){return page!=='assign'||role!=='sales';}
  signIn(){const s=this.state;const id=s.lid.trim();let errId='',errPw='';
    if(!id)errId='Enter your employee ID or work email';else if(id.includes('@')&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(id))errId='Enter a valid work email';
    if(!s.lpw)errPw='Enter your password';else if(s.lpw.length<6)errPw='Password must be at least 6 characters';
    if(errId||errPw){this.setState({errId,errPw});return;}
    this.setState({loading:true,errId:'',errPw:''});
    api.login(id,s.lpw).then(r=>{
      const rl=String((r.user&&r.user.role)||'').toLowerCase();
      const role=ORDER.includes(rl)?rl:(rl==='admin'?'director':'sales'); // admin has no screen of its own yet
      this.enter(role);
    }).catch(e=>{
      this.setState({loading:false,errPw:e&&e.message?e.message:'Sign-in failed. Try again.'});
    });}
  verifyOtp(){const s=this.state;const c=(s.otp||'').trim();if(!/^\d{6}$/.test(c)){this.setState({errOtp:'Enter the 6-digit code'});return;}this.setState({loading:true,errOtp:''});setTimeout(()=>this.enter(s.pendingRole||'sales'),600);}
  sso(p){if(this.state.sso)return;this.setState({sso:p});setTimeout(()=>this.enter('sales'),1100);}
  enter(role){this.setState({screen:'app',role,loading:false,loginStep:'creds',otp:'',sso:null,page:'dashboard',lpw:'',company:'sis',branch:'all',emp:'all',team:'all',period:this.profile(role).period,drill:null,menu:null});}
  menu(m){this.setState(s=>({menu:s.menu===m?null:m}));}
  renderVals(){
    const s=this.state,role=s.role,u=USERS[role],vw=s.vw;
    const isMobile=vw<600,isTablet=vw<1024&&!isMobile;
    const mode=isMobile?'none':isTablet?'rail':'full';
    const sbPinned=mode==='full'&&!s.collapsed;const sbOverlay=!s.drawer&&!sbPinned&&mode!=='none'&&s.sbHover;const sbExpanded=s.drawer||sbPinned||sbOverlay;
    const sbW=sbExpanded?'256px':'72px';
    const sbInline=sbOverlay||mode==='full'||(mode==='rail'&&!s.drawer);
    const mainW=vw-(mode==='none'?0:(sbPinned||sbOverlay)?256:72);
    const comp=COMPANIES[s.company];
    const pIdx=PERIODS.findIndex(p=>p[0]===s.period);
    let pf=PERIODS[pIdx][2],plabel=PERIODS[pIdx][1].toLowerCase();
    const rangeErr=s.period==='custom'&&s.from&&s.to&&s.to<s.from;
    if(s.period==='custom'){const d=Math.max(1,Math.round((new Date(s.to)-new Date(s.from))/864e5)+1);pf=rangeErr?0:d/30;const f=x=>new Date(x).toLocaleDateString('en-GB',{day:'2-digit',month:'short'});plabel=rangeErr?'invalid range':f(s.from)+' – '+f(s.to);}
    const bShare=s.branch==='all'?1:((BSHARE[role]||{})[s.branch]||1);
    const empRow=role==='manager'&&s.emp!=='all'?TEAM.find(t=>t.n===s.emp):null;
    const rankRow=role==='director'&&s.emp!=='all'?RANK.find(t=>t.n===s.emp):null;
    const teamRow=role==='director'&&s.team!=='all'?REGIONS.find(r=>r.n===s.team):null;
    const sf=comp.factor*bShare*(empRow?empRow.share:1)*(teamRow?teamRow.share:1)*(rankRow?.05:1);
    const f=pf*sf;
    const read=s.read;
    const nlist=this.notifList(role,s.company);
    const unread=nlist.filter(n=>!read[n[0]]).length;
    const drillTo=(page,from,chips,lvp)=>()=>this.go(page,{from,chips:chips.concat([PERIODS[pIdx][0]==='custom'?plabel:PERIODS[pIdx][1]]).concat(s.branch!=='all'?[s.branch]:[]).concat(s.emp!=='all'?[s.emp]:[]).concat(s.team!=='all'?[s.team+' region']:[])},lvp);
    const K=(label,value,sub,icon,c,onClick,subFg)=>({label,value,sub,icon,fg:c[0],bg:c[1],onClick,subFg:subFg||'#4F5B76'});
    const CB=['#1747C4','#EEF3FD'],CT=['#08705F','#E3F4F1'],CV=['#5B3FC4','#EEEAFB'],CA=['#9A5C00','#FFF4E0'],CR=['#C2362B','#FDECEA'],CG=['#127A4D','#E5F4EC'];
    let kpis=[],kOpts=[4,2];
    const v={};const LD=this.scoped(role,s.company);const CDs=this.cscoped(role,s.company);const ODs=this.oscoped(role,s.company);const odOpen=ODs.filter(o=>o.status==='Open');const FA=this.fuAll(role,s.company).filter(x=>x.fu.status==='Scheduled');const fuToday=FA.filter(x=>x.fu.d===dISO(0)).length,fuOver=FA.filter(x=>x.fu.d<dISO(0)).length;const odSum=odOpen.reduce((a,o)=>a+o.value,0),odW=odOpen.reduce((a,o)=>a+ocalc(o,s.orules).inr.w,0);const todayI=dISO(0);const openL=LD.filter(l=>OPEN.includes(l.status));const unassignedN=LD.filter(l=>!l.owner&&OPEN.includes(l.status)).length;const perDays={today:1,week:7,month:30,quarter:90}[s.period]||30;const VDs=this.vscoped(role,s.company);const vDue=VDs.filter(x=>x.date<=dISO(0)&&x.date>=dISO(-perDays)&&x.status!=='Cancelled'&&!(x.date===dISO(0)&&x.status==='Planned'));const vDone=vDue.filter(x=>x.status==='Completed');const vRate=vDue.length?Math.round(vDone.length/vDue.length*100):0;
    if(role==='sales'){
      kpis=[K('My total leads',num(LD.length),num(openL.length)+' open','person_search',CB,drillTo('leads','',[],{})),
        K('New leads',num(LD.filter(l=>dDiff(l.created)>-perDays).length),'Received '+plabel,'person_add',CB,drillTo('leads','',[],{f:{created:String(perDays)}})),
        K('Active leads',num(LD.filter(l=>['Contacted','Qualified'].includes(l.status)).length),LD.filter(l=>l.status==='Qualified').length+' qualified · '+LD.filter(l=>l.status==='Contacted').length+' contacted','bolt',CV,drillTo('leads','',[],{status:'active'})),
        K('My opportunities',num(odOpen.length),inr(odSum)+' open pipeline','trending_up',CA,()=>this.goOpps({})),
        K("Today's follow-ups",num(fuToday),'On your leads and customers','event_repeat',CT,()=>this.goFu('today')),
        K('Overdue follow-ups',num(fuOver),'Need rescheduling or action','schedule',CR,()=>this.goFu('overdue'),'#C2362B'),
        K('Planned visits',num(VDs.filter(x=>x.status==='Planned'&&x.date>=dISO(0)).length),VDs.filter(x=>x.date===dISO(0)&&x.status!=='Cancelled').length+' today · upcoming','location_on',CT,()=>this.goVisits('upcoming')),
        K('Completed visits',num(vDone.length),vRate+'% of '+vDue.length+' due · last '+perDays+' days','where_to_vote',CG,()=>this.goVisits('completed'),'#127A4D')];
      const tot=ACT.calls.map((c,i)=>c+ACT.meet[i]+ACT.visits[i]);const max=Math.max(...tot,100);
      v.actChart=MONTHS.map((m,i)=>({label:m,total:tot[i],h:(tot[i]/max*84)+'%',op:i===5?.6:1,tip:`${m}: ${ACT.calls[i]} calls, ${ACT.meet[i]} meetings, ${ACT.visits[i]} visits`,segs:[{h:(ACT.calls[i]/tot[i]*100)+'%',c:'#1747C4'},{h:(ACT.meet[i]/tot[i]*100)+'%',c:'#7C98DF'},{h:(ACT.visits[i]/tot[i]*100)+'%',c:'#0A8F7F'}]}));
      v.actLegend=[{t:'Calls',c:'#1747C4'},{t:'Meetings',c:'#7C98DF'},{t:'Visits',c:'#0A8F7F'}];
      v.actTarget='90';v.actTargetPos=(90/max*84*210/100+0)+'px';
      v.schedule=this.calEvents(role,s.company).filter(e=>!e.done&&e.time&&(e.date===dISO(0)||e.date===dISO(1))&&e.kind!=='reminder').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,5).map(e=>{const t=TYPE[e.kind==='visit'?'visit':e.kind==='meeting'?'meeting':'followup'];const day=e.date===dISO(0)?'Today':'Tomorrow';return{time:e.time,day,dayFg:day==='Today'?'#1747C4':'#66718A',icon:t[0],fg:t[1],bg:t[2],type:t[3],title:e.title,party:e.sub,onClick:()=>e.vid?this.openVisit(e.vid):this.openRec(e.src,e.rid,'fus')};});
      v.recent=this.actAll(role,s.company).sort((a,b)=>b.a.d.localeCompare(a.a.d)).slice(0,4).map(x=>{const t=ATYPE[x.a.type];return{icon:t[0],fg:t[1],bg:t[2],type:t[3],party:x.name,when:fmtDS(x.a.d),text:x.a.summary};});
      const odL=openL.filter(l=>l.nextFu&&dDiff(l.nextFu)<0).sort((a,b)=>a.nextFu.localeCompare(b.nextFu));v.overdue=odL.slice(0,4).map(l=>{const fu=l.fus.find(x=>x.status==='Scheduled')||{};const dd=-dDiff(l.nextFu);return{party:l.company,purpose:fu.purpose||'Follow-up',contact:l.contact+' · '+l.designation,late:dd+' day'+(dd>1?'s':'')+' late',onClick:()=>this.openLead(l.id)};});v.overdueCount=odL.length;
    } else if(role==='manager'){
      kOpts=[6,3,2];
      const opps=odOpen.length,pv=odSum;
      kpis=[K('Total team leads',num(R(312*sf)),num(R(78*f))+' new '+plabel,'groups',CB,drillTo('leads','',[],{})),
        K('Unassigned leads',num(unassignedN),'Waiting for an owner','assignment_late',CA,drillTo('assign','Dashboard › Unassigned leads',['Owner: None']),'#9A5C00'),
        K('Opportunity pipeline',inr(pv),num(opps)+' open opportunities','trending_up',CV,()=>this.goOpps({})),
        K('Conversion ratio',(empRow?empRow.conv:20)+'%','+2.1 pts vs last period','swap_horiz',CG,drillTo('reports','Dashboard › Conversion ratio',['Report: Lead conversion']),'#127A4D'),
        K('Overdue follow-ups',num(fuOver),'Across the team','schedule',CR,()=>this.goFu('overdue'),'#C2362B'),
        K('Visits completed',num(vDone.length),'of '+num(vDue.length)+' due · last '+perDays+' days','where_to_vote',CT,()=>this.goVisits('completed'))];
      v.stageRows=this.stages('manager',sf);
      const rows=empRow?[empRow]:TEAM;
      const maxL=Math.max(...TEAM.map(t=>t.leads));
      const ob={};openL.forEach(l=>{if(l.owner)ob[l.owner]=(ob[l.owner]||0)+1;});const mxo=Math.max(1,...TEAM.map(t=>ob[t.i]||0));v.empLeads=rows.map(t=>({name:t.n,initials:t.i,leads:ob[t.i]||0,conv:t.conv+'%',pct:((ob[t.i]||0)/mxo*100)+'%',onClick:drillTo('leads','',[],{f:{owner:t.i}})}));
      v.visitRows=rows.map(t=>{const rt=Math.round(t.vd/t.vp*100);return{name:t.n,planned:R(t.vp*pf*comp.factor*bShare),done:R(t.vd*pf*comp.factor*bShare),pct:rt+'%',rate:rt+'%',rateFg:rt>=85?'#127A4D':rt>=80?'#9A5C00':'#C2362B',onClick:drillTo('visits','Employee visit performance',['Employee: '+t.n])};});
      v.fuRows=rows.map(t=>{const rt=Math.round(t.done/t.due*100);return{name:t.n,initials:t.i,due:num(R(t.due*pf*comp.factor*bShare)),done:num(R(t.done*pf*comp.factor*bShare)),overdue:R(t.od*comp.factor*bShare),odFg:t.od>5?'#C2362B':'#0B1630',pct:rt+'%',rate:rt+'%',barC:rt>=90?'#127A4D':'#B26B00',onClick:drillTo('followups','Team follow-up performance',['Employee: '+t.n])};});
      v.unassigned=unassignedN;
      this.pair(v,'manager',sf,'Monthly team performance','New leads and conversions · West team');
    } else {
      kOpts=[5,3,2];
      kpis=[K('Total leads',num(R(1184*sf)),num(R(286*f))+' new '+plabel,'person_search',CB,drillTo('leads','',[],{})),
        K('Total customers',num(CDs.length),'+'+num(CDs.filter(c=>dDiff(c.since)>-perDays).length)+' acquired '+plabel,'apartment',CT,()=>this.go('customers')),
        K('Active opportunities',num(odOpen.length),'Across '+new Set(odOpen.map(o=>o.team)).size+' regions','trending_up',CV,()=>this.goOpps({})),
        K('Opportunity value',inr(odSum),'Weighted '+inr(odW),'currency_rupee',CA,()=>this.goOpps({sort:['value','desc']})),
        K('Lead conversion rate',(teamRow?teamRow.conv:rankRow?rankRow.conv:19)+'%','+1.4 pts vs last period','swap_horiz',CG,drillTo('reports','Dashboard › Lead conversion',['Report: Lead conversion']),'#127A4D')];
      v.stageRows=this.stages('director',sf);
      const mxS=SOURCES[0][1];
      v.sources=SOURCES.map(x=>({label:x[0],count:num(R(x[1]*f*.24)),conv:x[2]+'%',pct:(x[1]/mxS*100)+'%',onClick:drillTo('reports','Lead source analysis',['Source: '+x[0]])}));
      const mxI=INDS[0][1],totI=INDS.reduce((a,b)=>a+b[1],0);
      v.industries=INDS.map(x=>({label:x[0],value:inr(x[1]*sf),share:Math.round(x[1]/totI*100)+'%',pct:(x[1]/mxI*100)+'%',onClick:drillTo('opportunities','Industry-wise potential',['Industry: '+x[0]])}));
      const regs=teamRow?[teamRow]:REGIONS;
      v.regions=regs.map(r=>({name:r.n,branch:r.b,leads:num(R(r.leads*comp.factor)),cust:num(R(r.cust*pf*comp.factor)),opps:num(R(r.opps*comp.factor)),value:inr(r.value*comp.factor),conv:r.conv+'%',convFg:r.conv>=20?'#127A4D':r.conv>=15?'#0B1630':'#C2362B',onClick:drillTo('reports','Business development by region',['Region: '+r.n])}));
      const rk=RANK.filter(r=>(!teamRow||r.r===teamRow.n)&&(!rankRow||r===rankRow));
      v.ranking=rk.map((r,i)=>({rank:RANK.indexOf(r)+1,name:r.n,initials:r.i,region:r.r,won:inr(r.won*comp.factor),opps:r.opps,conv:r.conv+'%',rankBg:RANK.indexOf(r)<3?'#0B1630':'#EEF1F6',rankFg:RANK.indexOf(r)<3?'#fff':'#4F5B76',onClick:drillTo('reports','Employee performance ranking',['Employee: '+r.n])}));
      this.pair(v,'director',sf,'Monthly trends','New leads and conversions · company');
    }
    const avail=mainW-48;
    const cols=kOpts.find(o=>avail/o>=(isMobile?140:175))||2;
    const branches=comp.branches[role]||comp.branches.director;
    const fOpen=k=>s.menu==='f-'+k;
    const mkFilter=(key,label,val,opts)=>({label,value:opts.find(o=>o[0]===val)[1],open:fOpen(key),icon:fOpen(key)?'expand_less':'expand_more',border:val==='all'?'#C9D3E6':'#1747C4',bg:val==='all'?'#fff':'#EEF3FD',onToggle:()=>this.menu('f-'+key),options:opts.map(o=>({label:o[1],active:o[0]===val,bg:o[0]===val?'#EEF3FD':'transparent',onClick:()=>this.setState({[key]:o[0],menu:null})}))});
    const filters=[],locked=[];
    if(branches.length>1)filters.push(mkFilter('branch','Branch',s.branch,[['all','All branches']].concat(branches.map(b=>[b,b]))));else locked.push({label:'Branch',value:branches[0]});
    if(role==='director'&&s.company==='sis')filters.push(mkFilter('team','Sales team',s.team,[['all','All teams']].concat(REGIONS.map(r=>[r.n,r.n+' region']))));
    if(role==='manager')filters.push(mkFilter('emp','Employee',s.emp,[['all','All team members']].concat(TEAM.map(t=>[t.n,t.n]))));
    if(role==='director')filters.push(mkFilter('emp','Employee',s.emp,[['all','All employees']].concat(RANK.map(t=>[t.n,t.n]))));
    if(role==='sales')locked.push({label:'Employee',value:u.name});
    if(role==='manager')locked.push({label:'Sales team',value:'West'});
    const defPeriod=this.profile(role).period;
    // nav
    const navBadge={followups:this.fuAll(role,s.company).filter(x=>x.fu.status==='Scheduled'&&x.fu.d<dISO(0)).length,notifications:unread||0,visits:this.vscoped(role,s.company).filter(v=>v.date===dISO(0)&&(v.status==='Planned'||v.status==='Checked in')).length,assign:role==='sales'?0:unassignedN};
    const nav=NAV.map(([g,items],gi)=>({label:g,showLabel:!!g&&sbExpanded,showRule:!!g&&!sbExpanded,items:items.filter(it=>(it[3]!=='mgr'||role!=='sales')&&(it[3]!=='dir'||role==='director')&&this.perm(role,it[0],'View')&&(it[3]!=='ext'||(s.tenant.mods||{})[it[0]])).map(it=>{const act=s.page===it[0]||(it[0]==='leads'&&(s.page==='lead'||s.page==='leadform'))||(it[0]==='customers'&&(s.page==='customer'||s.page==='custform'))||(it[0]==='opportunities'&&(s.page==='opp'||s.page==='oppform'))||(it[0]==='visits'&&s.page==='visit');const b=navBadge[it[0]];return{label:it[0]==='settings'&&role!=='director'?'Preferences':it[1],icon:it[2],bg:act?'#EEF3FD':'transparent',fg:act?'#1747C4':'#2E3A55',fw:act?800:600,fill:act?1:0,justify:sbExpanded?'flex-start':'center',showLabel:sbExpanded,hasBadge:!!b,badge:b>99?'99+':b,badgeBg:it[0]==='followups'?'#C2362B':'#1747C4',dot:!sbExpanded,onClick:()=>this.go(it[0])};})})).filter(g=>g.items.length);
    // page
    const groupOf=id=>{const g=NAV.find(([_,items])=>items.some(i=>i[0]===id));return g?g[0]:(['lead','leadform','customer','custform','opp','oppform'].includes(id)?'Sales':id==='visit'?'Engagement':'');};
    const scopeWord=role==='sales'?'My':role==='manager'?'Team':'All';
    let pageTitle='Dashboard',mod=null;
    const isDashboard=s.page==='dashboard',isProfile=s.page==='profile';const isExt=EXT_P.includes(s.page)||(s.page==='modsettings'&&role==='director');const isAdmin=s.page==='settings';const isReports=s.page==='reports';const isFB=s.page==='formbuilder'&&role==='director';const isMail=s.page==='mail';const isLeadPage=['leads','assign','lead','leadform'].includes(s.page);const isCustPage=['customers','customer','custform','contacts'].includes(s.page);const isOppPage=['opportunities','opp','oppform'].includes(s.page);
    if(isProfile)pageTitle='My profile';
    else if(isLeadPage){const Lx=s.page==='lead'?s.leads.find(l=>l.id===s.leadId):null;pageTitle=s.page==='assign'?'Lead assignment':s.page==='leadform'?(s.form&&s.form.mode==='edit'?'Edit lead':'New lead'):Lx?Lx.company:(role==='sales'?'My leads':role==='manager'?'Team leads':'All leads');}
    else if(isCustPage){const Cx=s.page==='customer'?s.customers.find(c=>c.code===s.custId):null;pageTitle=s.page==='contacts'?'Contacts':s.page==='custform'?(s.form&&s.form.mode==='edit'?'Edit customer':'New customer'):Cx?Cx.name:(role==='sales'?'My customers':role==='manager'?'Team customers':'All customers');}
    else if(['followups','activities','visits','visit','calendar','notifications'].includes(s.page)){const Vx=s.page==='visit'?s.visits.find(v=>v.id===s.visitId):null;pageTitle=s.page==='followups'?scopeWord+' follow-ups':s.page==='activities'?scopeWord+' activities':s.page==='visits'?scopeWord+' visits':s.page==='visit'?(Vx?Vx.name:'Visit'):s.page==='calendar'?'Calendar':'Notifications';}
    else if(isOppPage){const Ox=s.page==='opp'?s.opps.find(o=>o.id===s.oppId):null;pageTitle=s.page==='oppform'?(s.form&&s.form.mode==='edit'?'Edit opportunity':'New opportunity'):Ox?Ox.name:scopeWord+' opportunities';}
    else if(isFB){pageTitle='Lead form builder';}
    else if(isMail){pageTitle='Mail';}
    else if(isAdmin){pageTitle='Settings';}
    else if(isReports){pageTitle='Reports';}
    else if(isExt){pageTitle=s.page==='modsettings'?'Industry modules and integrations':(NAV.flatMap(g=>g[1]).find(i=>i[0]===s.page)||[0,'Industry'])[1];}
    else if(!isDashboard){const m=MODS[s.page]||MODS.leads;const base=NAV.flatMap(g=>g[1]).find(i=>i[0]===s.page);pageTitle=s.page==='settings'&&role!=='director'?'Preferences':(['leads','opportunities','followups','activities','visits'].includes(s.page)?scopeWord+' '+base[1].toLowerCase():base[1]);
      const admin=s.page==='settings'||s.page==='formbuilder';
      mod={title:pageTitle,phase:m[0]+' of the web build',headline:admin&&role!=='director'?'Administration needs the Management role':m[1]+' is built in '+m[0],icon:m[2],feats:m[3],scope:(role==='sales'?'Records assigned to you':role==='manager'?'Records owned by the West team':'Records across the company')+' · '+comp.name,
        desc:admin&&role!=='director'?'You can manage your own preferences from My profile. Company configuration, users, roles and masters are visible to Management and administrators only.':'This module is scheduled after Phase 1 review. Dashboard drill-downs, search results and quick-create actions already route here with their filters, so the links will open real records once the module is built.'};}
    const crumbs=[{t:comp.label},{t:isDashboard?'Home':isProfile?'Account':groupOf(s.page)||'Home'},{t:pageTitle}].map((c,i,a)=>({...c,sep:i<a.length-1,fw:i===a.length-1?700:500,fg:i===a.length-1?'#0B1630':'#66718A'}));
    // search
    const q=s.q.trim().toLowerCase();
    const vis=SEARCH.filter(r=>!['Lead','Customer','Contact','Opportunity','Follow-up','Activity'].includes(r[0])&&(!u.owners||u.owners.includes(r[5])));
    const res=q?vis.filter(r=>(r[3]+' '+r[4]+' '+r[0]).toLowerCase().includes(q)).slice(0,8):[];
    const leadRes=q?LD.filter(l=>(l.id+' '+l.company+' '+l.name+' '+l.contact+' '+l.city).toLowerCase().includes(q)).slice(0,4).map(l=>({type:'Lead',icon:'person_search',title:l.company,sub:l.name+' · '+l.id+' · '+l.status,fg:SICON.Lead[0],bg:SICON.Lead[1],onClick:()=>{this.setState({q:''});this.openLead(l.id);}})):[];const CS=this.cscoped(role,s.company);const custRes=q?CS.filter(c=>(c.code+' '+c.name+' '+c.city+' '+c.gstin).toLowerCase().includes(q)).slice(0,3).map(c=>({type:'Customer',icon:'apartment',title:c.name,sub:c.code+' · '+c.city+' · '+c.status,fg:SICON.Customer[0],bg:SICON.Customer[1],onClick:()=>{this.setState({q:''});this.openCust(c.code);}})):[];const ctRes=q?CS.flatMap(c=>c.contacts.filter(x=>(x.name+' '+x.mobile+' '+x.email).toLowerCase().includes(q)).map(x=>({type:'Contact',icon:'contacts',title:x.name,sub:(x.designation||'Contact')+' · '+c.name,fg:SICON.Contact[0],bg:SICON.Contact[1],onClick:()=>{this.setState({q:''});this.openCust(c.code,'contacts');}}))).slice(0,3):[];const OS=this.oscoped(role,s.company);const oppRes=q?OS.filter(o=>(o.id+' '+o.name+' '+o.product).toLowerCase().includes(q)).slice(0,3).map(o=>({type:'Opportunity',icon:'trending_up',title:o.name,sub:o.id+' · '+inr(o.value)+' · '+o.stage,fg:SICON.Opportunity[0],bg:SICON.Opportunity[1],onClick:()=>{this.setState({q:''});this.openOpp(o.id);}})):[];const pre8=leadRes.concat(custRes,ctRes,oppRes);const results=pre8.concat(res.slice(0,Math.max(0,8-pre8.length)).map(r=>({type:r[0],icon:r[1],title:r[3],sub:r[4],fg:SICON[r[0]][0],bg:SICON[r[0]][1],onClick:()=>this.go(r[2],{from:'Search › '+r[0],chips:[r[3]]})})));
    // notifs
    const nfShown=nlist.filter(n=>s.nf==='all'||(s.nf==='unread'&&!read[n[0]])||(s.nf==='mentions'&&['announcement','activity'].includes(n[1]))||(s.nf==='alerts'&&['overdue','followup','visit'].includes(n[1])));
    const notifs=nfShown.slice(0,10).map(n=>{const t=NTYPE[n[1]];const un=!read[n[0]];return{title:n[2],text:n[3],when:n[4],icon:t[0],ifg:t[1],ibg:t[2],unread:un,bg:un?'#F7F9FE':'#fff',fw:un?800:600,onClick:()=>{this.setState({read:{...s.read,[n[0]]:true}});if(n[5]){n[5]();return;}const pg={lead:'leads',followup:'followups',overdue:'followups',visit:'visits',opportunity:'opportunities',activity:'activities',announcement:'notifications'}[n[1]];this.go(pg==='leads'&&role!=='sales'&&n[0]==='m1'?'assign':pg,{from:'Notification',chips:[n[2]]});}};});
    const nfTabs=[['all','All'],['unread','Unread ('+unread+')'],['alerts','Reminders'],['mentions','Assigned & announcements']].map(t=>({label:t[1],bg:s.nf===t[0]?'#0B1630':'#fff',fg:s.nf===t[0]?'#fff':'#0B1630',border:s.nf===t[0]?'#0B1630':'#D5DCE8',onClick:()=>this.setState({nf:t[0]})}));
    // profile
    const pr=this.profile(role);const d=s.draft||pr;
    const setD=patch=>this.setState({draft:{...d,...patch}});
    const pw=s.pw,pe=s.pwErr;
    const pwFields=[['cur','Current password'],['nw','New password'],['cf','Confirm new password']].map(([k,l])=>({label:l,value:pw[k],onChange:e=>this.setState({pw:{...pw,[k]:e.target.value},pwErr:{...pe,[k]:''}}),err:pe[k]||'',hasErr:!!pe[k],border:pe[k]?'#C2362B':'#C9D3E6'}));
    const toggles=[['email','Email notifications','Assignments and daily summaries by email'],['inapp','In-app notifications','Bell alerts while you are signed in'],['remind','Follow-up reminders','30 minutes before each scheduled follow-up'],['digest','Weekly digest','Monday morning pipeline summary']].map(([k,t,dd])=>({t,d:dd,bg:d[k]?'#1747C4':'#C9D3E6',left:d[k]?'19px':'3px',onClick:()=>setD({[k]:!d[k]})}));
    const roleItems=ORDER.map(k=>({role:USERS[k].role,name:USERS[k].name,initials:USERS[k].initials,scope:USERS[k].scope,active:k===role,bg:k===role?'#EEF3FD':'transparent',border:k===role?'#1747C4':'#D5DCE8',onClick:()=>this.setRole(k)}));
    const anyMenu=!!s.menu&&s.menu!=='search'||(s.menu==='search'&&!!q);
    return {
      startAtLogin:this.props.startAtLogin,
      isLogin:s.screen==='login',isApp:s.screen==='app',showLoginArt:vw>=900,hideLoginArt:vw<900,
      markWhite:mark(36,'#fff','#1747C4'),markCrmXL:mark(56,'#0A8F7F','#fff'),markCrm40:mark(40,'#0A8F7F','#fff'),markCrm32:mark(32,'#0A8F7F','#fff'),
      changeWorkspace:()=>this.toast('Workspaces are linked to your Prowess ID. Switching is not active in this prototype.'),
      lid:s.lid,lpw:s.lpw,onLid:e=>this.setState({lid:e.target.value,errId:''}),onLpw:e=>this.setState({lpw:e.target.value,errPw:''}),onLoginKey:e=>{if(e.key==='Enter')this.signIn();},
      idBorder:s.errId?'#C2362B':'#C9D3E6',pwBorder:s.errPw?'#C2362B':'#C9D3E6',errId:s.errId,errPw:s.errPw,hasErrId:!!s.errId,hasErrPw:!!s.errPw,
      pwType:s.showPw?'text':'password',pwIcon:s.showPw?'visibility_off':'visibility',togglePw:()=>this.setState({showPw:!s.showPw}),
      remBorder:s.remember?'#1747C4':'#9AA6BE',remBg:s.remember?'#1747C4':'#fff',remIcon:s.remember?'check':'',toggleRemember:()=>this.setState({remember:!s.remember}),
      forgot:()=>this.toast('A reset link will be sent to your work email. Not active in this prototype.'),
      signIn:()=>this.signIn(),isLoading:s.loading,signLabel:s.loading?'Signing in…':'Sign in',
      stepCreds:(s.loginStep||'creds')==='creds',stepMfa:s.loginStep==='mfa',backToCreds:()=>this.setState({loginStep:'creds',otp:'',errOtp:''}),
      mfaUser:(USERS[s.pendingRole||'sales']||{}).email||s.lid,otp:s.otp||'',onOtp:e=>this.setState({otp:e.target.value.replace(/\D/g,'').slice(0,6),errOtp:''}),onOtpKey:e=>{if(e.key==='Enter')this.verifyOtp();},
      otpBorder:s.errOtp?'#C2362B':'#C9D3E6',errOtp:s.errOtp,hasErrOtp:!!s.errOtp,verifyOtp:()=>this.verifyOtp(),verifyLabel:s.loading?'Verifying…':'Verify and continue',
      trustBorder:s.trust?'#1747C4':'#9AA6BE',trustBg:s.trust?'#1747C4':'#fff',trustIcon:s.trust?'check':'',toggleTrust:()=>this.setState({trust:!s.trust}),
      resendOtp:()=>this.toast('A code has been sent to your registered mobile. Not active in this prototype.'),backupCode:()=>this.toast('Backup codes are issued by your administrator. Not active in this prototype.'),
      ssoMs:()=>this.sso('ms'),ssoGoogle:()=>this.sso('google'),ssoSaml:()=>this.sso('saml'),
      ssoMsLabel:s.sso==='ms'?'Redirecting to Microsoft…':'Continue with Microsoft',ssoGLabel:s.sso==='google'?'Redirecting to Google…':'Continue with Google',ssoSLabel:s.sso==='saml'?'Redirecting to your identity provider…':'Sign in with SSO (SAML)',
      changeLang:()=>this.toast('Hindi and Marathi are planned. Only English is available in this prototype.'),loginHelp:()=>this.toast('Contact your Prowess administrator or support@prowess.app.'),
      spinner:H('span',{style:{width:16,height:16,borderRadius:8,border:'2.5px solid rgba(255,255,255,.35)',borderTopColor:'#fff',display:'inline-block',animation:'pspin .8s linear infinite'}}),
      demoUsers:ORDER.map(k=>({initials:USERS[k].initials,role:USERS[k].role,name:USERS[k].name,onClick:()=>{this.setState({lid:USERS[k].email,lpw:'demo1234',loading:true});setTimeout(()=>this.enter(k),500);}})),
      showSidebar:mode!=='none'||s.drawer,sbW,sbPos:sbInline?'relative':'fixed',sbShadow:!sbInline?'0 20px 48px rgba(11,22,48,.22)':'none',sbMr:'0',sbEnter:()=>{clearTimeout(this._sbT);if(!this.state.sbHover)this._sbT=setTimeout(()=>this.setState({sbHover:true}),120);},sbLeave:()=>{clearTimeout(this._sbT);this._sbT=setTimeout(()=>this.setState({sbHover:false}),200);},sbBlur:e=>{const n=e.relatedTarget;if(!n||!e.currentTarget.contains(n)){clearTimeout(this._sbT);this.setState({sbHover:false});}},sbFocus:()=>{clearTimeout(this._sbT);if(!this.state.sbHover)this.setState({sbHover:true});},sbExpanded,sbJustify:sbExpanded?'flex-start':'center',
      sbSpacer:mode==='rail'&&s.drawer,drawerOpen:s.drawer,openDrawer:()=>this.setState({drawer:true,menu:null}),closeDrawer:()=>this.setState({drawer:false}),
      showCollapseBtn:(mode==='full'&&sbExpanded)||s.drawer,collapseIcon:s.drawer?'close':s.collapsed?'push_pin':'keyboard_double_arrow_left',collapseTitle:s.collapsed?'Keep sidebar open':'Auto-hide sidebar',
      toggleCollapse:()=>s.drawer?this.setState({drawer:false}):this.setState({collapsed:!s.collapsed,sbHover:false}),
      nav,user:u,goProfile:()=>this.go('profile'),logout:()=>{api.logout();this.setState({screen:'login',menu:null,drawer:false,lid:'',lpw:'',loginStep:'creds',otp:'',sso:null});},openHelp:()=>this.setState({menu:'help',drawer:false}),
      showBurger:mode!=='full',showCrumbs:!isMobile,crumbs,pageTitle,
      showSearchInput:vw>=1100,showSearchIcon:vw<1100,searchRef:this.searchRef,q:s.q,onQ:e=>this.setState({q:e.target.value,menu:'search'}),openSearch:()=>this.setState({menu:'search'}),
      searchOpen:s.menu==='search'&&!!q,searchBorder:s.menu==='search'?'#1747C4':'#E2E7F0',results,noResults:!!q&&!results.length,searchHead:results.length+' result'+(results.length===1?'':'s')+' in '+(role==='sales'?'your records':role==='manager'?'West team records':'all records'),
      mSearchOpen:vw<1100&&s.mSearch,toggleMSearch:()=>this.setState({mSearch:!s.mSearch,q:''}),
      createOpen:s.menu==='create',toggleCreate:()=>this.menu('create'),showCreateLabel:vw>=760,createPad:vw>=760?'14px 0 10px':'10px',
      createItems:CREATE.map(c=>({label:c[1],icon:c[2],key:c[3],onClick:()=>{this.setState({menu:null});if(c[0]==='lead')this.newLead();else if(c[0]==='customers')this.newCust();else if(c[0]==='contacts')this.openContact('','');else if(c[0]==='opportunities')this.newOpp();else if(c[0]==='followups')this.newFu('');else if(c[0]==='activities')this.newAct('');else if(c[0]==='visits')this.planVisit('');else this.go(c[0],{from:'Quick create',chips:[c[1]+' form']});}})),
      notifOpen:s.menu==='notif',toggleNotif:()=>this.menu('notif'),unread,hasUnread:unread>0,notifBtnBg:s.menu==='notif'?'#F5F7FB':'transparent',notifRight:isMobile?'-96px':'0',
      notifs,noNotifs:!notifs.length,nfTabs,markAllRead:()=>{const r={...s.read};nlist.forEach(n=>r[n[0]]=true);this.setState({read:r});},goNotifications:()=>this.go('notifications'),
      showHelpBtn:vw>=760,helpOpen:s.menu==='help',toggleHelp:()=>this.menu('help'),
      helpItems:[{icon:'menu_book',t:'Help centre',d:'Guides for leads, follow-ups and visits',onClick:()=>{this.setState({menu:null});this.toast('Help centre opens in a new tab in production.');}},{icon:'keyboard',t:'Keyboard shortcuts',d:'/ to search · Esc to close menus',onClick:()=>{this.setState({menu:null});this.toast('Press / anywhere to search. Esc closes menus.');}},{icon:'support_agent',t:'Contact support',d:'support@innovativeinformatics.in · Mon–Sat 9:30–18:30',onClick:()=>{this.setState({menu:null});this.toast('Support ticket form is not active in this prototype.');}}],
      showTenant:vw>=900,showTenantText:vw>=1440,tenantOpen:s.menu==='tenant',toggleTenant:()=>this.menu('tenant'),
      company:{...comp,features:comp.features.map(([t,on])=>({t:on?t:t+' · not in plan',icon:on?'check_circle':'block',fg:on?'#127A4D':'#66718A'}))},
      branchLabel:s.branch==='all'?(branches.length>1?'All branches':branches[0]):s.branch,
      companies:u.companies.map(id=>{const c=COMPANIES[id];return{...c,active:id===s.company,bg:id===s.company?'#EEF3FD':'transparent',onClick:()=>{this.setState({company:id,branch:'all',emp:'all',team:'all',menu:null});this.toast('Switched to '+c.name);}};}),
      branchChips:(branches.length>1?[['all','All branches']]:[]).concat(branches.map(b=>[b,b])).map(([k,l])=>{const on=s.branch===k||(branches.length===1);return{label:l,bg:on?'#1747C4':'#fff',fg:on?'#fff':'#0B1630',border:on?'#1747C4':'#D5DCE8',onClick:()=>branches.length>1&&this.setState({branch:k})};}),
      showDemoPill:vw>=1100,roleOpen:s.menu==='role',toggleRole:()=>this.menu('role'),roleItems,showRoleInProfile:vw<1100,
      profileOpen:s.menu==='profile',toggleProfile:()=>this.menu('profile'),
      profileItems:[{icon:'person',label:'My profile',onClick:()=>this.go('profile')},{icon:'tune',label:role==='director'?'Settings':'Preferences',onClick:()=>this.go('settings')},{icon:'help',label:'Help and support',onClick:()=>this.setState({menu:'help'})}],
      anyMenu,closeMenus:()=>this.setState({menu:null}),
      isDashboard,isModule:!!mod,isExt,isFB,isMail,isAdmin,isReports,
      repLeads:isReports?this.scoped(role,s.company).map(l=>({id:l.id,owner:l.owner,branch:l.branch||(EMP[l.owner]||[])[2]||'',source:l.source,status:l.status,value:l.value,created:l.created})):[],
      repOpps:isReports?s.opps.filter(o=>this.inRole(role,o.owner)).map(o=>{const rate=o.cur==='INR'?1:(+o.rate||1);return{id:o.id,owner:o.owner,branch:o.branch||(EMP[o.owner]||[])[2]||'',status:o.status,stage:o.stage,prob:o.prob,created:o.created,reason:o.lostReason||o.lostR||'',value:((+o.one||0)+(+o.rec||0)*Math.max(1,+o.term||1))*rate};}):[],
      repFus:isReports?this.fuAll(role,s.company).map(x=>({owner:x.owner,branch:(EMP[x.owner]||[])[2]||'',date:x.fu.d,status:x.fu.status,type:x.fu.type})):[],
      repVisits:isReports?s.visits.filter(v=>this.inRole(role,v.owner)).map(v=>({owner:v.owner,branch:(EMP[v.owner]||[])[2]||'',date:v.date,status:this.vstat(v),gps:!!(v.checkIn&&v.checkIn.ok)})):[],
      repEmps:Object.keys(EMP).filter(k=>this.inRole(role,k)).map(k=>({k,name:EMP[k][0],branch:EMP[k][2]})),
      admUsage:isAdmin?{source:s.leads.reduce((a,l)=>{a[l.source]=(a[l.source]||0)+1;return a;},{}),industry:s.leads.reduce((a,l)=>{a[l.industry]=(a[l.industry]||0)+1;return a;},{}),btype:s.leads.reduce((a,l)=>{if(l.btype)a[l.btype]=(a[l.btype]||0)+1;return a;},{}),lstatus:s.leads.reduce((a,l)=>{a[l.status]=(a[l.status]||0)+1;return a;},{}),stage:s.opps.reduce((a,o)=>{a[o.stage]=(a[o.stage]||0)+1;return a;},{})}:{},
      admRO:role!=='director',repCanExport:this.perm(role,'reports','Export'),admOpenModules:()=>this.go('modsettings'),admOpenFB:()=>this.go('formbuilder'),admUser:USERS[role].name,mainPad:isMail?'10px clamp(8px,1.2vw,16px) 10px':'24px clamp(14px,2.4vw,32px) 48px',mainMax:isMail?'none':'1640px',mainOverflow:isMail&&vw>=600&&(s.vh||window.innerHeight)>=460?'hidden':'auto',mailMe:{...USERS[role],designation:USERS[role].designation},mailLeads:isMail?s.leads.filter(l=>l.email).slice(0,60).map(l=>({id:l.id,company:l.company,contact:l.contact,email:l.email,status:l.status,owner:EMP[l.owner]?EMP[l.owner][0]:'',value:l.value})):[],mailCusts:isMail?s.customers.slice(0,40).map(c=>{const p=(c.contacts||[])[0]||{};return{code:c.code,name:c.name,contact:p.name||'',email:p.email||c.email||'',city:c.city};}):[],mailOpenLead:id=>this.openLead(id),mailOpenCust:code=>this.openCust(code),mailNewLead:o=>{this.setState({form:{mode:'new',data:{...this.blankLead(),...o},errs:{},dupAck:false}});this.go('leadform');},mailNewFu:rel=>this.newFu(rel),mailEvents:isMail?this.calEvents('director',s.company).filter(e=>dDiff(e.date)>=-1&&dDiff(e.date)<=21).map(e=>({date:e.date,time:e.time,title:e.title,owner:e.owner,kind:e.kind})):[],mailEmps:Object.keys(EMP).map(k=>({k,name:EMP[k][0],team:EMP[k][1],branch:EMP[k][2]})),mailMeKey:EMP[USERS[role].initials]?USERS[role].initials:'ME',mailAddFu:(rel,o)=>this.mailAddFu(rel,o),mailLog:(rel,o)=>this.mailLog(rel,o),mailOpenCal:()=>this.go('calendar'),mailLogAct:rel=>this.openModal('ac:new',[],{rel,lock:true,type:'email',date:dISO(0),outcome:'Neutral'}),fbConfig:s.tenant.leadForm||null,fbPublish:cfg=>this.setState(st=>({tenant:{...st.tenant,leadForm:cfg}})),fbLib:(s.tenant.fields||{}).lead||[],fbUser:USERS[role].name+' · Administrator',extPage:s.page==='modsettings'?'settings':s.page,extRole:role,extPeople:Object.keys(EMP).map(k=>({k,name:EMP[k][0],team:EMP[k][1],branch:EMP[k][2]})),extCust:isExt?s.customers.slice(0,80).map(c=>({code:c.code,name:c.name,city:c.city,owner:c.owner})):[],tenant:s.tenant,setTenant:p=>this.setState(st=>({tenant:{...st.tenant,...p}})),extToast:m=>this.toast(m),extLead:(src,over)=>this.simLead(src,over),srcCounts:isExt?s.leads.filter(l=>dDiff(l.created)>=-30).reduce((a,l)=>{a[l.source]=(a[l.source]||0)+1;return a;},{}):{},extAvail:avail,isProfile,mod:mod||{feats:[]},hasDrill:!!s.drill&&!!mod,drill:s.drill||{chips:[]},clearDrill:()=>this.setState({drill:null}),goDashboard:()=>this.go('dashboard'),
      dashLabel:'Dashboard – '+u.role,isSales:role==='sales',isManager:role==='manager',isDirector:role==='director',
      greeting:(new Date().getHours()<12?'Good morning':new Date().getHours()<17?'Good afternoon':'Good evening')+', '+u.name.split(' ')[0],
      dashSub:new Date().toLocaleDateString('en-GB',{weekday:'long',day:'2-digit',month:'short',year:'numeric'})+' · '+u.scope+' · '+comp.name,
      periodLabel:plabel,scopeLabel:s.branch==='all'?(role==='sales'?'Pune HQ':'all branches'):s.branch,
      periods:PERIODS.map(p=>({label:p[0]==='custom'?'Custom range':p[1].replace('This ',''),bg:s.period===p[0]?'#fff':'transparent',fg:s.period===p[0]?'#0B1630':'#4F5B76',shadow:s.period===p[0]?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>this.setState({period:p[0]})})),
      isCustom:s.period==='custom',from:s.from,to:s.to,onFrom:e=>this.setState({from:e.target.value}),onTo:e=>this.setState({to:e.target.value}),hasRangeErr:!!rangeErr,
      filters,lockedFilters:locked,filtersDirty:s.branch!=='all'||s.emp!=='all'||s.team!=='all'||s.period!==defPeriod,resetFilters:()=>this.setState({branch:'all',emp:'all',team:'all',period:defPeriod}),
      kpis,kpiCols:`repeat(${cols},minmax(0,1fr))`,twoCol:avail>=960?'minmax(0,1.55fr) minmax(0,1fr)':'minmax(0,1fr)',halfCol:avail>=860?'minmax(0,1fr) minmax(0,1fr)':'minmax(0,1fr)',
      wideTables:avail>=720,cardTables:avail<720,
      goActivities:()=>this.go('activities'),goCalendar:()=>this.go('calendar'),goOverdue:()=>this.goFu('overdue'),goReports:()=>this.go('reports'),goOpps:()=>this.goOpps({}),goLeads:()=>this.go('leads'),goAssign:()=>this.go('assign',{from:'Unassigned leads',chips:['Owner: None']}),goVisits:()=>this.go('visits'),goFollowups:()=>this.goFu('today'),
      actChart:[],actLegend:[],schedule:[],recent:[],overdue:[],pairChart:[],stageRows:[],empLeads:[],visitRows:[],fuRows:[],sources:[],industries:[],regions:[],ranking:[],
      ...v,
      profileCols:avail>=1000?'minmax(280px,360px) minmax(0,1fr)':'minmax(0,1fr)',
      profileFacts:[{k:'Employee ID',v:u.empId},{k:'Department',v:u.dept},{k:'Branch',v:u.branch},{k:'Territory',v:u.territory},{k:'Reports to',v:u.reportsTo},{k:'Company',v:comp.name}],
      draft:d,onPhone:e=>{setD({phone:e.target.value});this.setState({phoneErr:''});},onAlt:e=>setD({alt:e.target.value}),phoneErr:s.phoneErr,hasPhoneErr:!!s.phoneErr,phoneBorder:s.phoneErr?'#C2362B':'#C9D3E6',
      prefPeriods:PERIODS.slice(0,4).map(p=>({label:p[1],bg:d.period===p[0]?'#EEF3FD':'#fff',fg:d.period===p[0]?'#1747C4':'#0B1630',border:d.period===p[0]?'#1747C4':'#C9D3E6',onClick:()=>setD({period:p[0]})})),
      toggles,pwFields,
      saveProfile:()=>{const digits=(d.phone||'').replace(/\D/g,'').replace(/^91/,'');if(digits.length!==10){this.setState({phoneErr:'Enter a 10-digit Indian mobile number'});return;}this.setState({profiles:{...s.profiles,[role]:d},draft:null,period:d.period});this.toast('Profile saved');},
      discardProfile:()=>{this.setState({draft:null,phoneErr:''});this.toast('Changes discarded');},
      changePw:()=>{const e={};if(!pw.cur)e.cur='Enter your current password';if(pw.nw.length<8||!/\d/.test(pw.nw))e.nw='Use 8+ characters including a number';if(pw.cf!==pw.nw)e.cf='Passwords do not match';if(Object.keys(e).length){this.setState({pwErr:e});return;}this.setState({pw:{cur:'',nw:'',cf:''},pwErr:{}});this.toast('Password updated');},
      ...this.leadVals(role,u,LD,avail,isMobile),
      ...this.custVals(role,u,avail,isMobile),
      ...this.oppVals(role,u,avail,isMobile),
      ...this.engVals(role,u,avail,isMobile),
      ...this.visitVals(role,u,avail),...this.calVals(role,u,avail),...this.notifVals(role,u,avail),
      toast:s.toast,hasToast:!!s.toast
    };
  }
  scopeOf(role){return ((this.state.tenant.admin||{}).scope||{})[role]||({sales:'Own records',manager:'Team',director:'Company'})[role];}
  perm(role,page,act){const P=((this.state.tenant.admin||{}).perms||{})[role];const m=PMOD[page];if(!P||!m)return true;return (P[m]||[]).includes(act);}
  inRole(role,o){const sc=this.scopeOf(role);if(sc==='Company')return true;if(sc==='Branch')return (EMP[o]||[])[2]===(role==='sales'?(EMP.AM||[])[2]:'Pune HQ');if(sc==='Team'||role!=='sales')return (EMP[o]||[])[1]==='West';return o==='AM';}
  scoped(role,company){if(company!=='sis')return [];const L=this.state.leads;return L.filter(x=>this.inRole(role,x.owner));}
  assignable(role){return role==='manager'?['AM','NK','RD','SS']:role==='director'?Object.keys(EMP):[];}
  me(){return USERS[this.state.role].name;}
  setAsg(p){this.setState(st=>({asg:{...st.asg,...p}}));}
  ruleOpts(field){const all=this.assignable(this.state.role);const teams=[...new Set(all.map(k=>EMP[k][1]))];const cities=teams.flatMap(x=>CITIES[x]);return field==='city'?cities.map(c=>c[0]):field==='state'?[...new Set(cities.map(c=>c[1]))]:field==='source'?SRC_L:field==='industry'?IND_L:field==='priority'?['Hot','Warm','Cold']:[];}
  ruleMatch(r,l){if(r.field==='value')return l.value>(+r.val)*1e5;return r.val.split(',').map(x=>x.trim().toLowerCase()).includes(String(l[r.field]||'').toLowerCase());}
  ruleText(r){return r.field==='value'?'estimated value is above '+inr(+r.val*1e5):RFIELD[r.field].toLowerCase()+' is '+r.val.split(',').map(x=>x.trim()).join(' or ');}
  asgPlan(role,ls,o){const s=this.state,cfg=s.asg,all=this.assignable(role);const mem=o.members||all.filter(k=>!cfg.away[k]);const cap=+cfg.cap||40;
    const load={};all.forEach(k=>load[k]=s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status)).length);
    const ind={};s.leads.forEach(l=>{if(l.owner){const k=l.owner+'|'+l.industry;ind[k]=(ind[k]||0)+1;}});
    const plan={},why={};let rr=cfg.rr||0;const method=o.method||cfg.method;
    ls.slice().sort((a,b)=>(PRI[a.priority]-PRI[b.priority])||a.created.localeCompare(b.created)).forEach(l=>{let k='',w='';
      if(o.useRules!==false){const r=cfg.rules.find(r=>r.on&&mem.includes(r.to)&&EMP[r.to][1]===l.team&&(!o.cap||load[r.to]<cap)&&this.ruleMatch(r,l));if(r){k=r.to;w='Rule · '+this.ruleText(r);}}
      if(!k){let c=mem.filter(x=>EMP[x][1]===l.team);if(!c.length)c=mem.slice();if(o.cap)c=c.filter(x=>load[x]<cap);if(!c.length)return;const br=CITY_BR[l.city];
        if(method==='round'){k=c[rr%c.length];rr++;w='Round robin · '+load[k]+' open';}
        else{const sc=x=>load[x]-(method==='smart'?(EMP[x][2]===br?8:0)+Math.min(4,(ind[x+'|'+l.industry]||0)/2):0);k=c.slice().sort((a,b)=>sc(a)-sc(b))[0];
          const bits=[];if(method==='smart'&&EMP[k][2]===br)bits.push('Covers '+l.city);if(method==='smart'&&(ind[k+'|'+l.industry]||0)>=3)bits.push(ind[k+'|'+l.industry]+' '+l.industry+' leads');bits.push(load[k]+' open'+(bits.length?'':' · lightest workload'));w=bits.join(' · ');}}
      plan[l.id]=k;why[l.id]=w;load[k]++;});
    return{plan,why,load,rr};}
  applyPlan(pv,noteFn){const by=this.me(),now=nowISO();this.setState(st=>({leads:st.leads.map(l=>{const k=pv.plan[l.id];if(!k||l.owner===k)return l;const E=EMP[k];return{...l,owner:k,team:E[1],branch:E[2],hist:[...l.hist,{k:'assign',d:now,by,t:'Assigned to '+E[0]+' · '+noteFn(pv.why[l.id]||'')}]};})}));}
  ruleNote(w){return w.startsWith('Rule · ')?'by rule: '+w.slice(7):'';}
  openAssign(ids){const s=this.state;const ls=ids.map(id=>s.leads.find(l=>l.id===id)).filter(Boolean);const owned=ls.some(l=>l.owner);let owner='',why='';
    if(ls.length===1&&!ls[0].owner&&this._sg&&this._sg.plan[ls[0].id]){owner=this._sg.plan[ls[0].id];why=this._sg.why[ls[0].id];}
    else if(ls.length===1){const l=ls[0];const pv=this.asgPlan(s.role,ls,{cap:true,members:this.assignable(s.role).filter(k=>!s.asg.away[k]&&k!==l.owner)});owner=pv.plan[l.id]||'';why=pv.why[l.id]||'';}
    this.openModal('assign',ids,{owner,sugg:owner,sugWhy:why,notify:true,firstFu:!owned});}
  openDistribute(ids){const s=this.state;if(!ids.length)return this.toast('No leads in the queue');this.openModal('distribute',ids,{method:s.asg.method,members:this.assignable(s.role).filter(k=>!s.asg.away[k]),cap:true,rules:true});}
  simLead(src0,over){const s=this.state,role=s.role,cfg=s.asg;const all=this.assignable(role).length?this.assignable(role):['AM'];const rp=a=>a[Math.floor(Math.random()*a.length)];const team=EMP[rp(all)][1];const c=rp(CITIES[team]);const fn=rp(FN),ln=rp(LN),co=rp(PRE)+' '+rp(SUF),prod=rp(PRODUCTS);const id=this.nextId(),now=nowISO();const src=src0||rp(['Website enquiry','IndiaMART','LinkedIn']);const slug=co.toLowerCase().replace(/[^a-z]/g,'').slice(0,16);
    let l={id,name:prod+' enquiry',company:co,contact:fn+' '+ln,designation:rp(DESIG),mobile:'+91 98'+(100+Math.floor(Math.random()*900))+' '+(10000+Math.floor(Math.random()*90000)),alt:'',email:fn.toLowerCase()+'.'+ln.toLowerCase()+'@'+slug+'.in',website:'www.'+slug+'.in',industry:rp(IND_L),btype:rp(BTYPES),source:src,value:Math.round(10+Math.random()*190)*1e5,product:prod,req:'Enquiry received for '+prod.toLowerCase()+' at the '+c[0]+' facility.',country:'India',state:c[1],city:c[0],pincode:c[2]+'21',address:'Plot '+(1+Math.floor(Math.random()*180))+', Industrial Area',owner:'',team,branch:CITY_BR[c[0]]||'',priority:rp(['Hot','Warm','Warm','Cold']),status:'New',created:now,nextFu:'',lostReason:'',custCode:'',hist:[{k:'created',d:now,by:'System',t:'Lead registered · source '+src}],fus:[],acts:[],notes:[],files:[]};
    if(over)l={...l,...over};
    let msg=l.company+' ('+src+') is waiting in the lead assignment queue';
    if(role==='sales'){const E=EMP.AM;l={...l,owner:'AM',team:E[1],branch:E[2],hist:[...l.hist,{k:'assign',d:now,by:'System',t:'Assigned to '+E[0]+' · logged by owner'}]};msg=l.company+' ('+src+') added to your leads';}
    else if(cfg.auto){const pv=this.asgPlan(role,[l],{cap:true});const k=pv.plan[id];if(k){const E=EMP[k],w=pv.why[id];l={...l,owner:k,team:E[1],branch:E[2],hist:[...l.hist,{k:'assign',d:now,by:'System',t:'Assigned to '+E[0]+' · auto-assigned on arrival · '+(this.ruleNote(w)||w)}]};msg=l.company+' ('+src+') auto-assigned to '+E[0];if(cfg.method==='round')this.setAsg({rr:pv.rr});}}
    this.setState(st=>({leads:[l,...st.leads]}));this.toast(msg);}
  asgVals(role,LD,avail){const s=this.state,cfg=s.asg,aq=s.aq,cap=+cfg.cap||40,sla=+cfg.sla||24,nowT=Date.now();const all=this.assignable(role);
    const setAq=p=>this.setState(st=>({aq:{...st.aq,...p}}));
    const hrs=x=>Math.max(0,(nowT-new Date(x).getTime())/36e5);
    const fmtH=h=>h<1?'Under 1h':h<24?Math.floor(h)+'h':Math.floor(h/24)+'d '+Math.floor(h%24)+'h';
    const queue=LD.filter(l=>!l.owner&&OPEN.includes(l.status));const q=aq.q.trim().toLowerCase();
    let ql=queue.filter(l=>(!q||(l.id+' '+l.company+' '+l.name+' '+l.city+' '+l.contact).toLowerCase().includes(q))&&(!aq.pri||l.priority===aq.pri)&&(!aq.breach||hrs(l.created)>sla));
    ql=ql.slice().sort(aq.sort==='value'?(a,b)=>b.value-a.value:aq.sort==='hot'?(a,b)=>(PRI[a.priority]-PRI[b.priority])||a.created.localeCompare(b.created):(a,b)=>a.created.localeCompare(b.created));
    const sg=this.asgPlan(role,queue,{cap:true});this._sg=sg;
    const sel=aq.sel,selIds=ql.filter(l=>sel[l.id]).map(l=>l.id);
    const cb=on=>({cbBg:on?'#1747C4':'#fff',cbBorder:on?'#1747C4':'#9AA6BE',cbIcon:on?'check':''});
    const accept=ids=>{const plan={},why={};ids.forEach(id=>{if(sg.plan[id]){plan[id]=sg.plan[id];why[id]=sg.why[id];}});const ks=Object.keys(plan);if(!ks.length)return this.toast('No suggestion available. Check capacity and availability.');
      this.applyPlan({plan,why},w=>this.ruleNote(w)||'accepted suggestion · '+w);if(cfg.method==='round')this.setAsg({rr:sg.rr});setAq({sel:{}});this.toast(ks.length===1?ls1(ks[0]):ks.length+' leads assigned as suggested'+(ks.length<ids.length?' · '+(ids.length-ks.length)+' left in the queue':''));};
    const ls1=id=>{const l=queue.find(x=>x.id===id);return l.company+' assigned to '+EMP[sg.plan[id]][0];};
    const rows=ql.map(l=>{const h=hrs(l.created),br=h>sla,warn=h>sla/2;const k=sg.plan[l.id],w=sg.why[l.id]||'';const on=!!sel[l.id];const isR=w.startsWith('Rule');
      return{id:l.id,company:l.company,name:l.name,meta:l.id+' · '+l.city+' · '+l.industry+' · '+l.source,pri:l.priority,pfg:PRC[l.priority][0],pbg:PRC[l.priority][1],value:l.value?inr(l.value):'—',
        wait:fmtH(h)+(br?' · late':''),wfg:br?'#C2362B':warn?'#9A5C00':'#127A4D',wbg:br?'#FDECEA':warn?'#FFF4E0':'#E5F4EC',wIcon:br?'timer_off':'timer',
        hasSug:!!k,noSug:!k,sugName:k?EMP[k][0]:'',sugInit:k||'',sugWhy:isR?w.slice(7).replace(/^./,c=>c.toUpperCase()):w,tag:isR?'Rule match':'Suggested',tagFg:isR?'#5B3FC4':'#1747C4',bg:on?'#F3F7FF':'#fff',...cb(on),
        toggle:e=>{e.stopPropagation();this.setState(st=>({aq:{...st.aq,sel:{...st.aq.sel,[l.id]:!st.aq.sel[l.id]}}}));},open:()=>this.openLead(l.id),
        accept:e=>{e.stopPropagation();accept([l.id]);},choose:e=>{e.stopPropagation();this.openAssign([l.id]);}};});
    const breach=queue.filter(l=>hrs(l.created)>sla).length,hot=queue.filter(l=>l.priority==='Hot').length;
    const firsts=[];let a7=0;LD.forEach(l=>{const a=l.hist.find(x=>x.k==='assign');if(a&&dDiff(a.d)>=-30)firsts.push(Math.max(0,(new Date(a.d)-new Date(l.created))/36e5));a7+=l.hist.filter(x=>x.k==='assign'&&dDiff(x.d)>=-7).length;});
    const avgH=firsts.length?firsts.reduce((x,y)=>x+y,0)/firsts.length:0;
    const kpis=[{label:'Waiting in queue',value:num(queue.length),sub:'Open leads with no owner',icon:'inbox',fg:'#1747C4',bg:'#EEF3FD',onClick:()=>setAq({tab:'queue',breach:false,pri:''})},
      {label:'Beyond '+sla+'h SLA',value:num(breach),sub:breach?'Assign these first':'All within target',icon:'timer_off',fg:'#C2362B',bg:'#FDECEA',onClick:()=>setAq({tab:'queue',breach:true})},
      {label:'Hot without owner',value:num(hot),sub:'Priority Hot',icon:'local_fire_department',fg:'#9A5C00',bg:'#FFF4E0',onClick:()=>setAq({tab:'queue',pri:'Hot',breach:false})},
      {label:'Avg. time to assign',value:firsts.length?fmtH(avgH):'—',sub:num(a7)+' assignments in 7 days',icon:'speed',fg:'#127A4D',bg:'#E5F4EC',onClick:()=>setAq({tab:'hist'})}];
    const onRules=cfg.rules.filter(r=>r.on).length;
    const tabs=[['queue','Queue','inbox',queue.length],['rules','Rules and capacity','rule',onRules],['hist','History','history',null]].map(x=>{const a=aq.tab===x[0];return{label:x[1],icon:x[2],count:x[3],hasCount:x[3]!==null,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?'#1747C4':'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>setAq({tab:x[0]})};});
    const sugCnt={};Object.values(sg.plan).forEach(k=>sugCnt[k]=(sugCnt[k]||0)+1);
    const team=all.map(k=>{const open=s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status));const n=open.length,away=!!cfg.away[k],p=n/cap;const col=p>=1?'#C2362B':p>=.8?'#D98A00':'#127A4D';
      return{name:EMP[k][0],initials:k,branch:EMP[k][2]+' · '+EMP[k][1],load:n+' / '+cap,pct:Math.min(100,p*100)+'%',bar:col,meta:open.filter(l=>l.priority==='Hot').length+' hot'+(p>=1?' · at capacity':'')+(sugCnt[k]?' · +'+sugCnt[k]+' suggested':''),
        awayLabel:away?'Away':'Available',awayFg:away?'#9A5C00':'#127A4D',awayBg:away?'#FFF4E0':'#E5F4EC',op:away?.55:1,open:()=>this.go('leads',null,{f:{owner:k}}),
        toggleAway:e=>{e.stopPropagation();this.setAsg({away:{...cfg.away,[k]:!away}});this.toast(away?EMP[k][0]+' is available for new leads':EMP[k][0]+' marked away · no new leads until available');}};});
    const mv=(a,i,j)=>{const b=a.slice();const x=b[i];b[i]=b[j];b[j]=x;return b;};const R0=cfg.rules;
    const rules=R0.map((r,i)=>({n:i+1,cond:this.ruleText(r),to:EMP[r.to]?EMP[r.to][0]+(cfg.away[r.to]?' (away)':''):'—',matches:queue.filter(l=>EMP[r.to]&&EMP[r.to][1]===l.team&&this.ruleMatch(r,l)).length+' in queue now · '+(EMP[r.to]?EMP[r.to][1]+' region only':''),swBg:r.on?'#1747C4':'#C9D3E6',swJ:r.on?'flex-end':'flex-start',op:r.on?1:.5,
      toggle:()=>this.setAsg({rules:R0.map(x=>x.id===r.id?{...x,on:!x.on}:x)}),up:()=>{if(i)this.setAsg({rules:mv(R0,i,i-1)});},down:()=>{if(i<R0.length-1)this.setAsg({rules:mv(R0,i,i+1)});},upOp:i?1:.3,downOp:i<R0.length-1?1:.3,
      edit:()=>this.openModal('asgRule',[],{rid:r.id,field:r.field,vals:r.field==='value'?[]:r.val.split(',').map(x=>x.trim()),amt:r.field==='value'?r.val:'',to:r.to}),
      del:()=>{this.setAsg({rules:R0.filter(x=>x.id!==r.id)});this.toast('Rule deleted');}}));
    const methods=AMETH.map(x=>{const a=cfg.method===x[0];return{label:x[1],desc:x[2],bg:a?'#F3F7FF':'#fff',border:a?'#1747C4':'#E2E7F0',icon:a?'radio_button_checked':'radio_button_unchecked',ifg:a?'#1747C4':'#8A94A8',onClick:()=>this.setAsg({method:x[0]})};});
    const H0=[];LD.forEach(l=>l.hist.forEach(x=>{if(x.k!=='assign')return;const mm=x.t.match(/^(?:Reassigned from (.+?) to|Assigned to) (.+?)(?: · (.*))?$/);if(!mm)return;const note=mm[3]||'';
      const meth=mm[1]?'Reassignment':/^auto/.test(note)?'Auto':/^by rule/.test(note)?'Rule':/^distributed/.test(note)?'Distribution':/^accepted suggestion/.test(note)?'Suggestion':'Manual';H0.push({d:x.d,l,from:mm[1]||'',to:mm[2],note,meth,by:x.by});}));
    H0.sort((a,b)=>b.d.localeCompare(a.d));const HF=H0.filter(h=>aq.hf==='All'||h.meth===aq.hf);
    const histF=['All','Manual','Suggestion','Rule','Auto','Distribution','Reassignment'].map(k=>{const a=aq.hf===k;const n=k==='All'?H0.length:H0.filter(h=>h.meth===k).length;return{label:k+' · '+n,bg:a?'#0B1630':'#fff',fg:a?'#fff':'#0B1630',border:a?'#0B1630':'#C9D3E6',onClick:()=>setAq({hf:k,hn:30})};});
    const hist=HF.slice(0,aq.hn).map(h=>({when:fmtDT(h.d),company:h.l.company,id:h.l.id+' · '+h.l.city,to:h.to,from:h.from,hasFrom:!!h.from,note:h.note,hasNote:!!h.note,meth:h.meth,mfg:AMC[h.meth][0],mbg:AMC[h.meth][1],by:h.by,open:()=>this.openLead(h.l.id)}));
    const fbName=AMETH.find(x=>x[0]===cfg.method)[1].toLowerCase();
    return{aKpis:kpis,aKpiCols:avail>=900?'repeat(4,minmax(0,1fr))':'repeat(2,minmax(0,1fr))',aCols:avail>=1100?'minmax(0,1fr) 340px':'minmax(0,1fr)',aTabs:tabs,aIsQueue:aq.tab==='queue',aIsRules:aq.tab==='rules',aIsHist:aq.tab==='hist',
      aQ:aq.q,onAQ:e=>setAq({q:e.target.value}),aPris:[['','All'],['Hot','Hot'],['Warm','Warm'],['Cold','Cold']].map(x=>{const a=aq.pri===x[0];return{label:x[1],bg:a?'#fff':'transparent',fg:a?'#0B1630':'#4F5B76',sh:a?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>setAq({pri:x[0]})};}),
      toggleBreach:()=>setAq({breach:!aq.breach}),aBreachBg:aq.breach?'#FDECEA':'#fff',aBreachFg:aq.breach?'#C2362B':'#0B1630',aBreachBorder:aq.breach?'#C2362B':'#C9D3E6',
      aSorts:[['old','Oldest'],['hot','Hot first'],['value','Value']].map(x=>{const a=aq.sort===x[0];return{label:x[1],bg:a?'#EEF3FD':'#fff',fg:a?'#11379E':'#0B1630',border:a?'#1747C4':'#C9D3E6',onClick:()=>setAq({sort:x[0]})};}),
      distributeQ:()=>this.openDistribute(ql.map(l=>l.id)),acceptAll:()=>accept(ql.map(l=>l.id)),acceptAllLbl:'Accept all suggestions ('+ql.filter(l=>sg.plan[l.id]).length+')',
      aNoSel:!selIds.length,aHasSel:selIds.length>0,aSelN:selIds.length,acceptSel:()=>accept(selIds),assignSel:()=>this.openAssign(selIds),distributeSel:()=>this.openDistribute(selIds),clearASel:()=>setAq({sel:{}}),
      aAll:cb(ql.length>0&&selIds.length===ql.length),aSelAll:()=>{const on=!(ql.length>0&&selIds.length===ql.length);const m={};if(on)ql.forEach(l=>m[l.id]=true);setAq({sel:m});},
      aShowing:ql.length===queue.length?queue.length+' lead'+(queue.length===1?'':'s')+' waiting · suggestions use '+fbName+(onRules?' after '+onRules+' active rule'+(onRules>1?'s':''):''):'Showing '+ql.length+' of '+queue.length+' waiting',
      aRows:rows,aEmpty:!ql.length,aEmptyTitle:queue.length?'No leads match these filters':'The queue is clear',aEmptyText:queue.length?'Clear the search or filters to see the full queue.':'Every open lead has an owner. New leads that no rule can place will appear here.',
      aTeam:team,aCapSub:'Open leads against a capacity of '+cap+'. Mark someone away to stop routing to them.',
      aRules:rules,aNoRules:!rules.length,aFallback:'use '+fbName+' within the lead’s region',addRule:()=>this.openModal('asgRule',[],{field:'city',vals:[],to:''}),
      aRunTxt:queue.length?queue.length+' leads in the queue. Preview the result before anything is assigned.':'The queue is empty.',runRules:()=>this.openDistribute(queue.map(l=>l.id)),
      aMethods:methods,aCap:cap,capDec:()=>this.setAsg({cap:Math.max(5,cap-5)}),capInc:()=>this.setAsg({cap:Math.min(200,cap+5)}),
      aSlas:[4,8,24,48].map(h=>({label:h+'h',bg:sla===h?'#0B1630':'#fff',fg:sla===h?'#fff':'#0B1630',border:sla===h?'#0B1630':'#C9D3E6',onClick:()=>this.setAsg({sla:h})})),
      aAutoBg:cfg.auto?'#1747C4':'#C9D3E6',aAutoJ:cfg.auto?'flex-end':'flex-start',toggleAuto:()=>{this.setAsg({auto:!cfg.auto});this.toast(cfg.auto?'New leads will wait in the queue':'New leads will be assigned on arrival');},simLead:()=>this.simLead(),
      aHistF:histF,aHist:hist,aHistEmpty:!HF.length,aHistMore:HF.length>aq.hn,aHistMoreTxt:'Show more · '+(HF.length-aq.hn)+' remaining',aHistShowMore:()=>setAq({hn:aq.hn+30})};}
  mainTop(){const m=document.querySelector('main');if(m)m.scrollTop=0;}
  updLeads(ids,fn){this.setState(st=>({leads:st.leads.map(l=>ids.includes(l.id)?fn({...l,hist:[...l.hist],fus:[...l.fus],acts:[...l.acts],notes:[...l.notes],files:[...l.files]}):l)}));}
  setLv(p){this.setState(st=>({lv:{...st.lv,page:1,saved:p.saved!==undefined?p.saved:'',...p}}));}
  setLf(k,v){this.setState(st=>({lv:{...st.lv,page:1,saved:'',f:{...st.lv.f,[k]:v}},menu:null}));}
  openLead(id){this.setState({leadId:id,ltab:'timeline',noteText:''});this.go('lead');}
  blankLead(){const sales=this.state.role==='sales';return{name:'',company:'',contact:'',designation:'',mobile:'',alt:'',email:'',website:'',industry:'',btype:'',source:'',value:'',product:'',req:'',country:'India',state:'',city:'',pincode:'',address:'',owner:sales?'AM':'',branch:sales?'Pune HQ':'',priority:'Warm',status:'New',fuDate:'',fuTime:'',fuRemarks:'',cust:''};}
  newLead(){this.setState({form:{mode:'new',data:this.blankLead(),errs:{},dupAck:false}});this.go('leadform');}
  editLead(l){this.setState({form:{mode:'edit',id:l.id,data:{...this.blankLead(),...l,...(l.cf||{}),value:l.value?String(Math.round(l.value/1e5)):''},errs:{},dupAck:false}});this.go('leadform');}
  setFld(scope,key,val){this.setState(st=>({[scope]:{...st[scope],data:{...st[scope].data,[key]:val},errs:{...(st[scope].errs||{}),[key]:''}}}));}
  normMob(x){return (x||'').replace(/\D/g,'').replace(/^91(?=\d{10}$)/,'');}
  fmtMob(x){const m=this.normMob(x);return '+91 '+m.slice(0,5)+' '+m.slice(5);}
  findDups(d,selfId){if(d.cust)return [];const norm=x=>(x||'').toLowerCase().replace(/[^a-z0-9]/g,'');const mob=this.normMob(d.mobile);const em=(d.email||'').trim().toLowerCase();
    return this.state.leads.filter(l=>l.id!==selfId&&((mob.length===10&&this.normMob(l.mobile)===mob)||(em&&l.email===em)||(norm(d.company)&&norm(l.company)===norm(d.company)))).map(l=>({l,why:(mob.length===10&&this.normMob(l.mobile)===mob)?'Same mobile':(em&&l.email===em)?'Same email':'Same company'})).slice(0,4);}
  validateLead(d,mode){const e={};const req=(k,m)=>{if(!String(d[k]||'').trim())e[k]=m;};
    req('name','Enter a lead name');req('company','Enter the company name');req('contact','Enter the contact person');req('industry','Select an industry');req('source','Select a lead source');req('state','Select a state');req('city','Enter a city');
    if(this.state.role!=='sales')req('owner','Assign an employee');
    if(!d.mobile)e.mobile='Enter a mobile number';else if(!/^[6-9]\d{9}$/.test(this.normMob(d.mobile)))e.mobile='Enter a valid 10-digit Indian mobile number';
    if(d.alt&&!/^[6-9]\d{9}$/.test(this.normMob(d.alt)))e.alt='Enter a valid 10-digit mobile number';
    if(d.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(d.email.trim()))e.email='Enter a valid email address';
    if(d.website&&!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/.test(d.website.trim()))e.website='Enter a valid website address';
    if(d.pincode&&!/^\d{6}$/.test(d.pincode))e.pincode='Pincode must be 6 digits';
    if(d.value&&!(+d.value>0))e.value='Enter the amount in lakh, e.g. 45';
    if(mode==='new'&&d.fuDate){if(d.fuDate<dISO(0))e.fuDate='Date cannot be in the past';if(!d.fuTime)e.fuTime='Select a time';}
    if(mode==='new'&&!d.fuDate&&d.fuTime)e.fuDate='Select a date';
    const LF=this.state.tenant.leadForm;if(LF&&LF.layouts){const lay=this.lfLayout(LF,d);const vis=this.lfVisible(lay,d,this.state.role);const fs={};lay.secs.forEach(x=>x.fields.forEach(f=>fs[f.key]=f));const core=['name','company','contact','mobile'];
      const has=v=>Array.isArray(v)?v.length>0:typeof v==='boolean'?v:String(v==null?'':v).trim()!=='';
      Object.keys(e).forEach(k=>{if(['fuDate','fuTime','owner'].includes(k))return;const f=fs[k];if(!f||!vis.has(k)){delete e[k];return;}if(!f.req&&!core.includes(k)&&!has(d[k]))delete e[k];});
      Object.values(fs).forEach(f=>{if(!vis.has(f.key)||e[f.key]||f.key==='owner'||f.key==='status')return;const v=d[f.key];if(f.req&&!has(v))e[f.key]=f.type==='check'?'Tick this to continue':'This field is required';
        if(!f.std&&has(v)&&(f.type==='number'||f.type==='currency')){const n=+v;if(f.min!=null&&f.min!==''&&n<+f.min)e[f.key]='Must be at least '+f.min;if(f.max!=null&&f.max!==''&&n>+f.max)e[f.key]='Must be at most '+f.max;}});}
    return e;}
  M(k,def){const m=((this.state.tenant.admin||{}).masters||{})[k];return m&&m.length?m.filter(x=>x.active).map(x=>x.n):def;}
  lfLayout(LF,d){return LF.layouts.find(l=>l.id===((LF.rules||{})[d.btype]||LF.def))||LF.layouts[0];}
  lfVisible(lay,d,role){const ok=c=>{if(!c)return true;const v=d[c.f];const fl=Array.isArray(v)?v.length>0:!!v;if(c.op==='filled')return fl;if(c.op==='empty')return !fl;const h=Array.isArray(v)?v.includes(c.v):v===c.v;return c.op==='is'?h:!h;};const set=new Set();lay.secs.forEach(sec=>sec.fields.forEach(f=>{if((f.roles||['sales','manager','director']).includes(role)&&ok(f.cond))set.add(f.key);}));return set;}
  lfSecs(LF,d,role,F,own,brs,terminal){const lay=this.lfLayout(LF,d);const vis=this.lfVisible(lay,d,role);
    const STDF={name:['text'],company:['text'],contact:['text'],designation:['text'],mobile:['text',{type:'tel'}],alt:['text',{type:'tel'}],email:['text',{type:'email'}],website:['text'],industry:['select',{options:this.M('industry',IND_L)}],btype:['select',{options:this.M('btype',BTYPES)}],source:['select',{options:this.M('source',SRC_L)}],value:['text',{type:'number'}],product:['select',{options:PRODUCTS}],req:['area'],country:['text',{ro:true}],state:['select',{options:STATES}],city:['text'],pincode:['text'],address:['area'],branch:['select',{options:brs}],priority:['chips',{options:['Hot','Warm','Cold']}]};
    const TK={text:['text'],area:['area'],number:['text',{type:'number'}],currency:['text',{type:'number'}],date:['text',{type:'date'}],phone:['text',{type:'tel'}],email:['text',{type:'email'}],url:['text'],select:['select'],multi:['multi'],chips:['chips'],check:['check']};
    const secs=lay.secs.map(sec=>({title:sec.title,sub:sec.sub,fields:sec.fields.filter(f=>vis.has(f.key)).map(f=>{const o0={req:!!f.req||['name','company','contact','mobile'].includes(f.key),full:!!f.full,ph:f.ph||undefined,hint:f.help||undefined};
      if(f.key==='owner')return own[0];
      if(f.key==='status')return terminal?F('statusInfo',f.label,'info',{text:d.status+' · change from the lead page'}):F('status',f.label,'chips',{options:['New','Contacted','Qualified']});
      if(f.std){const m=STDF[f.key]||['text'];const o={...(m[1]||{}),...o0};if(f.key==='value'&&d.value>0)o.hint='≈ '+inr(+d.value*1e5);return F(f.key,f.label,m[0],o);}
      const m=TK[f.type]||['text'];const o={...(m[1]||{}),...o0};if(['select','multi','chips'].includes(f.type))o.options=f.opts||[];if(f.type==='check'){o.text=f.label;return F(f.key,'','check',o);}return F(f.key,f.label,m[0],o);})})).filter(x=>x.fields.length);
    return{secs,name:lay.name};}
  nextId(){return 'LD-'+(Math.max(...this.state.leads.map(l=>+l.id.slice(3)))+1);}
  saveLead(another,force){const f=this.state.form;const d=f.data;const e=this.validateLead(d,f.mode);
    if(Object.keys(e).length){this.setState({form:{...f,errs:e,tried:true}});this.mainTop();return;}
    const dups=this.findDups(d,f.id);if(dups.length&&!force){this.setState({form:{...f,errs:{},showDup:true}});this.mainTop();return;}
    const by=this.me(),now=nowISO(),emp=EMP[d.owner];
    const base={name:d.name.trim(),company:d.company.trim(),contact:d.contact.trim(),designation:(d.designation||'').trim(),mobile:this.fmtMob(d.mobile),alt:d.alt?this.fmtMob(d.alt):'',email:(d.email||'').trim().toLowerCase(),website:(d.website||'').trim(),industry:d.industry,btype:d.btype,source:d.source,value:Math.round(+d.value*1e5)||0,product:d.product,req:(d.req||'').trim(),country:'India',state:d.state,city:(d.city||'').trim(),pincode:d.pincode,address:(d.address||'').trim(),owner:d.owner,team:emp?emp[1]:'West',branch:d.branch||(emp?emp[2]:'Pune HQ'),priority:d.priority,status:d.status,cust:d.cust||'',cf:Object.fromEntries(Object.keys(d).filter(k=>k.startsWith('cf_')).map(k=>[k,d[k]]))};
    if(f.mode==='new'){const id=this.nextId();const lead={...base,id,created:now,nextFu:'',lostReason:'',custCode:'',hist:[{k:'created',d:now,by,t:'Lead registered · source '+d.source}],fus:[],acts:[],notes:[],files:[]};
      if(d.owner)lead.hist.push({k:'assign',d:now,by,t:'Assigned to '+EMP[d.owner][0]});
      if(d.fuDate){lead.fus.push({id:'F'+Date.now(),d:d.fuDate,time:d.fuTime,type:'Call',purpose:d.fuRemarks||'First follow-up',status:'Scheduled',remarks:''});lead.nextFu=d.fuDate+'T'+d.fuTime;lead.hist.push({k:'fu',d:now,by,t:'Follow-up scheduled for '+fmtD(d.fuDate)+' at '+d.fuTime});}
      this.setState(st=>({leads:[lead,...st.leads]}));
      if(another){this.setState({form:{mode:'new',data:this.blankLead(),errs:{},dupAck:false}});this.mainTop();this.toast(id+' saved. Add the next lead.');}
      else{this.setState({form:null});this.openLead(id);this.toast('Lead '+id+' created');}
    }else{this.updLeads([f.id],l=>{if(l.owner!==base.owner)l.hist.push({k:'assign',d:now,by,t:base.owner?'Reassigned to '+EMP[base.owner][0]:'Unassigned'});if(l.status!==base.status)l.hist.push({k:'status',d:now,by,t:'Status changed from '+l.status+' to '+base.status});l.hist.push({k:'edit',d:now,by,t:'Lead details updated'});return{...l,...base};});
      this.setState({form:null});this.openLead(f.id);this.toast('Lead updated');}}
  recompute(l){const sc=l.fus.filter(x=>x.status==='Scheduled').sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time));l.nextFu=sc.length?sc[0].d+'T'+sc[0].time:'';return l;}
  openModal(type,ids,data){this.setState({modal:{type,ids,data:data||{},errs:{}},menu:null});}
  setStatusDirect(l,st){if(st==='Converted'){this.openModal('convert',[l.id],{category:'Regular',createOpp:true});return;}if(l.status===st)return;
    const by=this.me(),now=nowISO();this.updLeads([l.id],x=>{x.hist.push({k:'status',d:now,by,t:'Status changed from '+x.status+' to '+st});x.status=st;return x;});this.toast(l.company+' moved to '+st);}
  confirmModal(){if(this.state.modal&&this.state.modal.type.startsWith('cu:'))return this.custConfirm();if(this.state.modal&&this.state.modal.type.startsWith('op:'))return this.oppConfirm();if(this.state.modal&&/^(fu|ac):/.test(this.state.modal.type))return this.engConfirm();if(this.state.modal&&this.state.modal.type.startsWith('vs:'))return this.visitConfirm();const s=this.state,m=s.modal,d=m.data,e={},by=this.me(),now=nowISO();const ids=m.ids;const n=ids.length;const pl=n===1?'':'s';
    const need=(k,msg)=>{if(!String(d[k]||'').trim())e[k]=msg;};
    const done=msg=>{this.setState(st=>({modal:null,lv:{...st.lv,sel:{}}}));if(msg)this.toast(msg);};
    if(m.type==='assign'){need('owner','Select an employee');const ls=ids.map(id=>s.leads.find(l=>l.id===id)).filter(Boolean);const re=ls.some(l=>l.owner&&l.owner!==d.owner);if(re)need('reason','Select a reason for reassignment');
      if(d.owner&&s.asg.away[d.owner])e.owner=EMP[d.owner][0]+' is marked away. Choose someone else or mark them available.';if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});const E=EMP[d.owner],tm=dISO(1);let nf=0;
      this.updLeads(ids,l=>{if(l.owner===d.owner)return l;const note=[!l.owner&&d.owner===d.sugg?'accepted suggestion':'',l.owner?d.reason:'',(d.remark||'').trim()].filter(Boolean).join(' · ');
        l.hist.push({k:'assign',d:now,by,t:(l.owner?'Reassigned from '+(EMP[l.owner]?EMP[l.owner][0]:l.owner)+' to ':'Assigned to ')+E[0]+(note?' · '+note:'')});
        if(d.firstFu&&!l.nextFu&&OPEN.includes(l.status)){l.fus.push({id:'F'+Date.now()+l.id,d:tm,time:'11:00',type:'Call',purpose:'First contact call',status:'Scheduled',remarks:''});l.hist.push({k:'fu',d:now,by,t:'Call follow-up scheduled for '+fmtD(tm)+' at 11:00 · First contact call'});l=this.recompute(l);nf++;}
        return{...l,owner:d.owner,team:E[1],branch:E[2]};});
      this.setState(st=>({aq:{...st.aq,sel:{}}}));return done(n+' lead'+pl+' '+(re?'reassigned':'assigned')+' to '+E[0]+(d.notify!==false?' · owner notified':'')+(nf?' · '+nf+' first call'+(nf>1?'s':'')+' scheduled':''));}
    if(m.type==='asgRule'){need('field','Choose a condition');need('to','Choose who gets the lead');let val='';
      if(d.field==='value'){if(!(+d.amt>0))e.amt='Enter an amount in lakh';else val=String(+d.amt);}else if(d.field){const v=(d.vals||[]).filter(x=>this.ruleOpts(d.field).includes(x));if(!v.length)e.vals='Pick at least one';val=v.join(', ');}
      if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});const R0=s.asg.rules;const r={id:d.rid||'r'+Date.now(),field:d.field,val,to:d.to,on:true};
      this.setAsg({rules:d.rid?R0.map(x=>x.id===d.rid?{...r,on:x.on}:x):R0.concat([r])});this.setState({modal:null});return this.toast(d.rid?'Rule updated':'Rule added at the bottom of the list');}
    if(m.type==='status'){need('status','Select a status');if(d.status==='Lost')need('reason','Select a lost reason');if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      this.updLeads(ids,l=>{if(l.status===d.status||l.status==='Converted')return l;l.hist.push({k:d.status==='Lost'?'lost':'status',d:now,by,t:d.status==='Lost'?'Marked as lost · '+d.reason:'Status changed from '+l.status+' to '+d.status+(d.remark?' · '+d.remark:'')});
        if(d.status==='Lost'){l.lostReason=d.reason;l.prevStatus=l.status;l.fus=l.fus.map(x=>x.status==='Scheduled'?{...x,status:'Cancelled'}:x);l.nextFu='';}l.status=d.status;return l;});return done(n+' lead'+pl+' moved to '+d.status);}
    if(m.type==='lost'){need('reason','Select a lost reason');if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      this.updLeads(ids,l=>{l.hist.push({k:'lost',d:now,by,t:'Marked as lost · '+d.reason+(d.remark?' · '+d.remark:'')});l.prevStatus=l.status;l.status='Lost';l.lostReason=d.reason;l.fus=l.fus.map(x=>x.status==='Scheduled'?{...x,status:'Cancelled'}:x);l.nextFu='';return l;});return done('Lead marked as lost');}
    if(m.type==='convert'){const l=s.leads.find(x=>x.id===ids[0]);const ex=l.cust?s.customers.find(c=>c.code===l.cust):null;const code=ex?ex.code:this.nextCustCode();
      this.updLeads(ids,x=>{x.hist.push({k:'convert',d:now,by,t:(ex?'Converted · linked to existing customer '+code:'Converted to customer '+code+' · '+(d.category||'Regular'))+(d.createOpp?' · opportunity draft created':'')});x.status='Converted';x.custCode=code;x.fus=x.fus.map(y=>y.status==='Scheduled'?{...y,status:'Cancelled'}:y);x.nextFu='';return x;});
      if(ex)this.updCust(code,c=>{c.hist.push({k:'convert',d:now,by,t:'Lead '+l.id+' converted · '+l.name});return c;});else{const nc=this.custFromLead(l,code,d.category||'Regular',by,now);this.setState(st=>({customers:[nc,...st.customers]}));}
      if(d.createOpp){const op=this.oppFromLead(l,code,by,now);this.setState(st=>({opps:[op,...st.opps]}));}
      return done(ex?'Converted and linked to '+ex.name:'Converted. Customer '+code+' created for '+l.company);}
    if(m.type==='followup'){need('date','Select a date');need('time','Select a time');need('purpose','Enter the purpose');if(d.date&&d.date<dISO(0))e.date='Date cannot be in the past';if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      this.updLeads(ids,l=>{l.fus.push({id:'F'+Date.now(),d:d.date,time:d.time,type:d.type||'Call',purpose:d.purpose,status:'Scheduled',remarks:d.remarks||''});l.hist.push({k:'fu',d:now,by,t:(d.type||'Call')+' follow-up scheduled for '+fmtD(d.date)+' at '+d.time+' · '+d.purpose});return this.recompute(l);});return done('Follow-up scheduled for '+fmtD(d.date)+' at '+d.time);}
    if(m.type==='activity'){need('type','Select an activity type');need('date','Select a date');need('summary','Describe what happened');if(d.date&&d.date>dISO(0))e.date='Activities are logged for today or earlier';if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      this.updLeads(ids,l=>{l.acts.push({id:'A'+Date.now(),type:d.type,d:d.date,summary:d.summary,by,outcome:d.outcome||'Neutral'});l.hist.push({k:'act',d:d.date+now.slice(10),by,t:ATYPE[d.type][3]+' logged · '+d.summary});if(l.status==='New'){l.hist.push({k:'status',d:now,by,t:'Status changed from New to Contacted (first activity)'});l.status='Contacted';}return l;});return done(ATYPE[d.type][3]+' logged');}
    if(m.type==='completeFu'){need('remarks','Record the outcome');if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      this.updLeads(ids,l=>{l.fus=l.fus.map(x=>x.id===d.fid?{...x,status:'Completed',remarks:d.remarks}:x);const fu=l.fus.find(x=>x.id===d.fid);l.hist.push({k:'fu',d:now,by,t:'Follow-up completed · '+fu.purpose+' · '+d.remarks});return this.recompute(l);});
      if(d.next){this.openModal('followup',ids,{type:'Call',date:dISO(3),time:'11:00'});this.toast('Follow-up completed. Schedule the next one.');return;}return done('Follow-up completed');}
    if(m.type==='export'){const fmt=d.format||'Excel';const set=this._exportSets[d.scope||'filtered'];const cols=d.visibleOnly===false?LCOLS:LCOLS.filter(c=>s.cols[c[0]]);
      if(fmt==='CSV'){const esc=x=>'"'+String(x==null?'':x).replace(/"/g,'""')+'"';const val=(l,k)=>k==='owner'?(EMP[l.owner]?EMP[l.owner][0]:'Unassigned'):k==='value'?l.value:k==='nextFu'?(l.nextFu||'').replace('T',' '):k==='created'?l.created.slice(0,10):l[k];
        const csv=[cols.map(c=>esc(c[1])).join(',')].concat(set.map(l=>cols.map(c=>esc(val(l,c[0]))).join(','))).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='prowess-leads-'+dISO(0)+'.csv';a.click();return done(set.length+' leads exported to CSV');}
      return done(set.length+' leads exported to '+fmt+' (simulated in the prototype)');}
    if(m.type==='saveView'){need('name','Name this view');if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});const id='v'+Date.now();
      this.setState(st=>({savedViews:[...st.savedViews,{id,name:d.name.trim(),status:st.lv.status,f:st.lv.f,sort:st.lv.sort}],lv:{...st.lv,saved:id},modal:null}));return this.toast('View “'+d.name.trim()+'” saved');}
    if(m.type==='distribute'){if(!(d.members||[]).length)e.members='Select at least one person';if(Object.keys(e).length)return this.setState({modal:{...m,errs:e}});
      const pv=this.asgPlan(s.role,ids.map(id=>s.leads.find(l=>l.id===id)).filter(l=>l&&!l.owner),{method:d.method,members:d.members,cap:d.cap!==false,useRules:!!d.rules});const k=Object.keys(pv.plan).length;
      if(!k)return this.setState({modal:{...m,errs:{preview:'No lead can be placed with these settings.'}}});
      const tag={smart:'smart match',balance:'balanced by workload',round:'round robin'}[d.method];this.applyPlan(pv,w=>this.ruleNote(w)||'distributed · '+tag);if(d.method==='round')this.setAsg({rr:pv.rr});
      this.setState(st=>({modal:null,aq:{...st.aq,sel:{}}}));return this.toast(k+' lead'+(k===1?'':'s')+' assigned'+(k<n?' · '+(n-k)+' left in the queue':''));}
  }
  modalSpec(){const s=this.state,m=s.modal;if(!m)return null;if(m.type.startsWith('cu:'))return this.custModalSpec();if(m.type.startsWith('op:'))return this.oppModalSpec();if(m.type.startsWith('fu:')||m.type.startsWith('ac:'))return this.engModalSpec();if(m.type.startsWith('vs:'))return this.visitModalSpec();const d=m.data,n=m.ids.length,pl=n===1?'':'s';const L=s.leads.find(x=>x.id===m.ids[0])||{};
    const F=(k,label,kind,o)=>this.fld('modal',k,label,kind,o||{});
    const mem=this.assignable(s.role).map(k=>[k,EMP[k][0]+' · '+s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status)).length+' open']);
    switch(m.type){
      case 'assign':{const all=this.assignable(s.role);const ls=m.ids.map(id=>s.leads.find(l=>l.id===id)).filter(Boolean);const owned=ls.filter(l=>l.owner);const cap=+s.asg.cap||40;const ld=k=>s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status)).length;
        const fs=[];if(d.sugg&&EMP[d.sugg])fs.push(F('sInfo','','info',{full:true,text:'Suggested: '+EMP[d.sugg][0]+(d.sugWhy?'\n'+d.sugWhy.replace(/^Rule · /,'Matches rule: '):'')}));
        fs.push(F('owner',owned.length?'New owner':'Assign to','select',{req:true,full:true,options:all.map(k=>[k,EMP[k][0]+' · '+EMP[k][2]+' · '+ld(k)+'/'+cap+' open'+(s.asg.away[k]?' · away':'')])}));
        if(d.owner&&EMP[d.owner]){const after=ld(d.owner)+ls.filter(l=>l.owner!==d.owner).length;if(after>cap)fs.push(F('capInfo','','info',{full:true,text:EMP[d.owner][0]+' will have '+after+' open leads, above the capacity of '+cap+'.'}));}
        if(owned.length)fs.push(F('reason','Reason for reassignment','select',{req:true,full:true,options:REASSIGN_R}));
        fs.push(F('notify','','check',{full:true,text:'Notify the new owner in-app and by email'}));
        if(ls.some(l=>!l.nextFu&&OPEN.includes(l.status)))fs.push(F('firstFu','','check',{full:true,text:'Schedule a first call for tomorrow at 11:00 where none is planned'}));
        fs.push(F('remark','Note for the new owner','area',{full:true,ph:'Optional'}));
        return{title:(owned.length?'Reassign ':'Assign ')+(n===1?L.company:n+' leads'),sub:n===1?L.name+' · '+L.city+(L.owner&&EMP[L.owner]?' · currently '+EMP[L.owner][0]:''):(owned.length?owned.length+' of '+n+' already have an owner.':'Selected leads move to the chosen owner.'),confirm:owned.length?'Reassign':'Assign',fields:fs};}
      case 'asgRule':{const all=this.assignable(s.role);const fs=[F('field','When','select',{req:true,full:true,options:Object.keys(RFIELD).map(k=>[k,RFIELD[k]])})];
        if(d.field==='value')fs.push(F('amt','Estimated value above (₹ lakh)','text',{type:'number',req:true,full:true,ph:'e.g. 100 for ₹1 Cr'}));else if(d.field)fs.push(F('vals',RFIELD[d.field]+' is any of','multi',{req:true,full:true,options:this.ruleOpts(d.field)}));
        fs.push(F('to','Assign to','select',{req:true,full:true,options:all.map(k=>[k,EMP[k][0]+' · '+EMP[k][2]])}));
        return{title:d.rid?'Edit rule':'Add assignment rule',sub:'Rules run top to bottom. The first match assigns the lead.',confirm:d.rid?'Save rule':'Add rule',fields:fs};}
      case 'status':return{title:'Change status'+(n>1?' · '+n+' leads':''),sub:'Converted leads are not changed. Use Convert to customer to convert.',confirm:'Update status',danger:d.status==='Lost',fields:[F('status','New status','chips',{req:true,options:['New','Contacted','Qualified','Lost'],full:true})].concat(d.status==='Lost'?[F('reason','Lost reason','select',{req:true,options:LOST_R,full:true})]:[]).concat([F('remark','Remarks','area',{full:true})])};
      case 'lost':return{title:'Mark lead as lost?',sub:'A lost reason is required. Scheduled follow-ups are cancelled and the lead stays in history.',confirm:'Mark as lost',danger:true,fields:[F('reason','Lost reason','select',{req:true,options:LOST_R,full:true}),F('remark','Remarks','area',{full:true})]};
      case 'convert':return{title:'Convert to customer',sub:L.company+' · '+L.id,confirm:'Convert',fields:[F('info','','info',{full:true,text:L.cust?'This lead belongs to existing customer '+L.cust+'. It is marked converted and linked there; no new customer is created.':'A customer record is created with the company, contact person, address and assignment from this lead. The lead and its full history stay linked to the customer. Add the GSTIN and PAN on the customer afterwards.'}),F('category','Customer category','chips',{options:['Key account','Regular','Distributor / channel'],full:true}),F('createOpp','','check',{full:true,text:'Also create an opportunity for '+inr(L.value||0)+' in Qualification'}),F('remark','Remarks','area',{full:true})]};
      case 'followup':return{title:'Schedule follow-up',sub:n===1?L.company+' · '+L.contact:n+' leads',confirm:'Schedule',fields:[F('date','Date','text',{type:'date',req:true}),F('time','Time','text',{type:'time',req:true}),F('type','Follow-up type','chips',{options:FU_T,full:true}),F('purpose','Purpose','text',{req:true,full:true,ph:'e.g. Confirm decision timeline'}),F('remarks','Remarks','area',{full:true})]};
      case 'activity':return{title:'Add activity',sub:L.company+' · '+L.contact,confirm:'Save activity',fields:[F('type','Activity type','select',{req:true,options:Object.keys(ATYPE).map(k=>[k,ATYPE[k][3]])}),F('date','Date','text',{type:'date',req:true}),F('outcome','Outcome','chips',{options:['Positive','Neutral','Negative'],full:true}),F('summary','Summary','area',{req:true,full:true,ph:'What was discussed and agreed'})]};
      case 'completeFu':{const fu=(L.fus||[]).find(x=>x.id===d.fid)||{};return{title:'Complete follow-up',sub:fu.purpose+' · '+fmtD(fu.d)+' '+fu.time,confirm:'Mark complete',fields:[F('remarks','Outcome','area',{req:true,full:true,ph:'What happened on this follow-up'}),F('next','','check',{full:true,text:'Schedule the next follow-up'})]};}
      case 'export':{const ss=this._exportSets;const opts=[];if(ss.selected.length)opts.push(['selected','Selected ('+ss.selected.length+')']);opts.push(['filtered','All filtered ('+ss.filtered.length+')'],['page','Current page ('+ss.page.length+')']);
        return{title:'Export leads',sub:'Exports respect your role and current filters.',confirm:'Export',fields:[F('format','Format','chips',{options:['Excel','CSV','PDF'],full:true}),F('scope','Records','chips',{options:opts,full:true}),F('visibleOnly','','check',{full:true,text:'Visible columns only'}),F('info','','info',{full:true,text:'CSV downloads a real file. Excel and PDF are simulated in this prototype.'})]};}
      case 'saveView':return{title:'Save current view',sub:'Saves the status tab, filters and sort order for quick access.',confirm:'Save view',fields:[F('name','View name','text',{req:true,full:true,ph:'e.g. Hot leads in Pune'})]};
      case 'distribute':{const all=this.assignable(s.role);const mm=d.members||[];const ls=m.ids.map(id=>s.leads.find(l=>l.id===id)).filter(l=>l&&!l.owner);
        const pv=mm.length?this.asgPlan(s.role,ls,{method:d.method,members:mm,cap:d.cap!==false,useRules:!!d.rules}):{plan:{},why:{},load:{}};const cnt={},byR={};Object.keys(pv.plan).forEach(id=>{const k=pv.plan[id];cnt[k]=(cnt[k]||0)+1;if(pv.why[id].startsWith('Rule'))byR[k]=(byR[k]||0)+1;});const k=Object.keys(pv.plan).length,left=ls.length-k;
        const txt=mm.length?mm.map(x=>EMP[x][0]+'   +'+(cnt[x]||0)+(byR[x]?' ('+byR[x]+' by rule)':'')+'   → '+pv.load[x]+' open').join('\n')+(left?'\n\n'+left+' lead'+(left>1?'s':'')+' stay in the queue: no selected person in the region has capacity.':''):'Select at least one person.';
        return{title:'Distribute '+ls.length+' lead'+(ls.length===1?'':'s'),sub:'Hot and oldest leads are placed first. Nothing changes until you confirm.',confirm:'Assign '+k+' lead'+(k===1?'':'s'),fields:[F('method','Method','chips',{full:true,options:AMETH.map(x=>[x[0],x[1]])}),F('mInfo','','info',{full:true,text:(AMETH.find(x=>x[0]===d.method)||AMETH[0])[2]}),F('members','Include','multi',{full:true,options:all.map(x=>[x,EMP[x][0]+(s.asg.away[x]?' (away)':'')])}),F('rules','','check',{full:true,text:'Apply assignment rules first'}),F('cap','','check',{full:true,text:'Respect capacity of '+s.asg.cap+' open leads per person'}),F('preview','Preview','info',{full:true,text:txt})]};}
    }return null;}
  fld(scope,key,label,kind,o){const s=this.state,st=s[scope]||{},data=st.data||{},errs=st.errs||{};const v=data[key];const err=errs[key]||'';const mk='fld-'+scope+'-'+key;
    const opts=(o.options||[]).map(x=>Array.isArray(x)?x:[x,x]);const cur=opts.find(x=>x[0]===v);
    const set=val=>this.setFld(scope,key,val);
    return{key,label,hasLabel:!!label,req:!!o.req,isText:kind==='text',isArea:kind==='area',isSelect:kind==='select',isChips:kind==='chips',isCheck:kind==='check',isInfo:kind==='info',isMulti:kind==='multi',
      type:o.type||'text',value:v==null?'':v,placeholder:o.ph||'',ro:!!o.ro,bg:o.ro?'#F5F7FB':'#fff',onChange:e=>set(e.target.value),err,hasErr:!!err,border:err?'#C2362B':'#C9D3E6',span:o.full?'1 / -1':'auto',
      hint:o.hint||'',hasHint:!!o.hint&&!err,open:s.menu===mk,onToggle:()=>this.menu(mk),display:cur?cur[1]:(o.ph||'Select'),displayFg:cur?'#0B1630':'#8A94A8',
      options:opts.map(x=>{const ch=kind==='chips'||kind==='multi';const a=kind==='multi'?(v||[]).includes(x[0]):x[0]===v;return{label:x[1],active:a,mIcon:a?'check_box':'check_box_outline_blank',bg:a?(ch?(kind==='multi'?'#EEF3FD':'#1747C4'):'#EEF3FD'):(ch?'#fff':'transparent'),fg:a&&kind==='chips'?'#fff':a&&kind==='multi'?'#11379E':'#0B1630',border:a?'#1747C4':'#C9D3E6',onClick:()=>{if(kind==='multi'){const arr=v||[];set(a?arr.filter(y=>y!==x[0]):arr.concat([x[0]]));}else{set(x[0]);this.setState({menu:null});}}};}),
      text:o.text||'',checkBg:v===false?'#fff':v?'#1747C4':'#fff',checkBorder:v?'#1747C4':'#9AA6BE',checkIcon:v?'check':'',onCheck:()=>set(!v)};}
  fuLabel(l){if(!l.nextFu)return{t:OPEN.includes(l.status)?'Not scheduled':'—',fg:'#8A94A8'};const dd=dDiff(l.nextFu),tm=l.nextFu.slice(11,16);
    if(dd<0)return{t:(-dd)+' day'+(dd<-1?'s':'')+' overdue',fg:'#C2362B',w:800};if(dd===0)return{t:'Today · '+tm,fg:'#1747C4',w:800};if(dd===1)return{t:'Tomorrow · '+tm,fg:'#0B1630',w:700};return{t:fmtDS(l.nextFu)+' · '+tm,fg:'#0B1630',w:600};}
  leadVals(role,u,LD,avail,isMobile){
    const s=this.state,lv=s.lv,f=lv.f,today=dISO(0);
    const isLeads=s.page==='leads'||s.page==='assign',isAssignPage=s.page==='assign';
    const canAssign=role!=='sales';
    const ownerName=k=>EMP[k]?EMP[k][0]:'Unassigned';
    const q=lv.q.trim().toLowerCase();
    const m1=l=>{if(q&&!(l.id+' '+l.name+' '+l.company+' '+l.contact+' '+l.mobile+' '+l.email+' '+l.city).toLowerCase().includes(q))return false;
      if(f.priority.length&&!f.priority.includes(l.priority))return false;if(f.source&&l.source!==f.source)return false;if(f.industry&&l.industry!==f.industry)return false;
      if(f.owner&&(f.owner==='none'?l.owner:l.owner!==f.owner))return false;
      if(f.value==='lt25'&&l.value>=25e5)return false;if(f.value==='25to1'&&(l.value<25e5||l.value>1e7))return false;if(f.value==='gt1cr'&&l.value<=1e7)return false;
      if(f.created&&dDiff(l.created)<-(+f.created))return false;
      if(f.fu){const dd=l.nextFu?dDiff(l.nextFu):null;if(f.fu==='overdue'&&!(dd!==null&&dd<0))return false;if(f.fu==='today'&&dd!==0)return false;if(f.fu==='week'&&!(dd!==null&&dd>=0&&dd<=7))return false;if(f.fu==='none'&&(dd!==null||!OPEN.includes(l.status)))return false;}
      return true;};
    const pre=LD.filter(m1);
    const stOk=l=>lv.status==='all'||(lv.status==='active'?['Contacted','Qualified'].includes(l.status):l.status===lv.status);
    const isKanban=lv.view==='kanban'&&!isAssignPage;
    let fl=isKanban?pre:pre.filter(stOk);
    const [sk,sd]=lv.sort;const PR={Hot:0,Warm:1,Cold:2};
    const key=l=>sk==='owner'?ownerName(l.owner):sk==='priority'?PR[l.priority]:sk==='status'?LSTAT.indexOf(l.status):sk==='nextFu'?(l.nextFu||'9999'):sk==='value'?l.value:sk==='id'?+l.id.slice(3):String(l[sk]||'').toLowerCase();
    fl=fl.slice().sort((a,b)=>{const x=key(a),y=key(b);return (x<y?-1:x>y?1:0)*(sd==='asc'?1:-1);});
    const per=lv.per,pages=Math.max(1,Math.ceil(fl.length/per)),pg=Math.min(lv.page,pages);
    const pageRows=fl.slice((pg-1)*per,pg*per);
    const sel=lv.sel,selIds=Object.keys(sel).filter(k=>sel[k]);
    this._exportSets={selected:LD.filter(l=>sel[l.id]),filtered:fl,page:pageRows};
    const visCols=LCOLS.filter(c=>s.cols[c[0]]||c[0]==='name');
    const tblCols='44px '+visCols.map(c=>c[0]==='name'?'minmax('+c[2]+'px,1.6fr)':'minmax('+c[2]+'px,1fr)').join(' ');
    const tblMin=(44+visCols.reduce((a,c)=>a+c[2],0))+'px';
    const allPageSel=pageRows.length>0&&pageRows.every(l=>sel[l.id]);
    const cb=on=>({bg:on?'#1747C4':'#fff',border:on?'#1747C4':'#9AA6BE',icon:on?'check':''});
    const hcols=visCols.map(c=>{const a=sk===c[0];return{label:c[1],fg:a?'#0B1630':'#4F5B76',sortIcon:a?(sd==='asc'?'arrow_upward':'arrow_downward'):'unfold_more',iconOp:a?1:.35,justify:c[0]==='value'?'flex-end':'flex-start',pos:c[0]==='name'?'sticky':'static',left:c[0]==='name'?'44px':'auto',z:c[0]==='name'?2:0,
      onClick:()=>this.setLv({sort:[c[0],a&&sd==='desc'?'asc':'desc'],saved:lv.saved})};});
    const cell=(k,l,rowBg)=>{const b={isText:false,isBadge:false,isOwner:false,hasSub:false,sub:'',ff:'inherit',fw:600,fg:'#0B1630',items:'flex-start',pos:'static',left:'auto',z:0,bg:'transparent',text:''};
      const T=(text,o)=>({...b,isText:true,text,...(o||{})});
      switch(k){case 'id':return T(l.id,{ff:MONO,fw:500,fg:'#4F5B76'});case 'name':return T(l.name,{fw:800,pos:'sticky',left:'44px',z:1,bg:rowBg});
        case 'company':return T(l.company,{fw:700,sub:l.city+', '+l.state,hasSub:true});case 'contact':return T(l.contact,{sub:l.designation,hasSub:!!l.designation});
        case 'mobile':return T(l.mobile);case 'email':return T(l.email||'—',{fg:'#4F5B76'});case 'industry':return T(l.industry);case 'source':return T(l.source);
        case 'status':return{...b,isBadge:true,text:l.status,bfg:STC[l.status][0],bbg:STC[l.status][1]};case 'priority':return{...b,isBadge:true,text:l.priority,bfg:PRC[l.priority][0],bbg:PRC[l.priority][1]};
        case 'owner':return{...b,isOwner:true,text:ownerName(l.owner),initials:l.owner||'–',abg:l.owner?'#DCE6FB':'#FFF4E0',afg:l.owner?'#1747C4':'#9A5C00',fg:l.owner?'#0B1630':'#9A5C00'};
        case 'value':return T(l.value?inr(l.value):'—',{fw:800,items:'flex-end'});case 'nextFu':{const x=this.fuLabel(l);return T(x.t,{fg:x.fg,fw:x.w||600});}case 'created':return T(fmtD(l.created),{fg:'#4F5B76'});}};
    const toggleSel=id=>e=>{e.stopPropagation();this.setState(st=>({lv:{...st.lv,sel:{...st.lv.sel,[id]:!st.lv.sel[id]}}}));};
    const lRows=pageRows.map(l=>{const on=!!sel[l.id];const bg=on?'#F3F7FF':'#fff';const c=cb(on);return{bg,cbBg:c.bg,cbBorder:c.border,cbIcon:c.icon,toggle:toggleSel(l.id),open:()=>this.openLead(l.id),cells:visCols.map(cc=>cell(cc[0],l,bg))};});
    const lCards=pageRows.map(l=>{const x=this.fuLabel(l);const c=cb(!!sel[l.id]);return{company:l.company,name:l.name,id:l.id,value:l.value?inr(l.value):'—',status:l.status,sfg:STC[l.status][0],sbg:STC[l.status][1],priority:l.priority,pfg:PRC[l.priority][0],pbg:PRC[l.priority][1],owner:ownerName(l.owner),fu:x.t,fuFg:x.fg,open:()=>this.openLead(l.id),toggle:toggleSel(l.id),cbBg:c.bg,cbBorder:c.border,cbIcon:c.icon};});
    const counts={all:pre.length};LSTAT.forEach(x=>counts[x]=pre.filter(l=>l.status===x).length);
    const lTabs=['all'].concat(LSTAT).map(k=>{const a=lv.status===k;return{label:k==='all'?'All':k,count:counts[k],line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?'#1747C4':'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>this.setLv({status:k})};});
    const ownerOpts=[['','All owners']].concat(canAssign?[['none','Unassigned']]:[]).concat(this.assignable(role).map(k=>[k,EMP[k][0]]));
    const dd=(k,label,val,opts)=>{const mk='lf-'+k;const o=s.menu===mk;const cur=opts.find(x=>x[0]===val)||opts[0];return{label,value:cur[1],open:o,icon:o?'expand_less':'expand_more',border:val?'#1747C4':'#C9D3E6',bg:val?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===val,bg:x[0]===val?'#EEF3FD':'transparent',onClick:()=>this.setLf(k,x[0])}))};};
    const lFilters=[dd('source','Source',f.source,[['','All sources']].concat(SRC_L.map(x=>[x,x]))),dd('industry','Industry',f.industry,[['','All industries']].concat(IND_L.map(x=>[x,x])))]
      .concat(canAssign&&!isAssignPage?[dd('owner','Assigned to',f.owner,ownerOpts)]:[]).concat([dd('value','Value',f.value,VALF),dd('created','Created',f.created,CREF.concat(f.created&&!CREF.some(x=>x[0]===f.created)?[[f.created,'Last '+f.created+' days']]:[])),dd('fu','Follow-up',f.fu,FUF)]);
    const lPrio=['Hot','Warm','Cold'].map(p=>{const a=f.priority.includes(p);return{label:p,bg:a?PRC[p][1]:'#fff',fg:a?PRC[p][0]:'#4F5B76',border:a?PRC[p][0]:'#C9D3E6',onClick:()=>this.setLf('priority',a?f.priority.filter(x=>x!==p):f.priority.concat([p]))};});
    const chips=[];
    if(lv.status==='active')chips.push({label:'Status: Contacted or Qualified',onRemove:()=>this.setLv({status:'all'})});
    f.priority.forEach(p=>chips.push({label:'Priority: '+p,onRemove:()=>this.setLf('priority',f.priority.filter(x=>x!==p))}));
    if(f.source)chips.push({label:'Source: '+f.source,onRemove:()=>this.setLf('source','')});
    if(f.industry)chips.push({label:'Industry: '+f.industry,onRemove:()=>this.setLf('industry','')});
    if(f.owner&&!isAssignPage)chips.push({label:'Assigned to: '+(f.owner==='none'?'Unassigned':EMP[f.owner][0]),onRemove:()=>this.setLf('owner','')});
    if(f.value)chips.push({label:'Value: '+VALF.find(x=>x[0]===f.value)[1],onRemove:()=>this.setLf('value','')});
    if(f.created)chips.push({label:'Created: last '+f.created+' days',onRemove:()=>this.setLf('created','')});
    if(f.fu)chips.push({label:'Follow-up: '+FUF.find(x=>x[0]===f.fu)[1],onRemove:()=>this.setLf('fu','')});
    if(q)chips.push({label:'Search: “'+lv.q.trim()+'”',onRemove:()=>this.setLv({q:''})});
    const fCount=f.priority.length+['source','industry','value','created','fu'].filter(k=>f[k]).length+(f.owner&&!isAssignPage?1:0);
    const allViews=PRESETS.map(p=>({...p,preset:true})).concat(s.savedViews);
    const curView=allViews.find(v=>v.id===lv.saved);
    const savedItems=allViews.map(v=>({label:v.name,active:v.id===lv.saved,bg:v.id===lv.saved?'#EEF3FD':'transparent',canDel:!v.preset,tag:v.preset?'Preset':'Mine',
      onClick:()=>this.setState(st=>({lv:{...st.lv,page:1,sel:{},status:v.status||'all',f:{...F0,...v.f},sort:v.sort||['created','desc'],saved:v.id,showF:false},menu:null})),
      onDel:e=>{e.stopPropagation();this.setState(st=>({savedViews:st.savedViews.filter(x=>x.id!==v.id),lv:{...st.lv,saved:st.lv.saved===v.id?'':st.lv.saved}}));this.toast('View deleted');}}));
    const colItems=LCOLS.filter(c=>c[0]!=='name').map(c=>{const on=!!s.cols[c[0]];const x=cb(on);return{label:c[1],cbBg:x.bg,cbBorder:x.border,cbIcon:x.icon,onClick:()=>this.setState(st=>({cols:{...st.cols,[c[0]]:!on}}))};});
    const pnums=[];for(let i=Math.max(1,Math.min(pg-2,pages-4));i<=Math.min(pages,Math.max(1,Math.min(pg-2,pages-4))+4);i++)pnums.push({label:i,bg:i===pg?'#1747C4':'#fff',fg:i===pg?'#fff':'#0B1630',border:i===pg?'#1747C4':'#D5DCE8',onClick:()=>this.setLv({page:i,saved:lv.saved})});
    const kCols=LSTAT.map(st=>{const cards=fl.filter(l=>l.status===st);const over=s.dragOver===st;return{status:st,fg:STC[st][0],bgb:STC[st][1],count:cards.length,total:inr(cards.reduce((a,l)=>a+l.value,0)),bg:over?'#EEF3FD':'#F0F3F8',border:over?'#1747C4':'#E2E7F0',
      cards:cards.slice(0,40).map(l=>{const x=this.fuLabel(l);return{company:l.company,name:l.name,value:l.value?inr(l.value):'—',priority:l.priority,pfg:PRC[l.priority][0],pbg:PRC[l.priority][1],initials:l.owner||'–',owner:ownerName(l.owner),fu:x.t,fuFg:x.fg,open:()=>this.openLead(l.id),onDragStart:e=>{this._drag=l.id;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',l.id);}catch(err){}}};}),
      more:cards.length>40,moreText:'+'+(cards.length-40)+' more · use list view',
      onDragOver:e=>{e.preventDefault();if(s.dragOver!==st)this.setState({dragOver:st});},onLeave:()=>{},
      onDrop:e=>{e.preventDefault();this.setState({dragOver:null});const l=s.leads.find(x=>x.id===this._drag);if(!l||l.status===st)return;if(l.status==='Converted'){this.toast('Converted leads cannot be moved');return;}
        if(st==='Lost')this.openModal('lost',[l.id],{});else this.setStatusDirect(l,st);}};});
    const unassigned=LD.filter(l=>!l.owner&&OPEN.includes(l.status));
    const mem=this.assignable(role);const loads=mem.map(k=>({k,open:s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status)).length,hot:s.leads.filter(l=>l.owner===k&&OPEN.includes(l.status)&&l.priority==='Hot').length}));const maxLoad=Math.max(1,...loads.map(x=>x.open));
    const workload=loads.map(x=>({name:EMP[x.k][0],initials:x.k,open:x.open,hot:x.hot+' hot',pct:(x.open/maxLoad*100)+'%',onClick:()=>this.go('leads',null,{f:{owner:x.k}})}));
    const scopeTxt=role==='sales'?'Leads assigned to you':role==='manager'?'West team leads, including unassigned':'All leads across regions';
    // detail
    const L=s.page==='lead'?LD.find(l=>l.id===s.leadId):null;
    let det={};
    if(L){const isOpen=OPEN.includes(L.status);const own=role!=='sales'||L.owner==='AM';
      const A=(label,icon,onClick,kind)=>({label,icon,onClick,bg:kind==='primary'?'#1747C4':'#fff',fg:kind==='primary'?'#fff':kind==='danger'?'#C2362B':'#0B1630',border:kind==='primary'?'#1747C4':kind==='danger'?'#F2C4BF':'#C9D3E6',hbg:kind==='primary'?'#11379E':kind==='danger'?'#FDECEA':'#F5F7FB'});
      const acts=[];if(own)acts.push(A('Edit','edit',()=>this.editLead(L)));if(canAssign)acts.push(A(L.owner?'Reassign':'Assign','assignment_ind',()=>this.openAssign([L.id])));
      if(isOpen){acts.push(A('Schedule follow-up','event_upcoming',()=>this.openModal('followup',[L.id],{type:'Call',date:dISO(1),time:'11:00'})));}
      acts.push(A('Add activity','add_task',()=>this.openModal('activity',[L.id],{type:'call',date:dISO(0),outcome:'Neutral'})));
      if(isOpen){acts.push(A('Change status','swap_horiz',()=>this.openModal('status',[L.id],{status:L.status})));acts.push(A('Mark as lost','block',()=>this.openModal('lost',[L.id],{}),'danger'));acts.push(A('Convert to customer','verified',()=>this.openModal('convert',[L.id],{category:'Regular',createOpp:true}),'primary'));}
      if(L.status==='Lost')acts.push(A('Reopen lead','undo',()=>{const by=this.me();this.updLeads([L.id],x=>{x.hist.push({k:'status',d:nowISO(),by,t:'Lead reopened · status set to '+(x.prevStatus||'Contacted')});x.status=x.prevStatus||'Contacted';x.lostReason='';return x;});this.toast('Lead reopened');},'primary'));
      const flow=['New','Contacted','Qualified','Converted'];const ci=L.status==='Lost'?flow.indexOf(L.prevStatus||'Contacted'):flow.indexOf(L.status);
      const steps=flow.map((x,i)=>{const done=i<ci,cur=i===ci&&L.status!=='Lost';return{label:x,n:i+1,icon:done?'check':'',showN:!done,bg:done?'#0A8F7F':cur?'#1747C4':'#fff',fg:done||cur?'#fff':'#66718A',border:done?'#0A8F7F':cur?'#1747C4':'#C9D3E6',lfg:cur?'#1747C4':done?'#0B1630':'#66718A',line:i<ci?'#0A8F7F':'#D5DCE8',showLine:i<flow.length-1,cursor:isOpen&&own&&!cur?'pointer':'default',onClick:()=>{if(isOpen&&own&&!cur)this.setStatusDirect(L,x);}};});
      const lastAct=L.acts.slice().sort((a,b)=>b.d.localeCompare(a.d))[0];
      const row=(k,v,act)=>({k,v:v||'—',hasAct:!!act,actIcon:act?act[0]:'',actTip:act?act[1]:'',onAct:act?act[2]:null});
      const tt=m=>()=>this.toast(m);
      const side=[{title:'Contact',rows:[row('Contact person',L.contact),row('Designation',L.designation),row('Mobile',L.mobile,['call','Call',tt('Calls '+L.mobile+' from the mobile app')]),row('Alternate mobile',L.alt),row('Email',L.email,['mail','Email',tt('Opens your email client for '+L.email)]),row('Website',L.website)]},
        {title:'Business details',rows:[row('Industry',L.industry),row('Business type',L.btype),row('Lead source',L.source),row('Estimated potential',L.value?inr(L.value):''),row('Product interest',L.product),row('Requirement',L.req)]},
        {title:'Location',rows:[row('Address',L.address),row('City',L.city),row('State',L.state),row('Pincode',L.pincode),row('Country',L.country)]},
        {title:'Assignment',rows:[row('Assigned to',ownerName(L.owner)),row('Sales team',L.team),row('Branch',L.branch),row('Created',fmtDT(L.created)),row('Next follow-up',this.fuLabel(L).t),row('Last activity',lastAct?fmtD(lastAct.d)+' · '+ATYPE[lastAct.type][3]:'')]}];
      const tabs=[['timeline','Timeline'],['fus','Follow-ups',L.fus.length],['acts','Activities',L.acts.length],['notes','Notes',L.notes.length],['files','Attachments',L.files.length],['assignH','Assignment history'],['statusH','Status history']];
      const lt=s.ltab;
      const hf=lt==='assignH'?h=>h.k==='assign':lt==='statusH'?h=>['status','lost','convert','created'].includes(h.k):()=>true;
      const tItems=L.hist.filter(hf).slice().sort((a,b)=>b.d.localeCompare(a.d)).map(h=>({icon:HK[h.k][0],fg:HK[h.k][1],bg:HK[h.k][2],text:h.t,by:h.by,when:fmtDT(h.d)}));
      const FUC={Scheduled:['#1747C4','#EEF3FD'],Completed:['#127A4D','#E5F4EC'],Cancelled:['#4F5B76','#EEF1F6'],Overdue:['#C2362B','#FDECEA']};
      const fuItems=L.fus.slice().sort((a,b)=>(b.d+b.time).localeCompare(a.d+a.time)).map(x=>{const stt=x.status==='Scheduled'&&x.d<today?'Overdue':x.status;return{when:fmtD(x.d)+' · '+x.time,type:x.type,purpose:x.purpose,status:stt,sfg:FUC[stt][0],sbg:FUC[stt][1],remarks:x.remarks,hasRemarks:!!x.remarks,canAct:x.status==='Scheduled'&&own,
        onComplete:()=>this.openModal('completeFu',[L.id],{fid:x.id,next:true}),onCancel:()=>{const by=this.me();this.updLeads([L.id],l=>{l.fus=l.fus.map(y=>y.id===x.id?{...y,status:'Cancelled'}:y);l.hist.push({k:'fu',d:nowISO(),by,t:'Follow-up cancelled · '+x.purpose});return this.recompute(l);});this.toast('Follow-up cancelled');}};});
      const actItems=L.acts.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(a=>({icon:ATYPE[a.type][0],fg:ATYPE[a.type][1],bg:ATYPE[a.type][2],type:ATYPE[a.type][3],when:fmtD(a.d),summary:a.summary,by:a.by,outcome:a.outcome,ofg:a.outcome==='Positive'?'#127A4D':a.outcome==='Negative'?'#C2362B':'#4F5B76'}));
      const noteItems=L.notes.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(x=>({text:x.text,by:x.by,when:fmtDT(x.d)}));
      const ext=nm=>{const e=nm.split('.').pop().toLowerCase();return e==='pdf'?'picture_as_pdf':['jpg','jpeg','png'].includes(e)?'image':['xls','xlsx','csv'].includes(e)?'table_chart':'description';};
      const fileItems=L.files.map(x=>({name:x.name,size:x.size,by:x.by,when:fmtD(x.d),icon:ext(x.name),onRemove:()=>{const by=this.me();this.updLeads([L.id],l=>{l.files=l.files.filter(y=>y.id!==x.id);l.hist.push({k:'file',d:nowISO(),by,t:'Attachment removed · '+x.name});return l;});}}));
      const empty={timeline:!tItems.length,fus:!fuItems.length,acts:!actItems.length,notes:!noteItems.length,files:!fileItems.length,assignH:!tItems.length,statusH:!tItems.length}[lt];
      det={lead:{...L,ownerName:ownerName(L.owner),valueTxt:L.value?inr(L.value):'—',sfg:STC[L.status][0],sbg:STC[L.status][1],pfg:PRC[L.priority][0],pbg:PRC[L.priority][1],createdTxt:fmtD(L.created)},
        lActions:acts,steps,isLostL:L.status==='Lost',isConvL:L.status==='Converted',lostTxt:'Marked as lost · '+(L.lostReason||'No reason recorded'),convTxt:'Converted to customer '+(L.custCode||''),openConvCust:()=>this.openCust(L.custCode),
        sideCards:side,ltabs:tabs.map(t=>{const a=t[0]===lt;return{label:t[1],count:t[2],hasCount:t[2]!==undefined,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',onClick:()=>this.setState({ltab:t[0]})};}),
        tabTimeline:['timeline','assignH','statusH'].includes(lt),tabFus:lt==='fus',tabActs:lt==='acts',tabNotes:lt==='notes',tabFiles:lt==='files',tabEmpty:empty,
        tItems,fuItems,actItems,noteItems,fileItems,canFu:isOpen&&own,
        addFu:()=>this.openModal('followup',[L.id],{type:'Call',date:dISO(1),time:'11:00'}),addAct:()=>this.openModal('activity',[L.id],{type:'call',date:dISO(0),outcome:'Neutral'}),
        noteText:s.noteText,onNote:e=>this.setState({noteText:e.target.value}),addNote:()=>{const t=s.noteText.trim();if(!t){this.toast('Write a note first');return;}const by=this.me(),now=nowISO();this.updLeads([L.id],l=>{l.notes.push({id:'N'+Date.now(),d:now,by,text:t});l.hist.push({k:'note',d:now,by,t:'Note added · '+t});return l;});this.setState({noteText:''});this.toast('Note added');},
        fileRef:this.fileRef,pickFile:()=>this.fileRef.current&&this.fileRef.current.click(),
        onFiles:e=>{const fs=[...e.target.files];if(!fs.length)return;const by=this.me(),now=nowISO();const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
          this.updLeads([L.id],l=>{fs.forEach((x,i)=>{l.files.push({id:'D'+Date.now()+i,name:x.name,size:sz(x.size),d:now,by});l.hist.push({k:'file',d:now,by,t:'Attachment added · '+x.name});});return l;});e.target.value='';this.toast(fs.length+' file'+(fs.length>1?'s':'')+' attached (stored as a record in the prototype)');},
        detCols:avail>=1040?'minmax(0,1.7fr) minmax(300px,1fr)':'minmax(0,1fr)'};}
    // form
    let fv={};
    if(s.page==='leadform'&&s.form){const fm=s.form,d=fm.data;const F=(k,label,kind,o)=>this.fld('form',k,label,kind,o||{});
      const comp=COMPANIES[s.company];const brs=comp.branches[role]||comp.branches.director;
      const own=role==='sales'?[F('ownerInfo','Assigned employee','info',{text:u.name+' · '+u.designation})]:[F('owner','Assigned employee','select',{req:true,options:this.assignable(role).map(k=>[k,EMP[k][0]+' · '+EMP[k][1]])})];
      const terminal=fm.mode==='edit'&&!OPEN.includes(d.status);
      const secs=[
        {title:'Basic information',sub:'Who the lead is and how to reach them',fields:[F('name','Lead name','text',{req:true,full:true,ph:'e.g. Conveyor systems for new plant'}),F('company','Company name','text',{req:true,ph:'Registered business name'}),F('contact','Contact person','text',{req:true}),F('designation','Designation','text',{ph:'e.g. Purchase Head'}),F('mobile','Mobile number','text',{req:true,ph:'10-digit mobile',type:'tel'}),F('alt','Alternate mobile','text',{type:'tel'}),F('email','Email','text',{type:'email',ph:'name@company.in'}),F('website','Website','text',{ph:'www.company.in'})]},
        {title:'Business information',sub:'What they need and how large the opportunity is',fields:[F('industry','Industry','select',{req:true,options:this.M('industry',IND_L)}),F('btype','Business type','select',{options:this.M('btype',BTYPES)}),F('source','Lead source','select',{req:true,options:this.M('source',SRC_L)}),F('value','Estimated business potential (₹ lakh)','text',{type:'number',ph:'e.g. 45',hint:d.value>0?'≈ '+inr(+d.value*1e5):''}),F('product','Product / service interest','select',{options:PRODUCTS,full:true}),F('req','Requirement description','area',{full:true,ph:'Scope, quantities, timelines, decision makers'})]},
        {title:'Location',sub:'Where the customer is based',fields:[F('country','Country','text',{ro:true}),F('state','State','select',{req:true,options:STATES}),F('city','City','text',{req:true}),F('pincode','Pincode','text',{ph:'6 digits'}),F('address','Address','area',{full:true})]},
        {title:'Assignment',sub:role==='sales'?'Leads you register are assigned to you':'Owner, branch, priority and status',fields:own.concat([F('branch','Branch','select',{options:brs}),F('priority','Priority','chips',{options:['Hot','Warm','Cold']}),terminal?F('statusInfo','Lead status','info',{text:d.status+' · change from the lead page'}):F('status','Lead status','chips',{options:['New','Contacted','Qualified']})])}];
      const LF=s.tenant.leadForm;let layName='';if(LF&&LF.layouts){const r2=this.lfSecs(LF,d,role,F,own,brs,terminal);secs.length=0;secs.push(...r2.secs);layName=r2.name;}
      if(fm.mode==='new')secs.push({title:'First follow-up',sub:'Optional · creates a scheduled follow-up',fields:[F('fuDate','Next follow-up date','text',{type:'date'}),F('fuTime','Follow-up time','text',{type:'time'}),F('fuRemarks','Remarks','area',{full:true,ph:'Purpose of the follow-up'})]});
      const dups=fm.showDup?this.findDups(d,fm.id):[];
      const live=this.findDups(d,fm.id);
      const errN=Object.keys(fm.errs||{}).filter(k=>fm.errs[k]).length;
      fv={formSecs:secs,formTitle:fm.mode==='new'?'New lead':'Edit lead · '+fm.id,formSub:fm.mode==='new'?(fm.backCust?'New lead for existing customer '+d.company+' ('+fm.backCust+')':(layName?layName+' layout · ':'')+'Fields marked * are required. Duplicate leads are checked on save.'):(layName?layName+' layout · ':'')+d.company,isNewForm:fm.mode==='new',canCustomizeForm:role==='director',goFormBuilder:()=>{this.setState({form:null});this.go('formbuilder');},
        formGrid:avail>=700?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)',hasDups:dups.length>0,dupItems:dups.map(x=>({id:x.l.id,company:x.l.company,sub:x.l.contact+' · '+x.l.mobile+' · '+ownerName(x.l.owner)+' · '+x.l.status,why:x.why,onOpen:()=>{this.setState({form:null});this.openLead(x.l.id);}})),
        hasLiveDup:!fm.showDup&&live.length>0,liveDupTxt:live.length?live[0].why+' as '+live[0].l.id+' · '+live[0].l.company+(live.length>1?' and '+(live.length-1)+' more':''):'',
        hasFormErr:errN>0,formErrTxt:'Fix '+errN+' highlighted field'+(errN>1?'s':'')+' to save this lead.',
        saveLead:()=>this.saveLead(false),saveAnother:()=>this.saveLead(true),saveAnyway:()=>this.saveLead(false,true),
        cancelForm:()=>{const id=s.form.id,bc=s.form.backCust;this.setState({form:null});if(id)this.openLead(id);else if(bc)this.openCust(bc);else this.go('leads');}};}
    const ms=this.modalSpec();
    return{
      showLeadList:!isAssignPage,hasViewBtns:!isAssignPage,...(isAssignPage?this.asgVals(role,LD,avail):{}),isLeads,isAssignPage,isLead:!!L,isLeadForm:s.page==='leadform'&&!!s.form,isLeadMissing:s.page==='lead'&&!L,
      lpTitle:isAssignPage?'Lead assignment':role==='sales'?'My leads':role==='manager'?'Team leads':'All leads',
      lpSub:isAssignPage?'Route new leads to the right salesperson using suggestions, rules and team capacity':scopeTxt+' · '+COMPANIES[s.company].name,
      viewBtns:isAssignPage?[]:[['list','List','table_rows'],['kanban','Kanban','view_kanban']].map(b=>({label:b[1],icon:b[2],bg:lv.view===b[0]?'#0B1630':'transparent',fg:lv.view===b[0]?'#fff':'#4F5B76',onClick:()=>this.setState(st=>({lv:{...st.lv,view:b[0]}}))})),
      newLead:()=>this.newLead(),unassignedN:unassigned.length,workload,distribute:()=>unassigned.length?this.openModal('distribute',unassigned.map(l=>l.id),{}):this.toast('No unassigned leads'),
      showTabs:!isKanban&&!isAssignPage,lTabs,noSel:!selIds.length,hasSel:selIds.length>0,selCount:selIds.length,fCount:fl.length,canSelectAll:selIds.length<fl.length&&allPageSel,
      selectAll:()=>{const m={};fl.forEach(l=>m[l.id]=true);this.setState(st=>({lv:{...st.lv,sel:m}}));},clearSel:()=>this.setState(st=>({lv:{...st.lv,sel:{}}})),
      canAssign,bulkAssign:()=>this.openAssign(selIds),bulkStatus:()=>this.openModal('status',selIds,{}),bulkExport:()=>this.openModal('export',[],{format:'Excel',scope:'selected',visibleOnly:true}),
      lq:lv.q,onLq:e=>this.setLv({q:e.target.value}),toggleAdv:()=>this.setState(st=>({lv:{...st.lv,showF:!st.lv.showF}})),advBg:lv.showF||fCount?'#EEF3FD':'#fff',advBorder:lv.showF||fCount?'#1747C4':'#C9D3E6',fCountBadge:fCount,hasFCount:fCount>0,showAdv:lv.showF,
      lFilters,lPrio,activeChips:chips,hasChips:chips.length>0,clearAll:()=>this.setState(st=>({lv:{...st.lv,q:'',status:'all',f:{...F0,owner:isAssignPage?'none':''},page:1,saved:''}})),
      savedLabel:curView?curView.name:'Saved views',savedOpen:s.menu==='lv-saved',toggleSaved:()=>this.menu('lv-saved'),savedItems,saveCurrent:()=>this.openModal('saveView',[],{}),savedBorder:curView?'#1747C4':'#C9D3E6',
      isListView:!isKanban,colsOpen:s.menu==='lv-cols',toggleCols:()=>this.menu('lv-cols'),colItems,resetCols:()=>this.setState({cols:{...DEFCOLS}}),
      openExport:()=>this.openModal('export',[],{format:'Excel',scope:selIds.length?'selected':'filtered',visibleOnly:true}),
      isListWide:!isKanban&&avail>=720&&fl.length>0,isListCards:!isKanban&&avail<720&&fl.length>0,isKanban:isKanban&&pre.length>0,isLeadEmpty:(isKanban?pre.length:fl.length)===0,
      leadEmptyTxt:LD.length?'No leads match these filters.':'No leads in '+COMPANIES[s.company].name+' yet.',
      tblCols,tblMin,hcols,lRows,lCards,hcbBg:cb(allPageSel).bg,hcbBorder:cb(allPageSel).border,hcbIcon:cb(allPageSel).icon,
      toggleAllPage:()=>this.setState(st=>{const m={...st.lv.sel};pageRows.forEach(l=>{m[l.id]=!allPageSel;});return{lv:{...st.lv,sel:m}};}),
      pageInfo:fl.length?'Showing '+((pg-1)*per+1)+'–'+Math.min(pg*per,fl.length)+' of '+fl.length:'',pnums,hasNoPrev:pg<=1,hasNoNext:pg>=pages,prevOp:pg>1?1:.4,nextOp:pg<pages?1:.4,prevPage:()=>this.setLv({page:pg-1,saved:lv.saved}),nextPage:()=>this.setLv({page:pg+1,saved:lv.saved}),
      perOpts:[10,25,50].map(n=>({label:n,bg:n===per?'#0B1630':'#fff',fg:n===per?'#fff':'#0B1630',onClick:()=>this.setLv({per:n,saved:lv.saved})})),showPager:!isKanban&&fl.length>0,
      kCols,
      ...det,lActions:det.lActions||[],steps:det.steps||[],sideCards:det.sideCards||[],ltabs:det.ltabs||[],tItems:det.tItems||[],fuItems:det.fuItems||[],actItems:det.actItems||[],noteItems:det.noteItems||[],fileItems:det.fileItems||[],lead:det.lead||{},
      backToLeads:()=>this.go('leads'),
      ...fv,formSecs:fv.formSecs||[],dupItems:fv.dupItems||[],saveLabel:'Save lead',formLabel:'Lead form',dupTitle:'Possible duplicate leads found',dupHint:'Or open the existing lead and update it instead.',canSaveAnyway:true,openConvCust:det.openConvCust||null,
      hasModal:!!ms,modal:ms||{fields:[]},modalFields:ms?ms.fields:[],modalConfirmBg:ms&&ms.danger?'#C2362B':'#1747C4',closeModal:()=>this.setState({modal:null,menu:null}),confirmModal:()=>this.confirmModal(),stopProp:e=>e.stopPropagation()
    };
  }
  cscoped(role,company){if(company!=='sis')return [];const C=this.state.customers;return C.filter(x=>this.inRole(role,x.owner));}
  updCust(code,fn){this.setState(st=>({customers:st.customers.map(c=>c.code===code?fn({...c,contacts:[...c.contacts],hist:[...c.hist],fus:[...c.fus],acts:[...c.acts],notes:[...c.notes],files:[...c.files]}):c)}));}
  openCust(code,tab){this.setState({custId:code,ctab:tab||'timeline',cnote:''});this.go('customer');}
  nextCustCode(){return 'CUS-'+(Math.max(5300,...this.state.customers.map(c=>+c.code.slice(4)||0))+1);}
  blankCust(){const sales=this.state.role==='sales';return{name:'',category:'Regular',industry:'',btype:'',website:'',email:'',gstType:'Registered',gstin:'',pan:'',panTouched:false,contact:'',designation:'',dept:'Purchase',mobile:'',cemail:'',address:'',city:'',state:'',pincode:'',country:'India',owner:sales?'AM':'',branch:sales?'Pune HQ':''};}
  newCust(){this.setState({form:{kind:'cust',mode:'new',data:this.blankCust(),errs:{}}});this.go('custform');}
  editCust(C){this.setState({form:{kind:'cust',mode:'edit',id:C.code,data:{...this.blankCust(),...C,panTouched:true,country:'India'},errs:{}}});this.go('custform');}
  leadForCust(C){const p=C.contacts.find(x=>x.primary)||C.contacts[0]||{};const sales=this.state.role==='sales';
    this.setState({form:{mode:'new',backCust:C.code,data:{...this.blankLead(),company:C.name,contact:p.name||'',designation:p.designation||'',mobile:p.mobile||'',email:p.email||'',website:C.website||'',industry:C.industry,btype:C.btype,source:'Existing customer',state:C.state,city:C.city,pincode:C.pincode,address:C.address,owner:sales?'AM':C.owner,branch:C.branch,cust:C.code},errs:{},dupAck:false}});this.go('leadform');}
  openContact(code,xid){const C=this.state.customers.find(c=>c.code===code);const x=C&&xid?C.contacts.find(y=>y.id===xid):null;
    this.openModal('cu:contact',code?[code]:[],x?{...x,xid}:{xid:'',dept:'Purchase',primary:C?!C.contacts.some(y=>y.primary):false,status:'Active',cust:''});}
  custFromLead(l,code,category,by,now){return{code,name:l.company,category,status:'Active',holdReason:'',industry:l.industry,btype:l.btype,website:l.website,email:'',gstType:'Registered',gstin:'',pan:'',address:l.address,city:l.city,state:l.state,pincode:l.pincode,owner:l.owner,team:l.team,branch:l.branch,since:now,lead:l.id,
    contacts:[{id:'CT-'+Date.now(),name:l.contact,designation:l.designation,dept:'Purchase',mobile:l.mobile,email:l.email,primary:true,status:'Active'}],hist:[{k:'created',d:now,by,t:'Customer created from lead '+l.id+' · '+category}],fus:[],acts:[],notes:[],files:[]};}
  validateCust(d,mode){const e={};const req=(k,m)=>{if(!String(d[k]||'').trim())e[k]=m;};
    req('name','Enter the customer name');req('category','Select a category');req('industry','Select an industry');req('address','Enter the billing address');req('city','Enter a city');req('state','Select a state');
    if(!d.pincode)e.pincode='Enter the pincode';else if(!/^[1-9]\d{5}$/.test(d.pincode))e.pincode='Pincode must be 6 digits';
    if(this.state.role!=='sales')req('owner','Select an account owner');
    if(d.website&&!/^(https?:\/\/)?[\w-]+(\.[\w-]+)+\S*$/.test(d.website.trim()))e.website='Enter a valid website address';
    const em=/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;if(d.email&&!em.test(d.email.trim()))e.email='Enter a valid email address';
    const g=(d.gstin||'').toUpperCase(),p=(d.pan||'').toUpperCase();
    if(d.gstType==='Registered'){if(!g)e.gstin='Enter the GSTIN';else if(!/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(g))e.gstin='Use 15 characters: state code, PAN, entity number, Z and a check digit';else if(gstCk(g)!==g[14])e.gstin='Check digit does not match. Re-check the GSTIN';else if(d.state&&GSTC[d.state]&&GSTC[d.state]!==g.slice(0,2))e.gstin='State code '+g.slice(0,2)+' is '+(GSTN[g.slice(0,2)]||'not a listed state')+', but the address is in '+d.state;}
    if(p){if(!/^[A-Z]{5}\d{4}[A-Z]$/.test(p))e.pan='Use 5 letters, 4 digits and 1 letter';else if(!'CPHFATBLJG'.includes(p[3]))e.pan='4th character must be an entity type, e.g. C for company or F for firm';else if(d.gstType==='Registered'&&g.length===15&&g.slice(2,12)!==p)e.pan='PAN must match characters 3–12 of the GSTIN';}else if(d.gstType==='Registered')e.pan='Enter the PAN';
    if(mode==='new'){req('contact','Enter the contact name');if(!d.mobile)e.mobile='Enter a mobile number';else if(!/^[6-9]\d{9}$/.test(this.normMob(d.mobile)))e.mobile='Enter a valid 10-digit Indian mobile number';if(d.cemail&&!em.test(d.cemail.trim()))e.cemail='Enter a valid email address';}
    return e;}
  findCustDups(d,self){const norm=x=>(x||'').toLowerCase().replace(/\b(pvt|private|ltd|limited|llp)\b/g,'').replace(/[^a-z0-9]/g,'');const g=(d.gstin||'').toUpperCase(),p=(d.pan||'').toUpperCase(),mob=this.normMob(d.mobile),nm=norm(d.name);
    return this.state.customers.filter(c=>c.code!==self).map(c=>{if(d.gstType==='Registered'&&g.length===15&&c.gstin===g)return{c,why:'Same GSTIN',hard:true};if(p.length===10&&c.pan===p)return{c,why:'Same PAN · another GST registration?',hard:false};if(nm&&norm(c.name)===nm)return{c,why:'Same name',hard:false};if(mob.length===10&&c.contacts.some(x=>this.normMob(x.mobile)===mob))return{c,why:'Same contact mobile',hard:false};return null;}).filter(Boolean).slice(0,4);}
  saveCust(another,force){const f=this.state.form,d=f.data;const e=this.validateCust(d,f.mode);
    if(Object.keys(e).length){this.setState({form:{...f,errs:e}});this.mainTop();return;}
    const dups=this.findCustDups(d,f.id);if(dups.some(x=>x.hard)||(dups.length&&!force)){this.setState({form:{...f,errs:{},showDup:true}});this.mainTop();return;}
    const by=this.me(),now=nowISO(),E=EMP[d.owner];
    const base={name:d.name.trim(),category:d.category,industry:d.industry,btype:d.btype||'',website:(d.website||'').trim(),email:(d.email||'').trim().toLowerCase(),gstType:d.gstType,gstin:d.gstType==='Registered'?d.gstin.toUpperCase():'',pan:(d.pan||'').toUpperCase(),address:d.address.trim(),city:d.city.trim(),state:d.state,pincode:d.pincode,owner:d.owner,team:E?E[1]:'West',branch:d.branch||(E?E[2]:'Pune HQ')};
    if(f.mode==='new'){const code=this.nextCustCode();const c={...base,code,status:'Active',holdReason:'',since:now,lead:'',contacts:[{id:'CT-'+Date.now(),name:d.contact.trim(),designation:(d.designation||'').trim(),dept:d.dept||'',mobile:this.fmtMob(d.mobile),email:(d.cemail||'').trim().toLowerCase(),primary:true,status:'Active'}],hist:[{k:'created',d:now,by,t:'Customer registered'}],fus:[],acts:[],notes:[],files:[]};
      if(E)c.hist.push({k:'assign',d:now,by,t:'Account owner · '+E[0]});
      this.setState(st=>({customers:[c,...st.customers]}));
      if(another){this.setState({form:{kind:'cust',mode:'new',data:this.blankCust(),errs:{}}});this.mainTop();this.toast(code+' saved. Add the next customer.');}
      else{this.setState({form:null});this.openCust(code);this.toast('Customer '+code+' created');}
    }else{this.updCust(f.id,c=>{if(c.owner!==base.owner)c.hist.push({k:'assign',d:now,by,t:'Account owner changed to '+(E?E[0]:'Unassigned')});c.hist.push({k:'edit',d:now,by,t:'Customer details updated'});return{...c,...base};});this.setState({form:null});this.openCust(f.id);this.toast('Customer updated');}}
  exportCust(){const x=this._custExport;if(!x||!x.rows.length){this.toast('Nothing to export');return;}const esc=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
    const cols=['Code','Customer','Category','Status','Industry','GSTIN','PAN','City','State','Pincode','Primary contact','Mobile','Email','Account owner','Customer since'];
    const lines=[cols.map(esc).join(',')].concat(x.rows.map(c=>{const p=x.meta[c.code].p;return[c.code,c.name,c.category,c.status,c.industry,c.gstin,c.pan,c.city,c.state,c.pincode,p.name,p.mobile,p.email,EMP[c.owner]?EMP[c.owner][0]:'',c.since.slice(0,10)].map(esc).join(',');}));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.download='prowess-customers-'+dISO(0)+'.csv';a.click();this.toast(x.rows.length+' customers exported to CSV');}
  custModalSpec(){const s=this.state,m=s.modal,d=m.data;const C=s.customers.find(c=>c.code===(m.ids[0]||d.cust))||{contacts:[],fus:[]};const F=(k,l,kind,o)=>this.fld('modal',k,l,kind,o||{});const pn=(C.contacts.find(x=>x.primary)||{}).name;
    switch(m.type){
      case 'cu:contact':{const fs=[];if(!m.ids[0])fs.push(F('cust','Customer','select',{req:true,full:true,ph:'Select a customer',options:this.cscoped(s.role,s.company).filter(c=>c.status!=='Inactive').sort((a,b)=>a.name.localeCompare(b.name)).map(c=>[c.code,c.name+' · '+c.city])}));
        fs.push(F('name','Contact name','text',{req:true}),F('designation','Designation','text',{ph:'e.g. Purchase Head'}),F('dept','Department','select',{options:DEPTS}),F('mobile','Mobile','text',{req:true,type:'tel',ph:'10-digit mobile'}),F('email','Email','text',{type:'email',full:true,ph:'name@company.in'}),F('primary','','check',{full:true,text:'Primary contact for this customer'}));
        if(d.xid)fs.push(F('status','Status','chips',{options:['Active','Inactive'],full:true}));
        return{title:d.xid?'Edit contact':'Add contact',sub:C.name?C.name+' · '+C.code:'Every contact is linked to a customer.',confirm:d.xid?'Save contact':'Add contact',fields:fs};}
      case 'cu:status':return{title:'Change customer status',sub:C.name+' · '+C.code,confirm:'Update status',danger:d.status==='Inactive',fields:[F('status','Status','chips',{req:true,full:true,options:CSTAT})].concat(d.status==='On hold'?[F('reason','Hold reason','select',{req:true,full:true,options:HOLD_R})]:d.status==='Inactive'?[F('reason','Reason','select',{req:true,full:true,options:INACT_R}),F('info','','info',{full:true,text:'Scheduled follow-ups are cancelled. The customer and its history stay searchable.'})]:[]).concat([F('remark','Remarks','area',{full:true})])};
      case 'cu:assign':return{title:'Reassign '+C.name,sub:'Linked leads keep their current owners.',confirm:'Reassign',fields:[F('owner','Account owner','select',{req:true,full:true,options:this.assignable(s.role).map(k=>[k,EMP[k][0]+' · '+EMP[k][1]])}),F('remark','Remarks','area',{full:true})]};
      case 'cu:fu':return{title:'Schedule follow-up',sub:C.name+(pn?' · '+pn:''),confirm:'Schedule',fields:[F('date','Date','text',{type:'date',req:true}),F('time','Time','text',{type:'time',req:true}),F('type','Follow-up type','chips',{options:FU_T,full:true}),F('purpose','Purpose','text',{req:true,full:true,ph:'e.g. Quarterly account review'}),F('remarks','Remarks','area',{full:true})]};
      case 'cu:act':return{title:'Add activity',sub:C.name,confirm:'Save activity',fields:[F('type','Activity type','select',{req:true,options:Object.keys(ATYPE).map(k=>[k,ATYPE[k][3]])}),F('date','Date','text',{type:'date',req:true}),F('contact','Met with','select',{full:true,ph:'Select a contact',options:C.contacts.filter(x=>x.status==='Active').map(x=>[x.name,x.name+(x.designation?' · '+x.designation:'')])}),F('outcome','Outcome','chips',{options:['Positive','Neutral','Negative'],full:true}),F('summary','Summary','area',{req:true,full:true,ph:'What was discussed and agreed'})]};
      case 'cu:completeFu':{const fu=C.fus.find(x=>x.id===d.fid)||{};return{title:'Complete follow-up',sub:fu.purpose+' · '+fmtD(fu.d)+' '+fu.time,confirm:'Mark complete',fields:[F('remarks','Outcome','area',{req:true,full:true,ph:'What happened on this follow-up'}),F('next','','check',{full:true,text:'Schedule the next follow-up'})]};}
    }return null;}
  custConfirm(){const s=this.state,m=s.modal,d=m.data,e={},by=this.me(),now=nowISO();const need=(k,msg)=>{if(!String(d[k]||'').trim())e[k]=msg;};const bad=()=>{if(Object.keys(e).length){this.setState({modal:{...m,errs:e}});return true;}return false;};
    const code=m.ids[0]||d.cust;const C=s.customers.find(c=>c.code===code);const close=msg=>{this.setState({modal:null,menu:null});if(msg)this.toast(msg);};
    switch(m.type){
      case 'cu:contact':{if(!m.ids[0])need('cust','Select a customer');need('name','Enter the contact name');const mob=this.normMob(d.mobile);
        if(!d.mobile)e.mobile='Enter a mobile number';else if(!/^[6-9]\d{9}$/.test(mob))e.mobile='Enter a valid 10-digit Indian mobile number';
        if(d.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(d.email.trim()))e.email='Enter a valid email address';
        if(C&&mob.length===10){const dup=C.contacts.find(x=>x.id!==d.xid&&this.normMob(x.mobile)===mob);if(dup)e.mobile='This mobile is already saved for '+dup.name;}
        const st=d.status||'Active';if(d.primary&&st==='Inactive')e.primary='An inactive contact cannot be primary';
        if(C&&d.xid){const was=C.contacts.find(x=>x.id===d.xid);if(was&&was.primary&&!d.primary)e.primary='Make another contact primary instead';}
        if(bad())return;
        const rec={id:d.xid||'CT-'+Date.now(),name:d.name.trim(),designation:(d.designation||'').trim(),dept:d.dept||'',mobile:this.fmtMob(d.mobile),email:(d.email||'').trim().toLowerCase(),primary:!!d.primary||!C.contacts.some(x=>x.primary&&x.id!==d.xid),status:st};
        this.updCust(code,c=>{c.contacts=d.xid?c.contacts.map(x=>x.id===d.xid?rec:x):c.contacts.concat([rec]);if(rec.primary)c.contacts=c.contacts.map(x=>x.id===rec.id?x:{...x,primary:false});c.hist.push({k:'contact',d:now,by,t:(d.xid?'Contact updated · ':'Contact added · ')+rec.name+(rec.primary?' (primary)':'')});return c;});
        return close(d.xid?'Contact updated':rec.name+' added to '+C.name);}
      case 'cu:status':{need('status','Select a status');if(d.status&&d.status!=='Active')need('reason','Select a reason');if(bad())return;if(d.status===C.status&&d.status==='Active')return close();
        this.updCust(code,c=>{c.hist.push({k:d.status==='Active'?'cstatus':'hold',d:now,by,t:d.status==='Active'?'Status changed from '+c.status+' to Active'+(d.remark?' · '+d.remark:''):(d.status==='On hold'?'Put on hold · ':'Marked inactive · ')+d.reason+(d.remark?' · '+d.remark:'')});c.status=d.status;c.holdReason=d.status==='Active'?'':d.reason;if(d.status==='Inactive')c.fus=c.fus.map(x=>x.status==='Scheduled'?{...x,status:'Cancelled'}:x);return c;});
        return close(C.name+' is now '+d.status.toLowerCase());}
      case 'cu:assign':{need('owner','Select an employee');if(bad())return;const E=EMP[d.owner];this.updCust(code,c=>{if(c.owner!==d.owner)c.hist.push({k:'assign',d:now,by,t:'Account owner changed to '+E[0]+(d.remark?' · '+d.remark:'')});return{...c,owner:d.owner,team:E[1],branch:E[2]};});return close(C.name+' assigned to '+E[0]);}
      case 'cu:fu':{need('date','Select a date');need('time','Select a time');need('purpose','Enter the purpose');if(d.date&&d.date<dISO(0))e.date='Date cannot be in the past';if(bad())return;
        this.updCust(code,c=>{c.fus.push({id:'CF'+Date.now(),d:d.date,time:d.time,type:d.type||'Call',purpose:d.purpose,status:'Scheduled',remarks:d.remarks||''});c.hist.push({k:'fu',d:now,by,t:(d.type||'Call')+' follow-up scheduled for '+fmtD(d.date)+' at '+d.time+' · '+d.purpose});return c;});return close('Follow-up scheduled for '+fmtD(d.date)+' at '+d.time);}
      case 'cu:act':{need('type','Select an activity type');need('date','Select a date');need('summary','Describe what happened');if(d.date&&d.date>dISO(0))e.date='Activities are logged for today or earlier';if(bad())return;
        this.updCust(code,c=>{c.acts.push({id:'CA'+Date.now(),type:d.type,d:d.date,summary:d.summary,by,outcome:d.outcome||'Neutral',contact:d.contact||''});c.hist.push({k:'act',d:d.date+now.slice(10),by,t:ATYPE[d.type][3]+' logged · '+d.summary});return c;});return close(ATYPE[d.type][3]+' logged');}
      case 'cu:completeFu':{need('remarks','Record the outcome');if(bad())return;
        this.updCust(code,c=>{c.fus=c.fus.map(x=>x.id===d.fid?{...x,status:'Completed',remarks:d.remarks}:x);const fu=c.fus.find(x=>x.id===d.fid);c.hist.push({k:'fu',d:now,by,t:'Follow-up completed · '+fu.purpose+' · '+d.remarks});return c;});
        if(d.next){this.openModal('cu:fu',[code],{type:'Call',date:dISO(7),time:'11:00'});this.toast('Follow-up completed. Schedule the next one.');return;}return close('Follow-up completed');}
    }}
  custVals(role,u,avail,isMobile){
    const s=this.state,CD=this.cscoped(role,s.company),cv=s.cv,cf=cv.f,kv=s.kv,comp=COMPANIES[s.company];
    const ownerName=k=>EMP[k]?EMP[k][0]:'Unassigned',canAssign=role!=='sales';
    const linked=c=>s.leads.filter(l=>l.custCode===c.code||l.cust===c.code);
    const allActs=c=>c.acts.map(a=>({...a,src:''})).concat(linked(c).flatMap(l=>l.acts.map(a=>({...a,src:l.id}))));
    const lastAct=c=>allActs(c).sort((a,b)=>b.d.localeCompare(a.d))[0];
    const nextFuOf=c=>c.fus.filter(x=>x.status==='Scheduled').sort((a,b)=>(a.d+a.time).localeCompare(b.d+b.time))[0];
    const prim=c=>c.contacts.find(x=>x.primary)||c.contacts[0]||{name:'—',mobile:'',designation:'',email:''};
    const gstShow=c=>c.gstin||(c.gstType==='Registered'?'GSTIN pending':'Unregistered');
    const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
    const menuDD=(mk,label,val,opts,setter)=>{const o=s.menu===mk;const cur=opts.find(x=>x[0]===val)||opts[0];return{label,value:cur[1],open:o,icon:o?'expand_less':'expand_more',border:val?'#1747C4':'#C9D3E6',bg:val?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===val,bg:x[0]===val?'#EEF3FD':'transparent',onClick:()=>setter(x[0])}))};};
    const pager=(total,page,per,setPage,setPer)=>{const pages=Math.max(1,Math.ceil(total/per)),p=Math.min(page,pages),st=Math.max(1,Math.min(p-2,pages-4)),nums=[];for(let i=st;i<=Math.min(pages,st+4);i++)nums.push({label:i,bg:i===p?'#1747C4':'#fff',fg:i===p?'#fff':'#0B1630',border:i===p?'#1747C4':'#D5DCE8',onClick:()=>setPage(i)});
      return{p,info:total?'Showing '+((p-1)*per+1)+'–'+Math.min(p*per,total)+' of '+total:'',nums,noPrev:p<=1,noNext:p>=pages,prevOp:p>1?1:.4,nextOp:p<pages?1:.4,prev:()=>setPage(Math.max(1,p-1)),next:()=>setPage(Math.min(pages,p+1)),perOpts:[10,25,50].map(n=>({label:n,bg:n===per?'#0B1630':'#fff',fg:n===per?'#fff':'#0B1630',onClick:()=>setPer(n)}))};};
    const emptyPg={nums:[],perOpts:[]};
    const o={isCustList:s.page==='customers',isContacts:s.page==='contacts',isCust:false,isCustMissing:false,newCust:()=>this.newCust(),newContact:()=>this.openContact('',''),backToCusts:()=>this.go('customers'),
      cTabs:[],cFilters:[],cChips:[],cHcols:[],cRows:[],cPg:emptyPg,cActions:[],cStats:[],cSide:[],ctabs:[],ctItems:[],cContacts:[],cOppItems:[],cLeadItems:[],cFuItems:[],cActItems:[],cNoteItems:[],cFileItems:[],cust:{},cBanner:{},kFilters:[],kRows:[],kPg:emptyPg};
    if(o.isCustList){
      const setCv=p=>this.setState(st=>({cv:{...st.cv,page:1,...p},menu:null}));const setCf=(k,v)=>this.setState(st=>({cv:{...st.cv,page:1,f:{...st.cv.f,[k]:v}},menu:null}));
      const q=cv.q.trim().toLowerCase();
      const pre=CD.filter(c=>(!q||(c.code+' '+c.name+' '+c.city+' '+c.gstin+' '+c.contacts.map(x=>x.name+' '+x.mobile).join(' ')).toLowerCase().includes(q))&&(!cf.category||c.category===cf.category)&&(!cf.industry||c.industry===cf.industry)&&(!cf.state||c.state===cf.state)&&(!cf.owner||c.owner===cf.owner));
      const counts={all:pre.length};CSTAT.forEach(x=>counts[x]=pre.filter(c=>c.status===x).length);
      o.cTabs=['all'].concat(CSTAT).map(k=>{const a=cv.status===k;return{label:k==='all'?'All':k,count:counts[k],line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?'#1747C4':'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>setCv({status:k})};});
      const fl=pre.filter(c=>cv.status==='all'||c.status===cv.status);
      const meta={};fl.forEach(c=>{const la=lastAct(c);meta[c.code]={open:linked(c).filter(l=>OPEN.includes(l.status)).length,last:la?la.d:'',p:prim(c)};});
      const [sk,sd]=cv.sort;const key=c=>sk==='open'?meta[c.code].open:sk==='last'?meta[c.code].last:sk==='contact'?meta[c.code].p.name:sk==='owner'?ownerName(c.owner):String(c[sk]||'').toLowerCase();
      fl.sort((a,b)=>{const x=key(a),y=key(b);return(x<y?-1:x>y?1:0)*(sd==='asc'?1:-1);});
      this._custExport={rows:fl,meta};
      const pg=pager(fl.length,cv.page,cv.per,i=>this.setState(st=>({cv:{...st.cv,page:i}})),n=>setCv({per:n}));
      o.cRows=fl.slice((pg.p-1)*cv.per,pg.p*cv.per).map(c=>{const m=meta[c.code];return{code:c.code,name:c.name,loc:c.city+', '+c.state,category:c.category,cfg:CCC[c.category][0],cbg:CCC[c.category][1],contact:m.p.name,contactSub:m.p.mobile||m.p.designation,gstin:gstShow(c),gfg:c.gstin?'#0B1630':'#8A94A8',status:c.status,sfg:CSC[c.status][0],sbg:CSC[c.status][1],owner:ownerName(c.owner),initials:c.owner||'–',open:m.open,last:m.last?fmtD(m.last):'—',onClick:()=>this.openCust(c.code)};});
      const hc=(k,l,j)=>{const a=sk===k;return{label:l,fg:a?'#0B1630':'#4F5B76',icon:a?(sd==='asc'?'arrow_upward':'arrow_downward'):'unfold_more',op:a?1:.35,justify:j||'flex-start',onClick:()=>setCv({sort:[k,a&&sd==='asc'?'desc':'asc']})};};
      o.cHcols=[hc('name','Customer'),hc('category','Category'),hc('contact','Primary contact'),hc('gstin','GSTIN'),hc('status','Status'),hc('owner','Account owner'),hc('open','Open leads','flex-end'),hc('last','Last interaction')];
      const states=[...new Set(CD.map(c=>c.state))].sort();
      o.cFilters=[menuDD('cf-category','Category',cf.category,[['','All categories']].concat(CCAT.map(x=>[x,x])),v=>setCf('category',v)),menuDD('cf-industry','Industry',cf.industry,[['','All industries']].concat(IND_L.map(x=>[x,x])),v=>setCf('industry',v)),menuDD('cf-state','State',cf.state,[['','All states']].concat(states.map(x=>[x,x])),v=>setCf('state',v))]
        .concat(canAssign?[menuDD('cf-owner','Owner',cf.owner,[['','All owners']].concat(this.assignable(role).map(k=>[k,EMP[k][0]])),v=>setCf('owner',v))]:[]);
      const ch=[];[['category','Category'],['industry','Industry'],['state','State']].forEach(([k,l])=>{if(cf[k])ch.push({label:l+': '+cf[k],onRemove:()=>setCf(k,'')});});if(cf.owner)ch.push({label:'Owner: '+ownerName(cf.owner),onRemove:()=>setCf('owner','')});if(q)ch.push({label:'Search: “'+cv.q.trim()+'”',onRemove:()=>setCv({q:''})});
      Object.assign(o,{cpTitle:role==='sales'?'My customers':role==='manager'?'Team customers':'All customers',cpSub:(role==='sales'?'Customers you own':role==='manager'?'West team customers':'All customers across regions')+' · '+comp.name,
        cq:cv.q,onCq:e=>{const v=e.target.value;this.setState(st=>({cv:{...st.cv,q:v,page:1}}));},cChips:ch,hasCChips:ch.length>0,clearC:()=>this.setState(st=>({cv:{...CV0(),sort:st.cv.sort,per:st.cv.per}})),
        cWide:avail>=720&&fl.length>0,cCards:avail<720&&fl.length>0,cEmpty:!fl.length,cEmptyTxt:CD.length?'No customers match these filters.':'No customers in '+comp.name+' yet.',cPg:pg,cHasPager:fl.length>0,exportCust:()=>this.exportCust()});
    }
    if(s.page==='customer'){const C=CD.find(c=>c.code===s.custId);
      if(!C)o.isCustMissing=true;else{
        o.isCust=true;const own=role!=='sales'||C.owner==='AM';const LL=linked(C);const openLL=LL.filter(l=>OPEN.includes(l.status));const p=prim(C);const nf=nextFuOf(C);const la=lastAct(C);const today=dISO(0);const live=C.status!=='Inactive';
        const A=(label,icon,onClick,kind)=>({label,icon,onClick,bg:kind==='primary'?'#1747C4':'#fff',fg:kind==='primary'?'#fff':'#0B1630',border:kind==='primary'?'#1747C4':'#C9D3E6'});
        const acts=[];if(own)acts.push(A('Edit','edit',()=>this.editCust(C)));if(canAssign)acts.push(A('Reassign','assignment_ind',()=>this.openModal('cu:assign',[C.code],{owner:C.owner})));
        if(own)acts.push(A('Change status','swap_horiz',()=>this.openModal('cu:status',[C.code],{status:C.status})));
        acts.push(A('Add activity','add_task',()=>this.openModal('cu:act',[C.code],{type:'call',date:today,outcome:'Neutral',contact:p.name})));
        if(live)acts.push(A('Schedule follow-up','event_upcoming',()=>this.openModal('cu:fu',[C.code],{type:'Call',date:dISO(1),time:'11:00'})));
        if(live)acts.push(A('New lead','add',()=>this.leadForCust(C),'primary'));
        const fuL=nf?(()=>{const dd=dDiff(nf.d);return dd<0?(-dd)+' day'+(dd<-1?'s':'')+' overdue':dd===0?'Today · '+nf.time:dd===1?'Tomorrow · '+nf.time:fmtDS(nf.d)+' · '+nf.time;})():'Not scheduled';
        o.cStats=[{label:'Open leads',value:String(openLL.length),sub:LL.length+' lead'+(LL.length===1?'':'s')+' in total',fg:'#0B1630',onClick:()=>this.setState({ctab:'leads'})},
          {label:'Active contacts',value:String(C.contacts.filter(x=>x.status==='Active').length),sub:'Primary · '+p.name,fg:'#0B1630',onClick:()=>this.setState({ctab:'contacts'})},
          {label:'Next follow-up',value:fuL,sub:nf?nf.purpose:'No follow-up planned',fg:nf&&dDiff(nf.d)<0?'#C2362B':'#0B1630',onClick:()=>this.setState({ctab:'fus'})},
          {label:'Last interaction',value:la?fmtD(la.d):'None yet',sub:la?ATYPE[la.type][3]+(la.src?' · '+la.src:''):'Log a call, visit or meeting',fg:'#0B1630',onClick:()=>this.setState({ctab:'acts'})}];
        o.hasCBanner=C.status!=='Active';o.cBanner=C.status==='On hold'?{bg:'#FFF4E0',fg:'#5A3A00',icon:'pause_circle',text:'On hold · '+(C.holdReason||'No reason recorded')}:{bg:'#EEF1F6',fg:'#2E3A55',icon:'block',text:'Inactive · '+(C.holdReason||'No reason recorded')+'. New follow-ups and leads are disabled.'};
        const row=(k,v,act)=>({k,v:v||'—',hasAct:!!act,actIcon:act?act[0]:'',actTip:act?act[1]:'',onAct:act?act[2]:null});const tt=m=>()=>this.toast(m);
        o.cSide=[{title:'Company',rows:[row('Industry',C.industry),row('Business type',C.btype),row('Category',C.category),row('Website',C.website),row('Email',C.email,C.email?['mail','Email',tt('Opens your email client for '+C.email)]:null)]},
          {title:'Tax and registration',rows:[row('GST status',C.gstType),row('GSTIN',C.gstin||(C.gstType==='Registered'?'Pending':'')),row('PAN',C.pan||'Pending'),row('GST state',C.gstin?C.gstin.slice(0,2)+' · '+(GSTN[C.gstin.slice(0,2)]||''):'')]},
          {title:'Billing address',rows:[row('Address',C.address),row('City',C.city),row('State',C.state),row('Pincode',C.pincode)]},
          {title:'Account',rows:[row('Account owner',ownerName(C.owner)),row('Sales team',C.team),row('Branch',C.branch),row('Customer since',fmtD(C.since)),row('Source lead',C.lead,C.lead?['open_in_new','Open lead',()=>this.openLead(C.lead)]:null),row('Orders','Order screen',['open_in_new','Open orders',tt('Opens '+C.code+' in your existing order screen')])]}];
        const allA=allActs(C).sort((a,b)=>b.d.localeCompare(a.d));
        const ct=s.ctab;
        o.ctabs=[['timeline','Timeline'],['contacts','Contacts',C.contacts.length],['leads','Leads',LL.length],['opps','Opportunities',s.opps.filter(x=>x.cust===C.code).length],['fus','Follow-ups',C.fus.length],['acts','Activities',allA.length],['notes','Notes',C.notes.length],['files','Documents',C.files.length]].map(t=>{const a=t[0]===ct;return{label:t[1],count:t[2],hasCount:t[2]!==undefined,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',onClick:()=>this.setState({ctab:t[0]})};});
        const hist=C.hist.concat(LL.flatMap(l=>l.hist.map(h=>({...h,t:l.id+' · '+h.t}))));
        o.ctItems=hist.slice().sort((a,b)=>b.d.localeCompare(a.d)).slice(0,80).map(h=>{const k=HK[h.k]||HK.edit;return{icon:k[0],fg:k[1],bg:k[2],text:h.t,by:h.by,when:fmtDT(h.d)};});
        o.cContacts=C.contacts.slice().sort((a,b)=>(b.primary-a.primary)||a.status.localeCompare(b.status)).map(x=>({name:x.name,initials:ini(x.name),role:[x.designation,x.dept].filter(Boolean).join(' · ')||'—',mobile:x.mobile,email:x.email||'No email',primary:x.primary,status:x.status,sfg:CSC[x.status][0],sbg:CSC[x.status][1],canEdit:own,canPrimary:!x.primary&&x.status==='Active'&&own,
          onEdit:()=>this.openContact(C.code,x.id),onPrimary:()=>{const by=this.me();this.updCust(C.code,c=>{c.contacts=c.contacts.map(y=>({...y,primary:y.id===x.id}));c.hist.push({k:'contact',d:nowISO(),by,t:x.name+' set as primary contact'});return c;});this.toast(x.name+' is now the primary contact');}}));
        o.cLeadItems=LL.slice().sort((a,b)=>b.created.localeCompare(a.created)).map(l=>({id:l.id,name:l.name,status:l.status,sfg:STC[l.status][0],sbg:STC[l.status][1],value:l.value?inr(l.value):'—',owner:ownerName(l.owner),when:fmtD(l.created),onClick:()=>this.openLead(l.id)}));
        const FUC={Scheduled:['#1747C4','#EEF3FD'],Completed:['#127A4D','#E5F4EC'],Cancelled:['#4F5B76','#EEF1F6'],Overdue:['#C2362B','#FDECEA']};
        o.cFuItems=C.fus.slice().sort((a,b)=>(b.d+b.time).localeCompare(a.d+a.time)).map(x=>{const stt=x.status==='Scheduled'&&x.d<today?'Overdue':x.status;return{when:fmtD(x.d)+' · '+x.time,type:x.type,purpose:x.purpose,status:stt,sfg:FUC[stt][0],sbg:FUC[stt][1],remarks:x.remarks,hasRemarks:!!x.remarks,canAct:x.status==='Scheduled'&&own,
          onComplete:()=>this.openModal('cu:completeFu',[C.code],{fid:x.id,next:true}),onCancel:()=>{const by=this.me();this.updCust(C.code,c=>{c.fus=c.fus.map(y=>y.id===x.id?{...y,status:'Cancelled'}:y);c.hist.push({k:'fu',d:nowISO(),by,t:'Follow-up cancelled · '+x.purpose});return c;});this.toast('Follow-up cancelled');}};});
        o.cActItems=allA.map(a=>({icon:ATYPE[a.type][0],fg:ATYPE[a.type][1],bg:ATYPE[a.type][2],type:ATYPE[a.type][3],when:fmtD(a.d),summary:a.summary,by:a.by+(a.contact?' · with '+a.contact:''),outcome:a.outcome,ofg:a.outcome==='Positive'?'#127A4D':a.outcome==='Negative'?'#C2362B':'#4F5B76',src:a.src,hasSrc:!!a.src}));
        o.cNoteItems=C.notes.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(x=>({text:x.text,by:x.by,when:fmtDT(x.d)}));
        const ext=nm=>{const e=nm.split('.').pop().toLowerCase();return e==='pdf'?'picture_as_pdf':['jpg','jpeg','png'].includes(e)?'image':['xls','xlsx','csv'].includes(e)?'table_chart':'description';};
        o.cFileItems=C.files.map(x=>({name:x.name,size:x.size,by:x.by,when:fmtD(x.d),icon:ext(x.name),onRemove:()=>{const by=this.me();this.updCust(C.code,c=>{c.files=c.files.filter(y=>y.id!==x.id);c.hist.push({k:'file',d:nowISO(),by,t:'Document removed · '+x.name});return c;});}}));
        const empty={timeline:!o.ctItems.length,contacts:!o.cContacts.length,leads:!o.cLeadItems.length,opps:!s.opps.some(x=>x.cust===C.code),fus:!o.cFuItems.length,acts:!o.cActItems.length,notes:!o.cNoteItems.length,files:!o.cFileItems.length}[ct];
        Object.assign(o,{cust:{...C,sinceTxt:fmtD(C.since),sfg:CSC[C.status][0],sbg:CSC[C.status][1],cfg:CCC[C.category][0],cbg:CCC[C.category][1],gstTxt:C.gstin?'GST registered':C.gstType==='Registered'?'GSTIN pending':'GST unregistered',ownerName:ownerName(C.owner)},cActions:acts,cDetCols:avail>=1040?'minmax(0,1.7fr) minmax(300px,1fr)':'minmax(0,1fr)',
          ctTimeline:ct==='timeline',ctContacts:ct==='contacts',ctLeads:ct==='leads',ctOpps:ct==='opps',addCOpp:()=>this.newOpp({cust:C.code,contact:p.name,owner:C.owner}),cOppItems:s.opps.filter(x=>x.cust===C.code).sort((a,b)=>b.created.localeCompare(a.created)).map(x=>({id:x.id,name:x.name,stage:x.status==='Open'?OSHORT[x.stage]:x.status,sfg:OSC[x.status==='Open'?x.stage:x.status][0],sbg:OSC[x.status==='Open'?x.stage:x.status][1],value:inr(x.value),owner:ownerName(x.owner),close:fmtD(x.close),onClick:()=>this.openOpp(x.id)})),ctFus:ct==='fus',ctActs:ct==='acts',ctNotes:ct==='notes',ctFiles:ct==='files',ctEmpty:empty,canCFu:live,
          addCContact:()=>this.openContact(C.code,''),addCLead:()=>this.leadForCust(C),addCFu:()=>this.openModal('cu:fu',[C.code],{type:'Call',date:dISO(1),time:'11:00'}),addCAct:()=>this.openModal('cu:act',[C.code],{type:'call',date:today,outcome:'Neutral',contact:p.name}),
          cnote:s.cnote,onCnote:e=>this.setState({cnote:e.target.value}),addCnote:()=>{const t=s.cnote.trim();if(!t){this.toast('Write a note first');return;}const by=this.me(),now=nowISO();this.updCust(C.code,c=>{c.notes.push({id:'CN'+Date.now(),d:now,by,text:t});c.hist.push({k:'note',d:now,by,t:'Note added · '+t});return c;});this.setState({cnote:''});this.toast('Note added');},
          cfileRef:this.cfileRef,pickCfile:()=>this.cfileRef.current&&this.cfileRef.current.click(),
          onCfiles:e=>{const fs=[...e.target.files];if(!fs.length)return;const by=this.me(),now=nowISO();const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';
            this.updCust(C.code,c=>{fs.forEach((x,i)=>{c.files.push({id:'CD'+Date.now()+i,name:x.name,size:sz(x.size),d:now,by});c.hist.push({k:'file',d:now,by,t:'Document added · '+x.name});});return c;});e.target.value='';this.toast(fs.length+' document'+(fs.length>1?'s':'')+' added (stored as a record in the prototype)');}});
      }}
    if(o.isContacts){const q=kv.q.trim().toLowerCase();const setKv=p=>this.setState(st=>({kv:{...st.kv,page:1,...p},menu:null}));
      const all=CD.flatMap(c=>c.contacts.map(x=>({x,c})));
      const fl=all.filter(({x,c})=>(!q||(x.name+' '+x.mobile+' '+x.email+' '+x.designation+' '+c.name+' '+c.code).toLowerCase().includes(q))&&(!kv.dept||x.dept===kv.dept)&&(!kv.status||x.status===kv.status)&&(!kv.primary||x.primary)).sort((a,b)=>a.x.name.localeCompare(b.x.name));
      const pg=pager(fl.length,kv.page,kv.per,i=>this.setState(st=>({kv:{...st.kv,page:i}})),n=>setKv({per:n}));
      o.kRows=fl.slice((pg.p-1)*kv.per,pg.p*kv.per).map(({x,c})=>({name:x.name,role:x.designation||'—',primary:x.primary,cust:c.name,code:c.code,dept:x.dept||'—',mobile:x.mobile,email:x.email||'—',status:x.status,sfg:CSC[x.status][0],sbg:CSC[x.status][1],owner:ownerName(c.owner),initials:ini(x.name),canEdit:role!=='sales'||c.owner==='AM',
        onOpen:()=>this.openCust(c.code,'contacts'),onEdit:e=>{e.stopPropagation();this.openContact(c.code,x.id);}}));
      o.kFilters=[menuDD('kf-dept','Department',kv.dept,[['','All departments']].concat(DEPTS.map(x=>[x,x])),v=>setKv({dept:v})),menuDD('kf-status','Status',kv.status,[['','Any status'],['Active','Active'],['Inactive','Inactive']],v=>setKv({status:v}))];
      Object.assign(o,{kTitle:'Contacts',kSub:fl.length+' of '+all.length+' contacts · '+(role==='sales'?'at your customers':role==='manager'?'at West team customers':'across all customers'),kq:kv.q,onKq:e=>{const v=e.target.value;this.setState(st=>({kv:{...st.kv,q:v,page:1}}));},
        kPrimBg:kv.primary?'#EEF3FD':'#fff',kPrimBorder:kv.primary?'#1747C4':'#C9D3E6',kPrimIcon:kv.primary?'check_box':'check_box_outline_blank',togglePrim:()=>setKv({primary:!kv.primary}),
        kWide:avail>=720&&fl.length>0,kCards:avail<720&&fl.length>0,kEmpty:!fl.length,kPg:pg,kHasPager:fl.length>0,clearK:()=>this.setState({kv:KV0()})});
    }
    if(s.page==='custform'&&s.form&&s.form.kind==='cust'){const fm=s.form,d=fm.data;const F=(k,label,kind,op)=>this.fld('form',k,label,kind,op||{});
      const brs=comp.branches[role]||comp.branches.director;
      const g=(d.gstin||'').toUpperCase();
      const gst=F('gstin','GSTIN','text',{req:true,ph:'15 characters, e.g. 27AAACD1234F1Z5',hint:g.length===15&&GSTN[g.slice(0,2)]?'State '+g.slice(0,2)+' · '+GSTN[g.slice(0,2)]+' · PAN '+g.slice(2,12):''});
      gst.onChange=e=>{const v=e.target.value.toUpperCase().replace(/\s/g,'').slice(0,15);this.setState(st=>{const x={...st.form.data,gstin:v};if(!x.panTouched&&v.length>=12)x.pan=v.slice(2,12);if(!x.state&&GSTN[v.slice(0,2)])x.state=GSTN[v.slice(0,2)];return{form:{...st.form,data:x,errs:{...st.form.errs,gstin:'',pan:'',state:''}}};});};
      const pan=F('pan','PAN','text',{req:d.gstType==='Registered',ph:'e.g. AAACD1234F',hint:d.gstType==='Registered'?'Fills in from the GSTIN':''});
      pan.onChange=e=>{const v=e.target.value.toUpperCase().replace(/\s/g,'').slice(0,10);this.setState(st=>({form:{...st.form,data:{...st.form.data,pan:v,panTouched:true},errs:{...st.form.errs,pan:''}}}));};
      const own=role==='sales'?[F('ownerInfo','Account owner','info',{text:u.name+' · '+u.designation})]:[F('owner','Account owner','select',{req:true,options:this.assignable(role).map(k=>[k,EMP[k][0]+' · '+EMP[k][1]])})];
      const secs=[{title:'Company',sub:'Registered business details',fields:[F('name','Customer name','text',{req:true,full:true,ph:'Registered business name'}),F('category','Customer category','chips',{req:true,full:true,options:CCAT}),F('industry','Industry','select',{req:true,options:IND_L}),F('btype','Business type','select',{options:BTYPES}),F('website','Website','text',{ph:'www.company.in'}),F('email','Company email','text',{type:'email',ph:'accounts@company.in'})]},
        {title:'Tax and registration',sub:'GSTIN is checked for format, state code and check digit',fields:[F('gstType','GST registration','chips',{req:true,full:true,options:['Registered','Unregistered']})].concat(d.gstType==='Registered'?[gst,pan]:[pan])}];
      if(fm.mode==='new')secs.push({title:'Primary contact',sub:'Add more contacts from Customer 360',fields:[F('contact','Contact name','text',{req:true}),F('designation','Designation','text',{ph:'e.g. Purchase Head'}),F('dept','Department','select',{options:DEPTS}),F('mobile','Mobile number','text',{req:true,type:'tel',ph:'10-digit mobile'}),F('cemail','Contact email','text',{type:'email',full:true,ph:'name@company.in'})]});
      secs.push({title:'Billing address',sub:'Registered address for GST and correspondence',fields:[F('address','Address','area',{req:true,full:true}),F('city','City','text',{req:true}),F('state','State','select',{req:true,options:STATES}),F('pincode','Pincode','text',{req:true,ph:'6 digits'}),F('country','Country','text',{ro:true})]},
        {title:'Assignment',sub:role==='sales'?'Customers you register are assigned to you':'Account owner and branch',fields:own.concat([F('branch','Branch','select',{options:brs})])});
      const dups=fm.showDup?this.findCustDups(d,fm.id):[];const hard=dups.some(x=>x.hard);const lv=this.findCustDups(d,fm.id);const errN=Object.keys(fm.errs||{}).filter(k=>fm.errs[k]).length;
      Object.assign(o,{isLeadForm:true,formLabel:'Customer form',formSecs:secs,formTitle:fm.mode==='new'?'New customer':'Edit customer · '+fm.id,formSub:fm.mode==='new'?'Fields marked * are required. GSTIN, PAN, name and mobile are checked for duplicates on save.':d.name,isNewForm:fm.mode==='new',formGrid:avail>=700?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)',
        hasDups:dups.length>0,dupItems:dups.map(x=>({id:x.c.code,company:x.c.name,sub:x.c.city+' · '+ownerName(x.c.owner)+' · '+x.c.status,why:x.why,onOpen:()=>{this.setState({form:null});this.openCust(x.c.code);}})),
        dupTitle:hard?'This customer already exists':'Possible duplicate customers found',dupHint:hard?'A GSTIN can belong to one customer only. Open the existing record instead.':'Or open the existing customer and update it instead.',canSaveAnyway:!hard,
        hasLiveDup:!fm.showDup&&lv.length>0,liveDupTxt:lv.length?lv[0].why+' as '+lv[0].c.code+' · '+lv[0].c.name:'',hasFormErr:errN>0,formErrTxt:'Fix '+errN+' highlighted field'+(errN>1?'s':'')+' to save this customer.',
        saveLabel:'Save customer',saveLead:()=>this.saveCust(false),saveAnother:()=>this.saveCust(true),saveAnyway:()=>this.saveCust(false,true),cancelForm:()=>{const id=fm.id;this.setState({form:null});if(id)this.openCust(id);else this.go('customers');}});
    }
    return o;
  }
  oscoped(role,company){if(company!=='sis')return [];const O=this.state.opps;return O.filter(x=>this.inRole(role,x.owner));}
  updOpp(id,fn){this.setState(st=>({opps:st.opps.map(o=>{if(o.id!==id)return o;const x=fn({...o,hist:[...o.hist],notes:[...(o.notes||[])],sh:[...(o.sh||[])],files:[...(o.files||[])],acts:[...(o.acts||[])],fus:[...(o.fus||[])]});x.value=ocalc(x,st.orules).inr.tcv;return x;})}));}
  goOpps(p){p=p||{};const b=OV0();const srt=p.sort?(p.sort[0]==='value'?['tcv','desc']:p.sort):b.sort;this.setState({ov:{...b,view:p.stage||p.sort?'list':'dash',sort:srt,f:{...b.f,stage:p.stage||''}}});this.go('opportunities');}
  openOpp(id,tab){this.setState({oppId:id,otab:tab||'overview'});this.go('opp');}
  nextOppId(){return 'OP-'+(Math.max(3000,...this.state.opps.map(o=>+o.id.slice(3)||0))+1);}
  wonDefaults(O){return{date:dISO(0),one:String(O.one||''),rec:String(O.rec||''),ref:O.extRef||'',remarks:''};}
  oppFromLead(l,code,by,now){const E=EMP[l.owner];const cat=Object.keys(PCAT).find(k=>PCAT[k].some(p=>(l.product||'').toLowerCase().includes(p.toLowerCase().split(' ')[0])))||'Material handling';
    const o={id:this.nextOppId(),name:l.name,cust:code,contact:l.contact,lead:l.id,type:'New business',industry:l.industry,branch:l.branch,owner:l.owner,team:l.team,manager:E?MGR_OF[E[1]]:'',rtitle:l.name,rdesc:l.req||'',problem:'',current:'',expected:'',scope:'',category:cat,products:[PCAT[cat][0]],custom:'',integ:'',cur:'INR',rate:1,one:l.value||0,rec:0,term:'',prob:OPROB0[OSTG[0]],probTouched:false,close:dISO(60),stage:OSTG[0],status:'Open',nextAction:'Schedule discovery call',nextDate:dISO(3),holdReason:'',holdUntil:'',lostReason:'',lostComp:'',closure:null,competitor:'',vendor:'',strength:'',advantage:'',criteria:'',users:'',branchesN:'',warehouses:'',entities:'',modules:[],migration:'',integration:'',customization:'',training:'',deploy:'',duration:'',extRef:'',
      sh:[{id:'SH'+Date.now(),name:l.contact,desig:l.designation,dept:'Purchase',role:'Decision maker',mobile:l.mobile,email:l.email,infl:'High'}],hist:[{k:'created',d:now,by,t:'Opportunity created on conversion of '+l.id},{k:'stage',d:now,by,t:'Stage set to '+OSTG[0],to:OSTG[0]}],notes:[],files:[],acts:[],fus:[],created:now};o.value=ocalc(o,this.state.orules).inr.tcv;return o;}
  blankOpp(){const sales=this.state.role==='sales';return{name:'',cust:'',contact:'',lead:'',type:'New business',industry:'',branch:sales?'Pune HQ':'',owner:sales?'AM':'',rtitle:'',rdesc:'',problem:'',current:'',expected:'',scope:'',category:'',products:[],custom:'',integ:'',cur:'INR',rate:'',one:'',rec:'',term:'',prob:'',probTouched:false,close:dISO(60),competitor:'',vendor:'',strength:'',advantage:'',criteria:'',users:'',branchesN:'',warehouses:'',entities:'',modules:[],migration:'',integration:'',customization:'',training:'',deploy:'',duration:'',stage:OSTG[0],status:'Open',holdReason:'',holdUntil:'',nextAction:'',nextDate:dISO(3),extRef:'',sh:[],files:[]};}
  newOpp(pre){pre=pre||{};const d={...this.blankOpp(),...pre};const C=pre.cust&&this.state.customers.find(c=>c.code===pre.cust);
    if(C){const p=C.contacts.find(x=>x.primary)||C.contacts[0];d.industry=C.industry;d.branch=C.branch||d.branch;if(p){d.contact=p.name;d.sh=[{id:'SH'+Date.now(),name:p.name,desig:p.designation,dept:p.dept,mobile:p.mobile,email:p.email,role:'Decision maker',infl:'High'}];}}
    this.setState({form:{kind:'opp',mode:'new',backCust:pre.cust||'',data:d,errs:{}}});this.go('oppform');}
  editOpp(O){this.setState({form:{kind:'opp',mode:'edit',id:O.id,data:{...this.blankOpp(),...O,one:String(O.one||''),rec:String(O.rec||''),term:O.term?String(O.term):'',rate:O.cur==='INR'?'':String(O.rate),prob:String(O.prob)},errs:{}}});this.go('oppform');}
  validateOpp(d,mode){const e={};const req=(k,m)=>{const v=d[k];if(Array.isArray(v)?!v.length:!String(v==null?'':v).trim())e[k]=m;};
    req('name','Enter the opportunity name');req('cust','Select a customer');req('contact','Select the contact person');req('type','Select the opportunity type');req('rtitle','Enter the requirement title');req('category','Select a product category');req('products','Select at least one product or module');req('cur','Select a currency');req('close','Select the expected closure date');req('stage','Select a stage');req('nextAction','Enter the next action');req('nextDate','Select the next action date');
    if(this.state.role!=='sales')req('owner','Assign a salesperson');
    const C=this.state.customers.find(c=>c.code===d.cust);if(C&&d.contact&&!C.contacts.some(x=>x.name===d.contact))e.contact='This contact belongs to another customer';
    if(d.cur!=='INR'&&d.rate!==''&&!(+d.rate>0))e.rate='Enter a positive exchange rate';
    ['one','rec'].forEach(k=>{if(d[k]!==''&&!(+d[k]>=0))e[k]='Enter a value of 0 or more';});if(!e.one&&!e.rec&&!(+d.one>0)&&!(+d.rec>0))e.one='Enter a one-time or a recurring value';
    if(d.term!==''&&!(Number.isInteger(+d.term)&&+d.term>=1&&+d.term<=10))e.term='Use whole years from 1 to 10';
    const p=d.probTouched?+d.prob:OPROB0[d.stage];if(d.probTouched&&(d.prob===''||!(p>=0&&p<=100)))e.prob='Use a value from 0 to 100';
    ['users','branchesN','warehouses','entities'].forEach(k=>{if(d[k]!==''&&!(Number.isInteger(+d[k])&&+d[k]>=0))e[k]='Whole number, 0 or more';});
    if(d.duration!==''&&!(+d.duration>0&&+d.duration<=60))e.duration='Use 1 to 60 months';
    if(mode==='new'&&d.close&&d.close<dISO(0))e.close='Closure date cannot be in the past';
    if(d.nextDate&&d.nextDate<dISO(0))e.nextDate='Next action date cannot be in the past';else if(d.close&&d.nextDate&&d.nextDate>d.close)e.nextDate='Next action should fall on or before the expected closure';
    if(d.status==='On Hold'){req('holdReason','Select the on hold reason');req('holdUntil','Select a review date');}
    if(!(d.sh||[]).length)e.sh='Add at least one stakeholder';
    return e;}
  saveOpp(force){const f=this.state.form,d=f.data;const e=this.validateOpp(d,f.mode);
    if(Object.keys(e).length){this.setState({form:{...f,errs:e,dup:null}});this.mainTop();return;}
    if(f.mode==='new'&&!force){const ex=this.state.opps.find(o=>o.cust===d.cust&&o.category===d.category&&(o.status==='Open'||o.status==='On Hold'));if(ex){this.setState({form:{...f,errs:{},dup:{id:ex.id,txt:'This customer already has an open '+d.category.toLowerCase()+' opportunity: '+ex.id+' · '+ex.name+'. Update that one, or save this as a separate opportunity.'}}});this.mainTop();return;}}
    const by=this.me(),now=nowISO(),E=EMP[d.owner],C=this.state.customers.find(c=>c.code===d.cust);
    const KEYS=['name','cust','contact','lead','type','rtitle','rdesc','problem','current','expected','scope','category','products','custom','integ','cur','competitor','vendor','strength','advantage','criteria','users','branchesN','warehouses','entities','modules','migration','integration','customization','training','deploy','duration','stage','status','nextAction','nextDate','extRef','holdReason','holdUntil','sh','files','close','owner'];
    const base={};KEYS.forEach(k=>base[k]=typeof d[k]==='string'?d[k].trim():d[k]);Object.keys(d).filter(k=>/^x_/.test(k)).forEach(k=>base[k]=typeof d[k]==='string'?d[k].trim():d[k]);
    Object.assign(base,{industry:d.industry||(C?C.industry:''),rate:d.cur==='INR'?1:(+d.rate||CURR[d.cur][1]),one:+d.one||0,rec:+d.rec||0,term:d.term?+d.term:'',prob:d.probTouched?Math.round(+d.prob):OPROB0[d.stage],probTouched:!!d.probTouched,team:E?E[1]:'West',manager:E?MGR_OF[E[1]]:'',branch:d.branch||(E?E[2]:'Pune HQ')});
    if(base.status!=='On Hold'){base.holdReason='';base.holdUntil='';}
    base.value=ocalc(base,this.state.orules).inr.tcv;
    if(f.mode==='new'){const id=this.nextOppId();const o={...base,id,created:now,lostReason:'',lostComp:'',closure:null,notes:[],acts:[],fus:[],hist:[{k:'created',d:now,by,t:'Opportunity created · TCV '+inr(base.value)},{k:'stage',d:now,by,t:'Stage set to '+base.stage,to:base.stage}]};
      if(E)o.hist.push({k:'assign',d:now,by,t:'Assigned to '+E[0]});(base.files||[]).forEach(x=>o.hist.push({k:'file',d:now,by,t:'Document added · '+x.name}));if(base.status==='On Hold')o.hist.push({k:'hold',d:now,by,t:'Put on hold · '+base.holdReason});
      this.setState(st=>({opps:[o,...st.opps],form:null}));if(C)this.updCust(C.code,c=>{c.hist.push({k:'act',d:now,by,t:'Opportunity '+id+' created · '+base.name});return c;});this.openOpp(id);this.toast('Opportunity '+id+' created');}
    else{this.updOpp(f.id,o=>{if(o.stage!==base.stage)o.hist.push({k:'stage',d:now,by,t:'Stage moved from '+o.stage+' to '+base.stage,to:base.stage});if(o.status!==base.status)o.hist.push({k:base.status==='On Hold'?'hold':'reopen',d:now,by,t:base.status==='On Hold'?'Put on hold · '+base.holdReason:'Resumed from hold'});
        const was=ocalc(o,this.state.orules).inr.tcv;if(Math.round(was)!==Math.round(base.value))o.hist.push({k:'edit',d:now,by,t:'TCV changed from '+inr(was)+' to '+inr(base.value)});if(o.owner!==base.owner)o.hist.push({k:'assign',d:now,by,t:'Reassigned to '+(E?E[0]:'Unassigned')});o.hist.push({k:'edit',d:now,by,t:'Opportunity details updated'});return{...o,...base};});
      this.setState({form:null});this.openOpp(f.id);this.toast('Opportunity updated');}}
  setOppStage(O,st){if(O.stage===st)return;if(O.status!=='Open'){this.toast(O.status==='On Hold'?'Resume this opportunity before changing its stage':'Reopen this opportunity first');return;}
    const by=this.me(),now=nowISO();this.updOpp(O.id,o=>{o.hist.push({k:'stage',d:now,by,t:'Stage moved from '+o.stage+' to '+st,to:st});o.stage=st;if(!o.probTouched)o.prob=OPROB0[st];return o;});this.toast(O.name+' moved to '+st);}
  reopenOpp(O){const by=this.me(),now=nowISO();this.updOpp(O.id,o=>{o.hist.push({k:'reopen',d:now,by,t:'Reopened from '+o.status+' · stage '+o.stage});o.status='Open';o.closure=null;o.lostReason='';o.lostComp='';o.prob=o.probTouched&&o.prob>0&&o.prob<100?o.prob:OPROB0[o.stage];o.probTouched=false;o.nextAction='Re-engage customer';o.nextDate=dISO(2);if(o.close<dISO(0))o.close=dISO(30);return o;});this.toast('Opportunity reopened');}
  oppModalSpec(){const s=this.state,m=s.modal,d=m.data;const O=s.opps.find(o=>o.id===m.ids[0])||{};const F=(k,l,kind,o)=>this.fld('modal',k,l,kind,o||{});
    switch(m.type){
      case 'op:won':return{title:'Mark opportunity as won',sub:O.name+' · '+O.id,confirm:'Mark as won',fields:[F('date','Won on','text',{type:'date',req:true}),F('ref','PO / quotation reference','text',{ph:'Optional'}),F('one','Final one-time value ('+O.cur+')','text',{type:'number',req:true}),F('rec','Final recurring annual ('+O.cur+')','text',{type:'number'}),F('remarks','Closure remarks','area',{full:true,req:true,ph:'Terms agreed, PO details, delivery commitment'}),F('info','','info',{full:true,text:'Quotations and sales orders are created outside CRM V1. Only the reference is kept here.'})]};
      case 'op:lost':return{title:'Mark opportunity as lost?',sub:O.name+' · '+O.id,confirm:'Mark as lost',danger:true,fields:[F('reason','Lost reason','select',{req:true,full:true,options:OLOST_R}),F('date','Lost on','text',{type:'date',req:true})].concat(d.reason==='Lost to competitor'?[F('competitor','Competitor who won','text',{req:true})]:[F('competitor','Competitor (if any)','text')]).concat([F('remarks','Closure remarks','area',{full:true})])};
      case 'op:hold':return{title:'Put opportunity on hold',sub:O.name+' · stage stays at '+O.stage,confirm:'Put on hold',fields:[F('reason','On hold reason','select',{req:true,full:true,options:HOLD_O}),F('until','Review on','text',{type:'date',req:true}),F('remarks','Remarks','area',{full:true})]};
      case 'op:resume':return{title:'Resume opportunity',sub:O.name,confirm:'Resume',fields:[F('stage','Resume at stage','chips',{req:true,full:true,options:OSTG}),F('nextAction','Next action','text',{req:true,full:true}),F('nextDate','Next action date','text',{type:'date',req:true})]};
      case 'op:assign':return{title:'Reassign opportunity',sub:O.name,confirm:'Reassign',fields:[F('owner','Salesperson','select',{req:true,full:true,options:this.assignable(s.role).map(k=>[k,EMP[k][0]+' · '+s.opps.filter(o=>o.owner===k&&o.status==='Open').length+' open'])}),F('remark','Remarks','area',{full:true})]};
      case 'op:next':return{title:'Update next action',sub:O.name,confirm:'Save',fields:[F('nextAction','Next action','text',{req:true,full:true}),F('nextDate','Due on','text',{type:'date',req:true})]};
      case 'op:sh':return{title:d.id?'Edit stakeholder':'Add stakeholder',sub:d.ctx==='form'?'Saved with the opportunity':O.name,confirm:d.id?'Save':'Add',fields:[F('name','Name','text',{req:true}),F('desig','Designation','text'),F('dept','Department','select',{options:DEPTS}),F('role','Role in decision','select',{req:true,options:SH_ROLE}),F('infl','Influence level','chips',{full:true,options:INFL}),F('mobile','Mobile','text',{type:'tel'}),F('email','Email','text',{type:'email'})]};
      case 'op:rules':return{title:'Calculation rules',sub:'Applied to every opportunity in this workspace',confirm:'Apply rules',fields:[F('term','Default recurring term (years)','chips',{full:true,options:['1','2','3','5']}),F('base','Weight probability on','chips',{full:true,options:[['tcv','Total contract value'],['year1','First-year value'],['onetime','One-time value only']]}),F('info','','info',{full:true,text:'TCV = one-time + recurring annual × term. An opportunity’s own term overrides the default. Recurring value is counted once per year of the term and never added to one-time value again.'})]};
    }return null;}
  oppConfirm(){const s=this.state,m=s.modal,d=m.data,e={},by=this.me(),now=nowISO(),today=dISO(0);const id=m.ids[0];const O=s.opps.find(o=>o.id===id);const need=(k,msg)=>{if(!String(d[k]==null?'':d[k]).trim())e[k]=msg;};const bad=()=>{if(Object.keys(e).length){this.setState({modal:{...m,errs:e}});return true;}return false;};const close=msg=>{this.setState({modal:null,menu:null});if(msg)this.toast(msg);};
    switch(m.type){
      case 'op:won':{need('date','Select a date');need('remarks','Add closure remarks');if(!(+d.one>=0)||d.one==='')e.one='Enter the final one-time value';if(d.rec&&!(+d.rec>=0))e.rec='Enter 0 or more';if(d.date&&d.date>today)e.date='Won date cannot be in the future';if(bad())return;
        this.updOpp(id,o=>{o.one=+d.one;o.rec=+d.rec||0;o.status='Won';o.prob=100;o.extRef=d.ref||o.extRef;o.closure={date:d.date,ref:d.ref||'',remarks:d.remarks};o.nextAction='';o.nextDate='';o.hist.push({k:'won',d:d.date+now.slice(10),by,t:'Marked won'+(d.ref?' · '+d.ref:'')+' · '+d.remarks});return o;});
        this.updCust(O.cust,c=>{c.hist.push({k:'convert',d:now,by,t:'Opportunity '+id+' won · '+O.name});return c;});return close(O.name+' marked as won');}
      case 'op:lost':{need('reason','Select a lost reason');need('date','Select a date');if(d.reason==='Lost to competitor')need('competitor','Name the competitor');if(d.date&&d.date>today)e.date='Date cannot be in the future';if(bad())return;
        this.updOpp(id,o=>{o.status='Lost';o.prob=0;o.lostReason=d.reason;o.lostComp=d.competitor||'';o.closure={date:d.date,remarks:d.remarks||''};o.nextAction='';o.nextDate='';o.fus=o.fus.map(x=>x.status==='Scheduled'?{...x,status:'Cancelled',remarks:'Opportunity lost'}:x);o.hist.push({k:'lost',d:d.date+now.slice(10),by,t:'Marked lost · '+d.reason+(d.competitor?' · to '+d.competitor:'')+(d.remarks?' · '+d.remarks:'')});return o;});return close(O.name+' marked as lost');}
      case 'op:hold':{need('reason','Select a reason');need('until','Select a review date');if(d.until&&d.until<today)e.until='Review date cannot be in the past';if(bad())return;
        this.updOpp(id,o=>{o.status='On Hold';o.holdReason=d.reason;o.holdUntil=d.until;o.hist.push({k:'hold',d:now,by,t:'Put on hold · '+d.reason+' · review '+fmtD(d.until)+(d.remarks?' · '+d.remarks:'')});return o;});return close('On hold until '+fmtD(d.until));}
      case 'op:resume':{need('stage','Select a stage');need('nextAction','Enter the next action');need('nextDate','Select a date');if(d.nextDate&&d.nextDate<today)e.nextDate='Date cannot be in the past';if(bad())return;
        this.updOpp(id,o=>{o.hist.push({k:'reopen',d:now,by,t:'Resumed from hold at '+d.stage});if(o.stage!==d.stage){o.hist.push({k:'stage',d:now,by,t:'Stage moved from '+o.stage+' to '+d.stage,to:d.stage});o.stage=d.stage;if(!o.probTouched)o.prob=OPROB0[d.stage];}o.status='Open';o.holdReason='';o.holdUntil='';o.nextAction=d.nextAction;o.nextDate=d.nextDate;return o;});return close('Opportunity resumed');}
      case 'op:assign':{need('owner','Select a salesperson');if(bad())return;const E=EMP[d.owner];this.updOpp(id,o=>{if(o.owner!==d.owner)o.hist.push({k:'assign',d:now,by,t:'Reassigned to '+E[0]+(d.remark?' · '+d.remark:'')});return{...o,owner:d.owner,team:E[1],manager:MGR_OF[E[1]]};});return close('Assigned to '+E[0]);}
      case 'op:next':{need('nextAction','Enter the next action');need('nextDate','Select a date');if(d.nextDate&&d.nextDate<today)e.nextDate='Date cannot be in the past';if(bad())return;this.updOpp(id,o=>{o.nextAction=d.nextAction.trim();o.nextDate=d.nextDate;o.hist.push({k:'fu',d:now,by,t:'Next action set · '+o.nextAction+' · '+fmtD(d.nextDate)});return o;});return close('Next action updated');}
      case 'op:sh':{need('name','Enter the name');need('role','Select the role');if(d.mobile&&!/^[6-9]\d{9}$/.test(this.normMob(d.mobile)))e.mobile='Enter a valid 10-digit mobile';if(d.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(d.email.trim()))e.email='Enter a valid email';if(bad())return;
        const rec={id:d.id||'SH'+Date.now(),name:d.name.trim(),desig:(d.desig||'').trim(),dept:d.dept||'',role:d.role,infl:d.infl||'Medium',mobile:d.mobile?this.fmtMob(d.mobile):'',email:(d.email||'').trim().toLowerCase()};
        if(d.ctx==='form'){this.setState(st=>{const arr=st.form.data.sh||[];return{form:{...st.form,data:{...st.form.data,sh:d.id?arr.map(x=>x.id===d.id?rec:x):arr.concat([rec])},errs:{...st.form.errs,sh:''}},modal:null};});return;}
        this.updOpp(id,o=>{o.sh=d.id?o.sh.map(x=>x.id===d.id?rec:x):o.sh.concat([rec]);o.hist.push({k:'contact',d:now,by,t:(d.id?'Stakeholder updated · ':'Stakeholder added · ')+rec.name+' · '+rec.role});return o;});return close(d.id?'Stakeholder updated':rec.name+' added');}
      case 'op:rules':{const R={term:+d.term||3,base:d.base||'tcv'};this.setState(st=>({orules:R,opps:st.opps.map(o=>({...o,value:ocalc(o,R).inr.tcv}))}));return close('Calculation rules applied');}
    }}
  exportOpps(){const x=this._oppExport||[];if(!x.length){this.toast('Nothing to export');return;}const R=this.state.orules;const cm={};this.state.customers.forEach(c=>cm[c.code]=c.name);const esc=v=>'"'+String(v==null?'':v).replace(/"/g,'""')+'"';
    const lines=[['ID','Opportunity','Customer','Type','Stage','Status','Currency','One-time','Recurring / yr','Term (yr)','TCV (INR)','Probability %','Weighted (INR)','Expected close','Next action','Salesperson','Quotation ref'].map(esc).join(',')].concat(x.map(o=>{const k=ocalc(o,R);return[o.id,o.name,cm[o.cust]||o.cust,o.type,o.stage,o.status,o.cur,k.one,k.rec,k.term,Math.round(k.inr.tcv),o.prob,Math.round(k.inr.w),o.close,o.nextAction,EMP[o.owner]?EMP[o.owner][0]:'',o.extRef].map(esc).join(',');}));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/csv'}));a.download='prowess-opportunities-'+dISO(0)+'.csv';a.click();this.toast(x.length+' opportunities exported to CSV');}
  oppVals(role,u,avail,isMobile){
    const s=this.state,OD=this.oscoped(role,s.company),ov=s.ov,of=ov.f,today=dISO(0),RU=s.orules,comp=COMPANIES[s.company];
    const cm={};s.customers.forEach(c=>cm[c.code]=c);const ownerName=k=>EMP[k]?EMP[k][0]:'Unassigned',canAssign=role!=='sales';
    const K=o=>ocalc(o,RU);const isLive=o=>o.status==='Open';const sumBy=(L,k)=>L.reduce((a,o)=>a+K(o).inr[k],0);
    const baseL={tcv:'total contract value',year1:'first-year value',onetime:'one-time value'}[RU.base];const BaseL=baseL[0].toUpperCase()+baseL.slice(1);
    const ruleTxt='TCV = one-time + recurring annual × term (default '+RU.term+' years). Weighted value = '+baseL+' × probability. Recurring value is counted once per year of the term, never added to one-time value again. Foreign currency converts to INR at the rate saved on each opportunity.';
    const closeLbl=o=>{if(o.status==='Won'||o.status==='Lost')return{t:fmtD((o.closure&&o.closure.date)||o.close),fg:'#4F5B76',w:600};const dd=dDiff(o.close);return dd<0?{t:fmtD(o.close)+' · passed',fg:'#C2362B',w:800}:dd<=7?{t:fmtD(o.close),fg:'#9A5C00',w:800}:{t:fmtD(o.close),fg:'#0B1630',w:600};};
    const nextLbl=o=>{if(o.status==='On Hold')return{t:'Review '+fmtD(o.holdUntil),fg:'#9A5C00'};if(!o.nextDate||o.status!=='Open')return{t:'—',fg:'#66718A'};const dd=dDiff(o.nextDate);return{t:dd<0?(-dd)+' day'+(dd<-1?'s':'')+' overdue':dd===0?'Today':dd===1?'Tomorrow':fmtDS(o.nextDate),fg:dd<0?'#C2362B':dd<=1?'#1747C4':'#4F5B76'};};
    const segs=o=>{const i=OSTG.indexOf(o.stage);const c=OSTC[o.status][0];return OSTG.map((x,j)=>j<=i?c:'#E2E7F0');};
    const shMap=(x,canEdit,onEdit,onRemove)=>{const rc=SHRC[x.role]||SHRC.User;return{name:x.name,initials:x.name.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),sub:[x.desig,x.dept].filter(Boolean).join(' · ')||'—',role:x.role,rfg:rc[0],rbg:rc[1],infl:x.infl,ic:x.infl==='High'?'#C2362B':x.infl==='Medium'?'#9A5C00':'#9AA6BE',mobile:x.mobile||'No mobile',email:x.email||'No email',canEdit,onEdit,onRemove};};
    const r={oCanLayout:s.role==='director'||s.role==='admin',oLayout:s.oprof||OP_CUR,oLayoutOpts:Object.keys(OPROF).map(k=>({k,label:OPROF[k].label})),onOLayout:e=>this.switchProf(e.target.value),oProdTitle:OPP().prodLbl,oImplTitle:OPP().implTitle,isOppHome:s.page==='opportunities',isOpp:false,isOppMissing:false,isOppForm:false,newOpp:()=>this.newOpp(),backToOpps:()=>this.go('opportunities'),openRules:()=>this.openModal('op:rules',[],{term:String(RU.term),base:RU.base}),rulesLabel:'Rules · '+RU.term+'-yr term',
      oKpis:[],oFunnel:[],oMix:{rows:[]},oClosing:[],oNextList:[],oPeople:[],oLostR:[],oTabs:[],oFilters:[],oChips:[],oHcols:[],oRows:[],okCols:[],oSumBits:[],oPg:{nums:[],perOpts:[]},oViewBtns:[],oActions:[],oSteps:[],oCom:[],otabs:[],oReqRows:[],oProdChips:[],oImplRows:[],oModChips:[],oShItems:[],oShQuick:[],oCalcRows:[],oCompRows:[],oActItems:[],oFuItems:[],oFileItems:[],oDocHist:[],oStageRows:[],oStageTl:[],otItems:[],oSide:[],opp:{},oBanner:{},oNext:{},ofSecs:[],ofSum:[],ofNav:[],ofSh:[],ofShQuick:[],ofFiles:[]};
    if(r.isOppHome){
      const view=ov.view;const setOv=p=>this.setState(st=>({ov:{...st.ov,page:1,...p},menu:null}));const setOf=(k,v)=>this.setState(st=>({ov:{...st.ov,page:1,f:{...st.ov.f,[k]:v}},menu:null}));
      r.oViewBtns=[['dash','Overview','insights'],['list','List','table_rows'],['kanban','Pipeline','view_kanban']].map(b=>({label:b[1],icon:b[2],bg:view===b[0]?'#0B1630':'transparent',fg:view===b[0]?'#fff':'#4F5B76',onClick:()=>setOv({view:b[0]})}));
      Object.assign(r,{opTitle:(role==='sales'?'My':role==='manager'?'Team':'All')+' opportunities',opSub:(role==='sales'?'Opportunities you own':role==='manager'?'West team':'Company-wide, all regions')+' · '+comp.name+' · totals in INR',isODash:view==='dash',isOWork:view!=='dash',oScreenLabel:view==='dash'?'Opportunity dashboard':view==='list'?'Opportunity listing':'Opportunity pipeline'});
      const goL=p=>()=>this.setState({ov:{...OV0(),view:'list',...p,f:{...OV0().f,...(p.f||{})}},menu:null});
      if(view==='dash'){
        const open=OD.filter(isLive),hold=OD.filter(o=>o.status==='On Hold'),won=OD.filter(o=>o.status==='Won'),lost=OD.filter(o=>o.status==='Lost');const cd=o=>(o.closure&&o.closure.date)||o.close;
        const won90=won.filter(o=>dDiff(cd(o))>=-90);const c180=OD.filter(o=>(o.status==='Won'||o.status==='Lost')&&dDiff(cd(o))>=-180);const w180=c180.filter(o=>o.status==='Won').length;
        const thisM=open.filter(o=>o.close.slice(0,7)===today.slice(0,7));const recO=open.filter(o=>+o.rec>0);const odN=open.filter(o=>o.nextDate&&o.nextDate<today);
        const KK=(label,value,sub,icon,c,onClick,subFg)=>({label,value,sub,icon,fg:c[0],bg:c[1],onClick,subFg:subFg||'#4F5B76'});
        r.oKpis=[KK('Open opportunities',num(open.length),'TCV '+inr(sumBy(open,'tcv'))+' · '+hold.length+' on hold','trending_up',['#1747C4','#EEF3FD'],goL({status:'Open'})),
          KK('Weighted pipeline',inr(sumBy(open,'w')),BaseL+' × probability','balance',['#5B3FC4','#EEEAFB'],goL({status:'Open',sort:['w','desc']})),
          KK('Recurring annual value',inr(sumBy(recO,'rec')),recO.length+' open with AMC or subscription','autorenew',['#08705F','#E3F4F1'],goL({status:'Open',f:{rec:'yes'}})),
          KK('Closing this month',num(thisM.length),inr(sumBy(thisM,'tcv'))+' expected','event_available',['#9A5C00','#FFF4E0'],goL({status:'Open',f:{close:'month'}})),
          KK('Won · last 90 days',inr(sumBy(won90,'tcv')),won90.length+' won · win rate '+(c180.length?Math.round(w180/c180.length*100)+'%':'—')+' over 180 days','emoji_events',['#127A4D','#E5F4EC'],goL({status:'Won'}),'#127A4D'),
          KK('Overdue next actions',num(odN.length),odN.length?'Open opportunities waiting on us':'All next actions on track','flag',['#C2362B','#FDECEA'],goL({status:'Open',f:{next:'overdue'}}),odN.length?'#C2362B':'#127A4D')];
        const stg=OSTG.map((x,i)=>{const L=open.filter(o=>o.stage===x);return{x,i,n:L.length,tcv:sumBy(L,'tcv'),w:sumBy(L,'w')};});const mx=Math.max(1,...stg.map(z=>z.tcv));
        r.oFunnel=stg.map(z=>({label:z.x,count:z.n+' open',prob:OPROB0[z.x]+'% default',tcv:inr(z.tcv),w:inr(z.w),pct:Math.max(2,z.tcv/mx*100)+'%',c:OSGC[z.i],onClick:goL({status:'Open',f:{stage:z.x}})}));
        const one=sumBy(open,'one'),recA=sumBy(open,'rec'),tcv=sumBy(open,'tcv'),recT=tcv-one;const cc={};open.forEach(o=>cc[o.cur]=(cc[o.cur]||0)+1);
        r.oMix={onePct:(tcv?one/tcv*100:0)+'%',recPct:(tcv?recT/tcv*100:0)+'%',note:ruleTxt,rows:[{k:OPP().oneLbl,v:inr(one),sub:OPP().oneSub,c:'#1747C4',w:700},{k:'Recurring over contract term',v:inr(recT),sub:inr(recA)+' per year',c:'#0A8F7F',w:700},{k:'Total contract value',v:inr(tcv),sub:'One-time + recurring × term',c:'#0B1630',w:800},{k:'Currencies',v:Object.keys(cc).map(k=>k+' '+cc[k]).join(' · ')||'—',sub:'Opportunities by currency',c:'#9AA6BE',w:700}]};
        r.oClosing=open.filter(o=>{const d=dDiff(o.close);return d>=0&&d<=30;}).sort((a,b)=>a.close.localeCompare(b.close)).slice(0,6).map(o=>{const dt=new Date(o.close+'T00:00:00');return{day:String(dt.getDate()),mon:dt.toLocaleDateString('en-GB',{month:'short'}),name:o.name,cust:(cm[o.cust]||{}).name||o.cust,stage:OSHORT[o.stage],tcv:inr(K(o).inr.tcv),prob:o.prob+'%',onClick:()=>this.openOpp(o.id)};});r.oNoClosing=!r.oClosing.length;
        r.oNextList=open.filter(o=>o.nextDate&&dDiff(o.nextDate)<=7).sort((a,b)=>a.nextDate.localeCompare(b.nextDate)).slice(0,6).map(o=>{const n=nextLbl(o);const od=o.nextDate<today;return{action:o.nextAction,name:o.name,owner:ownerName(o.owner),due:n.t,fg:n.fg,icon:od?'priority_high':'flag',bg:od?'#FDECEA':'#EEF3FD',onClick:()=>this.openOpp(o.id)};});r.oNoNext=!r.oNextList.length;
        r.oShowPeople=canAssign;
        r.oPeople=this.assignable(role).map(k=>{const M=OD.filter(o=>o.owner===k);const op=M.filter(isLive),w=M.filter(o=>o.status==='Won'),l=M.filter(o=>o.status==='Lost');return{name:EMP[k][0],initials:k,open:op.length,tcv:inr(sumBy(op,'tcv')),w:inr(sumBy(op,'w')),won:w.length+' · '+inr(sumBy(w,'tcv')),rate:(w.length+l.length)?Math.round(w.length/(w.length+l.length)*100)+'%':'—',sv:sumBy(op,'tcv'),onClick:goL({status:'Open',f:{owner:k}})};}).sort((a,b)=>b.sv-a.sv);
        const lr={};lost.filter(o=>dDiff(cd(o))>=-180).forEach(o=>lr[o.lostReason]=(lr[o.lostReason]||0)+1);const lk=Object.keys(lr).sort((a,b)=>lr[b]-lr[a]);const lm=Math.max(1,...lk.map(k=>lr[k]));
        r.oLostR=lk.map(k=>({k,n:lr[k],pct:lr[k]/lm*100+'%'}));r.oNoLost=!lk.length;
        r.oTwoCol=avail>=960?'minmax(0,1.3fr) minmax(0,1fr)':'minmax(0,1fr)';r.oTwoColB=canAssign&&avail>=960?'minmax(0,1.3fr) minmax(0,1fr)':'minmax(0,1fr)';
      } else {
        const q=ov.q.trim().toLowerCase();
        const pre=OD.filter(o=>{const cn=(cm[o.cust]||{}).name||'';if(q&&!(o.id+' '+o.name+' '+cn+' '+(o.products||[]).join(' ')+' '+o.contact+' '+(o.extRef||'')).toLowerCase().includes(q))return false;
          if(of.stage&&o.stage!==of.stage)return false;if(of.owner&&o.owner!==of.owner)return false;if(of.type&&o.type!==of.type)return false;if(of.industry&&o.industry!==of.industry)return false;if(of.cur&&o.cur!==of.cur)return false;if(of.rec==='yes'&&!(+o.rec>0))return false;
          const t=K(o).inr.tcv;if(of.value==='lt25'&&t>=25e5)return false;if(of.value==='25to1'&&(t<25e5||t>1e7))return false;if(of.value==='gt1cr'&&t<=1e7)return false;
          if(of.close){const dd=dDiff(o.close);if(of.close==='overdue'&&!(isLive(o)&&dd<0))return false;if(of.close==='month'&&o.close.slice(0,7)!==today.slice(0,7))return false;if(of.close==='30'&&(dd<0||dd>30))return false;if(of.close==='90'&&(dd<0||dd>90))return false;}
          if(of.next==='overdue'&&!(isLive(o)&&o.nextDate&&o.nextDate<today))return false;if(of.next==='week'&&!(isLive(o)&&o.nextDate&&dDiff(o.nextDate)>=0&&dDiff(o.nextDate)<=7))return false;return true;});
        r.oTabs=[['Open','Open'],['On Hold','On hold'],['Won','Won'],['Lost','Lost'],['all','All']].map(t=>{const a=ov.status===t[0];return{label:t[1],count:t[0]==='all'?pre.length:pre.filter(o=>o.status===t[0]).length,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?'#1747C4':'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>setOv({status:t[0]})};});
        const fl=pre.filter(o=>ov.status==='all'||o.status===ov.status);
        const [sk,sd]=ov.sort;const key=o=>sk==='cust'?((cm[o.cust]||{}).name||''):sk==='stage'?OSTG.indexOf(o.stage):sk==='tcv'?K(o).inr.tcv:sk==='w'?K(o).inr.w:sk==='prob'?+o.prob:sk==='owner'?ownerName(o.owner):sk==='next'?(o.nextDate||'9999'):sk==='status'?OSTAT.indexOf(o.status):String(o[sk]||'').toLowerCase();
        fl.sort((a,b)=>{const x=key(a),y=key(b);return(x<y?-1:x>y?1:0)*(sd==='asc'?1:-1);});this._oppExport=fl;
        const per=ov.per,pages=Math.max(1,Math.ceil(fl.length/per)),pg=Math.min(ov.page,pages),st0=Math.max(1,Math.min(pg-2,pages-4));const nums=[];for(let i=st0;i<=Math.min(pages,st0+4);i++)nums.push({label:i,bg:i===pg?'#1747C4':'#fff',fg:i===pg?'#fff':'#0B1630',border:i===pg?'#1747C4':'#D5DCE8',onClick:()=>this.setState(st=>({ov:{...st.ov,page:i}}))});
        r.oPg={info:fl.length?'Showing '+((pg-1)*per+1)+'–'+Math.min(pg*per,fl.length)+' of '+fl.length:'',nums,noPrev:pg<=1,noNext:pg>=pages,prevOp:pg>1?1:.4,nextOp:pg<pages?1:.4,prev:()=>this.setState(st=>({ov:{...st.ov,page:Math.max(1,pg-1)}})),next:()=>this.setState(st=>({ov:{...st.ov,page:Math.min(pages,pg+1)}})),perOpts:[10,25,50].map(n=>({label:n,bg:n===per?'#0B1630':'#fff',fg:n===per?'#fff':'#0B1630',onClick:()=>setOv({per:n})}))};
        r.oRows=fl.slice((pg-1)*per,pg*per).map(o=>{const k=K(o),c=closeLbl(o),n=nextLbl(o);return{id:o.id,name:o.name,type:o.type,cust:(cm[o.cust]||{}).name||o.cust,contact:o.contact||'—',stage:o.stage,segs:segs(o),status:o.status,sfg:OSTC[o.status][0],sbg:OSTC[o.status][1],tcv:inr(k.inr.tcv),tcvSub:(+o.rec>0?'incl. '+inr(k.inr.rec)+'/yr × '+k.term:'one-time only')+(o.cur!=='INR'?' · '+o.cur:''),w:inr(k.inr.w),prob:o.prob+'%',close:c.t,cfg:c.fg,cfw:c.w,next:o.status==='Open'?(o.nextAction||'—'):o.status==='On Hold'?o.holdReason:'—',nextDue:n.t,nfg:n.fg,owner:ownerName(o.owner),initials:o.owner||'–',onClick:()=>this.openOpp(o.id)};});
        const hc=(k,l,j,st)=>{const a=sk===k;return{label:l,fg:a?'#0B1630':'#4F5B76',icon:a?(sd==='asc'?'arrow_upward':'arrow_downward'):'unfold_more',op:a?1:.35,justify:j||'flex-start',pos:st?'sticky':'static',z:st?2:0,onClick:()=>setOv({sort:[k,a&&sd==='asc'?'desc':'asc']})};};
        r.oHcols=[hc('name','Opportunity','',1),hc('cust','Customer'),hc('stage','Stage'),hc('status','Status'),hc('tcv','TCV (INR)','flex-end'),hc('w','Weighted','flex-end'),hc('prob','Prob.','flex-end'),hc('close','Expected close'),hc('next','Next action'),hc('owner','Salesperson')];
        const dd=(mk,label,val,opts,setter)=>{const op=s.menu===mk;const cur=opts.find(x=>x[0]===val)||opts[0];return{label,value:cur[1],open:op,icon:op?'expand_less':'expand_more',border:val?'#1747C4':'#C9D3E6',bg:val?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===val,bg:x[0]===val?'#EEF3FD':'transparent',onClick:()=>setter(x[0])}))};};
        const FL=[['stage','Stage',[['','All stages']].concat(OSTG.map(x=>[x,x]))]].concat(canAssign?[['owner','Salesperson',[['','All salespeople']].concat(this.assignable(role).map(k=>[k,EMP[k][0]]))]]:[]).concat([['type','Type',[['','All types']].concat(OTYPES.map(x=>[x,x]))],['industry','Industry',[['','All industries']].concat(IND_L.map(x=>[x,x]))],['cur','Currency',[['','All currencies']].concat(Object.keys(CURR).map(x=>[x,x]))],['close','Close',OCLOSE],['value','TCV',VALF],['next','Next action',[['','Any'],['overdue','Overdue'],['week','Due in 7 days']]],['rec','Recurring',[['','Any'],['yes','Has recurring value']]]]);
        r.oFilters=FL.map(x=>dd('of-'+x[0],x[1],of[x[0]]||'',x[2],v=>setOf(x[0],v)));
        const ch=[];FL.forEach(x=>{const v=of[x[0]];if(v){const o=x[2].find(y=>y[0]===v);ch.push({label:x[1]+': '+(o?o[1]:v),onRemove:()=>setOf(x[0],'')});}});if(q)ch.push({label:'Search: “'+ov.q.trim()+'”',onRemove:()=>setOv({q:''})});
        r.oSumBits=[{k:'Opportunities',v:num(fl.length)},{k:'TCV',v:inr(sumBy(fl,'tcv'))},{k:'Weighted',v:inr(sumBy(fl,'w'))},{k:'Recurring per year',v:inr(sumBy(fl,'rec'))}];
        const kc=o=>{const k=K(o),c=closeLbl(o);const live=o.status==='Open'||o.status==='On Hold';const mine=role!=='sales'||o.owner==='AM';return{name:o.name,cust:(cm[o.cust]||{}).name||o.cust,tcv:inr(k.inr.tcv),rec:+o.rec>0?'+'+inr(k.inr.rec)+'/yr':'one-time',close:c.t,cfg:c.fg,owner:ownerName(o.owner),initials:o.owner||'–',hold:o.status==='On Hold',drag:live&&mine,cursor:live&&mine?'grab':'pointer',open:()=>this.openOpp(o.id),onDragStart:e=>{this._odrag=o.id;e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',o.id);}catch(err){}}};};
        const dov=k=>e=>{e.preventDefault();if(s.dragOver!=='o-'+k)this.setState({dragOver:'o-'+k});};
        const dro=k=>e=>{e.preventDefault();this.setState({dragOver:null});const o=s.opps.find(x=>x.id===this._odrag);if(!o)return;if(role==='sales'&&o.owner!=='AM')return;if(k==='Won'||k==='Lost'){if(o.status==='Won'||o.status==='Lost')return;this.openModal(k==='Won'?'op:won':'op:lost',[o.id],k==='Won'?this.wonDefaults(o):{date:today});return;}this.setOppStage(o,k);};
        r.okCols=OSTG.map((stg,i)=>{const cards=pre.filter(o=>o.stage===stg&&(o.status==='Open'||o.status==='On Hold')).sort((a,b)=>a.close.localeCompare(b.close));const over=s.dragOver==='o-'+stg;return{stage:stg,c:OSGC[i],count:cards.length,total:inr(sumBy(cards,'tcv')),sub:OPROB0[stg]+'% default',bg:over?'#EEF3FD':'#F0F3F8',border:over?'#1747C4':'#E2E7F0',cards:cards.slice(0,30).map(kc),more:cards.length>30,moreText:'+'+(cards.length-30)+' more · use the list',onDragOver:dov(stg),onDrop:dro(stg)};})
          .concat(['Won','Lost'].map(stt=>{const cards=pre.filter(o=>o.status===stt).sort((a,b)=>(((b.closure||{}).date)||'').localeCompare(((a.closure||{}).date)||''));const over=s.dragOver==='o-'+stt;return{stage:stt,c:OSTC[stt][0],count:cards.length,total:inr(sumBy(cards,'tcv')),sub:stt==='Won'?'Drop to mark won':'Drop to mark lost',bg:over?OSTC[stt][1]:'#F0F3F8',border:over?OSTC[stt][0]:'#E2E7F0',cards:cards.slice(0,12).map(kc),more:cards.length>12,moreText:'+'+(cards.length-12)+' more · use the list',onDragOver:dov(stt),onDrop:dro(stt)};}));
        Object.assign(r,{oq:ov.q,onOq:e=>{const v=e.target.value;this.setState(st=>({ov:{...st.ov,q:v,page:1}}));},oChips:ch,hasOChips:ch.length>0,clearO:()=>this.setState(st=>({ov:{...OV0(),view:st.ov.view,per:st.ov.per}})),exportOpps:()=>this.exportOpps(),
          oShowTabs:view==='list',oSummaryBar:view==='list'&&fl.length>0,oWide:view==='list'&&avail>=720&&fl.length>0,oCards:view==='list'&&avail<720&&fl.length>0,oKanban:view==='kanban'&&pre.length>0,oEmpty:(view==='kanban'?pre.length:fl.length)===0,oEmptyTxt:OD.length?'No opportunities match these filters.':'No opportunities in '+comp.name+' yet.',oHasPager:view==='list'&&fl.length>0});
      }
    }
    if(s.page==='opp'){const O=OD.find(o=>o.id===s.oppId);
      if(!O)r.isOppMissing=true;else{r.isOpp=true;const own=role!=='sales'||O.owner==='AM';const live=O.status==='Open',held=O.status==='On Hold',closed=!live&&!held;const C=cm[O.cust]||{};const k=K(O);const fc=v=>fcur(v,O.cur);const by=this.me();
        const A=(label,icon,onClick,kind)=>({label,icon,onClick,bg:kind==='primary'?'#127A4D':'#fff',fg:kind==='primary'?'#fff':kind==='danger'?'#C2362B':'#0B1630',border:kind==='primary'?'#127A4D':kind==='danger'?'#F2C4BF':'#C9D3E6'});
        const acts=[];if(!closed&&own)acts.push(A('Edit','edit',()=>this.editOpp(O)));if(!closed&&canAssign)acts.push(A('Reassign','assignment_ind',()=>this.openModal('op:assign',[O.id],{owner:O.owner})));
        if(live&&own)acts.push(A('Put on hold','pause_circle',()=>this.openModal('op:hold',[O.id],{until:dISO(30)})));if(held&&own)acts.push(A('Resume','play_circle',()=>this.openModal('op:resume',[O.id],{stage:O.stage,nextDate:dISO(2)})));
        if(!closed&&own){acts.push(A('Mark as lost','block',()=>this.openModal('op:lost',[O.id],{date:today}),'danger'));acts.push(A('Mark as won','emoji_events',()=>this.openModal('op:won',[O.id],this.wonDefaults(O)),'primary'));}
        if(closed&&own)acts.push(A('Reopen','undo',()=>this.reopenOpp(O)));
        const si=OSTG.indexOf(O.stage);
        r.oSteps=OSTG.map((x,i)=>{const done=i<si||O.status==='Won',cur=i===si&&O.status!=='Won';const can=live&&own&&x!==O.stage;const cc=O.status==='Lost'?'#C2362B':held?'#9A5C00':'#1747C4';return{label:OSHORT[x],prob:OPROB0[x]+'%',n:i+1,icon:done?'check':'',showN:!done,tip:x+(can?' · click to move here':''),bg:done?'#0A8F7F':cur?cc:'#fff',fg:done||cur?'#fff':'#66718A',border:done?'#0A8F7F':cur?cc:'#C9D3E6',lfg:cur?cc:done?'#0B1630':'#66718A',line:i<si||O.status==='Won'?'#0A8F7F':'#D5DCE8',showLine:i<OSTG.length-1,cursor:can?'pointer':'default',onClick:()=>{if(can)this.setOppStage(O,x);}};});
        const cl=O.closure||{};
        r.oHasBanner=!live;r.oBanner=O.status==='Won'?{bg:'#E5F4EC',fg:'#0D5C39',icon:'emoji_events',text:'Won on '+fmtD(cl.date)+' · TCV '+inr(k.inr.tcv)+(cl.ref?' · ref '+cl.ref:'')+(cl.remarks?' · '+cl.remarks:'')+'. Quotations and orders are handled outside CRM.'}:O.status==='Lost'?{bg:'#FDECEA',fg:'#8F2219',icon:'block',text:'Lost on '+fmtD(cl.date)+' · '+(O.lostReason||'No reason')+(O.lostComp?' · to '+O.lostComp:'')+(cl.remarks?' · '+cl.remarks:'')}:{bg:'#FFF4E0',fg:'#5A3A00',icon:'pause_circle',text:'On hold · '+O.holdReason+' · review on '+fmtD(O.holdUntil)+'. Stage stays at '+O.stage+'.'};
        const nl=nextLbl(O);r.oNext={has:live,text:O.nextAction||'Not set',due:O.nextDate?fmtD(O.nextDate)+' · '+nl.t:'',fg:nl.fg,can:own};
        const foreign=O.cur!=='INR';
        r.oCom=[{label:OPP().oneLbl,value:fc(k.one),sub:foreign?'≈ '+inr(k.inr.one):OPP().oneSub,bg:'#fff',border:'#E2E7F0'},{label:OPP().recLbl,value:k.rec?fc(k.rec)+' / yr':'None',sub:k.rec?k.term+'-year term · '+fc(k.rec*k.term):'None',bg:'#fff',border:'#E2E7F0'},{label:'Total contract value',value:fc(k.tcv),sub:foreign?'≈ '+inr(k.inr.tcv):'One-time + recurring × term',bg:'#F7F9FE',border:'#C9D7F5'},{label:'Probability',value:O.prob+'%',sub:O.probTouched?'Set manually':'Default for '+OSHORT[O.stage],bg:'#fff',border:'#E2E7F0'},{label:'Weighted value',value:inr(k.inr.w),sub:BaseL+' × '+O.prob+'%',bg:'#F7F9FE',border:'#C9D7F5'}];
        const ot=s.otab||'overview';
        r.otabs=[['overview','Overview'],['sh','Stakeholders',O.sh.length],['com','Commercial'],['comp','Competition'],['acts','Activities',O.acts.length],['fus','Follow-ups',O.fus.length],['docs','Documents',O.files.length],['stage','Stage history'],['timeline','Timeline',O.hist.length]].map(t=>{const a=t[0]===ot;return{label:t[1],count:t[2],hasCount:t[2]!==undefined,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',onClick:()=>this.setState({otab:t[0]})};});
        const KR=(k2,v)=>({k:k2,v:v!=null&&String(v).trim()?String(v):'—'});
        r.oReqRows=[KR('Requirement',O.rtitle),KR('Description',O.rdesc),KR('Business problem',O.problem),KR(OPP().curLbl,O.current),KR('Expected solution',O.expected),KR('Scope summary',O.scope),KR('Customisation',O.custom),KR('Integration',O.integ)];
        r.oProdChips=O.products||[];r.oModChips=O.modules||[];r.oHasMods=OP_CUR==='sw'&&(O.modules||[]).length>0;
        {const P=OPP();r.oProdTitle=P.prodLbl;r.oImplTitle=P.implTitle;r.oImplRows=P.impl.filter(x=>x[3]===undefined||x[2]!=='multi').map(([k2,l2])=>{let v=O[P.raw?k2:'x_'+k2];if(Array.isArray(v))v=v.join(', ');if(v!=null&&v!==''){v=String(v);if(/weeks\)$/.test(l2))v+=' weeks';if(/months\)$/.test(l2))v+=' months';if(k2==='credit')v=v==='0'?'Advance':v+' days';}return KR(l2.replace(/ \((units|weeks|months)\)$/,''),v);});}
        r.oCanEdit=own&&!closed;
        r.oShItems=O.sh.map(x=>shMap(x,own&&!closed,()=>this.openModal('op:sh',[O.id],{ctx:'opp',...x}),()=>{this.updOpp(O.id,o=>{o.sh=o.sh.filter(y=>y.id!==x.id);o.hist.push({k:'contact',d:nowISO(),by,t:'Stakeholder removed · '+x.name});return o;});this.toast(x.name+' removed');}));
        const have=new Set(O.sh.map(x=>x.name));r.oShQuick=r.oCanEdit?(C.contacts||[]).filter(x=>x.status==='Active'&&!have.has(x.name)).slice(0,4).map(x=>({name:x.name,onClick:()=>this.openModal('op:sh',[O.id],{ctx:'opp',name:x.name,desig:x.designation,dept:x.dept,mobile:x.mobile,email:x.email,role:'Influencer',infl:'Medium'})})):[];r.oHasShQuick=r.oShQuick.length>0;r.addOSh=()=>this.openModal('op:sh',[O.id],{ctx:'opp',role:'Influencer',infl:'Medium'});
        const R2=(k2,sub,v,w,fs)=>({k:k2,sub,v,w:w||600,fs:fs||'13px'});
        r.oCalcRows=[R2(OPP().oneLbl,OPP().oneSub,fc(k.one)),R2(OPP().recLbl,OPP().recSub,fc(k.rec)),R2('Recurring term',O.term?'Set on this opportunity':'Default from calculation rules',k.term+' year'+(k.term>1?'s':'')),R2('Recurring over term','Recurring annual × term',fc(k.rec*k.term)),R2('Total contract value (TCV)','One-time + recurring over term',fc(k.tcv),800,'15px'),R2('First-year value','One-time + one year of recurring',fc(k.y1)),R2('Exchange rate','Saved on this opportunity',O.cur==='INR'?'INR · no conversion':'1 '+O.cur+' = ₹'+(+k.rate).toFixed(2)),R2('TCV in INR','Used in pipeline totals',inr(k.inr.tcv),700),R2('Probability',O.probTouched?'Set manually':'Stage default',O.prob+'%'),R2('Weighted value',BaseL+' × probability, in INR',inr(k.inr.w),800,'15px')];
        r.oRuleTxt=ruleTxt;
        r.oCompRows=[KR('Main competitor',O.competitor),KR('Existing vendor',O.vendor),KR('Competitor strength',O.strength),KR('Our advantage',O.advantage),KR('Decision criteria',O.criteria),KR('Proposal / quotation ref',O.extRef)];
        r.oActItems=O.acts.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(a=>({icon:ATYPE[a.type][0],fg:ATYPE[a.type][1],bg:ATYPE[a.type][2],type:ATYPE[a.type][3],when:fmtD(a.d),summary:a.summary,by:a.by+(a.contact?' · with '+a.contact:''),outcome:a.outcome,ofg:a.outcome==='Positive'?'#127A4D':a.outcome==='Negative'?'#C2362B':'#4F5B76'}));
        const FUC={Scheduled:['#1747C4','#EEF3FD'],Completed:['#127A4D','#E5F4EC'],Cancelled:['#4F5B76','#EEF1F6'],Overdue:['#C2362B','#FDECEA']};const rel='O:'+O.id;
        r.oFuItems=O.fus.slice().sort((a,b)=>(b.d+b.time).localeCompare(a.d+a.time)).map(x=>{const stt=x.status==='Scheduled'&&x.d<today?'Overdue':x.status;return{when:fmtD(x.d)+' · '+x.time,type:x.type,purpose:x.purpose,status:stt,sfg:FUC[stt][0],sbg:FUC[stt][1],remarks:x.remarks,hasRemarks:!!x.remarks,canAct:x.status==='Scheduled'&&own,onComplete:()=>this.openModal('fu:complete',[],{rel,fid:x.id,outcome:'Neutral',logAct:true,next:false}),onResched:()=>this.openModal('fu:resched',[],{rel,fid:x.id,date:dISO(2),time:x.time}),onCancel:()=>this.openModal('fu:cancel',[],{rel,fid:x.id})};});
        r.oCanFu=!closed;r.addOFu=()=>this.newFu(rel);r.addOAct=()=>this.newAct(rel);
        const ext=nm=>{const e=nm.split('.').pop().toLowerCase();return e==='pdf'?'picture_as_pdf':['jpg','jpeg','png'].includes(e)?'image':['xls','xlsx','csv'].includes(e)?'table_chart':'description';};
        r.oFileItems=O.files.map(x=>({name:x.name,size:x.size,by:x.by,when:fmtD(x.d),icon:ext(x.name),onRemove:()=>{this.updOpp(O.id,o=>{o.files=o.files.filter(y=>y.id!==x.id);o.hist.push({k:'file',d:nowISO(),by,t:'Document removed · '+x.name});return o;});}}));
        const HI=h=>{const kk=HK[h.k]||HK.edit;return{icon:kk[0],fg:kk[1],bg:kk[2],text:h.t,by:h.by,when:fmtDT(h.d)};};
        r.oDocHist=O.hist.filter(h=>h.k==='file').slice().sort((a,b)=>b.d.localeCompare(a.d)).map(HI);r.oHasDocHist=r.oDocHist.length>0;
        r.ofileRef=this.ofileRef;r.pickOfile=()=>this.ofileRef.current&&this.ofileRef.current.click();
        r.onOfiles=e=>{const fs=[...e.target.files];if(!fs.length)return;const now=nowISO();const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';this.updOpp(O.id,o=>{fs.forEach((x,i)=>{o.files.push({id:'OD'+Date.now()+i,name:x.name,size:sz(x.size),d:now,by});o.hist.push({k:'file',d:now,by,t:'Document added · '+x.name});});return o;});e.target.value='';this.toast(fs.length+' document'+(fs.length>1?'s':'')+' added (stored as a record in the prototype)');};
        const se=O.hist.filter(h=>h.k==='stage'&&h.to).slice().sort((a,b)=>a.d.localeCompare(b.d));const endD=closed&&cl.date?cl.date:today;
        r.oStageRows=se.map((h,i)=>{const nx=se[i+1];const out=nx?nx.d.slice(0,10):endD;const days=Math.max(0,Math.round((new Date(out+'T00:00:00')-new Date(h.d.slice(0,10)+'T00:00:00'))/864e5));return{stage:h.to,c:OSGC[OSTG.indexOf(h.to)]||'#9AA6BE',inT:fmtD(h.d),outT:nx?fmtD(nx.d):closed?fmtD(cl.date)+' · '+O.status:'Current',days:String(days),by:h.by};}).reverse();
        r.oStageTl=O.hist.filter(h=>['created','stage','won','lost','hold','reopen'].includes(h.k)).slice().sort((a,b)=>b.d.localeCompare(a.d)).map(HI);
        r.otItems=O.hist.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(HI);
        const row=(k2,v,act)=>({k:k2,v:v||'—',hasAct:!!act,actIcon:act?act[0]:'',actTip:act?act[1]:'',onAct:act?act[2]:null});const L=O.lead?s.leads.find(l=>l.id===O.lead):null;
        r.oSide=[{title:'Customer',rows:[row('Customer',C.name,C.code?['open_in_new','Open Customer 360',()=>this.openCust(C.code,'opps')]:null),row('Contact person',O.contact),row('Industry',O.industry),row('Location',C.city?C.city+', '+C.state:''),row('GSTIN',C.gstin)]},
          {title:'Source lead',rows:[row('Lead',L?L.id+' · '+L.name:'None · created for an existing customer',L?['open_in_new','Open lead',()=>this.openLead(L.id)]:null)]},
          {title:'Assignment',rows:[row('Salesperson',ownerName(O.owner)),row('Sales manager',O.manager),row('Branch',O.branch),row('Sales team',O.team)]},
          {title:'Key dates',rows:[row('Created',fmtD(O.created)),row('Expected closure',fmtD(O.close)),row('Next action',O.nextDate?fmtD(O.nextDate):''),row('Proposal / quotation ref',O.extRef)]}];
        const empty={sh:!O.sh.length,acts:!O.acts.length,fus:!O.fus.length,docs:!O.files.length,timeline:!O.hist.length}[ot];
        Object.assign(r,{opp:{...O,createdTxt:fmtD(O.created),custName:C.name||O.cust,sfg:OSTC[O.status][0],sbg:OSTC[O.status][1],ownerName:ownerName(O.owner),cur:O.cur==='INR'?'INR':O.cur+' · ₹'+(+k.rate).toFixed(2),category:O.category},oActions:acts,openOppCust:()=>{if(C.code)this.openCust(C.code,'opps');},editNext:()=>this.openModal('op:next',[O.id],{nextAction:O.nextAction,nextDate:O.nextDate&&O.nextDate>=today?O.nextDate:dISO(2)}),
          otOverview:ot==='overview',otSh:ot==='sh',otCom:ot==='com',otComp:ot==='comp',otActs:ot==='acts',otFus:ot==='fus',otDocs:ot==='docs',otStage:ot==='stage',otTimeline:ot==='timeline',otEmpty:!!empty,oDetCols:avail>=1100?'minmax(0,1.8fr) minmax(300px,1fr)':'minmax(0,1fr)'});
      }}
    if(s.page==='oppform'&&s.form&&s.form.kind==='opp'){const fm=s.form,d=fm.data,errs=fm.errs||{};const F=(k2,label,kind,op)=>this.fld('form',k2,label,kind,op||{});
      const CS=this.cscoped(role,s.company).filter(c=>c.status!=='Inactive').sort((a,b)=>a.name.localeCompare(b.name));const C=s.customers.find(c=>c.code===d.cust);
      const brs=comp.branches[role]||comp.branches.director;const pp=d.probTouched?d.prob:OPROB0[d.stage];const k=K({...d,prob:pp});const fc=v=>fcur(v,d.cur);
      const N=(k2,label,o2)=>F(k2,label,'text',{type:'number',...(o2||{})});
      const prob=F('prob','Probability (%)','text',{type:'number',hint:'Stage default '+OPROB0[d.stage]+'%'+(d.probTouched?' · set manually':' · follows the stage')});if(!d.probTouched)prob.value=String(OPROB0[d.stage]);prob.onChange=e=>{const v=e.target.value;this.setState(st=>({form:{...st.form,data:{...st.form.data,prob:v,probTouched:true},errs:{...st.form.errs,prob:''}}}));};
      const rateF=d.cur==='INR'?F('rateInfo','Exchange rate','info',{text:'INR · no conversion'}):F('rate','Exchange rate to INR','text',{type:'number',ph:String(CURR[d.cur][1]),hint:'Blank uses ₹'+CURR[d.cur][1]+' per '+d.cur});
      const ownF=role==='sales'?F('ownerInfo','Assigned salesperson','info',{text:u.name+' · '+u.designation}):F('owner','Assigned salesperson','select',{req:true,options:this.assignable(role).map(k2=>[k2,EMP[k2][0]+' · '+EMP[k2][1]])});
      const E=EMP[d.owner];const leads=C?s.leads.filter(l=>l.cust===C.code||l.custCode===C.code||l.company===C.name):[];
      const prodOpts=d.category?PCAT[d.category].concat((d.products||[]).filter(p=>!PCAT[d.category].includes(p))):[];
      const secs=[
        {key:'basic',title:'Basic details',sub:'Opportunities link to an existing customer. Register new customers under Customers first.',fields:[F('idInfo','Opportunity ID','info',{text:fm.mode==='edit'?fm.id:this.nextOppId()+' · assigned on save'}),F('name','Opportunity name','text',{req:true,ph:'e.g. Conveyor line retrofit – plant 2'}),F('cust','Customer','select',{req:true,ph:'Select an existing customer',options:CS.map(c=>[c.code,c.name+' · '+c.city])}),F('contact','Contact person','select',{req:true,ph:C?'Select a contact':'Select a customer first',options:C?C.contacts.filter(x=>x.status==='Active').map(x=>[x.name,x.name+(x.designation?' · '+x.designation:'')]):[]}),F('lead','Source lead','select',{ph:'None · optional',options:[['','None']].concat(leads.map(l=>[l.id,l.id+' · '+l.name]))}),F('type','Opportunity type','select',{req:true,options:OTYPES}),F('industry','Industry','select',{options:IND_L,hint:C&&!d.industry?'Blank uses the customer’s industry: '+C.industry:''}),F('branch','Branch','select',{options:brs}),ownF,F('mgrInfo','Sales manager','info',{text:E?MGR_OF[E[1]]:'Follows the assigned salesperson'})]},
        {key:'req',title:'Requirement details',sub:'What the customer needs and why',fields:[F('rtitle','Requirement title','text',{req:true,full:true}),F('rdesc','Requirement description','area',{full:true}),F('problem','Business problem','area'),F('expected','Expected solution','area'),F('current',OPP().curLbl,'text',{ph:'e.g. '+OPP().curOpts.slice(0,2).join(', ')}),F('scope','Scope summary','text'),F('category',OPP().catLbl,'select',{req:true,options:Object.keys(PCAT)}),F('custom','Customisation requirement','text'),F('products',OPP().prodsLbl,'multi',{req:true,full:true,options:prodOpts,hint:d.category?'Select one or more':'Select a product category first'}),F('integ','Integration requirement','text',{full:true,ph:'e.g. SAP Business One, existing PLCs'})]},
        {key:'com',title:'Commercial details',sub:'One-time and recurring values are entered separately. TCV counts recurring value once per year of the term.',fields:[F('cur','Currency','chips',{req:true,full:true,options:Object.keys(CURR)}),rateF,N('one',OPP().oneLbl+' ('+d.cur+')',{hint:+d.one>0?fc(+d.one):OPP().oneSub}),N('rec',OPP().recLbl+' ('+d.cur+')',{hint:+d.rec>0?fc(+d.rec)+' per year':OPP().recSub+' · 0 if none'}),N('term','Recurring term (years)',{hint:'Blank uses the rule default of '+RU.term+' years'}),F('tcvInfo','Estimated total contract value','info',{text:fc(k.tcv)+(d.cur!=='INR'?'  ·  ≈ '+inr(k.inr.tcv):'')+'\n'+fc(k.one)+' one-time + '+fc(k.rec)+' × '+k.term+' yr'}),prob,F('wInfo','Weighted opportunity value','info',{text:inr(k.inr.w)+'\n'+BaseL+' × '+pp+'%'}),F('close','Expected closure date','text',{req:true,type:'date'})]},
        {key:'sh',title:'Stakeholders',sub:'Everyone involved in the decision. At least one is required.',fields:[],isSh:true},
        {key:'comp',title:'Competition',sub:'Who else is bidding and how the customer will decide',fields:[F('competitor','Competitor','text'),F('vendor','Existing vendor','text'),F('strength','Competitor strength','chips',{full:true,options:['High','Medium','Low']}),F('advantage','Our competitive advantage','area'),F('criteria','Customer decision criteria','area')]},
        {key:'impl',title:OPP().implTitle,sub:OPP().implSub,fields:OPP().impl.map(([k2,l2,t2,o2])=>{const key=OPP().raw?k2:'x_'+k2;return t2==='num'?N(key,l2):t2==='chips'?F(key,l2,'chips',{options:o2}):t2==='multi'?F(key,l2,'multi',{full:true,options:o2}):F(key,l2,'text',{full:k2==='pay'||k2==='integration'});})},
        {key:'pipe',title:'Pipeline',sub:'Stage drives the default probability. Lost reason is captured when the opportunity is marked lost.',fields:[F('stage','Opportunity stage','chips',{req:true,full:true,options:OSTG}),F('status','Status','chips',{full:true,options:['Open','On Hold']})].concat(d.status==='On Hold'?[F('holdReason','On hold reason','select',{req:true,options:HOLD_O}),F('holdUntil','Review on','text',{type:'date',req:true})]:[]).concat([F('nextAction','Next action','text',{req:true,ph:'e.g. Arrange product demo'}),F('nextDate','Next action date','text',{req:true,type:'date'}),F('extRef','Proposal / quotation reference','text',{full:true,ph:'Optional · quotations are prepared outside CRM V1'})])},
        {key:'docs',title:'Documents',sub:'RFQs, drawings, requirement documents',fields:[],isDocs:true}];
      const sh=d.sh||[];const setSh=arr=>this.setState(st=>({form:{...st.form,data:{...st.form.data,sh:arr},errs:{...st.form.errs,sh:''}}}));
      r.ofSh=sh.map(x=>shMap(x,true,()=>this.openModal('op:sh',[],{ctx:'form',...x}),()=>setSh(sh.filter(y=>y.id!==x.id))));
      const have=new Set(sh.map(x=>x.name));r.ofShQuick=C?C.contacts.filter(x=>x.status==='Active'&&!have.has(x.name)).slice(0,5).map(x=>({name:x.name,onClick:()=>setSh(sh.concat([{id:'SH'+Date.now(),name:x.name,desig:x.designation,dept:x.dept,mobile:x.mobile,email:x.email,role:sh.length?'Influencer':'Decision maker',infl:sh.length?'Medium':'High'}]))})):[];r.ofHasShQuick=r.ofShQuick.length>0;
      r.ofAddSh=()=>this.openModal('op:sh',[],{ctx:'form',role:'Influencer',infl:'Medium'});r.ofShErr=!!errs.sh;r.ofShErrTxt=errs.sh||'';
      const files=d.files||[];r.ofFiles=files.map(x=>({name:x.name,size:x.size,onRemove:()=>this.setFld('form','files',files.filter(y=>y.id!==x.id))}));r.offileRef=this.offileRef;r.ofPickFile=()=>this.offileRef.current&&this.offileRef.current.click();
      r.ofOnFiles=e=>{const fs=[...e.target.files];if(!fs.length)return;const by=this.me(),now=nowISO();const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';this.setFld('form','files',files.concat(fs.map((x,i)=>({id:'OD'+Date.now()+i,name:x.name,size:sz(x.size),d:now,by}))));e.target.value='';};
      r.ofSum=[{k:'Currency',v:d.cur,sub:d.cur==='INR'?'':'1 '+d.cur+' = ₹'+k.rate,fs:'14px'},{k:'One-time',v:fc(k.one),sub:'',fs:'14px'},{k:'Recurring annual',v:fc(k.rec),sub:k.rec?'× '+k.term+' yr = '+fc(k.rec*k.term):'',fs:'14px'},{k:'Total contract value',v:fc(k.tcv),sub:d.cur!=='INR'?'≈ '+inr(k.inr.tcv):'',fs:'18px'},{k:'First-year value',v:fc(k.y1),sub:'',fs:'14px'},{k:'Probability',v:pp+'%',sub:OSHORT[d.stage],fs:'14px'},{k:'Weighted (INR)',v:inr(k.inr.w),sub:'on '+baseL,fs:'18px'}];
      const flds=secs.map(x=>x.fields);const secErr=(x,i)=>(x.isSh&&!!errs.sh)||flds[i].some(fl=>fl.hasErr);
      r.ofNav=secs.map((x,i)=>{const bad=secErr(x,i);return{label:(i+1)+'. '+x.title,icon:bad?'error':'radio_button_unchecked',fg:bad?'#C2362B':'#9AA6BE',onClick:()=>{const el=document.getElementById('osec-'+x.key),m=document.querySelector('main');if(el&&m)m.scrollTo({top:el.getBoundingClientRect().top-m.getBoundingClientRect().top+m.scrollTop-12,behavior:'smooth'});}};});
      const errN=Object.keys(errs).filter(x=>errs[x]).length;
      Object.assign(r,{isOppForm:true,ofTitle:fm.mode==='new'?'New opportunity':'Edit opportunity · '+fm.id,ofSub:fm.mode==='new'?'Fields marked * are required. Values can be in any listed currency; totals convert to INR.':d.name,ofSecs:secs.map((x,i)=>({...x,n:i+1,isSh:!!x.isSh,isDocs:!!x.isDocs})),ofGrid:avail>=760?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)',ofCols:avail>=1100?'minmax(0,1fr) 300px':'minmax(0,1fr)',ofRuleTxt:ruleTxt,
        ofHasErr:errN>0,ofErrTxt:'Fix '+errN+' highlighted item'+(errN>1?'s':'')+' to save this opportunity.',ofHasDup:!!fm.dup,ofDupTxt:fm.dup?fm.dup.txt:'',ofOpenDup:()=>{if(fm.dup){const id=fm.dup.id;this.setState({form:null});this.openOpp(id);}},ofSaveAnyway:()=>this.saveOpp(true),ofSave:()=>this.saveOpp(false),
        ofCancel:()=>{const id=fm.id,bc=fm.backCust;this.setState({form:null});if(id)this.openOpp(id);else if(bc)this.openCust(bc,'opps');else this.go('opportunities');}});
    }
    return r;
  }
  fuAll(role,company){const out=[];this.scoped(role,company).forEach(l=>l.fus.forEach(fu=>out.push({src:'L',rid:l.id,name:l.company,ref:l.id,contact:l.contact,owner:l.owner,open:OPEN.includes(l.status),fu})));
    this.cscoped(role,company).forEach(c=>{const p=(c.contacts.find(x=>x.primary)||{}).name||'';c.fus.forEach(fu=>out.push({src:'C',rid:c.code,name:c.name,ref:c.code,contact:p,owner:c.owner,open:c.status!=='Inactive',fu}));});this.oscoped(role,company).forEach(o=>(o.fus||[]).forEach(fu=>out.push({src:'O',rid:o.id,name:o.name,ref:o.id,contact:o.contact,owner:o.owner,open:o.status==='Open'||o.status==='On Hold',fu})));return out;}
  actAll(role,company){const out=[];this.scoped(role,company).forEach(l=>l.acts.forEach(a=>out.push({src:'L',rid:l.id,name:l.company,ref:l.id,contact:a.contact||l.contact,owner:l.owner,a})));
    this.cscoped(role,company).forEach(c=>c.acts.forEach(a=>out.push({src:'C',rid:c.code,name:c.name,ref:c.code,contact:a.contact||'',owner:c.owner,a})));this.oscoped(role,company).forEach(o=>(o.acts||[]).forEach(a=>out.push({src:'O',rid:o.id,name:o.name,ref:o.id,contact:a.contact||o.contact,owner:o.owner,a})));return out;}
  updRec(src,rid,fn){if(src==='L')this.updLeads([rid],l=>this.recompute(fn(l)));else if(src==='O')this.updOpp(rid,fn);else this.updCust(rid,fn);}
  openRec(src,rid,tab){if(src==='L'){this.setState({leadId:rid,ltab:tab||'timeline',noteText:''});this.go('lead');}else this.openCust(rid,tab);}
  relRec(rel){if(!rel)return null;if(rel.startsWith('O:')){const oid=rel.slice(2);const ro=this.state.opps.find(o=>o.id===oid);return ro?{src:'O',rid:oid,r:ro,label:ro.name+' · '+oid,open:ro.status==='Open'||ro.status==='On Hold'}:null;}const [k,id]=rel.split(':');const s=this.state;if(k==='L'){const r=s.leads.find(l=>l.id===id);return r?{src:'L',rid:id,r,label:r.company+' · '+id,open:OPEN.includes(r.status)}:null;}const r=s.customers.find(c=>c.code===id);return r?{src:'C',rid:id,r,label:r.name+' · '+id,open:r.status!=='Inactive'}:null;}
  relOpts(){const s=this.state;return this.cscoped(s.role,s.company).filter(c=>c.status!=='Inactive').sort((a,b)=>a.name.localeCompare(b.name)).map(c=>['C:'+c.code,'Customer · '+c.name+' · '+c.code]).concat(this.scoped(s.role,s.company).filter(l=>OPEN.includes(l.status)).sort((a,b)=>a.company.localeCompare(b.company)).map(l=>['L:'+l.id,'Lead · '+l.company+' · '+l.id])).concat(this.oscoped(s.role,s.company).filter(o=>o.status==='Open'||o.status==='On Hold').map(o=>['O:'+o.id,'Opportunity · '+o.name+' · '+o.id]));}
  goFu(tab){this.setState({fuv:{...FUV0(),tab}});this.go('followups');}
  mailAddFu(rel,o){const rec=this.relRec(rel);if(!rec||!rec.open)return false;const now=nowISO(),by=this.me();this.updRec(rec.src,rec.rid,r=>{r.fus.push({id:'F'+Date.now()+Math.floor(Math.random()*99),d:o.date,time:o.time,type:o.type||'Meeting',purpose:o.purpose,status:'Scheduled',remarks:o.remarks||''});r.hist.push({k:'fu',d:now,by,t:(o.type||'Meeting')+' scheduled from Mail for '+fmtD(o.date)+' at '+o.time+' · '+o.purpose});return r;});return true;}
  mailLog(rel,o){const rec=this.relRec(rel);if(!rec)return;const now=nowISO(),by=this.me();this.updRec(rec.src,rec.rid,r=>{r.acts=(r.acts||[]).concat([{id:'A'+Date.now(),type:'email',d:dISO(0),summary:'Email sent · '+o.subject,by,outcome:'Neutral',contact:o.to||''}]);r.hist.push({k:'act',d:now,by,t:'Email sent to '+(o.to||'contact')+' · '+o.subject});return r;});}
  newFu(rel){this.openModal('fu:new',[],{rel:rel||'',lock:!!rel,type:'Call',date:dISO(1),time:'11:00'});}
  newAct(rel){this.openModal('ac:new',[],{rel:rel||'',lock:!!rel,type:'call',date:dISO(0),outcome:'Neutral'});}
  engModalSpec(){const s=this.state,m=s.modal,d=m.data;const F=(k,l,kind,o)=>this.fld('modal',k,l,kind,o||{});const rec=this.relRec(d.rel);const fu=rec&&d.fid?rec.r.fus.find(x=>x.id===d.fid)||{}:{};
    const relF=d.lock?[]:[F('rel','Related to','select',{req:true,full:true,ph:'Select a customer or open lead',options:this.relOpts()})];const sub=rec?rec.label:'';
    switch(m.type){
      case 'fu:new':return{title:'Schedule follow-up',sub:sub||'Every follow-up belongs to a lead or a customer.',confirm:'Schedule',fields:relF.concat([F('date','Date','text',{type:'date',req:true}),F('time','Time','text',{type:'time',req:true}),F('type','Follow-up type','chips',{options:FU_T,full:true}),F('purpose','Purpose','text',{req:true,full:true,ph:'e.g. Confirm decision timeline'}),F('remarks','Remarks','area',{full:true})])};
      case 'fu:complete':return{title:'Complete follow-up',sub:fu.purpose+' · '+sub,confirm:'Mark complete',fields:[F('outcome','Outcome','chips',{options:['Positive','Neutral','Negative'],full:true}),F('remarks','What happened','area',{req:true,full:true,ph:'Discussion, commitments, next steps'}),F('logAct','','check',{full:true,text:'Also log this as a '+(fu.type||'call').toLowerCase()+' activity'}),F('next','','check',{full:true,text:'Schedule the next follow-up'})]};
      case 'fu:resched':return{title:'Reschedule follow-up',sub:fu.purpose+' · now '+fmtD(fu.d)+' '+fu.time,confirm:'Reschedule',fields:[F('date','New date','text',{type:'date',req:true}),F('time','New time','text',{type:'time',req:true}),F('reason','Reason','select',{req:true,full:true,options:RESCH_R}),F('remarks','Remarks','area',{full:true})]};
      case 'fu:cancel':return{title:'Cancel follow-up?',sub:fu.purpose+' · '+sub,confirm:'Cancel follow-up',danger:true,fields:[F('reason','Reason','select',{req:true,full:true,options:CANCEL_R}),F('remarks','Remarks','area',{full:true})]};
      case 'ac:new':return{title:'Log activity',sub:sub||'Every activity belongs to a lead or a customer.',confirm:'Save activity',fields:relF.concat([F('type','Activity type','select',{req:true,options:Object.keys(ATYPE).map(k=>[k,ATYPE[k][3]])}),F('date','Date','text',{type:'date',req:true}),F('contact','Met or spoke with','text',{full:true,ph:'Contact name (optional)'}),F('outcome','Outcome','chips',{options:['Positive','Neutral','Negative'],full:true}),F('summary','Summary','area',{req:true,full:true,ph:'What was discussed and agreed'}),F('next','','check',{full:true,text:'Schedule a follow-up after saving'})])};
    }return null;}
  engConfirm(){const s=this.state,m=s.modal,d=m.data,e={},by=this.me(),now=nowISO(),today=dISO(0);const need=(k,msg)=>{if(!String(d[k]||'').trim())e[k]=msg;};const bad=()=>{if(Object.keys(e).length){this.setState({modal:{...m,errs:e}});return true;}return false;};const close=msg=>{this.setState({modal:null,menu:null});if(msg)this.toast(msg);};
    const rec=this.relRec(d.rel);
    switch(m.type){
      case 'fu:new':{need('rel','Select a lead or customer');need('date','Select a date');need('time','Select a time');need('purpose','Enter the purpose');if(d.date&&d.date<today)e.date='Date cannot be in the past';if(rec&&!rec.open)e.rel='Closed leads and inactive customers cannot get new follow-ups';if(bad())return;
        this.updRec(rec.src,rec.rid,r=>{r.fus.push({id:'F'+Date.now(),d:d.date,time:d.time,type:d.type||'Call',purpose:d.purpose.trim(),status:'Scheduled',remarks:d.remarks||''});r.hist.push({k:'fu',d:now,by,t:(d.type||'Call')+' follow-up scheduled for '+fmtD(d.date)+' at '+d.time+' · '+d.purpose.trim()});return r;});return close('Follow-up scheduled for '+fmtD(d.date)+' at '+d.time);}
      case 'fu:complete':{need('remarks','Record what happened');if(bad())return;const fu=rec.r.fus.find(x=>x.id===d.fid);
        this.updRec(rec.src,rec.rid,r=>{r.fus=r.fus.map(x=>x.id===d.fid?{...x,status:'Completed',remarks:d.remarks,outcome:d.outcome||'Neutral',doneOn:now}:x);r.hist.push({k:'fu',d:now,by,t:'Follow-up completed · '+fu.purpose+' · '+d.remarks});
          if(d.logAct!==false){const at=FU2A[fu.type]||'call';r.acts.push({id:'A'+Date.now(),type:at,d:today,summary:d.remarks,by,outcome:d.outcome||'Neutral',contact:''});r.hist.push({k:'act',d:now,by,t:ATYPE[at][3]+' logged · '+d.remarks});}
          if(rec.src==='L'&&r.status==='New'){r.hist.push({k:'status',d:now,by,t:'Status changed from New to Contacted (first follow-up done)'});r.status='Contacted';}return r;});
        if(d.next){this.openModal('fu:new',[],{rel:d.rel,lock:true,type:fu.type,date:dISO(3),time:fu.time});this.toast('Follow-up completed. Schedule the next one.');return;}return close('Follow-up completed');}
      case 'fu:resched':{need('date','Select a date');need('time','Select a time');need('reason','Select a reason');if(d.date&&d.date<today)e.date='Date cannot be in the past';if(bad())return;const fu=rec.r.fus.find(x=>x.id===d.fid);
        this.updRec(rec.src,rec.rid,r=>{r.fus=r.fus.map(x=>x.id===d.fid?{...x,d:d.date,time:d.time,resched:(x.resched||0)+1}:x);r.hist.push({k:'fu',d:now,by,t:'Follow-up rescheduled from '+fmtD(fu.d)+' '+fu.time+' to '+fmtD(d.date)+' '+d.time+' · '+d.reason+(d.remarks?' · '+d.remarks:'')});return r;});return close('Rescheduled to '+fmtD(d.date)+' at '+d.time);}
      case 'fu:cancel':{need('reason','Select a reason');if(bad())return;const fu=rec.r.fus.find(x=>x.id===d.fid);
        this.updRec(rec.src,rec.rid,r=>{r.fus=r.fus.map(x=>x.id===d.fid?{...x,status:'Cancelled',remarks:d.reason+(d.remarks?' · '+d.remarks:'')}:x);r.hist.push({k:'fu',d:now,by,t:'Follow-up cancelled · '+fu.purpose+' · '+d.reason});return r;});return close('Follow-up cancelled');}
      case 'ac:new':{need('rel','Select a lead or customer');need('type','Select an activity type');need('date','Select a date');need('summary','Describe what happened');if(d.date&&d.date>today)e.date='Activities are logged for today or earlier';if(bad())return;
        this.updRec(rec.src,rec.rid,r=>{r.acts.push({id:'A'+Date.now(),type:d.type,d:d.date,summary:d.summary.trim(),by,outcome:d.outcome||'Neutral',contact:(d.contact||'').trim()});r.hist.push({k:'act',d:d.date+now.slice(10),by,t:ATYPE[d.type][3]+' logged · '+d.summary.trim()});if(rec.src==='L'&&r.status==='New'){r.hist.push({k:'status',d:now,by,t:'Status changed from New to Contacted (first activity)'});r.status='Contacted';}return r;});
        if(d.next){this.openModal('fu:new',[],{rel:d.rel,lock:true,type:'Call',date:dISO(3),time:'11:00'});this.toast(ATYPE[d.type][3]+' logged. Schedule the follow-up.');return;}return close(ATYPE[d.type][3]+' logged');}
    }}
  engVals(role,u,avail,isMobile){
    const s=this.state,today=dISO(0),comp=COMPANIES[s.company],canAssign=role!=='sales';const ownerName=k=>EMP[k]?EMP[k][0]:'Unassigned';
    const r={isFuPage:s.page==='followups',isActPage:s.page==='activities',fuRows:[],fuTabs:[],fuFilters:[],fuStats:[],fuPg:{nums:[],perOpts:[]},acRows:[],acFilters:[],acStats:[],acTypeChips:[],acPg:{nums:[],perOpts:[]},newFuAny:()=>this.newFu(''),newActAny:()=>this.newAct('')};
    const pager=(total,page,per,key)=>{const set=p=>this.setState(st=>({[key]:{...st[key],...p}}));const pages=Math.max(1,Math.ceil(total/per)),p=Math.min(page,pages),st=Math.max(1,Math.min(p-2,pages-4)),nums=[];for(let i=st;i<=Math.min(pages,st+4);i++)nums.push({label:i,bg:i===p?'#1747C4':'#fff',fg:i===p?'#fff':'#0B1630',border:i===p?'#1747C4':'#D5DCE8',onClick:()=>set({page:i})});
      return{p,info:total?'Showing '+((p-1)*per+1)+'–'+Math.min(p*per,total)+' of '+total:'',nums,noPrev:p<=1,noNext:p>=pages,prevOp:p>1?1:.4,nextOp:p<pages?1:.4,prev:()=>set({page:Math.max(1,p-1)}),next:()=>set({page:Math.min(pages,p+1)}),perOpts:[10,25,50].map(n=>({label:n,bg:n===per?'#0B1630':'#fff',fg:n===per?'#fff':'#0B1630',onClick:()=>set({per:n,page:1})}))};};
    const dd=(key,mk,label,val,opts,k)=>{const o=s.menu===mk;const cur=opts.find(x=>x[0]===val)||opts[0];return{label,value:cur[1],open:o,icon:o?'expand_less':'expand_more',border:val?'#1747C4':'#C9D3E6',bg:val?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===val,bg:x[0]===val?'#EEF3FD':'transparent',onClick:()=>this.setState(st=>({[key]:{...st[key],[k]:x[0],page:1},menu:null}))}))};};
    const kind=src=>src==='O'?{relKind:'OPPORTUNITY',kfg:'#9A5C00',kbg:'#FFF4E0'}:src==='L'?{relKind:'LEAD',kfg:'#1747C4',kbg:'#EEF3FD'}:{relKind:'CUSTOMER',kfg:'#08705F',kbg:'#E3F4F1'};
    const ownerOpts=[['','All owners']].concat(this.assignable(role).map(k=>[k,EMP[k][0]]));const relF=[['','Leads and customers'],['L','Leads only'],['C','Customers only'],['O','Opportunities only']];
    const scopeTxt=role==='sales'?'on your leads and customers':role==='manager'?'across the West team':'across all regions';
    if(r.isFuPage){const v=s.fuv,q=v.q.trim().toLowerCase();const all=this.fuAll(role,s.company);
      const pre=all.filter(x=>(!q||(x.name+' '+x.ref+' '+x.fu.purpose+' '+x.contact).toLowerCase().includes(q))&&(!v.owner||x.owner===v.owner)&&(!v.type||x.fu.type===v.type)&&(!v.rel||x.src===v.rel));
      const st=x=>x.fu.status==='Scheduled'?(x.fu.d<today?'Overdue':x.fu.d===today?'Today':'Upcoming'):x.fu.status;
      const T=[['today','Today','Today'],['upcoming','Upcoming','Upcoming'],['overdue','Overdue','Overdue'],['completed','Completed','Completed'],['cancelled','Cancelled','Cancelled'],['all','All','']];
      const inT=(x,t)=>t==='all'||st(x)===T.find(y=>y[0]===t)[2];
      r.fuTabs=T.map(t=>{const a=v.tab===t[0];return{label:t[1],count:pre.filter(x=>inT(x,t[0])).length,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?(t[0]==='overdue'?'#C2362B':'#1747C4'):'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>this.setState(s2=>({fuv:{...s2.fuv,tab:t[0],page:1}}))};});
      const desc=['completed','cancelled','all'].includes(v.tab);const fl=pre.filter(x=>inT(x,v.tab)).sort((a,b)=>(a.fu.d+a.fu.time).localeCompare(b.fu.d+b.fu.time)*(desc?-1:1));
      const sch=pre.filter(x=>x.fu.status==='Scheduled');const od=sch.filter(x=>x.fu.d<today);const wk=sch.filter(x=>x.fu.d>today&&dDiff(x.fu.d)<=7);const done30=pre.filter(x=>x.fu.status==='Completed'&&dDiff(x.fu.d)>=-30);const canc30=pre.filter(x=>x.fu.status==='Cancelled'&&dDiff(x.fu.d)>=-30);
      const oldest=od.length?-Math.min(...od.map(x=>dDiff(x.fu.d))):0;const go=t=>()=>this.setState(s2=>({fuv:{...s2.fuv,tab:t,page:1}}));
      r.fuStats=[{label:'Due today',value:num(sch.filter(x=>x.fu.d===today).length),sub:pre.filter(x=>x.fu.status==='Completed'&&x.fu.d===today).length+' already completed today',fg:'#1747C4',onClick:go('today')},
        {label:'Overdue',value:num(od.length),sub:od.length?'Oldest is '+oldest+' day'+(oldest>1?'s':'')+' late':'Nothing overdue',fg:od.length?'#C2362B':'#127A4D',onClick:go('overdue')},
        {label:'Next 7 days',value:num(wk.length),sub:wk.filter(x=>x.fu.type==='Visit').length+' visits · '+wk.filter(x=>x.fu.type==='Call').length+' calls',fg:'#0B1630',onClick:go('upcoming')},
        {label:'Completed · last 30 days',value:num(done30.length),sub:canc30.length+' cancelled in the same period',fg:'#127A4D',onClick:go('completed')}];
      const pg=pager(fl.length,v.page,v.per,'fuv');const SC={Today:['#1747C4','#EEF3FD'],Upcoming:['#4F5B76','#EEF1F6'],Overdue:['#C2362B','#FDECEA'],Completed:['#127A4D','#E5F4EC'],Cancelled:['#4F5B76','#EEF1F6']};
      r.fuRows=fl.slice((pg.p-1)*v.per,pg.p*v.per).map(x=>{const f2=x.fu,S=st(x),dd2=dDiff(f2.d);const ti=FUT_I[f2.type]||FUT_I.Call;const own=role!=='sales'||x.owner==='AM';
        const due=S==='Today'?'Today · '+f2.time:dd2===1&&S==='Upcoming'?'Tomorrow · '+f2.time:fmtD(f2.d)+' · '+f2.time;
        const sub=S==='Overdue'?(-dd2)+' day'+(dd2<-1?'s':'')+' overdue':f2.resched?'Rescheduled ×'+f2.resched:S==='Upcoming'?'In '+dd2+' days':'';
        const base={rel:x.src+':'+x.rid,fid:f2.id};
        return{...kind(x.src),due,dueSub:sub,dueFg:S==='Overdue'?'#C2362B':S==='Today'?'#1747C4':'#0B1630',dueW:S==='Overdue'||S==='Today'?800:600,subFg:S==='Overdue'?'#C2362B':'#66718A',purpose:f2.purpose,type:f2.type,contact:x.contact||'—',ticon:ti[0],tfg:ti[1],tbg:ti[2],relName:x.name,relRef:x.ref,owner:ownerName(x.owner),status:S,sfg:SC[S][0],sbg:SC[S][1],
          canAct:f2.status==='Scheduled'&&own,remarks:f2.remarks||'',hasRemarks:f2.status!=='Scheduled'&&!!f2.remarks,onOpen:()=>this.openRec(x.src,x.rid,x.src==='L'?'fus':'fus'),
          onComplete:()=>this.openModal('fu:complete',[],{...base,outcome:'Neutral',logAct:true,next:false}),onResched:()=>this.openModal('fu:resched',[],{...base,date:dISO(Math.max(1,dd2+2)),time:f2.time}),onCancel:()=>this.openModal('fu:cancel',[],base)};});
      r.fuFilters=(canAssign?[dd('fuv','fu-owner','Owner',v.owner,ownerOpts,'owner')]:[]).concat([dd('fuv','fu-type','Type',v.type,[['','All types']].concat(FU_T.map(x=>[x,x])),'type'),dd('fuv','fu-rel','Related to',v.rel,relF,'rel')]);
      const tl=T.find(t=>t[0]===v.tab)[1].toLowerCase();
      Object.assign(r,{fuTitle:(role==='sales'?'My':role==='manager'?'Team':'All')+' follow-ups',fuSub:'Follow-ups '+scopeTxt+' · '+comp.name,fuq:v.q,onFuq:e=>{const x=e.target.value;this.setState(s2=>({fuv:{...s2.fuv,q:x,page:1}}));},
        fuWide:avail>=720&&fl.length>0,fuCards:avail<720&&fl.length>0,fuEmpty:!fl.length,fuEmptyTxt:v.tab==='overdue'?'No overdue follow-ups.':v.tab==='today'?'Nothing due today.':'No '+tl+' follow-ups match these filters.',fuPg:pg,fuHasPager:fl.length>0});
    }
    if(r.isActPage){const v=s.acv,q=v.q.trim().toLowerCase();const all=this.actAll(role,s.company);
      const base=all.filter(x=>(!v.period||dDiff(x.a.d)>=-(+v.period))&&(!q||(x.name+' '+x.ref+' '+x.a.summary+' '+x.contact+' '+x.a.by).toLowerCase().includes(q))&&(!v.owner||x.owner===v.owner)&&(!v.outcome||x.a.outcome===v.outcome)&&(!v.rel||x.src===v.rel));
      const setT=t=>()=>this.setState(s2=>({acv:{...s2.acv,type:t,page:1}}));
      r.acTypeChips=[['','All types','apps',base.length]].concat(Object.keys(ATYPE).map(k=>[k,ATYPE[k][3],ATYPE[k][0],base.filter(x=>x.a.type===k).length]).filter(x=>x[3]>0||v.type===x[0])).map(c=>{const a=v.type===c[0];return{label:c[1],icon:c[2],count:c[3],bg:a?'#0B1630':'#fff',fg:a?'#fff':'#0B1630',border:a?'#0B1630':'#D5DCE8',onClick:setT(c[0])};});
      const fl=base.filter(x=>!v.type||x.a.type===v.type).sort((a,b)=>b.a.d.localeCompare(a.a.d));
      const pos=fl.filter(x=>x.a.outcome==='Positive').length,neg=fl.filter(x=>x.a.outcome==='Negative').length;const cnt={};fl.forEach(x=>cnt[x.a.type]=(cnt[x.a.type]||0)+1);const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
      const per=[['7','Last 7 days'],['30','Last 30 days'],['90','Last 90 days'],['','All time']];const pl=per.find(x=>x[0]===v.period)[1].toLowerCase();
      r.acStats=[{label:'Activities',fs:'20px',value:num(fl.length),sub:pl,fg:'#0B1630',onClick:()=>{}},{label:'Positive outcome',fs:'20px',value:fl.length?Math.round(pos/fl.length*100)+'%':'—',sub:neg+' negative',fg:'#127A4D',onClick:()=>this.setState(s2=>({acv:{...s2.acv,outcome:'Positive',page:1}}))},
        {label:'Most logged',fs:'16px',value:top?ATYPE[top][3]:'—',sub:top?cnt[top]+' of '+fl.length:'No activities',fg:'#0B1630',onClick:top?setT(top):()=>{}},{label:'Records touched',fs:'20px',value:num(new Set(fl.map(x=>x.src+x.rid)).size),sub:new Set(fl.filter(x=>x.src==='C').map(x=>x.rid)).size+' customers · '+new Set(fl.filter(x=>x.src==='L').map(x=>x.rid)).size+' leads',fg:'#0B1630',onClick:()=>{}}];
      const pg=pager(fl.length,v.page,v.per,'acv');
      r.acRows=fl.slice((pg.p-1)*v.per,pg.p*v.per).map(x=>{const t=ATYPE[x.a.type];return{...kind(x.src),when:fmtD(x.a.d),type:t[3],ticon:t[0],tfg:t[1],tbg:t[2],summary:x.a.summary,contact:x.contact,hasContact:!!x.contact,relName:x.name,relRef:x.ref,by:x.a.by,outcome:x.a.outcome,ofg:x.a.outcome==='Positive'?'#127A4D':x.a.outcome==='Negative'?'#C2362B':'#4F5B76',onOpen:()=>this.openRec(x.src,x.rid,'acts')};});
      r.acFilters=[dd('acv','ac-period','Period',v.period,per,'period')].concat(canAssign?[dd('acv','ac-owner','Owner',v.owner,ownerOpts,'owner')]:[]).concat([dd('acv','ac-out','Outcome',v.outcome,[['','Any outcome'],['Positive','Positive'],['Neutral','Neutral'],['Negative','Negative']],'outcome'),dd('acv','ac-rel','Related to',v.rel,relF,'rel')]);
      Object.assign(r,{acTitle:(role==='sales'?'My':role==='manager'?'Team':'All')+' activities',acSub:'Calls, meetings, visits, emails, WhatsApp and demos '+scopeTxt,acq:v.q,onAcq:e=>{const x=e.target.value;this.setState(s2=>({acv:{...s2.acv,q:x,page:1}}));},clearAc:()=>this.setState({acv:{...ACV0(),period:''}}),
        acWide:avail>=720&&fl.length>0,acCards:avail<720&&fl.length>0,acEmpty:!fl.length,acPg:pg,acHasPager:fl.length>0});
    }
    return r;
  }
  vscoped(role,company){if(company!=='sis')return [];const V=this.state.visits;return V.filter(x=>this.inRole(role,x.owner));}
  updVisit(id,fn){this.setState(st=>({visits:st.visits.map(v=>v.id===id?fn({...v,hist:[...v.hist],files:[...v.files]}):v)}));}
  openVisit(id){this.setState({visitId:id});this.go('visit');}
  goVisits(tab){this.setState({vv:{...VV0(),tab}});this.go('visits');}
  planVisit(rel){const s=this.state;this.openModal('vs:plan',[],{rel:rel||'',lock:!!rel,date:dISO(1),time:'11:00',dur:'60',vtype:'Relationship visit',owner:s.role==='sales'?'AM':'',joint:''});}
  vstat(v){return v.status==='Planned'&&v.date<dISO(0)?'Missed':v.status;}
  visitModalSpec(){const s=this.state,m=s.modal,d=m.data;const F=(k,l,kind,o)=>this.fld('modal',k,l,kind,o||{});const V=s.visits.find(v=>v.id===m.ids[0])||{};
    const locF=()=>{const loc=simLoc([V.lat,V.lng],d.mode||'site',V.id+(m.type==='vs:checkout'?'co':'ci'));const ok=loc.dist<=GEO;return{loc,ok,fields:[F('mode','Simulated device location','chips',{full:true,options:[['site','At the customer site'],['near','About 600 m away'],['far','Several km away']]}),F('locInfo','','info',{full:true,text:'Device location '+loc.lat.toFixed(5)+', '+loc.lng.toFixed(5)+' · accuracy ±'+loc.acc+' m\n'+fmtM(loc.dist)+' from the registered site · '+(ok?'inside':'outside')+' the '+GEO+' m geofence'})]};};
    switch(m.type){
      case 'vs:plan':{const rec=this.relRec(d.rel);const rf=d.lock?[]:[F('rel','Customer, lead or opportunity','select',{req:true,full:true,ph:'Select a record',options:this.relOpts()})];
        const people=Object.keys(EMP).map(k=>EMP[k][0]).concat(['Priya Raghavan','Vikram Shah']).filter((x,i,a)=>a.indexOf(x)===i);
        return{title:'Plan a visit',sub:rec?rec.label:'The site address comes from the selected record.',confirm:'Plan visit',fields:rf.concat([F('date','Date','text',{type:'date',req:true}),F('time','Start time','text',{type:'time',req:true}),F('dur','Planned duration','chips',{full:true,options:[['30','30 min'],['60','1 hour'],['90','1.5 hours'],['120','2 hours']]}),F('vtype','Visit type','select',{req:true,options:VTYPE}),F('joint','Joint visit with','select',{ph:'None',options:[['','None']].concat(people.map(x=>[x,x]))}),F('purpose','Purpose','text',{req:true,full:true,ph:'e.g. Review layout drawings with plant head'})]).concat(s.role!=='sales'?[F('owner','Salesperson','select',{full:true,ph:'Record owner',options:this.assignable(s.role).map(k=>[k,EMP[k][0]])})]:[])};}
      case 'vs:checkin':{const L=locF();return{title:'Check in',sub:V.name+' · '+V.addr,confirm:'Check in now',fields:L.fields.concat(L.ok?[]:[F('reason','Reason for checking in outside the geofence','select',{req:true,full:true,options:GEO_R})]).concat([F('photo','','check',{full:true,text:'Attach a site photo (simulated)'})])};}
      case 'vs:checkout':{const L=locF();return{title:'Check out and record the meeting',sub:V.name+' · checked in at '+((V.checkIn||{}).t||'—'),confirm:'Check out',fields:L.fields.concat([F('notes','Meeting notes','area',{req:true,full:true,ph:'Who you met, what was discussed, commitments'}),F('outcome','Outcome','chips',{req:true,full:true,options:['Positive','Neutral','Negative']}),F('rating','Customer feedback rating','chips',{full:true,options:[['1','1'],['2','2'],['3','3'],['4','4'],['5','5']]}),F('nextStep','Next step','text',{full:true,ph:'e.g. Share revised layout by Friday'}),F('fu','','check',{full:true,text:'Schedule a follow-up for the next step'})])};}
      case 'vs:resched':return{title:'Reschedule visit',sub:V.name+' · now '+fmtD(V.date)+' '+V.time,confirm:'Reschedule',fields:[F('date','New date','text',{type:'date',req:true}),F('time','New time','text',{type:'time',req:true}),F('reason','Reason','select',{req:true,full:true,options:VRESCH_R})]};
      case 'vs:cancel':return{title:'Cancel visit?',sub:V.name+' · '+fmtD(V.date)+' '+V.time,confirm:'Cancel visit',danger:true,fields:[F('reason','Reason','select',{req:true,full:true,options:VCANCEL_R}),F('remarks','Remarks','area',{full:true})]};
    }return null;}
  visitConfirm(){const s=this.state,m=s.modal,d=m.data,e={},by=this.me(),now=nowISO(),today=dISO(0),hm=now.slice(11,16);const need=(k,msg)=>{if(!String(d[k]==null?'':d[k]).trim())e[k]=msg;};const bad=()=>{if(Object.keys(e).length){this.setState({modal:{...m,errs:e}});return true;}return false;};const close=msg=>{this.setState({modal:null,menu:null});if(msg)this.toast(msg);};
    const V=s.visits.find(v=>v.id===m.ids[0]);
    switch(m.type){
      case 'vs:plan':{need('rel','Select a customer, lead or opportunity');need('date','Select a date');need('time','Select a time');need('vtype','Select the visit type');need('purpose','Enter the purpose');
        if(d.date&&d.date<today)e.date='Date cannot be in the past';if(d.date===today&&d.time&&d.time<hm)e.time='Time has already passed today';
        const rec=this.relRec(d.rel);if(rec&&!rec.open)e.rel='Closed leads, lost opportunities and inactive customers cannot get visits';
        const owner=s.role==='sales'?'AM':(d.owner||(rec&&rec.r.owner)||this.assignable(s.role)[0]);const dur=+d.dur||60;
        if(d.date&&d.time&&!e.time){const clash=s.visits.find(v=>v.owner===owner&&v.date===d.date&&(v.status==='Planned'||v.status==='Checked in')&&Math.abs(minOf(v.time)-minOf(d.time))<Math.max(dur,v.dur));if(clash)e.time='Overlaps '+clash.id+' at '+clash.time+' · '+clash.name;}
        if(bad())return;
        let name,city,addr,sub='';if(rec.src==='L'){name=rec.r.company;city=rec.r.city;addr=rec.r.address;sub=rec.r.name;}else if(rec.src==='O'){const c=s.customers.find(x=>x.code===rec.r.cust)||{};name=c.name||rec.r.name;city=c.city;addr=c.address;sub=rec.r.name;}else{name=rec.r.name;city=rec.r.city;addr=rec.r.address;}
        const id='VS-'+(Math.max(7000,...s.visits.map(v=>+v.id.slice(3)||0))+1);const site=siteLL(city,d.rel);const E=EMP[owner];
        const v={id,rel:d.rel,name,sub,city,addr:(addr||'')+', '+city,lat:site[0],lng:site[1],owner,team:E[1],date:d.date,time:d.time,dur,vtype:d.vtype,purpose:d.purpose.trim(),joint:d.joint||'',status:'Planned',checkIn:null,checkOut:null,notes:'',outcome:'',rating:0,nextStep:'',cancelReason:'',files:[],created:now,hist:[{k:'created',d:now,by,t:'Visit planned for '+fmtD(d.date)+' at '+d.time+(d.joint?' · joint with '+d.joint:'')}]};
        this.setState(st=>({visits:[v,...st.visits],modal:null}));this.updRec(rec.src,rec.rid,r=>{r.hist.push({k:'fu',d:now,by,t:'Visit '+id+' planned for '+fmtD(d.date)+' at '+d.time+' · '+d.purpose.trim()});return r;});return this.toast('Visit planned for '+fmtD(d.date)+' at '+d.time);}
      case 'vs:checkin':{const loc=simLoc([V.lat,V.lng],d.mode||'site',V.id+'ci');const ok=loc.dist<=GEO;if(!ok)need('reason','Give a reason for checking in outside the geofence');if(bad())return;
        this.updVisit(V.id,v=>{v.status='Checked in';v.checkIn={t:hm,...loc,ok,reason:ok?'':d.reason};if(d.photo)v.files.push({id:'VF'+Date.now(),name:'Site_photo_'+hm.replace(':','')+'.jpg',size:'1.2 MB',d:now,by});v.hist.push({k:'act',d:now,by,t:'Checked in · '+fmtM(loc.dist)+' from site'+(ok?'':' · outside geofence · '+d.reason)});return v;});return close(ok?'Checked in at '+hm+' · inside the geofence':'Checked in outside the geofence · reason recorded');}
      case 'vs:checkout':{need('notes','Record the meeting notes');need('outcome','Select the outcome');if(bad())return;const loc=simLoc([V.lat,V.lng],d.mode||'site',V.id+'co');const mins=Math.max(1,minOf(hm)-minOf((V.checkIn||{t:hm}).t));
        this.updVisit(V.id,v=>{v.status='Completed';v.checkOut={t:hm,...loc,ok:loc.dist<=GEO,mins};v.notes=d.notes.trim();v.outcome=d.outcome;v.rating=+d.rating||0;v.nextStep=(d.nextStep||'').trim();v.hist.push({k:'act',d:now,by,t:'Checked out after '+mins+' min · '+d.outcome});return v;});
        const rec=this.relRec(V.rel);if(rec)this.updRec(rec.src,rec.rid,r=>{r.acts.push({id:'A'+Date.now(),type:'visit',d:today,summary:d.notes.trim(),by,outcome:d.outcome,contact:''});r.hist.push({k:'act',d:now,by,t:'Customer visit logged · '+d.notes.trim()});return r;});
        if(d.fu&&rec&&rec.open){this.openModal('fu:new',[],{rel:V.rel,lock:true,type:'Call',date:dISO(3),time:'11:00',purpose:(d.nextStep||'Follow up on visit').trim()});this.toast('Visit completed and logged as an activity. Schedule the follow-up.');return;}
        return close('Visit completed · logged as an activity on '+V.name);}
      case 'vs:resched':{need('date','Select a date');need('time','Select a time');need('reason','Select a reason');if(d.date&&d.date<today)e.date='Date cannot be in the past';if(d.date===today&&d.time&&d.time<hm)e.time='Time has already passed today';if(bad())return;
        this.updVisit(V.id,v=>{v.hist.push({k:'fu',d:now,by,t:'Rescheduled from '+fmtD(v.date)+' '+v.time+' to '+fmtD(d.date)+' '+d.time+' · '+d.reason});v.date=d.date;v.time=d.time;v.status='Planned';return v;});return close('Visit moved to '+fmtD(d.date)+' at '+d.time);}
      case 'vs:cancel':{need('reason','Select a reason');if(bad())return;this.updVisit(V.id,v=>{v.status='Cancelled';v.cancelReason=d.reason;v.hist.push({k:'lost',d:now,by,t:'Visit cancelled · '+d.reason+(d.remarks?' · '+d.remarks:'')});return v;});return close('Visit cancelled');}
    }}
  calEvents(role,company){const ev=[],today=dISO(0);
    this.fuAll(role,company).forEach(x=>{const f2=x.fu;ev.push({id:'f-'+f2.id,kind:f2.type==='Meeting'?'meeting':'fu',date:f2.d,time:f2.time,title:f2.purpose,sub:x.name+' · '+x.ref,owner:x.owner,status:f2.status==='Scheduled'&&f2.d<today?'Overdue':f2.status,done:f2.status!=='Scheduled',src:x.src,rid:x.rid,fid:f2.id,ftype:f2.type});});
    this.vscoped(role,company).forEach(v=>{if(v.status==='Cancelled')return;const st=this.vstat(v);ev.push({id:'v-'+v.id,kind:'visit',date:v.date,time:v.time,title:v.vtype+' · '+v.name,sub:v.city+' · '+v.purpose,owner:v.owner,status:st,done:st==='Completed',vid:v.id});});
    this.oscoped(role,company).forEach(o=>{if(o.status==='Open'&&o.nextDate)ev.push({id:'r-'+o.id,kind:'reminder',date:o.nextDate,time:'',title:o.nextAction||'Next action',sub:o.name+' · '+o.id,owner:o.owner,status:o.nextDate<today?'Overdue':'Due',done:false,oid:o.id});if(o.status==='On Hold'&&o.holdUntil)ev.push({id:'h-'+o.id,kind:'reminder',date:o.holdUntil,time:'',title:'Review on-hold opportunity',sub:o.name+' · '+o.holdReason,owner:o.owner,status:'Due',done:false,oid:o.id});});
    return ev;}
  notifList(role,company){const s=this.state,today=dISO(0),P=s.nprefs||NPREF0();
    const st=(NOTIFS[role]||[]).filter(n=>!['followup','overdue','visit'].includes(n[1])).map(n=>{const w=n[4];const g=/min|h ago|^\d\d:\d\d/.test(w)?'today':/Yesterday/.test(w)?'yesterday':'earlier';return[n[0],n[1],n[2],n[3],w,null,g];});
    const live=[];const FA=this.fuAll(role,company).filter(x=>x.fu.status==='Scheduled');
    FA.filter(x=>x.fu.d<today).sort((a,b)=>a.fu.d.localeCompare(b.fu.d)).slice(0,4).forEach(x=>{const dd=-dDiff(x.fu.d);live.push(['fo-'+x.fu.id,'overdue','Overdue follow-up',x.fu.purpose+' · '+x.name,dd+' day'+(dd>1?'s':'')+' late',()=>this.openRec(x.src,x.rid,'fus'),'today']);});
    FA.filter(x=>x.fu.d===today).sort((a,b)=>a.fu.time.localeCompare(b.fu.time)).slice(0,4).forEach(x=>live.push(['ft-'+x.fu.id,'followup','Follow-up at '+x.fu.time,x.fu.purpose+' · '+x.name,'Today',()=>this.openRec(x.src,x.rid,'fus'),'today']));
    this.vscoped(role,company).filter(v=>v.date===today&&v.status==='Planned').sort((a,b)=>a.time.localeCompare(b.time)).slice(0,4).forEach(v=>live.push(['vt-'+v.id,'visit','Visit at '+v.time,v.vtype+' · '+v.name+', '+v.city,'Today',()=>this.openVisit(v.id),'today']));
    this.oscoped(role,company).filter(o=>o.status==='Open'&&dDiff(o.close)>=0&&dDiff(o.close)<=7).slice(0,3).forEach(o=>live.push(['oc-'+o.id,'opportunity','Expected to close this week',o.name+' · '+inr(o.value)+' · '+fmtD(o.close),'This week',()=>this.openOpp(o.id),'today']));
    return live.concat(st).filter(n=>P.inapp[n[1]]!==false);}
  visitVals(role,u,avail){const s=this.state,VD=this.vscoped(role,s.company),vv=s.vv,today=dISO(0),canAssign=role!=='sales';const ownerName=k=>EMP[k]?EMP[k][0]:'Unassigned';
    const kind=rel=>rel.startsWith('O:')?{kind:'OPPORTUNITY',kfg:'#9A5C00',kbg:'#FFF4E0'}:rel.startsWith('L:')?{kind:'LEAD',kfg:'#1747C4',kbg:'#EEF3FD'}:{kind:'CUSTOMER',kfg:'#08705F',kbg:'#E3F4F1'};
    const r={isVisitsPage:s.page==='visits',isVisit:false,isVisitMissing:false,planVisitAny:()=>this.planVisit(''),backToVisits:()=>this.go('visits'),vViewBtns:[],vStats:[],vTabs:[],vFilters:[],vRows:[],vWeek:[],vPeople:[],vRoute:{stops:[]},vPg:{nums:[],perOpts:[]},vActions:[],vSteps:[],vGps:[],vFb:{stars:[]},vFiles:[],vTl:[],vSide:[],visit:{},vBanner:{}};
    const own=v=>role!=='sales'||v.owner==='AM';
    const act=v=>{const st=this.vstat(v),o=own(v);return{canIn:o&&st==='Planned'&&v.date===today,canOut:o&&st==='Checked in',canResched:o&&(st==='Planned'||st==='Missed'),onIn:()=>this.openModal('vs:checkin',[v.id],{mode:'site'}),onOut:()=>this.openModal('vs:checkout',[v.id],{mode:'site',outcome:'Positive',rating:'4',fu:true}),onResched:()=>this.openModal('vs:resched',[v.id],{date:dISO(Math.max(1,dDiff(v.date)+1)),time:v.time})};};
    const gpsTxt=v=>{if(!v.checkIn)return{gps:this.vstat(v)==='Missed'?'Not checked in':'—',gsub:'',gfg:this.vstat(v)==='Missed'?'#C2362B':'#9AA6BE',gicon:this.vstat(v)==='Missed'?'location_off':'radio_button_unchecked'};const c=v.checkIn;return{gps:fmtM(c.dist)+' from site',gsub:'In at '+c.t+(v.checkOut?' · out '+v.checkOut.t:''),gfg:c.ok?'#127A4D':'#9A5C00',gicon:c.ok?'where_to_vote':'wrong_location'};};
    if(r.isVisitsPage){const view=!canAssign&&vv.view==='people'?'list':vv.view;const setVv=p=>this.setState(st=>({vv:{...st.vv,page:1,...p},menu:null}));
      r.vViewBtns=[['list','List','table_rows'],['week','Week plan','calendar_view_week']].concat(canAssign?[['people','By salesperson','groups']]:[]).map(b=>({label:b[1],icon:b[2],bg:view===b[0]?'#0B1630':'transparent',fg:view===b[0]?'#fff':'#4F5B76',onClick:()=>setVv({view:b[0]})}));
      const q=vv.q.trim().toLowerCase();const pre=VD.filter(v=>(!q||(v.id+' '+v.name+' '+v.city+' '+v.purpose+' '+v.vtype).toLowerCase().includes(q))&&(!vv.owner||v.owner===vv.owner)&&(!vv.type||v.vtype===vv.type)&&(!vv.rel||v.rel[0]===vv.rel));
      const st=v=>this.vstat(v);const tv=pre.filter(v=>v.date===today&&v.status!=='Cancelled');const n7=pre.filter(v=>v.status==='Planned'&&v.date>today&&dDiff(v.date)<=7);const d30=v=>v.date>=dISO(-30)&&v.date<=today;
      const c30=pre.filter(v=>d30(v)&&v.status==='Completed');const ci30=pre.filter(v=>d30(v)&&v.checkIn);const inside=ci30.filter(v=>v.checkIn.ok).length;const m30=pre.filter(v=>d30(v)&&st(v)==='Missed');const avg=c30.length?Math.round(c30.reduce((a,v)=>a+v.checkOut.mins,0)/c30.length):0;
      const goT=t=>()=>setVv({view:'list',tab:t});const cp=ci30.length?Math.round(inside/ci30.length*100):0;
      r.vStats=[{label:'Today',value:tv.length+' visit'+(tv.length===1?'':'s'),sub:tv.filter(v=>v.status==='Completed').length+' completed · '+tv.filter(v=>v.status==='Checked in').length+' in progress',fg:'#0B1630',onClick:goT('today')},{label:'Next 7 days',value:num(n7.length),sub:'Planned visits',fg:'#0B1630',onClick:goT('upcoming')},{label:'Completed · 30 days',value:num(c30.length),sub:'Average '+avg+' min on site',fg:'#127A4D',onClick:goT('completed')},{label:'Check-ins inside geofence',value:ci30.length?cp+'%':'—',sub:(ci30.length-inside)+' of '+ci30.length+' outside '+GEO+' m',fg:cp>=90?'#127A4D':'#9A5C00',onClick:goT('completed')},{label:'Missed · 30 days',value:num(m30.length),sub:'Planned but not checked in',fg:m30.length?'#C2362B':'#127A4D',onClick:goT('missed')}];
      const T=[['today','Today',v=>v.date===today&&v.status!=='Cancelled'],['upcoming','Upcoming',v=>v.status==='Planned'&&v.date>today],['progress','In progress',v=>v.status==='Checked in'],['completed','Completed',v=>v.status==='Completed'],['missed','Missed',v=>st(v)==='Missed'],['cancelled','Cancelled',v=>v.status==='Cancelled'],['all','All',()=>true]];
      const tab=T.find(t=>t[0]===vv.tab)||T[0];
      r.vTabs=T.map(t=>{const a=t[0]===tab[0];return{label:t[1],count:pre.filter(t[2]).length,line:a?'#1747C4':'transparent',fg:a?'#1747C4':'#4F5B76',cbg:a?(t[0]==='missed'?'#C2362B':'#1747C4'):'#EEF1F6',cfg:a?'#fff':'#4F5B76',onClick:()=>setVv({tab:t[0]})};});
      const desc=['completed','missed','cancelled','all'].includes(tab[0]);const fl=pre.filter(tab[2]).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)*(desc?-1:1));
      const per=vv.per,pages=Math.max(1,Math.ceil(fl.length/per)),pg=Math.min(vv.page,pages),s0=Math.max(1,Math.min(pg-2,pages-4));const nums=[];for(let i=s0;i<=Math.min(pages,s0+4);i++)nums.push({label:i,bg:i===pg?'#1747C4':'#fff',fg:i===pg?'#fff':'#0B1630',border:i===pg?'#1747C4':'#D5DCE8',onClick:()=>this.setState(x=>({vv:{...x.vv,page:i}}))});
      r.vPg={info:fl.length?'Showing '+((pg-1)*per+1)+'–'+Math.min(pg*per,fl.length)+' of '+fl.length:'',nums,noPrev:pg<=1,noNext:pg>=pages,prevOp:pg>1?1:.4,nextOp:pg<pages?1:.4,prev:()=>this.setState(x=>({vv:{...x.vv,page:Math.max(1,pg-1)}})),next:()=>this.setState(x=>({vv:{...x.vv,page:Math.min(pages,pg+1)}})),perOpts:[10,25,50].map(n=>({label:n,bg:n===per?'#0B1630':'#fff',fg:n===per?'#fff':'#0B1630',onClick:()=>setVv({per:n})}))};
      r.vRows=fl.slice((pg-1)*per,pg*per).map(v=>{const S=st(v),dd=dDiff(v.date);return{...kind(v.rel),...act(v),...gpsTxt(v),when:(dd===0?'Today':dd===1?'Tomorrow':dd===-1?'Yesterday':fmtD(v.date))+' · '+v.time,whenW:dd===0?800:600,whenFg:dd===0?'#1747C4':'#0B1630',dur:v.checkOut?v.checkOut.mins+' min on site':v.dur+' min planned',name:v.name,city:v.city+(v.sub?' · '+v.sub:''),vtype:v.vtype,purpose:v.purpose,owner:ownerName(v.owner),joint:v.joint?'With '+v.joint:'',status:S,sfg:VSC[S][0],sbg:VSC[S][1],onOpen:()=>this.openVisit(v.id)};});
      const wk=isoAdd(monOf(today),7*vv.week);
      r.vWeek=Array.from({length:7},(_,i)=>{const d=isoAdd(wk,i);const L=pre.filter(v=>v.date===d).sort((a,b)=>a.time.localeCompare(b.time));const isT=d===today;const dt=new Date(d+'T00:00:00');
        return{label:dt.toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short'}),count:L.length?L.length+' visit'+(L.length>1?'s':''):'',bg:isT?'#F3F7FF':'#fff',border:isT?'#1747C4':'#E2E7F0',fg:isT?'#1747C4':'#0B1630',empty:!L.length,items:L.map(v=>{const S=st(v);return{time:v.time,status:S,sfg:VSC[S][0],name:v.name,vtype:v.vtype,ownerI:v.owner,onOpen:()=>this.openVisit(v.id)};})};});
      const we=isoAdd(wk,6);r.vWeekLabel=fmtDS(wk)+' – '+fmtD(we);
      const mem=this.assignable(role);
      r.vPeople=mem.map(k=>{const M=pre.filter(v=>v.owner===k);const m30a=M.filter(d30);const done=m30a.filter(v=>v.status==='Completed');const ci=m30a.filter(v=>v.checkIn);const ins=ci.filter(v=>v.checkIn.ok).length;const miss=m30a.filter(v=>st(v)==='Missed').length;
        const last=M.filter(v=>v.checkIn).sort((a,b)=>(b.date+b.checkIn.t).localeCompare(a.date+a.checkIn.t))[0];const av=done.length?Math.round(done.reduce((a,v)=>a+v.checkOut.mins,0)/done.length):0;
        return{name:EMP[k][0],initials:k,today:M.filter(v=>v.date===today&&v.status!=='Cancelled').length,planned:m30a.filter(v=>v.status!=='Cancelled').length,done:done.length,missed:miss,missFg:miss?'#C2362B':'#0B1630',comp:ci.length?Math.round(ins/ci.length*100)+'%':'—',avg:av?av+' min':'—',last:last?last.name:'No check-ins yet',lastSub:last?fmtDS(last.date)+' '+last.checkIn.t+' · '+fmtM(last.checkIn.dist)+' from site':'',bg:vv.emp===k?'#F3F7FF':'#fff',onClick:()=>this.setState(x=>({vv:{...x.vv,emp:x.vv.emp===k?'':k}}))};});
      if(vv.emp&&EMP[vv.emp]){const stops=VD.filter(v=>v.owner===vv.emp&&v.date===today&&v.status!=='Cancelled').sort((a,b)=>a.time.localeCompare(b.time));let prev=null,tot=0;
        r.vRoute={name:EMP[vv.emp][0],empty:!stops.length,stops:stops.map((v,i)=>{const pt=v.checkIn?[v.checkIn.lat,v.checkIn.lng]:[v.lat,v.lng];const leg=prev?hav(prev,pt):0;tot+=leg;prev=pt;const S=st(v);return{n:i+1,bg:VSC[S][0],time:v.time,name:v.name,city:v.city,status:S+(v.checkIn?' · in '+v.checkIn.t:''),leg:i?fmtM(leg)+' from previous stop':'First stop',onOpen:()=>this.openVisit(v.id)};})};
        r.vRoute.sub=stops.length+' stop'+(stops.length===1?'':'s')+' · about '+fmtM(tot)+' between sites · '+stops.filter(v=>v.status==='Completed').length+' completed';}
      r.vHasRoute=!!vv.emp&&view==='people';
      const dd=(mk,label,val,opts,k)=>{const o=s.menu===mk;const cur=opts.find(x=>x[0]===val)||opts[0];return{label,value:cur[1],open:o,icon:o?'expand_less':'expand_more',border:val?'#1747C4':'#C9D3E6',bg:val?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===val,bg:x[0]===val?'#EEF3FD':'transparent',onClick:()=>setVv({[k]:x[0]})}))};};
      r.vFilters=(canAssign?[dd('vf-owner','Salesperson',vv.owner,[['','All']].concat(mem.map(k=>[k,EMP[k][0]])),'owner')]:[]).concat([dd('vf-type','Type',vv.type,[['','All types']].concat(VTYPE.map(x=>[x,x])),'type'),dd('vf-rel','Related to',vv.rel,[['','All records'],['C','Customers'],['L','Leads'],['O','Opportunities']],'rel')]);
      Object.assign(r,{vTitle:(role==='sales'?'My':role==='manager'?'Team':'All')+' visits',vSub:'Planned and completed customer visits with simulated GPS check-in · '+COMPANIES[s.company].name,vq:vv.q,onVq:e=>{const x=e.target.value;this.setState(z=>({vv:{...z.vv,q:x,page:1}}));},
        vIsList:view==='list',vShowTool:view!=='people',vIsWeek:view==='week',vIsPeople:view==='people',vWide:view==='list'&&avail>=720&&fl.length>0,vCards:view==='list'&&avail<720&&fl.length>0,vEmpty:view==='list'&&!fl.length,vEmptyTxt:tab[0]==='today'?'No visits today.':'No '+tab[1].toLowerCase()+' visits match these filters.',vHasPager:view==='list'&&fl.length>0,
        vPrevWeek:()=>this.setState(x=>({vv:{...x.vv,week:x.vv.week-1}})),vNextWeek:()=>this.setState(x=>({vv:{...x.vv,week:x.vv.week+1}})),vThisWeek:()=>this.setState(x=>({vv:{...x.vv,week:0}})),vCloseRoute:()=>this.setState(x=>({vv:{...x.vv,emp:''}}))});
    }
    if(s.page==='visit'){const V=VD.find(v=>v.id===s.visitId);if(!V)r.isVisitMissing=true;else{r.isVisit=true;const S=this.vstat(V),o=own(V),a=act(V),by=this.me();
      const A=(label,icon,onClick,kind2)=>({label,icon,onClick,bg:kind2==='g'?'#08705F':kind2==='p'?'#1747C4':'#fff',fg:kind2==='g'||kind2==='p'?'#fff':kind2==='d'?'#C2362B':'#0B1630',border:kind2==='g'?'#08705F':kind2==='p'?'#1747C4':kind2==='d'?'#F2C4BF':'#C9D3E6'});
      const rec=this.relRec(V.rel);const acts=[];if(rec)acts.push(A('Open '+(rec.src==='L'?'lead':rec.src==='O'?'opportunity':'customer'),'open_in_new',()=>this.openRec(rec.src,rec.rid)));
      if(a.canResched)acts.push(A('Reschedule','event_repeat',a.onResched));if(o&&(S==='Planned'||S==='Missed'))acts.push(A('Cancel','event_busy',()=>this.openModal('vs:cancel',[V.id],{}),'d'));if(a.canIn)acts.push(A('Check in','my_location',a.onIn,'g'));if(a.canOut)acts.push(A('Check out','logout',a.onOut,'p'));
      const step=(label,sub,done,cur,icon,last)=>({label,sub,icon:done?'check':icon,bg:done?'#0A8F7F':cur?'#1747C4':'#fff',fg:done||cur?'#fff':'#9AA6BE',border:done?'#0A8F7F':cur?'#1747C4':'#C9D3E6',lfg:cur?'#1747C4':done?'#0B1630':'#66718A',line:done?'#0A8F7F':'#D5DCE8',showLine:!last});
      r.vSteps=[step('Planned',fmtDS(V.date)+' · '+V.time,true,false,'event'),step('Checked in',V.checkIn?V.checkIn.t+' · '+fmtM(V.checkIn.dist):'—',!!V.checkIn,S==='Planned'&&V.date===today,'my_location'),step('Completed',V.checkOut?V.checkOut.t+' · '+V.checkOut.mins+' min':'—',!!V.checkOut,S==='Checked in','task_alt',true)];
      r.vHasBanner=S!=='Planned'&&S!=='Completed';r.vBanner=S==='Missed'?{bg:'#FDECEA',fg:'#8F2219',icon:'location_off',text:'Not checked in on '+fmtD(V.date)+'. Reschedule or cancel this visit.'}:S==='Cancelled'?{bg:'#EEF1F6',fg:'#2E3A55',icon:'event_busy',text:'Cancelled · '+V.cancelReason}:{bg:'#E3F4F1',fg:'#08584B',icon:'my_location',text:'Checked in at '+V.checkIn.t+'. Check out to record notes and feedback.'};
      const sc=0.2;const g=(c,title,icon,empty)=>{if(!c)return{title,icon,has:false,none:true,emptyTxt:empty,rows:[]};const dy=(c.lat-V.lat)*111320,dx=(c.lng-V.lng)*111320*Math.cos(V.lat*Math.PI/180);let px=dx*sc,py=-dy*sc;const mag=Math.hypot(px,py);if(mag>68){px=px/mag*68;py=py/mag*68;}
        return{title,icon,has:true,none:false,okTxt:c.ok?'Inside geofence':'Outside geofence',okBg:c.ok?'#E5F4EC':'#FFF4E0',okFg:c.ok?'#127A4D':'#9A5C00',dotL:(73+px)+'px',dotT:(73+py)+'px',dotC:c.ok?'#127A4D':'#D98A00',ring:c.ok?'rgba(18,122,77,.18)':'rgba(217,138,0,.2)',rows:[{k:'Time',v:fmtDS(V.date)+' · '+c.t},{k:'Coordinates',v:c.lat.toFixed(5)+', '+c.lng.toFixed(5)},{k:'Accuracy',v:'±'+c.acc+' m'},{k:'From site',v:fmtM(c.dist)}].concat(c.reason?[{k:'Reason',v:c.reason}]:[]).concat(c.mins?[{k:'Time on site',v:c.mins+' min'}]:[])};};
      r.vGps=[g(V.checkIn,'Check-in','my_location',S==='Missed'?'No check-in was recorded.':'Check in from the customer site to capture location.'),g(V.checkOut,'Check-out','logout','Check-out captures location, duration and meeting notes.')];r.vGpsCols=avail>=900?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)';
      r.vHasNotes=V.status==='Completed';r.vNoNotes=!r.vHasNotes;const oc=V.outcome==='Positive'?['#127A4D','#E5F4EC']:V.outcome==='Negative'?['#C2362B','#FDECEA']:['#4F5B76','#EEF1F6'];
      r.vFb={outcome:V.outcome||'—',ofg:oc[0],obg:oc[1],stars:[1,2,3,4,5].map(i=>i<=V.rating?1:0),rateTxt:V.rating?V.rating+' of 5':'Not rated',notes:V.notes||'',next:V.nextStep||'None recorded'};
      const ext=nm=>{const e=nm.split('.').pop().toLowerCase();return ['jpg','jpeg','png','heic'].includes(e)?'image':e==='pdf'?'picture_as_pdf':'description';};
      r.vFiles=V.files.map(x=>({name:x.name,size:x.size,by:x.by,when:fmtD(x.d),icon:ext(x.name),onRemove:()=>this.updVisit(V.id,v=>{v.files=v.files.filter(y=>y.id!==x.id);v.hist.push({k:'file',d:nowISO(),by,t:'Removed · '+x.name});return v;})}));r.vNoFiles=!V.files.length;
      r.vfileRef=this.vfileRef;r.pickVfile=()=>this.vfileRef.current&&this.vfileRef.current.click();
      r.onVfiles=e=>{const fs=[...e.target.files];if(!fs.length)return;const now=nowISO();const sz=b=>b>1048576?(b/1048576).toFixed(1)+' MB':Math.max(1,Math.round(b/1024))+' KB';this.updVisit(V.id,v=>{fs.forEach((x,i)=>{v.files.push({id:'VF'+Date.now()+i,name:x.name,size:sz(x.size),d:now,by});v.hist.push({k:'file',d:now,by,t:'Added · '+x.name});});return v;});e.target.value='';this.toast(fs.length+' file'+(fs.length>1?'s':'')+' added (stored as a record in the prototype)');};
      r.vTl=V.hist.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(h=>{const k=HK[h.k]||HK.edit;return{icon:k[0],fg:k[1],bg:k[2],text:h.t,by:h.by,when:fmtDT(h.d)};});
      const row=(k,v,ac)=>({k,v:v||'—',hasAct:!!ac,actIcon:ac?ac[0]:'',actTip:ac?ac[1]:'',onAct:ac?ac[2]:null});
      r.vSide=[{title:'Site',rows:[row('Address',V.addr),row('Coordinates',V.lat.toFixed(5)+', '+V.lng.toFixed(5)),row('Geofence',GEO+' m radius')]},{title:'Related record',rows:[row(kind(V.rel).kind[0]+kind(V.rel).kind.slice(1).toLowerCase(),rec?rec.label:V.name,rec?['open_in_new','Open',()=>this.openRec(rec.src,rec.rid)]:null)].concat(V.sub?[row('Context',V.sub)]:[])},{title:'People and time',rows:[row('Salesperson',ownerName(V.owner)),row('Joint visit',V.joint),row('Planned by',(V.hist[0]||{}).by),row('Planned',V.dur+' min'),row('Actual',V.checkOut?V.checkOut.mins+' min':'')]}];
      Object.assign(r,{visit:{...V,statusD:S,sfg:VSC[S][0],sbg:VSC[S][1],whenTxt:fmtD(V.date)+' · '+V.time,durTxt:V.dur+' min planned',ownerTxt:ownerName(V.owner)+(V.joint?' · with '+V.joint:'')},vActions:acts,vDetCols:avail>=1100?'minmax(0,1.8fr) minmax(280px,1fr)':'minmax(0,1fr)'});
    }}
    return r;}
  calVals(role,u,avail){const s=this.state;const r={isCalPage:s.page==='calendar',calViewBtns:[],calTypes:[],calFilters:[],calDow:[],calCells:[],calWeek:[],calHours:[],calSel:{rows:[],actions:[]},calAgenda:[]};if(!r.isCalPage)return r;
    const cv=s.calv,today=dISO(0),A=cv.anchor||today,canAssign=role!=='sales';const set=p=>this.setState(x=>({calv:{...x.calv,...p},menu:null}));
    const all=this.calEvents(role,s.company).filter(e=>!cv.owner||e.owner===cv.owner);
    let from,to,range;const dObj=iso=>new Date(iso+'T00:00:00');
    if(cv.view==='month'){const first=A.slice(0,8)+'01';const d=dObj(first);const last=isoAdd(first,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-1);from=monOf(first);to=isoAdd(monOf(last),6);range=d.toLocaleDateString('en-GB',{month:'long',year:'numeric'});}
    else if(cv.view==='week'){from=monOf(A);to=isoAdd(from,6);range=fmtDS(from)+' – '+fmtD(to);}else{from=A;to=A;range=dObj(A).toLocaleDateString('en-GB',{weekday:'long',day:'2-digit',month:'short',year:'numeric'});}
    const inR=all.filter(e=>e.date>=from&&e.date<=to);const ev=inR.filter(e=>cv.types[e.kind]);const by={};ev.forEach(e=>(by[e.date]=by[e.date]||[]).push(e));Object.values(by).forEach(L=>L.sort((a,b)=>(a.time||'00:00').localeCompare(b.time||'00:00')));
    const sel=all.find(e=>e.id===cv.sel);
    const fe=e=>({onClick:x=>{if(x&&x.stopPropagation)x.stopPropagation();set({sel:e.id});},fg:EVC[e.kind][0],bg:EVC[e.kind][1],border:cv.sel===e.id?EVC[e.kind][0]:'#E2E7F0',op:e.done?.55:1,td:e.status==='Completed'?'line-through':'none',time:e.time||'Any time',kindL:EVC[e.kind][2],title:e.title,sub:e.sub,status:e.status,label:(e.time?e.time+' ':'')+e.title});
    r.calViewBtns=[['month','Month','calendar_month'],['week','Week','calendar_view_week'],['day','Day','calendar_view_day']].map(b=>({label:b[1],icon:b[2],bg:cv.view===b[0]?'#0B1630':'transparent',fg:cv.view===b[0]?'#fff':'#4F5B76',onClick:()=>set({view:b[0]})}));
    r.calTypes=Object.keys(EVC).map(k=>{const on=cv.types[k];return{label:EVC[k][2]+'s',c:EVC[k][0],count:inR.filter(e=>e.kind===k).length,bg:on?EVC[k][1]:'#fff',border:on?EVC[k][0]:'#D5DCE8',op:on?1:.55,onClick:()=>set({types:{...cv.types,[k]:!on}})};});
    if(canAssign){const mk='cal-owner',o=s.menu===mk;const opts=[['','Everyone']].concat(this.assignable(role).map(k=>[k,EMP[k][0]]));const cur=opts.find(x=>x[0]===cv.owner)||opts[0];r.calFilters=[{label:'Salesperson',value:cur[1],open:o,icon:o?'expand_less':'expand_more',border:cv.owner?'#1747C4':'#C9D3E6',bg:cv.owner?'#EEF3FD':'#fff',onToggle:()=>this.menu(mk),options:opts.map(x=>({label:x[1],active:x[0]===cv.owner,bg:x[0]===cv.owner?'#EEF3FD':'transparent',onClick:()=>set({owner:x[0]})}))}];}
    r.calDow=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    if(cv.view==='month'){const m0=A.slice(0,7);const n=Math.round((dObj(to)-dObj(from))/864e5)+1;r.calCells=Array.from({length:n},(_,i)=>{const d=isoAdd(from,i);const L=by[d]||[];const inM=d.slice(0,7)===m0;const isT=d===today;return{day:String(+d.slice(8)),h:'108px',bg:inM?'#fff':'#FAFBFD',nbg:isT?'#1747C4':'transparent',nfg:isT?'#fff':inM?'#0B1630':'#9AA6BE',ev:L.slice(0,3).map(fe),hasMore:L.length>3,more:'+'+(L.length-3)+' more',onClick:()=>set({view:'day',anchor:d,sel:''})};});}
    if(cv.view==='week')r.calWeek=Array.from({length:7},(_,i)=>{const d=isoAdd(from,i);const L=by[d]||[];const isT=d===today;return{label:dObj(d).toLocaleDateString('en-GB',{weekday:'short',day:'2-digit',month:'short'}),count:L.length?String(L.length):'',bg:isT?'#F3F7FF':'#fff',border:isT?'#1747C4':'#E2E7F0',fg:isT?'#1747C4':'#0B1630',ev:L.map(fe),onClick:()=>set({view:'day',anchor:d,sel:''})};});
    if(cv.view==='day'){const L=by[A]||[];const nowH=new Date().getHours();r.calHours=[{label:'All day',bg:'#FAFBFD',ev:L.filter(e=>!e.time).map(fe)}].concat(Array.from({length:13},(_,i)=>{const h=7+i;return{label:p2(h)+':00',bg:A===today&&h===nowH?'#F3F7FF':'#fff',ev:L.filter(e=>e.time&&+e.time.slice(0,2)===h).map(fe)};}));}
    const shift=cv.view==='month'?(n=>{const d=dObj(A.slice(0,8)+'01');d.setMonth(d.getMonth()+n);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-01';}):cv.view==='week'?(n=>isoAdd(A,7*n)):(n=>isoAdd(A,n));
    if(sel){const ownS=role!=='sales'||sel.owner==='AM';const B=(label,onClick,p)=>({label,onClick,bg:p?'#1747C4':'#fff',fg:p?'#fff':'#0B1630',border:p?'#1747C4':'#C9D3E6'});const acts=[];
      if(sel.vid){acts.push(B('Open visit',()=>this.openVisit(sel.vid),true));const V=s.visits.find(v=>v.id===sel.vid);if(V&&ownS&&V.status==='Planned'&&V.date===today)acts.push(B('Check in',()=>this.openModal('vs:checkin',[V.id],{mode:'site'})));}
      else if(sel.fid){acts.push(B('Open record',()=>this.openRec(sel.src,sel.rid,'fus')));if(ownS&&!sel.done){acts.push(B('Complete',()=>this.openModal('fu:complete',[],{rel:sel.src+':'+sel.rid,fid:sel.fid,outcome:'Neutral',logAct:true,next:false}),true));acts.push(B('Reschedule',()=>this.openModal('fu:resched',[],{rel:sel.src+':'+sel.rid,fid:sel.fid,date:dISO(Math.max(1,dDiff(sel.date)+1)),time:sel.time})));}}
      else if(sel.oid){acts.push(B('Open opportunity',()=>this.openOpp(sel.oid),true));if(ownS&&sel.id.startsWith('r-'))acts.push(B('Update next action',()=>{const O=s.opps.find(x=>x.id===sel.oid);this.openModal('op:next',[sel.oid],{nextAction:O?O.nextAction:'',nextDate:dISO(2)});}));}
      r.calSel={kindL:EVC[sel.kind][2],fg:EVC[sel.kind][0],bg:EVC[sel.kind][1],title:sel.title,rows:[{k:'Date',v:fmtD(sel.date)},{k:'Time',v:sel.time||'Any time'},{k:'Related to',v:sel.sub},{k:'Owner',v:EMP[sel.owner]?EMP[sel.owner][0]:'—'},{k:'Status',v:sel.status}].concat(sel.ftype?[{k:'Type',v:sel.ftype}]:[]),actions:acts};}
    const ag=cv.view==='day'?(by[A]||[]):ev.filter(e=>!e.done&&e.date>=today).sort((a,b)=>(a.date+(a.time||'00:00')).localeCompare(b.date+(b.time||'00:00'))).slice(0,8);
    r.calAgenda=ag.map(e=>({...fe(e),time:(cv.view==='day'?'':fmtDS(e.date)+' ')+(e.time||'any time')}));
    Object.assign(r,{calTitle:'Calendar',calSub:'Follow-ups, meetings, visits and reminders '+(role==='sales'?'on your records':role==='manager'?'for the West team':'across all regions'),calRange:range,calIsMonth:cv.view==='month',calIsWeek:cv.view==='week',calIsDay:cv.view==='day',calCols:avail>=1100?'minmax(0,1fr) 300px':'minmax(0,1fr)',
      calPrev:()=>set({anchor:shift(-1),sel:''}),calNext:()=>set({anchor:shift(1),sel:''}),calToday:()=>set({anchor:today,sel:''}),calHasSel:!!sel,calNoSel:!sel,calClearSel:()=>set({sel:''}),calAgendaTitle:cv.view==='day'?'Agenda for '+fmtDS(A):'Coming up',calNoAgenda:!ag.length});
    return r;}
  notifVals(role,u,avail){const s=this.state;const r={isNotifPage:s.page==='notifications',ncChips:[],ncGroups:[],ncPrefRows:[],ncRemind:[],ncDigest:[],ncQuiet:{}};if(!r.isNotifPage)return r;
    const nc=s.ncv||{f:'all',prefs:false},read=s.read,P=s.nprefs;const all=this.notifList(role,s.company);
    const FG=[['all','All'],['unread','Unread'],['lead','Leads',['lead']],['fu','Follow-ups',['followup','overdue']],['visit','Visits',['visit']],['opportunity','Opportunities',['opportunity']],['activity','Activities',['activity']],['announcement','Announcements',['announcement']]];
    const match=(n,k)=>k==='all'||(k==='unread'?!read[n[0]]:(FG.find(x=>x[0]===k)[2]||[]).includes(n[1]));
    r.ncChips=FG.map(x=>{const a=nc.f===x[0];return{label:x[1],count:all.filter(n=>match(n,x[0])).length,bg:a?'#0B1630':'#fff',fg:a?'#fff':'#0B1630',border:a?'#0B1630':'#D5DCE8',onClick:()=>this.setState(z=>({ncv:{...(z.ncv||{}),f:x[0]}}))};});
    const shown=all.filter(n=>match(n,nc.f));const setRead=(id,v)=>this.setState(z=>({read:{...z.read,[id]:v}}));
    const nav=n=>{setRead(n[0],true);if(n[5]){n[5]();return;}const pg={lead:'leads',opportunity:'opportunities',activity:'activities'}[n[1]];if(pg)this.go(pg==='leads'&&role!=='sales'&&n[0]==='m1'?'assign':pg);};
    r.ncGroups=[['today','Today'],['yesterday','Yesterday'],['earlier','Earlier']].map(([k,l])=>({label:l,items:shown.filter(n=>n[6]===k).map(n=>{const t=NTYPE[n[1]];const un=!read[n[0]];return{title:n[2],text:n[3],when:n[4],typeL:t[3],icon:t[0],ifg:t[1],ibg:t[2],unread:un,fw:un?800:600,bg:un?'#F7F9FE':'#fff',onOpen:()=>nav(n),onToggle:()=>setRead(n[0],!!un),toggleIcon:un?'mark_email_read':'mark_email_unread',toggleTip:un?'Mark as read':'Mark as unread'};})})).filter(g=>g.items.length);
    const setP=p=>{this.setState(z=>({nprefs:{...z.nprefs,...p}}));};
    const TYP=[['lead','Lead assignments'],['followup','Follow-up reminders'],['overdue','Overdue follow-ups'],['visit','Visit reminders'],['opportunity','Opportunity updates'],['activity','Activity assignments'],['announcement','Announcements']];
    r.ncPrefRows=TYP.map(([k,l])=>({label:l,icon:NTYPE[k][0],fg:NTYPE[k][1],ch:['inapp','email','push'].map(c=>{const on=P[c][k]!==false;return{aria:l+' '+c,bg:on?'#1747C4':'#C9D3E6',left:on?'17px':'3px',onClick:()=>setP({[c]:{...P[c],[k]:!on}})};})}));
    const opt=(key,list)=>list.map(([v,l])=>{const a=P[key]===v;return{label:l,bg:a?'#EEF3FD':'#fff',fg:a?'#1747C4':'#0B1630',border:a?'#1747C4':'#C9D3E6',onClick:()=>setP({[key]:v})};});
    r.ncRemind=opt('remind',[['15','15 min'],['30','30 min'],['60','1 hour'],['120','2 hours']]);r.ncDigest=opt('digest',[['off','Off'],['07:30','07:30'],['08:00','08:00'],['09:00','09:00']]);
    r.ncQuiet={bg:P.quiet?'#1747C4':'#C9D3E6',left:P.quiet?'19px':'3px',onClick:()=>setP({quiet:!P.quiet})};
    const un=all.filter(n=>!read[n[0]]).length;
    Object.assign(r,{ncSub:un+' unread of '+all.length+' · reminders update from your follow-ups, visits and opportunities',ncEmpty:!shown.length,ncMarkAll:()=>{const m={...s.read};all.forEach(n=>m[n[0]]=true);this.setState({read:m});this.toast('All notifications marked as read');},
      ncShowPrefs:!!nc.prefs,ncTogglePrefs:()=>this.setState(z=>({ncv:{...(z.ncv||{}),prefs:!(z.ncv||{}).prefs}})),ncPrefBg:nc.prefs?'#EEF3FD':'#fff',ncCols:nc.prefs&&avail>=1000?'minmax(0,1fr) 400px':'minmax(0,1fr)'});
    return r;}
  stages(role,sf){const O=this.oscoped(this.state.role,this.state.company).filter(o=>o.status==='Open');const R=this.state.orules;const st=OSTG.map(x=>{const L=O.filter(o=>o.stage===x);return[x,L.length,L.reduce((a,o)=>a+ocalc(o,R).inr.tcv,0)];});const max=Math.max(1,...st.map(x=>x[2]));const tot=Math.max(1,st.reduce((a,b)=>a+b[2],0));
    this._w=inr(O.reduce((a,o)=>a+ocalc(o,R).inr.w,0));this._ps=num(O.length)+' open · '+inr(st.reduce((a,b)=>a+b[2],0))+' total contract value';
    return st.map((x,i)=>({stage:OSHORT[x[0]],count:num(x[1]),value:inr(x[2]),pct:(x[2]/max*100)+'%',share:Math.round(x[2]/tot*100)+'%',c:OSGC[i],onClick:()=>this.goOpps({stage:x[0]})}));}
  pair(v,role,sf,title,sub){const p=PAIR[role];const max=Math.max(...p.a);v.pairTitle=title;v.pairSub=sub+' · Jun to Nov';v.weighted=this._w;v.pipeSub=this._ps;
    v.pairChart=MONTHS.map((m,i)=>({label:m,a:Math.round(p.a[i]*sf),b:Math.round(p.b[i]*sf),ah:(p.a[i]/max*80)+'%',bh:(p.b[i]/max*80)+'%',conv:Math.round(p.b[i]/p.a[i]*100)+'%',tip:`${m}: ${Math.round(p.a[i]*sf)} new leads, ${Math.round(p.b[i]*sf)} converted`}));}

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div className={S.s1}>

{(v?.isLogin) ? (<>
<div data-screen-label="Login" className={S.s2}>
{(v?.showLoginArt) ? (<>
<div className={S.s3}>
<div className={S.s4}>{v?.markWhite}<div className={S.s5}><span className={S.s6}>Prowess Business Suite</span><span className={S.s7}>Innovative Informatics Pvt. Ltd.</span></div></div>
<div className={S.s8}>
<div className={S.s9}>
<div className={S.s10}>{v?.markCrm40}<span className={S.s11}>Prowess CRM</span></div>
<p className={S.s12}>Leads, customers, opportunities, follow-ups and field visits for sales teams across every company and branch.</p>
</div>
<div className={S.s13}>
<div className={S.s14}><span className={S.s15}>key</span><div className={S.s16}><span className={S.s17}>Single sign-on</span><span className={S.s18}>Microsoft Entra ID, Google Workspace or any SAML 2.0 identity provider.</span></div></div>
<div className={S.s14}><span className={S.s15}>admin_panel_settings</span><div className={S.s16}><span className={S.s17}>Role-based access</span><span className={S.s18}>Data is scoped by company, branch and team for every user.</span></div></div>
<div className={S.s14}><span className={S.s15}>history</span><div className={S.s16}><span className={S.s17}>Audit trail</span><span className={S.s18}>Every sign-in, export and record change is logged with user, time and device.</span></div></div>
</div>
</div>
<div className={S.s9}>
<div className={S.s19}><span className={S.s20}>hub</span>Runs on its own, or alongside Prowess ERP, Tally, SAP Business One and other ERPs through Prowess Connect.</div>
<div className={S.s21}><span className={S.s22}></span>All services operational</div>
</div>
</div>
</>) : null}
<div className={S.s23}>
<div className={S.s24}>
{(v?.hideLoginArt) ? (<><div className={S.s25}>{v?.markCrm32}<span className={S.s26}>Prowess CRM</span></div></>) : null}
<div className={S.s27}></div>
<div className={S.s28}>
<button onClick={v?.changeLang} className={S.s29}><span className={S.s30}>language</span>English (India)<span className={S.s30}>expand_more</span></button>
<button onClick={v?.loginHelp} className={S.s29}><span className={S.s30}>help</span>Help</button>
</div>
</div>
<div data-scroll="1" className={S.s31}>
<div className={S.s32}>
<div className={S.s33}>
<div className={S.s34}>SI</div>
<div className={S.s35}><span className={S.s36}>Sahyadri Industrial Systems Pvt. Ltd.</span><span className={S.s37}>sahyadri.prowess.app</span></div>
<button onClick={v?.changeWorkspace} className={S.s38}>Change</button>
</div>
{(v?.stepCreds) ? (<>
<div className={S.s39}>
<div className={S.s40}><h1 className={S.s41}>Sign in</h1><span className={S.s42}>Use your organisation account or Prowess ID.</span></div>
<div className={S.s43}>
<button onClick={v?.ssoMs} className={S.s44}><span className={S.s45}><span className={S.s46}></span><span className={S.s47}></span><span className={S.s48}></span><span className={S.s49}></span></span>{v?.ssoMsLabel}</button>
<button onClick={v?.ssoGoogle} className={S.s44}><span className={S.s50}>G</span>{v?.ssoGLabel}</button>
<button onClick={v?.ssoSaml} className={S.s44}><span className={S.s51}>key</span>{v?.ssoSLabel}</button>
</div>
<div className={S.s52}><span className={S.s53}></span>or sign in with Prowess ID<span className={S.s53}></span></div>
<div className={S.s9}>
<label className={S.s54}>Employee ID or work email
<input value={v?.lid} onChange={v?.onLid} onKeyDown={v?.onLoginKey} placeholder="e.g. SIS-1042" autoComplete="username" className={S.s55} style={{'--v0': `1px solid ${v?.idBorder ?? ''}`}} />
{(v?.hasErrId) ? (<><span className={S.s56}>{v?.errId}</span></>) : null}
</label>
<label className={S.s54}><span className={S.s57}>Password<button onClick={v?.forgot} className={S.s58}>Forgot password?</button></span>
<div className={S.s59}><input type={v?.pwType} value={v?.lpw} onChange={v?.onLpw} onKeyDown={v?.onLoginKey} placeholder="Enter password" autoComplete="current-password" className={S.s60} style={{'--v0': `1px solid ${v?.pwBorder ?? ''}`}} /><button onClick={v?.togglePw} aria-label="Show password" className={S.s61}><span className={S.s62}>{v?.pwIcon}</span></button></div>
{(v?.hasErrPw) ? (<><span className={S.s56}>{v?.errPw}</span></>) : null}
</label>
<button onClick={v?.toggleRemember} className={S.s63}><span className={S.s64} style={{'--v0': `1.5px solid ${v?.remBorder ?? ''}`, '--v1': v?.remBg}}><span className={S.s65}>{v?.remIcon}</span></span>Keep me signed in on this device</button>
<button onClick={v?.signIn} className={S.s66}>{(v?.isLoading) ? (<>{v?.spinner}</>) : null}{v?.signLabel}</button>
</div>
</div>
</>) : null}
{(v?.stepMfa) ? (<>
<div className={S.s39}>
<button onClick={v?.backToCreds} className={S.s67}><span className={S.s30}>arrow_back</span>Back</button>
<div className={S.s40}><h1 className={S.s41}>Two-step verification</h1><span className={S.s68}>Enter the 6-digit code from your authenticator app for <b className={S.s69}>{v?.mfaUser}</b>.</span></div>
<label className={S.s54}>Verification code
<input value={v?.otp} onChange={v?.onOtp} onKeyDown={v?.onOtpKey} inputMode="numeric" autoComplete="one-time-code" maxLength="6" placeholder="000000" className={S.s70} style={{'--v0': `1px solid ${v?.otpBorder ?? ''}`}} />
{(v?.hasErrOtp) ? (<><span className={S.s56}>{v?.errOtp}</span></>) : null}
</label>
<button onClick={v?.toggleTrust} className={S.s63}><span className={S.s64} style={{'--v0': `1.5px solid ${v?.trustBorder ?? ''}`, '--v1': v?.trustBg}}><span className={S.s65}>{v?.trustIcon}</span></span>Trust this device for 30 days</button>
<button onClick={v?.verifyOtp} className={S.s66}>{(v?.isLoading) ? (<>{v?.spinner}</>) : null}{v?.verifyLabel}</button>
<div className={S.s71}><button onClick={v?.resendOtp} className={S.s72}>Send code by SMS</button><button onClick={v?.backupCode} className={S.s72}>Use a backup code</button></div>
</div>
</>) : null}
<div className={S.s73}>
<span className={S.s74}>Prototype · demo sign-in</span>
<div className={S.s75}>
{(v?.demoUsers || []).map((u, $index) => (<React.Fragment key={$index}><button onClick={u?.onClick} className={S.s76}><span className={S.s77}>{u?.role}</span><span className={S.s78}>{u?.name}</span></button></React.Fragment>))}
</div>
</div>
</div>
</div>
<div className={S.s79}>
<span className={S.s80}><span className={S.s65}>lock</span>Secured by Prowess ID · TLS encrypted · v1.0</span>
<div className={S.s81}><a href="#" className={S.s82}>Privacy</a><a href="#" className={S.s82}>Terms</a><a href="#" className={S.s82}>Security</a><span>© 2026 Innovative Informatics Pvt. Ltd.</span></div>
</div>
</div>
</div>
</>) : null}

{(v?.isApp) ? (<>
<div className={S.s83}>

{(v?.showSidebar) ? (<>
<aside data-screen-label="Sidebar" onMouseEnter={v?.sbEnter} onMouseLeave={v?.sbLeave} onFocus={v?.sbFocus} onBlur={v?.sbBlur} className={S.s84} style={{'--v0': v?.sbW, '--v1': v?.sbMr, '--v2': v?.sbPos, '--v3': v?.sbShadow}}>
<div className={S.s85}>
{v?.markCrm32}
{(v?.sbExpanded) ? (<><div className={S.s86}><span className={S.s87}>Prowess <span className={S.s88}>CRM</span></span><span className={S.s89}>Prowess Business Suite</span></div></>) : null}
{(v?.showCollapseBtn) ? (<><button onClick={v?.toggleCollapse} title={v?.collapseTitle} className={S.s90}><span className={S.s91}>{v?.collapseIcon}</span></button></>) : null}
</div>
<nav data-scroll="1" className={S.s92}>
{(v?.nav || []).map((g, $index) => (<React.Fragment key={$index}>
<div className={S.s93}>
{(g?.showLabel) ? (<><span className={S.s94}>{g?.label}</span></>) : null}
{(g?.showRule) ? (<><span className={S.s95}></span></>) : null}
{(g?.items || []).map((n, $index) => (<React.Fragment key={$index}>
<button onClick={n?.onClick} title={n?.label} className={S.s96} style={{'--v0': n?.bg, '--v1': n?.fg, '--v2': n?.fw, '--v3': n?.justify}}>
<span className={S.s97} style={{'--v0': `'FILL' ${n?.fill ?? ''}`}}>{n?.icon}</span>
{(n?.showLabel) ? (<><span className={S.s98}>{n?.label}</span></>) : null}
{(n?.hasBadge) ? (<>{(n?.showLabel) ? (<><span className={S.s99} style={{'--v0': n?.badgeBg}}>{n?.badge}</span></>) : null}{(n?.dot) ? (<><span className={S.s100} style={{'--v0': n?.badgeBg}}></span></>) : null}</>) : null}
</button>
</React.Fragment>))}
</div>
</React.Fragment>))}
</nav>
<div className={S.s101}>
<button onClick={v?.openHelp} title="Help and support" className={S.s102} style={{'--v0': v?.sbJustify}}><span className={S.s103}>help</span>{(v?.sbExpanded) ? (<><span>Help and support</span></>) : null}</button>
<button onClick={v?.logout} title="Sign out" className={S.s104} style={{'--v0': v?.sbJustify}}><span className={S.s103}>logout</span>{(v?.sbExpanded) ? (<><span>Sign out</span></>) : null}</button>
<button onClick={v?.goProfile} title={v?.user?.name} className={S.s105} style={{'--v0': v?.sbJustify}}>
<span className={S.s106}>{v?.user?.initials}</span>
{(v?.sbExpanded) ? (<><span className={S.s107}><span className={S.s108}>{v?.user?.name}</span><span className={S.s109}>{v?.user?.designation}</span></span></>) : null}
</button>
</div>
</aside>
</>) : null}
{(v?.sbSpacer) ? (<><div className={S.s110}></div></>) : null}
{(v?.drawerOpen) ? (<><div onClick={v?.closeDrawer} className={S.s111}></div></>) : null}

<div className={S.s112}>
<header className={S.s113}>
{(v?.showBurger) ? (<><button onClick={v?.openDrawer} aria-label="Open navigation" className={S.s114}><span className={S.s115}>menu</span></button></>) : null}
<div className={S.s116}>
{(v?.showCrumbs) ? (<><div className={S.s117}>{(v?.crumbs || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s28}><span className={S.s118} style={{'--v0': c?.fw, '--v1': c?.fg}}>{c?.t}</span>{(c?.sep) ? (<><span className={S.s119}>chevron_right</span></>) : null}</span></React.Fragment>))}</div></>) : null}
<span className={S.s120}>{v?.pageTitle}</span>
</div>

{(v?.showSearchInput) ? (<>
<div className={S.s121}>
<div className={S.s122} style={{'--v0': `1px solid ${v?.searchBorder ?? ''}`}}>
<span className={S.s123}>search</span>
<input ref={v?.searchRef} value={v?.q} onChange={v?.onQ} onFocus={v?.openSearch} placeholder="Search leads, customers, contacts…" className={S.s124} />
<span className={S.s125}>/</span>
</div>
{(v?.searchOpen) ? (<>
<div data-scroll="1" className={S.s126}>
<span className={S.s127}>{v?.searchHead}</span>
{(v?.results || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s128}><span className={S.s129} style={{'--v0': r?.bg, '--v1': r?.fg}}><span className={S.s130}>{r?.icon}</span></span><span className={S.s131}><span className={S.s132}>{r?.title}</span><span className={S.s133}>{r?.sub}</span></span><span className={S.s134}>{r?.type}</span></button></React.Fragment>))}
{(v?.noResults) ? (<><div className={S.s135}>No records match “{v?.q}” in your scope.</div></>) : null}
</div>
</>) : null}
</div>
</>) : null}
{(v?.showSearchIcon) ? (<><button onClick={v?.toggleMSearch} aria-label="Search" className={S.s114}><span className={S.s136}>search</span></button></>) : null}

<div className={S.s137}>
<button onClick={v?.toggleCreate} className={S.s138} style={{'--v0': `0 ${v?.createPad ?? ''}`}}><span className={S.s91}>add</span>{(v?.showCreateLabel) ? (<><span>Create</span></>) : null}</button>
{(v?.createOpen) ? (<>
<div className={S.s139}>
<span className={S.s140}>Quick create</span>
{(v?.createItems || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s141}><span className={S.s142}>{c?.icon}</span><span className={S.s27}>{c?.label}</span><span className={S.s143}>{c?.key}</span></button></React.Fragment>))}
</div>
</>) : null}
</div>

<prowess-lang variant="header" className={S.s144}></prowess-lang>
<div className={S.s137}>
<button onClick={v?.toggleNotif} aria-label="Notifications" className={S.s145} style={{'--v0': v?.notifBtnBg}}><span className={S.s136}>notifications</span>{(v?.hasUnread) ? (<><span className={S.s146}>{v?.unread}</span></>) : null}</button>
{(v?.notifOpen) ? (<>
<div className={S.s147} style={{'--v0': v?.notifRight}}>
<div className={S.s148}><span className={S.s149}>Notifications</span><button onClick={v?.markAllRead} className={S.s150}>Mark all as read</button></div>
<div className={S.s151}>{(v?.nfTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s152} style={{'--v0': `1px solid ${t?.border ?? ''}`, '--v1': t?.bg, '--v2': t?.fg}}>{t?.label}</button></React.Fragment>))}</div>
<div data-scroll="1" className={S.s153}>
{(v?.notifs || []).map((n, $index) => (<React.Fragment key={$index}><button onClick={n?.onClick} className={S.s154} style={{'--v0': n?.bg}}><span className={S.s155} style={{'--v0': n?.ibg, '--v1': n?.ifg}}><span className={S.s156}>{n?.icon}</span></span><span className={S.s157}><span className={S.s158}><span className={S.s159} style={{'--v0': n?.fw}}>{n?.title}</span><span className={S.s89}>{n?.when}</span></span><span className={S.s160}>{n?.text}</span></span>{(n?.unread) ? (<><span className={S.s161}></span></>) : null}</button></React.Fragment>))}
{(v?.noNotifs) ? (<><div className={S.s162}>You're all caught up.</div></>) : null}
</div>
<button onClick={v?.goNotifications} className={S.s163}>View all notifications</button>
</div>
</>) : null}
</div>

{(v?.showHelpBtn) ? (<>
<div className={S.s137}>
<button onClick={v?.toggleHelp} aria-label="Help" className={S.s164}><span className={S.s136}>help</span></button>
{(v?.helpOpen) ? (<>
<div className={S.s165}>
{(v?.helpItems || []).map((h, $index) => (<React.Fragment key={$index}><button onClick={h?.onClick} className={S.s166}><span className={S.s142}>{h?.icon}</span><span className={S.s93}><span className={S.s17}>{h?.t}</span><span className={S.s167}>{h?.d}</span></span></button></React.Fragment>))}
</div>
</>) : null}
</div>
</>) : null}

{(v?.showTenant) ? (<>
<div className={S.s137}>
<button onClick={v?.toggleTenant} className={S.s168}><span className={S.s169}>{v?.company?.short}</span><span className={S.s170}>{(v?.showTenantText) ? (<><span className={S.s171}>{v?.company?.label}</span></>) : null}<span className={S.s172}>{v?.branchLabel}</span></span><span className={S.s173}>expand_more</span></button>
{(v?.tenantOpen) ? (<>
<div className={S.s174}>
<span className={S.s175}>Companies you can access</span>
<div className={S.s176}>
{(v?.companies || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s177} style={{'--v0': c?.bg}}><span className={S.s178}>{c?.short}</span><span className={S.s131}><span className={S.s179}>{c?.name}</span><span className={S.s180}>{c?.code} · {c?.plan}</span></span>{(c?.active) ? (<><span className={S.s181}>check</span></>) : null}</button></React.Fragment>))}
</div>
<span className={S.s175}>Branch</span>
<div className={S.s182}>
{(v?.branchChips || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s183} style={{'--v0': `1px solid ${b?.border ?? ''}`, '--v1': b?.bg, '--v2': b?.fg}}>{b?.label}</button></React.Fragment>))}
</div>
<div className={S.s184}>
<div className={S.s185}><span className={S.s186}>{v?.company?.plan}</span><span className={S.s82}>{v?.company?.seats}</span></div>
{(v?.company?.features || []).map((f, $index) => (<React.Fragment key={$index}><div className={S.s187} style={{'--v0': f?.fg}}><span className={S.s188}>{f?.icon}</span>{f?.t}</div></React.Fragment>))}
<span className={S.s189}>Renews {v?.company?.renews} · Only companies linked to your Prowess ID are listed.</span>
</div>
</div>
</>) : null}
</div>
</>) : null}

{(v?.showDemoPill) ? (<>
<div className={S.s137}>
<button onClick={v?.toggleRole} title="Switch demo role" className={S.s190}><span className={S.s191}>DEMO</span>{v?.user?.role}<span className={S.s188}>expand_more</span></button>
{(v?.roleOpen) ? (<>
<div className={S.s192}>
<span className={S.s140}>View the prototype as</span>
{(v?.roleItems || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s193} style={{'--v0': r?.bg}}><span className={S.s194}>{r?.initials}</span><span className={S.s131}><span className={S.s179}>{r?.role} · {r?.name}</span><span className={S.s195}>{r?.scope}</span></span>{(r?.active) ? (<><span className={S.s181}>check</span></>) : null}</button></React.Fragment>))}
<span className={S.s196}>Simulated permissions. Access is enforced by the backend in production.</span>
</div>
</>) : null}
</div>
</>) : null}

<div className={S.s137}>
<button onClick={v?.toggleProfile} aria-label="Account menu" className={S.s197}><span className={S.s198}>{v?.user?.initials}</span></button>
{(v?.profileOpen) ? (<>
<div className={S.s199}>
<div className={S.s200}><span className={S.s201}>{v?.user?.initials}</span><span className={S.s202}><span className={S.s203}>{v?.user?.name}</span><span className={S.s195}>{v?.user?.designation}</span><span className={S.s204}>{v?.user?.empId} · {v?.user?.email}</span></span></div>
<div className={S.s205}>
{(v?.profileItems || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s141}><span className={S.s142}>{p?.icon}</span>{p?.label}</button></React.Fragment>))}
</div>
{(v?.showRoleInProfile) ? (<>
<div className={S.s206}><span className={S.s207}>Demo role</span><div className={S.s208}>{(v?.roleItems || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s209} style={{'--v0': `1px solid ${r?.border ?? ''}`, '--v1': r?.bg}}>{r?.role}</button></React.Fragment>))}</div></div>
</>) : null}
<button onClick={v?.logout} className={S.s210}><span className={S.s91}>logout</span>Sign out</button>
</div>
</>) : null}
</div>
</header>

{(v?.mSearchOpen) ? (<>
<div className={S.s211}>
<div className={S.s212}><span className={S.s123}>search</span><input value={v?.q} onChange={v?.onQ} autoFocus={true} placeholder="Search all records" className={S.s213} /><button onClick={v?.toggleMSearch} aria-label="Close search" className={S.s214}><span className={S.s91}>close</span></button></div>
{(v?.results || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s215}><span className={S.s129} style={{'--v0': r?.bg, '--v1': r?.fg}}><span className={S.s130}>{r?.icon}</span></span><span className={S.s131}><span className={S.s17}>{r?.title}</span><span className={S.s195}>{r?.type} · {r?.sub}</span></span></button></React.Fragment>))}
</div>
</>) : null}

<main data-scroll="1" className={S.s216} style={{'--v0': v?.mainOverflow}}>
<div className={S.s217} style={{'--v0': v?.mainPad, '--v1': v?.mainMax}}>

{(v?.isDashboard) ? (<>
<div data-screen-label={v?.dashLabel} className={S.s218}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.greeting}</h1><span title={v?.dashSub} className={S.s222}>{v?.dashSub}</span></div>
<div className={S.s223}><span className={S.s224}></span>Showing {v?.periodLabel} · {v?.scopeLabel}</div>
</div>

<div className={S.s225}>
<div className={S.s226}>
{(v?.periods || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s227} style={{'--v0': p?.bg, '--v1': p?.fg, '--v2': p?.shadow}}>{p?.label}</button></React.Fragment>))}
</div>
{(v?.isCustom) ? (<><div className={S.s228}><input type="date" value={v?.from} onChange={v?.onFrom} className={S.s229} /><span className={S.s230}>to</span><input type="date" value={v?.to} onChange={v?.onTo} className={S.s229} />{(v?.hasRangeErr) ? (<><span className={S.s231}>End date is before start date</span></>) : null}</div></>) : null}
<span className={S.s232}></span>
{(v?.filters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s173}>{f?.icon}</span></button>
{(f?.open) ? (<><div className={S.s236}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s237} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s238}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
{(v?.lockedFilters || []).map((l, $index) => (<React.Fragment key={$index}><span title="Fixed by your role" className={S.s239}><span className={S.s188}>lock</span><span className={S.s240}>{l?.label}</span><span className={S.s241}>{l?.value}</span></span></React.Fragment>))}
{(v?.filtersDirty) ? (<><button onClick={v?.resetFilters} className={S.s242}>Reset filters</button></>) : null}
</div>

<div className={S.s243} style={{'--v0': v?.kpiCols}}>
{(v?.kpis || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} title={`Open ${k?.label ?? ''}`} className={S.s244}>
<span className={S.s245}><span className={S.s246}>{k?.label}</span><span className={S.s247} style={{'--v0': k?.bg, '--v1': k?.fg}}><span className={S.s248}>{k?.icon}</span></span></span>
<span className={S.s249}>{k?.value}</span>
<span className={S.s250} style={{'--v0': k?.subFg}}>{k?.sub}</span>
</button></React.Fragment>))}
</div>

{(v?.isSales) ? (<>
<div className={S.s251} style={{'--v0': v?.twoCol}}>
<section className={S.s252}>
<div className={S.s253}><div className={S.s93}><span className={S.s203}>Monthly activity performance</span><span className={S.s195}>Calls, meetings and visits logged · Jun to Nov (to date)</span></div><button onClick={v?.goActivities} className={S.s254}>View activities</button></div>
<div className={S.s255}>{(v?.actLegend || []).map((l, $index) => (<React.Fragment key={$index}><span className={S.s256}><span className={S.s257} style={{'--v0': l?.c}}></span>{l?.t}</span></React.Fragment>))}<span className={S.s258}>Monthly target <b className={S.s69}>{v?.actTarget}</b></span></div>
<div className={S.s259}>
<div className={S.s260}>
<div className={S.s261} style={{'--v0': v?.actTargetPos}}></div>
{(v?.actChart || []).map((m, $index) => (<React.Fragment key={$index}><div className={S.s262}><span className={S.s263}>{m?.total}</span><div title={m?.tip} className={S.s264} style={{'--v0': m?.h, '--v1': m?.op}}>{(m?.segs || []).map((s, $index) => (<React.Fragment key={$index}><div className={S.s265} style={{'--v0': s?.h, '--v1': s?.c}}></div></React.Fragment>))}</div></div></React.Fragment>))}
</div>
<div className={S.s266}>{(v?.actChart || []).map((m, $index) => (<React.Fragment key={$index}><span className={S.s267}>{m?.label}</span></React.Fragment>))}</div>
</div>
</section>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Upcoming schedule</span><span className={S.s195}>Today and tomorrow</span></div><button onClick={v?.goCalendar} className={S.s254}>Open calendar</button></div>
<div className={S.s269}>
{(v?.schedule || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s270}><span className={S.s271}><span className={S.s272}>{e?.time}</span><span className={S.s273} style={{'--v0': e?.dayFg}}>{e?.day}</span></span><span className={S.s129} style={{'--v0': e?.bg, '--v1': e?.fg}}><span className={S.s130}>{e?.icon}</span></span><span className={S.s131}><span className={S.s132}>{e?.title}</span><span className={S.s133}>{e?.type} · {e?.party}</span></span></button></React.Fragment>))}
</div>
</section>
</div>
<div className={S.s251} style={{'--v0': v?.twoCol}}>
<section className={S.s252}>
<div className={S.s253}><div className={S.s93}><span className={S.s203}>Recent customer interactions</span><span className={S.s195}>Your latest logged touchpoints</span></div><button onClick={v?.goActivities} className={S.s254}>View all</button></div>
<div className={S.s274}>
{(v?.recent || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s275}><span className={S.s276} style={{'--v0': r?.bg, '--v1': r?.fg}}><span className={S.s248}>{r?.icon}</span></span><div className={S.s157}><div className={S.s277}><span className={S.s17}>{r?.party}</span><span className={S.s278}>{r?.type} · {r?.when}</span></div><span className={S.s279}>{r?.text}</span></div></div></React.Fragment>))}
</div>
</section>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Overdue follow-ups</span><span className={S.s231}>{v?.overdueCount} need action</span></div><button onClick={v?.goOverdue} className={S.s254}>View all</button></div>
<div className={S.s269}>
{(v?.overdue || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s280}><span className={S.s158}><span className={S.s17}>{o?.party}</span><span className={S.s281}>{o?.late}</span></span><span className={S.s282}>{o?.purpose}</span><span className={S.s278}>{o?.contact}</span></button></React.Fragment>))}
</div>
</section>
</div>
</>) : null}

{(v?.isManager) ? (<>
<div className={S.s251} style={{'--v0': v?.twoCol}}>
<section className={S.s252}>
<div className={S.s253}><div className={S.s93}><span className={S.s203}>{v?.pairTitle}</span><span className={S.s195}>{v?.pairSub}</span></div><button onClick={v?.goReports} className={S.s254}>Open report</button></div>
<div className={S.s255}><span className={S.s256}><span className={S.s283}></span>New leads</span><span className={S.s256}><span className={S.s284}></span>Converted</span><span className={S.s256}><span className={S.s285}></span>Conversion %</span></div>
<div className={S.s259}>
<div className={S.s286}>
{(v?.pairChart || []).map((m, $index) => (<React.Fragment key={$index}><div title={m?.tip} className={S.s287}><div className={S.s288}><span className={S.s289}>{m?.a}</span><div className={S.s290} style={{'--v0': m?.ah}}></div></div><div className={S.s288}><span className={S.s291}>{m?.b}</span><div className={S.s292} style={{'--v0': m?.bh}}></div></div></div></React.Fragment>))}
</div>
<div className={S.s266}>{(v?.pairChart || []).map((m, $index) => (<React.Fragment key={$index}><span className={S.s293}><span className={S.s294}>{m?.label}</span><span className={S.s295}>{m?.conv}</span></span></React.Fragment>))}</div>
</div>
</section>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Opportunity pipeline</span><span className={S.s195}>{v?.pipeSub}</span></div><button onClick={v?.goOpps} className={S.s254}>View pipeline</button></div>
<div className={S.s296}>
{(v?.stageRows || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s297}><span className={S.s71}><span className={S.s186}>{r?.stage} <span className={S.s235}>· {r?.count}</span></span><span className={S.s298}>{r?.value}</span></span><span className={S.s299}><span className={S.s300} style={{'--v0': r?.pct, '--v1': r?.c}}></span></span></button></React.Fragment>))}
<div className={S.s301}><span className={S.s302}>Weighted forecast</span><span className={S.s298}>{v?.weighted}</span></div>
</div>
</section>
</div>
<div className={S.s251} style={{'--v0': v?.halfCol}}>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Leads by employee</span><span className={S.s195}>Open leads owned and conversion rate</span></div><button onClick={v?.goLeads} className={S.s254}>View leads</button></div>
<div className={S.s303}><span className={S.s304}>assignment_late</span><span className={S.s305}><b>{v?.unassigned} leads</b> have no owner. Oldest is 4 days old.</span><button onClick={v?.goAssign} className={S.s306}>Assign leads</button></div>
<div className={S.s307}>
{(v?.empLeads || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s308}><span className={S.s309}>{e?.initials}</span><span className={S.s310}>{e?.name}</span><span className={S.s311}><span className={S.s312} style={{'--v0': e?.pct}}></span></span><span className={S.s313}>{e?.leads}</span><span className={S.s314}>{e?.conv}</span></button></React.Fragment>))}
</div>
</section>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Employee visit performance</span><span className={S.s195}>Completed against planned · {v?.periodLabel}</span></div><button onClick={v?.goVisits} className={S.s254}>View visits</button></div>
<div className={S.s315}>
{(v?.visitRows || []).map((v, $index) => (<React.Fragment key={$index}><button onClick={v?.onClick} className={S.s316}><span className={S.s71}><span className={S.s186}>{v?.name}</span><span><b>{v?.done}</b><span className={S.s317}> / {v?.planned}</span><span className={S.s318} style={{'--v0': v?.rateFg}}>{v?.rate}</span></span></span><span className={S.s319}><span className={S.s320} style={{'--v0': v?.pct}}></span></span></button></React.Fragment>))}
</div>
</section>
</div>
<section className={S.s252}>
<div className={S.s321}><div className={S.s93}><span className={S.s203}>Team follow-up performance</span><span className={S.s195}>{v?.periodLabel} · click a row to open that person's follow-ups</span></div><button onClick={v?.goFollowups} className={S.s254}>Monitor follow-ups</button></div>
{(v?.wideTables) ? (<>
<div className={S.s322}><span>Employee</span><span className={S.s323}>Due</span><span className={S.s323}>Completed</span><span className={S.s323}>Overdue</span><span>On-time completion</span></div>
{(v?.fuRows || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s324}><span className={S.s325}><span className={S.s326}>{r?.initials}</span>{r?.name}</span><span className={S.s323}>{r?.due}</span><span className={S.s323}>{r?.done}</span><span className={S.s327} style={{'--v0': r?.odFg}}>{r?.overdue}</span><span className={S.s25}><span className={S.s328}><span className={S.s329} style={{'--v0': r?.pct, '--v1': r?.barC}}></span></span><span className={S.s330}>{r?.rate}</span></span></button></React.Fragment>))}
</>) : null}
{(v?.cardTables) ? (<><div className={S.s331}>{(v?.fuRows || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s332}><span className={S.s333}>{r?.name}<span className={S.s298}>{r?.rate}</span></span><span className={S.s334}><span>Due <b className={S.s69}>{r?.due}</b></span><span>Done <b className={S.s69}>{r?.done}</b></span><span>Overdue <b className={S.s335} style={{'--v0': r?.odFg}}>{r?.overdue}</b></span></span></button></React.Fragment>))}</div></>) : null}
<div className={S.s336}></div>
</section>
</>) : null}

{(v?.isDirector) ? (<>
<div className={S.s251} style={{'--v0': v?.twoCol}}>
<section className={S.s252}>
<div className={S.s253}><div className={S.s93}><span className={S.s203}>{v?.pairTitle}</span><span className={S.s195}>{v?.pairSub}</span></div><button onClick={v?.goReports} className={S.s254}>Open report</button></div>
<div className={S.s255}><span className={S.s256}><span className={S.s283}></span>New leads</span><span className={S.s256}><span className={S.s284}></span>Converted</span><span className={S.s256}><span className={S.s285}></span>Conversion %</span></div>
<div className={S.s259}>
<div className={S.s286}>
{(v?.pairChart || []).map((m, $index) => (<React.Fragment key={$index}><div title={m?.tip} className={S.s287}><div className={S.s288}><span className={S.s289}>{m?.a}</span><div className={S.s290} style={{'--v0': m?.ah}}></div></div><div className={S.s288}><span className={S.s291}>{m?.b}</span><div className={S.s292} style={{'--v0': m?.bh}}></div></div></div></React.Fragment>))}
</div>
<div className={S.s266}>{(v?.pairChart || []).map((m, $index) => (<React.Fragment key={$index}><span className={S.s293}><span className={S.s294}>{m?.label}</span><span className={S.s295}>{m?.conv}</span></span></React.Fragment>))}</div>
</div>
</section>
<section className={S.s252}>
<div className={S.s321}><div className={S.s93}><span className={S.s203}>Sales pipeline distribution</span><span className={S.s195}>{v?.pipeSub}</span></div><button onClick={v?.goOpps} className={S.s254}>View pipeline</button></div>
<div className={S.s337}><div className={S.s338}>{(v?.stageRows || []).map((r, $index) => (<React.Fragment key={$index}><span title={`${r?.stage ?? ''} · ${r?.value ?? ''}`} className={S.s339} style={{'--v0': r?.share, '--v1': r?.c}}></span></React.Fragment>))}</div></div>
<div className={S.s340}>
{(v?.stageRows || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s341}><span className={S.s342} style={{'--v0': r?.c}}></span><span className={S.s343}>{r?.stage}</span><span className={S.s344}>{r?.count}</span><span className={S.s345}>{r?.value}</span><span className={S.s346}>{r?.share}</span></button></React.Fragment>))}
<div className={S.s301}><span className={S.s302}>Weighted forecast</span><span className={S.s298}>{v?.weighted}</span></div>
</div>
</section>
</div>
<div className={S.s251} style={{'--v0': v?.halfCol}}>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Lead source analysis</span><span className={S.s195}>Leads received and conversion by source · {v?.periodLabel}</span></div></div>
<div className={S.s307}>
{(v?.sources || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s347}><span className={S.s348}>{r?.label}</span><span className={S.s311}><span className={S.s312} style={{'--v0': r?.pct}}></span></span><span className={S.s349}>{r?.count}</span><span className={S.s350}>{r?.conv}</span></button></React.Fragment>))}
</div>
</section>
<section className={S.s252}>
<div className={S.s268}><div className={S.s93}><span className={S.s203}>Industry-wise business potential</span><span className={S.s195}>Open opportunity value by customer industry</span></div></div>
<div className={S.s307}>
{(v?.industries || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s347}><span className={S.s348}>{r?.label}</span><span className={S.s311}><span className={S.s320} style={{'--v0': r?.pct}}></span></span><span className={S.s351}>{r?.value}</span><span className={S.s352}>{r?.share}</span></button></React.Fragment>))}
</div>
</section>
</div>
<section className={S.s252}>
<div className={S.s321}><div className={S.s93}><span className={S.s203}>Business development by region</span><span className={S.s195}>{v?.periodLabel} · new customers and conversion; pipeline is current</span></div><button onClick={v?.goReports} className={S.s254}>Branch report</button></div>
{(v?.wideTables) ? (<>
<div className={S.s353}><span>Region · branch</span><span className={S.s323}>Leads</span><span className={S.s323}>New customers</span><span className={S.s323}>Active opps</span><span className={S.s323}>Pipeline</span><span className={S.s323}>Conversion</span></div>
{(v?.regions || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s354}><span className={S.s355}><span className={S.s186}>{r?.name}</span><span className={S.s278}>{r?.branch}</span></span><span className={S.s323}>{r?.leads}</span><span className={S.s323}>{r?.cust}</span><span className={S.s323}>{r?.opps}</span><span className={S.s356}>{r?.value}</span><span className={S.s327} style={{'--v0': r?.convFg}}>{r?.conv}</span></button></React.Fragment>))}
</>) : null}
{(v?.cardTables) ? (<><div className={S.s331}>{(v?.regions || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s332}><span className={S.s333}>{r?.name}<span className={S.s298}>{r?.value}</span></span><span className={S.s357}><span>Leads <b className={S.s69}>{r?.leads}</b></span><span>Customers <b className={S.s69}>{r?.cust}</b></span><span>Opps <b className={S.s69}>{r?.opps}</b></span><span>Conv. <b className={S.s335} style={{'--v0': r?.convFg}}>{r?.conv}</b></span></span></button></React.Fragment>))}</div></>) : null}
<div className={S.s336}></div>
</section>
<section className={S.s252}>
<div className={S.s321}><div className={S.s93}><span className={S.s203}>Employee performance ranking</span><span className={S.s195}>Ranked by won value · financial year to date</span></div><button onClick={v?.goReports} className={S.s254}>Full ranking</button></div>
{(v?.wideTables) ? (<>
<div className={S.s358}><span>Rank</span><span>Employee</span><span>Region</span><span className={S.s323}>Won value</span><span className={S.s323}>Open opps</span><span className={S.s323}>Conversion</span></div>
{(v?.ranking || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s359}><span className={S.s360} style={{'--v0': r?.rankBg, '--v1': r?.rankFg}}>{r?.rank}</span><span className={S.s325}><span className={S.s326}>{r?.initials}</span>{r?.name}</span><span className={S.s82}>{r?.region}</span><span className={S.s356}>{r?.won}</span><span className={S.s323}>{r?.opps}</span><span className={S.s361}>{r?.conv}</span></button></React.Fragment>))}
</>) : null}
{(v?.cardTables) ? (<><div className={S.s331}>{(v?.ranking || []).map((r, $index) => (<React.Fragment key={$index}><button onClick={r?.onClick} className={S.s362}><span className={S.s363} style={{'--v0': r?.rankBg, '--v1': r?.rankFg}}>{r?.rank}</span><span className={S.s112}><span className={S.s364}>{r?.name}</span><span className={S.s195}>{r?.region} · {r?.conv} conversion</span></span><span className={S.s365}>{r?.won}</span></button></React.Fragment>))}</div></>) : null}
<div className={S.s336}></div>
</section>
</>) : null}
</div>
</>) : null}

{(v?.isLeads) ? (<>
<div data-screen-label={v?.lpTitle} className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.lpTitle}</h1><span title={v?.lpSub} className={S.s222}>{v?.lpSub}</span></div>
<div className={S.s367}>
{(v?.hasViewBtns) ? (<><div className={S.s368}>{(v?.viewBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s369} style={{'--v0': b?.bg, '--v1': b?.fg}}><span className={S.s130}>{b?.icon}</span>{b?.label}</button></React.Fragment>))}</div></>) : null}
<button onClick={v?.newLead} className={S.s370}><span className={S.s91}>add</span>New lead</button>
</div>
</div>

{(v?.isAssignPage) ? (<>
<div className={S.s243} style={{'--v0': v?.aKpiCols}}>
{(v?.aKpis || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} className={S.s371}><span className={S.s372} style={{'--v0': k?.bg, '--v1': k?.fg}}><span className={S.s373}>{k?.icon}</span></span><span className={S.s374}><span className={S.s375}>{k?.label}</span><span className={S.s376}>{k?.value}</span><span className={S.s377}>{k?.sub}</span></span></button></React.Fragment>))}
</div>
<div data-scroll="1" className={S.s378}>{(v?.aTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}><span className={S.s30}>{t?.icon}</span>{t?.label}{(t?.hasCount) ? (<><span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></>) : null}</button></React.Fragment>))}</div>

{(v?.aIsQueue) ? (<>
<div className={S.s381} style={{'--v0': v?.aCols}}>
<section className={S.s252}>
<div className={S.s382}>
{(v?.aNoSel) ? (<>
<div className={S.s383}>
<div className={S.s384}><span className={S.s385}>search</span><input value={v?.aQ} onChange={v?.onAQ} placeholder="Search company, city, lead ID" className={S.s386} /></div>
<div className={S.s387}>{(v?.aPris || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s388} style={{'--v0': p?.bg, '--v1': p?.fg, '--v2': p?.sh}}>{p?.label}</button></React.Fragment>))}</div>
<button onClick={v?.toggleBreach} className={S.s389} style={{'--v0': `1px solid ${v?.aBreachBorder ?? ''}`, '--v1': v?.aBreachBg, '--v2': v?.aBreachFg}}><span className={S.s390}>timer_off</span>Beyond SLA only</button>
<div className={S.s391}>Sort{(v?.aSorts || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s392} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div>
<span className={S.s27}></span>
<button onClick={v?.distributeQ} className={S.s393}><span className={S.s51}>balance</span>Distribute…</button>
<button onClick={v?.acceptAll} className={S.s394}><span className={S.s30}>done_all</span>{v?.acceptAllLbl}</button>
</div>
</>) : null}
{(v?.aHasSel) ? (<>
<div className={S.s395}>
<span className={S.s272}>{v?.aSelN} selected</span>
<span className={S.s27}></span>
<button onClick={v?.acceptSel} className={S.s396}><span className={S.s30}>done_all</span>Accept suggestions</button>
<button onClick={v?.assignSel} className={S.s397}><span className={S.s30}>assignment_ind</span>Assign to one person…</button>
<button onClick={v?.distributeSel} className={S.s397}><span className={S.s30}>balance</span>Distribute…</button>
<button onClick={v?.clearASel} className={S.s398}>Clear</button>
</div>
</>) : null}
</div>
<div className={S.s399}><button onClick={v?.aSelAll} aria-label="Select all" className={S.s400} style={{'--v0': `1.5px solid ${v?.aAll?.cbBorder ?? ''}`, '--v1': v?.aAll?.cbBg}}><span className={S.s401}>{v?.aAll?.cbIcon}</span></button><span className={S.s375}>{v?.aShowing}</span></div>
<div className={S.s402}>
{(v?.aRows || []).map((r, $index) => (<React.Fragment key={$index}>
<div onClick={r?.open} className={S.s403} style={{'--v0': r?.bg}}>
<button onClick={r?.toggle} aria-label="Select lead" className={S.s400} style={{'--v0': `1.5px solid ${r?.cbBorder ?? ''}`, '--v1': r?.cbBg}}><span className={S.s401}>{r?.cbIcon}</span></button>
<div className={S.s404}><span className={S.s405}>{r?.company}</span><span className={S.s406}>{r?.name}</span><span className={S.s377}>{r?.meta}</span></div>
<div className={S.s407}><div className={S.s408}><span className={S.s409} style={{'--v0': r?.pbg, '--v1': r?.pfg}}>{r?.pri}</span><span className={S.s410}>{r?.value}</span></div><span className={S.s411} style={{'--v0': r?.wbg, '--v1': r?.wfg}}><span className={S.s401}>{r?.wIcon}</span>{r?.wait}</span></div>
{(r?.hasSug) ? (<><div className={S.s412}><span className={S.s413}>{r?.sugInit}</span><div className={S.s374}><span className={S.s414} style={{'--v0': r?.tagFg}}>{r?.tag}</span><span className={S.s415}>{r?.sugName}</span><span className={S.s133}>{r?.sugWhy}</span></div></div></>) : null}
{(r?.noSug) ? (<><div className={S.s416}><span className={S.s30}>person_off</span>No one in the region has capacity</div></>) : null}
<div className={S.s417}>
{(r?.hasSug) ? (<><button onClick={r?.accept} className={S.s418}><span className={S.s390}>check</span>Assign</button></>) : null}
<button onClick={r?.choose} title="Choose another owner" className={S.s419}>Other…</button>
</div>
</div>
</React.Fragment>))}
{(v?.aEmpty) ? (<><div className={S.s420}><span className={S.s421}><span className={S.s422}>task_alt</span></span><span className={S.s203}>{v?.aEmptyTitle}</span><span className={S.s423}>{v?.aEmptyText}</span></div></>) : null}
</div>
</section>
<section className={S.s252}>
<div className={S.s424}><span className={S.s203}>Team capacity</span><span className={S.s425}>{v?.aCapSub}</span></div>
<div className={S.s426}>
{(v?.aTeam || []).map((w, $index) => (<React.Fragment key={$index}><div onClick={w?.open} className={S.s427}>
<div className={S.s428} style={{'--v0': w?.op}}><span className={S.s309}>{w?.initials}</span><div className={S.s112}><span className={S.s415}>{w?.name}</span><span className={S.s278}>{w?.branch}</span></div><button onClick={w?.toggleAway} title="Toggle availability" className={S.s429} style={{'--v0': w?.awayBg, '--v1': w?.awayFg}}>{w?.awayLabel}</button></div>
<div className={S.s428} style={{'--v0': w?.op}}><span className={S.s328}><span className={S.s430} style={{'--v0': w?.pct, '--v1': w?.bar}}></span></span><span className={S.s431}>{w?.load}</span></div>
<span className={S.s432} style={{'--v0': w?.op}}>{w?.meta}</span>
</div></React.Fragment>))}
</div>
</section>
</div>
</>) : null}

{(v?.aIsRules) ? (<>
<div className={S.s381} style={{'--v0': v?.aCols}}>
<section className={S.s252}>
<div className={S.s433}><div className={S.s434}><span className={S.s203}>Assignment rules</span><span className={S.s425}>Rules are checked top to bottom. The first rule that matches assigns the lead, provided the person is available and under capacity. Anything left uses the fallback method.</span></div><button onClick={v?.addRule} className={S.s394}><span className={S.s30}>add</span>Add rule</button></div>
<div className={S.s435}>
{(v?.aRules || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s436}>
<span className={S.s437}>{r?.n}</span>
<div className={S.s438} style={{'--v0': r?.op}}><span className={S.s439}><span className={S.s235}>When </span><span className={S.s298}>{r?.cond}</span></span><span className={S.s440}><span className={S.s441}>subdirectory_arrow_right</span><span className={S.s235}>assign to</span><span className={S.s298}>{r?.to}</span><span className={S.s278}>· {r?.matches}</span></span></div>
<div className={S.s442}>
<button onClick={r?.toggle} aria-label="Turn rule on or off" className={S.s443} style={{'--v0': r?.swBg, '--v1': r?.swJ}}><span className={S.s444}></span></button>
<button onClick={r?.up} aria-label="Move up" className={S.s445} style={{'--v0': r?.upOp}}><span className={S.s30}>arrow_upward</span></button>
<button onClick={r?.down} aria-label="Move down" className={S.s445} style={{'--v0': r?.downOp}}><span className={S.s30}>arrow_downward</span></button>
<button onClick={r?.edit} aria-label="Edit rule" className={S.s446}><span className={S.s30}>edit</span></button>
<button onClick={r?.del} aria-label="Delete rule" className={S.s447}><span className={S.s30}>delete</span></button>
</div>
</div></React.Fragment>))}
{(v?.aNoRules) ? (<><div className={S.s448}>No rules yet. Every lead uses the fallback method.</div></>) : null}
<div className={S.s449}><span className={S.s450}><span className={S.s451}>more_horiz</span></span><span className={S.s452}><span className={S.s235}>Otherwise </span><span className={S.s298}>{v?.aFallback}</span></span></div>
</div>
<div className={S.s453}><span className={S.s454}>{v?.aRunTxt}</span><button onClick={v?.runRules} className={S.s455}><span className={S.s30}>play_arrow</span>Run on queue…</button></div>
</section>
<section className={S.s456}>
<div className={S.s43}><span className={S.s203}>Fallback method</span>
{(v?.aMethods || []).map((m, $index) => (<React.Fragment key={$index}><button onClick={m?.onClick} className={S.s457} style={{'--v0': `1.5px solid ${m?.border ?? ''}`, '--v1': m?.bg}}><span className={S.s458} style={{'--v0': m?.ifg}}>{m?.icon}</span><span className={S.s93}><span className={S.s410}>{m?.label}</span><span className={S.s425}>{m?.desc}</span></span></button></React.Fragment>))}
</div>
<div className={S.s459}><div className={S.s93}><span className={S.s410}>Capacity per person</span><span className={S.s195}>Open leads before no more are routed</span></div><div className={S.s460}><button onClick={v?.capDec} aria-label="Decrease" className={S.s461}><span className={S.s30}>remove</span></button><span className={S.s462}>{v?.aCap}</span><button onClick={v?.capInc} aria-label="Increase" className={S.s461}><span className={S.s30}>add</span></button></div></div>
<div className={S.s43}><div className={S.s93}><span className={S.s410}>Assignment SLA</span><span className={S.s195}>Leads waiting longer are flagged in the queue</span></div><div className={S.s463}>{(v?.aSlas || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s464} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></div>
<div className={S.s465}>
<div className={S.s459}><div className={S.s93}><span className={S.s410}>Assign new leads on arrival</span><span className={S.s425}>Website, IndiaMART and other incoming leads are routed straight away. Leads no one can take stay in the queue.</span></div><button onClick={v?.toggleAuto} aria-label="Toggle automatic assignment" className={S.s466} style={{'--v0': v?.aAutoBg, '--v1': v?.aAutoJ}}><span className={S.s444}></span></button></div>
<div><button onClick={v?.simLead} className={S.s467}><span className={S.s51}>bolt</span>Simulate an incoming lead</button></div>
</div>
</section>
</div>
</>) : null}

{(v?.aIsHist) ? (<>
<section className={S.s252}>
<div className={S.s468}>{(v?.aHistF || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s469} style={{'--v0': `1px solid ${c?.border ?? ''}`, '--v1': c?.bg, '--v2': c?.fg}}>{c?.label}</button></React.Fragment>))}</div>
<div className={S.s402}>
{(v?.aHist || []).map((h, $index) => (<React.Fragment key={$index}><div onClick={h?.open} className={S.s470}>
<span className={S.s471}>{h?.when}</span>
<div className={S.s472}><span className={S.s415}>{h?.company}</span><span className={S.s278}>{h?.id}</span></div>
<div className={S.s473}><span className={S.s474}>{(h?.hasFrom) ? (<><span className={S.s475}>{h?.from}</span><span className={S.s476}>arrow_forward</span></>) : null}<span className={S.s298}>{h?.to}</span></span>{(h?.hasNote) ? (<><span className={S.s133}>{h?.note}</span></>) : null}</div>
<span className={S.s477} style={{'--v0': h?.mbg, '--v1': h?.mfg}}>{h?.meth}</span>
<span className={S.s478}>by {h?.by}</span>
</div></React.Fragment>))}
{(v?.aHistEmpty) ? (<><div className={S.s479}>No assignments of this type yet.</div></>) : null}
{(v?.aHistMore) ? (<><button onClick={v?.aHistShowMore} className={S.s480}>{v?.aHistMoreTxt}</button></>) : null}
</div>
</section>
</>) : null}
</>) : null}

{(v?.showLeadList) ? (<>
{(v?.showTabs) ? (<>
<div data-scroll="1" className={S.s378}>{(v?.lTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}<span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></button></React.Fragment>))}</div>
</>) : null}

<div className={S.s481}>
{(v?.noSel) ? (<>
<div className={S.s383}>
<div className={S.s482}><span className={S.s173}>search</span><input value={v?.lq} onChange={v?.onLq} placeholder="Search name, company, mobile, city" className={S.s386} /></div>
<button onClick={v?.toggleAdv} className={S.s483} style={{'--v0': `1px solid ${v?.advBorder ?? ''}`, '--v1': v?.advBg}}><span className={S.s130}>tune</span>Filters{(v?.hasFCount) ? (<><span className={S.s484}>{v?.fCountBadge}</span></>) : null}</button>
<div className={S.s233}>
<button onClick={v?.toggleSaved} className={S.s485} style={{'--v0': `1px solid ${v?.savedBorder ?? ''}`}}><span className={S.s486}>bookmarks</span>{v?.savedLabel}<span className={S.s173}>expand_more</span></button>
{(v?.savedOpen) ? (<><div className={S.s487}>
{(v?.savedItems || []).map((v, $index) => (<React.Fragment key={$index}><div className={S.s488} style={{'--v0': v?.bg}}><button onClick={v?.onClick} className={S.s489}>{v?.label}<span className={S.s490}>{v?.tag}</span></button>{(v?.canDel) ? (<><button onClick={v?.onDel} title="Delete view" className={S.s491}><span className={S.s188}>delete</span></button></>) : null}</div></React.Fragment>))}
<button onClick={v?.saveCurrent} className={S.s492}><span className={S.s130}>bookmark_add</span>Save current view…</button>
</div></>) : null}
</div>
<span className={S.s27}></span>
{(v?.isListView) ? (<>
<div className={S.s233}>
<button onClick={v?.toggleCols} className={S.s493}><span className={S.s486}>view_column</span>Columns</button>
{(v?.colsOpen) ? (<><div className={S.s494}>
<span className={S.s495}>Visible columns</span>
{(v?.colItems || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s496}><span className={S.s497} style={{'--v0': `1.5px solid ${c?.cbBorder ?? ''}`, '--v1': c?.cbBg}}><span className={S.s498}>{c?.cbIcon}</span></span>{c?.label}</button></React.Fragment>))}
<button onClick={v?.resetCols} className={S.s499}>Reset to default</button>
</div></>) : null}
</div>
</>) : null}
<button onClick={v?.openExport} className={S.s393}><span className={S.s486}>download</span>Export</button>
</div>
</>) : null}
{(v?.hasSel) ? (<>
<div className={S.s395}>
<span className={S.s272}>{v?.selCount} selected</span>
{(v?.canSelectAll) ? (<><button onClick={v?.selectAll} className={S.s150}>Select all {v?.fCount} matching</button></>) : null}
<span className={S.s27}></span>
{(v?.canAssign) ? (<><button onClick={v?.bulkAssign} className={S.s396}><span className={S.s130}>assignment_ind</span>Assign</button></>) : null}
<button onClick={v?.bulkStatus} className={S.s397}><span className={S.s130}>swap_horiz</span>Change status</button>
<button onClick={v?.bulkExport} className={S.s397}><span className={S.s130}>download</span>Export</button>
<button onClick={v?.clearSel} className={S.s398}>Clear</button>
</div>
</>) : null}
{(v?.showAdv) ? (<>
<div className={S.s500}>
<div className={S.s501}><span className={S.s502}>Priority</span>{(v?.lPrio || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s503} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}</div>
{(v?.lFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s173}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s238}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
</div>
</>) : null}
{(v?.hasChips) ? (<>
<div className={S.s506}>
{(v?.activeChips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s507}>{c?.label}<button onClick={c?.onRemove} aria-label="Remove filter" className={S.s508}><span className={S.s509}>close</span></button></span></React.Fragment>))}
<button onClick={v?.clearAll} className={S.s510}>Clear all</button>
</div>
</>) : null}
</div>

{(v?.isListWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s513} style={{'--v0': v?.tblMin}}>
<div className={S.s514} style={{'--v0': v?.tblCols}}>
<div className={S.s515}><button onClick={v?.toggleAllPage} aria-label="Select page" className={S.s516} style={{'--v0': `1.5px solid ${v?.hcbBorder ?? ''}`, '--v1': v?.hcbBg}}><span className={S.s517}>{v?.hcbIcon}</span></button></div>
{(v?.hcols || []).map((h, $index) => (<React.Fragment key={$index}><button onClick={h?.onClick} className={S.s518} style={{'--v0': h?.fg, '--v1': h?.justify, '--v2': h?.pos, '--v3': h?.left, '--v4': h?.z}}>{h?.label}<span className={S.s519} style={{'--v0': h?.iconOp}}>{h?.sortIcon}</span></button></React.Fragment>))}
</div>
{(v?.lRows || []).map((r, $index) => (<React.Fragment key={$index}>
<div onClick={r?.open} className={S.s520} style={{'--v0': v?.tblCols, '--v1': r?.bg}}>
<div className={S.s521} style={{'--v0': r?.bg}}><button onClick={r?.toggle} aria-label="Select lead" className={S.s516} style={{'--v0': `1.5px solid ${r?.cbBorder ?? ''}`, '--v1': r?.cbBg}}><span className={S.s517}>{r?.cbIcon}</span></button></div>
{(r?.cells || []).map((c, $index) => (<React.Fragment key={$index}><div className={S.s522} style={{'--v0': c?.items, '--v1': c?.pos, '--v2': c?.left, '--v3': c?.z, '--v4': c?.bg}}>
{(c?.isText) ? (<><span className={S.s523} style={{'--v0': c?.fw, '--v1': c?.fg, '--v2': c?.ff}}>{c?.text}</span>{(c?.hasSub) ? (<><span className={S.s524}>{c?.sub}</span></>) : null}</>) : null}
{(c?.isBadge) ? (<><span className={S.s525} style={{'--v0': c?.bbg, '--v1': c?.bfg}}><span className={S.s526} style={{'--v0': c?.bfg}}></span>{c?.text}</span></>) : null}
{(c?.isOwner) ? (<><span className={S.s527}><span className={S.s528} style={{'--v0': c?.abg, '--v1': c?.afg}}>{c?.initials}</span><span className={S.s529} style={{'--v0': c?.fg}}>{c?.text}</span></span></>) : null}
</div></React.Fragment>))}
</div>
</React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isListCards) ? (<>
<div className={S.s43}>
{(v?.lCards || []).map((c, $index) => (<React.Fragment key={$index}><div onClick={c?.open} className={S.s530}>
<button onClick={c?.toggle} aria-label="Select lead" className={S.s531} style={{'--v0': `1.5px solid ${c?.cbBorder ?? ''}`, '--v1': c?.cbBg}}><span className={S.s517}>{c?.cbIcon}</span></button>
<div className={S.s532}>
<div className={S.s158}><span className={S.s203}>{c?.company}</span><span className={S.s533}>{c?.value}</span></div>
<span className={S.s282}>{c?.name} · <span className={S.s534}>{c?.id}</span></span>
<div className={S.s535}><span className={S.s536} style={{'--v0': c?.sbg, '--v1': c?.sfg}}>{c?.status}</span><span className={S.s536} style={{'--v0': c?.pbg, '--v1': c?.pfg}}>{c?.priority}</span><span className={S.s195}>{c?.owner}</span></div>
<span className={S.s537} style={{'--v0': c?.fuFg}}>Next follow-up: {c?.fu}</span>
</div>
</div></React.Fragment>))}
</div>
</>) : null}

{(v?.isKanban) ? (<>
<div data-scroll="1" className={S.s538}>
{(v?.kCols || []).map((k, $index) => (<React.Fragment key={$index}><div onDragOver={k?.onDragOver} onDrop={k?.onDrop} className={S.s539} style={{'--v0': k?.bg, '--v1': `1px solid ${k?.border ?? ''}`}}>
<div className={S.s540}><span className={S.s541}><span className={S.s542} style={{'--v0': k?.bgb, '--v1': k?.fg}}>{k?.status}</span><span className={S.s543}>{k?.count}</span></span><span className={S.s263}>{k?.total}</span></div>
<div data-scroll="1" className={S.s544}>
{(k?.cards || []).map((c, $index) => (<React.Fragment key={$index}><div draggable="true" onDragStart={c?.onDragStart} onClick={c?.open} className={S.s545}>
<div className={S.s546}><span className={S.s547}>{c?.company}</span><span className={S.s548} style={{'--v0': c?.pbg, '--v1': c?.pfg}}>{c?.priority}</span></div>
<span className={S.s167}>{c?.name}</span>
<div className={S.s549}><span className={S.s410}>{c?.value}</span><span className={S.s80}><span className={S.s550} style={{'--v0': c?.fuFg}}>{c?.fu}</span><span title={c?.owner} className={S.s551}>{c?.initials}</span></span></div>
</div></React.Fragment>))}
{(k?.more) ? (<><span className={S.s552}>{k?.moreText}</span></>) : null}
</div>
</div></React.Fragment>))}
</div>
<span className={S.s278}>Drag a card to another column to change its status. Moving to Lost asks for a reason.</span>
</>) : null}

{(v?.isLeadEmpty) ? (<>
<div className={S.s553}><span className={S.s554}><span className={S.s555}>search_off</span></span><span className={S.s149}>{v?.leadEmptyTxt}</span><span className={S.s282}>Clear filters or register a new lead.</span><div className={S.s556}><button onClick={v?.clearAll} className={S.s557}>Clear filters</button><button onClick={v?.newLead} className={S.s558}>New lead</button></div></div>
</>) : null}

{(v?.showPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.pageInfo}</span><span className={S.s28}>Rows{(v?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.prevPage} disabled={v?.hasNoPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.prevOp}}><span className={S.s130}>chevron_left</span></button>
{(v?.pnums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.nextPage} disabled={v?.hasNoNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.nextOp}}><span className={S.s130}>chevron_right</span></button>
</div>
</div>
</>) : null}
</>) : null}
</div>
</>) : null}

{(v?.isLeadMissing) ? (<>
<div className={S.s553}><span className={S.s563}>lock</span><span className={S.s149}>This lead is not in your scope</span><span className={S.s282}>It may belong to another team, company or role.</span><button onClick={v?.backToLeads} className={S.s557}>Back to leads</button></div>
</>) : null}

{(v?.isLead) ? (<>
<div data-screen-label="Lead detail" className={S.s564}>
<button onClick={v?.backToLeads} className={S.s565}><span className={S.s130}>arrow_back</span>All leads</button>
<section className={S.s566}>
<div className={S.s567}>
<div className={S.s568}>
<div className={S.s569}><span className={S.s570}>{v?.lead?.id}</span><span className={S.s571}>· Created {v?.lead?.createdTxt}</span></div>
<h1 className={S.s572}>{v?.lead?.company}</h1>
<span className={S.s42}>{v?.lead?.name} · {v?.lead?.city}, {v?.lead?.state}</span>
<div className={S.s573}><span className={S.s574} style={{'--v0': v?.lead?.sbg, '--v1': v?.lead?.sfg}}>{v?.lead?.status}</span><span className={S.s574} style={{'--v0': v?.lead?.pbg, '--v1': v?.lead?.pfg}}>{v?.lead?.priority}</span><span className={S.s575}>{v?.lead?.valueTxt}</span><span className={S.s294}>Owner · {v?.lead?.ownerName}</span></div>
</div>
<div className={S.s576}>
{(v?.lActions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s577} style={{'--v0': `1px solid ${a?.border ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}><span className={S.s130}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}
</div>
</div>
<div data-scroll="1" className={S.s578}>
{(v?.steps || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s579}><button onClick={p?.onClick} className={S.s580} style={{'--v0': p?.cursor, '--v1': p?.lfg}}><span className={S.s581} style={{'--v0': `1.5px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{(p?.showN) ? (<>{p?.n}</>) : null}<span className={S.s188}>{p?.icon}</span></span>{p?.label}</button>{(p?.showLine) ? (<><span className={S.s582} style={{'--v0': p?.line}}></span></>) : null}</div></React.Fragment>))}
</div>
{(v?.isLostL) ? (<><div className={S.s583}><span className={S.s130}>block</span>{v?.lostTxt}</div></>) : null}
{(v?.isConvL) ? (<><div className={S.s584}><span className={S.s130}>verified</span><span className={S.s27}>{v?.convTxt}</span><button onClick={v?.openConvCust} className={S.s585}>Open Customer 360</button></div></>) : null}
</section>
<div className={S.s381} style={{'--v0': v?.detCols}}>
<section className={S.s252}>
<div data-scroll="1" className={S.s586}>{(v?.ltabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s587} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}{(t?.hasCount) ? (<><span className={S.s588}>{t?.count}</span></>) : null}</button></React.Fragment>))}</div>
<div className={S.s589}>
{(v?.tabTimeline) ? (<>
<div className={S.s402}>
{(v?.tItems || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s590}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s188}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}
</div>
</>) : null}
{(v?.tabFus) ? (<>
{(v?.canFu) ? (<><div><button onClick={v?.addFu} className={S.s397}><span className={S.s130}>event_upcoming</span>Schedule follow-up</button></div></>) : null}
{(v?.fuItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s596}><div className={S.s277}><span className={S.s272}>{x?.purpose}</span><span className={S.s597} style={{'--v0': x?.sbg, '--v1': x?.sfg}}>{x?.status}</span></div><span className={S.s195}>{x?.type} · {x?.when}</span>{(x?.hasRemarks) ? (<><span className={S.s598}>{x?.remarks}</span></>) : null}{(x?.canAct) ? (<><div className={S.s599}><button onClick={x?.onComplete} className={S.s600}>Complete</button><button onClick={x?.onCancel} className={S.s601}>Cancel</button></div></>) : null}</div></React.Fragment>))}
</>) : null}
{(v?.tabActs) ? (<>
<div><button onClick={v?.addAct} className={S.s397}><span className={S.s130}>add_task</span>Add activity</button></div>
{(v?.actItems || []).map((a, $index) => (<React.Fragment key={$index}><div className={S.s602}><span className={S.s129} style={{'--v0': a?.bg, '--v1': a?.fg}}><span className={S.s130}>{a?.icon}</span></span><div className={S.s157}><div className={S.s277}><span className={S.s17}>{a?.type}</span><span className={S.s537} style={{'--v0': a?.ofg}}>{a?.outcome}</span></div><span className={S.s603}>{a?.summary}</span><span className={S.s278}>{a?.by} · {a?.when}</span></div></div></React.Fragment>))}
</>) : null}
{(v?.tabNotes) ? (<>
<div className={S.s43}><textarea value={v?.noteText} onChange={v?.onNote} rows="3" placeholder="Add a note visible to everyone with access to this lead" className={S.s604}></textarea><div><button onClick={v?.addNote} className={S.s605}>Add note</button></div></div>
{(v?.noteItems || []).map((n, $index) => (<React.Fragment key={$index}><div className={S.s606}><span className={S.s607}>{n?.text}</span><span className={S.s278}>{n?.by} · {n?.when}</span></div></React.Fragment>))}
</>) : null}
{(v?.tabFiles) ? (<>
<input type="file" ref={v?.fileRef} onChange={v?.onFiles} multiple={true} className={S.s608} />
<div><button onClick={v?.pickFile} className={S.s397}><span className={S.s130}>upload_file</span>Upload file</button></div>
{(v?.fileItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s609}><span className={S.s610}>{x?.icon}</span><div className={S.s35}><span className={S.s108}>{x?.name}</span><span className={S.s278}>{x?.size} · {x?.by} · {x?.when}</span></div><button onClick={x?.onRemove} aria-label="Remove file" className={S.s611}><span className={S.s130}>delete</span></button></div></React.Fragment>))}
</>) : null}
{(v?.tabEmpty) ? (<><div className={S.s612}>Nothing recorded yet.</div></>) : null}
</div>
</section>
<div className={S.s613}>
{(v?.sideCards || []).map((c, $index) => (<React.Fragment key={$index}><section className={S.s614}><span className={S.s615}>{c?.title}</span>
{(c?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s616}><span className={S.s317}>{r?.k}</span><span className={S.s617}>{r?.v}</span>{(r?.hasAct) ? (<><button onClick={r?.onAct} title={r?.actTip} className={S.s618}><span className={S.s188}>{r?.actIcon}</span></button></>) : null}</div></React.Fragment>))}
</section></React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isLeadForm) ? (<>
<div data-screen-label={v?.formLabel} className={S.s619}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.formTitle}</h1><span title={v?.formSub} className={S.s222}>{v?.formSub}</span></div>
<div className={S.s620}>{(v?.canCustomizeForm) ? (<><button onClick={v?.goFormBuilder} className={S.s621}><span className={S.s130}>dynamic_form</span>Customize form</button></>) : null}<button onClick={v?.cancelForm} className={S.s622}>Cancel</button>{(v?.isNewForm) ? (<><button onClick={v?.saveAnother} className={S.s622}>Save and add another</button></>) : null}<button onClick={v?.saveLead} className={S.s623}>{v?.saveLabel}</button></div></div>
{(v?.hasFormErr) ? (<><div className={S.s583}><span className={S.s130}>error</span>{v?.formErrTxt}</div></>) : null}
{(v?.hasDups) ? (<>
<div className={S.s624}>
<div className={S.s625}><span className={S.s91}>content_copy</span>{v?.dupTitle}</div>
{(v?.dupItems || []).map((d, $index) => (<React.Fragment key={$index}><div className={S.s626}><span className={S.s37}>{d?.id}</span><span className={S.s627}><span className={S.s410}>{d?.company}</span><span className={S.s195}>{d?.sub}</span></span><span className={S.s628}>{d?.why}</span><button onClick={d?.onOpen} className={S.s601}>Open</button></div></React.Fragment>))}
<div className={S.s367}>{(v?.canSaveAnyway) ? (<><button onClick={v?.saveAnyway} className={S.s629}>Save anyway</button></>) : null}<span className={S.s630}>{v?.dupHint}</span></div>
</div>
</>) : null}
{(v?.hasLiveDup) ? (<><div className={S.s631}><span className={S.s188}>info</span>Possible duplicate: {v?.liveDupTxt}</div></>) : null}
{(v?.formSecs || []).map((sec, $index) => (<React.Fragment key={$index}>
<section className={S.s632}>
<div className={S.s93}><span className={S.s203}>{sec?.title}</span><span className={S.s195}>{sec?.sub}</span></div>
<div className={S.s633} style={{'--v0': v?.formGrid}}>
{(sec?.fields || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s634} style={{'--v0': f?.span}}>
{(f?.hasLabel) ? (<><span className={S.s635}>{f?.label}{(f?.req) ? (<><span className={S.s636}> *</span></>) : null}</span></>) : null}
{(f?.isText) ? (<><input type={f?.type} value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} readOnly={f?.ro} className={S.s637} style={{'--v0': `1.5px solid ${f?.border ?? ''}`, '--v1': f?.bg}} /></>) : null}
{(f?.isArea) ? (<><textarea value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} rows="3" className={S.s638} style={{'--v0': `1.5px solid ${f?.border ?? ''}`}}></textarea></>) : null}
{(f?.isSelect) ? (<><button onClick={f?.onToggle} className={S.s639} style={{'--v0': `1.5px solid ${f?.border ?? ''}`, '--v1': f?.displayFg}}><span className={S.s640}>{f?.display}</span><span className={S.s123}>expand_more</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s641}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s642} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s238}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}</>) : null}
{(f?.isChips) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s643} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isMulti) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s644} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}><span className={S.s390}>{o?.mIcon}</span>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isCheck) ? (<><button onClick={f?.onCheck} className={S.s645}><span className={S.s646} style={{'--v0': `1.5px solid ${f?.checkBorder ?? ''}`, '--v1': f?.checkBg}}><span className={S.s517}>{f?.checkIcon}</span></span>{f?.text}</button></>) : null}
{(f?.isInfo) ? (<><div className={S.s647}>{f?.text}</div></>) : null}
{(f?.hasErr) ? (<><span className={S.s231}>{f?.err}</span></>) : null}
{(f?.hasHint) ? (<><span className={S.s294}>{f?.hint}</span></>) : null}
</div>
</React.Fragment>))}
</div>
</section>
</React.Fragment>))}
<div className={S.s648}><button onClick={v?.cancelForm} className={S.s622}>Cancel</button><button onClick={v?.saveLead} className={S.s623}>{v?.saveLabel}</button></div>
</div>
</>) : null}

{(v?.isCustList) ? (<>
<div data-screen-label="Customers" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.cpTitle}</h1><span title={v?.cpSub} className={S.s222}>{v?.cpSub}</span></div>
<div className={S.s367}><button onClick={v?.exportCust} className={S.s649}><span className={S.s51}>download</span>Export</button><button onClick={v?.newCust} className={S.s650}><span className={S.s62}>add</span>New customer</button></div>
</div>
<div data-scroll="1" className={S.s378}>{(v?.cTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}<span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></button></React.Fragment>))}</div>
<div className={S.s481}>
<div className={S.s383}>
<div className={S.s482}><span className={S.s385}>search</span><input value={v?.cq} onChange={v?.onCq} placeholder="Search name, code, GSTIN, contact, city" className={S.s386} /></div>
{(v?.cFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
</div>
{(v?.hasCChips) ? (<>
<div className={S.s506}>
{(v?.cChips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s507}>{c?.label}<button onClick={c?.onRemove} aria-label="Remove filter" className={S.s508}><span className={S.s65}>close</span></button></span></React.Fragment>))}
<button onClick={v?.clearC} className={S.s510}>Clear all</button>
</div>
</>) : null}
</div>
{(v?.cWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s652}>
<div className={S.s653}>
{(v?.cHcols || []).map((h, $index) => (<React.Fragment key={$index}><button onClick={h?.onClick} className={S.s654} style={{'--v0': h?.fg, '--v1': h?.justify}}>{h?.label}<span className={S.s655} style={{'--v0': h?.op}}>{h?.icon}</span></button></React.Fragment>))}
</div>
{(v?.cRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onClick} className={S.s656}>
<div className={S.s657}><span className={S.s658}>{r?.name}</span><span className={S.s377}><span className={S.s659}>{r?.code}</span> · {r?.loc}</span></div>
<div className={S.s660}><span className={S.s661} style={{'--v0': r?.cbg, '--v1': r?.cfg}}>{r?.category}</span></div>
<div className={S.s657}><span className={S.s662}>{r?.contact}</span><span className={S.s377}>{r?.contactSub}</span></div>
<div className={S.s660}><span className={S.s663} style={{'--v0': r?.gfg}}>{r?.gstin}</span></div>
<div className={S.s660}><span className={S.s525} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<div className={S.s664}><span className={S.s665}>{r?.initials}</span><span className={S.s662}>{r?.owner}</span></div>
<div className={S.s666}>{r?.open}</div>
<div className={S.s667}>{r?.last}</div>
</div></React.Fragment>))}
</div>
</div>
</div>
</>) : null}
{(v?.cCards) ? (<>
<div className={S.s43}>
{(v?.cRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onClick} className={S.s668}>
<div className={S.s546}><span className={S.s203}>{r?.name}</span><span className={S.s525} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<span className={S.s195}><span className={S.s659}>{r?.code}</span> · {r?.loc}</span>
<div className={S.s535}><span className={S.s536} style={{'--v0': r?.cbg, '--v1': r?.cfg}}>{r?.category}</span><span className={S.s195}>{r?.contact} · {r?.owner}</span></div>
</div></React.Fragment>))}
</div>
</>) : null}
{(v?.cEmpty) ? (<>
<div className={S.s553}><span className={S.s554}><span className={S.s422}>search_off</span></span><span className={S.s149}>{v?.cEmptyTxt}</span><span className={S.s282}>Clear filters or register a new customer.</span><div className={S.s556}><button onClick={v?.clearC} className={S.s493}>Clear filters</button><button onClick={v?.newCust} className={S.s558}>New customer</button></div></div>
</>) : null}
{(v?.cHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.cPg?.info}</span><span className={S.s28}>Rows{(v?.cPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.cPg?.prev} disabled={v?.cPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.cPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.cPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.cPg?.next} disabled={v?.cPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.cPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div>
</div>
</>) : null}
</div>
</>) : null}

{(v?.isCustMissing) ? (<>
<div className={S.s553}><span className={S.s669}>lock</span><span className={S.s149}>This customer is not in your scope</span><span className={S.s282}>It may belong to another team, company or role.</span><button onClick={v?.backToCusts} className={S.s493}>Back to customers</button></div>
</>) : null}

{(v?.isCust) ? (<>
<div data-screen-label="Customer 360" className={S.s564}>
<button onClick={v?.backToCusts} className={S.s565}><span className={S.s30}>arrow_back</span>All customers</button>
<section className={S.s566}>
<div className={S.s567}>
<div className={S.s568}>
<div className={S.s569}><span className={S.s570}>{v?.cust?.code}</span><span className={S.s571}>· Customer since {v?.cust?.sinceTxt}</span></div>
<h1 className={S.s572}>{v?.cust?.name}</h1>
<span className={S.s42}>{v?.cust?.industry} · {v?.cust?.city}, {v?.cust?.state}</span>
<div className={S.s573}><span className={S.s574} style={{'--v0': v?.cust?.sbg, '--v1': v?.cust?.sfg}}>{v?.cust?.status}</span><span className={S.s574} style={{'--v0': v?.cust?.cbg, '--v1': v?.cust?.cfg}}>{v?.cust?.category}</span><span className={S.s575}>{v?.cust?.gstTxt}</span><span className={S.s294}>Owner · {v?.cust?.ownerName}</span></div>
</div>
<div className={S.s576}>
{(v?.cActions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s577} style={{'--v0': `1px solid ${a?.border ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}><span className={S.s30}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}
</div>
</div>
{(v?.hasCBanner) ? (<><div className={S.s670} style={{'--v0': v?.cBanner?.bg, '--v1': v?.cBanner?.fg}}><span className={S.s30}>{v?.cBanner?.icon}</span>{v?.cBanner?.text}</div></>) : null}
<div className={S.s671}>
{(v?.cStats || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} className={S.s672}><span className={S.s375}>{k?.label}</span><span className={S.s673} style={{'--v0': k?.fg}}>{k?.value}</span><span className={S.s674}>{k?.sub}</span></button></React.Fragment>))}
</div>
</section>
<div className={S.s381} style={{'--v0': v?.cDetCols}}>
<section className={S.s252}>
<div data-scroll="1" className={S.s586}>{(v?.ctabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s587} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}{(t?.hasCount) ? (<><span className={S.s588}>{t?.count}</span></>) : null}</button></React.Fragment>))}</div>
<div className={S.s589}>
{(v?.ctTimeline) ? (<>
<span className={S.s278}>Customer events and the history of every linked lead, newest first.</span>
<div className={S.s402}>
{(v?.ctItems || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s675}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s451}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}
</div>
</>) : null}
{(v?.ctContacts) ? (<>
<div><button onClick={v?.addCContact} className={S.s397}><span className={S.s30}>person_add_alt</span>Add contact</button></div>
{(v?.cContacts || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s676}>
<span className={S.s677}>{x?.initials}</span>
<div className={S.s678}>
<div className={S.s679}><span className={S.s272}>{x?.name}</span>{(x?.primary) ? (<><span className={S.s680}>Primary</span></>) : null}<span className={S.s536} style={{'--v0': x?.sbg, '--v1': x?.sfg}}>{x?.status}</span></div>
<span className={S.s282}>{x?.role}</span>
<div className={S.s681}><span className={S.s28}><span className={S.s441}>call</span>{x?.mobile}</span><span className={S.s682}><span className={S.s441}>mail</span>{x?.email}</span></div>
</div>
<div className={S.s683}>{(x?.canPrimary) ? (<><button onClick={x?.onPrimary} className={S.s684}>Make primary</button></>) : null}{(x?.canEdit) ? (<><button onClick={x?.onEdit} aria-label="Edit contact" className={S.s685}><span className={S.s451}>edit</span></button></>) : null}</div>
</div></React.Fragment>))}
</>) : null}
{(v?.ctLeads) ? (<>
{(v?.canCFu) ? (<><div><button onClick={v?.addCLead} className={S.s397}><span className={S.s30}>add</span>New lead for this customer</button></div></>) : null}
{(v?.cLeadItems || []).map((l, $index) => (<React.Fragment key={$index}><button onClick={l?.onClick} className={S.s686}><span className={S.s37}>{l?.id}</span><span className={S.s627}><span className={S.s272}>{l?.name}</span><span className={S.s278}>{l?.owner} · created {l?.when}</span></span><span className={S.s410}>{l?.value}</span><span className={S.s525} style={{'--v0': l?.sbg, '--v1': l?.sfg}}><span className={S.s526} style={{'--v0': l?.sfg}}></span>{l?.status}</span></button></React.Fragment>))}
</>) : null}
{(v?.ctOpps) ? (<>
{(v?.canCFu) ? (<><div><button onClick={v?.addCOpp} className={S.s397}><span className={S.s30}>add_chart</span>New opportunity</button></div></>) : null}
{(v?.cOppItems || []).map((l, $index) => (<React.Fragment key={$index}><button onClick={l?.onClick} className={S.s686}><span className={S.s37}>{l?.id}</span><span className={S.s627}><span className={S.s272}>{l?.name}</span><span className={S.s278}>{l?.owner} · close {l?.close}</span></span><span className={S.s410}>{l?.value}</span><span className={S.s525} style={{'--v0': l?.sbg, '--v1': l?.sfg}}><span className={S.s526} style={{'--v0': l?.sfg}}></span>{l?.stage}</span></button></React.Fragment>))}
</>) : null}
{(v?.ctFus) ? (<>
{(v?.canCFu) ? (<><div><button onClick={v?.addCFu} className={S.s397}><span className={S.s30}>event_upcoming</span>Schedule follow-up</button></div></>) : null}
{(v?.cFuItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s596}><div className={S.s277}><span className={S.s272}>{x?.purpose}</span><span className={S.s597} style={{'--v0': x?.sbg, '--v1': x?.sfg}}>{x?.status}</span></div><span className={S.s195}>{x?.type} · {x?.when}</span>{(x?.hasRemarks) ? (<><span className={S.s603}>{x?.remarks}</span></>) : null}{(x?.canAct) ? (<><div className={S.s599}><button onClick={x?.onComplete} className={S.s600}>Complete</button><button onClick={x?.onCancel} className={S.s601}>Cancel</button></div></>) : null}</div></React.Fragment>))}
</>) : null}
{(v?.ctActs) ? (<>
<div><button onClick={v?.addCAct} className={S.s397}><span className={S.s30}>add_task</span>Add activity</button></div>
{(v?.cActItems || []).map((a, $index) => (<React.Fragment key={$index}><div className={S.s602}><span className={S.s129} style={{'--v0': a?.bg, '--v1': a?.fg}}><span className={S.s30}>{a?.icon}</span></span><div className={S.s157}><div className={S.s277}><span className={S.s687}>{a?.type}{(a?.hasSrc) ? (<><span className={S.s688}>{a?.src}</span></>) : null}</span><span className={S.s537} style={{'--v0': a?.ofg}}>{a?.outcome}</span></div><span className={S.s603}>{a?.summary}</span><span className={S.s278}>{a?.by} · {a?.when}</span></div></div></React.Fragment>))}
</>) : null}
{(v?.ctNotes) ? (<>
<div className={S.s43}><textarea value={v?.cnote} onChange={v?.onCnote} rows="3" placeholder="Add a note visible to everyone with access to this customer" className={S.s604}></textarea><div><button onClick={v?.addCnote} className={S.s605}>Add note</button></div></div>
{(v?.cNoteItems || []).map((n, $index) => (<React.Fragment key={$index}><div className={S.s606}><span className={S.s607}>{n?.text}</span><span className={S.s278}>{n?.by} · {n?.when}</span></div></React.Fragment>))}
</>) : null}
{(v?.ctFiles) ? (<>
<input type="file" ref={v?.cfileRef} onChange={v?.onCfiles} multiple={true} className={S.s608} />
<div><button onClick={v?.pickCfile} className={S.s397}><span className={S.s30}>upload_file</span>Upload document</button></div>
{(v?.cFileItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s609}><span className={S.s689}>{x?.icon}</span><div className={S.s35}><span className={S.s108}>{x?.name}</span><span className={S.s278}>{x?.size} · {x?.by} · {x?.when}</span></div><button onClick={x?.onRemove} aria-label="Remove file" className={S.s611}><span className={S.s30}>delete</span></button></div></React.Fragment>))}
</>) : null}
{(v?.ctEmpty) ? (<><div className={S.s612}>Nothing recorded yet.</div></>) : null}
</div>
</section>
<div className={S.s613}>
{(v?.cSide || []).map((c, $index) => (<React.Fragment key={$index}><section className={S.s614}><span className={S.s615}>{c?.title}</span>
{(c?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s616}><span className={S.s317}>{r?.k}</span><span className={S.s617}>{r?.v}</span>{(r?.hasAct) ? (<><button onClick={r?.onAct} title={r?.actTip} className={S.s618}><span className={S.s451}>{r?.actIcon}</span></button></>) : null}</div></React.Fragment>))}
</section></React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isContacts) ? (<>
<div data-screen-label="Contacts" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.kTitle}</h1><span title={v?.kSub} className={S.s222}>{v?.kSub}</span></div>
<button onClick={v?.newContact} className={S.s650}><span className={S.s62}>person_add_alt</span>New contact</button>
</div>
<div className={S.s225}>
<div className={S.s482}><span className={S.s385}>search</span><input value={v?.kq} onChange={v?.onKq} placeholder="Search name, mobile, email, customer" className={S.s386} /></div>
{(v?.kFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
<button onClick={v?.togglePrim} className={S.s690} style={{'--v0': `1px solid ${v?.kPrimBorder ?? ''}`, '--v1': v?.kPrimBg}}><span className={S.s651}>{v?.kPrimIcon}</span>Primary contacts only</button>
</div>
{(v?.kWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s691}>
<div className={S.s692}>
<span className={S.s693}>Contact</span><span className={S.s693}>Customer</span><span className={S.s693}>Department</span><span className={S.s693}>Mobile</span><span className={S.s693}>Email</span><span className={S.s693}>Status</span><span className={S.s693}>Account owner</span><span></span>
</div>
{(v?.kRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onOpen} className={S.s694}>
<div className={S.s695}><span className={S.s696}>{r?.initials}</span><span className={S.s697}><span className={S.s698}><span className={S.s658}>{r?.name}</span>{(r?.primary) ? (<><span className={S.s699}>Primary</span></>) : null}</span><span className={S.s377}>{r?.role}</span></span></div>
<div className={S.s657}><span className={S.s700}>{r?.cust}</span><span className={S.s701}>{r?.code}</span></div>
<div className={S.s702}>{r?.dept}</div>
<div className={S.s703}>{r?.mobile}</div>
<div className={S.s704}><span className={S.s640}>{r?.email}</span></div>
<div className={S.s705}><span className={S.s525} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<div className={S.s702}><span className={S.s640}>{r?.owner}</span></div>
<div className={S.s706}>{(r?.canEdit) ? (<><button onClick={r?.onEdit} aria-label="Edit contact" className={S.s685}><span className={S.s451}>edit</span></button></>) : null}</div>
</div></React.Fragment>))}
</div>
</div>
</div>
</>) : null}
{(v?.kCards) ? (<>
<div className={S.s43}>
{(v?.kRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onOpen} className={S.s707}>
<span className={S.s677}>{r?.initials}</span>
<div className={S.s678}><div className={S.s679}><span className={S.s203}>{r?.name}</span>{(r?.primary) ? (<><span className={S.s708}>Primary</span></>) : null}</div><span className={S.s282}>{r?.role} · {r?.cust}</span><span className={S.s709}>{r?.mobile}</span></div>
</div></React.Fragment>))}
</div>
</>) : null}
{(v?.kEmpty) ? (<>
<div className={S.s553}><span className={S.s554}><span className={S.s422}>search_off</span></span><span className={S.s149}>No contacts match these filters.</span><span className={S.s282}>Clear filters or add a contact to a customer.</span><div className={S.s556}><button onClick={v?.clearK} className={S.s493}>Clear filters</button><button onClick={v?.newContact} className={S.s558}>New contact</button></div></div>
</>) : null}
{(v?.kHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.kPg?.info}</span><span className={S.s28}>Rows{(v?.kPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.kPg?.prev} disabled={v?.kPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.kPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.kPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.kPg?.next} disabled={v?.kPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.kPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div>
</div>
</>) : null}
</div>
</>) : null}

{(v?.isOppHome) ? (<>
<div data-screen-label={v?.oScreenLabel} className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.opTitle}</h1><span title={v?.opSub} className={S.s222}>{v?.opSub}</span></div>
<div className={S.s367}>{(v?.oCanLayout) ? (<><label className={S.s710}>Layout<select value={v?.oLayout} onChange={v?.onOLayout} aria-label="Opportunity layout" className={S.s711}>{(v?.oLayoutOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.k}>{o?.label}</option></React.Fragment>))}</select></label></>) : null}
<div className={S.s368}>{(v?.oViewBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s712} style={{'--v0': b?.bg, '--v1': b?.fg}}><span className={S.s30}>{b?.icon}</span>{b?.label}</button></React.Fragment>))}</div>
<button onClick={v?.openRules} title="Calculation rules" className={S.s713}><span className={S.s51}>calculate</span>{v?.rulesLabel}</button>
<button onClick={v?.newOpp} className={S.s650}><span className={S.s62}>add</span>New opportunity</button>
</div>
</div>

{(v?.isODash) ? (<>
<div className={S.s714}>
{(v?.oKpis || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} className={S.s715}>
<div className={S.s245}><span className={S.s716}>{k?.label}</span><span className={S.s717} style={{'--v0': k?.bg, '--v1': k?.fg}}><span className={S.s451}>{k?.icon}</span></span></div>
<span className={S.s718}>{k?.value}</span>
<span className={S.s719} style={{'--v0': k?.subFg}}>{k?.sub}</span>
</button></React.Fragment>))}
</div>
<div className={S.s251} style={{'--v0': v?.oTwoCol}}>
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>Pipeline by stage</span><span className={S.s195}>Open opportunities · total contract value and weighted value</span></div></div>
<div className={S.s721}>{(v?.oFunnel || []).map((s, $index) => (<React.Fragment key={$index}><button onClick={s?.onClick} className={S.s722}><span className={S.s374}><span className={S.s108}>{s?.label}</span><span className={S.s189}>{s?.count} · {s?.prob}</span></span><span className={S.s723}><span className={S.s724} style={{'--v0': s?.pct, '--v1': s?.c}}></span></span><span className={S.s725}>{s?.tcv}</span><span className={S.s726}>{s?.w}</span></button></React.Fragment>))}<div className={S.s727}><span>TCV</span><span>Weighted</span></div></div></section>
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>Revenue mix</span><span className={S.s195}>How the open pipeline splits into one-time and recurring value</span></div></div>
<div className={S.s721}><div className={S.s728}><span className={S.s729} style={{'--v0': v?.oMix?.onePct}}></span><span className={S.s730} style={{'--v0': v?.oMix?.recPct}}></span></div>
{(v?.oMix?.rows || []).map((m, $index) => (<React.Fragment key={$index}><div className={S.s731}><span className={S.s732}><span className={S.s257} style={{'--v0': m?.c}}></span>{m?.k}</span><span className={S.s733}><span className={S.s734} style={{'--v0': m?.w}}>{m?.v}</span><span className={S.s189}>{m?.sub}</span></span></div></React.Fragment>))}
<span className={S.s735}>{v?.oMix?.note}</span></div></section>
</div>
<div className={S.s251} style={{'--v0': v?.oTwoCol}}>
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>Closing in the next 30 days</span><span className={S.s195}>Open opportunities by expected closure date</span></div></div>
<div className={S.s721}>{(v?.oClosing || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s736}><span className={S.s737}><span className={S.s738}>{c?.day}</span><span className={S.s739}>{c?.mon}</span></span><span className={S.s157}><span className={S.s415}>{c?.name}</span><span className={S.s377}>{c?.cust} · {c?.stage}</span></span><span className={S.s740}><span className={S.s410}>{c?.tcv}</span><span className={S.s741}>{c?.prob}</span></span></button></React.Fragment>))}{(v?.oNoClosing) ? (<><span className={S.s742}>Nothing expected to close in the next 30 days.</span></>) : null}</div></section>
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>Next actions</span><span className={S.s195}>Overdue and due in the next 7 days</span></div></div>
<div className={S.s721}>{(v?.oNextList || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s736}><span className={S.s129} style={{'--v0': c?.bg, '--v1': c?.fg}}><span className={S.s30}>{c?.icon}</span></span><span className={S.s157}><span className={S.s108}>{c?.action}</span><span className={S.s377}>{c?.name} · {c?.owner}</span></span><span className={S.s743} style={{'--v0': c?.fg}}>{c?.due}</span></button></React.Fragment>))}{(v?.oNoNext) ? (<><span className={S.s742}>No next actions due this week.</span></>) : null}</div></section>
</div>
<div className={S.s251} style={{'--v0': v?.oTwoColB}}>
{(v?.oShowPeople) ? (<>
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>By salesperson</span><span className={S.s195}>Open pipeline and closed results · click to view their opportunities</span></div></div>
<div className={S.s721}><div data-scroll="1" className={S.s512}><div className={S.s744}><div className={S.s745}><span>Salesperson</span><span className={S.s323}>Open</span><span className={S.s323}>TCV</span><span className={S.s323}>Weighted</span><span className={S.s323}>Won</span><span className={S.s323}>Win rate</span></div>{(v?.oPeople || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s746}><span className={S.s747}><span className={S.s748}>{p?.initials}</span><span className={S.s700}>{p?.name}</span></span><span className={S.s356}>{p?.open}</span><span className={S.s749}>{p?.tcv}</span><span className={S.s750}>{p?.w}</span><span className={S.s751}>{p?.won}</span><span className={S.s356}>{p?.rate}</span></button></React.Fragment>))}</div></div></div></section>
</>) : null}
<section className={S.s252}>
<div className={S.s720}><div className={S.s93}><span className={S.s203}>Why we lose</span><span className={S.s195}>Lost reasons · last 180 days</span></div></div>
<div className={S.s721}>{(v?.oLostR || []).map((l, $index) => (<React.Fragment key={$index}><div className={S.s752}><span className={S.s662}>{l?.k}</span><span className={S.s299}><span className={S.s753} style={{'--v0': l?.pct}}></span></span><span className={S.s356}>{l?.n}</span></div></React.Fragment>))}{(v?.oNoLost) ? (<><span className={S.s742}>No lost opportunities in this period.</span></>) : null}</div></section>
</div>
</>) : null}

{(v?.isOWork) ? (<>
{(v?.oShowTabs) ? (<>
<div data-scroll="1" className={S.s378}>{(v?.oTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}<span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></button></React.Fragment>))}</div>
</>) : null}
<div className={S.s481}>
<div className={S.s383}>
<div className={S.s754}><span className={S.s385}>search</span><input value={v?.oq} onChange={v?.onOq} placeholder="Search name, customer, product, ID, quotation ref" className={S.s386} /></div>
{(v?.oFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
<span className={S.s27}></span>
<button onClick={v?.exportOpps} className={S.s393}><span className={S.s51}>download</span>Export</button>
</div>
{(v?.hasOChips) ? (<><div className={S.s506}>{(v?.oChips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s507}>{c?.label}<button onClick={c?.onRemove} aria-label="Remove filter" className={S.s755}><span className={S.s65}>close</span></button></span></React.Fragment>))}<button onClick={v?.clearO} className={S.s510}>Clear all</button></div></>) : null}
</div>
{(v?.oSummaryBar) ? (<><div className={S.s756}>{(v?.oSumBits || []).map((b, $index) => (<React.Fragment key={$index}><span>{b?.k} <span className={S.s757}>{b?.v}</span></span></React.Fragment>))}</div></>) : null}
</>) : null}

{(v?.oWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s758}>
<div className={S.s759}>
{(v?.oHcols || []).map((h, $index) => (<React.Fragment key={$index}><button onClick={h?.onClick} className={S.s760} style={{'--v0': h?.fg, '--v1': h?.justify, '--v2': h?.pos, '--v3': h?.z}}>{h?.label}<span className={S.s655} style={{'--v0': h?.op}}>{h?.icon}</span></button></React.Fragment>))}
</div>
{(v?.oRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onClick} className={S.s761}>
<div className={S.s762}><span className={S.s658}>{r?.name}</span><span className={S.s377}><span className={S.s659}>{r?.id}</span> · {r?.type}</span></div>
<div className={S.s657}><span className={S.s700}>{r?.cust}</span><span className={S.s377}>{r?.contact}</span></div>
<div className={S.s763}><span className={S.s700}>{r?.stage}</span><span className={S.s764}>{(r?.segs || []).map((g, $index) => (<React.Fragment key={$index}><span className={S.s765} style={{'--v0': g}}></span></React.Fragment>))}</span></div>
<div className={S.s705}><span className={S.s766} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<div className={S.s767}><span className={S.s768}>{r?.tcv}</span><span className={S.s89}>{r?.tcvSub}</span></div>
<div className={S.s769}>{r?.w}</div>
<div className={S.s770}>{r?.prob}</div>
<div className={S.s771} style={{'--v0': r?.cfg, '--v1': r?.cfw}}>{r?.close}</div>
<div className={S.s657}><span className={S.s772}>{r?.next}</span><span className={S.s773} style={{'--v0': r?.nfg}}>{r?.nextDue}</span></div>
<div className={S.s664}><span className={S.s665}>{r?.initials}</span><span className={S.s662}>{r?.owner}</span></div>
</div></React.Fragment>))}
</div></div></div>
</>) : null}
{(v?.oCards) ? (<>
<div className={S.s43}>{(v?.oRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onClick} className={S.s668}>
<div className={S.s158}><span className={S.s203}>{r?.name}</span><span className={S.s533}>{r?.tcv}</span></div>
<span className={S.s282}>{r?.cust} · {r?.stage}</span>
<span className={S.s764}>{(r?.segs || []).map((g, $index) => (<React.Fragment key={$index}><span className={S.s765} style={{'--v0': g}}></span></React.Fragment>))}</span>
<div className={S.s774}><span className={S.s766} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span><span className={S.s537} style={{'--v0': r?.cfg}}>Close {r?.close}</span><span className={S.s195}>{r?.owner}</span></div>
</div></React.Fragment>))}</div>
</>) : null}
{(v?.oKanban) ? (<>
<div data-scroll="1" className={S.s538}>
{(v?.okCols || []).map((k, $index) => (<React.Fragment key={$index}><div onDragOver={k?.onDragOver} onDrop={k?.onDrop} className={S.s775} style={{'--v0': k?.bg, '--v1': `1px solid ${k?.border ?? ''}`}}>
<div className={S.s776} style={{'--v0': `3px solid ${k?.c ?? ''}`}}><div className={S.s245}><span className={S.s410}>{k?.stage}</span><span className={S.s777}>{k?.count}</span></div><div className={S.s778}><span>{k?.sub}</span><span className={S.s69}>{k?.total}</span></div></div>
<div data-scroll="1" className={S.s544}>
{(k?.cards || []).map((c, $index) => (<React.Fragment key={$index}><div draggable={c?.drag} onDragStart={c?.onDragStart} onClick={c?.open} className={S.s779} style={{'--v0': c?.cursor}}>
<div className={S.s780}><span className={S.s781}>{c?.name}</span>{(c?.hold) ? (<><span className={S.s782}>ON HOLD</span></>) : null}</div>
<span className={S.s195}>{c?.cust}</span>
<div className={S.s549}><span className={S.s402}><span className={S.s410}>{c?.tcv}</span><span className={S.s783}>{c?.rec}</span></span><span className={S.s80}><span className={S.s550} style={{'--v0': c?.cfg}}>{c?.close}</span><span title={c?.owner} className={S.s551}>{c?.initials}</span></span></div>
</div></React.Fragment>))}
{(k?.more) ? (<><span className={S.s552}>{k?.moreText}</span></>) : null}
</div></div></React.Fragment>))}
</div>
<span className={S.s278}>Drag a card to change its stage; probability follows the stage default unless it was set manually. Dropping on Won or Lost asks for closure details.</span>
</>) : null}
{(v?.oEmpty) ? (<>
<div className={S.s553}><span className={S.s554}><span className={S.s422}>search_off</span></span><span className={S.s149}>{v?.oEmptyTxt}</span><span className={S.s282}>Clear filters or register a new opportunity.</span><div className={S.s556}><button onClick={v?.clearO} className={S.s493}>Clear filters</button><button onClick={v?.newOpp} className={S.s558}>New opportunity</button></div></div>
</>) : null}
{(v?.oHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.oPg?.info}</span><span className={S.s28}>Rows{(v?.oPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.oPg?.prev} disabled={v?.oPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.oPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.oPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.oPg?.next} disabled={v?.oPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.oPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div></div></>) : null}
</div>
</>) : null}

{(v?.isOppMissing) ? (<>
<div className={S.s553}><span className={S.s669}>lock</span><span className={S.s149}>This opportunity is not in your scope</span><span className={S.s282}>It may belong to another team, company or role.</span><button onClick={v?.backToOpps} className={S.s493}>Back to opportunities</button></div>
</>) : null}

{(v?.isOpp) ? (<>
<div data-screen-label="Opportunity 360" className={S.s564}>
<button onClick={v?.backToOpps} className={S.s565}><span className={S.s30}>arrow_back</span>Opportunities</button>
<section className={S.s566}>
<div className={S.s567}>
<div className={S.s784}>
<div className={S.s569}><span className={S.s570}>{v?.opp?.id}</span><span>· {v?.opp?.type}</span><span>· Created {v?.opp?.createdTxt}</span></div>
<h1 className={S.s572}>{v?.opp?.name}</h1>
<button onClick={v?.openOppCust} className={S.s785}>{v?.opp?.custName} · {v?.opp?.cust}</button>
<div className={S.s573}><span className={S.s766} style={{'--v0': v?.opp?.sbg, '--v1': v?.opp?.sfg}}><span className={S.s526} style={{'--v0': v?.opp?.sfg}}></span>{v?.opp?.status}</span><span className={S.s786}>Stage · {v?.opp?.stage}</span><span className={S.s786}>{v?.opp?.cur}</span><span className={S.s294}>{v?.opp?.ownerName} · manager {v?.opp?.manager}</span></div>
</div>
<div className={S.s576}>
{(v?.oActions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s577} style={{'--v0': `1px solid ${a?.border ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}><span className={S.s30}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}
</div>
</div>
<div data-scroll="1" className={S.s787}>{(v?.oSteps || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s579}><button onClick={p?.onClick} title={p?.tip} className={S.s788} style={{'--v0': p?.cursor, '--v1': p?.lfg}}><span className={S.s80}><span className={S.s789} style={{'--v0': `1.5px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{(p?.showN) ? (<>{p?.n}</>) : null}<span className={S.s65}>{p?.icon}</span></span><span className={S.s741}>{p?.prob}</span></span><span className={S.s571}>{p?.label}</span></button>{(p?.showLine) ? (<><span className={S.s790} style={{'--v0': p?.line}}></span></>) : null}</div></React.Fragment>))}</div>
{(v?.oHasBanner) ? (<><div className={S.s670} style={{'--v0': v?.oBanner?.bg, '--v1': v?.oBanner?.fg}}><span className={S.s30}>{v?.oBanner?.icon}</span><span className={S.s27}>{v?.oBanner?.text}</span></div></>) : null}
{(v?.oNext?.has) ? (<><div className={S.s791}><span className={S.s792}>flag</span><span className={S.s375}>Next action</span><span className={S.s793}>{v?.oNext?.text}</span><span className={S.s794} style={{'--v0': v?.oNext?.fg}}>{v?.oNext?.due}</span>{(v?.oNext?.can) ? (<><button onClick={v?.editNext} className={S.s601}>Update</button></>) : null}</div></>) : null}
<div className={S.s795}>
{(v?.oCom || []).map((k, $index) => (<React.Fragment key={$index}><div className={S.s796} style={{'--v0': `1px solid ${k?.border ?? ''}`, '--v1': k?.bg}}><span className={S.s375}>{k?.label}</span><span className={S.s797}>{k?.value}</span><span className={S.s377}>{k?.sub}</span></div></React.Fragment>))}
</div>
</section>
<div className={S.s381} style={{'--v0': v?.oDetCols}}>
<section className={S.s252}>
<div data-scroll="1" className={S.s586}>{(v?.otabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s587} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}{(t?.hasCount) ? (<><span className={S.s588}>{t?.count}</span></>) : null}</button></React.Fragment>))}</div>
<div className={S.s798}>
{(v?.otOverview) ? (<>
<span className={S.s410}>Requirement</span><div className={S.s799}>{(v?.oReqRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s800}><span className={S.s317}>{r?.k}</span><span className={S.s801}>{r?.v}</span></div></React.Fragment>))}</div>
<span className={S.s802}>{v?.oProdTitle} · {v?.opp?.category}</span><div className={S.s208}>{(v?.oProdChips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s803}>{c}</span></React.Fragment>))}</div>
<span className={S.s802}>{v?.oImplTitle}</span>
<div className={S.s804}>{(v?.oImplRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s805}><span className={S.s806}>{r?.k}</span><span className={S.s807}>{r?.v}</span></div></React.Fragment>))}</div>
{(v?.oHasMods) ? (<><span className={S.s375}>Required software modules</span><div className={S.s208}>{(v?.oModChips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s803}>{c}</span></React.Fragment>))}</div></>) : null}
</>) : null}
{(v?.otSh) ? (<>
<div className={S.s774}>{(v?.oCanEdit) ? (<><button onClick={v?.addOSh} className={S.s808}><span className={S.s30}>person_add_alt</span>Add stakeholder</button></>) : null}{(v?.oHasShQuick) ? (<><span className={S.s809}>From customer contacts:</span>{(v?.oShQuick || []).map((q, $index) => (<React.Fragment key={$index}><button onClick={q?.onClick} className={S.s810}><span className={S.s65}>add</span>{q?.name}</button></React.Fragment>))}</>) : null}</div>
<div className={S.s811}>{(v?.oShItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s812}>
<div className={S.s813}><span className={S.s677}>{x?.initials}</span><div className={S.s157}><span className={S.s272}>{x?.name}</span><span className={S.s195}>{x?.sub}</span></div>{(x?.canEdit) ? (<><button onClick={x?.onEdit} aria-label="Edit stakeholder" className={S.s618}><span className={S.s65}>edit</span></button><button onClick={x?.onRemove} aria-label="Remove stakeholder" className={S.s814}><span className={S.s65}>delete</span></button></>) : null}</div>
<div className={S.s535}><span className={S.s815} style={{'--v0': x?.rbg, '--v1': x?.rfg}}>{x?.role}</span><span className={S.s816}><span className={S.s817} style={{'--v0': x?.ic}}></span>{x?.infl} influence</span></div>
<div className={S.s818}><span>{x?.mobile}</span><span className={S.s819}>{x?.email}</span></div>
</div></React.Fragment>))}</div>
</>) : null}
{(v?.otCom) ? (<>
<div className={S.s402}>{(v?.oCalcRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s820}><span className={S.s5}><span className={S.s821} style={{'--v0': r?.w}}>{r?.k}</span><span className={S.s189}>{r?.sub}</span></span><span className={S.s822} style={{'--v0': r?.w, '--v1': r?.fs}}>{r?.v}</span></div></React.Fragment>))}</div>
<div className={S.s823}><span className={S.s51}>rule</span><span className={S.s824}>{v?.oRuleTxt}</span><button onClick={v?.openRules} className={S.s601}>Calculation rules</button></div>
</>) : null}
{(v?.otComp) ? (<><div className={S.s799}>{(v?.oCompRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s800}><span className={S.s317}>{r?.k}</span><span className={S.s801}>{r?.v}</span></div></React.Fragment>))}</div></>) : null}
{(v?.otActs) ? (<>
<div><button onClick={v?.addOAct} className={S.s808}><span className={S.s30}>add_task</span>Log activity</button></div>
{(v?.oActItems || []).map((a, $index) => (<React.Fragment key={$index}><div className={S.s602}><span className={S.s129} style={{'--v0': a?.bg, '--v1': a?.fg}}><span className={S.s30}>{a?.icon}</span></span><div className={S.s157}><div className={S.s277}><span className={S.s17}>{a?.type}</span><span className={S.s537} style={{'--v0': a?.ofg}}>{a?.outcome}</span></div><span className={S.s603}>{a?.summary}</span><span className={S.s278}>{a?.by} · {a?.when}</span></div></div></React.Fragment>))}
</>) : null}
{(v?.otFus) ? (<>
{(v?.oCanFu) ? (<><div><button onClick={v?.addOFu} className={S.s808}><span className={S.s30}>event_upcoming</span>Schedule follow-up</button></div></>) : null}
{(v?.oFuItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s596}><div className={S.s277}><span className={S.s272}>{x?.purpose}</span><span className={S.s597} style={{'--v0': x?.sbg, '--v1': x?.sfg}}>{x?.status}</span></div><span className={S.s195}>{x?.type} · {x?.when}</span>{(x?.hasRemarks) ? (<><span className={S.s603}>{x?.remarks}</span></>) : null}{(x?.canAct) ? (<><div className={S.s463}><button onClick={x?.onComplete} className={S.s600}>Complete</button><button onClick={x?.onResched} className={S.s601}>Reschedule</button><button onClick={x?.onCancel} className={S.s825}>Cancel</button></div></>) : null}</div></React.Fragment>))}
</>) : null}
{(v?.otDocs) ? (<>
<input type="file" ref={v?.ofileRef} onChange={v?.onOfiles} multiple={true} className={S.s608} />
<div><button onClick={v?.pickOfile} className={S.s808}><span className={S.s30}>upload_file</span>Upload document</button></div>
{(v?.oFileItems || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s609}><span className={S.s689}>{x?.icon}</span><div className={S.s35}><span className={S.s108}>{x?.name}</span><span className={S.s278}>{x?.size} · {x?.by} · {x?.when}</span></div><button onClick={x?.onRemove} aria-label="Remove file" className={S.s611}><span className={S.s30}>delete</span></button></div></React.Fragment>))}
{(v?.oHasDocHist) ? (<><span className={S.s826}>Document history</span><div className={S.s402}>{(v?.oDocHist || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s675}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s451}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}</div></>) : null}
</>) : null}
{(v?.otStage) ? (<>
<div data-scroll="1" className={S.s512}><div className={S.s827}><div className={S.s828}><span>Stage</span><span>Entered</span><span>Left</span><span className={S.s323}>Days</span><span>Moved by</span></div>{(v?.oStageRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s829}><span className={S.s830}><span className={S.s257} style={{'--v0': r?.c}}></span>{r?.stage}</span><span className={S.s82}>{r?.inT}</span><span className={S.s82}>{r?.outT}</span><span className={S.s356}>{r?.days}</span><span className={S.s831}>{r?.by}</span></div></React.Fragment>))}</div></div>
<span className={S.s802}>Stage and status changes</span><div className={S.s402}>{(v?.oStageTl || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s675}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s451}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}</div>
</>) : null}
{(v?.otTimeline) ? (<><div className={S.s402}>{(v?.otItems || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s675}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s451}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}</div></>) : null}
{(v?.otEmpty) ? (<><div className={S.s612}>Nothing recorded yet.</div></>) : null}
</div>
</section>
<div className={S.s613}>
{(v?.oSide || []).map((c, $index) => (<React.Fragment key={$index}><section className={S.s614}><span className={S.s615}>{c?.title}</span>
{(c?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s616}><span className={S.s317}>{r?.k}</span><span className={S.s617}>{r?.v}</span>{(r?.hasAct) ? (<><button onClick={r?.onAct} title={r?.actTip} className={S.s618}><span className={S.s451}>{r?.actIcon}</span></button></>) : null}</div></React.Fragment>))}
</section></React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isOppForm) ? (<>
<div data-screen-label="Opportunity registration" className={S.s564}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.ofTitle}</h1><span title={v?.ofSub} className={S.s222}>{v?.ofSub}</span></div>
<div className={S.s620}><button onClick={v?.ofCancel} className={S.s832}>Cancel</button><button onClick={v?.ofSave} className={S.s833}>Save opportunity</button></div></div>
{(v?.ofHasErr) ? (<><div className={S.s583}><span className={S.s30}>error</span>{v?.ofErrTxt}</div></>) : null}
{(v?.ofHasDup) ? (<><div className={S.s834}><span className={S.s835}>content_copy</span><span className={S.s836}>{v?.ofDupTxt}</span><button onClick={v?.ofOpenDup} className={S.s837}>Open existing</button><button onClick={v?.ofSaveAnyway} className={S.s838}>Save as a separate opportunity</button></div></>) : null}
<div className={S.s381} style={{'--v0': v?.ofCols}}>
<div className={S.s839}>
{(v?.ofSecs || []).map((sec, $index) => (<React.Fragment key={$index}>
<section id={`osec-${sec?.key ?? ''}`} className={S.s632}>
<div className={S.s25}><span className={S.s840}>{sec?.n}</span><div className={S.s93}><span className={S.s203}>{sec?.title}</span><span className={S.s195}>{sec?.sub}</span></div></div>
<div className={S.s633} style={{'--v0': v?.ofGrid}}>
{(sec?.fields || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s634} style={{'--v0': f?.span}}>
{(f?.hasLabel) ? (<><span className={S.s635}>{f?.label}{(f?.req) ? (<><span className={S.s636}> *</span></>) : null}</span></>) : null}
{(f?.isText) ? (<><input type={f?.type} value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} readOnly={f?.ro} className={S.s637} style={{'--v0': `1.5px solid ${f?.border ?? ''}`, '--v1': f?.bg}} /></>) : null}
{(f?.isArea) ? (<><textarea value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} rows="3" className={S.s638} style={{'--v0': `1.5px solid ${f?.border ?? ''}`}}></textarea></>) : null}
{(f?.isSelect) ? (<><button onClick={f?.onToggle} className={S.s639} style={{'--v0': `1.5px solid ${f?.border ?? ''}`, '--v1': f?.displayFg}}><span className={S.s640}>{f?.display}</span><span className={S.s841}>expand_more</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s641}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s642} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}</>) : null}
{(f?.isChips) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s842} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isMulti) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s644} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}><span className={S.s390}>{o?.mIcon}</span>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isCheck) ? (<><button onClick={f?.onCheck} className={S.s645}><span className={S.s646} style={{'--v0': `1.5px solid ${f?.checkBorder ?? ''}`, '--v1': f?.checkBg}}><span className={S.s401}>{f?.checkIcon}</span></span>{f?.text}</button></>) : null}
{(f?.isInfo) ? (<><div className={S.s647}>{f?.text}</div></>) : null}
{(f?.hasErr) ? (<><span className={S.s231}>{f?.err}</span></>) : null}
{(f?.hasHint) ? (<><span className={S.s294}>{f?.hint}</span></>) : null}
</div>
</React.Fragment>))}
</div>
{(sec?.isSh) ? (<>
<div className={S.s774}><button onClick={v?.ofAddSh} className={S.s808}><span className={S.s30}>person_add_alt</span>Add stakeholder</button>{(v?.ofHasShQuick) ? (<><span className={S.s809}>From customer contacts:</span>{(v?.ofShQuick || []).map((q, $index) => (<React.Fragment key={$index}><button onClick={q?.onClick} className={S.s810}><span className={S.s65}>add</span>{q?.name}</button></React.Fragment>))}</>) : null}</div>
{(v?.ofSh || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s436}><span className={S.s843}>{x?.initials}</span><span className={S.s627}><span className={S.s272}>{x?.name}</span><span className={S.s195}>{x?.sub}</span></span><span className={S.s815} style={{'--v0': x?.rbg, '--v1': x?.rfg}}>{x?.role}</span><span className={S.s816}><span className={S.s817} style={{'--v0': x?.ic}}></span>{x?.infl}</span><button onClick={x?.onEdit} aria-label="Edit stakeholder" className={S.s685}><span className={S.s451}>edit</span></button><button onClick={x?.onRemove} aria-label="Remove stakeholder" className={S.s844}><span className={S.s451}>delete</span></button></div></React.Fragment>))}
{(v?.ofShErr) ? (<><span className={S.s231}>{v?.ofShErrTxt}</span></>) : null}
</>) : null}
{(sec?.isDocs) ? (<>
<input type="file" ref={v?.offileRef} onChange={v?.ofOnFiles} multiple={true} className={S.s608} />
<div><button onClick={v?.ofPickFile} className={S.s808}><span className={S.s30}>upload_file</span>Attach document</button></div>
{(v?.ofFiles || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s845}><span className={S.s846}>description</span><span className={S.s847}>{x?.name}</span><span className={S.s278}>{x?.size}</span><button onClick={x?.onRemove} aria-label="Remove file" className={S.s848}><span className={S.s390}>close</span></button></div></React.Fragment>))}
</>) : null}
</section>
</React.Fragment>))}
<div className={S.s849}><button onClick={v?.ofCancel} className={S.s832}>Cancel</button><button onClick={v?.ofSave} className={S.s850}>Save opportunity</button></div>
</div>
<aside className={S.s851}>
<section className={S.s852}>
<span className={S.s853}>Commercial summary</span>
{(v?.ofSum || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s854}><span className={S.s855}>{r?.k}</span><span className={S.s733}><span className={S.s856} style={{'--v0': r?.fs}}>{r?.v}</span><span className={S.s857}>{r?.sub}</span></span></div></React.Fragment>))}
<span className={S.s858}>{v?.ofRuleTxt}</span>
</section>
<section className={S.s859}>
{(v?.ofNav || []).map((n, $index) => (<React.Fragment key={$index}><button onClick={n?.onClick} className={S.s860}><span className={S.s861} style={{'--v0': n?.fg}}>{n?.icon}</span>{n?.label}</button></React.Fragment>))}
</section>
</aside>
</div>
</div>
</>) : null}

{(v?.isFuPage) ? (<>
<div data-screen-label="Follow-ups" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.fuTitle}</h1><span title={v?.fuSub} className={S.s222}>{v?.fuSub}</span></div>
<button onClick={v?.newFuAny} className={S.s650}><span className={S.s62}>event_upcoming</span>Schedule follow-up</button>
</div>
<div className={S.s671}>
{(v?.fuStats || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} className={S.s862}><span className={S.s375}>{k?.label}</span><span className={S.s863} style={{'--v0': k?.fg}}>{k?.value}</span><span className={S.s674}>{k?.sub}</span></button></React.Fragment>))}
</div>
<div data-scroll="1" className={S.s378}>{(v?.fuTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}<span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></button></React.Fragment>))}</div>
<div className={S.s225}>
<div className={S.s482}><span className={S.s385}>search</span><input value={v?.fuq} onChange={v?.onFuq} placeholder="Search purpose, company, contact, ID" className={S.s386} /></div>
{(v?.fuFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
</div>
{(v?.fuWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s864}>
<div className={S.s865}><span className={S.s693}>Due</span><span className={S.s693}>Purpose</span><span className={S.s693}>Related to</span><span className={S.s693}>Owner</span><span className={S.s693}>Status</span><span className={S.s693}>Actions or outcome</span></div>
{(v?.fuRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s866}>
<div className={S.s867}><span className={S.s868} style={{'--v0': r?.dueW, '--v1': r?.dueFg}}>{r?.due}</span><span className={S.s869} style={{'--v0': r?.subFg}}>{r?.dueSub}</span></div>
<div className={S.s695}><span className={S.s870} style={{'--v0': r?.tbg, '--v1': r?.tfg}}><span className={S.s390}>{r?.ticon}</span></span><span className={S.s697}><span className={S.s700}>{r?.purpose}</span><span className={S.s377}>{r?.type} · {r?.contact}</span></span></div>
<div className={S.s657}><button onClick={r?.onOpen} className={S.s871}>{r?.relName}</button><span className={S.s872}><span className={S.s873} style={{'--v0': r?.kbg, '--v1': r?.kfg}}>{r?.relKind}</span><span className={S.s659}>{r?.relRef}</span></span></div>
<div className={S.s702}><span className={S.s640}>{r?.owner}</span></div>
<div className={S.s705}><span className={S.s525} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<div className={S.s874}>
{(r?.canAct) ? (<><button onClick={r?.onComplete} className={S.s875}>Complete</button><button onClick={r?.onResched} className={S.s684}>Reschedule</button><button onClick={r?.onCancel} className={S.s876}>Cancel</button></>) : null}
{(r?.hasRemarks) ? (<><span className={S.s877}>{r?.remarks}</span></>) : null}
</div>
</div></React.Fragment>))}
</div>
</div>
</div>
</>) : null}
{(v?.fuCards) ? (<>
<div className={S.s43}>
{(v?.fuRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s878}>
<div className={S.s546}><span className={S.s203}>{r?.purpose}</span><span className={S.s525} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<span className={S.s879} style={{'--v0': r?.dueW, '--v1': r?.dueFg}}>{r?.due} · {r?.type}</span>
<button onClick={r?.onOpen} className={S.s880}>{r?.relName} · {r?.relRef}</button>
{(r?.canAct) ? (<><div className={S.s208}><button onClick={r?.onComplete} className={S.s875}>Complete</button><button onClick={r?.onResched} className={S.s684}>Reschedule</button><button onClick={r?.onCancel} className={S.s876}>Cancel</button></div></>) : null}
{(r?.hasRemarks) ? (<><span className={S.s881}>{r?.remarks}</span></>) : null}
</div></React.Fragment>))}
</div>
</>) : null}
{(v?.fuEmpty) ? (<>
<div className={S.s553}><span className={S.s421}><span className={S.s422}>task_alt</span></span><span className={S.s149}>{v?.fuEmptyTxt}</span><span className={S.s282}>Change the view or filters, or schedule a new follow-up.</span></div>
</>) : null}
{(v?.fuHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.fuPg?.info}</span><span className={S.s28}>Rows{(v?.fuPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.fuPg?.prev} disabled={v?.fuPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.fuPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.fuPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.fuPg?.next} disabled={v?.fuPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.fuPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div>
</div>
</>) : null}
</div>
</>) : null}

{(v?.isActPage) ? (<>
<div data-screen-label="Activities" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.acTitle}</h1><span title={v?.acSub} className={S.s222}>{v?.acSub}</span></div>
<button onClick={v?.newActAny} className={S.s650}><span className={S.s62}>add_task</span>Log activity</button>
</div>
<div className={S.s671}>
{(v?.acStats || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} title={k?.value} className={S.s862}><span className={S.s375}>{k?.label}</span><span className={S.s882} style={{'--v0': k?.fs, '--v1': k?.fg}}>{k?.value}</span><span className={S.s674}>{k?.sub}</span></button></React.Fragment>))}
</div>
<div data-scroll="1" className={S.s883}>{(v?.acTypeChips || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s884} style={{'--v0': `1px solid ${c?.border ?? ''}`, '--v1': c?.bg, '--v2': c?.fg}}><span className={S.s390}>{c?.icon}</span>{c?.label}<span className={S.s885}>{c?.count}</span></button></React.Fragment>))}</div>
<div className={S.s225}>
<div className={S.s482}><span className={S.s385}>search</span><input value={v?.acq} onChange={v?.onAcq} placeholder="Search summary, company, contact, ID" className={S.s386} /></div>
{(v?.acFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
</div>
{(v?.acWide) ? (<>
<div className={S.s511}>
<div data-scroll="1" className={S.s512}>
<div className={S.s886}>
<div className={S.s887}><span className={S.s693}>Date</span><span className={S.s693}>Type</span><span className={S.s693}>Summary</span><span className={S.s693}>Related to</span><span className={S.s693}>Logged by</span><span className={S.s693}>Outcome</span></div>
{(v?.acRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s888}>
<div className={S.s889}>{r?.when}</div>
<div className={S.s890}><span className={S.s870} style={{'--v0': r?.tbg, '--v1': r?.tfg}}><span className={S.s390}>{r?.ticon}</span></span><span className={S.s891}>{r?.type}</span></div>
<div className={S.s657}><span className={S.s892}>{r?.summary}</span>{(r?.hasContact) ? (<><span className={S.s278}>With {r?.contact}</span></>) : null}</div>
<div className={S.s657}><button onClick={r?.onOpen} className={S.s871}>{r?.relName}</button><span className={S.s872}><span className={S.s873} style={{'--v0': r?.kbg, '--v1': r?.kfg}}>{r?.relKind}</span><span className={S.s659}>{r?.relRef}</span></span></div>
<div className={S.s702}><span className={S.s640}>{r?.by}</span></div>
<div className={S.s893} style={{'--v0': r?.ofg}}>{r?.outcome}</div>
</div></React.Fragment>))}
</div>
</div>
</div>
</>) : null}
{(v?.acCards) ? (<>
<div className={S.s43}>
{(v?.acRows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s894}>
<span className={S.s895} style={{'--v0': r?.tbg, '--v1': r?.tfg}}><span className={S.s30}>{r?.ticon}</span></span>
<div className={S.s678}><div className={S.s158}><span className={S.s272}>{r?.type}</span><span className={S.s537} style={{'--v0': r?.ofg}}>{r?.outcome}</span></div><span className={S.s603}>{r?.summary}</span><button onClick={r?.onOpen} className={S.s896}>{r?.relName} · {r?.relRef}</button><span className={S.s278}>{r?.by} · {r?.when}</span></div>
</div></React.Fragment>))}
</div>
</>) : null}
{(v?.acEmpty) ? (<>
<div className={S.s553}><span className={S.s554}><span className={S.s422}>search_off</span></span><span className={S.s149}>No activities match these filters.</span><span className={S.s282}>Widen the period or clear filters.</span><button onClick={v?.clearAc} className={S.s493}>Clear filters</button></div>
</>) : null}
{(v?.acHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.acPg?.info}</span><span className={S.s28}>Rows{(v?.acPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.acPg?.prev} disabled={v?.acPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.acPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.acPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.acPg?.next} disabled={v?.acPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.acPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div>
</div>
</>) : null}
</div>
</>) : null}

{(v?.isVisitsPage) ? (<>
<div data-screen-label="Visits" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.vTitle}</h1><span title={v?.vSub} className={S.s222}>{v?.vSub}</span></div>
<div className={S.s367}><div className={S.s368}>{(v?.vViewBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s712} style={{'--v0': b?.bg, '--v1': b?.fg}}><span className={S.s30}>{b?.icon}</span>{b?.label}</button></React.Fragment>))}</div><button onClick={v?.planVisitAny} className={S.s650}><span className={S.s62}>add_location_alt</span>Plan visit</button></div>
</div>
<div className={S.s671}>{(v?.vStats || []).map((k, $index) => (<React.Fragment key={$index}><button onClick={k?.onClick} className={S.s862}><span className={S.s375}>{k?.label}</span><span className={S.s863} style={{'--v0': k?.fg}}>{k?.value}</span><span className={S.s674}>{k?.sub}</span></button></React.Fragment>))}</div>
{(v?.vIsList) ? (<>
<div data-scroll="1" className={S.s378}>{(v?.vTabs || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s379} style={{'--v0': `2px solid ${t?.line ?? ''}`, '--v1': t?.fg}}>{t?.label}<span className={S.s380} style={{'--v0': t?.cbg, '--v1': t?.cfg}}>{t?.count}</span></button></React.Fragment>))}</div>
</>) : null}
{(v?.vShowTool) ? (<>
<div className={S.s225}>
<div className={S.s754}><span className={S.s385}>search</span><input value={v?.vq} onChange={v?.onVq} placeholder="Search customer, city, purpose, ID" className={S.s386} /></div>
{(v?.vFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
{(v?.vIsWeek) ? (<><span className={S.s27}></span><div className={S.s28}><button onClick={v?.vPrevWeek} aria-label="Previous week" className={S.s897}><span className={S.s30}>chevron_left</span></button><button onClick={v?.vThisWeek} className={S.s898}>This week</button><button onClick={v?.vNextWeek} aria-label="Next week" className={S.s897}><span className={S.s30}>chevron_right</span></button><span className={S.s899}>{v?.vWeekLabel}</span></div></>) : null}
</div>
</>) : null}
{(v?.vWide) ? (<>
<div className={S.s511}><div data-scroll="1" className={S.s512}><div className={S.s652}>
<div className={S.s900}><span className={S.s693}>When</span><span className={S.s693}>Customer and site</span><span className={S.s693}>Purpose</span><span className={S.s693}>Salesperson</span><span className={S.s693}>Status</span><span className={S.s693}>GPS check-in</span><span className={S.s693}>Actions</span></div>
{(v?.vRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onOpen} className={S.s901}>
<div className={S.s867}><span className={S.s868} style={{'--v0': r?.whenW, '--v1': r?.whenFg}}>{r?.when}</span><span className={S.s902}>{r?.dur}</span></div>
<div className={S.s657}><span className={S.s658}>{r?.name}</span><span className={S.s872}><span className={S.s903} style={{'--v0': r?.kbg, '--v1': r?.kfg}}>{r?.kind}</span><span className={S.s640}>{r?.city}</span></span></div>
<div className={S.s657}><span className={S.s700}>{r?.vtype}</span><span className={S.s377}>{r?.purpose}</span></div>
<div className={S.s657}><span className={S.s662}>{r?.owner}</span><span className={S.s377}>{r?.joint}</span></div>
<div className={S.s705}><span className={S.s766} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<div className={S.s867}><span className={S.s904} style={{'--v0': r?.gfg}}><span className={S.s451}>{r?.gicon}</span>{r?.gps}</span><span className={S.s902}>{r?.gsub}</span></div>
<div onClick={v?.stopProp} className={S.s905}>{(r?.canIn) ? (<><button onClick={r?.onIn} className={S.s906}><span className={S.s65}>my_location</span>Check in</button></>) : null}{(r?.canOut) ? (<><button onClick={r?.onOut} className={S.s907}><span className={S.s65}>logout</span>Check out</button></>) : null}{(r?.canResched) ? (<><button onClick={r?.onResched} className={S.s684}>Reschedule</button></>) : null}</div>
</div></React.Fragment>))}
</div></div></div>
</>) : null}
{(v?.vCards) ? (<>
<div className={S.s43}>{(v?.vRows || []).map((r, $index) => (<React.Fragment key={$index}><div onClick={r?.onOpen} className={S.s668}>
<div className={S.s546}><span className={S.s203}>{r?.name}</span><span className={S.s766} style={{'--v0': r?.sbg, '--v1': r?.sfg}}><span className={S.s526} style={{'--v0': r?.sfg}}></span>{r?.status}</span></div>
<span className={S.s879} style={{'--v0': r?.whenW, '--v1': r?.whenFg}}>{r?.when} · {r?.vtype}</span><span className={S.s278}>{r?.city} · {r?.owner}</span>
<div onClick={v?.stopProp} className={S.s208}>{(r?.canIn) ? (<><button onClick={r?.onIn} className={S.s906}><span className={S.s65}>my_location</span>Check in</button></>) : null}{(r?.canOut) ? (<><button onClick={r?.onOut} className={S.s907}><span className={S.s65}>logout</span>Check out</button></>) : null}{(r?.canResched) ? (<><button onClick={r?.onResched} className={S.s684}>Reschedule</button></>) : null}</div>
</div></React.Fragment>))}</div>
</>) : null}
{(v?.vIsWeek) ? (<>
<div data-scroll="1" className={S.s512}><div className={S.s908}>
{(v?.vWeek || []).map((d, $index) => (<React.Fragment key={$index}><div className={S.s909} style={{'--v0': d?.bg, '--v1': `1px solid ${d?.border ?? ''}`}}>
<div className={S.s910}><span className={S.s794} style={{'--v0': d?.fg}}>{d?.label}</span><span className={S.s806}>{d?.count}</span></div>
<div className={S.s911}>{(d?.items || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onOpen} className={S.s912} style={{'--v0': `3px solid ${c?.sfg ?? ''}`}}><span className={S.s913} style={{'--v0': c?.sfg}}>{c?.time} · {c?.status}</span><span className={S.s914}>{c?.name}</span><span className={S.s189}>{c?.vtype} · {c?.ownerI}</span></button></React.Fragment>))}
{(d?.empty) ? (<><span className={S.s915}>No visits</span></>) : null}</div>
</div></React.Fragment>))}
</div></div>
</>) : null}
{(v?.vIsPeople) ? (<>
<div className={S.s511}><div data-scroll="1" className={S.s512}><div className={S.s916}>
<div className={S.s917}><span className={S.s693}>Salesperson</span><span className={S.s918}>Today</span><span className={S.s918}>Planned · 30d</span><span className={S.s918}>Completed</span><span className={S.s918}>Missed</span><span className={S.s918}>In geofence</span><span className={S.s918}>Avg duration</span><span className={S.s693}>Last check-in</span></div>
{(v?.vPeople || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s919} style={{'--v0': p?.bg}}>
<span className={S.s920}><span className={S.s309}>{p?.initials}</span><span className={S.s658}>{p?.name}</span></span>
<span className={S.s921}>{p?.today}</span><span className={S.s922}>{p?.planned}</span><span className={S.s923}>{p?.done}</span><span className={S.s924} style={{'--v0': p?.missFg}}>{p?.missed}</span><span className={S.s921}>{p?.comp}</span><span className={S.s925}>{p?.avg}</span>
<span className={S.s926}><span className={S.s662}>{p?.last}</span><span className={S.s278}>{p?.lastSub}</span></span>
</button></React.Fragment>))}
</div></div></div>
{(v?.vHasRoute) ? (<>
<section className={S.s927}><div className={S.s928}><span className={S.s203}>Today’s route · {v?.vRoute?.name}</span><button onClick={v?.vCloseRoute} className={S.s929}>Close</button></div><span className={S.s930}>{v?.vRoute?.sub}</span>
<div className={S.s402}>{(v?.vRoute?.stops || []).map((s, $index) => (<React.Fragment key={$index}><div className={S.s931}><div className={S.s591}><span className={S.s932} style={{'--v0': s?.bg}}>{s?.n}</span><span className={S.s933}></span></div><button onClick={s?.onOpen} className={S.s934}><span className={S.s202}><span className={S.s410}>{s?.time} · {s?.name}</span><span className={S.s278}>{s?.city} · {s?.status}</span></span><span className={S.s935}>{s?.leg}</span></button></div></React.Fragment>))}</div>
{(v?.vRoute?.empty) ? (<><span className={S.s230}>No visits planned today.</span></>) : null}</section>
</>) : null}
<span className={S.s278}>Click a salesperson to see today’s route with the distance between stops. Locations come from simulated GPS check-ins.</span>
</>) : null}
{(v?.vEmpty) ? (<><div className={S.s553}><span className={S.s936}><span className={S.s422}>location_on</span></span><span className={S.s149}>{v?.vEmptyTxt}</span><span className={S.s282}>Change the view or filters, or plan a new visit.</span></div></>) : null}
{(v?.vHasPager) ? (<>
<div className={S.s219}>
<div className={S.s559}><span>{v?.vPg?.info}</span><span className={S.s28}>Rows{(v?.vPg?.perOpts || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s560} style={{'--v0': p?.bg, '--v1': p?.fg}}>{p?.label}</button></React.Fragment>))}</span></div>
<div className={S.s28}>
<button onClick={v?.vPg?.prev} disabled={v?.vPg?.noPrev} aria-label="Previous page" className={S.s561} style={{'--v0': v?.vPg?.prevOp}}><span className={S.s30}>chevron_left</span></button>
{(v?.vPg?.nums || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s562} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}
<button onClick={v?.vPg?.next} disabled={v?.vPg?.noNext} aria-label="Next page" className={S.s561} style={{'--v0': v?.vPg?.nextOp}}><span className={S.s30}>chevron_right</span></button>
</div></div></>) : null}
</div>
</>) : null}

{(v?.isVisitMissing) ? (<>
<div className={S.s553}><span className={S.s669}>lock</span><span className={S.s149}>This visit is not in your scope</span><button onClick={v?.backToVisits} className={S.s493}>Back to visits</button></div>
</>) : null}

{(v?.isVisit) ? (<>
<div data-screen-label="Visit detail" className={S.s564}>
<button onClick={v?.backToVisits} className={S.s565}><span className={S.s30}>arrow_back</span>Visits</button>
<section className={S.s566}>
<div className={S.s567}>
<div className={S.s937}>
<div className={S.s569}><span className={S.s570}>{v?.visit?.id}</span><span>· {v?.visit?.vtype}</span></div>
<h1 className={S.s572}>{v?.visit?.name}</h1>
<span className={S.s42}>{v?.visit?.whenTxt} · {v?.visit?.durTxt} · {v?.visit?.city}</span>
<div className={S.s535}><span className={S.s766} style={{'--v0': v?.visit?.sbg, '--v1': v?.visit?.sfg}}><span className={S.s526} style={{'--v0': v?.visit?.sfg}}></span>{v?.visit?.statusD}</span><span className={S.s294}>{v?.visit?.ownerTxt}</span></div>
</div>
<div className={S.s576}>{(v?.vActions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s577} style={{'--v0': `1px solid ${a?.border ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}><span className={S.s30}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}</div>
</div>
<div className={S.s938}>
{(v?.vSteps || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s939}><span className={S.s940} style={{'--v0': p?.lfg}}><span className={S.s941} style={{'--v0': `1.5px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}><span className={S.s451}>{p?.icon}</span></span><span className={S.s402}><span>{p?.label}</span><span className={S.s942}>{p?.sub}</span></span></span>{(p?.showLine) ? (<><span className={S.s943} style={{'--v0': p?.line}}></span></>) : null}</div></React.Fragment>))}
</div>
{(v?.vHasBanner) ? (<><div className={S.s670} style={{'--v0': v?.vBanner?.bg, '--v1': v?.vBanner?.fg}}><span className={S.s30}>{v?.vBanner?.icon}</span>{v?.vBanner?.text}</div></>) : null}
</section>
<div className={S.s381} style={{'--v0': v?.vDetCols}}>
<div className={S.s839}>
<div className={S.s251} style={{'--v0': v?.vGpsCols}}>
{(v?.vGps || []).map((g, $index) => (<React.Fragment key={$index}>
<section className={S.s927}>
<div className={S.s245}><span className={S.s944}><span className={S.s945}>{g?.icon}</span>{g?.title}</span>{(g?.has) ? (<><span className={S.s946} style={{'--v0': g?.okBg, '--v1': g?.okFg}}>{g?.okTxt}</span></>) : null}</div>
{(g?.has) ? (<>
<div className={S.s947}>
<div className={S.s948}>
<span className={S.s949}></span>
<span className={S.s950}></span>
<span className={S.s951} style={{'--v0': g?.dotL, '--v1': g?.dotT, '--v2': g?.dotC, '--v3': `0 0 0 5px ${g?.ring ?? ''}`}}></span>
<span className={S.s952}>300 m geofence</span>
</div>
<div className={S.s953}>
{(g?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s954}><span className={S.s317}>{r?.k}</span><span className={S.s955}>{r?.v}</span></div></React.Fragment>))}
</div>
</div>
</>) : null}
{(g?.none) ? (<><span className={S.s956}>{g?.emptyTxt}</span></>) : null}
</section>
</React.Fragment>))}
</div>
<section className={S.s927}><div className={S.s928}><span className={S.s203}>Meeting notes and feedback</span></div>{(v?.vHasNotes) ? (<>
<div className={S.s957}><span className={S.s542} style={{'--v0': v?.vFb?.obg, '--v1': v?.vFb?.ofg}}>{v?.vFb?.outcome}</span><span className={S.s958}>{(v?.vFb?.stars || []).map((s, $index) => (<React.Fragment key={$index}><span className={S.s959} style={{'--v0': `'FILL' ${s ?? ''}`}}>star</span></React.Fragment>))}</span><span className={S.s278}>{v?.vFb?.rateTxt}</span></div>
<p className={S.s960}>{v?.vFb?.notes}</p>
<div className={S.s961}><span className={S.s651}>flag</span><span className={S.s603}><span className={S.s298}>Next step · </span>{v?.vFb?.next}</span></div>
</>) : null}{(v?.vNoNotes) ? (<><span className={S.s230}>Notes, outcome and rating are recorded at check-out.</span></>) : null}</section>
<section className={S.s927}><div className={S.s928}><span className={S.s203}>Photos and documents</span><button onClick={v?.pickVfile} className={S.s808}><span className={S.s30}>add_a_photo</span>Add photo or file</button></div><input type="file" ref={v?.vfileRef} onChange={v?.onVfiles} multiple={true} accept="image/*,.pdf,.doc,.docx,.xls,.xlsx" className={S.s608} />
{(v?.vFiles || []).map((x, $index) => (<React.Fragment key={$index}><div className={S.s609}><span className={S.s689}>{x?.icon}</span><div className={S.s35}><span className={S.s108}>{x?.name}</span><span className={S.s278}>{x?.size} · {x?.by} · {x?.when}</span></div><button onClick={x?.onRemove} aria-label="Remove" className={S.s611}><span className={S.s30}>delete</span></button></div></React.Fragment>))}
{(v?.vNoFiles) ? (<><span className={S.s230}>No photos or documents yet.</span></>) : null}</section>
<section className={S.s927}><div className={S.s928}><span className={S.s203}>Visit history</span></div><div className={S.s402}>{(v?.vTl || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s675}><div className={S.s591}><span className={S.s592} style={{'--v0': t?.bg, '--v1': t?.fg}}><span className={S.s451}>{t?.icon}</span></span><span className={S.s593}></span></div><div className={S.s594}><span className={S.s595}>{t?.text}</span><span className={S.s278}>{t?.by} · {t?.when}</span></div></div></React.Fragment>))}</div></section>
</div>
<div className={S.s613}>
{(v?.vSide || []).map((c, $index) => (<React.Fragment key={$index}><section className={S.s614}><span className={S.s615}>{c?.title}</span>
{(c?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s962}><span className={S.s317}>{r?.k}</span><span className={S.s617}>{r?.v}</span>{(r?.hasAct) ? (<><button onClick={r?.onAct} title={r?.actTip} className={S.s618}><span className={S.s451}>{r?.actIcon}</span></button></>) : null}</div></React.Fragment>))}
</section></React.Fragment>))}
</div>
</div>
</div>
</>) : null}

{(v?.isCalPage) ? (<>
<div data-screen-label="Calendar" className={S.s366}>
<div className={S.s219}>
<div className={S.s220}><h1 className={S.s221}>{v?.calTitle}</h1><span title={v?.calSub} className={S.s222}>{v?.calSub}</span></div>
<div className={S.s367}><div className={S.s368}>{(v?.calViewBtns || []).map((b, $index) => (<React.Fragment key={$index}><button onClick={b?.onClick} className={S.s712} style={{'--v0': b?.bg, '--v1': b?.fg}}><span className={S.s30}>{b?.icon}</span>{b?.label}</button></React.Fragment>))}</div><button onClick={v?.planVisitAny} className={S.s650}><span className={S.s62}>add_location_alt</span>Plan visit</button></div>
</div>
<div className={S.s225}>
<div className={S.s28}><button onClick={v?.calPrev} aria-label="Previous" className={S.s897}><span className={S.s30}>chevron_left</span></button><button onClick={v?.calToday} className={S.s898}>Today</button><button onClick={v?.calNext} aria-label="Next" className={S.s897}><span className={S.s30}>chevron_right</span></button></div>
<span className={S.s963}>{v?.calRange}</span>
<span className={S.s27}></span>
{(v?.calTypes || []).map((t, $index) => (<React.Fragment key={$index}><button onClick={t?.onClick} className={S.s964} style={{'--v0': `1px solid ${t?.border ?? ''}`, '--v1': t?.bg, '--v2': t?.op}}><span className={S.s257} style={{'--v0': t?.c}}></span>{t?.label}<span className={S.s317}>{t?.count}</span></button></React.Fragment>))}
{(v?.calFilters || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s233}>
<button onClick={f?.onToggle} className={S.s234} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.bg}}><span className={S.s235}>{f?.label}</span><span className={S.s186}>{f?.value}</span><span className={S.s385}>{f?.icon}</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s504}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s505} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s651}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}
</div>
</React.Fragment>))}
</div>
<div className={S.s381} style={{'--v0': v?.calCols}}>
<div className={S.s965}>
{(v?.calIsMonth) ? (<>
<div className={S.s511}>
<div className={S.s966}>{(v?.calDow || []).map((d, $index) => (<React.Fragment key={$index}><span className={S.s967}>{d}</span></React.Fragment>))}</div>
<div className={S.s968}>{(v?.calCells || []).map((c, $index) => (<React.Fragment key={$index}><div onClick={c?.onClick} className={S.s969} style={{'--v0': c?.h, '--v1': c?.bg}}>
<span className={S.s970} style={{'--v0': c?.nbg, '--v1': c?.nfg}}>{c?.day}</span>
{(c?.ev || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s971} style={{'--v0': e?.bg, '--v1': e?.fg, '--v2': e?.op, '--v3': e?.td}}>{e?.label}</button></React.Fragment>))}
{(c?.hasMore) ? (<><span className={S.s972}>{c?.more}</span></>) : null}
</div></React.Fragment>))}</div>
</div>
</>) : null}
{(v?.calIsWeek) ? (<>
<div data-scroll="1" className={S.s512}><div className={S.s973}>
{(v?.calWeek || []).map((d, $index) => (<React.Fragment key={$index}><div className={S.s974} style={{'--v0': d?.bg, '--v1': `1px solid ${d?.border ?? ''}`}}>
<button onClick={d?.onClick} className={S.s975}><span className={S.s794} style={{'--v0': d?.fg}}>{d?.label}</span><span className={S.s806}>{d?.count}</span></button>
<div className={S.s911}>{(d?.ev || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s976} style={{'--v0': `1px solid ${e?.border ?? ''}`, '--v1': `3px solid ${e?.fg ?? ''}`, '--v2': e?.op}}><span className={S.s977} style={{'--v0': e?.fg}}>{e?.time} · {e?.kindL}</span><span className={S.s978} style={{'--v0': e?.td}}>{e?.title}</span><span className={S.s979}>{e?.sub}</span></button></React.Fragment>))}</div>
</div></React.Fragment>))}
</div></div>
</>) : null}
{(v?.calIsDay) ? (<>
<div className={S.s511}>
{(v?.calHours || []).map((h, $index) => (<React.Fragment key={$index}><div className={S.s980}><span className={S.s981}>{h?.label}</span><div className={S.s982} style={{'--v0': h?.bg}}>{(h?.ev || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s983} style={{'--v0': `3px solid ${e?.fg ?? ''}`, '--v1': e?.bg, '--v2': e?.op}}><span className={S.s374}><span className={S.s984} style={{'--v0': e?.td}}>{e?.time} · {e?.title}</span><span className={S.s195}>{e?.sub}</span></span><span className={S.s977} style={{'--v0': e?.fg}}>{e?.kindL} · {e?.status}</span></button></React.Fragment>))}</div></div></React.Fragment>))}
</div>
</>) : null}
<span className={S.s278}>Reminders are opportunity next actions and on-hold review dates. Click any event for details and actions.</span>
</div>
<section className={S.s985}>
{(v?.calHasSel) ? (<>
<div className={S.s546}><span className={S.s946} style={{'--v0': v?.calSel?.bg, '--v1': v?.calSel?.fg}}>{v?.calSel?.kindL}</span><button onClick={v?.calClearSel} aria-label="Close details" className={S.s986}><span className={S.s30}>close</span></button></div>
<span className={S.s987}>{v?.calSel?.title}</span>
<div className={S.s988}>{(v?.calSel?.rows || []).map((r, $index) => (<React.Fragment key={$index}><div className={S.s954}><span className={S.s317}>{r?.k}</span><span className={S.s955}>{r?.v}</span></div></React.Fragment>))}</div>
<div className={S.s208}>{(v?.calSel?.actions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s989} style={{'--v0': `1px solid ${a?.border ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}>{a?.label}</button></React.Fragment>))}</div>
</>) : null}
{(v?.calNoSel) ? (<>
<span className={S.s272}>{v?.calAgendaTitle}</span>
{(v?.calAgenda || []).map((e, $index) => (<React.Fragment key={$index}><button onClick={e?.onClick} className={S.s990}><span className={S.s991} style={{'--v0': e?.fg}}></span><span className={S.s35}><span className={S.s992} style={{'--v0': e?.td}}>{e?.time} · {e?.title}</span><span className={S.s278}>{e?.sub}</span></span></button></React.Fragment>))}
{(v?.calNoAgenda) ? (<><span className={S.s230}>Nothing scheduled.</span></>) : null}
</>) : null}
</section>
</div>
</div>
</>) : null}

{(v?.isNotifPage) ? (<>
<div data-screen-label="Notification centre" className={S.s9}>
<div className={S.s993}>
<div className={S.s40}><h1 className={S.s572}>Notifications</h1><span className={S.s42}>{v?.ncSub}</span></div>
<div className={S.s620}><button onClick={v?.ncMarkAll} className={S.s713}><span className={S.s30}>done_all</span>Mark all as read</button><button onClick={v?.ncTogglePrefs} className={S.s994} style={{'--v0': v?.ncPrefBg}}><span className={S.s30}>tune</span>Preferences</button></div>
</div>
<div className={S.s381} style={{'--v0': v?.ncCols}}>
<div className={S.s613}>
<div data-scroll="1" className={S.s883}>{(v?.ncChips || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s995} style={{'--v0': `1px solid ${c?.border ?? ''}`, '--v1': c?.bg, '--v2': c?.fg}}>{c?.label}<span className={S.s885}>{c?.count}</span></button></React.Fragment>))}</div>
{(v?.ncGroups || []).map((g, $index) => (<React.Fragment key={$index}>
<section className={S.s996}>
<span className={S.s997}>{g?.label}</span>
{(g?.items || []).map((n, $index) => (<React.Fragment key={$index}><div className={S.s998} style={{'--v0': n?.bg}}>
<span className={S.s999} style={{'--v0': n?.ibg, '--v1': n?.ifg}}><span className={S.s1000}>{n?.icon}</span></span>
<button onClick={n?.onOpen} className={S.s1001}><span className={S.s541}><span className={S.s734} style={{'--v0': n?.fw}}>{n?.title}</span>{(n?.unread) ? (<><span className={S.s1002}></span></>) : null}</span><span className={S.s881}>{n?.text}</span><span className={S.s278}>{n?.typeL} · {n?.when}</span></button>
<button onClick={n?.onToggle} title={n?.toggleTip} className={S.s1003}><span className={S.s390}>{n?.toggleIcon}</span></button>
</div></React.Fragment>))}
</section>
</React.Fragment>))}
{(v?.ncEmpty) ? (<><div className={S.s1004}><span className={S.s1005}>notifications_off</span><span className={S.s203}>You’re all caught up</span><span className={S.s282}>No notifications match this filter.</span></div></>) : null}
</div>
{(v?.ncShowPrefs) ? (<>
<section className={S.s1006}>
<div className={S.s93}><span className={S.s203}>Notification preferences</span><span className={S.s195}>Choose where each type reaches you. Turning off in-app hides that type from the bell and this page.</span></div>
<div className={S.s1007}><span>Type</span><span className={S.s1008}>In-app</span><span className={S.s1008}>Email</span><span className={S.s1008}>Push</span></div>
{(v?.ncPrefRows || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s1009}><span className={S.s1010}><span className={S.s1011} style={{'--v0': p?.fg}}>{p?.icon}</span>{p?.label}</span>{(p?.ch || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s1012}><button onClick={c?.onClick} aria-label={c?.aria} className={S.s1013} style={{'--v0': c?.bg}}><span className={S.s1014} style={{'--v0': c?.left}}></span></button></span></React.Fragment>))}</div></React.Fragment>))}
<div className={S.s1015}><span className={S.s179}>Remind me before follow-ups and visits</span><div className={S.s208}>{(v?.ncRemind || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s1016} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></div>
<div className={S.s43}><span className={S.s179}>Daily email digest</span><div className={S.s208}>{(v?.ncDigest || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s1016} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></div>
<div className={S.s1017}><span className={S.s93}><span className={S.s179}>Quiet hours</span><span className={S.s195}>No push alerts between 20:00 and 08:00</span></span><button onClick={v?.ncQuiet?.onClick} aria-label="Quiet hours" className={S.s1018} style={{'--v0': v?.ncQuiet?.bg}}><span className={S.s1019} style={{'--v0': v?.ncQuiet?.left}}></span></button></div>
</section>
</>) : null}
</div>
</div>
</>) : null}

{(v?.isModule) ? (<>
<div data-screen-label={v?.mod?.title} className={S.s564}>
<div className={S.s993}><div className={S.s40}><h1 className={S.s572}>{v?.mod?.title}</h1><span className={S.s42}>{v?.mod?.scope}</span></div></div>
{(v?.hasDrill) ? (<>
<div className={S.s1020}><span className={S.s238}>filter_alt</span><span className={S.s1021}>{v?.drill?.from}</span>{(v?.drill?.chips || []).map((c, $index) => (<React.Fragment key={$index}><span className={S.s1022}>{c}</span></React.Fragment>))}<button onClick={v?.clearDrill} className={S.s1023}>Clear</button></div>
</>) : null}
<div className={S.s1024}>
<span className={S.s1025}><span className={S.s1026}>{v?.mod?.icon}</span></span>
<div className={S.s1027}><span className={S.s1028}>{v?.mod?.phase}</span><h2 className={S.s1029}>{v?.mod?.headline}</h2><p className={S.s1030}>{v?.mod?.desc}</p></div>
<div className={S.s1031}>{(v?.mod?.feats || []).map((f, $index) => (<React.Fragment key={$index}><span className={S.s1032}>{f}</span></React.Fragment>))}</div>
<button onClick={v?.goDashboard} className={S.s1033}><span className={S.s130}>arrow_back</span>Back to dashboard</button>
</div>
</div>
</>) : null}

{(v?.isReports) ? (<>
<Reports embedded={true} canExport={v?.repCanExport} leads={v?.repLeads} opps={v?.repOpps} fus={v?.repFus} visits={v?.repVisits} employees={v?.repEmps} avail={v?.extAvail} toast={v?.extToast} meEmail={v?.mailMe?.email} />
</>) : null}
{(v?.isAdmin) ? (<>
{(v?.admRO) ? (<><div className={S.s1034}><span className={S.s91}>visibility</span>You can view settings. Only Management can change them.</div></>) : null}
<AdminSettings embedded={true} readOnly={v?.admRO} readOnlyMsg="Only Management can change settings." tenant={v?.tenant} setTenant={v?.setTenant} usage={v?.admUsage} avail={v?.extAvail} toast={v?.extToast} openModules={v?.admOpenModules} openFormBuilder={v?.admOpenFB} userName={v?.admUser} />
</>) : null}
{(v?.isMail) ? (<>
<MailCenter embedded={true} role={v?.extRole} me={v?.mailMe} leads={v?.mailLeads} customers={v?.mailCusts} avail={v?.extAvail} openLead={v?.mailOpenLead} openCust={v?.mailOpenCust} newLeadFrom={v?.mailNewLead} newFu={v?.mailNewFu} logAct={v?.mailLogAct} events={v?.mailEvents} employees={v?.mailEmps} meKey={v?.mailMeKey} addFu={v?.mailAddFu} logEmail={v?.mailLog} openCalendar={v?.mailOpenCal} />
</>) : null}
{(v?.isFB) ? (<>
<LeadFormBuilder embedded={true} config={v?.fbConfig} publish={v?.fbPublish} toast={v?.extToast} customLib={v?.fbLib} avail={v?.extAvail} userName={v?.fbUser} />
</>) : null}
{(v?.isExt) ? (<>
<IndustryModules page={v?.extPage} role={v?.extRole} people={v?.extPeople} customers={v?.extCust} tenant={v?.tenant} setTenant={v?.setTenant} toast={v?.extToast} createLead={v?.extLead} srcCounts={v?.srcCounts} avail={v?.extAvail} />
</>) : null}

{(v?.isProfile) ? (<>
<div data-screen-label="Profile" className={S.s564}>
<div className={S.s993}><div className={S.s40}><h1 className={S.s572}>My profile</h1><span className={S.s42}>Contact details, preferences and password</span></div><div className={S.s556}><button onClick={v?.discardProfile} className={S.s1035}>Discard</button><button onClick={v?.saveProfile} className={S.s833}>Save changes</button></div></div>
<div className={S.s381} style={{'--v0': v?.profileCols}}>
<section className={S.s1036}>
<div className={S.s10}><span className={S.s1037}>{v?.user?.initials}</span><div className={S.s93}><span className={S.s1038}>{v?.user?.name}</span><span className={S.s282}>{v?.user?.designation}</span><span className={S.s1039}>{v?.user?.role}</span></div></div>
<div className={S.s1040}>
{(v?.profileFacts || []).map((f, $index) => (<React.Fragment key={$index}><div className={S.s1041}><span className={S.s82}>{f?.k}</span><span className={S.s1042}>{f?.v}</span></div></React.Fragment>))}
</div>
<span className={S.s1043}>Name, employee ID, role and reporting line are managed by your administrator.</span>
</section>
<div className={S.s839}>
<section className={S.s1044}>
<span className={S.s203}>Contact details</span>
<div className={S.s1045}>
<label className={S.s54}>Mobile number<input value={v?.draft?.phone} onChange={v?.onPhone} className={S.s1046} style={{'--v0': `1.5px solid ${v?.phoneBorder ?? ''}`}} />{(v?.hasPhoneErr) ? (<><span className={S.s231}>{v?.phoneErr}</span></>) : null}</label>
<label className={S.s54}>Alternate mobile (optional)<input value={v?.draft?.alt} onChange={v?.onAlt} placeholder="+91" className={S.s1047} /></label>
<label className={S.s54}>Work email<input value={v?.user?.email} readOnly={true} className={S.s1048} /></label>
</div>
</section>
<section className={S.s1044}>
<span className={S.s203}>Preferences</span>
<div className={S.s43}><span className={S.s635}>Default dashboard period</span><div className={S.s208}>{(v?.prefPeriods || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s1016} style={{'--v0': `1px solid ${p?.border ?? ''}`, '--v1': p?.bg, '--v2': p?.fg}}>{p?.label}</button></React.Fragment>))}</div></div>
<div className={S.s1040}>
{(v?.toggles || []).map((t, $index) => (<React.Fragment key={$index}><div className={S.s1049}><span className={S.s93}><span className={S.s17}>{t?.t}</span><span className={S.s195}>{t?.d}</span></span><button onClick={t?.onClick} aria-label={t?.t} className={S.s1018} style={{'--v0': t?.bg}}><span className={S.s1050} style={{'--v0': t?.left}}></span></button></div></React.Fragment>))}
</div>
</section>
<section className={S.s1044}>
<span className={S.s203}>Change password</span>
<div className={S.s1051}>
{(v?.pwFields || []).map((f, $index) => (<React.Fragment key={$index}><label className={S.s54}>{f?.label}<input type="password" value={f?.value} onChange={f?.onChange} className={S.s1046} style={{'--v0': `1.5px solid ${f?.border ?? ''}`}} />{(f?.hasErr) ? (<><span className={S.s231}>{f?.err}</span></>) : null}</label></React.Fragment>))}
</div>
<div className={S.s219}><span className={S.s278}>At least 8 characters with a number.</span><button onClick={v?.changePw} className={S.s1052}>Update password</button></div>
</section>
</div>
</div>
</div>
</>) : null}

</div>
</main>
</div>
{(v?.anyMenu) ? (<><div onClick={v?.closeMenus} className={S.s1053}></div></>) : null}
</div>
</>) : null}

{(v?.hasModal) ? (<>
<div onClick={v?.closeModal} data-scroll="1" className={S.s1054}>
<div onClick={v?.stopProp} role="dialog" className={S.s1055}>
<div className={S.s1056}><div className={S.s16}><span className={S.s1038}>{v?.modal?.title}</span><span className={S.s1057}>{v?.modal?.sub}</span></div><button onClick={v?.closeModal} aria-label="Close" className={S.s1058}><span className={S.s91}>close</span></button></div>
<div className={S.s1059}>
{(v?.modalFields || []).map((f, $index) => (<React.Fragment key={$index}>
<div className={S.s634} style={{'--v0': f?.span}}>
{(f?.hasLabel) ? (<><span className={S.s635}>{f?.label}{(f?.req) ? (<><span className={S.s636}> *</span></>) : null}</span></>) : null}
{(f?.isText) ? (<><input type={f?.type} value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} className={S.s1060} style={{'--v0': `1.5px solid ${f?.border ?? ''}`}} /></>) : null}
{(f?.isArea) ? (<><textarea value={f?.value} onChange={f?.onChange} placeholder={f?.placeholder} rows="3" className={S.s638} style={{'--v0': `1.5px solid ${f?.border ?? ''}`}}></textarea></>) : null}
{(f?.isSelect) ? (<><button onClick={f?.onToggle} className={S.s639} style={{'--v0': `1.5px solid ${f?.border ?? ''}`, '--v1': f?.displayFg}}><span className={S.s640}>{f?.display}</span><span className={S.s123}>expand_more</span></button>
{(f?.open) ? (<><div data-scroll="1" className={S.s1061}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s642} style={{'--v0': o?.bg}}>{o?.label}{(o?.active) ? (<><span className={S.s238}>check</span></>) : null}</button></React.Fragment>))}</div></>) : null}</>) : null}
{(f?.isChips) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s842} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isCheck) ? (<><button onClick={f?.onCheck} className={S.s645}><span className={S.s646} style={{'--v0': `1.5px solid ${f?.checkBorder ?? ''}`, '--v1': f?.checkBg}}><span className={S.s517}>{f?.checkIcon}</span></span>{f?.text}</button></>) : null}
{(f?.isMulti) ? (<><div className={S.s208}>{(f?.options || []).map((o, $index) => (<React.Fragment key={$index}><button onClick={o?.onClick} className={S.s644} style={{'--v0': `1px solid ${o?.border ?? ''}`, '--v1': o?.bg, '--v2': o?.fg}}><span className={S.s390}>{o?.mIcon}</span>{o?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isInfo) ? (<><div className={S.s1062}>{f?.text}</div></>) : null}
{(f?.hasErr) ? (<><span className={S.s231}>{f?.err}</span></>) : null}
</div>
</React.Fragment>))}
</div>
<div className={S.s1063}><button onClick={v?.closeModal} className={S.s622}>Cancel</button><button onClick={v?.confirmModal} className={S.s1064} style={{'--v0': v?.modalConfirmBg}}>{v?.modal?.confirm}</button></div>
</div>
</div>
</>) : null}
{(v?.hasToast) ? (<><div className={S.s1065}><span className={S.s1066}>check_circle</span>{v?.toast}</div></>) : null}
</div>
</>
    );
  }
}

export default ProwessCrmWeb;