// agent-6 (acting reviewer of agent-3's items): read-only. For ITEM at COMMIT, list the live
// rows that a join or cut must not retire without the coordinator's decision:
//   G  the row ID is a guarded ID: a row of docs/split-assignments/row-version-findings.json
//      or one of the 23 reused IDs (agent-work/agent-3/proposals/reused-id-mappings.json);
//   T  the row is a candidate target of a register row (the register points old links to it).
// Use it before asking an author for a join.
//   node agent-work/agent-6/inherited-agent-4/scripts/guarded-rows.mjs COMMIT ITEM...
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const [commit, ...items] = process.argv.slice(2);
const show = p => JSON.parse(execFileSync('git', ['show', `${commit}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const register = JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8')).items;
const reused = JSON.parse(fs.readFileSync('agent-work/agent-3/proposals/reused-id-mappings.json', 'utf8')).items;
for (const item of items) {
  const rows = show(`data/items/${item}.json`).rows, group = register[item]?.rows ?? [];
  const guarded = new Set([...group.map(r => r.id), ...(reused[item] ?? []).map(r => r.historical_id)]);
  const targets = new Map();
  for (const r of group) for (const s of [...r.ar, ...r.fa]) { const id = typeof s === 'string' ? s : s.row; if (!targets.has(id)) targets.set(id, new Set()); targets.get(id).add(r.id); }
  const live = new Set(rows.map(r => r.id));
  console.log(`== ${item} at ${commit.slice(0, 8)}: ${rows.length} rows; register rows ${group.length}; reused IDs ${(reused[item] ?? []).length}`);
  rows.forEach((r, i) => { const g = guarded.has(r.id), t = targets.get(r.id); if (g || t) console.log(`  ${i} ${r.id} ${g ? 'G' : '-'}${t ? 'T' : '-'}${t ? ' target of ' + [...t].join(', ') : ''}`); });
  const gone = [...guarded].filter(id => !live.has(id)); const lost = [...targets.keys()].filter(id => !live.has(id));
  console.log(`  guarded IDs not live: ${gone.length}; register targets not live: ${lost.length}${lost.length ? ' (' + lost.join(', ') + ')' : ''}`);
}
