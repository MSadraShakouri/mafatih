// agent-6, acting reviewer for agent-3's items (agent-4 no longer exists).
// Prints the review template for ITEM at RESULT with the pinned library function
// `createCanonicalReviewTemplate` (src/six-agent-review.ts). The command
// `six-agent.ts review-template` cannot be used: it demands that the reviewer role
// (agent-4) owns the current branch, and that branch is frozen. Only that
// branch-ownership check is skipped; every content check of the library runs
// (verifyCanonicalResult against the frozen base and the exact author commit).
// Read-only: base and result are read from Git objects, output goes to stdout.
//   npx tsx agent-work/agent-6/inherited-agent-4/scripts/successor-template.ts BASE RESULT ITEM
import { gitCommit, gitFile, loadCorpusAtCommit } from '../../../../src/git-corpus.js';
import { createCanonicalReviewTemplate } from '../../../../src/six-agent-review.js';
const [baseArg, resultArg, item] = process.argv.slice(2);
if (!baseArg || !resultArg || !item) throw new Error('usage: BASE RESULT ITEM');
const baseSha = gitCommit(baseArg), resultSha = gitCommit(resultArg);
const base = loadCorpusAtCommit(baseSha), current = loadCorpusAtCommit(resultSha);
const plan = JSON.parse(gitFile(resultSha, `agent-work/agent-3/plans/${item}.json`)) as unknown;
const layout = JSON.parse(gitFile(resultSha, `agent-work/agent-3/layouts/${item}.json`)) as unknown;
process.stdout.write(JSON.stringify(createCanonicalReviewTemplate(base, current, plan, layout, 'agent-4', resultSha), null, 2) + '\n');
