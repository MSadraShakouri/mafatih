// Read-only smoke check: fresh global and in-item search records for the two
// guarded items resolve to the current live row at their own offsets.
// Run in the integrated snapshot: node --import tsx <this script>
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { buildData } from '../../../scripts/build-data.ts';
import { itemSearchRecords } from '../../../web/item-search-records.ts';
import { resolveVersionedRowAnchor } from '../../../web/row-split-anchor.ts';
const emitted=new Map();buildData({includeSearch:true,quiet:true,write:(p,v)=>{if(p.endsWith('.json'))emitted.set(p,JSON.parse(v));}});
const all=[...emitted].filter(([p])=>/^search\/\d+\.json$/.test(p)).flatMap(([,v])=>v.records);
const guards=JSON.parse(fs.readFileSync('agent-work/agent-4/proposals/historical-variant-guards.json','utf8'));
for(const id of ['amal-adab-srmh-kshydn','namaz-taqyb-sbh-nql']){
 const item=emitted.get(`items/${id}.json`), global=all.filter(r=>r.item===id&&r.section==='text');
 const local=itemSearchRecords(item).filter(r=>r.item===id&&r.section==='text');
 const counts={global:0,local:0,offsets:0};
 for(const [key,records] of [['global',global],['local',local]]) for(const r of records){
  assert.ok(r.rowVersion,`${key}/${id}/${r.row}: missing current version`);
  const rows=item.rows.filter(x=>x.kind!=='audio-reciter'), physical=rows.find(x=>x.id===r.row);
  assert.equal(physical?.[r.language],r.text);
  const observations=(guards.items[id]??[]).filter(x=>x.row===r.row),labels=[...new Set(observations.map(x=>x.observed_commit))];
  for(const offset of new Set([0,Math.floor(Array.from(r.text).length/2)])){
   const value=resolveVersionedRowAnchor(item.row_split_redirects??[],item.row_version_links??[],
     {row:r.row,language:r.language,offset,version:r.rowVersion},rows,observations.length>0,labels);
   assert.equal(value.status,'resolved',`${key}/${id}/${r.row}/${offset}: ${value.status}`);
   assert.deepEqual(value.anchor,{row:r.row,language:r.language,offset});counts.offsets++;
  }
  counts[key]++;
 }
 assert.ok(counts.global>0&&counts.local>0);console.log(JSON.stringify({item:id,...counts}));
}
