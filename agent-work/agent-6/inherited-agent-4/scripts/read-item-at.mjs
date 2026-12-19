// agent-6 (acting reviewer of agent-3's items): read-only compact reading view of ITEM at
// COMMIT, from Git objects. One block per reader row: index, row ID, kind, Arabic, Persian.
// Rows that are new against PREV are marked "*". With --changed only those rows and their
// neighbours are printed; with FROM TO only that index range.
//   node agent-work/agent-6/inherited-agent-4/scripts/read-item-at.mjs PREV COMMIT ITEM [--changed] [FROM TO]
import { execFileSync } from 'node:child_process';
const args = process.argv.slice(2); const changedOnly = args.includes('--changed');
const [prev, commit, item, a, b] = args.filter(x => x !== '--changed');
const show = (c, p) => JSON.parse(execFileSync('git', ['show', `${c}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const pools = {}; const text = ref => ref == null ? null : (pools[ref.slice(1, 3)] ??= show(commit, `data/texts/${ref.slice(1, 3)}.json`))[ref];
const it = show(commit, `data/items/${item}.json`), old = new Map(show(prev, `data/items/${item}.json`).rows.map(r => [r.id, r]));
const mark = it.rows.map(r => !old.has(r.id) ? '*' : old.get(r.id).kind !== r.kind ? '~' : ' ');
const keep = it.rows.map((r, i) => changedOnly ? [i - 1, i, i + 1].some(j => mark[j] && mark[j] !== ' ') : (a === undefined || (i >= +a && i <= +b)));
console.log(`# ${item} at ${commit.slice(0, 8)}: ${it.rows.length} rows (* new row, ~ kind changed)`);
let gap = false;
it.rows.forEach((r, i) => {
  if (!keep[i]) { if (!gap) console.log('  …'); gap = true; return; } gap = false;
  const A = text(r.ar), F = text(r.fa);
  console.log(`${mark[i]}${i} ${r.id} [${r.kind}]${A == null ? '' : '\n  A ' + JSON.stringify(A)}${F == null ? '' : '\n  F ' + JSON.stringify(F)}`);
});
