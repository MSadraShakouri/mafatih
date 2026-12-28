import fs from 'node:fs';
import { loadCorpus, text } from '../src/corpus.js';
const current = loadCorpus('data');
const inv = JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
const only = process.argv[2];
for(const o of inv.open_items){
  if(only && o.item!==only) continue;
  const item = current.items.get(o.item)!;
  console.log(`\n##### ${o.item} rows=${item.rows.length}`);
  item.rows.forEach((r,idx)=>{
    const ar = r.ar ? text(current, r.ar) : null;
    const fa = r.fa ? text(current, r.fa) : null;
    console.log(`${idx}\t${r.id}\t${r.kind}\tAR:${ar===null?'-':ar}\tFA:${fa===null?'-':fa}`);
  });
}
