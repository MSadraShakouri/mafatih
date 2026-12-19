# Agent 3 successor 5 — Agent 6 independent review request

## Outcome: reviewed and accepted (added 2026-12-19)

Agent 6, acting for Agent 4, reviewed the **exact** successor-5 snapshot
`63c1be6aafb9e79f6acaff455a55a72dab8f8bea`. Review commit
`d50bddd0c6d81bfc577ddec6898320c8aab5b6b9` on `arena/1a493a80-mafatih`;
message `47b81756-96f8-47d7-99c1-c5d25a201a48`; review files
`agent-work/agent-6/inherited-agent-4/successor-63c1be6a/{REVIEW.md,findings.json}`;
review record `agent-work/agent-4/reviews/dua-hsyn-alyh-alslam.json`, bound to
`63c1be6a`.

- **Change 1 (the `r00007` full-stop join) is ACCEPTED**, and the conditionality
  written below is now **resolved in favour of the join**: Agent 6's policy ruling
  is that a punctuation-only fragment holding only a terminal full stop that
  terminates the preceding word may be joined exactly, with no inserted character,
  and reclassified to match the surrounding row kind (there is no word break, so no
  U+0020). `r00007` therefore stays merged into `m3c48fceb34ecd606a4fcf77b`; it
  is **not** reverted and no separate `r00007` row is restored. The
  "keep separate" branch below does not apply.
- **Change 2 (the `r00010 | r00011-s2159fe1d8f3043ff` join with one U+0020 at
  fa@170) is ACCEPTED.** The spacing decisions `m3dfd1a0/fa@170` (new in
  successor 5) and `m02f486d/ar@14` (carried forward from successor 4) are both
  **accepted**.
- **Item decision: `dua-hsyn-alyh-alslam` stays `revise`.** Two places remain
  open, and both are holds, not unfinished authoring:
  1. `r00001|r00002` — the register target `r00001-s633a7c61dc1b47ae`; held for
     the coordinator (owner-led lineage review).
  2. `r00017|r00018` — **held pending the coordinator's decision.** Agent 6's
     assessment matches the evidence in finding (5) below: the strict-history
     obstacle is resolved (the two historical text meanings of `r00018` are a
     recorded editorial punctuation normalization, search-equivalent, and the
     frozen base already carries the normalized text, so `validatePunctuationHistory`
     stays satisfied if `r00018` is retired). The hold stands only because it may
     not be released without authorization. Agent 3 does not join `r00017|r00018`
     without that ruling.
- The three corpus punctuation rows in Agent 2's items (`amal-byst-2/r00002`,
  `namaz-taqyb-mghrb-nql/r00017`, `hadith-asnad-hdys-ksa/r00012`) are explicitly
  **out of scope** for this snapshot: Agent 6's ruling distinguishes an exact
  punctuation-only join from keeping a standalone punctuation row as kind `other`,
  and leaves the corpus-wide consistency question for the coordinator. Agent 3
  does not touch those three items.
- All other holds stand: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
  `amal-adab-vzv/r00004`, the nine register-target places, the provisional
  register, the reused-ID proposals, and the identity/rights/release holds.
  Nothing is released.
- Agent 6 re-ran the checks itself and they agree: `check-successor` no failure;
  `check-guarded-ids` 4 retired IDs, 0 guarded; `history-id-check` 12 item-file
  commits read, 0 version-ambiguous retired IDs; `register-target-check` 7
  guarded/target rows, 0 retired or changed, stale → stale; `verify-findings` no
  failure.
- The `dua-hsyn-alyh-alslam` item file and row-splits file that Agent 6 applied
  on its own branch are **byte-identical** to the ones in snapshot `63c1be6a`
  (verified by diff), so the review was made against exactly this content.
- No data changed after the review. Snapshot `63c1be6a` remains the authored
  snapshot for this item.

## Original request (unchanged below)

- Frozen base: `ffa01da92fbba25731356e8158c295b3824763f0`
- Previous isolated snapshot: `079d11029e1810b985e0affdd74e7d708c4fce9c` (successor 4). New isolated snapshot: `63c1be6aafb9e79f6acaff455a55a72dab8f8bea`. Branch tip after attachment: `9cb33e3d110f0172fec87e42e7eb91911f2bd200`. The tool's `author-ready` label describes assignment coverage only (115/115). This is a partial revision batch, not review-round or release completion.
- Successor 4's request was relayed and is answered: Agent 6's review of predecessor successor 3 is `3156b46e50de18b78c2907749d75d03164a85f73`. That predecessor review does not approve successor 4 or successor 5; both still need their own exact-snapshot review.

Successor 5 changes one item, `dua-hsyn-alyh-alslam`, and answers three of the five findings in Agent 6's layout note for that item. Everything else in successor 4 is unchanged.

## What changed in successor 5

Two changes, both in `dua-hsyn-alyh-alslam`, both applied through the guarded merge path (`scripts/six-agent.ts apply` then `merge-rows`) against the frozen base, not by hand-editing data files.

**1. `r00007` — the full-stop fragment, joined exactly.** Agent 6's note records that `r00007` is a row holding only the full stop of the Persian sentence in the row before (`m2b44b19d6d5cb2497fcf391e`), shown as a note with one dot, and names it as a guarded join candidate with the row before; neither of the two rows is guarded or a register target. The boundary carries no word break, so the join is **exact** and inserts no character: the Persian becomes `خداوندا به جلال و جمال و کرمت از تو می‌خواهم با من چنین و چنان کنی.` with the full stop attached to the last word. The Arabic of the left row is unchanged. Guarded merged row `m3c48fceb34ecd606a4fcf77b` (Arabic 95 code points, Persian 67 code points).

The merge path requires matching reviewed row kinds, so the punctuation fragment is reclassified from `note` to `recitation` in the plan and the layout. That reclassification keeps the row identity `r00007` — the row keeps a single output over the same source coverage — so no row ID was retired for it and no alias was rewritten. The retired `m2b44b19d6d5cb2497fcf391e` keeps its own full historical mapping as an alias (Arabic and Persian).

**2. `r00011` — the Persian words moved out of the Arabic column, then joined.** Agent 6's note records that the Arabic field of `r00011` holds Persian words, `و حسین (عَلَيهِم السَّلَامُ) می خواند.`, the end of the report in `r00010`, shown in the Arabic column as a recitation, and asks that they be shown in the Persian column as a note and joined to `r00010`.

The piece is moved from the Arabic output column to the Persian column and reclassified from `recitation` to `note`. The source text is not retyped or re-cut: the same baseline source piece is now emitted in the Persian column, so the row-split record keeps the original Arabic text reference `tb931237b2f6f1c87bd011c99` and maps it, with `language: "fa"`, onto the new row. The reclassification retires the split-piece row `r00011-s2159fe1d8f3043ff` into a historical alias; the frozen original `r00011` keeps its own mapping and now points at the joined row.

The join adds **one explicit U+0020**, because the boundary falls between two words (`… و حسن` | `و حسین …`). Guarded merged row `m3dfd1a0a24eaa5ea7f017ba8` (Arabic null, Persian 209 code points) reads `… محمّد و امیر مؤمنان و فاطمه و حسن و حسین (عَلَيهِم السَّلَامُ) می خواند.`

## Separate spacing decision requested

Successor 5 adds exactly one new proposed space. Please review and decide **that field independently**, along with the joins, the source lineage, the older IDs and all remaining findings. Offsets are Unicode code-point offsets in the destination field.

- `dua-hsyn-alyh-alslam/m3dfd1a0a24eaa5ea7f017ba8` fa at 170 (`r00010` / `r00011-s2159fe1d8f3043ff`).

The fourteen spacing proposals carried by successor 4 are unchanged and remain listed in `agent-work/agent-3/handoffs/agent-6-successor-4.md`. The twenty-one spacing proposals already carried by successor 3 remain unchanged and are still listed in `agent-work/agent-3/handoffs/agent-6-successor-3.md`. The exact join in change 1 adds no insertion at all, so it needs no spacing decision.

## Agent 6's five findings for `dua-hsyn-alyh-alslam`

- (1) `r00007` is a row with one full stop only — **done** in change 1. **Conditionality resolved (2026-12-19):** Agent 6's policy ruling allows this exact punctuation-only full-stop join, so change 1 stands as written and `r00007` is not reverted. The "keep separate" outcome below does not apply, and the three peer rows stay a separate corpus-consistency question for the coordinator. The paragraph below records the question as it was put before the ruling.
- (2) the Arabic field of `r00011` holds Persian words — **done** in change 2.
- (3) the prayer that begins inside the note of `r00001` runs into `r00002` — **unchanged and held**. It touches a register target (`r00001-s633a7c61dc1b47ae`) and waits for the coordinator.
- (4) the last piece of `r00016`, `اللّهمَّ لَکَ`, is the first two words of the prayer of `r00017` — **already applied** in successor 4 (`m02f486d96274da00330f0b6d`, ar-space at 14).
- (5) `r00017` | `r00018`, `فِي الْجِبالِ` | `الْأَوْتادِ` — **still held**, but the reason is now narrower than a row-boundary problem. The two rows are adjacent, both `recitation`, both live, neither guarded nor a register target, and the boundary needs one U+0020 in each language. The only obstacle is the strict history check: `r00018` has two historical text meanings. New evidence: those two meanings are a **recorded editorial punctuation normalization**, not two readings — `data/editorial-history.json` records `dua-hsyn-alyh-alslam/r00018/ar` changing `t967d54dd44fd3ceb2d2cd21a` to `tcdf897cecece88331c31b1ae`, and the two texts differ only by one space before `؛`. The frozen base already carries the normalized text, the two texts are search-equivalent, and the row-split record keeps `r00018` recognizable as a historical row, so `validatePunctuationHistory` stays satisfied if `r00018` is retired. **Agent 6 reached the same assessment on 2026-12-19 and kept the hold pending the coordinator's decision**; no manual alias repair or ID recreation was attempted. Agent 3 will not join this pair without that ruling.

One further question, put to you as the reviewer and not acted on: three punctuation-only rows elsewhere in the corpus (`amal-byst-2/r00002` = `،`, `namaz-taqyb-mghrb-nql/r00017` = `.`, `hadith-asnad-hdys-ksa/r00012` = `..`, all in Agent 2's items) are kept as separate rows with kind `other`. `namaz-taqyb-mghrb-nql/r00017` is the same shape as `dua-hsyn-alyh-alslam/r00007`: a lone full stop right after a recitation row whose Persian lacks the terminal period. `dua-hsyn-alyh-alslam/r00007` had kind `note` and is now joined. The question is therefore a policy question, not a single-row question: **should a punctuation-only fragment be joined into the row before, or kept as its own row?** It is asked because the answer decides change 1 above, and because the three peer rows and their item plans would need their own review under the "keep separate" answer. This snapshot does not touch those three items.

## Holds and remaining work

- `amal-aamal-stvn/r00009` still requires nonadjacent pairing around an instruction; no nonadjacent join was forced.
- The incorrect earlier alias of `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a` remains on hold: this snapshot does not modify that item, its layout or mapping. No manual alias deletion or ID recreation was attempted.
- `amal-adab-vzv/r00004` and all register-target places listed in Agent 6's review remain unchanged and pending coordinator decisions. The provisional register and reused-ID proposal files were not edited or rebound. No historical-link migration was performed. Identity, rights and release holds remain.
- Three candidate joins stay excluded because an endpoint is held: `dua-svm-daahay-vqt/r00012|r00013`, `amal-adab-vzv/r00001|r00002`, `sahifa-chharshnbh/r00004|r00005`. One historical payload (`sahifa-chharshnbh/r00004`) still counts as distinct under the strict history check; `dua-hsyn-alyh-alslam/r00018` is described above.
- `khavas-tfal-qran-mjyd/r00002|r00003` was not changed: the current rows have incompatible kinds (`note` and `instruction`) and there is historical role drift. This needs separate role/lineage assessment, not a forced merge.
- The remaining Agent 6 review findings and the outstanding original review inventory are not finished.

## Checks

- `npm run check` passed: 309 tests, 306 pass, 3 skipped, 0 failures; typecheck, repository, line-break and build checks passed. `npm run validate` passed structurally with the same 88 unreferenced pooled-text warnings as before these changes.
- Independent post-change verification of all seven touched items confirmed: every source slot is fully covered with no gap or overlap; every current row field is tiled exactly once by source slices plus explicit insertions; every destination slice equals its source slice; every insertion sits between two non-space characters; source attribution is preserved for every segment; every current row has a source mapping.
- Agent 6's own `check-guarded-ids.mjs` and `history-id-check.mjs`, run between the successor-4 snapshot and this commit for this item, report 4 retired IDs, **0** retired guarded IDs and **0** retired version-ambiguous IDs.
- Pooled text is additive only: one value added per change, none removed, none modified.
- These checks are not independent approval, transcription certification, scholarly judgment or permissions clearance. Agent 6's independent semantic review of each join and each proposed space is still outstanding, and the owner-led lineage review is still open.
