// agent-6 (acting reviewer of agent-3's items): read-only counts from the review records.
//   node agent-work/agent-6/inherited-agent-4/scripts/summarize-reviews.mjs [FINDINGS]
// With FINDINGS: one markdown table row per item named there. Always: totals over all records.
import fs from 'node:fs';
const dir = 'agent-work/agent-4/reviews', file = process.argv[2];
const read = item => JSON.parse(fs.readFileSync(`${dir}/${item}.json`, 'utf8'));
const count = r => { const s = r.semantic_review.sources, bad = d => s.filter(x => x.split === d || x.kind === d).length; return { layout: r.layout.decision, total: s.length, revise: bad('revise'), uncertain: bad('uncertain'), issues: (r.semantic_review.issues ?? []).map(i => i.decision) }; };
if (file) { console.log('| Item | Decision | Source fields | With a finding | On hold | Recorded history issues |\n|---|---|---|---|---|---|'); for (const item of Object.keys(JSON.parse(fs.readFileSync(file, 'utf8')).items)) { const c = count(read(item)); console.log(`| \`${item}\` | ${c.layout} | ${c.total} | ${c.revise} | ${c.uncertain} | ${c.issues.length ? c.issues.length + ' ' + [...new Set(c.issues)].join('/') : '0'} |`); } }
const all = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => read(f.slice(0, -5))), tally = {}, bound = {};
for (const r of all) { const d = r.layout.decision; tally[d] = (tally[d] ?? 0) + 1; const c = r.author_commit.slice(0, 8); bound[c] = (bound[c] ?? 0) + 1; }
console.log(`\nall ${all.length} records: ${JSON.stringify(tally)}; bound to ${JSON.stringify(bound)}`);
