// Independent, read-only check of Agent 6's six-row guard fix.
// Run with cwd at the reviewed snapshot, after fetching complete Git history:
// node --import tsx /path/to/agent-6-six-guards-independent-check.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
const imp = p => import(pathToFileURL(path.resolve(p)).href);
const { loadCorpus, text } = await imp('src/corpus.ts');
const { compileRowVersionFindings, rowVersion } = await imp('src/row-version-safety.ts');
const { compileHistoricalVariantGuards } = await imp('src/historical-variant-guards.ts');
const { resolveVersionedRowAnchor } = await imp('web/row-split-anchor.ts');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const history = read('agent-work/agent-6/followup-agent-4/open-points-evidence.json');
const oldCases = history.history_scan.filter(v => !v.row_id_in_guard_file && !v.row_id_in_register);
assert.equal(oldCases.length, 9);
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const findings = read('docs/split-assignments/row-version-findings.json');
const corpus = loadCorpus();
const compiled = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, findings));
let offsets = 0;
for (const c of oldCases) {
  const observed = JSON.parse(execFileSync('git',['show',`${c.seen_in_commit}:data/items/${c.item}.json`],{encoding:'utf8'}));
  assert.equal(observed.rows.find(r=>r.id===c.row)?.[c.language], c.old_ref);
  const ref = corpus.texts.get(c.old_ref);
  assert.equal(typeof ref,'string');
  const all = guards.items[c.item].filter(o=>o.row===c.row);
  assert.ok(all.some(o=>o.language===c.language&&o.observed_commit===c.seen_in_commit&&o.observed_text_ref===c.old_ref&&o.source_length===Array.from(ref).length));
  // These are the labels that the Vite-config guard index supplies for this ID.
  const required = [...new Set(all.map(o=>o.observed_commit))];
  const item = corpus.items.get(c.item), split = corpus.rowSplits.get(c.item);
  const redirects = [...(split?.rows??[]),...(split?.aliases??[])];
  const rows = item.rows.filter(r=>r.kind!=='audio-reciter').map(r=>({id:r.id,ar:text(corpus,r.ar),fa:text(corpus,r.fa),version:rowVersion(c.item,r)}));
  const metadata = compiled.get(c.item) ?? [], entry = metadata.find(e=>e.id===c.row);
  assert.ok(entry?.current);
  const counts = {};
  for (let offset=0;offset<Array.from(ref).length;offset++) {
    const a={row:c.row,language:c.language,offset};
    const plain=resolveVersionedRowAnchor(redirects,metadata,a,rows,true,required);
    const old=resolveVersionedRowAnchor(redirects,metadata,{...a,version:c.seen_in_commit},rows,true,required);
    assert.equal(plain.status,'ambiguous',`${c.item}/${c.row}@${offset}`);
    assert.equal(old.status,'unavailable',`${c.item}/${c.row}@${offset}`);
    counts[plain.status]=(counts[plain.status]??0)+1; offsets++;
  }
  const start={row:c.row,language:c.language,offset:0};
  const current=resolveVersionedRowAnchor(redirects,metadata,{...start,version:entry.current.snapshots[0]},rows,true,required);
  const missing=resolveVersionedRowAnchor(redirects,[],start,rows,true,required);
  assert.equal(current.status,'resolved'); assert.equal(missing.status,'invalid-data');
  if (required.length>1) {
    const partial=structuredClone(metadata), e=partial.find(x=>x.id===c.row);
    e.historical=e.historical.filter(x=>!x.snapshots.includes(required[1]));
    assert.equal(resolveVersionedRowAnchor(redirects,partial,start,rows,true,required).status,'invalid-data');
  }
  console.log(JSON.stringify({item:c.item,row:c.row,language:c.language,commit:c.seen_in_commit,
    offsets:Array.from(ref).length,unversioned:counts,old:'unavailable',current_start:current.status,missing:'invalid-data'}));
}
assert.equal(offsets,3348); console.error(JSON.stringify({observations:oldCases.length,offsets,unguarded:0}));
