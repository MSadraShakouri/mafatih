// Independently exercise the integrated reader against every recorded old
// offset, using the real per-ID bundle guard labels. No link, binding or alias
// is created. Run: node --import tsx agent-work/agent-5/triage/agent-4-final-link-policy-check.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCorpus, text } from '../../../src/corpus.ts';
import { compileRowVersionFindings, itemVersionBinding, rowVersion } from '../../../src/row-version-safety.ts';
import { compileHistoricalVariantGuards } from '../../../src/historical-variant-guards.ts';
import { resolveVersionedRowAnchor } from '../../../web/row-split-anchor.ts';
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const corpus=loadCorpus(), findings=read('docs/split-assignments/row-version-findings.json'), guards=read('agent-work/agent-4/proposals/historical-variant-guards.json');
const compiled=compileHistoricalVariantGuards(corpus,guards,compileRowVersionFindings(corpus,findings));
const stats={guard_observations:0,guard_offsets:0,register_ids:0,register_offsets:0,register_versioned_offsets:0,unversioned:{},named:{},by_item:{}};
const status=(map,value)=>map[value]=(map[value]??0)+1;
const scope=id=>{
 const item=corpus.items.get(id),split=corpus.rowSplits.get(id),rows=item.rows.filter(r=>r.kind!=='audio-reciter').map(r=>({id:r.id,ar:text(corpus,r.ar),fa:text(corpus,r.fa),version:rowVersion(id,r)}));
 return {item,split,rows,redirects:[...(split?.rows??[]),...(split?.aliases??[])],metadata:compiled.get(id)??[]};
};
const labels=(id,row)=>[...new Set((guards.items[id]??[]).filter(o=>o.row===row).map(o=>o.observed_commit))];
const check=(s,id,row,language,offset,version,kind)=>{
 const a={row,language,offset,...(version?{version}: {})};const r=resolveVersionedRowAnchor(s.redirects,s.metadata,a,s.rows,true,labels(id,row));
 if(version){assert.ok(['unavailable','invalid-data'].includes(r.status),`${id}/${row}/${language}/${offset}/${version}: ${r.status}`);status(stats.named,r.status);}
 else {assert.ok(['ambiguous','invalid-data'].includes(r.status),`${id}/${row}/${language}/${offset}: ${r.status}`);status(stats.unversioned,r.status);}
 stats.by_item[id]??={guard_checks:0,register_checks:0};if(kind==='guard')stats.by_item[id].guard_checks++;else stats.by_item[id].register_checks++;
};
for(const [id,observations] of Object.entries(guards.items)){
 const s=scope(id);
 for(const o of observations){
  const old=corpus.texts.get(o.observed_text_ref);assert.equal(typeof old,'string');assert.equal(Array.from(old).length,o.source_length);stats.guard_observations++;
  for(let offset=0;offset<o.source_length;offset++){check(s,id,o.row,o.language,offset,undefined,'guard');check(s,id,o.row,o.language,offset,o.observed_commit,'guard');stats.guard_offsets++;}
 }
}
for(const [id,n] of [['amal-aamal-hrm-hsyn',5],['amal-slvat-shaban',17],['namaz-ayza-hajt-sndhay',1],['dua-yamn-thl-hady',26],['item-asharh-6',17]]){
 const s=scope(id),group=findings.items[id];assert.equal(group.rows.length,n);assert.notEqual(itemVersionBinding(s.item,s.split),group.target_sha256);
 for(const candidate of group.rows){stats.register_ids++;
  for(const language of ['ar','fa']){
   const ref=candidate.original[language];if(ref===null)continue;
   const old=corpus.texts.get(ref);assert.equal(typeof old,'string');
   for(let offset=0;offset<Array.from(old).length;offset++){
    check(s,id,candidate.id,language,offset,undefined,'register');stats.register_offsets++;
    for(const version of candidate.snapshots){check(s,id,candidate.id,language,offset,version,'register');stats.register_versioned_offsets++;}
   }
  }
 }
}
assert.equal(stats.guard_observations,208);assert.equal(stats.register_ids,66);
console.log(JSON.stringify(stats,null,2));
