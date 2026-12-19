// agent-6 (acting reviewer of agent-3's items): read-only. Prints each row of ITEM in the working tree
// with the first and last N characters of its Arabic and Persian, to see where a row ends and the next begins.
//   node agent-work/agent-6/inherited-agent-4/scripts/row-ends.mjs ITEM [N]
import fs from 'node:fs';
const [item, n = 70] = process.argv.slice(2);
const pools = {}; const t = r => r == null ? null : (pools[r.slice(1, 3)] ??= JSON.parse(fs.readFileSync('data/texts/' + r.slice(1, 3) + '.json', 'utf8')))[r];
const it = JSON.parse(fs.readFileSync('data/items/' + item + '.json', 'utf8'));
it.rows.forEach((r, i) => { for (const l of ['ar', 'fa']) { const x = t(r[l]); if (x == null) continue; console.log(`${i} ${r.id} ${l} (${[...x].length}): ${JSON.stringify(x.length > 2 * n ? x.slice(0, +n) + ' ⋯ ' + x.slice(-n) : x)}`); } });
