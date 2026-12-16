// Test the snapshot's actual reader resolution for all 66 stale candidates.
// Read-only: does not refresh a binding or authorize a candidate.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadCorpus, text } from '../../../src/corpus.ts';
import { compileRowVersionFindings, itemVersionBinding, rowVersion } from '../../../src/row-version-safety.ts';
import { compileHistoricalVariantGuards } from '../../../src/historical-variant-guards.ts';
import { resolveVersionedRowAnchor } from '../../../web/row-split-anchor.ts';
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const corpus = loadCorpus(), findings = read('docs/split-assignments/row-version-findings.json');
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const versions = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, findings));
for (const [id, expected] of [['amal-aamal-hrm-hsyn',5],['amal-slvat-shaban',17],['namaz-ayza-hajt-sndhay',1],['dua-yamn-thl-hady',26],['item-asharh-6',17]]) {
  const item = corpus.items.get(id), split = corpus.rowSplits.get(id), group = findings.items[id];
  assert.equal(group.rows.length, expected);
  assert.notEqual(itemVersionBinding(item, split), group.target_sha256);
  const redirects = [...split.rows, ...(split.aliases ?? [])];
  const rows = item.rows.filter(r => r.kind !== 'audio-reciter').map(r => ({id:r.id,ar:text(corpus,r.ar),fa:text(corpus,r.fa),version:rowVersion(id,r)}));
  const statuses = {};
  for (const c of group.rows) {
    const language = c.ar.length ? 'ar' : 'fa';
    for (const snapshot of c.snapshots) {
      const result = resolveVersionedRowAnchor(redirects, versions.get(id), {row:c.id,language,offset:0,version:snapshot}, rows, true);
      statuses[result.status] = (statuses[result.status] ?? 0) + 1;
      assert.ok(['unavailable','invalid-data'].includes(result.status), `${id}/${c.id}/${snapshot}: ${result.status}`);
    }
  }
  console.log(JSON.stringify({item:id,stale_candidates:expected,historical_version_results:statuses}));
}
