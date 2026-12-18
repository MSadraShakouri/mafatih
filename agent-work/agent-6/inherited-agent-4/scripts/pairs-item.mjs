// agent-6: read-only reading aid: one line per reader row, Arabic | Persian, clipped.
//   node agent-work/agent-6/inherited-agent-4/scripts/pairs-item.mjs ITEM [CLIP] [FROM] [TO]
import fs from 'node:fs';
const [id, N = '34', A = '0', B = '99999'] = process.argv.slice(2); const n = +N; const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= json(f))[ref]; };
const clip = s => { if (s == null) return '∅'; const a = Array.from(s.trim()); return a.length <= 2 * n + 3 ? a.join('') : a.slice(0, n).join('') + '⋯' + a.slice(-n).join(''); };
json(`data/items/${id}.json`).rows.filter(r => r.kind !== 'audio-reciter').forEach((r, i) => { if (i < +A || i > +B) return;
  console.log(`${i} ${r.id.replace(/^r0+/, 'r')} ${r.kind === 'recitation' ? '' : '<' + r.kind + '> '}${clip(text(r.ar))} ‖ ${clip(text(r.fa))}`); });
