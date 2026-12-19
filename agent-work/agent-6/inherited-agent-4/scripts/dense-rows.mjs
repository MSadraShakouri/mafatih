// agent-6 (acting reviewer of agent-3's items): read-only. Prints rows A to B of ITEM at COMMIT, one
// compact line per row, for reading a long item in parts.
//   node agent-work/agent-6/inherited-agent-4/scripts/dense-rows.mjs COMMIT ITEM [A B]
import { execFileSync } from 'node:child_process';
const [commit, item, a, b] = process.argv.slice(2);
const show = (c, p) => JSON.parse(execFileSync('git', ['show', `${c}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const pools = {}; const text = ref => ref == null ? null : (pools[ref.slice(1, 3)] ??= show(commit, `data/texts/${ref.slice(1, 3)}.json`))[ref];
const it = show(commit, `data/items/${item}.json`);
it.rows.forEach((r, i) => { if (i < +a || i > +b) return; const k = r.kind === 'recitation' ? '' : `[${r.kind}] `; console.log(`${i} ${r.id.slice(0, 6)}${r.id.length > 6 ? '+' : ''} ${k}${text(r.ar) ?? '∅'} ‖ ${text(r.fa) ?? '∅'}`); });
