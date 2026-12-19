// agent-6 (acting reviewer of agent-3's items): read-only. For each ITEM it says whether
// the provisional register (docs/split-assignments/row-version-findings.json) is still
// bound to the item at each COMMIT. A binding that does not match means: the reader keeps
// the warning and withholds the old candidate targets. It must not be "fixed" by a new hash.
//   npx tsx agent-work/agent-6/inherited-agent-4/scripts/register-bindings.ts COMMIT[,COMMIT...] ITEM...
import fs from 'node:fs';
import { gitCommit, loadCorpusAtCommit } from '../../../../src/git-corpus.js';
import { itemVersionBinding } from '../../../../src/row-version-safety.js';
const [commitsArg, ...items] = process.argv.slice(2);
const commits = (commitsArg ?? '').split(',').filter(Boolean).map(c => gitCommit(c));
const register = JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json', 'utf8')) as { items: Record<string, { target_sha256: string; rows: unknown[] }> };
const corpora = commits.map(c => loadCorpusAtCommit(c));
console.log(`item | register rows | ${commits.map(c => c.slice(0, 8)).join(' | ')}`);
for (const itemId of items) {
  const group = register.items[itemId];
  if (!group) { console.log(`${itemId} | 0 | ${commits.map(() => 'not in register').join(' | ')}`); continue; }
  const states = corpora.map(corpus => itemVersionBinding(corpus.items.get(itemId)!, corpus.rowSplits.get(itemId)) === group.target_sha256 ? 'bound' : 'stale');
  console.log(`${itemId} | ${group.rows.length} | ${states.join(' | ')}`);
}
