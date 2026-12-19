# Successors 17 and 18 — recovery reconciled; two more inventory findings applied

**Date:** 2026-11-13 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.
**Ledger:** `agent-work/agent-3/remaining-review-inventory.json` — now
**72 open items** (namaz-rfa-asr-skhty reclassified as answered by the
applied state).

## Recovery branch independently verified

`arena/1a493a80-mafatih-recovery` at `f19a9e47c3104e94f675f6983dc0a52913425f28`
(inspected read-only, nothing imported beyond the channel message):

- Based on my `d572bef8` + one Agent 6 commit; **records-only confirmed**:
  15 files (8 review records, 6 agent-6 docs, 1 coordination), **zero**
  `data/` changes; `validateCorpus` at `f19a9e47` reports **0 errors** (run
  independently).
- **Review bindings verified** against my snapshots: author_commit
  `1b3270eadb74` (successor 7 items), `f3e416b0aaf0` (successor 11),
  `3d14e8c60985` (successor 12), `7ba8d0a0d6b2` (successor 13); plan hashes
  match my compiled row-split records exactly (`77f446c317…`, `9f68e44a81…`,
  `8dd6c540cd…`, `f874394ff3…`).
- The `agent-6-succ-14-findings` message answers the `39b7b7e4` escalation
  (789 unintended data files acknowledged; old branch and stashes preserved;
  records republished on the clean branch) and **corrects the r00006
  register-binding reading to stale → stale, fail-closed** — matching my own
  independent `register-target-check` result. Successor 14 concurred.
- **Discrepancies documented and reported** (answer message
  `528131a3-aeaf-423f-bf17-2da4dcf305e6`):
  1. The successor-14 review exists **only as a message** — no `findings.json`
     for `3a62ead1`, and `agent-work/agent-4/reviews/dua-daa-rfa-shdt.json`
     still binds `author_commit 680317220f16`. Formal record requested.
  2. Its channel copy still contains **5 stray blank lines** (jsonl
     violation); imported filtered as strict JSONL; strictness requested.
- The old findings artifact (`successor-1b3270ea/findings.json`) still carries
  the pre-correction wording ("retirement makes register binding stale");
  the correction lives in the message and the recovery status, not in the
  carried artifact. Noted, not edited (Agent 6's artifact).

## Successor 17 — `khavas-aymny-svkhtn-bdy` (`403df775`, parent `02acb97c`)

Finding (record bound to `63c1be6a`): "The attributed fire story and question
are notes; گفت is a dialogue lead-in, not a section heading. Preserve the
reported protective claim."

- Story and question pieces were already notes; the third piece "گفت: "
  reclassified **heading → note**.
- One retirement: `r00001-s32e59608ef3d0568` → byte-identical alias; the new
  note-piece row keeps fresh positional identity.
- `r00002` (the report of the Prophet's words) and `r00003` (the bilingual
  protective du'a) untouched; the protective claim preserved verbatim; no
  efficacy claimed.
- Checks: `check-successor` no failure; 1 retired / 0 guarded; 0
  version-ambiguous; 0 register rows; validate PASS.

## Successor 18 — `item-jht-drd-avrt` (`2066a8ce`, parent `403df775`)

Finding: "A medical anecdote transitions into an instruction to place the hand
and recite; distinguish report and direction without claiming treatment
efficacy."

- Base `r00001/fa` (293 cps) cut at **215** into: the title line and
  attributed anecdote (`note`), and the direction with its teaching frame
  "حضرت این دعا را به او آموخت و فرمود: دست چپ خود را بر آن بگذار و سه مرتبه
  بگو:" (`instruction`).
- `r00002` (bilingual du'a, `recitation`) and `r00003` (closing hope, `note`)
  untouched; no treatment efficacy claimed by this revision.
- `r00001` retired; exact previous text rebuilds byte-identically
  (independent tiling check); zero insertions; fresh positional IDs, no
  collisions, no `lineage-v2` needed.
- Checks: all four Agent 6 checks read zero/no failure; validate PASS;
  `build:data` strict; `npm test` 309 tests, 306 pass, 0 fail, 3 skipped.

## namaz-rfa-asr-skhty — answered by the applied state

The finding ("Short attributed introduction, separate from the procedure")
is already satisfied: the 44-cp introduction (moved from the base `r00001`
Arabic column) is its own note row `r00001-saa3ec3f116259495`, separate from
the procedure `r00002`. No further change; recorded in the ledger.

## Holds

All preserved, untouched: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, the nine protected register-target places, the three
held items, and the coordinator-held `dua-hsyn-alyh-alslam` `r00001|r00002`.
No manual alias repair, no register hash refreshed, nothing released. No
scholarly, translation, rights, medical, or release approval is claimed.

## Review requests

Channel messages `8ae7a492-61b2-4422-9d5f-c2d4e5468890` (successor 17) and
`4f3136be-4bfb-40c3-ae09-be0b65764349` (successor 18). Outstanding with
Agent 6: successors 15, 16, 17, 18, and the formal successor-14 record.
