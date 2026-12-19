// agent-6 (acting reviewer of agent-3's items): helper for a make-findings script.
// Every quoted fragment in a note must be the exact stored text. I type Arabic with marks in an
// order that may differ from the stored text, so each fragment is looked up in the item of the
// working tree (marks, joiners and letter variants ignored), first in the rows that the note names,
// and replaced by the exact stored substring. A fragment that is not found stops the run.
import fs from 'node:fs';
const pools = {}; export const text = ref => { if (!ref) return ''; const f = `data/texts/${ref.slice(1, 3)}.json`; pools[f] ??= JSON.parse(fs.readFileSync(f, 'utf8')); const v = pools[f][ref]; return typeof v === 'string' ? v : ''; };
const MARK = /[\u064B-\u065F\u0670\u0640\u06D6-\u06ED\u200c\u200d\u200e\u200f]/; const MAP = { 'ي': 'ی', 'ى': 'ی', 'ك': 'ک', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ة': 'ه', 'ۀ': 'ه' };
const norm = t => { let out = '', map = []; for (let i = 0; i < t.length; i++) { const c = t[i]; if (MARK.test(c)) continue; if (/\s/.test(c)) { if (out.endsWith(' ')) continue; out += ' '; map.push(i); continue; } out += MAP[c] ?? c; map.push(i); } return { out, map }; };
// Live rows of ITEM with the base rows that feed each of them (from the mapping segments).
export const liveRows = item => { const sp = `data/row-splits/${item}.json`, split = fs.existsSync(sp) ? JSON.parse(fs.readFileSync(sp, 'utf8')) : { rows: [] }; const from = new Map(); for (const e of split.rows ?? []) for (const seg of [...(e.ar ?? []), ...(e.fa ?? [])]) { if (!from.has(seg.row)) from.set(seg.row, new Set()); from.get(seg.row).add(e.original.id.slice(0, 6)); } return { split, rows: JSON.parse(fs.readFileSync(`data/items/${item}.json`, 'utf8')).rows.map(r => ({ ...r, bases: [...(from.get(r.id) ?? [r.id.slice(0, 6)])], A: text(r.ar), P: text(r.fa) })) }; };
export function exactQuotes(items) {
  let missing = 0, changed = 0;
  for (const [item, x] of Object.entries(items)) {
    const live = liveRows(item).rows.map(r => ({ bases: r.bases, texts: [r.A, r.P].filter(Boolean) }));
    const exact = (frag, named) => { const rows = [...live.filter(r => r.bases.some(b => named.has(b))), ...live].flatMap(r => r.texts); if (rows.some(t => t.includes(frag))) return frag; const n = norm(frag).out.trim(); for (const t of rows) { const m = norm(t), at = m.out.indexOf(n); if (at >= 0) { let end = m.map[at + n.length - 1] + 1; while (end < t.length && MARK.test(t[end])) end++; changed++; return t.slice(m.map[at], end); } } missing++; console.error(`NOT FOUND in ${item}: ${frag}`); return frag; };
    const fix = (note, key) => { const named = new Set([...(key ? [key.slice(0, 6)] : []), ...(note.match(/\br\d{5}\b/g) ?? [])]); return note.replace(/'([^']*[\u0600-\u06FF][^']*)'/g, (all, q) => "'" + q.split('…').map(part => { const core = part.trim(); return core.length > 1 ? part.replace(core, exact(core, named)) : part; }).join('…') + "'"); };
    x.layout = fix(x.layout); for (const [k, v] of Object.entries(x.sources ?? {})) if (v.note) v.note = fix(v.note, k); for (const v of Object.values(x.issues ?? {})) if (v.note) v.note = fix(v.note); for (const v of Object.values(x.spacing ?? {})) if (v.note) v.note = fix(v.note);
  }
  console.error(`quotes: ${changed} fragment(s) replaced by the exact stored text; ${missing} not found`);
  if (missing) process.exit(1);
}
