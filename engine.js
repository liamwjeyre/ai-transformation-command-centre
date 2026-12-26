/* Independent synthetic portfolio demo. No network calls, real data or model execution. */
(function(root){
'use strict';
const departments=[
 {name:'Customer operations',readiness:[4,3,4,3,4],owner:'CX director'},
 {name:'People & enablement',readiness:[3,3,4,2,4],owner:'People operations lead'},
 {name:'Finance operations',readiness:[3,4,2,3,3],owner:'Finance transformation lead'},
 {name:'Knowledge & product',readiness:[4,4,3,3,3],owner:'Knowledge director'},
 {name:'IT & service delivery',readiness:[4,3,3,4,4],owner:'Service delivery director'}
];
const criteria=['Data quality','Process maturity','Skills & capacity','Governance','Sponsor alignment'];
const gateNames=['Named accountable owner','Approved data and access','Privacy/security review','Quality and rollback criteria','Human oversight and training'];
const initiatives=[
 {id:'AI-01',name:'Knowledge search assistant',dept:'Knowledge & product',owner:'Knowledge director',desc:'Help specialists retrieve approved documentation with sources and abstain when evidence is weak.',value:5,feasibility:4,alignment:5,risk:2,volume:3600,eligible:65,adoption:65,before:12,after:5,cost:42,build:22000,annual:10000,gates:[1,1,1,1,1],stage:'Pilot candidate',kpi:'Search time; grounded answer rate',days:30},
 {id:'AI-02',name:'Support triage and drafting',dept:'Customer operations',owner:'CX director',desc:'Prepare grounded ticket drafts, route critical requests to specialists and retain human approval.',value:5,feasibility:4,alignment:5,risk:3,volume:4200,eligible:55,adoption:60,before:14,after:7,cost:40,build:35000,annual:18000,gates:[1,1,1,1,1],stage:'Pilot candidate',kpi:'Preparation time; urgent-route recall',days:30},
 {id:'AI-03',name:'Evidence-led coaching',dept:'People & enablement',owner:'People operations lead',desc:'Consolidate evidence for employee-led development discussions; no automated employment decisions.',value:4,feasibility:4,alignment:4,risk:4,volume:320,eligible:80,adoption:65,before:55,after:20,cost:55,build:18000,annual:8000,gates:[1,0,0,1,1],stage:'Discovery',kpi:'Evidence preparation time; fairness review',days:60},
 {id:'AI-04',name:'Customer contact pattern analysis',dept:'Customer operations',owner:'CX director',desc:'Identify recurring themes and potential knowledge gaps for human review and prioritisation.',value:4,feasibility:5,alignment:5,risk:2,volume:120,eligible:85,adoption:75,before:90,after:25,cost:48,build:13000,annual:6000,gates:[1,1,1,1,0],stage:'Discovery',kpi:'Analyst preparation time; validated gaps',days:30},
 {id:'AI-05',name:'Invoice exception preparation',dept:'Finance operations',owner:'Finance transformation lead',desc:'Prepare invoice exception summaries with a source trail, retaining approval with finance specialists.',value:4,feasibility:3,alignment:4,risk:4,volume:1500,eligible:45,adoption:50,before:20,after:11,cost:46,build:33000,annual:16000,gates:[1,0,0,0,1],stage:'Discovery',kpi:'Review time; error and rework rate',days:90},
 {id:'AI-06',name:'Incident knowledge retrieval',dept:'IT & service delivery',owner:'Service delivery director',desc:'Retrieve runbooks and historical incident summaries while preserving existing escalation protocols.',value:4,feasibility:4,alignment:4,risk:3,volume:800,eligible:60,adoption:65,before:18,after:9,cost:52,build:25000,annual:11000,gates:[1,1,0,1,1],stage:'Discovery',kpi:'Time to relevant runbook; escalation quality',days:60},
 {id:'AI-07',name:'Executive reporting preparation',dept:'Finance operations',owner:'Finance transformation lead',desc:'Draft report explanations from approved aggregate metrics for accountable analyst review.',value:3,feasibility:4,alignment:3,risk:2,volume:90,eligible:80,adoption:80,before:120,after:45,cost:60,build:12000,annual:5000,gates:[1,1,1,1,1],stage:'Pilot candidate',kpi:'Preparation time; reconciliation accuracy',days:60},
 {id:'AI-08',name:'Learning pathway assistant',dept:'People & enablement',owner:'People operations lead',desc:'Recommend opt-in learning resources based on role skills; never score or rank employees.',value:3,feasibility:3,alignment:4,risk:3,volume:450,eligible:55,adoption:55,before:25,after:12,cost:44,build:16000,annual:7000,gates:[1,1,0,0,1],stage:'Discovery',kpi:'Search time; voluntary learner feedback',days:90}
];
const defaults={value:35,feasibility:25,alignment:25,risk:15};
const clamp=(x,min,max)=>Math.min(max,Math.max(min,x));
function score(i,w=defaults){let total=Object.values(w).reduce((a,b)=>a+b,0);
  if(!total)return 0;
  return ((i.value*w.value+i.feasibility*w.feasibility+i.alignment*w.alignment+(6-i.risk)*w.risk)/total-1)*25;
}
function economics(i,scale=100){const handled=i.volume*i.eligible/100*clamp(i.adoption*scale/100,0,100)/100;
  const hours=handled*(i.before-i.after)/60;
  const gross=hours*12*i.cost;
  const spend=i.build+i.annual;
  const net=gross-spend;
  const monthly=gross/12-i.annual/12;
  return {handled,hours,gross,spend,net,roi:spend?net/spend*100:null,payback:monthly>0?i.build/monthly:null};
}
function gate(i){const missing=gateNames.filter((_,idx)=>!i.gates[idx]);return {ready:missing.length===0,missing};}
function readiness(d){return d.readiness.reduce((a,b)=>a+b,0)/(d.readiness.length*5)*100;}
function rank(items,w=defaults){return [...items].sort((a,b)=>score(b,w)-score(a,w)||a.id.localeCompare(b.id));}
function portfolio(items,scale=100){return items.reduce((a,i)=>{const e=economics(i,scale);
    a.hours+=e.hours;
    a.gross+=e.gross;
    a.spend+=e.spend;
    a.net+=e.net;
    return a;
  },{hours:0,gross:0,spend:0,net:0});
}
function decision(i){return gate(i).ready?'Eligible for human pilot approval':'Hold — governance gaps';}
function roadmap(items,w=defaults){return [30,60,90].map(days=>({days,items:rank(items.filter(i=>i.days===days),w)}));}
function csv(items,w=defaults,scale=100){const fields=['ID','Initiative','Department','Owner','Priority score','Gate decision','Monthly capacity hours (scenario)','Year-one value (scenario EUR)','Year-one spend (EUR)','Year-one net capacity value (EUR)','Roadmap checkpoint','Pilot KPI'];
  const quote=x=>'"'+String(x??'').replace(/"/g,'""')+'"';
  return [fields,...rank(items,w).map(i=>{let e=economics(i,scale);
    return [i.id,i.name,i.dept,i.owner,score(i,w).toFixed(1),decision(i),e.hours.toFixed(1),e.gross.toFixed(2),e.spend.toFixed(2),e.net.toFixed(2),i.days,i.kpi]})].map(row=>row.map(quote).join(',')).join('\n');
}
const api={departments,criteria,gateNames,initiatives,defaults,score,economics,gate,readiness,rank,portfolio,decision,roadmap,csv};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else root.Transformation=api;
})(typeof window!=='undefined'?window:globalThis);
