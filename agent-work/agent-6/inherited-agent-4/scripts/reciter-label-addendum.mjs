// agent-6, acting reviewer for agent-3's items. In three records that agent-4
// already set to `revise`, seven reciter-name rows were accepted as `note`
// ("names are metadata"). The same names are `audio-reciter` elsewhere in the
// corpus and are then hidden by the reader; as `note` they are shown. To keep
// the 115 records consistent with my findings for dua-faraj and
// dua-sbah-amyr-almvmnyn, this sets the kind decision of those seven sources
// to `revise` and appends a marked addition to agent-4's note. Nothing else changes.
//   node agent-work/agent-6/inherited-agent-4/scripts/reciter-label-addendum.mjs [--write]
import fs from 'node:fs';
const write = process.argv.includes('--write'); const json = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const pools = {}; const text = ref => { if (!ref) return null; const f = `data/texts/${ref.slice(1, 3)}.json`; return (pools[f] ??= json(f))[ref]; };
const targets = { 'sahifa-chharshnbh': ['r00001', 'r00002'], 'sahifa-pnjshnbh': ['r00001', 'r00002'], 'ziyarat-jamea-kabira': ['r00007', 'r00008', 'r00009'] };
const known = new Set(); for (const f of fs.readdirSync('data/items')) for (const r of json('data/items/' + f).rows) if (r.kind === 'audio-reciter') known.add((text(r.fa) ?? text(r.ar)).trim());
const MARK = ' Addition by agent-6 (acting for agent-4): this is a reciter label. The same name is classed `audio-reciter` elsewhere in the corpus and is then not shown in the reader; as `note` it is shown. Class it `audio-reciter` (plan kind and layout output kind).';
let n = 0;
for (const [item, rows] of Object.entries(targets)) {
  const file = `agent-work/agent-4/reviews/${item}.json`, rec = json(file), live = new Map(json(`data/items/${item}.json`).rows.map(r => [r.id, r]));
  if (rec.layout.decision !== 'revise') throw new Error(`${item}: expected an existing revise record`);
  for (const row of rows) {
    const r = live.get(row); const s = (text(r.fa) ?? '').trim();
    if (r.kind !== 'note' || r.ar || !known.has(s)) throw new Error(`${item}/${row}: not a note row with a known reciter name`);
    const src = rec.semantic_review.sources.filter(x => x.row === row); if (src.length !== 1 || src[0].language !== 'fa') throw new Error(`${item}/${row}: unexpected sources`);
    if (src[0].note.includes('Addition by agent-6')) continue;
    src[0].kind = 'revise'; src[0].note += MARK; n++; console.log(`${item}/${row} ${JSON.stringify(s)} -> kind revise`);
  }
  if (write) fs.writeFileSync(file, JSON.stringify(rec, null, 2) + '\n');
}
console.log(`${n} sources ${write ? 'updated' : 'would be updated (dry run)'}`);
