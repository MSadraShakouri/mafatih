// agent-6: read-only check of the nine added guard observations (six row IDs)
// with the real reader resolver. Based on agent-5's
// agent-work/agent-5/triage/agent-6-open-unguarded-offset-check.mjs, which
// showed that these IDs resolved without a warning before the guards.
//
//   node --import tsx agent-work/agent-6/followup-agent-4/scripts/check-six-guards.mjs
//
// For every code-point offset of every old text it requires:
//   - a link without a version is NOT resolved (the reader warns), and
//   - a link that names the old commit is 'unavailable' (no target is guessed), and
//   - a link that names the current row version still resolves.
// It changes nothing.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { loadCorpus, text } from '../../../../src/corpus.ts';
import { compileRowVersionFindings, rowVersion } from '../../../../src/row-version-safety.ts';
import { compileHistoricalVariantGuards } from '../../../../src/historical-variant-guards.ts';
import { resolveVersionedRowAnchor } from '../../../../web/row-split-anchor.ts';

const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const corpus = loadCorpus();
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const findings = read('docs/split-assignments/row-version-findings.json');
const versions = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, findings));
const added = ['amal-adab-srmh-kshydn', 'namaz-taqyb-sbh-nql'];
const out = []; let offsets = 0;
for (const id of added) {
  const item = corpus.items.get(id), split = corpus.rowSplits.get(id);
  const redirects = [...(split?.rows ?? []), ...(split?.aliases ?? [])];
  const rows = item.rows.filter(r => r.kind !== 'audio-reciter').map(r => ({ id: r.id,
    ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(id, r) }));
  const metadata = versions.get(id) ?? [];
  for (const obs of guards.items[id]) {
    const shard = JSON.parse(execFileSync('git', ['show',
      `${obs.observed_commit}:data/texts/${obs.observed_text_ref.slice(1, 3)}.json`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
    const old = Array.from(shard[obs.observed_text_ref]);
    assert.equal(old.length, obs.source_length);
    const entry = metadata.find(e => e.id === obs.row);
    assert.ok(entry, `${id}/${obs.row}: no guard entry`);
    const counts = {};
    for (let offset = 0; offset < old.length; offset++) {
      const plain = resolveVersionedRowAnchor(redirects, metadata, { row: obs.row, language: obs.language, offset }, rows, true,
        [obs.observed_commit]);
      assert.notEqual(plain.status, 'resolved', `${id}/${obs.row}/${obs.language}@${offset}: opened without a warning`);
      counts[plain.status] = (counts[plain.status] ?? 0) + 1;
      const named = resolveVersionedRowAnchor(redirects, metadata,
        { row: obs.row, language: obs.language, offset, version: obs.observed_commit }, rows, true, [obs.observed_commit]);
      assert.equal(named.status, 'unavailable', `${id}/${obs.row}/${obs.language}@${offset}: old version got ${named.status}`);
      offsets++;
    }
    const now = entry.current && resolveVersionedRowAnchor(redirects, metadata,
      { row: obs.row, language: obs.language, offset: 0, version: entry.current.snapshots[0] }, rows, true, [obs.observed_commit]);
    assert.equal(now?.status, 'resolved', `${id}/${obs.row}/${obs.language}: current version does not open`);
    out.push({ item: id, row: obs.row, language: obs.language, observed_commit: obs.observed_commit,
      old_length: old.length, unversioned: counts, old_version: 'unavailable', current_version: now.status });
  }
}
assert.equal(out.length, 9);
for (const line of out) console.log(JSON.stringify(line));
console.error(JSON.stringify({ observations: out.length, offsets_checked: offsets, opened_without_warning: 0 }));
