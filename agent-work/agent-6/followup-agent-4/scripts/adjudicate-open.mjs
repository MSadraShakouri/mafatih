// Read-only evidence for the open points in agent-5's review records of
// agent-4's items. It changes nothing in the repository; it writes one JSON
// file to the path given as the second argument.
//
//   node --import tsx agent-work/agent-6/followup-agent-4/scripts/adjudicate-open.mjs "$PWD" OUT.json
//
// What it establishes, per open record:
//  1. Earlier versions of a row under the same ID (agent-4's guard file, 199
//     observations): the chain of recorded edits in data/editorial-history.json
//     from the observed old text to the frozen text, the exact code-point
//     edit, and the old-offset -> current-row mapping, checked character by
//     character against the current rows. Also what the reader's resolver
//     answers for the row.
//  2. Escalated historical line breaks and marker moves: the recorded
//     correction, the exact place, what replaced the break, and where that
//     place is in the current rows.
// It needs complete Git history (the frozen base must be readable).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const root = path.resolve(process.argv[2] ?? '.');
const outFile = process.argv[3];
if (!outFile) throw new Error('usage: adjudicate-open.mjs REPO OUT.json');
process.chdir(root);
const BASE = 'ffa01da92fbba25731356e8158c295b3824763f0';
const imp = p => import(pathToFileURL(path.resolve(p)).href);
const { loadCorpus, text } = await imp('src/corpus.ts');
const { compileRowVersionFindings, rowVersion, itemVersionBinding } = await imp('src/row-version-safety.ts');
const { compileHistoricalVariantGuards } = await imp('src/historical-variant-guards.ts');
const { resolveVersionedRowAnchor } = await imp('web/row-split-anchor.ts');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 30 });
const cp = s => Array.from(s);
const hex = c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');

const corpus = loadCorpus();
const pool = {};
for (const f of fs.readdirSync('data/texts')) Object.assign(pool, read('data/texts/' + f));
const manifest = read('docs/split-assignments/assignments.json');
const group = manifest.groups.find(g => g.agent === 'agent-4');
const items = group.items.map(i => i.item);
const history = read('data/editorial-history.json');
const guards = read('agent-work/agent-4/proposals/historical-variant-guards.json');
const register = read('docs/split-assignments/row-version-findings.json');
const versions = compileHistoricalVariantGuards(corpus, guards, compileRowVersionFindings(corpus, register));
const baseItems = new Map();
const baseItem = id => { if (!baseItems.has(id)) baseItems.set(id, JSON.parse(git('show', `${BASE}:data/items/${id}.json`))); return baseItems.get(id); };

// ---- recorded edits, as edges previous -> replacement per item/row/language
const edges = new Map();
const addEdge = (item, row, language, previous, replacement, source) => {
  const k = [item, row, language].join('\0');
  if (!edges.has(k)) edges.set(k, []);
  edges.get(k).push({ previous, replacement, source });
};
for (const n of history.punctuation_normalizations) for (const c of n.changes) {
  if (c.location?.kind === 'item-row') addEdge(c.location.item, c.location.row, c.location.language, c.previous, c.replacement, `punctuation_normalizations/${n.rule} (${n.date})`);
}
for (const c of history.row_corrections) addEdge(c.item, c.row, c.language, c.previous, c.replacement, `row_corrections/${c.evidence}`);
for (const m of history.line_break_marker_moves) {
  addEdge(m.item, m.source_row, m.language, m.source_previous, m.source_replacement, `line_break_marker_moves/${m.evidence}`);
  addEdge(m.item, m.destination_row, m.language, m.destination_previous, m.destination_replacement, `line_break_marker_moves/${m.evidence}`);
}
function chain(item, row, language, from, to) {
  const list = edges.get([item, row, language].join('\0')) ?? [];
  const seen = new Set([from]); let frontier = [{ ref: from, steps: [] }];
  while (frontier.length) {
    const next = [];
    for (const node of frontier) {
      if (node.ref === to) return node.steps;
      for (const e of list) if (e.previous === node.ref && !seen.has(e.replacement)) { seen.add(e.replacement); next.push({ ref: e.replacement, steps: [...node.steps, e.source] }); }
    }
    frontier = next;
  }
  return null;
}

// ---- Myers diff over code points; returns operations with offsets
function diff(a, b) {
  const n = a.length, m = b.length, max = n + m, v = new Map([[1, 0]]), trace = [];
  let done = false;
  for (let d = 0; d <= max && !done; d++) {
    trace.push(new Map(v));
    for (let k = -d; k <= d; k += 2) {
      let x = (k === -d || (k !== d && (v.get(k - 1) ?? -1) < (v.get(k + 1) ?? -1))) ? (v.get(k + 1) ?? 0) : (v.get(k - 1) ?? 0) + 1;
      let y = x - k;
      while (x < n && y < m && a[x] === b[y]) { x++; y++; }
      v.set(k, x);
      if (x >= n && y >= m) { done = true; break; }
    }
  }
  const ops = []; let x = n, y = m;
  for (let d = trace.length - 1; d >= 0; d--) {
    const vv = trace[d], k = x - y;
    const pk = (k === -d || (k !== d && (vv.get(k - 1) ?? -1) < (vv.get(k + 1) ?? -1))) ? k + 1 : k - 1;
    const px = vv.get(pk) ?? 0, py = px - pk;
    while (x > px && y > py) { x--; y--; }
    if (d > 0) { if (x === px) { ops.push({ op: 'insert', a: x, b: y - 1, ch: b[y - 1] }); y--; } else { ops.push({ op: 'delete', a: x - 1, b: y, ch: a[x - 1] }); x--; } }
  }
  return ops.reverse();
}
const WS = new Set([' ', '\n', '\r', '\t', '\u00a0']);
// old index -> new index for every kept character, -1 for a removed one
function align(a, b) {
  const ops = diff(a, b), map = new Array(a.length).fill(-1);
  const deleted = new Set(ops.filter(x => x.op === 'delete').map(x => x.a)), inserted = new Set(ops.filter(x => x.op === 'insert').map(x => x.b));
  let bi = 0;
  for (let ai = 0; ai < a.length; ai++) { if (deleted.has(ai)) continue; while (inserted.has(bi)) bi++; if (a[ai] !== b[bi]) throw new Error('alignment is wrong'); map[ai] = bi++; }
  return { ops, map };
}

// ---- frozen offset -> current row and offset, through the committed mapping
function locate(item, row, language, offset) {
  const split = corpus.rowSplits.get(item);
  const rec = split ? [...split.rows, ...(split.aliases ?? [])].find(r => r.original.id === row) : undefined;
  if (rec) {
    for (const s of rec[language]) if (offset >= s.start && offset < s.end) return { row: s.row, language: s.language, offset: (s.target_start ?? 0) + offset - s.start };
    return null;
  }
  const live = corpus.items.get(item).rows.find(r => r.id === row);
  return live ? { row, language, offset } : null;
}
const liveText = (item, row, language) => { const r = corpus.items.get(item).rows.find(x => x.id === row); return r ? text(corpus, r[language]) : null; };
const liveKind = (item, row) => corpus.items.get(item).rows.find(x => x.id === row)?.kind ?? null;

// ---- 1. earlier versions under the same ID
const variants = [];
for (const [item, observations] of Object.entries(guards.items)) {
  if (!items.includes(item)) continue;
  const rowsForResolver = corpus.items.get(item).rows.filter(r => r.kind !== 'audio-reciter').map(r => ({ id: r.id, ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(item, r) }));
  const split = corpus.rowSplits.get(item), redirects = split ? [...split.rows, ...(split.aliases ?? [])] : [];
  for (const o of observations) {
    const frozenRef = baseItem(item).rows.find(r => r.id === o.row)?.[o.language];
    const oldText = pool[o.observed_text_ref], frozenText = pool[frozenRef];
    if (typeof oldText !== 'string' || typeof frozenText !== 'string') throw new Error(`${item}/${o.row}/${o.language}: text missing from the pool`);
    const a = cp(oldText), b = cp(frozenText), { ops, map } = align(a, b);
    const steps = chain(item, o.row, o.language, o.observed_text_ref, frozenRef);
    const changed = ops.map(x => x.ch);
    const klass = changed.every(c => WS.has(c)) ? 'whitespace-only' : 'other';
    // every kept old character must be the same character in a current row
    let verified = 0, wrong = 0, unlocated = 0;
    for (let ai = 0; ai < a.length; ai++) {
      if (map[ai] < 0) continue;
      const at = locate(item, o.row, o.language, map[ai]);
      if (!at) unlocated++;
      else { const t = liveText(item, at.row, at.language); if (t !== null && cp(t)[at.offset] === a[ai]) verified++; else wrong++; }
    }
    const deleted = new Set(ops.filter(x => x.op === 'delete').map(x => x.a));
    const entry = versions.get(item)?.find(e => e.id === o.row);
    const anchor = { row: o.row, language: o.language, offset: 0 };
    const plain = resolveVersionedRowAnchor(redirects, versions.get(item), anchor, rowsForResolver, true);
    const old = resolveVersionedRowAnchor(redirects, versions.get(item), { ...anchor, version: o.observed_commit }, rowsForResolver, true);
    const cur = entry?.current ? resolveVersionedRowAnchor(redirects, versions.get(item), { ...anchor, version: entry.current.snapshots[0] }, rowsForResolver, true) : null;
    variants.push({
      item, row: o.row, language: o.language, observed_commit: o.observed_commit, old_ref: o.observed_text_ref, frozen_ref: frozenRef,
      old_length: a.length, frozen_length: b.length,
      recorded_chain: steps, class: klass,
      edits: ops.map(x => ({ op: x.op, old_offset: x.a, frozen_offset: x.b, code_point: hex(x.ch) })),
      kept_characters: a.length - deleted.size, kept_found_in_current_rows: verified, kept_wrong: wrong, kept_unlocated: unlocated,
      reader: { no_version: plain.status, offers_current_text: plain.choices?.some(c => c.meaning === 'current') ?? false, old_version: old.status, current_version: cur?.status ?? null },
    });
  }
}

// ---- 2. open points of the review records
const context = (arr, at, n = 24) => arr.slice(Math.max(0, at - n), at).join('').replace(/\n/g, '⏎') + '‹' + (arr[at] === '\n' ? '⏎' : arr[at] ?? '') + '›' + arr.slice(at + 1, at + 1 + n).join('').replace(/\n/g, '⏎');
const records = [], lineBreaks = [], markerMoves = [], complete = [];
const isOpen = r => r.layout.decision !== 'accept' || r.semantic_review.sources.some(x => x.split !== 'accept' || x.kind !== 'accept') || (r.spacing_review ?? []).some(x => x.decision !== 'accept') || (r.semantic_review.issues ?? []).some(x => x.decision !== 'addressed');
const open = new Set(items.filter(i => isOpen(read(`agent-work/agent-5/reviews/${i}.json`))));
for (const item of items) {
  const review = read(`agent-work/agent-5/reviews/${item}.json`), plan = read(`agent-work/agent-4/plans/${item}.json`);
  const s = review.semantic_review, points = [];
  if (review.layout.decision !== 'accept') points.push({ type: 'layout', decision: review.layout.decision, note: review.layout.note });
  for (const x of s.sources) if (x.split !== 'accept' || x.kind !== 'accept') points.push({ type: 'source', row: x.row, language: x.language, split: x.split, kind: x.kind, note: x.note });
  for (const x of review.spacing_review ?? []) if (x.decision !== 'accept') points.push({ type: 'space', row: x.row, language: x.language, decision: x.decision, note: x.note });
  for (const x of s.issues ?? []) {
    const pi = plan.issues[x.index];
    if (x.decision !== 'addressed') points.push({ type: 'issue', index: x.index, kind: pi.kind, row: pi.row, language: pi.language, decision: x.decision, note: x.note });
    if (!open.has(item)) continue;
    const frozenRef = baseItem(item).rows.find(r => r.id === pi.row)?.[pi.language];
    if (pi.kind === 'historical-line-break') {
      const list = history.row_corrections.filter(c => c.item === item && c.row === pi.row && c.language === pi.language && c.evidence.startsWith('linebreak-'));
      if (!list.length) throw new Error(`${item}/${pi.row}/${pi.language}: no recorded line-break correction`);
      for (const c of list) {
        const a = cp(pool[c.previous]), b = cp(pool[c.replacement]), { ops, map } = align(a, b);
        const reaches = c.replacement === frozenRef ? [] : chain(item, pi.row, pi.language, c.replacement, frozenRef);
        const isFrozen = c.replacement === frozenRef;
        const breaks = [];
        for (let i = 0; i < a.length; i++) if (a[i] === '\n') {
          let l = i - 1; while (l >= 0 && (map[l] < 0 || WS.has(a[l]))) l--;
          let r = i + 1; while (r < a.length && (map[r] < 0 || WS.has(a[r]))) r++;
          const bl = l >= 0 ? map[l] : -1, br = r < a.length ? map[r] : b.length;
          const between = b.slice(bl + 1, br);
          const left = isFrozen && bl >= 0 ? locate(item, pi.row, pi.language, bl) : null, right = isFrozen && br < b.length ? locate(item, pi.row, pi.language, br) : null;
          const place = !isFrozen ? 'not-located' : br >= b.length ? 'end-of-field' : bl < 0 ? 'start-of-field' : !left || !right ? 'not-located' : left.row !== right.row ? 'row-boundary' : 'inside-row';
          breaks.push({
            old_offset: i, break_removed: map[i] < 0, between_the_two_words_now: between.map(hex), old_between: a.slice(l + 1, r).map(hex),
            old_context: context(a, i), frozen_context: br < b.length ? context(b, br) : context(b, b.length - 1),
            after_closing_punctuation: l >= 0 && /[.!؟?:؛»)\]]/.test(a[l]),
            next_is_punctuation_or_end: r >= a.length || /[.،؛:!؟?*\-]/.test(a[r]),
            words_stay_apart: between.length > 0 || r >= a.length || /[.،؛:!؟?*\-]/.test(a[r]),
            place, left_row: left ? { row: left.row, kind: liveKind(item, left.row) } : null, right_row: right ? { row: right.row, kind: liveKind(item, right.row) } : null,
          });
        }
        lineBreaks.push({ item, row: pi.row, language: pi.language, issue_index: x.index, reviewer_decision: x.decision, evidence: c.evidence, reason: c.reason, previous: c.previous, replacement: c.replacement, replacement_is_frozen_text: isFrozen, later_recorded_edits_to_frozen: reaches,
          non_whitespace_edits: ops.filter(o => !WS.has(o.ch)).map(o => ({ op: o.op, code_point: hex(o.ch), old_offset: o.a })), breaks });
      }
    } else if (pi.kind === 'historical-marker-move') {
      const list = history.line_break_marker_moves.filter(m => m.item === item && m.language === pi.language && (m.source_row === pi.row || m.destination_row === pi.row));
      if (!list.length) throw new Error(`${item}/${pi.row}/${pi.language}: no recorded marker move`);
      for (const m of list) {
        const role = m.source_row === pi.row ? 'source' : 'destination';
        const prev = pool[m[role + '_previous']], repl = pool[m[role + '_replacement']];
        const { ops } = align(cp(prev), cp(repl));
        const reaches = m[role + '_replacement'] === frozenRef ? [] : chain(item, pi.row, pi.language, m[role + '_replacement'], frozenRef);
        const at0 = locate(item, pi.row, pi.language, 0);
        markerMoves.push({ item, row: pi.row, language: pi.language, issue_index: x.index, reviewer_decision: x.decision, role, marker: m.marker, other_row: role === 'source' ? m.destination_row : m.source_row, evidence: m.evidence, reason: m.reason,
          edits: ops.map(o => ({ op: o.op, code_point: hex(o.ch), old_offset: o.a })), only_markers_and_spacing_changed: ops.every(o => o.ch === '*' || o.ch === '-' || WS.has(o.ch)),
          replacement_is_frozen_text: m[role + '_replacement'] === frozenRef, later_recorded_edits_to_frozen: reaches,
          frozen_starts_with_marker: cp(pool[frozenRef])[0] === m.marker, frozen_ends_with_marker: cp(pool[frozenRef].trimEnd()).at(-1) === m.marker,
          first_current_row: at0 ? { row: at0.row, kind: liveKind(item, at0.row), text_there: cp(liveText(item, at0.row, at0.language) ?? '').slice(at0.offset, at0.offset + 30).join('') } : null });
      }
    }
  }
  const v = variants.filter(x => x.item === item);
  if (!points.length) { complete.push({ item, earlier_versions: v.length, register_ids: register.items[item]?.rows.length ?? 0, register_binding_is_current: register.items[item] ? itemVersionBinding(corpus.items.get(item), corpus.rowSplits.get(item)) === register.items[item].target_sha256 : null, recorded_line_break_issues: plan.issues.filter(i => i.kind === 'historical-line-break').length }); continue; }
  records.push({
    item, author_commit: review.author_commit, open_points: points,
    earlier_versions: { observations: v.length, rows: [...new Set(v.map(x => `${x.row}/${x.language}`))] },
    register_ids: register.items[item]?.rows.length ?? 0,
    register_binding_is_current: register.items[item] ? itemVersionBinding(corpus.items.get(item), corpus.rowSplits.get(item)) === register.items[item].target_sha256 : null,
    line_breaks: lineBreaks.filter(l => l.item === item).reduce((n, l) => n + l.breaks.length, 0), marker_moves: markerMoves.filter(m => m.item === item).length,
  });
}

// ---- 3. register IDs of agent-4's items whose binding is stale: are the recorded
// candidate places still the same characters, and if a target row is gone,
// where are those characters now
function locateRow(item, row, language, offset, depth = 0) {
  const live = corpus.items.get(item).rows.find(r => r.id === row);
  if (live) return { row, language, offset };
  if (depth > 4) return null;
  const split = corpus.rowSplits.get(item);
  const rec = split ? [...split.rows, ...(split.aliases ?? [])].find(r => r.original.id === row) : undefined;
  if (!rec) return null;
  for (const seg of rec[language]) if (offset >= seg.start && offset < seg.end) return locateRow(item, seg.row, seg.language, (seg.target_start ?? 0) + offset - seg.start, depth + 1);
  return null;
}
const registerRecheck = [];
for (const item of items) {
  const group = register.items[item]; if (!group) continue;
  const bound = itemVersionBinding(corpus.items.get(item), corpus.rowSplits.get(item)) === group.target_sha256;
  if (bound) continue;
  const split = corpus.rowSplits.get(item), aliasIds = new Set((split?.aliases ?? []).map(r => r.original.id)), liveIds = new Set(corpus.items.get(item).rows.map(r => r.id));
  for (const cand of group.rows) {
    let total = 0, same = 0, moved = 0, lost = 0; const rows = new Set();
    for (const language of ['ar', 'fa']) {
      const ref = cand.original[language]; if (ref === null) continue;
      const old = cp(pool[ref]); total += old.length;
      for (const seg of cand[language]) for (let i = seg.start; i < seg.end; i++) {
        const direct = liveIds.has(seg.row);
        const at = locateRow(item, seg.row, seg.language, seg.target_start + i - seg.start);
        const t = at ? liveText(item, at.row, at.language) : null;
        if (t !== null && cp(t)[at.offset] === old[i]) { direct ? same++ : moved++; rows.add(at.row); } else lost++;
      }
    }
    registerRecheck.push({ item, id: cand.id, snapshots: cand.snapshots.length, old_characters: total, at_the_recorded_place: same, reached_through_a_later_alias: moved, not_found: lost, current_rows: [...rows],
      id_is_live_now: liveIds.has(cand.id), id_has_an_alias_now: aliasIds.has(cand.id) });
  }
}

// ---- 4. every earlier text of a frozen row ID in the history before the frozen
// base, for all 115 items: is the row ID guarded, and is the edit recorded
const guardedIds = new Set(); for (const [item, obs] of Object.entries(guards.items)) for (const o of obs) guardedIds.add(item + '\0' + o.row);
const registerIds = new Set(); for (const [item, g] of Object.entries(register.items)) for (const r of g.rows) registerIds.add(item + '\0' + r.id);
const historyScan = [], seenOld = new Set(); let commitsRead = 0;
function readerAnswer(item, row, language, version) {
  const rowsForResolver = corpus.items.get(item).rows.filter(r => r.kind !== 'audio-reciter').map(r => ({ id: r.id, ar: text(corpus, r.ar), fa: text(corpus, r.fa), version: rowVersion(item, r) }));
  const split = corpus.rowSplits.get(item), redirects = split ? [...split.rows, ...(split.aliases ?? [])] : [];
  return resolveVersionedRowAnchor(redirects, versions.get(item) ?? [], { row, language, offset: 0, ...(version ? { version } : {}) }, rowsForResolver,
    guardedIds.has(item + '\0' + row) || registerIds.has(item + '\0' + row)).status;
}
for (const item of items) {
  const file = `data/items/${item}.json`, frozen = new Map(baseItem(item).rows.map(r => [r.id, r]));
  for (const commit of git('log', '--format=%H', BASE, '--', file).trim().split('\n').filter(Boolean)) {
    if (commit === BASE) continue;
    let old; try { old = JSON.parse(git('show', `${commit}:${file}`)); } catch { continue; }
    commitsRead++;
    for (const r of old.rows) {
      const b = frozen.get(r.id); if (!b) continue;
      for (const language of ['ar', 'fa']) {
        if (r[language] === b[language]) continue;
        const key = [item, r.id, language, r[language]].join('\0'); if (seenOld.has(key)) continue; seenOld.add(key);
        const oldText = r[language] === null ? '' : pool[r[language]], frozenText = b[language] === null ? '' : pool[b[language]];
        const have = typeof oldText === 'string' && typeof frozenText === 'string';
        const steps = have && r[language] !== null && b[language] !== null ? chain(item, r.id, language, r[language], b[language]) : null;
        const ops = have ? align(cp(oldText), cp(frozenText)).ops : null;
        historyScan.push({ item, row: r.id, language, seen_in_commit: commit, old_ref: r[language], frozen_ref: b[language], old_text_in_pool: have,
          recorded_chain: steps, class: !ops ? 'unknown' : ops.every(o => WS.has(o.ch)) ? 'whitespace-only' : ops.every(o => WS.has(o.ch) || o.ch === '*' || o.ch === '-') ? 'markers-and-whitespace' : 'other',
          changed_code_points: ops ? ops.length : null,
          row_id_in_guard_file: guardedIds.has(item + '\0' + r.id), row_id_in_register: registerIds.has(item + '\0' + r.id), record_is_open: open.has(item),
          reader: { no_version: readerAnswer(item, r.id, language), old_commit_as_version: readerAnswer(item, r.id, language, commit) } });
      }
    }
  }
}

const count = (list, f) => list.reduce((m, x) => { const k = f(x); m[k] = (m[k] ?? 0) + 1; return m; }, {});
const allBreaks = lineBreaks.flatMap(l => l.breaks);
const out = {
  format_version: 1,
  scope: "Evidence for the open points in agent-5's review records of agent-4's 115 items. Read-only. It is the acting author's evidence, not a review, not a scholarly or rights statement.",
  head: git('rev-parse', 'HEAD').trim(), frozen_base: BASE,
  summary: {
    open_records: records.length,
    complete_records: complete.length,
    complete_records_with_the_same_kinds_of_history: {
      with_earlier_versions_under_the_same_id: complete.filter(c => c.earlier_versions).map(c => `${c.item} (${c.earlier_versions})`),
      with_register_ids_and_a_stale_binding: complete.filter(c => c.register_ids && c.register_binding_is_current === false).map(c => `${c.item} (${c.register_ids})`),
      with_recorded_line_break_issues: complete.filter(c => c.recorded_line_break_issues).map(c => `${c.item} (${c.recorded_line_break_issues})`),
    },
    open_records_without_history_evidence: records.filter(r => !r.earlier_versions.observations && !r.line_breaks && !r.marker_moves && !r.register_ids).map(r => r.item),
    open_points: count(records.flatMap(r => r.open_points), p => p.type === 'issue' ? `issue:${p.kind}` : p.type),
    earlier_versions: {
      observations: variants.length, rows: new Set(variants.map(v => `${v.item}/${v.row}`)).size, items: new Set(variants.map(v => v.item)).size,
      with_recorded_chain: variants.filter(v => v.recorded_chain).length,
      chain_sources: count(variants.flatMap(v => v.recorded_chain ?? ['none']), s => s),
      class: count(variants, v => v.class),
      changed_code_points: count(variants.flatMap(v => v.edits), e => `${e.op} ${e.code_point}`),
      kept_characters: variants.reduce((n, v) => n + v.kept_characters, 0),
      kept_found_in_current_rows: variants.reduce((n, v) => n + v.kept_found_in_current_rows, 0),
      kept_wrong: variants.reduce((n, v) => n + v.kept_wrong, 0), kept_unlocated: variants.reduce((n, v) => n + v.kept_unlocated, 0),
      reader_no_version: count(variants, v => `${v.reader.no_version}${v.reader.offers_current_text ? ' (offers the current text)' : ''}`),
      reader_old_version: count(variants, v => v.reader.old_version), reader_current_version: count(variants, v => String(v.reader.current_version)),
    },
    line_breaks: {
      corrections: lineBreaks.length, breaks: allBreaks.length, by_evidence: count(lineBreaks, l => l.evidence), by_reviewer_decision: count(lineBreaks, l => l.reviewer_decision),
      breaks_removed: allBreaks.filter(b => b.break_removed).length,
      between_the_two_words_now: count(allBreaks, b => b.between_the_two_words_now.join(' ') || 'nothing'),
      replacement_is_frozen_text: lineBreaks.filter(l => l.replacement_is_frozen_text).length,
      corrections_with_non_whitespace_edits: lineBreaks.filter(l => l.non_whitespace_edits.length).length,
      after_closing_punctuation: allBreaks.filter(b => b.after_closing_punctuation).length,
      place_now: count(allBreaks, b => b.place),
      words_stay_apart: allBreaks.filter(b => b.words_stay_apart).length,
      inside_a_row_after_closing_punctuation: allBreaks.filter(b => b.place === 'inside-row' && b.after_closing_punctuation).length,
    },
    register_recheck: {
      items: count(registerRecheck, r => r.item), ids: registerRecheck.length,
      old_characters: registerRecheck.reduce((n, r) => n + r.old_characters, 0),
      at_the_recorded_place: registerRecheck.reduce((n, r) => n + r.at_the_recorded_place, 0),
      reached_through_a_later_alias: registerRecheck.reduce((n, r) => n + r.reached_through_a_later_alias, 0),
      not_found: registerRecheck.reduce((n, r) => n + r.not_found, 0),
      ids_fully_found: registerRecheck.filter(r => r.not_found === 0 && r.old_characters > 0).length,
      ids_live_now: registerRecheck.filter(r => r.id_is_live_now).map(r => `${r.item}/${r.id}`), ids_with_an_alias_now: registerRecheck.filter(r => r.id_has_an_alias_now).map(r => `${r.item}/${r.id}`),
    },
    history_scan: {
      note: 'every commit before the frozen base that touched one of the 115 item files; a row counts when its ID is in the frozen base with another text',
      item_file_versions_read: commitsRead, earlier_texts: historyScan.length, rows: new Set(historyScan.map(h => h.item + '/' + h.row)).size, items: new Set(historyScan.map(h => h.item)).size,
      class: count(historyScan, h => h.class), with_recorded_chain: historyScan.filter(h => h.recorded_chain).length,
      row_id_guarded: count(historyScan, h => h.row_id_in_guard_file ? 'guard file' : h.row_id_in_register ? 'register' : 'not guarded'),
      rows_not_guarded: [...new Set(historyScan.filter(h => !h.row_id_in_guard_file && !h.row_id_in_register).map(h => `${h.item}/${h.row}`))],
      items_not_guarded: count(historyScan.filter(h => !h.row_id_in_guard_file && !h.row_id_in_register), h => `${h.item}${h.record_is_open ? ' (open record)' : ' (complete record)'}`),
      reader_for_rows_not_guarded: count(historyScan.filter(h => !h.row_id_in_guard_file && !h.row_id_in_register), h => `no version: ${h.reader.no_version}; old commit as version: ${h.reader.old_commit_as_version}`),
      other_class: historyScan.filter(h => h.class === 'other' || h.class === 'unknown').map(h => `${h.item}/${h.row}/${h.language} ${h.changed_code_points} code points${h.recorded_chain ? ', recorded' : ', no recorded chain'}${h.row_id_in_guard_file || h.row_id_in_register ? ', guarded' : ', not guarded'}`),
    },
    marker_moves: { entries: markerMoves.length, only_markers_and_spacing_changed: markerMoves.filter(m => m.only_markers_and_spacing_changed).length, replacement_is_frozen_text: markerMoves.filter(m => m.replacement_is_frozen_text).length },
  },
  records, complete_records: complete, earlier_versions: variants, line_breaks: lineBreaks, marker_moves: markerMoves, register_recheck: registerRecheck, history_scan: historyScan,
};
fs.writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify(out.summary, null, 1));
