import fs from 'node:fs';
import { loadCorpus } from '../src/corpus.js';
import { loadCorpusAtCommit } from '../src/git-corpus.js';
import { compileCanonicalSplit, createCanonicalLayoutTemplate } from '../src/split-canonical.js';
import { splitAgentPlan } from '../src/split-agent.js';
const base = loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
const current = loadCorpus('data');
const inv = JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
const open = inv.open_items.map((i:any)=>i.item as string);
const mism:string[]=[]; const match:string[]=[];
for(const item of open){
  try{
    const plan=JSON.parse(fs.readFileSync(`agent-work/agent-3/plans/${item}.json`,'utf8'));
    // compile all-present elements with template style: use createCanonicalLayoutTemplate then set checked true
    const tpl=createCanonicalLayoutTemplate(base, splitAgentPlan(base, plan));
    for(const r of tpl.rows) r.checked=true;
    const compiled=compileCanonicalSplit(base,plan,tpl);
    const live=current.items.get(item)!.rows;
    if(JSON.stringify(compiled.item.rows)===JSON.stringify(live)) match.push(item);
    else mism.push(item);
  }catch(e:any){ mism.push(item); }
}
console.log(`template-match=${match.length} template-mismatch=${mism.length}`);
fs.writeFileSync('scratch/template-mismatch.txt', mism.join('\n'));
