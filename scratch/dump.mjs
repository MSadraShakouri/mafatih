import fs from 'node:fs';
const inv=JSON.parse(fs.readFileSync('agent-work/agent-3/remaining-review-inventory.json','utf8'));
for(const o of inv.open_items){
  console.log(`\n=== ${o.item} (findings ${o.findings.length}) ===`);
  for(const f of o.findings){
    console.log(`  [${f.row}/${f.language}] ${f.kind}: ${f.note}`);
  }
  if(!o.findings.length) console.log('  LAYOUT: '+o.layout_note);
}
