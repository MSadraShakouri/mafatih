// agent-6 (acting reviewer of agent-3's items): read-only screening aid. It
// does not decide anything; it only picks rows to read first.
//   node agent-work/agent-6/inherited-agent-4/scripts/screen-item.mjs ITEM
// Flags, per reader row:
//   END    Arabic (or Persian-only text) does not end with closing punctuation
//   HALF   a recitation row with only one language
//   RATIO  Persian/Arabic code-point ratio outside 0.45..1.9 (rows of 25+ code points)
//   VERSE  Arabic verse marker ﴿n﴾ and Persian marker (n) differ
//   CUT    the row was cut or moved by the author (id has a suffix or starts with m)
//   ROLE   every row that is not a recitation
import fs from 'node:fs';
const id = process.argv[2]; const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= json(f))[ref]; };
const fa2n = s => s.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const ends = s => /[،؛.!؟:»﴾)\]…*]\s*$/.test(s.trim()) || /﴿\d+﴾\s*$/.test(s.trim()) || /\([۰-۹\d]+\)\s*$/.test(s.trim());
const clip = (s, n = 38) => { if (s == null) return '∅'; const a = Array.from(s.trim()); return a.length <= 2 * n + 3 ? a.join('') : a.slice(0, n).join('') + ' ⋯ ' + a.slice(-n).join(''); };
const rows = json(`data/items/${id}.json`).rows.filter(r => r.kind !== 'audio-reciter'); const out = []; const kinds = {};
rows.forEach((r, i) => {
  const ar = text(r.ar), fa = text(r.fa), flags = []; kinds[r.kind] = (kinds[r.kind] ?? 0) + 1;
  const main = ar ?? fa ?? '';
  if (!ends(main)) flags.push('END');
  if (r.kind === 'recitation' && (ar == null || fa == null)) flags.push('HALF');
  if (ar != null && fa != null) { const a = Array.from(ar).length, f = Array.from(fa).length; if (a >= 25 && (f / a < 0.45 || f / a > 1.9)) flags.push(`RATIO ${(f / a).toFixed(2)}`); }
  if (ar != null && fa != null) { const va = [...ar.matchAll(/﴿(\d+)﴾/g)].map(m => m[1]).join(','), vf = [...fa2n(fa).matchAll(/\((\d+)\)/g)].map(m => m[1]).join(','); if ((va || vf) && va !== vf) flags.push(`VERSE ar=${va} fa=${vf}`); }
  if (/-s[0-9a-f]{16}$/.test(r.id) || /^m/.test(r.id)) flags.push('CUT');
  if (r.kind !== 'recitation') flags.push('ROLE');
  if (flags.length) out.push({ i, id: r.id, kind: r.kind, flags, ar: r.kind === 'recitation' ? clip(ar) : ar, fa: r.kind === 'recitation' ? clip(fa) : fa, next: rows[i + 1] ? clip(text(rows[i + 1].ar) ?? text(rows[i + 1].fa), 22) : '(end)' });
});
console.log(`# ${id}: ${rows.length} rows ${JSON.stringify(kinds)}; ${out.length} flagged`);
for (const o of out) console.log(`\n${o.i} [${o.id}] ${o.kind} {${o.flags.join('; ')}}\n  AR: ${o.ar ?? '∅'}\n  FA: ${o.fa ?? '∅'}\n  NEXT: ${o.next}`);
