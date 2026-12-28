import fs from 'node:fs';
import crypto from 'node:crypto';
const item=process.argv[2];
const pp=`agent-work/agent-3/plans/${item}.json`, lp=`agent-work/agent-3/layouts/${item}.json`;
const plan=JSON.parse(fs.readFileSync(pp,'utf8')), layout=JSON.parse(fs.readFileSync(lp,'utf8'));
// r00001 note -> instruction
const s1=plan.sources.find(s=>s.row==='r00001'&&s.language==='fa');
if(s1){s1.kinds[0]='instruction'; const lr=layout.rows.find(r=>r.row==='r00001'); lr.output[0].kind='instruction';}
// r00002/ar split at 13
const s2=plan.sources.find(s=>s.row==='r00002'&&s.language==='ar');
if(!s2||s2.cuts.length) throw new Error('unexpected r00002 ar cuts');
s2.cuts=[13]; s2.kinds=['instruction','recitation'];
const lr2=layout.rows.find(r=>r.row==='r00002');
const hash=(o)=>crypto.createHash('sha256').update(JSON.stringify(o)).digest('hex').slice(0,16);
const out0={ar:{source:'ar',part:0},fa:null,kind:'instruction'};
const out1={ar:{source:'ar',part:1},fa:{source:'fa',part:0},kind:'recitation'};
lr2.output=[out0,out1];
const id1='r00002-s'+hash({row:'r00002',ar:out1.ar,fa:out1.fa,kind:out1.kind});
for(const m of layout.merges??[]){ if(m.left==='r00002') m.left=id1; }
layout.plan_sha256=crypto.createHash('sha256').update(JSON.stringify(plan)).digest('hex');
fs.writeFileSync(pp,JSON.stringify(plan,null,2)+'\n');fs.writeFileSync(lp,JSON.stringify(layout,null,2)+'\n');
console.log(item,'new left',id1,'merges',JSON.stringify(layout.merges));
