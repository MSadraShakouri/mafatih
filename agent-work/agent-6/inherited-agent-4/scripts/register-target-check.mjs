// agent-6 (acting reviewer of agent-3's items): read-only. Did a successor touch a guarded row
// or a register TARGET? check-guarded-ids.mjs looks at the register's historical IDs and the
// 23 reused IDs; this script adds the rows that the provisional register points old links to.
// For every ITEM it takes, at PREV, the live rows that are
//   G  a row of docs/split-assignments/row-version-findings.json or one of the 23 reused IDs,
//   T  a candidate target of a register row,
// and requires each of them to be live at NEW with the same text refs and kind (byte-identical row).
// It also reports the register binding of the item at PREV and NEW (bound / stale).
// Exit 1 when a guarded or target row was retired or changed.
//   node agent-work/agent-6/inherited-agent-4/scripts/register-target-check.mjs PREV NEW ITEM...
import fs from 'node:fs'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const [prev, next, ...items] = process.argv.slice(2);
const raw = (c, p) => { try { return execFileSync('git', ['show', `${c}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return null; } };
const register = JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8')).items;
const reused = JSON.parse(fs.readFileSync('agent-work/agent-3/proposals/reused-id-mappings.json', 'utf8')).items;
// Same binding as itemVersionBinding in src/row-version-safety.ts: sha256 of JSON.stringify([item, split ?? null]).
const binding = (c, item) => { const i = raw(c, `data/items/${item}.json`), s = raw(c, `data/row-splits/${item}.json`); return crypto.createHash('sha256').update(JSON.stringify([JSON.parse(i), s ? JSON.parse(s) : null])).digest('hex'); };
let hits = 0, total = 0;
for (const item of items) {
  const a = JSON.parse(raw(prev, `data/items/${item}.json`)).rows, b = new Map(JSON.parse(raw(next, `data/items/${item}.json`)).rows.map(r => [r.id, r]));
  const group = register[item]?.rows ?? [];
  const guarded = new Set([...group.map(r => r.id), ...(reused[item] ?? []).map(r => r.historical_id)]);
  const targets = new Set(); for (const r of group) for (const s of [...r.ar, ...r.fa]) targets.add(typeof s === 'string' ? s : s.row);
  const watched = a.filter(r => guarded.has(r.id) || targets.has(r.id)); total += watched.length;
  const bad = watched.filter(r => JSON.stringify(b.get(r.id)) !== JSON.stringify(r));
  const state = c => !register[item] ? 'no register rows' : binding(c, item) === register[item].target_sha256 ? 'bound' : 'stale';
  console.log(`${item}: guarded or target rows live at PREV ${watched.length}; retired or changed at NEW ${bad.length}; register binding ${state(prev)} -> ${state(next)}`);
  for (const r of bad) { hits++; console.log(`  HIT ${r.id} ${guarded.has(r.id) ? 'G' : ''}${targets.has(r.id) ? 'T' : ''} ${b.has(r.id) ? 'changed' : 'retired'}`); }
}
console.log(`RESULT: ${items.length} items, ${total} guarded or target rows, ${hits} retired or changed`); process.exit(hits ? 1 : 0);
