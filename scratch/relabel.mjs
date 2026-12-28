import fs from 'node:fs';
import crypto from 'node:crypto';
const specs = JSON.parse(process.argv[2]);
for(const spec of specs){
  const {item,row,sourceLang,part,kind} = spec;
  const pp=`agent-work/agent-3/plans/${item}.json`, lp=`agent-work/agent-3/layouts/${item}.json`;
  const plan=JSON.parse(fs.readFileSync(pp,'utf8')), layout=JSON.parse(fs.readFileSync(lp,'utf8'));
  const src=plan.sources.find(s=>s.row===row&&s.language===sourceLang);
  if(!src) throw new Error(`${item}: no source ${row}/${sourceLang}`);
  src.kinds[part]=kind;
  const lr=layout.rows.find(r=>r.row===row);
  let found=0;
  for(const out of lr.output){
    for(const dest of ['ar','fa']){
      const ref=out[dest];
      if(ref && ref.source===sourceLang && ref.part===part){out.kind=kind;found++;}
    }
  }
  if(found!==1) throw new Error(`${item}: layout ref count ${found} for ${row}/${sourceLang}/${part}`);
  layout.plan_sha256=crypto.createHash('sha256').update(JSON.stringify(plan)).digest('hex');
  fs.writeFileSync(pp,JSON.stringify(plan,null,2)+'\n');fs.writeFileSync(lp,JSON.stringify(layout,null,2)+'\n');
  console.log('edited',item,row);
}
