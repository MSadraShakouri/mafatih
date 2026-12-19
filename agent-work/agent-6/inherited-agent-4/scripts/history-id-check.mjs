// agent-6 (acting reviewer of agent-3's items): read-only check that does NOT rely on the
// provisional register. For each row ID that is live in PREV and no longer live in NEW, it
// looks at every commit reachable from any fetched ref that touched the item file, and
// collects the texts this ID has named (the pair of content-hashed text refs, Arabic and
// Persian). An ID with more than one meaning in history is version-ambiguous: it must not be
// retired into an ordinary alias. Exit 1 when such an ID was retired.
//   node agent-work/agent-6/inherited-agent-4/scripts/history-id-check.mjs PREV NEW ITEM...
import { execFileSync } from 'node:child_process';
const [PREV, NEW, ...items] = process.argv.slice(2);
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const rowsAt = (c, item) => { try { return JSON.parse(git('show', `${c}:data/items/${item}.json`)).rows; } catch { return null; } };
let hits = 0, retiredTotal = 0, commitsTotal = 0;
for (const item of items) {
  const prev = rowsAt(PREV, item), now = new Set(rowsAt(NEW, item).map(r => r.id));
  const retired = prev.filter(r => !now.has(r.id)); retiredTotal += retired.length;
  const commits = git('log', '--all', '--format=%H', '--', `data/items/${item}.json`).trim().split('\n').filter(Boolean); commitsTotal += commits.length;
  const meanings = new Map(retired.map(r => [r.id, new Map()]));
  for (const c of commits) { const rows = rowsAt(c, item); if (!rows) continue; for (const r of rows) { const m = meanings.get(r.id); if (!m) continue; const key = `${r.ar ?? '-'}|${r.fa ?? '-'}`; if (!m.has(key)) m.set(key, []); m.get(key).push(c.slice(0, 8)); } }
  const bad = retired.filter(r => meanings.get(r.id).size > 1); hits += bad.length;
  console.log(`${item}: ${retired.length} retired IDs; ${commits.length} commits in history; retired IDs with more than one meaning: ${bad.length}`);
  for (const r of bad) { console.log(`  HIT ${item}/${r.id}`); for (const [k, cs] of meanings.get(r.id)) console.log(`    ${k}  in ${cs.length} commits (for example ${cs.at(-1)}, ${cs[0]})`); }
}
console.log(`TOTAL: ${items.length} items, ${retiredTotal} retired IDs, ${commitsTotal} item-file commits read, ${hits} retired version-ambiguous IDs`);
process.exit(hits ? 1 : 0);
