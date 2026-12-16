// Independently test the actual reader resolver for Agent 6's nine historical
// observations on six previously unguarded IDs. Run on the integrated snapshot:
// node --import tsx agent-work/agent-5/triage/agent-6-open-unguarded-offset-check.mjs
// No source, guard, alias, candidate or review record is changed.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { loadCorpus, text } from '../../../src/corpus.ts';
import { compileRowVersionFindings, rowVersion } from '../../../src/row-version-safety.ts';
import { compileHistoricalVariantGuards } from '../../../src/historical-variant-guards.ts';
import { resolveVersionedRowAnchor } from '../../../web/row-split-anchor.ts';
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const evidence = read('agent-work/agent-6/followup-agent-4/open-points-evidence.json');
const corpus = loadCorpus();
const findings = read('docs/split-assignments/row-version-findings.json');
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const versions = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, findings));
const cases = evidence.history_scan.filter(x => !x.row_id_in_guard_file && !x.row_id_in_register);
assert.equal(cases.length, 9);
for (const c of cases) {
  const old = JSON.parse(execFileSync('git', ['show', `${c.seen_in_commit}:data/items/${c.item}.json`], { encoding: 'utf8' }));
  const frozen = JSON.parse(execFileSync('git', ['show', `${evidence.frozen_base}:data/items/${c.item}.json`], { encoding: 'utf8' }));
  assert.equal(old.rows.find(r => r.id === c.row)?.[c.language], c.old_ref);
  assert.equal(frozen.rows.find(r => r.id === c.row)?.[c.language], c.frozen_ref);
  const oldText = Array.from(corpus.texts.get(c.old_ref));
  const item = corpus.items.get(c.item), split = corpus.rowSplits.get(c.item);
  const redirects = [...(split?.rows ?? []), ...(split?.aliases ?? [])];
  const rows = item.rows.filter(r => r.kind !== 'audio-reciter').map(r => ({ id: r.id,
    ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(c.item, r) }));
  const metadata = versions.get(c.item) ?? [];
  assert.ok(!metadata.some(x => x.id === c.row));
  const counts = { resolved_equal: 0, resolved_other: 0, not_resolved: 0 };
  let first, firstLetter;
  for (let offset = 0; offset < oldText.length; offset++) {
    const result = resolveVersionedRowAnchor(redirects, metadata, { row: c.row, language: c.language, offset }, rows, false);
    if (result.status !== 'resolved') { counts.not_resolved++; continue; }
    const target = rows.find(x => x.id === result.anchor.row);
    const character = target && Array.from(target[result.anchor.language])[result.anchor.offset];
    if (character === oldText[offset]) counts.resolved_equal++;
    else {
      counts.resolved_other++;
      const detail = { offset, old_codepoint: oldText[offset].codePointAt(0).toString(16),
        target: result.anchor, target_codepoint: character?.codePointAt(0).toString(16) ?? null };
      first ??= detail;
      if (/\p{L}/u.test(oldText[offset]) && character && /\p{L}/u.test(character)) firstLetter ??= detail;
    }
  }
  const oldVersion = resolveVersionedRowAnchor(redirects, metadata,
    { row: c.row, language: c.language, offset: 0, version: c.seen_in_commit }, rows, false);
  assert.equal(oldVersion.status, 'unknown-version');
  console.log(JSON.stringify({ item: c.item, row: c.row, language: c.language, observed_commit: c.seen_in_commit,
    old_ref: c.old_ref, frozen_ref: c.frozen_ref, old_length: oldText.length, ...counts, first_other: first ?? null,
    first_other_letter: firstLetter ?? null, explicit_old_version: oldVersion.status }));
}
