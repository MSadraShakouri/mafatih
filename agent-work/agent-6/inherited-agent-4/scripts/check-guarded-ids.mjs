// agent-6 (acting reviewer of agent-3's items): read-only check of retired row IDs
// against the recorded historical-identity guards. Everything is read from Git objects
// except the pinned register and proposal files of the working tree.
//   node agent-work/agent-6/inherited-agent-4/scripts/check-guarded-ids.mjs PREV NEW [ITEM...]
// For every item whose data/items file differs between PREV and NEW it lists the row IDs
// that were live in PREV and are not live in NEW ("retired"), and says for each whether it is
//   - a row of the pinned provisional register docs/split-assignments/row-version-findings.json,
//   - one of agent-3's 23 reused IDs (agent-work/agent-3/proposals/reused-id-mappings.json),
// and whether the item has entries in the register at all. It also lists guarded IDs of the
// changed items that are still live, with a check that their text refs and kind are unchanged.
// A hit means: the join must not be accepted as it is. Nothing is repaired here.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const [PREV, NEW, ...only] = process.argv.slice(2);
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (c, p) => JSON.parse(git('show', `${c}:${p}`));
const register = JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8'));
const reused = JSON.parse(fs.readFileSync('agent-work/agent-3/proposals/reused-id-mappings.json', 'utf8'));
const reg = new Map(Object.entries(register.items).map(([i, g]) => [i, new Set(g.rows.map(r => r.id))]));
const r23 = new Map(Object.entries(reused.items).map(([i, v]) => [i, new Set(v.map(e => e.historical_id))]));
const items = only.length ? only : git('diff', '--name-only', PREV, NEW, '--', 'data/items').trim().split('\n').filter(Boolean).map(p => p.replace(/^data\/items\/|\.json$/g, ''));
let hits = 0, retiredTotal = 0, guardedLive = 0, guardedLiveChanged = 0;
for (const item of items) {
  const a = show(PREV, `data/items/${item}.json`), b = show(NEW, `data/items/${item}.json`);
  const now = new Map(b.rows.map(r => [r.id, r]));
  const retired = a.rows.filter(r => !now.has(r.id)); retiredTotal += retired.length;
  const guards = new Set([...(reg.get(item) ?? []), ...(r23.get(item) ?? [])]);
  const bad = retired.filter(r => guards.has(r.id));
  const stillLive = a.rows.filter(r => now.has(r.id) && guards.has(r.id));
  const changed = stillLive.filter(r => { const n = now.get(r.id); return n.ar !== r.ar || n.fa !== r.fa || n.kind !== r.kind; });
  guardedLive += stillLive.length; guardedLiveChanged += changed.length; hits += bad.length;
  console.log(`${item}: retired ${retired.length}; register rows for item ${reg.get(item)?.size ?? 0}; of the 23: ${r23.get(item)?.size ?? 0}; guarded and still live ${stillLive.length}${changed.length ? ` (CHANGED: ${changed.map(r => r.id).join(', ')})` : ''}`);
  for (const r of bad) console.log(`  HIT retired guarded ID ${item}/${r.id}  [register: ${reg.get(item)?.has(r.id) ? 'yes' : 'no'}; one of the 23: ${r23.get(item)?.has(r.id) ? 'yes' : 'no'}]`);
}
console.log(`RESULT: ${items.length} items, ${retiredTotal} retired IDs, ${hits} retired guarded ID(s), ${guardedLive} guarded IDs still live, ${guardedLiveChanged} of them changed`);
process.exitCode = hits || guardedLiveChanged ? 1 : 0;
