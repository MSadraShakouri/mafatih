import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { loadCorpus } from '../src/corpus.js';
import { compileParallelDirections, ParallelDirectionsSchema } from '../src/parallel-directions.js';
import { buildData } from '../scripts/build-data.js';
import { itemSearchRecords } from '../web/item-search-records.js';
import type { ReaderItem } from '../web/data.js';

const proposal=JSON.parse(fs.readFileSync('agent-work/agent-4/proposals/parallel-directions.json','utf8')) as unknown;

test('source-bound parallel directions preserve both separately anchored witnesses',()=>{
  const corpus=loadCorpus(),data=ParallelDirectionsSchema.parse(proposal),groups=compileParallelDirections(corpus,data).get('ziyarat-warith')!;
  assert.equal(groups.size,4);
  for(const g of data.items['ziyarat-warith']!){
    assert.deepEqual(groups.get(g.variants[0].row),{group:g.original_row,position:1});
    assert.deepEqual(groups.get(g.variants[1].row),{group:g.original_row,position:2});
  }
  const emitted=new Map<string,string>();buildData({includeSearch:true,quiet:true,write:(p,v)=>emitted.set(p,v)});
  const item=JSON.parse(emitted.get('items/ziyarat-warith.json')!) as ReaderItem;
  const records=itemSearchRecords(item);
  const global=[...emitted.entries()].filter(([p])=>/^search\/\d+\.json$/.test(p))
    .flatMap(([,v])=>(JSON.parse(v) as {records:Array<{key:string;next?:string}>}).records);
  for(const g of data.items['ziyarat-warith']!){
    const left=item.rows.find(r=>r.id===g.variants[0].row)!,right=item.rows.find(r=>r.id===g.variants[1].row)!;
    assert.equal(left.fa,corpus.texts.get(g.variants[0].text_ref));assert.equal(right.fa,corpus.texts.get(g.variants[1].text_ref));
    assert.equal(left.searchNext,undefined);assert.equal(left.parallel_direction?.position,1);assert.equal(right.parallel_direction?.position,2);
    const key=`row:ziyarat-warith:${left.id}:fa`;
    assert.equal(records.find(r=>r.key===key)?.next,undefined);assert.equal(global.find(r=>r.key===key)?.next,undefined);
    assert.ok(item.row_split_redirects?.find(r=>r.original.id===g.original_row));
  }
});

test('stale, nonadjacent, overlapping, or forged direction evidence fails closed',()=>{
  const c=loadCorpus(),data=ParallelDirectionsSchema.parse(proposal),item=c.items.get('ziyarat-warith')!;
  const stale=structuredClone(data);stale.items['ziyarat-warith']![0]!.variants[0].end++;
  assert.throws(()=>compileParallelDirections(c,stale),/no longer matches|mapping/);
  const overlap=structuredClone(data);overlap.items['ziyarat-warith']!.push(overlap.items['ziyarat-warith']![0]!);
  assert.throws(()=>compileParallelDirections(c,overlap),/duplicate variant group/);
  const unrelated={...c,items:new Map(c.items)};const copy=structuredClone(item),a=copy.rows.findIndex(r=>r.id==='r00014-s9a4ab3fe55fb4971');
  [copy.rows[a+1],copy.rows[a+2]]=[copy.rows[a+2]!,copy.rows[a+1]!];unrelated.items.set('ziyarat-warith',copy);
  assert.throws(()=>compileParallelDirections(unrelated,data),/not adjacent/);
  const wrong=structuredClone(data);wrong.items['ziyarat-warith']![0]!.variants[0].source_language='fa';
  assert.throws(()=>compileParallelDirections(c,wrong),/distinct source fields/);
});
