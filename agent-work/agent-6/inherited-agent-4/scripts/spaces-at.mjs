// agent-6 (acting reviewer of agent-3's items): read-only. For ITEM at COMMIT, print every row that
// has a recorded insertion (a proposed U+0020), in full, with each proposed space shown as ⟦␠⟧, and the
// two earlier rows on its sides as they stood at PREV. For deciding each space on its own.
//   node agent-work/agent-6/inherited-agent-4/scripts/spaces-at.mjs PREV COMMIT ITEM...
import { execFileSync } from 'node:child_process';
const [prev, commit, ...items] = process.argv.slice(2);
const show = (c, p) => JSON.parse(execFileSync('git', ['show', `${c}:${p}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
const pools = {}; const text = (c, ref) => ref == null ? null : (pools[c + ref.slice(1, 3)] ??= show(c, `data/texts/${ref.slice(1, 3)}.json`))[ref];
for (const item of items) {
  const it = show(commit, `data/items/${item}.json`), sp = show(commit, `data/row-splits/${item}.json`), old = new Map(show(prev, `data/items/${item}.json`).rows.map(r => [r.id, r]));
  const ins = sp.insertions ?? []; console.log(`== ${item}: ${ins.length} insertion(s); keys of one: ${ins[0] ? Object.keys(ins[0]).join(',') : '-'}`);
  for (const r of it.rows) { const mine = ins.filter(i => i.row === r.id); if (!mine.length) continue;
    console.log(`-- ${r.id} [${r.kind}]`);
    for (const lang of ['ar', 'fa']) { const t = text(commit, r[lang]); if (t == null) continue; const cp = [...t]; const at = mine.filter(i => i.language === lang).map(i => i.target_start).sort((a, b) => b - a);
      for (const o of at) { if (cp[o] !== ' ') console.log(`   !! ${lang}@${o} is not U+0020`); cp[o] = '⟦␠⟧'; }
      const full = cp.join(''), k = full.indexOf('⟦'); console.log(`   ${lang} ${at.length ? '@' + at.join(',') : '(no insertion)'}: ${JSON.stringify(k < 0 || full.length < 260 ? full : (k > 110 ? '⋯' : '') + full.slice(Math.max(0, k - 110), k + 120) + (k + 120 < full.length ? '⋯' : ''))}`); }
    for (const i of mine.slice(0, 1)) for (const side of [i.left, i.right, i.left_row, i.right_row].filter(Boolean)) { const o = old.get(typeof side === 'string' ? side : side.row); if (o) console.log(`   was ${o.id} [${o.kind}] ar ${JSON.stringify((text(prev, o.ar) ?? '∅').slice(-40))} fa ${JSON.stringify((text(prev, o.fa) ?? '∅').slice(-40))}`); }
  }
}
