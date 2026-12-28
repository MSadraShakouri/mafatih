import fs from 'node:fs';
import { loadCorpus } from '../src/corpus.js';
import { loadCorpusAtCommit } from '../src/git-corpus.js';
import { compileCanonicalSplit } from '../src/split-canonical.js';
import { prepareLiveRevision } from '../src/row-revision.js';

const base = loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
const current = loadCorpus('data');
const inv = JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
const open = inv.open_items.map((i:any)=>i.item as string);
const fails:string[]=[]; const ok:string[]=[];
for(const item of open){
  try{
    const plan=JSON.parse(fs.readFileSync(`agent-work/agent-3/plans/${item}.json`,'utf8'));
    const layout=JSON.parse(fs.readFileSync(`agent-work/agent-3/layouts/${item}.json`,'utf8'));
    const compiled=compileCanonicalSplit(base,plan,layout);
    prepareLiveRevision(base,current,item,compiled);
    ok.push(item);
  }catch(e:any){ fails.push(`${item}\t${String(e.message??e).slice(0,160)}`); }
}
console.log(`ok=${ok.length} fails=${fails.length}`);
fs.writeFileSync('scratch/live-fails.txt', fails.join('\n'));
fs.writeFileSync('scratch/live-ok.txt', ok.join('\n'));
