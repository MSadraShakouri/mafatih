import fs from 'node:fs';
import { loadCorpus } from '../src/corpus.js';
import { loadCorpusAtCommit } from '../src/git-corpus.js';
import { compileCanonicalSplit } from '../src/split-canonical.js';

const base = loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
const current = loadCorpus('data');
const inv = JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
const open = inv.open_items.map((i:any)=>i.item as string);
const out:any[]=[];
for(const item of open){
  const planPath=`agent-work/agent-3/plans/${item}.json`;
  const layoutPath=`agent-work/agent-3/layouts/${item}.json`;
  const itemNow=current.items.get(item);
  const rec=current.rowSplits.get(item);
  let status='unknown', detail='';
  try{
    const plan=JSON.parse(fs.readFileSync(planPath,'utf8'));
    const layout=JSON.parse(fs.readFileSync(layoutPath,'utf8'));
    const compiled=compileCanonicalSplit(base,plan,layout);
    const same=JSON.stringify(compiled.item.rows)===JSON.stringify(itemNow?.rows);
    status=same?'regenerates':'mismatch';
    const compiledIds=compiled.item.rows.map(r=>r.id);
    const liveIds=itemNow?.rows.map(r=>r.id)??[];
    detail=`compiled=${compiledIds.length} live=${liveIds.length} extraLive=${liveIds.filter(x=>!compiledIds.includes(x)).slice(0,5).join(',')} extraCompiled=${compiledIds.filter(x=>!liveIds.includes(x)).slice(0,5).join(',')}`;
  }catch(e:any){
    status='error';
    detail=String(e.message??e).slice(0,200);
  }
  out.push({item,status,detail,fmt:rec?.format_version,aliases:rec?.aliases?.length??0,merges:rec?.merges?.length??0,insertions:rec?.insertions?.length??0,rows:itemNow?.rows.length??0});
}
const counts:any={}; for(const o of out) counts[o.status]=(counts[o.status]??0)+1;
console.log(JSON.stringify(counts,null,2));
for(const o of out) console.log(`${o.status}\t${o.item}\tfv${o.fmt}\ta${o.aliases}\tm${o.merges}\ti${o.insertions}\tr${o.rows}\t${o.detail}`);
