import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/EnterpriseSettings.module.css';



const EKEY='prowess.crm.ent.v1';
const clone=o=>JSON.parse(JSON.stringify(o));
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmtD=s=>{if(!s||!/^\d{4}-\d{2}-\d{2}$/.test(s))return s||'—';const p=s.split('-');return +p[2]+' '+MON[+p[1]-1]+' '+p[0];};
const stamp=()=>{const n=new Date();return n.getDate()+' '+MON[n.getMonth()]+' '+n.getFullYear()+', '+String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0');};
const iso=()=>{const n=new Date();return n.getFullYear()+'-'+String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');};
const addDays=(s,n)=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(s||''))return '—';const t=new Date(s+'T00:00:00');t.setDate(t.getDate()+n);return t.getDate()+' '+MON[t.getMonth()]+' '+t.getFullYear();};
const USERS=['Vikram Shah','Priya Raghavan','Arjun Mehta','Neha Kulkarni','Rohit Deshpande','Sana Shaikh','Karthik Iyer','Divya Nair','Aman Verma','Sourav Ghosh','Rahul Joshi'];
const BR=['Pune HQ','Mumbai','Ahmedabad','Bengaluru','Gurugram','Kolkata'];
const ROLE4=['Sales executive','Sales manager','Management','Administrator'];
const ENTS=['Leads','Customers','Contacts','Opportunities','Activities','Products'];
const LANGN=()=>window.ProwessI18n?window.ProwessI18n.LANGS.map(l=>l.english):['English','Hindi','Marathi','Tamil','Gujarati'];
const emailValid=v=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v||'')?'':'Enter a valid email address';
const G=['#E5F4EC','#127A4D'],Y=['#FFF4E0','#7A4A00'],N=['#F0F3F8','#4F5B76'],B=['#EEF3FD','#11379E'],R=['#FDECEA','#A32A20'],P=['#F3EDFC','#5B2DA8'];
const CH={Active:G,Approved:G,Completed:G,Success:G,Paid:G,Deployed:G,Draft:N,Paused:N,Revoked:N,'Rolled back':N,Rejected:N,Company:N,Pending:Y,'Pending approval':Y,'In progress':Y,Due:Y,Regional:Y,Open:B,National:B,Email:B,Import:B,Failed:R,Blocked:R,WhatsApp:G,Export:G,SMS:P,'Bulk update':P};
const SAMPLE={contact_name:'Anand Kulkarni',company:'Patil Engineering Works',owner_name:'Arjun Mehta',product:'CNC turning centre',quote_no:'SIS/Q/PUN/26-27/0318',valid_till:'31 Dec 2026',visit_date:'15 Dec 2026, 11:00'};
const HDR={Leads:['Lead name','Company','Mobile','Email','City','State','Industry','Lead source','Expected value','Owner'],Customers:['Customer name','GSTIN','PAN','City','State','Industry','Credit limit','Payment terms','Owner'],Contacts:['Name','Company','Designation','Mobile','Email'],Opportunities:['Opportunity','Customer','Stage','Amount','Expected close','Owner'],Activities:['Date','Type','Related to','Summary','Outcome','Owner'],Products:['Product code','Name','HSN','Unit price','GST rate']};
const csvLine=a=>a.map(x=>{const s=String(x==null?'':x);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}).join(',');
const dl=(name,text,type)=>{const u=URL.createObjectURL(new Blob([text],{type:type||'text/csv'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500);};
const numPv=r=>{const n=String(r.next||1).padStart(+r.dig||4,'0');return r.fmt==='PREFIX-####'?r.prefix+'-'+n:r.fmt==='PREFIX/YY-YY/####'?r.prefix+'/26-27/'+n:r.prefix+'/PUN/26-27/'+n;};
const FLSF=[['Leads','Mobile number'],['Leads','Email'],['Leads','Expected value'],['Leads','Lead source'],['Customers','GSTIN'],['Customers','Credit limit'],['Customers','Payment terms'],['Opportunities','Amount'],['Opportunities','Discount %'],['Opportunities','Margin %'],['Opportunities','Win probability'],['Reports','Revenue and margin figures']];
const FLSC={Edit:['edit','#E5F4EC','#127A4D'],'Read only':['visibility','#EEF3FD','#11379E'],Hidden:['visibility_off','#F0F3F8','#66718A']};

const T={
 teams:{title:'Sales hierarchy',sub:'Regions contain zones, zones contain territories. Managers see the records of everyone below them, and targets roll up the same way.',add:'Add unit',noun:'unit',name:'name',tree:1,cols:[
  {k:'name',l:'Unit',req:1,uniq:1,sub:r=>r.type},{k:'type',l:'Level',t:'sel',o:['Region','Zone','Territory','Team'],hide:1},
  {k:'parent',l:'Reports to',t:'sel',o:(d,row)=>['—'].concat(d.t.teams.map(x=>x.name).filter(n=>n!==row.name)),valid:(v,row,d,orig)=>{let cur=v,g=0;while(cur&&cur!=='—'&&g<60){if(cur===row.name||cur===orig)return 'A unit can\'t report to itself or to a unit below it.';const p=d.t.teams.find(x=>x.name===cur);cur=p?p.parent:'';g++;}return '';}},
  {k:'head',l:'Head',t:'sel',o:USERS},{k:'cover',l:'Coverage',ph:'States, cities or PIN ranges',wide:1},{k:'active',l:'Active',t:'sw'}],
  canDel:(r,d)=>d.t.teams.some(x=>x.parent===r.name)?'Move the units under '+r.name+' first.':true,
  onRename:(d,o,n)=>d.t.teams.forEach(x=>{if(x.parent===o)x.parent=n;})},
 hours:{title:'Working hours',sub:'Used for SLA timers, reminder delivery and visit planning.',noAdd:1,noDel:1,noun:'day',name:'day',cols:[{k:'day',l:'Day',ro:1},{k:'on',l:'Working day',t:'sw'},{k:'from',l:'Opens',t:'time'},{k:'to',l:'Closes',t:'time',valid:(v,r)=>r.on&&v<=r.from?'Closing time must be after opening time':''}]},
 hol:{title:'Holiday calendar',sub:'National, regional and company holidays, per branch.',add:'Add holiday',noun:'holiday',name:'name',sort:'date',filter:'type',cols:[{k:'date',l:'Date',t:'date',req:1},{k:'name',l:'Holiday',req:1},{k:'type',l:'Type',t:'sel',o:['National','Regional','Company'],chip:1},{k:'br',l:'Branches',t:'multi',o:BR,req:1,wide:1}]},
 ip:{title:'Allowed IP ranges',sub:'When IP restriction is on, sign-in is allowed only from these ranges.',add:'Add range',noun:'IP range',name:'label',cols:[{k:'label',l:'Label',req:1},{k:'range',l:'IP range (CIDR)',req:1,mono:1,valid:v=>/^(\d{1,3}\.){3}\d{1,3}(\/(\d|[12]\d|3[0-2]))?$/.test(v)&&v.split('/')[0].split('.').every(x=>+x<256)?'':'Enter an IPv4 address or CIDR range, e.g. 103.21.58.0/24'},{k:'applies',l:'Applies to',t:'sel',o:['All users','Administrators only','Web only (mobile exempt)']},{k:'active',l:'Active',t:'sw'}]},
 audit:{title:'Settings audit log',sub:'Every change made in Settings, newest first.',ro:1,exp:1,filter:'area',search:1,noun:'entry',name:'action',empty:'No changes match.',cols:[{k:'when',l:'When'},{k:'user',l:'User',w:1},{k:'area',l:'Area'},{k:'action',l:'Change',wide:1},{k:'ip',l:'IP address',mono:1}]},
 logins:{title:'Login history',sub:'Sign-ins on web and mobile in the last 30 days.',ro:1,exp:1,filter:'result',search:1,noun:'sign-in',name:'user',cols:[{k:'when',l:'When'},{k:'user',l:'User',w:1},{k:'device',l:'Device'},{k:'ip',l:'IP address',mono:1},{k:'loc',l:'Location'},{k:'result',l:'Result',chip:1}]},
 appr:{title:'Workflows',sub:'Requests go to each approver in order and escalate if not actioned in time.',add:'New workflow',noun:'workflow',name:'name',filter:'module',cols:[{k:'name',l:'Workflow',req:1,uniq:1,sub:r=>r.module},{k:'module',l:'Module',t:'sel',o:['Opportunity','Quotation','Lead','Customer','Visit expense'],hide:1},{k:'trig',l:'When',t:'sel',o:['Discount above','Deal value above','Margin below','Marked lost','Field changed','Expense above']},{k:'thr',l:'Threshold',req:1,ph:'e.g. 10% or ₹50,00,000'},{k:'appr',l:'Approvers in order',t:'multi',o:['Sales manager','Branch head','Management','Finance','Administrator'],join:' → ',req:1,wide:1},{k:'esc',l:'Escalate after (hrs)',t:'num',valid:v=>v>=1&&v<=168?'':'Enter 1 to 168 hours'},{k:'active',l:'Active',t:'sw'}]},
 auto:{title:'Rules',sub:'Rules run in the order listed when their trigger fires.',add:'New rule',noun:'rule',name:'name',filter:'module',cols:[{k:'name',l:'Rule',req:1,uniq:1,sub:r=>r.module+' · '+r.trig},{k:'module',l:'Module',t:'sel',o:['Lead','Customer','Opportunity','Follow-up','Visit'],hide:1},{k:'trig',l:'Trigger',t:'sel',o:['Record created','Field updated','Stage changed','No activity for','Date reached'],hide:1},{k:'cond',l:'Condition',ph:'e.g. Source is Website enquiry',wide:1},{k:'act',l:'Action',t:'sel',o:['Send email','Send WhatsApp','Send SMS','Create follow-up','Assign owner','Update field','Notify user','Call webhook'],sub:r=>r.det},{k:'det',l:'Action details',hide:1,ph:'Template, field value or recipients'},{k:'runs',l:'Runs (30 days)',ro:1},{k:'active',l:'Active',t:'sw'}],init:()=>({runs:0}),acts:[{l:'Test',fn:'testRule'}]},
 sla:{title:'Response-time targets',sub:'Timers start when a record is created or assigned. Breaches notify the escalation contact.',add:'New target',noun:'SLA target',name:'name',cols:[{k:'name',l:'Target',req:1,uniq:1,sub:r=>r.module+' · '+r.pri+' priority'},{k:'module',l:'Applies to',t:'sel',o:['Lead','Quotation','Approval','Service request'],hide:1},{k:'pri',l:'Priority',t:'sel',o:['High','Medium','Low','All'],hide:1},{k:'first',l:'First response (hrs)',t:'num',req:1,valid:v=>v>0?'':'Enter hours above 0'},{k:'res',l:'Resolution (hrs)',t:'num',req:1,valid:(v,r)=>+v>+r.first?'':'Must be longer than first response'},{k:'esc',l:'Escalate to',t:'sel',o:['Sales manager','Branch head','Management']},{k:'bh',l:'Business hours',t:'sw'},{k:'active',l:'Active',t:'sw'}]},
 dup:{title:'Matching rules',sub:'Checked when a record is created, imported or edited.',add:'New rule',noun:'matching rule',name:'module',cols:[{k:'module',l:'Module',t:'sel',o:['Lead','Customer','Contact','Opportunity']},{k:'match',l:'Match on',t:'multi',o:['Mobile','Email','Company name','GSTIN','PAN','Website'],join:' + ',req:1},{k:'mt',l:'Match type',t:'sel',o:['Exact','Fuzzy (similar spelling)']},{k:'act',l:'On match',t:'sel',o:['Warn and allow','Block','Auto-merge']},{k:'active',l:'Active',t:'sw'}]},
 dups:{title:'Possible duplicates',sub:'Found by the last scan. Merging keeps the record chosen under Merge behaviour.',ro:1,noun:'pair',name:'a',empty:'No possible duplicates. Run a scan to check again.',cols:[{k:'a',l:'Record',sub:r=>r.module,w:1},{k:'b',l:'Possible duplicate'},{k:'why',l:'Matched on'},{k:'score',l:'Score',mono:1}],acts:[{l:'Merge',fn:'merge'},{l:'Not a duplicate',fn:'notDup'}],bacts:[['Scan now','manage_search','scanDups']]},
 tpl:{title:'Templates',sub:'Used by users, automations and notifications. WhatsApp needs Meta approval and SMS needs DLT registration before first use.',add:'New template',noun:'template',name:'name',filter:'ch',cols:[{k:'name',l:'Template',req:1,uniq:1,sub:r=>r.cat+' · '+r.lang},{k:'ch',l:'Channel',t:'sel',o:['Email','WhatsApp','SMS'],chip:1},{k:'cat',l:'Category',t:'sel',o:['Welcome','Follow-up','Quotation','Reminder','Festival','Promotion'],hide:1},{k:'lang',l:'Language',t:'sel',o:()=>LANGN(),hide:1},{k:'subj',l:'Email subject',hide:1,hint:'Email only',ph:'Subject line'},{k:'body',l:'Message',t:'area',req:1,valid:(v,r)=>r.ch==='SMS'&&v.length>320?'SMS templates are limited to 320 characters (2 parts)':''},{k:'st',l:'Status',t:'sel',o:['Draft','Pending approval','Approved'],chip:1}]},
 ntf:{title:'Rules',sub:'Each event can notify different people on different channels.',add:'New rule',noun:'notification rule',name:'ev',cols:[{k:'ev',l:'Event',req:1,uniq:1,w:1},{k:'ch',l:'Channels',t:'multi',o:['In-app','Push','Email','WhatsApp','SMS'],req:1},{k:'to',l:'Recipients',t:'multi',o:['Owner','Manager','Branch head','Management','Approver','Administrator','Customer'],req:1,wide:1},{k:'when',l:'Timing',t:'sel',o:['Instant','Daily digest (8 am)','Weekly digest (Monday)']},{k:'active',l:'Active',t:'sw'}]},
 num:{title:'Series',sub:'Numbers are assigned when a record is saved and are never reused.',add:'New series',noun:'series',name:'module',cols:[{k:'module',l:'Record',t:'sel',o:['Lead','Customer','Opportunity','Quotation','Visit','Service request','Purchase order'],uniq:1,w:1},{k:'prefix',l:'Prefix',req:1,mono:1,up:1,valid:v=>/^[A-Z0-9\/-]{1,8}$/.test(v)?'':'Use up to 8 capital letters, numbers, / or -'},{k:'fmt',l:'Format',t:'sel',o:['PREFIX-####','PREFIX/YY-YY/####','PREFIX/BRANCH/YY-YY/####'],mono:1},{k:'next',l:'Next number',t:'num',valid:v=>v>=1?'':'Enter 1 or more'},{k:'dig',l:'Digits',t:'num',hide:1,valid:v=>v>=3&&v<=8?'':'Enter 3 to 8'},{k:'reset',l:'Reset',t:'sel',o:['Every financial year','Never']},{k:'pv',l:'Next ID',calc:numPv,mono:1}]},
 tax:{title:'Tax rates',sub:'Applied on quotations and opportunity values.',add:'Add rate',noun:'tax rate',name:'name',single:'def',cols:[{k:'name',l:'Name',req:1,uniq:1,w:1},{k:'type',l:'Type',t:'sel',o:['GST','IGST','Cess','TDS','Zero-rated']},{k:'rate',l:'Rate %',t:'num',valid:v=>v>=0&&v<=100?'':'Enter 0 to 100'},{k:'apply',l:'Applies to',ph:'HSN/SAC or product group',wide:1},{k:'def',l:'Default',t:'sw'},{k:'active',l:'Active',t:'sw'}]},
 cur:{title:'Currencies',sub:'Rates convert foreign-currency deals into INR for reports.',add:'Add currency',noun:'currency',name:'code',cols:[{k:'code',l:'Code',req:1,uniq:1,mono:1,up:1,valid:v=>/^[A-Z]{3}$/.test(v)?'':'Use the 3-letter ISO code'},{k:'sym',l:'Symbol',req:1},{k:'rate',l:'1 unit in ₹',t:'num',valid:v=>v>0?'':'Enter a rate above 0'},{k:'upd',l:'Updated',ro:1},{k:'active',l:'Active',t:'sw'}],init:()=>({upd:'Today'}),canDel:r=>r.code==='INR'?'INR is the base currency.':true},
 jobs:{title:'Recent jobs',sub:'Imports, exports and bulk updates. Each one is also in the audit log.',ro:1,exp:1,noun:'job',name:'detail',empty:'No jobs yet.',cols:[{k:'when',l:'When'},{k:'type',l:'Job',chip:1},{k:'ent',l:'Records'},{k:'detail',l:'Details',wide:1},{k:'by',l:'By'},{k:'st',l:'Status',chip:1}]},
 dsr:{title:'Data-subject requests',sub:'Requests to access, correct or erase personal data. Respond within 30 days.',add:'Log request',noun:'request',name:'ref',filter:'st',cols:[{k:'ref',l:'Reference',ro:1,mono:1},{k:'who',l:'Requested by',req:1,sub:r=>r.mail,w:1},{k:'mail',l:'Email or mobile',hide:1,req:1},{k:'type',l:'Request',t:'sel',o:['Access my data','Correct my data','Erase my data','Withdraw consent']},{k:'recv',l:'Received',t:'date'},{k:'due',l:'Due',calc:r=>addDays(r.recv,30)},{k:'st',l:'Status',t:'sel',o:['Open','In progress','Completed','Rejected'],chip:1}],init:d=>({ref:'DSR-'+String(13+d.t.dsr.length).padStart(4,'0'),st:'Open'}),acts:[{l:'Mark completed',when:r=>r.st==='Open'||r.st==='In progress',fn:'dsrDone'}]},
 keys:{title:'API keys',sub:'Each key can only do what its scopes allow. A key is shown once, when it is created.',add:'Create key',noun:'API key',name:'name',cols:[{k:'name',l:'Name',req:1,uniq:1,w:1},{k:'sc',l:'Scopes',t:'multi',o:['Leads: read','Leads: write','Customers','Opportunities','Activities','Reports'],req:1,wide:1},{k:'key',l:'Key',calc:r=>'pk_live_••••'+String(r.key||'').slice(-4),mono:1},{k:'created',l:'Created',ro:1},{k:'last',l:'Last used',ro:1},{k:'st',l:'Status',ro:1,chip:1}],acts:[{l:'Revoke',when:r=>r.st==='Active',fn:'revoke',danger:1}],
  onAdd:r=>{const k='pk_live_'+Array.from({length:32},()=>'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random()*36)]).join('');r.key=k;r.created=fmtD(iso());r.last='Never';r.st='Active';return k;}},
 hooks:{title:'Webhooks',sub:'Sends a signed JSON payload to your endpoint when these events happen.',add:'Add webhook',noun:'webhook',name:'url',cols:[{k:'url',l:'Endpoint URL',req:1,mono:1,wide:1,valid:v=>/^https:\/\/[^\s\/]+\.[^\s]+$/.test(v)?'':'Enter an https:// URL'},{k:'ev',l:'Events',t:'multi',o:['lead.created','lead.assigned','opportunity.won','opportunity.lost','customer.created','visit.checked_in'],req:1,wide:1},{k:'st',l:'Status',t:'sel',o:['Active','Paused'],chip:1},{k:'last',l:'Last delivery',ro:1}],init:()=>({last:'No deliveries yet'}),acts:[{l:'Send test',fn:'testHook'}]},
 inv:{title:'Invoices',sub:'GST invoices raised to Sahyadri Industrial Systems Pvt. Ltd.',ro:1,noun:'invoice',name:'no',cols:[{k:'no',l:'Invoice',mono:1},{k:'date',l:'Date'},{k:'per',l:'For',wide:1},{k:'amt',l:'Amount',w:1},{k:'st',l:'Status',chip:1}],acts:[{l:'Download',fn:'dlInv'},{l:'Pay now',when:r=>r.st==='Due',fn:'payInv'}]},
 chg:{title:'Change history',sub:'Configuration change sets made in the sandbox.',ro:1,noun:'change set',name:'ref',filter:'st',cols:[{k:'ref',l:'Ref',mono:1},{k:'what',l:'Change',wide:1,sub:r=>r.area},{k:'by',l:'By'},{k:'date',l:'Date'},{k:'st',l:'Status',chip:1}],acts:[{l:'Deploy',when:r=>r.st==='Pending',fn:'deploy'},{l:'Roll back',when:r=>r.st==='Deployed',fn:'rollback',danger:1}]}
};

const POL={
 hoursP:{title:'Calendar rules',sub:'How working hours and holidays affect the rest of the CRM.',items:[['hTz','sel','Time zone for SLAs','Branches follow the company time zone',['Asia/Kolkata (IST)','Asia/Dubai (GST)','Asia/Singapore (SGT)']],['hSla','sw','Pause SLA timers outside working hours','Response targets count business hours only'],['hRem','sw','Hold reminders on holidays','Reminders due on a holiday go out the next working day'],['hVisit','sw','Block visit planning on holidays','Field users can\'t schedule visits on their branch holidays']]},
 sso:{title:'Single sign-on',sub:'Let users sign in with your company identity provider.',items:[['ssoOn','sw','Enable single sign-on',''],['ssoProv','sel','Identity provider','',['Google Workspace','Microsoft Entra ID','Okta','Other SAML 2.0']],['ssoDomain','txt','Company email domain','Users with this domain are sent to SSO',null,v=>/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(v)?'':'Enter a domain like sahyadri-ind.in'],['ssoEnforce','sw','Require SSO for everyone except administrators','Password sign-in stays available to admins as a fallback']]},
 mfa:{title:'Two-step verification',sub:'A second check at sign-in, on web and mobile.',items:[['mfaReq','sel','Required for','',['Off','Administrators only','Managers and above','Everyone']],['mfaMethod','sel','Allowed methods','',['Authenticator app','Authenticator app or SMS OTP','SMS OTP only']],['mfaTrust','sel','Remember trusted devices for','',['Never','7 days','30 days']]]},
 pw:{title:'Password policy',sub:'Applies to users who sign in with a password.',items:[['pwMin','num','Minimum length','8 to 32 characters',null,v=>v>=8&&v<=32?'':'Enter a length between 8 and 32'],['pwCx','sel','Complexity','',['Letters and numbers','Letters, numbers and a symbol','Upper and lower case, numbers and a symbol']],['pwExp','sel','Password expiry','',['Never','60 days','90 days','180 days']],['pwHist','num','Block reuse of recent passwords','How many previous passwords to block',null,v=>v>=0&&v<=24?'':'Enter 0 to 24'],['pwLock','num','Lock account after failed attempts','Unlocks after 30 minutes or by an admin',null,v=>v>=3&&v<=10?'':'Enter 3 to 10']]},
 sess:{title:'Sessions and network',sub:'',items:[['sTime','sel','Session timeout','Sign users out after inactivity',['1 hour','4 hours','8 hours','24 hours']],['sConc','sel','Sessions per user','',['1 web + 1 mobile','2 web + 1 mobile','Unlimited']],['ipOn','sw','Restrict sign-in to allowed IP ranges','Uses the ranges listed below']]},
 logs:{title:'Retention and alerts',sub:'',items:[['logRet','sel','Keep audit and login logs for','',['1 year','3 years','7 years']],['logAlert','sw','Alert on blocked or repeated failed sign-ins',''],['logMail','txt','Send security alerts to','',null,emailValid]]},
 apprP:{title:'Approval rules',sub:'Apply to every workflow above.',items:[['apSelf','sw','Block self-approval','Users can\'t approve their own requests even if they are an approver'],['apMobile','sw','Approve from mobile and email','Approvers can act from the app or a secure email link'],['apDeleg','sw','Allow delegation during leave','Requests go to the delegate set in the approver\'s profile']]},
 autoP:{title:'Limits',sub:'',items:[['auPause','sw','Pause all automations','Use during data migration or large imports'],['auMax','sel','Max automated actions per record per day','Stops rules from triggering each other in a loop',['5','10','25']],['auLog','sel','Keep run history for','',['30 days','90 days','1 year']]]},
 asg:{title:'Lead assignment defaults',sub:'Used when no assignment rule matches. Detailed rules are in Lead assignment.',items:[['asgM','sel','Assignment method','',['Territory, then round robin','Round robin','Load balanced (fewest open leads)','Manual by manager']],['asgCap','num','Max open leads per executive','New leads skip users at this limit',null,v=>v>=5&&v<=500?'':'Enter 5 to 500'],['asgRe','sel','Reassign if there is no first response','',['Off','After 4 business hours','After 24 business hours','After 48 business hours']]],acts:[['Open assignment rules','open_in_new','openAssign']]},
 merge:{title:'Merge behaviour',sub:'',items:[['mgMaster','sel','Surviving record','Which record keeps its ID after a merge',['Oldest record','Most recently updated','Most complete record']],['mgAct','sw','Keep activities, follow-ups and emails from both',''],['mgWho','sel','Who can merge','',['Managers and above','Management only','Administrators only']]]},
 send:{title:'Senders',sub:'Used by templates, automations and notifications.',items:[['fromName','txt','Email sender name',''],['fromMail','txt','Email sender address','',null,emailValid],['waNum','txt','WhatsApp Business number','',null,v=>/^\+?\d[\d\s]{9,15}$/.test(v)?'':'Enter a phone number with country code'],['smsId','txt','SMS sender ID (DLT)','6 letters registered with DLT',null,v=>/^[A-Z]{6}$/.test(v)?'':'Enter 6 capital letters']]},
 ntfP:{title:'Delivery',sub:'',items:[['quiet','sel','Quiet hours','Non-urgent push, WhatsApp and SMS wait until morning',['Off','9 pm – 8 am','10 pm – 7 am']],['ntfOwn','sw','Users can mute rules for themselves','Approvals and SLA breaches can\'t be muted']]},
 fy:{title:'Financial year and pricing',sub:'',items:[['fyStart','sel','Financial year starts in','',['January','April','July','October']],['qName','sel','Quarter naming','',['Q1 = first quarter of the financial year','Q1 = January to March']],['round','sel','Rounding','',['Nearest rupee','Two decimals']],['taxIn','sel','Price entry','',['Prices exclude tax','Prices include tax']],['multiCur','sw','Multi-currency deals','Quote in foreign currency, report in INR'],['fxAuto','sel','Exchange rate updates','',['Daily from RBI reference rate','Weekly','Manual']]]},
 imp:{tool:1,title:'Import',sub:'CSV files up to 10,000 rows. Columns are matched to fields by header name.',items:[['impEnt','sel','Import into','',ENTS],['impFile','file','File','CSV with headers in the first row'],['impDup','sel','When a duplicate is found','Uses Duplicate & merge rules',['Skip the row','Update the existing record','Create anyway']]],acts:[['Download template','description','dlTemplate'],['Import','upload','doImport',1]]},
 exp:{tool:1,title:'Export',sub:'Exports respect the role\'s data scope and field-level security.',items:[['expEnt','sel','Export','',ENTS],['expScope','sel','Records','',['All records I can see','Changed in the last 30 days','Created this financial year']]],acts:[['Export CSV','download','doExport',1]]},
 bulk:{tool:1,title:'Bulk update',sub:'Change one field on many records at once.',items:[['bEnt','sel','Records','',ENTS.slice(0,4)],['bWhere','txt','Where','Filter, e.g. Territory is Bengaluru Territory'],['bField','sel','Field','',['Owner','Status','Lead source','Industry','Branch','Territory']],['bTo','txt','Set to','New value for every matching record']],acts:[['Run update','published_with_changes','doBulk',1]]},
 ret:{title:'Retention',sub:'What happens to records at the end of their retention period.',items:[['rLead','sel','Closed leads and lost opportunities','',['2 years','3 years','5 years','7 years']],['rMail','sel','Email and WhatsApp copies','',['1 year','3 years','5 years','7 years']],['rCust','sel','Inactive customers','',['5 years','7 years','10 years']],['rAnon','sw','Anonymise instead of delete','Keeps reports accurate while removing personal data']]},
 priv:{title:'Consent and residency',sub:'For India\'s DPDP Act 2023, and GDPR for EU contacts.',items:[['cForm','sw','Capture consent on lead forms','Adds a consent checkbox and stores the text and time'],['cMkt','sw','Block marketing messages without consent','Applies to Festival and Promotion templates'],['res','sel','Data residency','',['India (Mumbai)','India (Mumbai) with DR in Hyderabad']],['dpo','txt','Grievance officer',''],['dpoMail','txt','Grievance officer email','',null,emailValid]]},
 apiP:{title:'API settings',sub:'',items:[['apiRate','sel','Rate limit per key','',['600 requests/min','1,200 requests/min','3,000 requests/min']],['apiIp','sw','Apply IP restrictions to API keys',''],['apiVer','sel','Default API version','',['2026-10','2026-04']]]},
 sb:{title:'Sandbox',sub:'A copy of your configuration and 5% of your data for testing changes.',items:[['sbRef','info','Last refreshed',''],['sbPend','info','Change sets waiting to deploy',''],['sbAuto','sw','Require Management approval to deploy','']],acts:[['Refresh sandbox','sync','refreshSb'],['Deploy pending','rocket_launch','deployAll',1]]}
};
const SEC={teams:[['t','teams']],hours:[['p','hoursP'],['t','hours'],['t','hol']],fls:[['m']],security:[['p','sso'],['p','mfa'],['p','pw'],['p','sess'],['t','ip']],audit:[['t','audit'],['t','logins'],['p','logs']],approvals:[['t','appr'],['p','apprP']],automation:[['t','auto'],['p','autoP']],sla:[['p','asg'],['t','sla']],dup:[['t','dup'],['t','dups'],['p','merge']],tpl:[['t','tpl'],['p','send']],ntf:[['t','ntf'],['p','ntfP']],num:[['t','num']],tax:[['p','fy'],['t','tax'],['t','cur']],data:[['p','imp'],['p','exp'],['p','bulk'],['t','jobs']],privacy:[['p','ret'],['p','priv'],['t','dsr']],api:[['t','keys'],['t','hooks'],['p','apiP']],billing:[['plan'],['t','inv']],sandbox:[['p','sb'],['t','chg']]};
const AREA={teams:'Teams & territories',hours:'Holidays & working hours',fls:'Field-level security',security:'Sign-in & security',audit:'Audit log',approvals:'Approval workflows',automation:'Automation rules',sla:'Assignment & SLA',dup:'Duplicate & merge rules',tpl:'Templates',ntf:'Notification rules',num:'Numbering series',tax:'Taxes, currencies & fiscal year',data:'Import, export & bulk update',privacy:'Data retention & privacy',api:'API keys & webhooks',billing:'Billing & licences',sandbox:'Sandbox & change history'};

const O=(keys,rows)=>rows.map(r=>{const o={};keys.forEach((k,i)=>o[k]=r[i]);return o;});
const DEF=()=>({
 p:{hTz:'Asia/Kolkata (IST)',hSla:true,hRem:true,hVisit:false,ssoOn:true,ssoProv:'Google Workspace',ssoDomain:'sahyadri-ind.in',ssoEnforce:false,mfaReq:'Managers and above',mfaMethod:'Authenticator app or SMS OTP',mfaTrust:'30 days',pwMin:10,pwCx:'Letters, numbers and a symbol',pwExp:'90 days',pwHist:5,pwLock:5,sTime:'8 hours',sConc:'1 web + 1 mobile',ipOn:false,logRet:'3 years',logAlert:true,logMail:'it@sahyadri-ind.in',apSelf:true,apMobile:true,apDeleg:true,auPause:false,auMax:'10',auLog:'90 days',asgM:'Territory, then round robin',asgCap:60,asgRe:'After 24 business hours',mgMaster:'Most complete record',mgAct:true,mgWho:'Managers and above',fromName:'Sahyadri Industrial Sales',fromMail:'sales@sahyadri-ind.in',waNum:'+91 20 6740 2200',smsId:'SAHYIN',quiet:'9 pm – 8 am',ntfOwn:true,fyStart:'April',qName:'Q1 = first quarter of the financial year',round:'Nearest rupee',taxIn:'Prices exclude tax',multiCur:true,fxAuto:'Daily from RBI reference rate',impEnt:'Leads',impDup:'Skip the row',expEnt:'Leads',expScope:'All records I can see',bEnt:'Leads',bWhere:'',bField:'Owner',bTo:'',rLead:'5 years',rMail:'3 years',rCust:'7 years',rAnon:true,cForm:true,cMkt:true,res:'India (Mumbai)',dpo:'Rahul Joshi',dpoMail:'privacy@sahyadri-ind.in',apiRate:'1,200 requests/min',apiIp:false,apiVer:'2026-10',sbRef:'28 Nov 2026, 18:30',sbAuto:true,seats:40},
 fls:(()=>{const S={'Lead source':'Read only',GSTIN:'Read only','Credit limit':'Read only','Payment terms':'Read only','Margin %':'Hidden','Win probability':'Read only','Revenue and margin figures':'Hidden'},M={'Credit limit':'Read only','Margin %':'Read only','Revenue and margin figures':'Read only'};const o={};FLSF.forEach(([m,f])=>{o[m+'|'+f]=[S[f]||'Edit',M[f]||'Edit','Edit','Edit'];});return o;})(),
 t:{
  teams:O(['name','type','parent','head','cover','active'],[['India Sales','Region','—','Vikram Shah','All India',true],['West Zone','Zone','India Sales','Priya Raghavan','Maharashtra, Gujarat, Goa',true],['Pune Territory','Territory','West Zone','Arjun Mehta','Pune, Satara, Kolhapur · PIN 411–416',true],['Mumbai Territory','Territory','West Zone','Rohit Deshpande','Mumbai, Thane, Navi Mumbai',true],['Gujarat Territory','Territory','West Zone','Sana Shaikh','Ahmedabad, Vadodara, Surat',true],['South Zone','Zone','India Sales','Karthik Iyer','Karnataka, Tamil Nadu, Kerala, Telangana',true],['Bengaluru Territory','Territory','South Zone','Divya Nair','Bengaluru Urban, Mysuru',true],['North & East Zone','Zone','India Sales','Vikram Shah','Delhi NCR, Haryana, West Bengal',true],['NCR Territory','Territory','North & East Zone','Aman Verma','Gurugram, Delhi, Noida',true],['Kolkata Territory','Territory','North & East Zone','Sourav Ghosh','Kolkata, Howrah',true],['Key Accounts Team','Team','India Sales','Priya Raghavan','Top 25 accounts by revenue',true]]),
  hours:O(['day','on','from','to'],[['Monday',true,'09:30','18:30'],['Tuesday',true,'09:30','18:30'],['Wednesday',true,'09:30','18:30'],['Thursday',true,'09:30','18:30'],['Friday',true,'09:30','18:30'],['Saturday',true,'09:30','14:00'],['Sunday',false,'09:30','18:30']]),
  hol:O(['date','name','type','br'],[['2026-12-25','Christmas','National',BR],['2027-01-26','Republic Day','National',BR],['2027-03-22','Holi','National',BR],['2027-04-07','Gudi Padwa','Regional',['Pune HQ','Mumbai']],['2027-08-15','Independence Day','National',BR],['2027-09-04','Ganesh Chaturthi','Regional',['Pune HQ','Mumbai']],['2027-10-02','Gandhi Jayanti','National',BR],['2027-10-29','Diwali','National',BR],['2027-10-30','Diwali (day 2)','Company',BR]]),
  ip:O(['label','range','applies','active'],[['Pune HQ office','103.21.58.0/24','All users',true],['Mumbai branch','103.21.60.0/24','All users',true],['Data centre VPN','10.20.0.0/16','Administrators only',true]]),
  audit:O(['when','user','area','action','ip'],[['11 Dec 2026, 10:42','Vikram Shah','Approval workflows','Discount approval threshold changed from 12% to 10%','103.21.58.14'],['10 Dec 2026, 17:05','Rahul Joshi','Sign-in & security','Two-step verification required for Managers and above','103.21.58.14'],['10 Dec 2026, 12:18','Priya Raghavan','Templates','Template "Follow-up after demo (Hindi)" submitted for approval','49.36.112.7'],['9 Dec 2026, 16:40','Vikram Shah','Users','Meera Pillai invited as Sales executive','103.21.58.14'],['8 Dec 2026, 11:22','Rahul Joshi','Numbering series','Lead format changed to LD/YY-YY/#####','103.21.58.14'],['5 Dec 2026, 15:10','Karthik Iyer','Teams & territories','Bengaluru Territory head set to Divya Nair','117.201.9.44'],['2 Dec 2026, 16:20','Vikram Shah','Masters','Lead source "LinkedIn" added','103.21.58.14'],['28 Nov 2026, 18:02','Rahul Joshi','Field-level security','Margin % hidden from Sales executive','103.21.58.14']]),
  logins:O(['when','user','device','ip','loc','result'],[['11 Dec 2026, 10:38','Vikram Shah','Chrome · Windows','103.21.58.14','Pune, MH','Success'],['11 Dec 2026, 10:05','Aman Verma','Prowess app · Android','106.205.33.12','Gurugram, HR','Success'],['11 Dec 2026, 09:47','Karthik Iyer','Safari · macOS','117.201.9.44','Bengaluru, KA','Success'],['11 Dec 2026, 09:12','Arjun Mehta','Prowess app · Android','49.36.98.201','Pune, MH','Success'],['11 Dec 2026, 02:14','neha.kulkarni','Unknown · Linux','185.220.101.4','Outside India','Blocked'],['10 Dec 2026, 19:32','Sourav Ghosh','Prowess app · iOS','223.29.17.80','Kolkata, WB','Success'],['10 Dec 2026, 19:31','Sourav Ghosh','Prowess app · iOS','223.29.17.80','Kolkata, WB','Failed'],['10 Dec 2026, 11:02','Rohit Deshpande','Edge · Windows','103.21.60.9','Navi Mumbai, MH','Success'],['10 Dec 2026, 08:55','Divya Nair','Prowess app · Android','117.201.12.5','Bengaluru, KA','Success']]),
  appr:O(['name','module','trig','thr','appr','esc','active'],[['Discount approval','Opportunity','Discount above','10%',['Sales manager','Management'],24,true],['High-value deal','Opportunity','Deal value above','₹50,00,000',['Management'],48,true],['Lost deal review','Opportunity','Marked lost','Value above ₹10,00,000',['Sales manager'],24,true],['Credit limit change','Customer','Field changed','Credit limit',['Finance','Management'],48,true],['Quotation release','Quotation','Margin below','18%',['Branch head','Management'],12,true],['Visit expense','Visit expense','Expense above','₹5,000',['Sales manager','Finance'],72,false]]),
  auto:O(['name','module','trig','cond','act','det','runs','active'],[['Welcome new web leads','Lead','Record created','Source is Website enquiry','Send WhatsApp','Template: Welcome – web lead',412,true],['Stale lead nudge','Lead','No activity for','7 days, status Contacted','Create follow-up','Call within 1 day, assigned to owner',138,true],['Proposal reminder','Opportunity','Stage changed','Stage is Proposal / Quotation','Create follow-up','Follow up after 3 days',96,true],['Won deal alert','Opportunity','Stage changed','Stage is Won','Notify user','Management and branch head',41,true],['Competitor tag','Opportunity','Field updated','Lost reason is Lost to competitor','Update field','Add tag "Competitor loss"',22,true],['ERP order on win','Opportunity','Stage changed','Stage is Won','Call webhook','ERP order endpoint',41,true]]),
  sla:O(['name','module','pri','first','res','esc','bh','active'],[['Hot leads','Lead','High',1,24,'Sales manager',true,true],['Standard leads','Lead','Medium',4,72,'Sales manager',true,true],['Cold leads','Lead','Low',24,168,'Sales manager',true,true],['Quotation turnaround','Quotation','All',8,48,'Branch head',true,true],['Approval response','Approval','All',4,24,'Management',true,true]]),
  dup:O(['module','match','mt','act','active'],[['Lead',['Mobile'],'Exact','Warn and allow',true],['Lead',['Email'],'Exact','Warn and allow',true],['Lead',['Company name'],'Fuzzy (similar spelling)','Warn and allow',true],['Customer',['GSTIN'],'Exact','Block',true],['Customer',['PAN'],'Exact','Warn and allow',true],['Contact',['Mobile','Email'],'Exact','Auto-merge',false]]),
  dups:O(['a','b','module','why','score'],[['Patil Engineering Works','Patil Engg. Works, Pune','Lead','Company name (fuzzy), same city','92%'],['Anand Kumar · 98220 41187','Anand K. · 98220 41187','Contact','Mobile (exact)','100%'],['Shree Ganesh Fabricators','Shri Ganesh Fabricators','Customer','Company name (fuzzy)','88%']]),
  tpl:O(['name','ch','cat','lang','subj','body','st'],[['Welcome – web lead','WhatsApp','Welcome','English','','Hi {{contact_name}}, thanks for your enquiry about {{product}}. {{owner_name}} from Sahyadri Industrial will call you within one working day.','Approved'],['Visit confirmation','SMS','Reminder','English','','Dear {{contact_name}}, {{owner_name}} will visit {{company}} on {{visit_date}}. -SAHYIN','Approved'],['Quotation cover','Email','Quotation','English','Quotation {{quote_no}} for {{company}}','Dear {{contact_name}},\n\nPlease find attached our quotation {{quote_no}} for {{product}}, valid until {{valid_till}}.\n\nRegards,\n{{owner_name}}\nSahyadri Industrial Systems','Approved'],['Follow-up after demo (Hindi)','WhatsApp','Follow-up','Hindi','','नमस्ते {{contact_name}} जी, डेमो में समय देने के लिए धन्यवाद। कोई प्रश्न हो तो {{owner_name}} से संपर्क करें।','Pending approval'],['Diwali greetings','Email','Festival','English','Diwali greetings from Sahyadri Industrial','Dear {{contact_name}},\n\nWishing you and the {{company}} team a happy and prosperous Diwali.\n\n{{owner_name}}','Draft']]),
  ntf:O(['ev','ch','to','when','active'],[['Lead assigned',['In-app','Push','WhatsApp'],['Owner'],'Instant',true],['Follow-up due',['In-app','Push'],['Owner'],'Instant',true],['Follow-up overdue',['In-app','Email'],['Owner','Manager'],'Daily digest (8 am)',true],['Opportunity won',['In-app','Email'],['Owner','Manager','Management'],'Instant',true],['Approval requested',['In-app','Push','Email'],['Approver'],'Instant',true],['Quotation viewed by customer',['In-app','Push'],['Owner'],'Instant',true],['SLA breached',['In-app','Email','SMS'],['Owner','Manager'],'Instant',true],['Pipeline summary',['Email'],['Manager','Management'],'Weekly digest (Monday)',true]]),
  num:O(['module','prefix','fmt','next','dig','reset'],[['Lead','LD','PREFIX/YY-YY/####',2481,5,'Every financial year'],['Customer','CUS','PREFIX-####',1203,5,'Never'],['Opportunity','OPP','PREFIX/YY-YY/####',642,4,'Every financial year'],['Quotation','SIS/Q','PREFIX/BRANCH/YY-YY/####',318,4,'Every financial year'],['Visit','VST','PREFIX-####',9210,6,'Never'],['Service request','SR','PREFIX/YY-YY/####',77,4,'Every financial year']]),
  tax:O(['name','type','rate','apply','def','active'],[['GST 18%','GST',18,'Machinery and spares · HSN 8458, 8466',true,true],['GST 12%','GST',12,'Tools · HSN 8207',false,true],['GST 5%','GST',5,'Freight · SAC 9965',false,true],['GST 28%','GST',28,'Air compressors · HSN 8414',false,true],['IGST 18%','IGST',18,'Inter-state supply',false,true],['TDS 194Q','TDS',0.1,'Purchases above ₹50 lakh',false,true],['Export (LUT)','Zero-rated',0,'Exports under LUT',false,true]]),
  cur:O(['code','sym','rate','upd','active'],[['INR','₹',1,'Base currency',true],['USD','$',84.6,'Today, 09:00',true],['EUR','€',91.2,'Today, 09:00',true],['AED','د.إ',23.04,'Today, 09:00',true],['GBP','£',107.3,'Today, 09:00',true],['SGD','S$',63.1,'Today, 09:00',false]]),
  jobs:O(['when','type','ent','detail','by','st'],[['9 Dec 2026, 14:10','Import','Leads','IndiaMART export · 214 rows · 9 skipped as duplicates','Priya Raghavan','Completed'],['4 Dec 2026, 11:30','Bulk update','Leads','Owner set to Divya Nair · 38 records where Territory is Bengaluru Territory','Karthik Iyer','Completed'],['1 Dec 2026, 17:45','Export','Opportunities','Excel · 642 records','Vikram Shah','Completed']]),
  dsr:O(['ref','who','mail','type','recv','st'],[['DSR-0012','Ramesh Patil','ramesh.patil@gmail.com','Erase my data','2026-12-02','Open'],['DSR-0011','Anita Rao','+91 98450 22871','Access my data','2026-11-24','In progress'],['DSR-0010','S. Krishnan','krishnan.s@outlook.com','Withdraw consent','2026-11-10','Completed']]),
  keys:O(['name','sc','key','created','last','st'],[['Tally Prime connector',['Customers','Opportunities','Leads: read'],'pk_live_7d2k9xa4','12 Mar 2026','Today, 11:40','Active'],['Website enquiry form',['Leads: write'],'pk_live_q81mz3c7','2 Jun 2026','Today, 10:58','Active'],['Power BI',['Reports','Opportunities'],'pk_live_h5w0re92','19 Aug 2026','2 days ago','Active']]),
  hooks:O(['url','ev','st','last'],[['https://erp.sahyadri-ind.in/hooks/crm',['opportunity.won','customer.created'],'Active','1 hour ago · 200 OK'],['https://hooks.slack.com/services/T04SIS/B06WON',['opportunity.won'],'Active','Yesterday · 200 OK']]),
  inv:O(['no','date','per','amt','st'],[['PRW/26-27/1630','1 Dec 2026','Add-on: 5,000 WhatsApp conversations','₹23,600','Due'],['PRW/26-27/1187','1 Oct 2026','Add-on: 10 field sales app seats','₹70,800','Paid'],['PRW/26-27/0412','1 Apr 2026','Enterprise plan, Apr 2026 – Mar 2027','₹16,99,200','Paid']]),
  chg:O(['ref','what','area','by','date','st'],[['CS-118','Added "Quotation release" approval for margin below 18%','Approval workflows','Priya Raghavan','9 Dec 2026','Pending'],['CS-117','New template "Diwali greetings"','Templates','Vikram Shah','8 Dec 2026','Pending'],['CS-116','Lead numbering changed to LD/YY-YY/#####','Numbering series','Rahul Joshi','2 Dec 2026','Deployed'],['CS-115','Margin % hidden from Sales executive','Field-level security','Rahul Joshi','28 Nov 2026','Deployed']])
 }
});

class EnterpriseSettings extends React.Component {
  state=(()=>{let sv=null;try{sv=JSON.parse(localStorage.getItem(EKEY)||'null');}catch(e){}const D=DEF();const d=sv?{p:{...D.p,...(sv.p||{})},fls:{...D.fls,...(sv.fls||{})},t:{...D.t,...(sv.t||{})}}:D;return{d,q:{},f:{},more:{},pd:{},tv:{},dr:null,arm:null,notice:{},file:null,toast:''};})();
  componentDidUpdate(pp){if(pp.section!==this.props.section&&this.state.dr)this.setState({dr:null});}
  componentWillUnmount(){clearTimeout(this._tt);clearTimeout(this._arm);}
  say(m){if(this.props.toast){this.props.toast(m);return;}clearTimeout(this._tt);this.setState({toast:m});this._tt=setTimeout(()=>this.setState({toast:''}),3200);}
  ro(){if(this.props.readOnly){this.say(this.props.readOnlyMsg||'Settings are view-only for your role.');return true;}return false;}
  user(){return this.props.userName||'Vikram Shah';}
  commit(fn,msg){if(this.ro())return;const area=AREA[this.props.section]||'Settings',u=this.user();this.setState(st=>{const dd=clone(st.d);fn(dd);if(msg)dd.t.audit.unshift({when:stamp(),user:u,area,action:msg,ip:'103.21.58.14'});try{localStorage.setItem(EKEY,JSON.stringify(dd));}catch(e){}return{d:dd};});if(msg)this.say(msg+'.');}
  sw(on){return{swBg:on?'#1747C4':'#C9D3E6',swJ:on?'flex-end':'flex-start'};}
  btn(label,icon,onClick,primary){return{label,icon,onClick,bg:primary?'#1747C4':'#fff',fg:primary?'#fff':'#1747C4',bd:primary?'#1747C4':'#C9D3E6'};}
  blank(){return{isTable:false,isPolicy:false,isMatrix:false,isPlan:false,hasSearch:false,hasFilter:false,hasNotice:false,actions:[],q:'',fv:'',fopts:[],rows:[],items:[],heads:[],mrows:[],meters:[],plan:{},isEmpty:false,hasMore:false,hasRowCol:false,minW:'0'};}
  tv(k){const v=this.state.tv[k];return v===undefined?this.state.d.p[k]:v;}
  disp(c,r){const d=this.state.d;let v=c.calc?c.calc(r,d):r[c.k];if(c.t==='date')return fmtD(v);if(c.t==='multi')return (v||[]).join(c.join||', ')||'—';if(c.t==='time')return v||'—';return v==null||v===''?'—':String(v);}

  A(name){const s=this.state,d=s.d,u=this.user();const job=(type,ent,detail)=>this.commit(dd=>{dd.t.jobs.unshift({when:stamp(),type,ent,detail,by:u,st:'Completed'});},type==='Import'?'Imported '+detail:type==='Export'?'Exported '+ent.toLowerCase()+' ('+detail+')':'Bulk update on '+ent.toLowerCase()+': '+detail);
    const M={
    openAssign:()=>{if(this.props.openAssign)this.props.openAssign();else this.say('Opens Lead assignment rules.');},
    dlTemplate:()=>{const e=this.tv('impEnt');dl(e.toLowerCase()+'-import-template.csv',csvLine(HDR[e]||HDR.Leads)+'\n');this.say('Template for '+e.toLowerCase()+' downloaded.');},
    doImport:()=>{if(this.ro())return;const f=s.file;if(!f){this.say('Choose a CSV file first.');return;}if(!f.rows){this.say(f.name+' has no data rows.');return;}const sk=this.tv('impDup')==='Skip the row'?Math.round(f.rows*0.04):0;job('Import',this.tv('impEnt'),f.name+' · '+f.rows+' rows'+(sk?' · '+sk+' skipped as duplicates':''));this.setState({file:null});},
    doExport:()=>{if(this.ro())return;const e=this.tv('expEnt');dl(e.toLowerCase()+'-export-'+iso()+'.csv',csvLine(HDR[e])+'\n');job('Export',e,'CSV · '+this.tv('expScope').toLowerCase());},
    doBulk:()=>{if(this.ro())return;const to=String(this.tv('bTo')||'').trim(),wh=String(this.tv('bWhere')||'').trim();if(!wh){this.say('Enter a filter in "Where" so the update doesn\'t touch every record.');return;}if(!to){this.say('Enter the new value in "Set to".');return;}const n=(wh.length*7+to.length*3)%60+8;job('Bulk update',this.tv('bEnt'),this.tv('bField')+' set to '+to+' · '+n+' records where '+wh);this.setState(st=>({tv:{...st.tv,bTo:'',bWhere:''}}));},
    scanDups:()=>{if(d.t.dups.length){this.say('Scan finished: '+d.t.dups.length+' possible duplicates still to review.');return;}this.commit(dd=>{dd.t.dups=clone(DEF().t.dups).slice(0,2);},'Duplicate scan found 2 possible duplicates');},
    refreshSb:()=>this.commit(dd=>{dd.p.sbRef=stamp();},'Sandbox refreshed from production'),
    deployAll:()=>{const n=d.t.chg.filter(x=>x.st==='Pending').length;if(!n){this.say('Nothing waiting to deploy.');return;}this.commit(dd=>{dd.t.chg.forEach(x=>{if(x.st==='Pending')x.st='Deployed';});},'Deployed '+n+' change set'+(n>1?'s':'')+' to production');},
    addSeats:()=>this.commit(dd=>{dd.p.seats+=5;},'Added 5 user seats. A pro-rated invoice will be raised'),
    };return M[name]||(()=>{});}
  RA(k,i,a){const r=this.state.d.t[k][i];const M={
    testRule:()=>this.say('Test run: '+((r.name.length*7)%23+2)+' records match "'+(r.cond||'any')+'". '+r.act+' previewed, nothing was sent.'),
    merge:()=>this.commit(dd=>{dd.t.dups.splice(i,1);},'Merged "'+r.b+'" into "'+r.a+'"'),
    notDup:()=>this.commit(dd=>{dd.t.dups.splice(i,1);},'Marked "'+r.a+'" and "'+r.b+'" as not duplicates'),
    dsrDone:()=>this.commit(dd=>{dd.t.dsr[i].st='Completed';},r.ref+' completed and requester notified'),
    revoke:()=>this.commit(dd=>{dd.t.keys[i].st='Revoked';},'Revoked API key "'+r.name+'"'),
    testHook:()=>{this.commit(dd=>{dd.t.hooks[i].last='Just now · 200 OK';},null);this.say('Test event sent to '+r.url+'. Response 200 OK in 182 ms.');},
    dlInv:()=>{dl(r.no.replace(/\//g,'-')+'.txt','Prowess Technologies Pvt. Ltd.\nTax invoice '+r.no+'\nDate: '+r.date+'\nBilled to: Sahyadri Industrial Systems Pvt. Ltd. (GSTIN 27AAKCS4821M1Z6)\n\n'+r.per+'\nTotal incl. GST: '+r.amt+'\nStatus: '+r.st+'\n','text/plain');this.say('Invoice '+r.no+' downloaded.');},
    payInv:()=>this.commit(dd=>{dd.t.inv[i].st='Paid';},'Invoice '+r.no+' paid'),
    deploy:()=>this.commit(dd=>{dd.t.chg[i].st='Deployed';},r.ref+' deployed to production'),
    rollback:()=>this.commit(dd=>{dd.t.chg[i].st='Rolled back';},r.ref+' rolled back')};
    if(a.fn!=='testRule'&&a.fn!=='dlInv'&&this.ro())return;(M[a.fn]||(()=>{}))();}

  toggleCell(k,i,c){const def=T[k],r=this.state.d.t[k][i],on=!!r[c.k],nm=r[def.name];
    this.commit(dd=>{if(def.single===c.k&&!on)dd.t[k].forEach(x=>{x[c.k]=false;});dd.t[k][i][c.k]=!on;},c.k==='active'?(def.noun[0].toUpperCase()+def.noun.slice(1))+' "'+nm+'" '+(on?'deactivated':'activated'):c.k==='on'?nm+' set as '+(on?'non-working day':'working day'):c.l+' '+(on?'off':'on')+' for "'+nm+'"');}
  del(k,i){if(this.ro())return;const def=T[k],d=this.state.d,r=d.t[k][i];if(def.canDel){const m=def.canDel(r,d);if(m!==true){this.say(m);return;}}const key=k+':'+i;if(this.state.arm!==key){clearTimeout(this._arm);this.setState({arm:key});this._arm=setTimeout(()=>this.setState({arm:null}),3500);return;}this.setState({arm:null});this.commit(dd=>{dd.t[k].splice(i,1);},'Deleted '+def.noun+' "'+r[def.name]+'"');}
  openDr(k,i){if(this.ro())return;const def=T[k],d=this.state.d;let row;if(i<0){row={};def.cols.forEach(c=>{if(c.calc||c.ro)return;const o=typeof c.o==='function'?c.o(d,{}):c.o;row[c.k]=c.t==='sw'?true:c.t==='multi'?[]:c.t==='sel'?((o&&o[0])||''):c.t==='num'?'':c.t==='date'?iso():'';});if(def.init)Object.assign(row,def.init(d));}else row=clone(d.t[k][i]);this.setState({dr:{k,i,row,orig:i<0?null:d.t[k][i][def.name],err:{}}});}
  saveDr(){const s=this.state,{k,i,row,orig}=s.dr,def=T[k],d=s.d,err={};
    def.cols.forEach(c=>{if(c.calc||c.ro)return;const v=row[c.k];if(c.req&&(v==null||v===''||(Array.isArray(v)&&!v.length)))err[c.k]='Required';else if(c.valid&&!(c.t==='num'&&v===''&&!c.req)){const m=c.valid(v,row,d,orig);if(m)err[c.k]=m;}if(!err[c.k]&&c.uniq&&d.t[k].some((x,j)=>j!==i&&String(x[c.k]).toLowerCase()===String(v).trim().toLowerCase()))err[c.k]='This already exists';});
    if(Object.keys(err).length){this.setState({dr:{...s.dr,err}});return;}
    const r=clone(row);def.cols.forEach(c=>{if(typeof r[c.k]==='string'&&c.t!=='area')r[c.k]=r[c.k].trim();if(c.t==='num'&&r[c.k]==='')r[c.k]=0;});let key=null;if(i<0&&def.onAdd)key=def.onAdd(r,d);const nm=r[def.name];
    this.commit(dd=>{if(i<0)dd.t[k].push(r);else{dd.t[k][i]=r;if(def.onRename&&orig&&orig!==nm)def.onRename(dd,orig,nm);}},(i<0?'Added ':'Updated ')+def.noun+' "'+nm+'"');
    this.setState(st=>({dr:null,notice:key?{...st.notice,[k]:key}:st.notice}));}

  tbl(k){const s=this.state,d=s.d,def=T[k],all=d.t[k]||[],ro=!!def.ro;
    let idx=all.map((_,i)=>i);const dep={};
    if(def.tree){const kids={};all.forEach((r,i)=>{const p=all.some(x=>x.name===r.parent)?r.parent:'—';(kids[p]=kids[p]||[]).push(i);});const out=[],seen={};const walk=(p,lv)=>{(kids[p]||[]).forEach(i=>{if(seen[i])return;seen[i]=1;dep[i]=lv;out.push(i);walk(all[i].name,lv+1);});};walk('—',0);idx.forEach(i=>{if(!seen[i]){dep[i]=0;out.push(i);}});idx=out;}
    else if(def.sort)idx.sort((a,b)=>String(all[a][def.sort]).localeCompare(String(all[b][def.sort])));
    const q=(s.q[k]||'').trim().toLowerCase(),fv=s.f[k]||'All';
    idx=idx.filter(i=>{const r=all[i];if(def.filter&&fv!=='All'&&String(r[def.filter])!==fv)return false;return !q||def.cols.some(c=>this.disp(c,r).toLowerCase().includes(q));});
    const total=idx.length,shown=s.more[k]?idx:idx.slice(0,25);const cols=def.cols.filter(c=>!c.hide&&c.t!=='area');
    const hasActs=!!(def.acts&&def.acts.length),hasRowCol=hasActs||!ro;
    const rows=shown.map(i=>{const r=all[i];const cells=cols.map((c,ci)=>{
      if(c.t==='sw')return{isSw:true,isTxt:false,isChip:false,aria:c.l+' '+r[def.name],...this.sw(!!r[c.k]),toggle:()=>{if(this.ro())return;this.toggleCell(k,i,c);},maxW:'none'};
      const txt=this.disp(c,r);
      if(c.chip){const cc=CH[txt]||N;return{isChip:true,isTxt:false,isSw:false,txt,cbg:cc[0],cfg:cc[1],maxW:'none'};}
      const sb=c.sub?c.sub(r):'';
      return{isTxt:true,isChip:false,isSw:false,txt,sub:sb,hasSub:!!sb,w:ci===0||c.w?700:500,font:c.mono?"'IBM Plex Mono',monospace":'inherit',fs:c.mono?'12px':'13px',indent:ci===0&&def.tree?(dep[i]*22)+'px':'0',ws:c.wide?'normal':'nowrap',maxW:c.wide?'380px':'260px'};});
      const armed=s.arm===k+':'+i;
      return{cells,op:r.active===false||r.on===false||r.st==='Revoked'?.6:1,
        acts:(def.acts||[]).filter(a=>!a.when||a.when(r)).map(a=>({label:a.l,fg:a.danger?'#C2362B':'#1747C4',onClick:()=>this.RA(k,i,a)})),
        canEdit:!ro&&!def.noEdit,canDel:!ro&&!def.noDel,onEdit:()=>this.openDr(k,i),onDel:()=>this.del(k,i),delTxt:armed?'Delete?':'',delBg:armed?'#FDECEA':'transparent',delFg:armed?'#C2362B':'#8A94A8'};});
    const actions=[];if(def.exp)actions.push(this.btn('Export CSV','download',()=>{const R=idx.map(i=>all[i]);dl(k+'-'+iso()+'.csv',[csvLine(cols.map(c=>c.l))].concat(R.map(r=>csvLine(cols.map(c=>this.disp(c,r))))).join('\n')+'\n');this.say(R.length+' rows exported.');}));
    (def.bacts||[]).forEach(([l,ic,fn])=>actions.push(this.btn(l,ic,this.A(fn))));
    if(!ro&&!def.noAdd)actions.push(this.btn(def.add,'add',()=>this.openDr(k,-1),true));
    const fopts=def.filter?['All'].concat(Array.from(new Set(all.map(r=>String(r[def.filter]))))):[];
    const nt=s.notice[k];
    return{...this.blank(),isTable:true,title:def.title,sub:def.sub,actions,heads:cols.map(c=>c.l),rows,hasRowCol,minW:Math.max(560,cols.length*130+(hasRowCol?120:0))+'px',
      hasSearch:!!def.search||all.length>6,q:s.q[k]||'',onQ:e=>{const v=e.target.value;this.setState(st=>({q:{...st.q,[k]:v}}));},
      hasFilter:fopts.length>2,fv,fopts,onF:e=>{const v=e.target.value;this.setState(st=>({f:{...st.f,[k]:v}}));},
      isEmpty:!total,emptyTxt:all.length?'Nothing matches the search or filter.':(def.empty||'Nothing here yet.'),
      hasMore:total>shown.length,moreTxt:'Showing '+shown.length+' of '+total,onMore:()=>this.setState(st=>({more:{...st.more,[k]:true}})),
      hasNotice:!!nt,notice:nt?'Copy this key now. It won\'t be shown again: '+nt:'',onCopy:()=>{try{navigator.clipboard.writeText(nt);this.say('Key copied.');}catch(e){this.say('Select the key and copy it.');}},onDismiss:()=>this.setState(st=>({notice:{...st.notice,[k]:null}}))};}

  pol(key){const s=this.state,d=s.d,def=POL[key],tool=!!def.tool;
    const items=def.items.map(([k,t,label,sub,opts,valid])=>{const base={label,sub:sub||'',hasSub:!!sub,isSw:false,isSel:false,isTxt:false,isInfo:false,isFile:false,err:'',hasErr:false};
      if(t==='info'){const v=k==='sbPend'?String(d.t.chg.filter(x=>x.st==='Pending').length):d.p[k];return{...base,isInfo:true,value:v};}
      if(t==='file')return{...base,isFile:true,value:s.file?s.file.name+' · '+s.file.rows+' rows':'Choose CSV file',onChange:e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;if(!/\.csv$/i.test(f.name)){this.say('Choose a .csv file.');return;}f.text().then(txt=>{const n=txt.split(/\r?\n/).filter(x=>x.trim()).length;this.setState({file:{name:f.name,rows:Math.max(0,n-1)}});});}};
      if(t==='sw'){const on=!!d.p[k];return{...base,isSw:true,...this.sw(on),toggle:()=>this.commit(dd=>{dd.p[k]=!on;},label+(on?' turned off':' turned on'))};}
      if(t==='sel'){const v=tool?this.tv(k):d.p[k];return{...base,isSel:true,value:v,opts,onChange:e=>{const nv=e.target.value;if(tool){this.setState(st=>({tv:{...st.tv,[k]:nv}}));return;}this.commit(dd=>{dd.p[k]=nv;},label+' set to '+nv);}};}
      const draft=tool?s.tv[k]:s.pd[k],cur=draft!==undefined?draft:d.p[k];const er=!tool&&draft!==undefined&&valid?valid(t==='num'?+draft:draft):'';
      return{...base,isTxt:true,itype:t==='num'?'number':'text',value:cur==null?'':cur,ph:'',w:t==='num'?'110px':'260px',border:er?'#C2362B':'#C9D3E6',err:er,hasErr:!!er,
        onChange:e=>{const v=e.target.value;this.setState(st=>tool?{tv:{...st.tv,[k]:v}}:{pd:{...st.pd,[k]:v}});},
        onBlur:()=>{if(tool)return;const dv=this.state.pd[k];if(dv===undefined)return;const v=t==='num'?+dv:String(dv).trim();if(valid&&valid(v))return;const clr=st=>{const pd={...st.pd};delete pd[k];return{pd};};if(v===d.p[k]){this.setState(clr);return;}this.commit(dd=>{dd.p[k]=v;},label+' set to '+v);this.setState(clr);}};});
    const actions=(def.acts||[]).map(([l,ic,fn,pr])=>this.btn(l,ic,this.A(fn),!!pr));
    return{...this.blank(),isPolicy:true,title:def.title,sub:def.sub||'',items,actions};}

  matrix(){const d=this.state.d;const cyc=['Edit','Read only','Hidden'];
    return{...this.blank(),isMatrix:true,title:'Field access by role',sub:'Controls who can see and change sensitive fields, on web, mobile, exports and the API.',heads:ROLE4,
      mrows:FLSF.map(([m,f])=>{const key=m+'|'+f,vals=d.fls[key]||['Edit','Edit','Edit','Edit'];return{label:f,module:m,cells:vals.map((v,ri)=>{const lock=ri===3,c=FLSC[v]||FLSC.Edit;return{txt:v,icon:lock?'lock':c[0],bg:c[1],fg:c[2],cursor:lock?'not-allowed':'pointer',aria:f+' for '+ROLE4[ri]+': '+v,
        onClick:()=>{if(lock){this.say('Administrator access can\'t be reduced.');return;}const nx=cyc[(cyc.indexOf(v)+1)%3];this.commit(dd=>{const a=(dd.fls[key]||['Edit','Edit','Edit','Edit']).slice();a[ri]=nx;dd.fls[key]=a;},f+' for '+ROLE4[ri]+': '+nx.toLowerCase());}};})};})};}

  plan(){const d=this.state.d,used=this.props.userCount||12,seats=d.p.seats;const L=n=>n.toLocaleString('en-IN');
    const M=(label,u,t,f)=>{const pct=Math.min(100,Math.round(u/t*100));return{label,val:f(u)+' of '+f(t),pct:pct+'%',bar:pct>=90?'#C2362B':pct>=75?'#B26A00':'#1747C4',fg:pct>=90?'#C2362B':'#4F5B76'};};
    return{...this.blank(),isPlan:true,title:'Plan and usage',sub:'Billed annually to Sahyadri Industrial Systems Pvt. Ltd.',plan:{name:'Prowess CRM Enterprise',sub:'Annual · renews 31 Mar 2027 · '+seats+' user seats',price:'₹14,40,000 + GST per year'},
      meters:[M('User seats',used,seats,L),M('Field sales app seats',26,30,L),M('Storage',38,100,n=>n+' GB'),M('API calls this month',124000,500000,L),M('WhatsApp conversations this month',3410,5000,L)],
      actions:[this.btn('Add 5 seats','group_add',this.A('addSeats'),true)]};}

  renderVals(){const s=this.state,sec=this.props.section&&SEC[this.props.section]?this.props.section:'teams';
    const blocks=SEC[sec].map(b=>b[0]==='t'?this.tbl(b[1]):b[0]==='p'?this.pol(b[1]):b[0]==='m'?this.matrix():this.plan());
    const r={secLabel:AREA[sec],rootPad:this.props.embedded?'0':'24px',blocks,hasDrawer:!!s.dr,closeDr:()=>this.setState({dr:null}),saveDr:()=>this.saveDr(),hasToast:!!s.toast,toastTxt:s.toast,dr:{fields:[],vars:[]}};
    if(s.dr){const {k,i,row,err}=s.dr,def=T[k],d=s.d,isNew=i<0;const set=(key,v)=>this.setState(st=>({dr:{...st.dr,row:{...st.dr.row,[key]:v},err:{...st.dr.err,[key]:''}}}));
      const fields=def.cols.filter(c=>!c.calc&&!(c.ro&&isNew)).map(c=>{const o=typeof c.o==='function'?c.o(d,row):c.o;const e=err[c.k]||'';const base={label:c.l+(c.req?' *':''),err:e,hasErr:!!e,hint:c.hint||'',hasHint:!!c.hint,border:e?'#C2362B':'#C9D3E6',font:c.mono?"'IBM Plex Mono',monospace":'inherit',isInput:false,isSel:false,isArea:false,isMulti:false,isSw:false,isInfo:false};
        if(c.ro)return{...base,isInfo:true,value:this.disp(c,row)};
        if(c.t==='sel')return{...base,isSel:true,value:row[c.k],opts:o.includes(row[c.k])||!row[c.k]?o:[row[c.k]].concat(o),onChange:ev=>set(c.k,ev.target.value)};
        if(c.t==='area')return{...base,isArea:true,value:row[c.k]||'',onChange:ev=>set(c.k,ev.target.value)};
        if(c.t==='multi'){const cur=row[c.k]||[];return{...base,isMulti:true,hint:c.join===' → '?'Tap in the order requests should go.':base.hint,hasHint:c.join===' → '||base.hasHint,chips:o.map(x=>{const on=cur.includes(x);return{label:(on&&c.join===' → '?(cur.indexOf(x)+1)+'. ':'')+x,bg:on?'#EEF3FD':'#fff',fg:on?'#11379E':'#2E3A55',bd:on?'#1747C4':'#C9D3E6',onClick:()=>set(c.k,on?cur.filter(y=>y!==x):cur.concat([x]))};})};}
        if(c.t==='sw')return{...base,isSw:true,...this.sw(!!row[c.k]),toggle:()=>set(c.k,!row[c.k])};
        return{...base,isInput:true,itype:c.t==='num'?'number':c.t==='date'?'date':c.t==='time'?'time':'text',value:row[c.k]==null?'':row[c.k],ph:c.ph||'',onChange:ev=>{const v=ev.target.value;set(c.k,c.t==='num'?(v===''?'':+v):(c.up?v.toUpperCase():v));}};});
      const isT=k==='tpl',body=row.body||'';const pv=isT?((row.ch==='Email'&&row.subj?'Subject: '+row.subj.replace(/\{\{(\w+)\}\}/g,(m,v)=>SAMPLE[v]||m)+'\n\n':'')+body.replace(/\{\{(\w+)\}\}/g,(m,v)=>SAMPLE[v]||m)):'';
      r.dr={title:(isNew?'New ':'Edit ')+def.noun,sub:isNew?def.title:String(row[def.name]||''),saveLbl:isNew?'Add':'Save changes',fields,
        hasVars:isT,vars:isT?Object.keys(SAMPLE).map(v=>({label:'{{'+v+'}}',onClick:()=>set('body',body+'{{'+v+'}}')})):[],
        hasPreview:isT&&!!body,preview:pv,meta:isT?(row.ch==='SMS'?pv.length+' characters · '+Math.max(1,Math.ceil(pv.length/160))+' SMS part'+(pv.length>160?'s':''):row.ch==='WhatsApp'?pv.length+' of 1,024 characters':pv.split(/\s+/).filter(Boolean).length+' words'):''};}
    return r;}

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div data-screen-label={v?.secLabel} className={S.s1} style={{'--v0': v?.rootPad}}>
{(v?.blocks || []).map((b, $index) => (<React.Fragment key={$index}>
<section className={S.s2}>
<div className={S.s3}>
<div className={S.s4}><span className={S.s5}>{b?.title}</span><span className={S.s6}>{b?.sub}</span></div>
<div className={S.s7}>
{(b?.hasFilter) ? (<><select value={b?.fv} onChange={b?.onF} aria-label="Filter" className={S.s8}>{(b?.fopts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></>) : null}
{(b?.hasSearch) ? (<><div className={S.s9}><span className={S.s10}>search</span><input value={b?.q} onChange={b?.onQ} placeholder="Search" className={S.s11} /></div></>) : null}
{(b?.actions || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s12} style={{'--v0': `1px solid ${a?.bd ?? ''}`, '--v1': a?.bg, '--v2': a?.fg}}><span className={S.s13}>{a?.icon}</span>{a?.label}</button></React.Fragment>))}
</div>
</div>
{(b?.hasNotice) ? (<><div className={S.s14}><span className={S.s15}>key</span><span className={S.s16}>{b?.notice}</span><button onClick={b?.onCopy} className={S.s17}>Copy</button><button onClick={b?.onDismiss} aria-label="Dismiss" className={S.s18}><span className={S.s19}>close</span></button></div></>) : null}

{(b?.isPolicy) ? (<>
{(b?.items || []).map((p, $index) => (<React.Fragment key={$index}><div className={S.s20}>
<div className={S.s21}><span className={S.s22}>{p?.label}</span>{(p?.hasSub) ? (<><span className={S.s23}>{p?.sub}</span></>) : null}{(p?.hasErr) ? (<><span className={S.s24}>{p?.err}</span></>) : null}</div>
{(p?.isSw) ? (<><button onClick={p?.toggle} aria-label={p?.label} className={S.s25} style={{'--v0': p?.swBg, '--v1': p?.swJ}}><span className={S.s26}></span></button></>) : null}
{(p?.isSel) ? (<><select value={p?.value} onChange={p?.onChange} aria-label={p?.label} className={S.s27}>{(p?.opts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></>) : null}
{(p?.isTxt) ? (<><input type={p?.itype} value={p?.value} onChange={p?.onChange} onBlur={p?.onBlur} placeholder={p?.ph} aria-label={p?.label} className={S.s28} style={{'--v0': p?.w, '--v1': `1px solid ${p?.border ?? ''}`}} /></>) : null}
{(p?.isInfo) ? (<><span className={S.s29}>{p?.value}</span></>) : null}
{(p?.isFile) ? (<><label className={S.s30}><span className={S.s13}>attach_file</span><span className={S.s31}>{p?.value}</span><input type="file" accept=".csv,text/csv" onChange={p?.onChange} className={S.s32} /></label></>) : null}
</div></React.Fragment>))}
</>) : null}

{(b?.isTable) ? (<>
<div data-scroll="1" className={S.s33}>
<table className={S.s34} style={{'--v0': b?.minW}}>
<thead><tr>{(b?.heads || []).map((h, $index) => (<React.Fragment key={$index}><th className={S.s35}>{h}</th></React.Fragment>))}{(b?.hasRowCol) ? (<><th className={S.s36}></th></>) : null}</tr></thead>
<tbody>{(b?.rows || []).map((r, $index) => (<React.Fragment key={$index}><tr className={S.s37} style={{'--v0': r?.op}}>
{(r?.cells || []).map((c, $index) => (<React.Fragment key={$index}><td className={S.s38} style={{'--v0': c?.maxW}}>
{(c?.isTxt) ? (<><div className={S.s39} style={{'--v0': c?.indent}}><span className={S.s40} style={{'--v0': c?.w, '--v1': c?.font, '--v2': c?.fs, '--v3': c?.ws}}>{c?.txt}</span>{(c?.hasSub) ? (<><span className={S.s41}>{c?.sub}</span></>) : null}</div></>) : null}
{(c?.isChip) ? (<><span className={S.s42} style={{'--v0': c?.cbg, '--v1': c?.cfg}}>{c?.txt}</span></>) : null}
{(c?.isSw) ? (<><button onClick={c?.toggle} aria-label={c?.aria} className={S.s43} style={{'--v0': c?.swBg, '--v1': c?.swJ}}><span className={S.s26}></span></button></>) : null}
</td></React.Fragment>))}
{(b?.hasRowCol) ? (<><td className={S.s44}><div className={S.s45}>
{(r?.acts || []).map((a, $index) => (<React.Fragment key={$index}><button onClick={a?.onClick} className={S.s46} style={{'--v0': a?.fg}}>{a?.label}</button></React.Fragment>))}
{(r?.canEdit) ? (<><button onClick={r?.onEdit} aria-label="Edit" className={S.s47}><span className={S.s19}>edit</span></button></>) : null}
{(r?.canDel) ? (<><button onClick={r?.onDel} aria-label="Delete" className={S.s48} style={{'--v0': r?.delBg, '--v1': r?.delFg}}><span className={S.s19}>delete</span>{r?.delTxt}</button></>) : null}
</div></td></>) : null}
</tr></React.Fragment>))}</tbody>
</table>
</div>
{(b?.isEmpty) ? (<><div className={S.s49}>{b?.emptyTxt}</div></>) : null}
{(b?.hasMore) ? (<><div className={S.s50}><span>{b?.moreTxt}</span><button onClick={b?.onMore} className={S.s51}>Show all</button></div></>) : null}
</>) : null}

{(b?.isMatrix) ? (<>
<div data-scroll="1" className={S.s33}>
<table className={S.s52}>
<thead><tr><th className={S.s53}>Field</th>{(b?.heads || []).map((h, $index) => (<React.Fragment key={$index}><th className={S.s54}>{h}</th></React.Fragment>))}</tr></thead>
<tbody>{(b?.mrows || []).map((r, $index) => (<React.Fragment key={$index}><tr><td className={S.s55}><div className={S.s56}><span className={S.s57}>{r?.label}</span><span className={S.s58}>{r?.module}</span></div></td>{(r?.cells || []).map((c, $index) => (<React.Fragment key={$index}><td className={S.s59}><button onClick={c?.onClick} aria-label={c?.aria} className={S.s60} style={{'--v0': c?.bg, '--v1': c?.fg, '--v2': c?.cursor}}><span className={S.s61}>{c?.icon}</span>{c?.txt}</button></td></React.Fragment>))}</tr></React.Fragment>))}</tbody>
</table>
</div>
<div className={S.s62}>Click a cell to cycle Edit → Read only → Hidden. Hidden fields are removed from forms, lists, exports and the API for that role. Administrator access can't be reduced.</div>
</>) : null}

{(b?.isPlan) ? (<>
<div className={S.s63}>
<div className={S.s64}><span className={S.s65}>Current plan</span><span className={S.s66}>{b?.plan?.name}</span><span className={S.s67}>{b?.plan?.sub}</span><span className={S.s68}>{b?.plan?.price}</span></div>
<div className={S.s69}>{(b?.meters || []).map((m, $index) => (<React.Fragment key={$index}><div className={S.s70}><div className={S.s71}><span className={S.s57}>{m?.label}</span><span className={S.s72} style={{'--v0': m?.fg}}>{m?.val}</span></div><div className={S.s73}><div className={S.s74} style={{'--v0': m?.pct, '--v1': m?.bar}}></div></div></div></React.Fragment>))}</div>
</div>
</>) : null}
</section>
</React.Fragment>))}

{(v?.hasDrawer) ? (<>
<div onClick={v?.closeDr} className={S.s75}></div>
<aside role="dialog" aria-label={v?.dr?.title} className={S.s76}>
<div className={S.s77}><div className={S.s78}><span className={S.s79}>{v?.dr?.title}</span><span className={S.s80}>{v?.dr?.sub}</span></div><button onClick={v?.closeDr} aria-label="Close" className={S.s81}><span className={S.s82}>close</span></button></div>
<div className={S.s83}>
{(v?.dr?.fields || []).map((f, $index) => (<React.Fragment key={$index}><div className={S.s84}>
<span className={S.s85}>{f?.label}</span>
{(f?.isInput) ? (<><input type={f?.itype} value={f?.value} onChange={f?.onChange} placeholder={f?.ph} className={S.s86} style={{'--v0': `1px solid ${f?.border ?? ''}`, '--v1': f?.font}} /></>) : null}
{(f?.isSel) ? (<><select value={f?.value} onChange={f?.onChange} className={S.s87} style={{'--v0': `1px solid ${f?.border ?? ''}`}}>{(f?.opts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o}>{o}</option></React.Fragment>))}</select></>) : null}
{(f?.isArea) ? (<><textarea value={f?.value} onChange={f?.onChange} rows="7" className={S.s88} style={{'--v0': `1px solid ${f?.border ?? ''}`}}></textarea></>) : null}
{(f?.isMulti) ? (<><div className={S.s89}>{(f?.chips || []).map((c, $index) => (<React.Fragment key={$index}><button onClick={c?.onClick} className={S.s90} style={{'--v0': `1px solid ${c?.bd ?? ''}`, '--v1': c?.bg, '--v2': c?.fg}}>{c?.label}</button></React.Fragment>))}</div></>) : null}
{(f?.isSw) ? (<><button onClick={f?.toggle} aria-label={f?.label} className={S.s43} style={{'--v0': f?.swBg, '--v1': f?.swJ}}><span className={S.s26}></span></button></>) : null}
{(f?.isInfo) ? (<><span className={S.s91}>{f?.value}</span></>) : null}
{(f?.hasHint) ? (<><span className={S.s58}>{f?.hint}</span></>) : null}
{(f?.hasErr) ? (<><span className={S.s24}>{f?.err}</span></>) : null}
</div></React.Fragment>))}
{(v?.dr?.hasVars) ? (<><div className={S.s84}><span className={S.s85}>Insert variable</span><div className={S.s89}>{(v?.dr?.vars || []).map((v, $index) => (<React.Fragment key={$index}><button onClick={v?.onClick} className={S.s92}>{v?.label}</button></React.Fragment>))}</div></div></>) : null}
{(v?.dr?.hasPreview) ? (<><div className={S.s84}><span className={S.s85}>Preview with sample data</span><div className={S.s93}>{v?.dr?.preview}</div><span className={S.s58}>{v?.dr?.meta}</span></div></>) : null}
</div>
<div className={S.s94}><button onClick={v?.closeDr} className={S.s95}>Cancel</button><button onClick={v?.saveDr} className={S.s96}>{v?.dr?.saveLbl}</button></div>
</aside>
</>) : null}

{(v?.hasToast) ? (<><div className={S.s97}>{v?.toastTxt}</div></>) : null}
</div>
</>
    );
  }
}

export default EnterpriseSettings;
