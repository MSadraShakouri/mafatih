import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCorpus, text } from '../src/corpus.js';
import { compileHistoricalVariantGuards, HistoricalVariantGuardsSchema } from '../src/historical-variant-guards.js';
import { compileRowVersionFindings, rowVersion } from '../src/row-version-safety.js';
import { resolveVersionedRowAnchor } from '../web/row-split-anchor.js';

const guard=JSON.parse(fs.readFileSync('agent-work/agent-4/proposals/historical-variant-guards.json','utf8')) as unknown;
const findings=JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json','utf8')) as unknown;

test('all recorded historical variants warn and never propose an unverified target',()=>{
  const c=loadCorpus(),data=HistoricalVariantGuardsSchema.parse(guard),existing=compileRowVersionFindings(c,findings);
  const compiled=compileHistoricalVariantGuards(c,data,existing);let observations=0;
  for(const [id,items] of Object.entries(data.items)){
    const item=c.items.get(id);if(!item)continue;
    const rows=item.rows.filter(r=>r.kind!=='audio-reciter').map(r=>({id:r.id,ar:text(c,r.ar),fa:text(c,r.fa),version:rowVersion(id,r)}));
    const versions=compiled.get(id)!;
    for(const obs of items){
      observations++;
      const unversioned=resolveVersionedRowAnchor([],versions,{row:obs.row,language:obs.language,offset:0},rows);
      assert.ok(['ambiguous','invalid-data'].includes(unversioned.status),`${id}/${obs.row}`);
      const old=resolveVersionedRowAnchor([],versions,{row:obs.row,language:obs.language,offset:0,version:obs.observed_commit},rows);
      assert.ok(['unavailable','invalid-data'].includes(old.status),`${id}/${obs.row}`);
    }
  }
  assert.equal(observations,199);
});

test('known changed historical offset fails closed while explicit current meaning still works',()=>{
  const c=loadCorpus(),id='amal-aamal-arfh-2',row='r00008',item=c.items.get(id)!;
  const compiled=compileHistoricalVariantGuards(c,guard,compileRowVersionFindings(c,findings));
  const rows=item.rows.filter(r=>r.kind!=='audio-reciter').map(r=>({id:r.id,ar:text(c,r.ar),fa:text(c,r.fa),version:rowVersion(id,r)}));
  const v=compiled.get(id)!,entry=v.find(e=>e.id===row)!;
  assert.equal(resolveVersionedRowAnchor([],v,{row,language:'ar',offset:128},rows).status,'ambiguous');
  assert.equal(resolveVersionedRowAnchor([],v,{row,language:'ar',offset:128,version:'0b7c11083dfc10ca0cfc8fc11cc21e2298e5fad6'},rows).status,'unavailable');
  assert.equal(resolveVersionedRowAnchor([],v,{row,language:'ar',offset:127,version:entry.current!.snapshots[0]!},rows).status,'resolved');
  assert.equal(resolveVersionedRowAnchor([],[],{row,language:'ar',offset:128},rows,true).status,'invalid-data');
});

test('duplicate observations and collisions cannot silently select a meaning',()=>{
  const c=loadCorpus(),data=HistoricalVariantGuardsSchema.parse(guard);
  const [id,observations]=Object.entries(data.items)[0]!;
  const duplicate=structuredClone(data);duplicate.items[id]!.push(observations[0]!);
  assert.throws(()=>compileHistoricalVariantGuards(c,duplicate,new Map()),/duplicate historical observation/);
  const obs=observations[0]!;const prior=new Map([[id,[{id:obs.row,historical:[{snapshots:[obs.observed_commit],ar:[],fa:[]}]}]]]);
  const v=compileHistoricalVariantGuards(c,data,prior).get(id)!;
  assert.equal(resolveVersionedRowAnchor([],v,{row:obs.row,language:obs.language,offset:0,version:obs.observed_commit}).status,'invalid-data');
});

test('cached older item with a guard but missing a newer guard-only version fails closed',()=>{
  const c=loadCorpus(),id='amal-aamal-arfh-2',row='r00008',old='0b7c11083dfc10ca0cfc8fc11cc21e2298e5fad6';
  const versions=compileHistoricalVariantGuards(c,guard,compileRowVersionFindings(c,findings)).get(id)!;
  const e=versions.find(x=>x.id===row)!;
  const stale=structuredClone(e);stale.historical=[{snapshots:['a'.repeat(40)],ar:[],fa:[]}];
  assert.equal(resolveVersionedRowAnchor([], [stale], {row,language:'ar',offset:128}, undefined,true,[old]).status,'invalid-data');
  assert.equal(resolveVersionedRowAnchor([], [e], {row,language:'ar',offset:128}, undefined,true,[old]).status,'ambiguous');
});
