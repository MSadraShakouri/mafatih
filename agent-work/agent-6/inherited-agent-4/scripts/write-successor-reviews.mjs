// agent-6, acting reviewer for agent-3's items (agent-4 no longer exists).
// Writes new review records for the items of a partial author successor.
// The hashes come from the pinned library template (successor-template.ts) for the
// exact author commit; decisions and notes come from the findings file. A record is
// only written when every source and every proposed space has a decision.
// Other records are not touched.
// Findings may also carry `issues: {"INDEX": {decision, note}}` for the plan's recorded history issues.
//   node agent-work/agent-6/inherited-agent-4/scripts/write-successor-reviews.mjs FINDINGS [--write]
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const [file, ...rest] = process.argv.slice(2); const write = rest.includes('--write');
const f = JSON.parse(fs.readFileSync(file, 'utf8'));
const TAIL = 'Reviewed by agent-6, acting for agent-4, which no longer exists. This is an independent agent assessment, not human, scholarly, medical, translation or rights approval.';
const D = new Set(['accept', 'revise', 'uncertain']);
for (const [item, x] of Object.entries(f.items)) {
  const rec = JSON.parse(execFileSync('npx', ['tsx', 'agent-work/agent-6/inherited-agent-4/scripts/successor-template.ts', f.base, f.result, item], { encoding: 'utf8', maxBuffer: 1 << 28 }));
  if (rec.author !== 'agent-3' || rec.reviewer !== 'agent-4' || rec.author_commit !== f.result) throw new Error(`${item}: wrong binding`);
  const keys = new Set(rec.semantic_review.sources.map(s => `${s.row}/${s.language}`));
  for (const k of Object.keys(x.sources)) if (!keys.has(k)) throw new Error(`${item}: no source ${k}`);
  let open = 0;
  for (const s of rec.semantic_review.sources) {
    const o = x.sources[`${s.row}/${s.language}`] ?? {};
    s.split = o.split ?? 'accept'; s.kind = o.kind ?? 'accept';
    if (!D.has(s.split) || !D.has(s.kind)) throw new Error(`${item}: bad decision`);
    if (s.split !== 'accept' || s.kind !== 'accept') open++;
    s.note = `Content review at ${f.result}, ${s.row}/${s.language}: ${o.note ?? x.default}`;
  }
  if (rec.semantic_review.punctuation.length) throw new Error(`${item}: template has punctuation entries that the findings do not cover`);
  // Recorded history issues of the plan (earlier line-break joins, marker moves): each needs its own decision and note.
  const issueKeys = new Set(Object.keys(x.issues ?? {}));
  for (const issue of rec.semantic_review.issues) {
    const o = x.issues?.[String(issue.index)];
    if (!o || !['addressed', 'escalate'].includes(o.decision) || !o.note?.trim()) throw new Error(`${item}: no decision for recorded issue ${issue.index}`);
    issue.decision = o.decision; issue.note = `Content review at ${f.result}, issue ${issue.index}: ${o.note}`; issueKeys.delete(String(issue.index));
    if (o.decision !== 'addressed') open++;
  }
  if (issueKeys.size) throw new Error(`${item}: issue decisions without an issue: ${[...issueKeys].join(', ')}`);
  if ((x.decision === 'revise') !== (open > 0)) throw new Error(`${item}: decision ${x.decision} but ${open} source findings`);
  const spaces = rec.spacing_review ?? []; const given = new Set(Object.keys(x.spacing ?? {}));
  for (const s of spaces) {
    const k = `${s.row}/${s.language}/${s.target_start}`, o = x.spacing?.[k];
    if (!o || !D.has(o.decision) || !o.note?.trim()) throw new Error(`${item}: no separate decision for the space ${k}`);
    if (s.value !== ' ') throw new Error(`${item}: insertion ${k} is not one U+0020`);
    s.decision = o.decision; s.note = `Spacing review at ${f.result}: ${o.note} ${TAIL}`; given.delete(k);
  }
  if (given.size) throw new Error(`${item}: spacing decisions without an insertion: ${[...given].join(', ')}`);
  rec.layout.decision = x.decision;
  rec.layout.note = `Content review of exact snapshot ${f.result}: ${x.layout} ${TAIL}`;
  const out = `agent-work/agent-4/reviews/${item}.json`;
  const old = JSON.parse(fs.readFileSync(out, 'utf8'));
  if (JSON.stringify(Object.keys(old).filter(k => k !== 'spacing_review')) !== JSON.stringify(Object.keys(rec).filter(k => k !== 'spacing_review'))) throw new Error(`${item}: record shape differs from the earlier record`);
  if (write) fs.writeFileSync(out, JSON.stringify(rec, null, 2) + '\n');
  console.log(`${item}: layout ${x.decision}; ${open} of ${rec.semantic_review.sources.length} sources with a finding; spaces ${spaces.map(s => `${s.language}@${s.target_start}=${s.decision}`).join(', ') || 'none'}; was bound to ${old.author_commit.slice(0, 8)} (${old.layout.decision})`);
}
console.log(write ? 'records written' : 'dry run, nothing written');
