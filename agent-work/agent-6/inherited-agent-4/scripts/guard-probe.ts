// agent-6 (acting reviewer of agent-3's items): read-only probe of the reader's
// version guard for one row ID, on the working tree. It answers one question: when
// a guarded ID has been retired and given an ordinary alias, does the reader still
// warn, or does it follow the alias? Nothing is written.
//   npx tsx agent-work/agent-6/inherited-agent-4/scripts/guard-probe.ts ITEM ROW [SNAPSHOT]
import fs from 'node:fs';
import { loadCorpus, text } from '../../../../src/corpus.js';
import { compileRowVersionFindings, itemVersionBinding, RowVersionFindingsSchema, rowVersion } from '../../../../src/row-version-safety.js';
import { resolveVersionedRowAnchor } from '../../../../web/row-split-anchor.js';
const [itemId, id, snapshot] = process.argv.slice(2);
if (!itemId || !id) throw new Error('usage: ITEM ROW [SNAPSHOT]');
const corpus = loadCorpus();
const findings = RowVersionFindingsSchema.parse(JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8')));
const compiled = compileRowVersionFindings(corpus, findings);
const item = corpus.items.get(itemId)!, rec = corpus.rowSplits.get(itemId);
const group = (findings.items as Record<string, { target_sha256: string; rows: Array<{ id: string; original: never; snapshots: string[] }> }>)[itemId];
const versions = compiled.get(itemId) ?? [];
const entry = versions.find(v => v.id === id);
const rows = item.rows.filter(r => r.kind !== 'audio-reciter').map(r => ({ id: r.id, ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(itemId, r) }));
const alias = (rec?.aliases ?? []).find(a => a.original.id === id);
const registerRow = group?.rows.find(r => r.id === id);
console.log(JSON.stringify({
  item: itemId, row: id, live_now: item.rows.some(r => r.id === id), ordinary_alias_in_row_splits: Boolean(alias),
  alias_target_rows: alias ? [...new Set([...alias.ar, ...alias.fa].map(s => s.row))] : [],
  in_register: Boolean(registerRow), register_binding_matches_item: group ? itemVersionBinding(item, rec) === group.target_sha256 : null,
  compiled_guard_entry: Boolean(entry),
}, null, 2));
const redirects = alias ? [{ original: alias.original, ar: alias.ar, fa: alias.fa, version: rowVersion(itemId, alias.original as never) }] : [];
const language = alias ? (alias.ar.length ? 'ar' : 'fa') : 'ar';
const probes: Array<[string, string | undefined]> = [['link without a version', undefined]];
if (snapshot) probes.push([`link with snapshot ${snapshot.slice(0, 8)}`, snapshot]);
if (registerRow) probes.push(['link with the content identity of the recorded older row', rowVersion(itemId, registerRow.original)]);
if (alias) probes.push(['link with the content identity of the alias original', rowVersion(itemId, alias.original as never)]);
for (const [label, version] of probes) {
  const r = resolveVersionedRowAnchor(redirects as never, versions, { row: id, language, offset: 0, ...(version ? { version } : {}) } as never, rows);
  const anchor = (r as { anchor?: { row: string } }).anchor;
  console.log(`${label}: ${r.status}${anchor ? ` -> ${anchor.row}` : ''}`);
}
