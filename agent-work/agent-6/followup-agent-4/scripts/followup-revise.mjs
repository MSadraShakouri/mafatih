// Follow-up revision of one item that the frozen manifest assigns to agent-4,
// done by agent-6 on agent-6's own branch.
//
// Why this file exists: `scripts/six-agent.ts revise` refuses an item of
// another agent ("Cannot revise a different agent's assignment"). The
// coordinator handed agent-4's items to agent-6 on 2026-12-15 and named
// agent-5 as reviewer. The shared tool is pinned by tool-info.json, so it is
// not edited. This driver runs the SAME library checks as `revise-preview` and
// `revise`, in the same order. It differs in two points only:
//   1. the branch must be the registered branch of the acting agent (agent-6),
//      while plan, layout and mapping stay under the assigned author (agent-4);
//   2. the history check also runs over agent-4's own branch, so that every
//      version he published is covered, not only the squashed snapshot.
//
// Usage (from the repository root):
//   node --import tsx agent-work/agent-6/followup-agent-4/scripts/followup-revise.mjs preview ITEM
//   node --import tsx agent-work/agent-6/followup-agent-4/scripts/followup-revise.mjs apply ITEM --confirm SHA256
// Edit agent-work/agent-4/layouts/ITEM.json (or the plan) first; leave it
// uncommitted. `preview` writes nothing. `apply` writes data/ only.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { loadCorpus, text, validateCorpus } from '../../../../src/corpus.ts';
import { commit, pretty, preserveKeyOrder } from '../../../../src/editor.ts';
import { gitCommit, gitFile, loadCorpusAtCommit } from '../../../../src/git-corpus.ts';
import { Key } from '../../../../src/schema.ts';
import { AgentPartitionsSchema, AgentPlanSchema, verifyAgentPartitions } from '../../../../src/split-agent.ts';
import { CanonicalLayoutSchema, compileCanonicalSplit, restoreCanonicalItem, verifyCanonicalResult } from '../../../../src/split-canonical.ts';
import { prepareLiveRevision, verifyLiveRevisionHistory } from '../../../../src/row-revision.ts';
import { sha256 } from '../../../../src/text-ids.ts';
import { requireAgentBranch } from '../../../../src/six-agent-branch.ts';

const BASE = 'ffa01da92fbba25731356e8158c295b3824763f0';
const ASSIGNED = 'agent-4', ACTING = 'agent-6', REVIEWER = 'agent-5';
// Tip of agent-4's own branch: the history of every version he published.
const ASSIGNED_HISTORY = '8e013981ff670f8e5ec49b17528df43725bbaa2b';

const run = (args, options = {}) => spawnSync('git', args, { encoding: 'utf8', maxBuffer: 256 * 1024 * 1024, ...options });
const must = (args, options) => { const r = run(args, options); if (r.status !== 0) throw new Error(`git ${args[0]} failed: ${r.stderr.trim()}`); return r.stdout; };
const root = path.resolve(must(['rev-parse', '--show-toplevel']).trim()); process.chdir(root);
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));

// Copied without change of meaning from scripts/six-agent.ts (not exported there).
function ensureRoundScope(base, current, baseSha) {
  for (const name of ['meta', 'claims', 'nav', 'relations', 'sources', 'editorial'])
    if (JSON.stringify(base[name]) !== JSON.stringify(current[name])) throw new Error(`Out-of-scope canonical change: ${name}`);
  for (const name of ['english', 'alignments']) {
    const encode = map => JSON.stringify([...map.entries()].sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
    if (encode(base[name]) !== encode(current[name])) throw new Error(`Out-of-scope canonical change: ${name}`);
  }
  if (base.items.size !== current.items.size || [...base.items.keys()].some(id => !current.items.has(id))) throw new Error('Out-of-scope item additions or removals');
  for (const id of current.rowSplits.keys()) if (!base.items.has(id)) throw new Error(`Out-of-scope split record: ${id}`);
  for (const [id, value] of base.texts) if (current.texts.get(id) !== value) throw new Error(`Original pooled text was removed or changed: ${id}`);
  const changed = run(['diff', '--name-only', '-z', baseSha, '--', 'data/']);
  const untracked = run(['ls-files', '--others', '--exclude-standard', '-z', '--', 'data/']);
  if (changed.status !== 0 || untracked.status !== 0) throw new Error('Could not check canonical scope');
  for (const file of [...changed.stdout.split('\0'), ...untracked.stdout.split('\0')].filter(Boolean)) {
    const item = /^data\/(?:items|row-splits)\/([a-z0-9][a-z0-9-]*)\.json$/.exec(file);
    if ((item && base.items.has(item[1])) || /^data\/texts\/[0-9a-f]{2}\.json$/.test(file)) continue;
    throw new Error(`Out-of-scope canonical path: ${file}`);
  }
}
// Copied without change of meaning from scripts/six-agent.ts (not exported there).
function ensurePriorAnchors(before, previous, next, mapping) {
  const destinations = new Map(next.rows.map(row => [row.id, row]));
  const origins = new Map([...mapping.rows, ...(mapping.aliases ?? [])].map(entry => [entry.original.id, entry.original]));
  for (const old of [...before.rows, ...previous.rows.map(e => e.original), ...(previous.aliases ?? []).map(e => e.original)]) {
    const direct = destinations.get(old.id), redirect = origins.get(old.id);
    const matches = row => row !== undefined && row.ar === old.ar && row.fa === old.fa &&
      JSON.stringify(row.sources?.ar ?? []) === JSON.stringify(old.sources?.ar ?? []) &&
      JSON.stringify(row.sources?.fa ?? []) === JSON.stringify(old.sources?.fa ?? []);
    if (direct && !matches(direct)) throw new Error(`${old.id}: revision would reuse a published row ID for different text or attribution; request a version-aware migration`);
    if (!matches(direct) && !matches(redirect)) throw new Error(`${old.id}: revision would orphan a previously published row link; preserve it and request a mapping migration`);
  }
}

function main() {
  const [mode, itemArg, ...rest] = process.argv.slice(2);
  if (!['preview', 'apply'].includes(mode) || !itemArg) throw new Error('usage: followup-revise.mjs preview|apply ITEM [--confirm SHA256]');
  const confirm = rest[0] === '--confirm' ? rest[1] : undefined;
  const item = Key.parse(itemArg);
  requireAgentBranch(root, ACTING, BASE);
  const baseSha = gitCommit(BASE), base = loadCorpusAtCommit(baseSha), manifestPath = 'docs/split-assignments/assignments.json';
  const manifestBody = gitFile(baseSha, manifestPath), manifest = AgentPartitionsSchema.parse(JSON.parse(manifestBody));
  if (sha256(fs.readFileSync(manifestPath, 'utf8')) !== sha256(manifestBody)) throw new Error('Worktree assignment manifest differs from frozen base');
  verifyAgentPartitions(base, manifest);
  const groups = manifest.groups.filter(g => g.items.some(i => i.item === item));
  if (groups.length !== 1 || groups[0].agent !== ASSIGNED || groups[0].reviewer !== REVIEWER)
    throw new Error(`${item} is not an item of ${ASSIGNED} reviewed by ${REVIEWER}; this driver covers nothing else`);
  const names = { plan: `agent-work/${ASSIGNED}/plans/${item}.json`, layout: `agent-work/${ASSIGNED}/layouts/${item}.json` };
  const plan = read(names.plan), layout = read(names.layout);
  const parsed = AgentPlanSchema.parse(plan), parsedLayout = CanonicalLayoutSchema.parse(layout);
  if (parsed.sources.some(s => s.cut_after !== undefined)) throw new Error('Use code-point cuts, not source quotations in publicly pushed plans');
  if (parsed.punctuation_suggestions.length) throw new Error('Punctuation proposals require a separate review and must not be embedded in pushed plans');
  if (parsed.item !== item || parsed.author !== ASSIGNED || parsedLayout.author !== ASSIGNED || parsedLayout.item !== item)
    throw new Error('Plan or layout names another item or author');
  if (run(['rev-parse', '-q', '--verify', 'MERGE_HEAD']).status === 0) throw new Error('Resolve the existing merge before revising');
  const dataStatus = () => run(['status', '--porcelain', '-z', '--untracked-files=all', '--', 'data/']);
  const status = dataStatus(); if (status.status !== 0 || status.stdout) throw new Error('Commit or preserve all canonical data changes before revising');
  const dataRoot = path.join(root, 'data');
  for (const directory of [dataRoot, path.join(dataRoot, 'items'), path.join(dataRoot, 'row-splits'), path.join(dataRoot, 'texts')])
    if (fs.realpathSync(directory) !== directory) throw new Error(`Refusing canonical writes through a directory symlink: ${directory}`);
  const current = loadCorpus(dataRoot), pre = validateCorpus(current);
  if (pre.errors.length) throw new Error(`Fix current corpus errors first: ${pre.errors.join('; ')}`);
  ensureRoundScope(base, current, baseSha);
  const before = current.items.get(item), baseline = base.items.get(item), record = current.rowSplits.get(item);
  if (!before || !baseline || !record) throw new Error('A published item and current row mapping are required for a live revision');
  if (current.alignments.has(item) || before.review?.text || before.review?.ar_fa) throw new Error('A current human review or alignment needs separate migration');
  if (record.author !== ASSIGNED || record.baseline_item_sha256 !== parsed.item_sha256 ||
      JSON.stringify(restoreCanonicalItem(current, item)) !== JSON.stringify(baseline))
    throw new Error('Existing canonical work is not a reversible version of the frozen baseline');
  const head = gitCommit(must(['rev-parse', 'HEAD']).trim());
  const old = { plan: JSON.parse(gitFile(head, names.plan)), layout: JSON.parse(gitFile(head, names.layout)) };
  verifyCanonicalResult(base, current, old.plan, old.layout);
  const compiled = compileCanonicalSplit(base, plan, layout), prepared = prepareLiveRevision(base, current, item, compiled);
  ensurePriorAnchors(before, record, compiled.item, prepared.record);
  // History check 1: exactly what the shared tool would check (base..HEAD).
  verifyLiveRevisionHistory(baseSha, head, base, prepared.corpus, item, record, prepared.retired, prepared.newLive);
  // History check 2: the same check over HEAD plus agent-4's own branch. The
  // joining commit object is local and unreferenced; it is never pushed.
  const assignedTip = gitCommit(ASSIGNED_HISTORY);
  const joined = must(['commit-tree', `${head}^{tree}`, '-p', head, '-p', assignedTip, '-m', 'local history view for a follow-up check; not a branch'], {
    env: { ...process.env, GIT_AUTHOR_NAME: 'followup', GIT_AUTHOR_EMAIL: 'followup@invalid', GIT_COMMITTER_NAME: 'followup', GIT_COMMITTER_EMAIL: 'followup@invalid',
      GIT_AUTHOR_DATE: '2026-12-15T00:00:00Z', GIT_COMMITTER_DATE: '2026-12-15T00:00:00Z' } }).trim();
  verifyLiveRevisionHistory(baseSha, joined, base, prepared.corpus, item, record, prepared.retired, prepared.newLive);
  const versions = must(['log', '--full-history', '--format=%H', `${baseSha}..${joined}`, '--', `data/items/${item}.json`, `data/row-splits/${item}.json`]).split('\n').filter(Boolean).length;
  const checked = validateCorpus(prepared.corpus); if (checked.errors.length) throw new Error(`Refusing invalid revision: ${checked.errors.join('; ')}`);
  verifyCanonicalResult(base, prepared.corpus, plan, layout);
  const reviewHash = sha256(JSON.stringify({ protocol: 'ar-fa-followup-revision-review-v1', base: baseSha, head, assigned: ASSIGNED, acting: ACTING,
    item, before, previous: record, plan, layout, after: compiled.item, mapping: prepared.record, texts: [...compiled.texts] }));
  if (mode === 'apply') {
    if (!/^[a-f0-9]{64}$/.test(confirm ?? '') || confirm !== reviewHash) throw new Error('Confirmation hash is missing or stale; run preview again');
    const latest = run(['rev-parse', 'HEAD']), now = dataStatus();
    if (latest.status !== 0 || latest.stdout.trim() !== head || now.status !== 0 || now.stdout ||
        JSON.stringify(read(names.plan)) !== JSON.stringify(plan) || JSON.stringify(read(names.layout)) !== JSON.stringify(layout))
      throw new Error('Revision parent, drafts or canonical data changed after preview; preserve and retry');
    requireAgentBranch(root, ACTING, BASE);
    const itemFile = path.join(dataRoot, 'items', `${item}.json`), recordFile = path.join(dataRoot, 'row-splits', `${item}.json`);
    for (const file of [itemFile, recordFile, ...[...compiled.texts.keys()].map(id => path.join(dataRoot, 'texts', `${id.slice(1, 3)}.json`))])
      if (fs.existsSync(file) && fs.lstatSync(file).isSymbolicLink()) throw new Error(`Refusing to write a symlink: ${file}`);
    const changes = new Map([[itemFile, pretty(preserveKeyOrder(read(itemFile), compiled.item))],
      [recordFile, pretty(preserveKeyOrder(read(recordFile), prepared.record))]]);
    commit(prepared.corpus, changes, [], [...compiled.texts.keys()]);
  }
  const oldIds = new Set(before.rows.map(r => r.id));
  const lengths = row => Object.fromEntries(['ar', 'fa'].map(l => [l, row[l] === null ? null : Array.from(text(prepared.corpus, row[l])).length]));
  // IDs, pooled references, counts and offsets only: no source text is printed.
  process.stdout.write(JSON.stringify({ status: mode === 'preview' ? 'followup-revision-preview' : 'followup-revision-applied', item,
    assigned_author: ASSIGNED, acting_agent: ACTING, reviewer: REVIEWER, base: baseSha, parent: head,
    history_checked: { tool_scope: `${baseSha}..${head}`, extended_with: assignedTip, item_versions_in_extended_scope: versions },
    review_sha256: reviewHash, rows_before: before.rows.length, rows_after: compiled.item.rows.length,
    retired_rows: prepared.retired.map(a => ({ id: a.original.id, ar: a.ar, fa: a.fa })),
    new_live_rows: prepared.newLive.map(r => ({ id: r.id, kind: r.kind, code_points: lengths(r) })),
    unchanged_live_ids: compiled.item.rows.filter(r => oldIds.has(r.id)).length,
    insertions: { before: record.insertions?.length ?? 0, after: prepared.record.insertions?.length ?? 0 },
    aliases: { before: record.aliases?.length ?? 0, after: prepared.record.aliases?.length ?? 0 },
    new_text_values: compiled.texts.size,
    note: mode === 'preview' ? 'No files changed.' : 'data/ written. Earlier reviews of this item are stale; a fresh independent review is required.' }, null, 2) + '\n');
}
try { main(); } catch (error) { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; }
