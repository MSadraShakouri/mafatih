// agent-6, acting reviewer for agent-3's items (agent-4 no longer exists).
// Writes the substantive findings of pending-12-findings.json into the 12
// review records under agent-work/agent-4/reviews/ that agent-4 left with a
// structural-only note. It changes decisions and notes only: hashes, the
// bound author commit, the `reviewer` field (the role named in
// docs/split-assignments/assignments.json) and all other records stay as they are.
//   node agent-work/agent-6/inherited-agent-4/scripts/write-pending-reviews.mjs [--write]
import fs from 'node:fs';
const write = process.argv.includes('--write');
const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const findings = json('agent-work/agent-6/inherited-agent-4/pending-12-findings.json').items;
const DEFAULT_RESULT = '680317220f161994082132d8fb9aeb8dcc4d48e1';
const TAIL = 'Reviewed by agent-6, acting for agent-4, which no longer exists. This is an independent agent assessment, not human, scholarly, medical, translation or rights approval.';
const D = new Set(['accept', 'revise', 'uncertain']);
let total = 0;
for (const [item, f] of Object.entries(findings)) {
  const file = `agent-work/agent-4/reviews/${item}.json`; const rec = json(file); const result = f.result ?? DEFAULT_RESULT;
  if (rec.author_commit !== result) throw new Error(`${item}: record is bound to ${rec.author_commit}, findings name ${result}`);
  if (rec.author !== 'agent-3') throw new Error(`${item}: not an agent-3 item`);
  const keys = new Set(rec.semantic_review.sources.map(s => `${s.row}/${s.language}`));
  for (const k of Object.keys(f.sources)) if (!keys.has(k)) throw new Error(`${item}: no source ${k}`);
  let revise = 0;
  for (const s of rec.semantic_review.sources) {
    const o = f.sources[`${s.row}/${s.language}`] ?? {};
    s.split = o.split ?? 'accept'; s.kind = o.kind ?? 'accept';
    if (!D.has(s.split) || !D.has(s.kind)) throw new Error(`${item}: bad decision`);
    if (s.split !== 'accept' || s.kind !== 'accept') revise++;
    s.note = `Content review at ${result}, ${s.row}/${s.language}: ${o.note ?? f.default}`;
  }
  if ((f.decision === 'revise') !== (revise > 0)) throw new Error(`${item}: decision ${f.decision} but ${revise} source findings`);
  for (const issue of rec.semantic_review.issues) {
    if (!f.issue) throw new Error(`${item}: record has issues but findings have no issue note`);
    issue.decision = 'addressed'; issue.note = `Content review at ${result}, issue ${issue.index}: ${f.issue}`;
  }
  rec.layout.decision = f.decision;
  rec.layout.note = `Content review of exact snapshot ${result}: ${f.layout} ${TAIL}`;
  if (write) fs.writeFileSync(file, JSON.stringify(rec, null, 2) + '\n');
  console.log(`${item}: ${f.decision}, ${revise} of ${rec.semantic_review.sources.length} sources with a finding, ${rec.semantic_review.issues.length} issues`);
  total++;
}
console.log(`${total} records ${write ? 'written' : 'checked (dry run)'}`);
