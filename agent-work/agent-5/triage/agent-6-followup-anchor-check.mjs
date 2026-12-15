// Read-only resolver reproduction. Run with cwd at the exact d2f134a9 checkout:
// node --import tsx /path/to/agent-6-followup-anchor-check.mjs
// This observes the snapshot's own resolver; it does not approve a migration.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const imp = p => import(pathToFileURL(path.resolve(p)).href);
const { loadCorpus, text } = await imp('src/corpus.ts');
const { compileRowVersionFindings, itemVersionBinding, rowVersion } = await imp('src/row-version-safety.ts');
const { compileHistoricalVariantGuards } = await imp('src/historical-variant-guards.ts');
const { resolveVersionedRowAnchor, resolveLegacyRowAnchor } = await imp('web/row-split-anchor.ts');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const corpus = loadCorpus();
const findings = read('docs/split-assignments/row-version-findings.json');
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const versions = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, findings));
for (const [id, row, language, offsets] of [
  ['item-asharh-6', 'r00002-s33d1515313a177c7', 'fa', [0, 50, 51, 52]],
  ['dua-yamn-thl-hady', 'r00002-sb4c2bfb77eb89124', 'ar', [0]],
]) {
  const item = corpus.items.get(id), split = corpus.rowSplits.get(id);
  const redirects = [...split.rows, ...(split.aliases ?? [])];
  const rows = item.rows.filter(r => r.kind !== 'audio-reciter').map(r => ({
    id: r.id, ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(id, r),
  }));
  const candidate = findings.items[id].rows.find(r => r.id === row);
  assert.equal(itemVersionBinding(item, split) === findings.items[id].target_sha256, false);
  for (const offset of offsets) {
    const a = { row, language, offset };
    const legacy = resolveLegacyRowAnchor(redirects, a);
    const unversioned = resolveVersionedRowAnchor(redirects, versions.get(id), a, rows, true);
    const historical = resolveVersionedRowAnchor(redirects, versions.get(id), { ...a, version: candidate.snapshots[0] }, rows, true);
    const missing = resolveVersionedRowAnchor(redirects, [], a, rows, true);
    assert.equal(unversioned.status, 'ambiguous');
    assert.equal(historical.status, 'unavailable');
    assert.equal(missing.status, 'invalid-data');
    console.log(JSON.stringify({ id, row, language, offset, bound: false, legacy, unversioned: unversioned.status,
      historical: historical.status, missingMetadata: missing.status }));
  }
}
