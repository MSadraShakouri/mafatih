// agent-6 (acting reviewer of agent-3's items): read-only self-check of a findings file
// against the working tree. It does not judge the findings. It catches my own slips:
//   - a quoted fragment that is not in the item's text at all, or not in the rows the note names;
//   - a row ID that is neither a live row of the item nor a recorded alias;
//   - a joined-row ID that the split record does not give as the alias target of the base row;
//   - a "register target" remark for a row that is not one, and a "not a register target"
//     remark for base rows that have one.
//   node agent-work/agent-6/inherited-agent-4/scripts/verify-findings.mjs FINDINGS [--rows ITEM]
import fs from 'node:fs';
const [file, flag, only] = process.argv.slice(2);
const F = JSON.parse(fs.readFileSync(file, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return ''; const f = `data/texts/${ref.slice(1, 3)}.json`; pools[f] ??= JSON.parse(fs.readFileSync(f, 'utf8')); const p = pools[f]; const v = (p.texts ?? p)[ref]; return typeof v === 'string' ? v : (v?.text ?? ''); };
const register = JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8')).items;
const reused = JSON.parse(fs.readFileSync('agent-work/agent-3/proposals/reused-id-mappings.json', 'utf8')).items;
let bad = 0; const fail = m => { bad++; console.log('  FAIL ' + m); };
for (const [item, x] of Object.entries(F.items)) {
  if (only && item !== only) continue;
  const rows = JSON.parse(fs.readFileSync(`data/items/${item}.json`, 'utf8')).rows.map(r => ({ ...r, A: text(r.ar), P: text(r.fa) }));
  const split = fs.existsSync(`data/row-splits/${item}.json`) ? JSON.parse(fs.readFileSync(`data/row-splits/${item}.json`, 'utf8')) : { rows: [], aliases: [] };
  const group = register[item]?.rows ?? [];
  const guarded = new Set([...group.map(r => r.id), ...(reused[item] ?? []).map(r => r.historical_id)]);
  const targets = new Set(); for (const r of group) for (const s of [...r.ar, ...r.fa]) targets.add(typeof s === 'string' ? s : s.row);
  const alias = (split.aliases ?? []).flatMap(a => [...(a.ar ?? []), ...(a.fa ?? [])].map(t => [a.original.id, t.row]));
  // base row of a live row: its own r-prefix, or for a merged row the prefixes of the aliases that point to it.
  // Base rows of a live row: every base row with a mapping segment that targets it (complete, also for a
  // joined row made of whole base rows), plus the base rows of the aliases that point to it.
  const fromBase = new Map(); for (const e of split.rows ?? []) for (const seg of [...(e.ar ?? []), ...(e.fa ?? [])]) { if (!fromBase.has(seg.row)) fromBase.set(seg.row, new Set()); fromBase.get(seg.row).add(e.original.id.slice(0, 6)); }
  const baseOf = r => [...new Set([...(fromBase.get(r.id) ?? (r.id.startsWith('m') ? [] : [r.id.slice(0, 6)])), ...(r.id.startsWith('m') ? [...alias].filter(([from, to]) => to === r.id && /^r\d{5}/.test(from)).map(([from]) => from.slice(0, 6)) : [])])];
  const live = new Map(rows.map(r => [r.id, r]));
  // A note may name a retired row on purpose; it must then be an alias recorded in the split record.
  const retired = new Set((split.aliases ?? []).map(a => a.original.id));
  if (flag === '--rows') { const c = t => t.length > 96 ? t.slice(0, 46) + ' ⋯ ' + t.slice(-46) : t; console.log('== ' + item); rows.forEach((r, i) => console.log(`${i} ${r.id.startsWith('m') ? r.id.slice(0, 7) + '=' + [...new Set(baseOf(r))].join('+') : r.id.slice(0, 13)} ${r.kind.slice(0, 5)} ${guarded.has(r.id) ? 'G' : ''}${targets.has(r.id) ? 'T' : ''}${r.A ? ' A«' + c(r.A) + '»' : ''}${r.P ? ' F«' + c(r.P) + '»' : ''}`)); continue; }
  console.log(`== ${item} (${x.decision})`);
  const all = rows.map(r => r.A + '\u0001' + r.P).join('\u0002');
  const check = (where, note, key) => {
    for (const q of note.match(/'[^']*[\u0600-\u06FF][^']*'/g) ?? []) for (const frag of q.slice(1, -1).split('…').map(s => s.trim()).filter(s => s.length > 1)) {
      if (!all.includes(frag)) fail(`${where}: fragment not in item: ${frag}`);
      else if (key) { const named = new Set([key.slice(0, 6), ...(note.match(/\br\d{5}\b/g) ?? [])]); if (!rows.some(r => baseOf(r).some(b => named.has(b)) && (r.A.includes(frag) || r.P.includes(frag)))) fail(`${where}: fragment not in the named rows (${[...named].join(',')}): ${frag}`); }
    }
    for (const id of note.match(/\b(?:m[0-9a-f]{24}|r\d{5}-s[0-9a-f]{16})\b/g) ?? []) if (!live.has(id) && !retired.has(id)) fail(`${where}: neither a live row nor a recorded alias: ${id}`);
    for (const m of note.matchAll(/row (r\d{5}-s[0-9a-f]{16}) is a candidate target/g)) if (!targets.has(m[1])) fail(`${where}: not a register target: ${m[1]}`);
    if (key) for (const m of note.matchAll(/row \((m[0-9a-f]{24})\)|\(row (m[0-9a-f]{24}),/g)) { const id = m[1] ?? m[2]; if (!baseOf(live.get(id) ?? { id: 'x' }).includes(key.slice(0, 6))) fail(`${where}: ${id} is not the join of ${key.slice(0, 6)}`); }
    if (key && /neither (?:row )?is guarded or a register target|neither row is guarded or a register target/.test(note)) { const named = new Set([key.slice(0, 6), ...(note.match(/\br\d{5}\b/g) ?? [])]); const hit = rows.filter(r => baseOf(r).some(b => named.has(b)) && (guarded.has(r.id) || targets.has(r.id))); if (hit.length) console.log(`  CHECK ${where}: says no guarded/target row, but ${[...named].join(',')} has ${hit.map(r => r.id + (guarded.has(r.id) ? ' G' : '') + (targets.has(r.id) ? ' T' : '')).join('; ')}`); }
  };
  check('layout', x.layout); for (const [k, v] of Object.entries(x.sources ?? {})) check(k, v.note ?? '', k); for (const [k, v] of Object.entries(x.issues ?? {})) check('issue ' + k, v.note ?? '');
  const tg = rows.filter(r => guarded.has(r.id) || targets.has(r.id)); console.log(`  live guarded/target rows: ${tg.map(r => r.id + (guarded.has(r.id) ? ' G' : '') + (targets.has(r.id) ? ' T' : '')).join('; ') || 'none'}`);
}
console.log(bad ? `RESULT: ${bad} failure(s)` : 'RESULT: no failure'); process.exit(bad ? 1 : 0);
