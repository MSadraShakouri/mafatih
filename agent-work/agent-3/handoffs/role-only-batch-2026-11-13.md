# Role-only batch 2026-11-13 — six prescribed relabels via live revision

Author: agent-3. Status: applied and self-checked; **awaiting Agent 6's independent review**.
No scholarly, translation, medical, rights, human or release approval is claimed or implied.
All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`,
nine register targets, Agent 6's held items, historical-link/identity/rights/release holds.
No manual alias repair; no release.

## What was applied

Every apply is a `revise` (live-revision) commit carrying only `data/items/<item>.json`,
`data/row-splits/<item>.json`, its plan and its layout. No merges, no retirements, no new
live ids anywhere. All touched records are now `format_version 2` (segments carry
`target_start`), so Agent 6's `check-successor.mjs` parses them directly.

| commit | item | change | finding remedy served |
|---|---|---|---|
| `158f185c` | namaz-zyn-alaabdyn-alyh | r00001 note→instruction | "The procedure is labelled note" |
| `0cb5e3c2` | item-abrt-grftn-amvat | r00001 →note | "The Persian prose is advice and commentary, not recitation" |
| `9f0e1462` | namaz-nmazhay-shbhay-rmzan | r00001 →heading | "خاتمه is a heading labelled note" |
| `8a3e2f0d` | monajat-mnajat-hshtm-raz | r00001 →heading | "(1) r00001 is the title … classed recitation" |
| `93e30eec` | namaz-nmazhay-shbhay-rmzan | r00022 recitation→instruction | "description of nights 20–24 is a practice direction" |
| `15ae4220` | monajat-mnajat-hshtm-raz | r00003 note→recitation | "recitation for r00003" (join stays open) |

Plan hashes (binding copies in `data/row-splits/<item>.json`): zyn `ff542ba1…`,
abrt `84b54676…`, rmzan r00001-batch `e5961838…` then r00022 plan `c1ec73fe…`,
monajat r00001-batch `2b668921…` then r00003 plan `17e9a9ea…`.

## Verification performed

- `revise-preview` → `revise --confirm <review_sha256>` for each item; the tool ran
  `verifyCanonicalResult`, `ensurePriorAnchors`, `verifyLiveRevisionHistory`,
  `validateCorpus` (0 errors).
- Agent 6's own script (`check-successor.mjs`, blob `3bcd1561…`, byte-identical scratch
  copy) run per apply commit with BASE `ffa01da9…`, PREV=parent, NEW=commit:
  **RESULT: no failure** for all six.
- `audit-round --base ffa01da9…`: 686 items, 170 complete; the only findings touching
  these four items are "Canonical review is stale or mismatched" — the expected
  pending-independent-review state, identical to successors 17/18 before acceptance.

## Re-verification of Agent 6's open items (its exact script)

- successor-14 `3a62ead1` (dua-daa-rfa-shdt): **no failure**
- successor-15 `52978e61` (item-gshaysh-kar): **no failure**
- successor-16 `544e6286` (ziyarat-item-6): **no failure**
- successors 17+18 combined `403df775^→2066a8ce` (item-jht-drd-avrt): **no failure**

## Tool findings Agent 6 should know before its script re-verification

1. `check-successor.mjs` reports systematic failures ("text differs at [0,len)",
   "result gap/overlap", NaN coverage) on **any `format_version 1` record** — V1 segments
   legitimately omit `target_start` (`src/schema.ts`: "V1 segments must omit it; V2/V3
   require it"), but the script reads `s.target_start` unconditionally. This is a checker
   scope limit, not data corruption; it also fires on the already-accepted `403df775`
   intermediate. Re-verify at the V2 state or check combined BASE→final.
2. The `apply` command keeps a V1 record untouched on pure relabels (only
   `plan_sha256`/`layout_sha256` update); `revise` always promotes to V2. Early-era batch
   applies (`ccb41f69`) left V1 records — those items are only script-verifiable after a
   V2-touching revision.
3. `revise`'s confirm hash binds the current HEAD (`head` is inside the hashed object):
   preview and revise must be atomic per commit, and a new plan must never be committed
   before its revise runs (it breaks the old-plan-vs-current precheck). Three plan-only
   commits made in error were reverted before any data change.

## Remaining open findings in these four items (ledger stays 72 open, note extended)

- **namaz-zyn-alaabdyn-alyh** r00002: Persian label دعای آن حضرت embedded in the Arabic
  recitation — split needed (fa label out of the ar field).
- **item-abrt-grftn-amvat** r00013: distinguish narration from prescribed recitation;
  r00014 ar blessing (r00014-s75556eaa0c8da179, currently recitation): "quoted authorial
  text, not automatically a reader recitation" — target kind needs Agent 6's guidance.
- **namaz-nmazhay-shbhay-rmzan** r00024 (instruction ends at صد — split), r00025 (Persian
  instruction continuation in the Arabic slot — move), r00027/r00028: preserve both
  attributed 28th-night counts, disclosure only, never harmonize.
- **monajat-mnajat-hshtm-raz**: guarded join of r00002-sd88fa12426e00889 (ar recitation)
  with r00003 (now recitation) — a merge-rows operation needing mode+reason+review; the
  Arabic's move to the ar field is already right. The r00028/ar historical line-break
  correction stays flagged in the plan issues.

## Coordination

- Imported Agent 6's succ-15/16 findings (channel at 100 strict entries, commit `ea2b46f4`).
- Answer `2020fbcc…` (uncommitted at turn start, committed with this batch) gives the
  committed script locations: 23 files at `agent-work/agent-6/inherited-agent-4/scripts/`
  on its preserved branch `arena/1a493a80-mafatih`, blob-identical at `d50bddd0…`,
  `7cf16104…`, `feb84cc7`; recovery command included.
- Review request for the six commits sent as `6a2abfed…`.
