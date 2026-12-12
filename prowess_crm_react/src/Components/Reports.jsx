import React from 'react';
// eslint-disable-next-line no-unused-vars
import api, { BASE_URL } from '../api';
import S from '../Style/Reports.module.css';



const RKEY='prowess.crm.reports.v1';
const p2=n=>String(n).padStart(2,'0');
const D0=new Date();D0.setHours(0,0,0,0);
const iso=o=>{const d=new Date(D0.getTime()+o*864e5);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());};
const lakh=v=>{v=+v||0;if(v>=1e7)return '₹'+(v/1e7).toFixed(2)+' Cr';if(v>=1e5)return '₹'+(v/1e5).toFixed(1)+' L';return '₹'+Math.round(v).toLocaleString('en-IN');};
const pct=(a,b)=>b?Math.round(a/b*100)+'%':'—';
const STATUS=['New','Contacted','Qualified','Converted','Lost'];
const STG=['Qualification','Need Analysis','Solution Discussion','Technical Evaluation / Demo','Proposal / Quotation','Negotiation','Decision Pending'];
const CAT=[['Leads',[['lead-summary','Lead summary','summarize'],['lead-source','Lead source analysis','hub'],['lead-conv','Lead conversion','filter_alt']]],['Opportunities',[['opp-pipeline','Pipeline by stage','view_kanban'],['opp-winloss','Win / loss','emoji_events']]],['Engagement',[['fu-report','Follow-up report','event_repeat'],['visit-report','Visit report','location_on']]],['Performance',[['emp-perf','Employee performance','badge'],['branch-perf','Branch performance','apartment']]]];
const BLUE='#1747C4',GREEN='#127A4D',RED='#C2362B',AMBER='#C98A1B',GREY='#9AA6BE';
const SC={New:'#7A93D9',Contacted:'#4E6FD1',Qualified:BLUE,Converted:GREEN,Lost:RED};
const sample=()=>{const own=['AM','NK','RD','SS','KI','DN','AV','SG'],br={AM:'Pune HQ',NK:'Pune HQ',RD:'Mumbai',SS:'Ahmedabad',KI:'Bengaluru',DN:'Bengaluru',AV:'Gurugram',SG:'Kolkata'};const src=['Trade exhibition','Referral','Website enquiry','IndiaMART','TradeIndia','WhatsApp','Cold calling','LinkedIn'];let x=7;const r=()=>(x=(x*9301+49297)%233280)/233280;const pk=a=>a[Math.floor(r()*a.length)];
  const leads=[],opps=[],fus=[],visits=[];for(let i=0;i<180;i++){const o=pk(own);leads.push({id:'LD-'+(1000+i),owner:o,branch:br[o],source:pk(src),status:pk(STATUS.concat(['New','Contacted','Qualified'])),value:Math.round(5+r()*80)*1e5,created:iso(-Math.floor(r()*200)),lostReason:''});}
  for(let i=0;i<90;i++){const o=pk(own);const st=pk(['Open','Open','Open','Won','Lost','On Hold']);opps.push({id:'OP-'+(3000+i),owner:o,branch:br[o],status:st,stage:pk(STG),value:Math.round(6+r()*200)*1e5,prob:Math.round(r()*90),created:iso(-Math.floor(r()*200)),reason:st==='Lost'?pk(['Price too high','Lost to competitor','Project deferred','No budget']):''});}
  for(let i=0;i<260;i++){const o=pk(own);const d=-Math.floor(r()*120)+10;fus.push({owner:o,branch:br[o],date:iso(d),status:d>0?'Scheduled':pk(['Completed','Completed','Completed','Scheduled','Cancelled']),type:pk(['Call','Visit','Meeting','Email'])});}
  for(let i=0;i<160;i++){const o=pk(own);const d=-Math.floor(r()*120)+7;visits.push({owner:o,branch:br[o],date:iso(d),status:d>0?'Planned':pk(['Completed','Completed','Completed','Cancelled','Missed']),gps:r()<.86});}
  return{leads,opps,fus,visits,employees:own.map(k=>({k,name:{AM:'Arjun Mehta',NK:'Neha Kulkarni',RD:'Rohit Deshpande',SS:'Sana Shaikh',KI:'Karthik Iyer',DN:'Divya Nair',AV:'Aman Verma',SG:'Sourav Ghosh'}[k],branch:br[k]}))};};

class Reports extends React.Component {
  state=(()=>{let sv={};try{sv=JSON.parse(localStorage.getItem(RKEY)||'{}');}catch(e){}return{rep:sv.rep||'lead-summary',period:sv.period||'90',branch:'',owner:'',sort:null,sch:sv.sch||{},schOpen:false,schFreq:'weekly',schTo:'',toast:'',vw:window.innerWidth};})();
  componentDidMount(){this._rs=()=>this.setState({vw:window.innerWidth});window.addEventListener('resize',this._rs);}
  componentWillUnmount(){window.removeEventListener('resize',this._rs);clearTimeout(this._tt);}
  componentDidUpdate(){try{localStorage.setItem(RKEY,JSON.stringify({rep:this.state.rep,period:this.state.period,sch:this.state.sch}));}catch(e){}}
  say(m){if(this.props.toast){this.props.toast(m);return;}clearTimeout(this._tt);this.setState({toast:m});this._tt=setTimeout(()=>this.setState({toast:''}),3000);}
  data(){const p=this.props;if(p.leads&&p.leads.length)return{leads:p.leads,opps:p.opps||[],fus:p.fus||[],visits:p.visits||[],employees:p.employees||[]};if(!this._s)this._s=sample();return this._s;}
  build(){const s=this.state,D=this.data();const E=D.employees;const en=k=>(E.find(e=>e.k===k)||{name:k}).name;
    const from=s.period==='all'?'0000':s.period==='fy'?(D0.getMonth()>=3?D0.getFullYear():D0.getFullYear()-1)+'-04-01':iso(-(+s.period));
    const f=(arr,dk)=>arr.filter(x=>(!s.branch||x.branch===s.branch)&&(!s.owner||x.owner===s.owner)&&String(x[dk]||'').slice(0,10)>=from);
    const L=f(D.leads,'created'),O=f(D.opps,'created'),F=f(D.fus,'date').filter(x=>x.date<=iso(0)),V=f(D.visits,'date').filter(x=>x.date<=iso(0));
    const C=(k,l,num,fmt)=>({k,l,num:!!num,fmt});const today=iso(0);
    const grp=(arr,key)=>{const m={};arr.forEach(x=>{const g=typeof key==='function'?key(x):x[key];(m[g]=m[g]||[]).push(x);});return m;};
    const conv=L.filter(l=>l.status==='Converted').length;
    switch(s.rep){
    case 'lead-summary':{const g=grp(L,'status');const rows=STATUS.map(st=>{const a=g[st]||[];return{status:st,n:a.length,share:L.length?a.length/L.length:0,val:a.reduce((x,l)=>x+(+l.value||0),0)};});const mx=Math.max(1,...rows.map(r=>r.n));
      return{title:'Lead summary',desc:'All leads created in the period, grouped by their current status.',kpis:[{l:'Leads',v:L.length,sub:'created in period'},{l:'Open',v:L.filter(l=>['New','Contacted','Qualified'].includes(l.status)).length,sub:'New, contacted or qualified'},{l:'Converted',v:conv,sub:pct(conv,L.length)+' conversion'},{l:'Potential',v:lakh(L.reduce((x,l)=>x+(+l.value||0),0)),sub:'estimated business value'}],
        chartTitle:'Leads by status',chartNote:'Count of leads',bars:rows.map(r=>({label:r.status,v:r.n,w:r.n/mx*100+'%',c:SC[r.status]})),tableTitle:'Status breakdown',cols:[C('status','Status'),C('n','Leads',1),C('share','Share',1,'pct'),C('val','Potential value',1,'inr')],rows};}
    case 'lead-source':{const g=grp(L,'source');const rows=Object.keys(g).map(k=>{const a=g[k],c=a.filter(l=>l.status==='Converted').length,lo=a.filter(l=>l.status==='Lost').length;return{src:k,n:a.length,conv:c,lost:lo,rate:a.length?c/a.length:0,val:a.reduce((x,l)=>x+(+l.value||0),0)};});rows.sort((a,b)=>b.n-a.n);const mx=Math.max(1,...rows.map(r=>r.n));const best=rows.slice().filter(r=>r.n>=5).sort((a,b)=>b.rate-a.rate)[0];
      return{title:'Lead source analysis',desc:'Where leads come from and which sources convert best.',kpis:[{l:'Sources',v:rows.length,sub:'with at least one lead'},{l:'Top source',v:rows[0]?rows[0].src:'—',sub:rows[0]?rows[0].n+' leads':''},{l:'Best conversion',v:best?best.src:'—',sub:best?Math.round(best.rate*100)+'% of '+best.n+' leads':'needs 5+ leads'},{l:'Overall conversion',v:pct(conv,L.length),sub:conv+' converted'}],
        chartTitle:'Leads and conversions by source',chartNote:'Bar = leads, green = converted',legend:[{t:'Converted',c:GREEN},{t:'Not converted',c:'#9AB0E6'}],bars:rows.map(r=>({label:r.src,v:r.n+' · '+Math.round(r.rate*100)+'%',w:r.conv/mx*100+'%',c:GREEN,w2:(r.n-r.conv)/mx*100+'%',c2:'#9AB0E6'})),tableTitle:'By source',cols:[C('src','Source'),C('n','Leads',1),C('conv','Converted',1),C('lost','Lost',1),C('rate','Conversion',1,'pct'),C('val','Potential value',1,'inr')],rows};}
    case 'lead-conv':{const n=L.length,reach=st=>L.filter(l=>STATUS.indexOf(l.status)>=STATUS.indexOf(st)&&l.status!=='Lost'||(st==='New')).length;const fun=[['All leads',n],['Contacted or beyond',L.filter(l=>['Contacted','Qualified','Converted'].includes(l.status)).length],['Qualified or beyond',L.filter(l=>['Qualified','Converted'].includes(l.status)).length],['Converted',conv]];
      const g=grp(L,l=>String(l.created).slice(0,7));const rows=Object.keys(g).sort().reverse().map(k=>{const a=g[k],c=a.filter(l=>l.status==='Converted').length;return{m:new Date(k+'-01T00:00:00').toLocaleDateString('en-GB',{month:'short',year:'numeric'}),n:a.length,q:a.filter(l=>['Qualified','Converted'].includes(l.status)).length,conv:c,lost:a.filter(l=>l.status==='Lost').length,rate:a.length?c/a.length:0};});
      return{title:'Lead conversion',desc:'How far leads progress through the funnel, and conversion by the month they were created.',kpis:[{l:'Conversion rate',v:pct(conv,n),sub:conv+' of '+n+' leads'},{l:'Qualification rate',v:pct(fun[2][1],n),sub:'qualified or converted'},{l:'Lost',v:L.filter(l=>l.status==='Lost').length,sub:pct(L.filter(l=>l.status==='Lost').length,n)+' of leads'}],
        chartTitle:'Conversion funnel',chartNote:'Share of all leads in the period',bars:fun.map(([l,v],i)=>({label:l,v:v+' · '+pct(v,n),w:(n?v/n*100:0)+'%',c:[ '#9AB0E6','#4E6FD1',BLUE,GREEN][i]})),tableTitle:'By month created',cols:[C('m','Month'),C('n','Leads',1),C('q','Qualified',1),C('conv','Converted',1),C('lost','Lost',1),C('rate','Conversion',1,'pct')],rows};}
    case 'opp-pipeline':{const op=O.filter(o=>o.status==='Open');const g=grp(op,'stage');const rows=STG.map(st=>{const a=g[st]||[];const v=a.reduce((x,o)=>x+(+o.value||0),0);return{st,n:a.length,val:v,wt:a.reduce((x,o)=>x+(+o.value||0)*(+o.prob||0)/100,0),avg:a.length?v/a.length:0};});const mx=Math.max(1,...rows.map(r=>r.val));const tv=rows.reduce((x,r)=>x+r.val,0),tw=rows.reduce((x,r)=>x+r.wt,0);
      return{title:'Pipeline by stage',desc:'Open opportunities by sales stage, with total and probability-weighted value.',kpis:[{l:'Open opportunities',v:op.length,sub:'excludes on hold'},{l:'Pipeline value',v:lakh(tv),sub:'total contract value'},{l:'Weighted value',v:lakh(tw),sub:'value × win probability'},{l:'Average deal',v:lakh(op.length?tv/op.length:0),sub:'per open opportunity'}],
        chartTitle:'Value by stage',chartNote:'Dark = weighted, light = remaining',legend:[{t:'Weighted value',c:BLUE},{t:'Unweighted remainder',c:'#C9D6F7'}],bars:rows.map(r=>({label:r.st,v:lakh(r.val),w:r.wt/mx*100+'%',c:BLUE,w2:(r.val-r.wt)/mx*100+'%',c2:'#C9D6F7'})),tableTitle:'By stage',cols:[C('st','Stage'),C('n','Opportunities',1),C('val','Value',1,'inr'),C('wt','Weighted',1,'inr'),C('avg','Average deal',1,'inr')],rows};}
    case 'opp-winloss':{const W=O.filter(o=>o.status==='Won'),Lo=O.filter(o=>o.status==='Lost');const g=grp(Lo,o=>o.reason||'Not recorded');const rows=Object.keys(g).map(k=>({r:k,n:g[k].length,val:g[k].reduce((x,o)=>x+(+o.value||0),0),share:Lo.length?g[k].length/Lo.length:0})).sort((a,b)=>b.n-a.n);const mx=Math.max(1,...rows.map(r=>r.n));const wv=W.reduce((x,o)=>x+(+o.value||0),0);
      return{title:'Win / loss',desc:'Closed opportunities in the period and why deals were lost.',kpis:[{l:'Win rate',v:pct(W.length,W.length+Lo.length),sub:W.length+' won · '+Lo.length+' lost'},{l:'Won value',v:lakh(wv),sub:'closed won'},{l:'Lost value',v:lakh(Lo.reduce((x,o)=>x+(+o.value||0),0)),sub:'closed lost'},{l:'Average won deal',v:lakh(W.length?wv/W.length:0),sub:''}],
        chartTitle:'Loss reasons',chartNote:'Count of lost opportunities',bars:rows.map(r=>({label:r.r,v:r.n,w:r.n/mx*100+'%',c:RED})),tableTitle:'Lost by reason',cols:[C('r','Reason'),C('n','Opportunities',1),C('share','Share',1,'pct'),C('val','Value',1,'inr')],rows};}
    case 'fu-report':{const g=grp(F,'owner');const rows=Object.keys(g).map(k=>{const a=g[k],c=a.filter(x=>x.status==='Completed').length,od=a.filter(x=>x.status==='Scheduled'&&x.date<today).length;return{emp:en(k),n:a.length,done:c,od,canc:a.filter(x=>x.status==='Cancelled').length,rate:a.length?c/a.length:0};}).sort((a,b)=>b.n-a.n);const mx=Math.max(1,...rows.map(r=>r.n));const done=F.filter(x=>x.status==='Completed').length,od=F.filter(x=>x.status==='Scheduled'&&x.date<today).length;
      return{title:'Follow-up report',desc:'Follow-ups that were due in the period, by employee.',kpis:[{l:'Follow-ups due',v:F.length,sub:'up to today'},{l:'Completed',v:done,sub:pct(done,F.length)+' completion'},{l:'Overdue',v:od,sub:'still open past due date'}],
        chartTitle:'Completion by employee',chartNote:'Green = completed, red = overdue',legend:[{t:'Completed',c:GREEN},{t:'Overdue',c:RED}],bars:rows.map(r=>({label:r.emp,v:Math.round(r.rate*100)+'%',w:r.done/mx*100+'%',c:GREEN,w2:r.od/mx*100+'%',c2:RED})),tableTitle:'By employee',cols:[C('emp','Employee'),C('n','Due',1),C('done','Completed',1),C('od','Overdue',1),C('canc','Cancelled',1),C('rate','Completion',1,'pct')],rows};}
    case 'visit-report':{const g=grp(V,'owner');const rows=Object.keys(g).map(k=>{const a=g[k],c=a.filter(x=>x.status==='Completed');return{emp:en(k),n:a.length,done:c.length,canc:a.filter(x=>x.status==='Cancelled'||x.status==='Missed').length,gps:c.length?c.filter(x=>x.gps).length/c.length:0,rate:a.length?c.length/a.length:0};}).sort((a,b)=>b.done-a.done);const mx=Math.max(1,...rows.map(r=>r.n));const done=V.filter(x=>x.status==='Completed');
      return{title:'Visit report',desc:'Customer visits planned up to today, with completion and GPS-verified check-ins.',kpis:[{l:'Visits planned',v:V.length,sub:'in period'},{l:'Completed',v:done.length,sub:pct(done.length,V.length)+' of planned'},{l:'GPS verified',v:pct(done.filter(x=>x.gps).length,done.length),sub:'of completed visits'}],
        chartTitle:'Visits by employee',chartNote:'Green = completed, grey = not completed',legend:[{t:'Completed',c:GREEN},{t:'Not completed',c:GREY}],bars:rows.map(r=>({label:r.emp,v:r.done+' / '+r.n,w:r.done/mx*100+'%',c:GREEN,w2:(r.n-r.done)/mx*100+'%',c2:GREY})),tableTitle:'By employee',cols:[C('emp','Employee'),C('n','Planned',1),C('done','Completed',1),C('canc','Cancelled or missed',1),C('rate','Completion',1,'pct'),C('gps','GPS verified',1,'pct')],rows};}
    case 'emp-perf':case 'branch-perf':{const byB=s.rep==='branch-perf';const key=x=>byB?x.branch:x.owner;const keys=[...new Set(L.map(key).concat(O.map(key),F.map(key),V.map(key)))].filter(Boolean);
      const rows=keys.map(k=>{const l=L.filter(x=>key(x)===k),o=O.filter(x=>key(x)===k),fu=F.filter(x=>key(x)===k),v=V.filter(x=>key(x)===k);const c=l.filter(x=>x.status==='Converted').length;const won=o.filter(x=>x.status==='Won');return{who:byB?k:en(k),leads:l.length,conv:c,rate:l.length?c/l.length:0,pipe:o.filter(x=>x.status==='Open').reduce((a,x)=>a+(+x.value||0),0),won:won.reduce((a,x)=>a+(+x.value||0),0),visits:v.filter(x=>x.status==='Completed').length,fur:fu.length?fu.filter(x=>x.status==='Completed').length/fu.length:0};}).sort((a,b)=>b.won-a.won);
      const mx=Math.max(1,...rows.map(r=>r.won+r.pipe));const top=rows[0];
      return{title:byB?'Branch performance':'Employee performance',desc:byB?'Leads, pipeline, wins and field activity by branch.':'Leads, pipeline, wins and field activity by employee.',kpis:[{l:byB?'Branches':'Employees',v:rows.length,sub:'with activity in period'},{l:'Top by won value',v:top?top.who:'—',sub:top?lakh(top.won):''},{l:'Won value',v:lakh(rows.reduce((a,r)=>a+r.won,0)),sub:'all '+(byB?'branches':'employees')},{l:'Lead conversion',v:pct(conv,L.length),sub:'overall'}],
        chartTitle:'Won value and open pipeline',chartNote:'Green = won, blue = open pipeline',legend:[{t:'Won',c:GREEN},{t:'Open pipeline',c:'#9AB0E6'}],bars:rows.map(r=>({label:r.who,v:lakh(r.won),w:r.won/mx*100+'%',c:GREEN,w2:r.pipe/mx*100+'%',c2:'#9AB0E6'})),tableTitle:byB?'By branch':'By employee',cols:[C('who',byB?'Branch':'Employee'),C('leads','Leads',1),C('conv','Converted',1),C('rate','Conversion',1,'pct'),C('pipe','Open pipeline',1,'inr'),C('won','Won value',1,'inr'),C('visits','Visits done',1),C('fur','Follow-up completion',1,'pct')],rows};}
    }}
  fmt(c,v){if(c.fmt==='inr')return lakh(v);if(c.fmt==='pct')return Math.round((+v||0)*100)+'%';return v==null?'':String(v);}
  totals(R){return R.cols.map((c,i)=>{if(i===0)return 'Total';if(!c.num)return '';if(c.fmt==='pct'){const n=R.cols.find(x=>/conv|done/.test(x.k)&&!x.fmt),d=R.cols[1];if(R.cols.some(x=>x.k==='share'))return c.k==='share'?'100%':'';if(n&&d&&c.k==='rate'){const a=R.rows.reduce((x,r)=>x+(+r[n.k]||0),0),b=R.rows.reduce((x,r)=>x+(+r[d.k]||0),0);return pct(a,b);}return '';}const t=R.rows.reduce((x,r)=>x+(+r[c.k]||0),0);if(c.k==='avg')return '';return this.fmt(c,t);});}
  exportCsv(R,rows){const esc=v=>{v=String(v);return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;};const lines=[R.cols.map(c=>esc(c.l)).join(',')].concat(rows.map(r=>R.cols.map(c=>esc(c.fmt==='pct'?Math.round((+r[c.k]||0)*100)+'%':c.fmt==='inr'?Math.round(+r[c.k]||0):r[c.k])).join(',')));
    const blob=new Blob(['\ufeff'+lines.join('\n')],{type:'text/csv;charset=utf-8'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=R.title.replace(/[^\w]+/g,'_')+'_'+iso(0)+'.csv';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);this.say('Downloaded '+a.download+'. It opens in Excel.');}
  exportPdf(R,rows,scope){const tot=this.totals(R);const h='<html><head><title>'+R.title+'</title><style>body{font-family:Arial,sans-serif;color:#0B1630;margin:28px}h1{font-size:20px;margin:0 0 4px}p{color:#4F5B76;font-size:12px;margin:0 0 16px}table{border-collapse:collapse;width:100%;font-size:12px}th,td{padding:7px 9px;border-bottom:1px solid #DDE3EC;text-align:left}th{background:#F0F3F8}td.n,th.n{text-align:right}tfoot td{font-weight:bold;background:#F5F7FB}.k{display:flex;gap:24px;margin:0 0 16px}.k div{font-size:11px;color:#4F5B76}.k b{display:block;font-size:16px;color:#0B1630}</style></head><body><h1>'+R.title+'</h1><p>Sahyadri Industrial Systems Pvt. Ltd. · '+scope+' · generated '+new Date().toLocaleString('en-GB')+'</p><div class="k">'+R.kpis.map(k=>'<div>'+k.l+'<b>'+k.v+'</b></div>').join('')+'</div><table><thead><tr>'+R.cols.map(c=>'<th class="'+(c.num?'n':'')+'">'+c.l+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+R.cols.map(c=>'<td class="'+(c.num?'n':'')+'">'+this.fmt(c,r[c.k])+'</td>').join('')+'</tr>').join('')+'</tbody><tfoot><tr>'+tot.map((v,i)=>'<td class="'+(R.cols[i].num?'n':'')+'">'+v+'</td>').join('')+'</tr></tfoot></table></body></html>';
    const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0;right:0;bottom:0';document.body.appendChild(f);const d=f.contentWindow.document;d.open();d.write(h);d.close();setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print();}catch(e){this.say('Printing is blocked here. Use Excel export instead.');}setTimeout(()=>f.remove(),2000);},300);}
  renderVals(){const s=this.state,D=this.data(),avail=this.props.avail||s.vw;const R=this.build();const narrow=avail<900;
    const sort=s.sort&&R.cols.find(c=>c.k===s.sort[0])?s.sort:null;let rows=R.rows.slice();if(sort){const c=R.cols.find(x=>x.k===sort[0]);rows.sort((a,b)=>{const x=a[c.k],y=b[c.k];const r=c.num?(+x||0)-(+y||0):String(x).localeCompare(String(y));return sort[1]==='asc'?r:-r;});}
    const tot=this.totals(R);const branches=[...new Set(D.employees.map(e=>e.branch).filter(Boolean))];const scope=(s.branch||'All branches')+' · '+(s.owner?(D.employees.find(e=>e.k===s.owner)||{}).name:'All employees')+' · '+({'30':'Last 30 days','90':'Last 90 days',fy:'This financial year',all:'All time'})[s.period];
    const sch=s.sch[s.rep];
    return{rootPad:this.props.embedded?'0':'24px',cols:narrow?'minmax(0,1fr)':'232px minmax(0,1fr)',catDir:narrow?'row':'column',catPos:narrow?'static':'sticky',
      groups:CAT.map(([g,its])=>({label:g,items:its.map(([k,l,i])=>({label:l,icon:i,bg:s.rep===k?'#DCE6FB':'transparent',fg:s.rep===k?'#11379E':'#2E3A55',w:s.rep===k?800:600,onClick:()=>this.setState({rep:k,sort:null,schOpen:false})}))})),
      rep:{...R,hasChart:R.bars.length>0,hasLegend:!!(R.legend&&R.legend.length),legend:R.legend||[],bars:R.bars.map(b=>({w2:'0%',c2:'transparent',...b}))},
      periods:[['30','30 days'],['90','90 days'],['fy','This FY'],['all','All time']].map(([k,l])=>({label:l,bg:s.period===k?'#fff':'transparent',fg:s.period===k?'#0B1630':'#4F5B76',sh:s.period===k?'0 1px 2px rgba(11,22,48,.12)':'none',onClick:()=>this.setState({period:k})})),
      branch:s.branch,onBranch:e=>this.setState({branch:e.target.value}),branchOpts:[{v:'',label:'All branches'}].concat(branches.map(b=>({v:b,label:b}))),
      owner:s.owner,onOwner:e=>this.setState({owner:e.target.value}),ownerOpts:[{v:'',label:'All employees'}].concat(D.employees.filter(e=>!s.branch||e.branch===s.branch).map(e=>({v:e.k,label:e.name}))),scopeTxt:scope,
      heads:R.cols.map(c=>({label:c.l,align:c.num?'right':'left',arrow:sort&&sort[0]===c.k?(sort[1]==='asc'?'arrow_upward':'arrow_downward'):'',onClick:()=>this.setState({sort:[c.k,sort&&sort[0]===c.k&&sort[1]==='desc'?'asc':'desc']})})),
      trows:rows.map(r=>({cells:R.cols.map((c,i)=>({v:this.fmt(c,r[c.k]),align:c.num?'right':'left',w:i===0?700:500,fg:'#0B1630'}))})),tfoot:tot.map((v,i)=>({v,align:R.cols[i].num?'right':'left'})),
      rowCount:rows.length+' row'+(rows.length===1?'':'s'),noRows:!rows.length,tableMin:R.cols.length*120+'px',
      exportCsv:()=>{if(this.props.canExport===false){this.say('Your role can\'t export reports. Ask your administrator.');return;}this.exportCsv(R,rows);},exportPdf:()=>{if(this.props.canExport===false){this.say('Your role can\'t export reports. Ask your administrator.');return;}this.exportPdf(R,rows,scope);},
      schOpen:s.schOpen,toggleSched:()=>this.setState({schOpen:!s.schOpen,schFreq:sch?sch.freq:'weekly',schTo:sch?sch.to:(this.props.meEmail||'arjun.mehta@sahyadri-ind.in')}),schLabel:sch?({daily:'Daily',weekly:'Every Monday',monthly:'Monthly'})[sch.freq]+' by email':'Schedule',schBg:sch?'#EEF3FD':'#fff',schFg:sch?'#11379E':'#0B1630',schBorder:sch?'#9AB0E6':'#C9D3E6',
      schFreq:s.schFreq,onSchFreq:e=>this.setState({schFreq:e.target.value}),freqOpts:[{v:'daily',label:'Daily at 8:00'},{v:'weekly',label:'Every Monday at 9:00'},{v:'monthly',label:'1st of each month'}],schTo:s.schTo,onSchTo:e=>this.setState({schTo:e.target.value}),schActive:!!sch,schSaveLbl:sch?'Update':'Save schedule',
      saveSched:()=>{const to=s.schTo.split(/[,;\s]+/).filter(x=>/@/.test(x));if(!to.length){this.say('Add at least one email address.');return;}this.setState({sch:{...s.sch,[s.rep]:{freq:s.schFreq,to:to.join(', ')}},schOpen:false});this.say(R.title+' will be emailed '+({daily:'daily at 8:00',weekly:'every Monday at 9:00',monthly:'on the 1st of each month'})[s.schFreq]+'.');},
      stopSched:()=>{const n={...s.sch};delete n[s.rep];this.setState({sch:n,schOpen:false});this.say('Schedule stopped.');},
      hasToast:!!s.toast,toastTxt:s.toast};}

  render() {
    const v = this.renderVals ? (this.renderVals() || {}) : {};
    return (
      <>

<div data-screen-label="Reports" className={S.s1} style={{'--v0': v?.cols, '--v1': v?.rootPad}}>

<aside className={S.s2} style={{'--v0': v?.catDir, '--v1': v?.catPos}}>
{(v?.groups || []).map((g, $index) => (<React.Fragment key={$index}>
<div className={S.s3} style={{'--v0': v?.catDir}}>
<span className={S.s4}>{g?.label}</span>
{(g?.items || []).map((it, $index) => (<React.Fragment key={$index}><button onClick={it?.onClick} className={S.s5} style={{'--v0': it?.bg, '--v1': it?.fg, '--v2': it?.w}}><span className={S.s6}>{it?.icon}</span>{it?.label}</button></React.Fragment>))}
</div>
</React.Fragment>))}
</aside>

<div className={S.s7}>
<div className={S.s8}>
<div className={S.s9}><h1 className={S.s10}>{v?.rep?.title}</h1><span className={S.s11}>{v?.rep?.desc}</span></div>
<div className={S.s12}>
<button onClick={v?.toggleSched} className={S.s13} style={{'--v0': `1px solid ${v?.schBorder ?? ''}`, '--v1': v?.schBg, '--v2': v?.schFg}}><span className={S.s6}>schedule_send</span>{v?.schLabel}</button>
<button onClick={v?.exportCsv} className={S.s14}><span className={S.s15}>table_view</span>Excel</button>
<button onClick={v?.exportPdf} className={S.s14}><span className={S.s16}>picture_as_pdf</span>PDF</button>
</div>
</div>

<div className={S.s17}>
<div className={S.s18}>{(v?.periods || []).map((p, $index) => (<React.Fragment key={$index}><button onClick={p?.onClick} className={S.s19} style={{'--v0': p?.bg, '--v1': p?.fg, '--v2': p?.sh}}>{p?.label}</button></React.Fragment>))}</div>
<select value={v?.branch} onChange={v?.onBranch} className={S.s20}>{(v?.branchOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<select value={v?.owner} onChange={v?.onOwner} className={S.s20}>{(v?.ownerOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<div className={S.s21}></div>
<span className={S.s22}>{v?.scopeTxt}</span>
</div>

{(v?.schOpen) ? (<>
<div className={S.s23}>
<span className={S.s24}>Email this report</span>
<select value={v?.schFreq} onChange={v?.onSchFreq} className={S.s25}>{(v?.freqOpts || []).map((o, $index) => (<React.Fragment key={$index}><option value={o?.v}>{o?.label}</option></React.Fragment>))}</select>
<input value={v?.schTo} onChange={v?.onSchTo} placeholder="Recipients, comma separated" className={S.s26} />
<span className={S.s27}>As Excel attachment</span>
<button onClick={v?.saveSched} className={S.s28}>{v?.schSaveLbl}</button>
{(v?.schActive) ? (<><button onClick={v?.stopSched} className={S.s29}>Stop</button></>) : null}
</div>
</>) : null}

<div className={S.s30}>
{(v?.rep?.kpis || []).map((k, $index) => (<React.Fragment key={$index}><div className={S.s31}><span className={S.s32}>{k?.l}</span><span className={S.s33}>{k?.v}</span><span className={S.s22}>{k?.sub}</span></div></React.Fragment>))}
</div>

{(v?.rep?.hasChart) ? (<>
<section className={S.s34}>
<div className={S.s35}><span className={S.s36}>{v?.rep?.chartTitle}</span><span className={S.s22}>{v?.rep?.chartNote}</span></div>
<div className={S.s37}>
{(v?.rep?.bars || []).map((b, $index) => (<React.Fragment key={$index}><div className={S.s38}>
<span className={S.s39}>{b?.label}</span>
<div className={S.s40}><div className={S.s41} style={{'--v0': b?.w, '--v1': b?.c}}></div><div className={S.s42} style={{'--v0': b?.w2, '--v1': b?.c2}}></div></div>
<span className={S.s43}>{b?.v}</span>
</div></React.Fragment>))}
</div>
{(v?.rep?.hasLegend) ? (<><div className={S.s44}>{(v?.rep?.legend || []).map((l, $index) => (<React.Fragment key={$index}><span className={S.s45}><span className={S.s46} style={{'--v0': l?.c}}></span>{l?.t}</span></React.Fragment>))}</div></>) : null}
</section>
</>) : null}

<section className={S.s47}>
<div className={S.s48}><span className={S.s36}>{v?.rep?.tableTitle}</span><span className={S.s22}>{v?.rowCount} · click a column to sort</span></div>
<div data-scroll="1" className={S.s49}>
<table className={S.s50} style={{'--v0': v?.tableMin}}>
<thead><tr>{(v?.heads || []).map((h, $index) => (<React.Fragment key={$index}><th onClick={h?.onClick} className={S.s51} style={{'--v0': h?.align}}>{h?.label}<span className={S.s52}>{h?.arrow}</span></th></React.Fragment>))}</tr></thead>
<tbody>{(v?.trows || []).map((r, $index) => (<React.Fragment key={$index}><tr className={S.s53}>{(r?.cells || []).map((c, $index) => (<React.Fragment key={$index}><td className={S.s54} style={{'--v0': c?.align, '--v1': c?.w, '--v2': c?.fg}}>{c?.v}</td></React.Fragment>))}</tr></React.Fragment>))}</tbody>
<tfoot><tr>{(v?.tfoot || []).map((c, $index) => (<React.Fragment key={$index}><td className={S.s55} style={{'--v0': c?.align}}>{c?.v}</td></React.Fragment>))}</tr></tfoot>
</table>
</div>
{(v?.noRows) ? (<><div className={S.s56}>No records match these filters.</div></>) : null}
</section>
</div>

{(v?.hasToast) ? (<><div className={S.s57}>{v?.toastTxt}</div></>) : null}
</div>
</>
    );
  }
}

export default Reports;
