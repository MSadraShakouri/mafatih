import {loadCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import fs from 'node:fs';
const prior=loadCorpusAtCommit('b9f03b28a7854cf9f65ea2313fabb315d277862c'),cur=loadCorpus();
const names=['item-qnvt-hsyn-alyh','khavas-hrz-chyzy-zkhyrh','khavas-hrz-hsn-asgry','khavas-khvas-ql-hvallh','khavas-tfal-qran-mjyd','namaz-askry-alyh-alslam','namaz-hady-alyh-alslam','ziyarat-bad-rza-alyh'];
const inventory=JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
for(const id of names){
 console.log('\n###',id);
 const f=inventory.open_items.find((x:any)=>x.item===id);console.log('finding',f?.layout_note);
 for(const [label,c] of [['before',prior],['after',cur]] as const){
 const a=c.items.get(id)!;console.log(label);
 for(const row of a.rows){const txt=[row.ar?text(c,row.ar):'',row.fa?text(c,row.fa):''].map(s=>s.length>240?s.slice(0,240)+'…':s);console.log(row.id,row.kind,JSON.stringify(txt))}
 }
}
