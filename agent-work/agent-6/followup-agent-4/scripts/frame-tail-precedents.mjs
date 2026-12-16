// agent-6: read-only. Lists places in the 686 assigned items that have the same
// shape as amal-fzylt-thlyl-masvr/r00010-s725732b1cb28e1b0:
//   a Persian-only lead-in that ends with ":"  ->  a row with Arabic  ->
//   a short Persian-only row (1 to 5 words, not a heading, not ending with ":")
// and the layout decision in the reviewer's record of that item.
// It selects by shape only. Whether a tail really closes the sentence of the
// lead-in is a reading judgement; THLYL.md names the cases I read.
//
//   node agent-work/agent-6/followup-agent-4/scripts/frame-tail-precedents.mjs > OUT.json
import fs from 'node:fs';
const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= json(f))[ref]; };
const who = new Map(); for (const g of json('docs/split-assignments/assignments.json').groups) for (const i of g.items) who.set(i.item, [g.agent, g.reviewer]);
const out = [];
for (const file of fs.readdirSync('data/items').sort()) {
  const id = file.replace(/\.json$/, ''); if (!who.has(id)) continue;
  const rows = json(`data/items/${file}`).rows.filter(r => r.kind !== 'audio-reciter');
  for (let i = 2; i < rows.length; i++) {
    const tail = rows[i], mid = rows[i - 1], lead = rows[i - 2];
    if (tail.ar || !tail.fa || !mid.ar || lead.ar || !lead.fa || tail.kind === 'heading') continue;
    const t = text(tail.fa).trim(), l = text(lead.fa).trim();
    if (t.split(/\s+/).length > 5 || /:$/.test(t) || !/:$/.test(l)) continue;
    const [author, reviewer] = who.get(id); let layout = null;
    try { layout = json(`agent-work/${reviewer}/reviews/${id}.json`).layout?.decision ?? null; } catch { /* no record here */ }
    out.push({ item: id, author, reviewer, review_layout: layout, lead_in: { row: lead.id, kind: lead.kind, ends: l.slice(-40) },
      arabic_row: { row: mid.id, kind: mid.kind }, tail: { row: tail.id, kind: tail.kind, text: t } });
  }
}
console.log(JSON.stringify({ shape_matches: out.length, accepted: out.filter(x => x.review_layout === 'accept').length, cases: out }, null, 1));
