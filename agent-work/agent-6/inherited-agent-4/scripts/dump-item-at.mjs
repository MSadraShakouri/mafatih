// agent-6 (acting reviewer of agent-3's items): read-only reading aid.
// Prints every reader row of ITEM as it stands in COMMIT, read from Git
// objects only (the working tree is not used).
//   node agent-work/agent-6/inherited-agent-4/scripts/dump-item-at.mjs COMMIT ITEM [CLIP]
import { execFileSync } from 'node:child_process';
const [commit, item, N = '0'] = process.argv.slice(2); const n = +N;
const show = p => JSON.parse(execFileSync('git', ['show', `${commit}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= show(f))[ref]; };
const clip = s => { if (s == null) return '∅'; const a = Array.from(s); return !n || a.length <= 2 * n + 3 ? JSON.stringify(s) : JSON.stringify(a.slice(0, n).join('')) + ' ⋯ ' + JSON.stringify(a.slice(-n).join('')); };
const it = show(`data/items/${item}.json`); console.log(`# ${item} at ${commit.slice(0, 8)}: ${it.rows.length} rows; title ${JSON.stringify(it.title?.fa ?? it.title)}`);
it.rows.forEach((r, i) => { const a = text(r.ar), f = text(r.fa); console.log(`${i} [${r.id}] ${r.kind} ar=${a == null ? '-' : Array.from(a).length} fa=${f == null ? '-' : Array.from(f).length}\n   AR ${clip(a)}\n   FA ${clip(f)}`); });
