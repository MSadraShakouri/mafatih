// agent-6 (acting reviewer of agent-3's items): read-only, independent checks of
// an author successor snapshot. Everything is read from Git objects.
//   node agent-work/agent-6/inherited-agent-4/scripts/check-successor.mjs BASE PREV NEW ITEM...
// For every ITEM it checks, without the round tools:
//  1. every base field is tiled exactly once by the mapping segments of the NEW
//     row-splits record and each segment equals the NEW row text at its target;
//  2. every NEW row field is tiled exactly once by segments plus recorded insertions,
//     and each insertion is one U+0020 with non-space neighbours;
//  3. every row ID that was live in PREV is live in NEW, or is a base ID with a
//     mapping, or is an alias whose segments reproduce the PREV text of that row;
//  4. every alias in PREV is still an alias in NEW with the same original;
//  5. a changed plan is reported with its exact difference; pool shards keep all PREV keys/values.
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
const [BASE, PREV, NEW, ...items] = process.argv.slice(2);
const raw = (c, p) => execFileSync('git', ['show', `${c}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
const cache = new Map(); const show = (c, p) => { const k = c + ':' + p; if (!cache.has(k)) cache.set(k, JSON.parse(raw(c, p))); return cache.get(k); };
const text = (c, ref) => ref == null ? null : show(c, `data/texts/${ref.slice(1, 3)}.json`)[ref];
const cp = s => Array.from(s ?? '');
let bad = 0; const fail = m => { bad++; console.log('  FAIL ' + m); };
const report = {};
for (const item of items) {
  console.log(`== ${item}`);
  const base = show(BASE, `data/items/${item}.json`), prev = show(PREV, `data/items/${item}.json`), now = show(NEW, `data/items/${item}.json`);
  const rec = show(NEW, `data/row-splits/${item}.json`), prevRec = show(PREV, `data/row-splits/${item}.json`);
  // Offsets: detect unit (UTF-16 or code points) by total length of the first non-BMP-free field; these texts have no astral chars, so both agree.
  const nowText = new Map(now.rows.map(r => [r.id, { ar: text(NEW, r.ar), fa: text(NEW, r.fa), kind: r.kind }]));
  const cover = new Map(); // row|lang -> array of [start,end,what]
  const mark = (row, lang, s, e, what) => { const k = row + '|' + lang; if (!cover.has(k)) cover.set(k, []); cover.get(k).push([s, e, what]); };
  let segs = 0;
  for (const b of base.rows) {
    const e = rec.rows.find(x => x.original.id === b.id);
    if (!e) { // untouched base row: must be live and identical
      const n = now.rows.find(r => r.id === b.id);
      if (!n || n.ar !== b.ar || n.fa !== b.fa) fail(`base row ${b.id} has no mapping and is not unchanged`);
      else { if (b.ar) mark(b.id, 'ar', 0, text(BASE, b.ar).length, 'identity'); if (b.fa) mark(b.id, 'fa', 0, text(BASE, b.fa).length, 'identity'); }
      continue;
    }
    if (e.original.ar !== b.ar || e.original.fa !== b.fa) fail(`${b.id}: mapping original differs from base`);
    for (const lang of ['ar', 'fa']) {
      const src = text(BASE, b[lang]); const list = [...(e[lang] ?? [])].sort((x, y) => x.start - y.start);
      if (src == null) { if (list.length) fail(`${b.id}/${lang}: segments for an empty field`); continue; }
      let pos = 0;
      for (const s of list) {
        segs++;
        if (s.start !== pos) fail(`${b.id}/${lang}: gap or overlap at ${pos} (segment starts ${s.start})`);
        pos = s.end; const t = nowText.get(s.row)?.[s.language];
        if (t == null) { fail(`${b.id}/${lang}: target ${s.row}/${s.language} missing`); continue; }
        if (t.slice(s.target_start, s.target_start + (s.end - s.start)) !== src.slice(s.start, s.end)) fail(`${b.id}/${lang}: text differs at [${s.start},${s.end})`);
        mark(s.row, s.language, s.target_start, s.target_start + (s.end - s.start), `${b.id}/${lang}`);
      }
      if (pos !== src.length) fail(`${b.id}/${lang}: base field not fully covered (${pos} of ${src.length})`);
    }
  }
  const ins = rec.insertions ?? [];
  for (const i of ins) {
    const t = nowText.get(i.row)?.[i.language];
    const ok = i.value === ' ' && t && t[i.target_start] === ' ' && !/\s/.test(t[i.target_start - 1]) && !/\s/.test(t[i.target_start + 1]);
    if (!ok) fail(`insertion ${i.row}/${i.language}@${i.target_start} is not a single U+0020 between non-space characters`);
    mark(i.row, i.language, i.target_start, i.target_start + 1, 'insertion');
    console.log(`  insertion ${i.row}/${i.language}@${i.target_start}: U+${t.codePointAt(i.target_start).toString(16).padStart(4, '0').toUpperCase()} between ${JSON.stringify(t.slice(Math.max(0, i.target_start - 12), i.target_start))} and ${JSON.stringify(t.slice(i.target_start + 1, i.target_start + 13))}; left ${i.left}, right ${i.right}`);
  }
  for (const r of now.rows) for (const lang of ['ar', 'fa']) {
    const t = nowText.get(r.id)[lang]; const list = (cover.get(r.id + '|' + lang) ?? []).sort((x, y) => x[0] - y[0]);
    if (t == null) { if (list.length) fail(`${r.id}/${lang}: coverage of an empty field`); continue; }
    let pos = 0; for (const [s, e] of list) { if (s !== pos) fail(`${r.id}/${lang}: result gap/overlap at ${pos}`); pos = e; }
    if (pos !== t.length) fail(`${r.id}/${lang}: result field not fully covered (${pos} of ${t.length})`);
  }
  // prior live IDs
  const nowIds = new Set(now.rows.map(r => r.id)), baseIds = new Set(base.rows.map(r => r.id));
  const aliases = new Map((rec.aliases ?? []).map(a => [a.original.id, a]));
  let live = 0, viaBase = 0, viaAlias = 0; const kindChanges = [];
  for (const p of prev.rows) {
    if (nowIds.has(p.id)) { const n = now.rows.find(r => r.id === p.id); if (text(NEW, n.ar) !== text(PREV, p.ar) || text(NEW, n.fa) !== text(PREV, p.fa) || n.ar !== p.ar || n.fa !== p.fa) fail(`live row ${p.id} changed text`); else if (n.kind !== p.kind) { kindChanges.push(`${p.id}: ${p.kind} -> ${n.kind}`); } live++; continue; }
    if (baseIds.has(p.id) && rec.rows.some(x => x.original.id === p.id)) { viaBase++; continue; }
    const a = aliases.get(p.id);
    if (!a) { fail(`prior live row ${p.id} is neither live, a mapped base row, nor an alias`); continue; }
    for (const lang of ['ar', 'fa']) {
      const want = text(PREV, p[lang]); const got = (a[lang] ?? []).map(s => (nowText.get(s.row)?.[s.language] ?? '').slice(s.target_start, s.target_start + (s.end - s.start))).join('');
      if ((want ?? '') !== got) fail(`alias ${p.id}/${lang} does not reproduce the earlier row text`);
      if (a.original[lang] !== p[lang]) fail(`alias ${p.id}/${lang} original text ref differs`);
    }
    if (a.original.kind !== p.kind) fail(`alias ${p.id} kind differs`);
    viaAlias++;
  }
  let keptAliases = 0;
  for (const a of prevRec.aliases ?? []) { const n = aliases.get(a.original.id); if (!n || JSON.stringify(n.original) !== JSON.stringify(a.original)) fail(`earlier alias ${a.original.id} lost or changed`); else keptAliases++; }
  // A changed plan is reported, not failed: role corrections change the plan. The caller reads the difference.
  for (const who of ['agent-3']) { const p = `agent-work/${who}/plans/${item}.json`; if (raw(PREV, p) !== raw(NEW, p)) {
    const a = JSON.parse(raw(PREV, p)), b = JSON.parse(raw(NEW, p)); const diffs = [];
    const strip = x => JSON.stringify({ ...x, sources: undefined });
    if (strip(a) !== strip(b)) diffs.push('fields other than sources differ');
    if (a.sources.length !== b.sources.length) diffs.push('source count differs');
    else a.sources.forEach((s, i) => { const t = b.sources[i]; if (s.row !== t.row || s.language !== t.language || JSON.stringify(s.cuts) !== JSON.stringify(t.cuts)) diffs.push(`${s.row}/${s.language}: cuts or identity differ`); else if (JSON.stringify(s.kinds) !== JSON.stringify(t.kinds)) diffs.push(`${s.row}/${s.language}: kinds ${JSON.stringify(s.kinds)} -> ${JSON.stringify(t.kinds)}`); else if (JSON.stringify(s) !== JSON.stringify(t)) diffs.push(`${s.row}/${s.language}: other fields differ`); });
    console.log(`  NOTE plan changed: ${diffs.join('; ')}`);
  } }
  const gone = prev.rows.filter(p => !nowIds.has(p.id)).map(p => p.id), born = now.rows.filter(r => !prev.rows.some(p => p.id === r.id)).map(r => r.id);
  console.log(`  rows ${prev.rows.length} -> ${now.rows.length}; segments ${segs}; insertions ${ins.length}; prior live rows: ${live} still live, ${viaBase} mapped base IDs, ${viaAlias} aliases; earlier aliases kept ${keptAliases}/${(prevRec.aliases ?? []).length}; aliases now ${(rec.aliases ?? []).length}`);
  console.log(`  removed IDs: ${gone.join(', ') || '-'}\n  new IDs: ${born.join(', ') || '-'}`);
  if (kindChanges.length) console.log(`  kind changes of live rows (same ID, same text): ${kindChanges.join('; ')}`);
  const order = now.rows.map(r => r.id).filter(id => prev.rows.some(p => p.id === id)), was = prev.rows.map(r => r.id).filter(id => nowIds.has(id));
  if (JSON.stringify(order) !== JSON.stringify(was)) fail('order of the rows that stayed live changed');
  report[item] = { prior_rows: prev.rows.length, rows: now.rows.length, segments: segs, insertions: ins.length, live, viaBase, viaAlias, aliases: (rec.aliases ?? []).length };
}
// pool shards
const changed = execFileSync('git', ['diff', '--name-only', PREV, NEW, '--', 'data/texts'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
for (const f of changed) {
  const a = show(PREV, f), b = show(NEW, f); let lost = 0, added = [];
  for (const [k, v] of Object.entries(a)) if (b[k] !== v) lost++;
  for (const [k, v] of Object.entries(b)) if (!(k in a)) { added.push(k); const want = 't' + crypto.createHash('sha256').update(v, 'utf8').digest('hex').slice(0, 24); if (want !== k) console.log(`  note: ${k} is not sha256-prefix of its value (computed ${want}); see src/text-ids.ts`); }
  if (lost) fail(`${f}: ${lost} earlier keys lost or changed`);
  console.log(`== ${f}: ${Object.keys(a).length} -> ${Object.keys(b).length} keys, earlier values kept, added ${added.join(', ')}`);
}
console.log(bad ? `RESULT: ${bad} failure(s)` : 'RESULT: no failure');
process.exitCode = bad ? 1 : 0;
