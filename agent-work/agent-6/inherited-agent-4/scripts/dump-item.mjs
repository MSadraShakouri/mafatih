// agent-6 (acting reviewer of agent-3's items): read-only reading aid.
//   node agent-work/agent-6/inherited-agent-4/scripts/dump-item.mjs ITEM [HEAD_CHARS TAIL_CHARS]
// Prints every reader row of ITEM in order: id, kind, code-point lengths, and
// the Arabic and Persian text (full, or head … tail when lengths are given).
// Non-recitation rows are always printed in full. It also prints, per frozen
// base row, the output rows it became (from data/row-splits).
import fs from 'node:fs';
const [id, H, T] = process.argv.slice(2); const head = H ? +H : Infinity, tail = T ? +T : 0;
const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= json(f))[ref]; };
const cut = (s, full) => { if (s == null) return '∅'; const a = Array.from(s); return full || a.length <= head + tail + 5 ? s : a.slice(0, head).join('') + ' ⋯ ' + a.slice(a.length - tail).join(''); };
const item = json(`data/items/${id}.json`);
let split = null; try { split = json(`data/row-splits/${id}.json`); } catch { /* no mapping */ }
const origin = new Map();
for (const r of split?.rows ?? []) for (const lang of ['ar', 'fa']) for (const s of r[lang] ?? []) { const k = s.row; (origin.get(k) ?? origin.set(k, new Set()).get(k)).add(`${r.original.id}/${lang}→${s.language}`); }
console.log(`# ${id}  title=${JSON.stringify(text(item.title?.fa))}  rows=${item.rows.length}`);
for (const r of item.rows) {
  if (r.kind === 'audio-reciter') continue;
  const ar = text(r.ar), fa = text(r.fa), full = r.kind !== 'recitation';
  console.log(`\n[${r.id}] ${r.kind}  ar=${ar == null ? '-' : Array.from(ar).length} fa=${fa == null ? '-' : Array.from(fa).length}${origin.has(r.id) ? '  from ' + [...origin.get(r.id)].join(', ') : ''}`);
  console.log('  AR: ' + cut(ar, full)); console.log('  FA: ' + cut(fa, full));
}
