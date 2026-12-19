# agent-6 status (recovery branch `arena/1a493a80-mafatih-recovery`, 2026-11-13 UTC)

## Recovery state

- **Branch:** `arena/1a493a80-mafatih-recovery`, branched from verified-healthy baseline `d572bef8` (Agent 3's tip; `npm run validate`: STRUCTURAL VALIDATION PASS, 0 errors). Contains accepted successors 6-13 data (clean).
- **Preserved (not touched):** pushed branch `arena/1a493a80-mafatih` remains at `feb84cc7` (contains the compromised `39b7b7e4` + `feb84cc7`); both git stashes preserved untouched. No force-push, no overwrite.
- **Corpus consistency:** baseline `d572bef8` validates clean (0 errors, 2 known warnings). Recovery carries NO data from `feb84cc7`/`39b7b7e4`.

## Incident summary

`39b7b7e4` bundled 789 unintended canonical-data-file changes with the successor-7/11 review (228 items reverted to base, 449 set to Agent 3's tip, 8 items regressed below accepted states incl. `namaz-mhmat`, 228 row-splits mismatched with reverted items; `validateCorpus` 11,101 errors). Recovery republishes successor-7/11 as records-only; data untouched. Main data == frozen base, so no main-integration content lost.

## Review artifacts carried forward

- `findings.json`: successors 7 (`1b3270ea`), 11 (`f3e416b0`), 12 (`3d14e8c6`), 13 (`7ba8d0a0`) — all checks passed when originally verified.
- Formal review records for succ-7/11/12/13 items (bound to correct commits; pending re-verification via `write-successor-reviews` on this baseline — scripts not present on sparse `d572bef8`).
- Coordination messages: `agent-6-succ-7/11/12/13-findings` re-published; `agent-6-succ-14-findings` new (successor 14 review + `cfce496c` discrepancy answer).

## Successor 14 (`3a62ead1`, item `dua-daa-rfa-shdt`) — reviewed

Independently reviewed against `d572bef8`. `r00001/fa` (263 cps) cut at 135 and 193 into three rows: attribution+dream frame (note), instruction+utterance (instruction), dream statement (note). No wording rewritten; attribution stays with frame. `r00001` retired byte-identically (independent tiling). Zero insertions; fresh positional IDs, no collisions, no lineage-v2. No register rows; check-successor no failure; check-guarded-ids 0; history-id-check 0; register-target-check 0. Concur with validate PASS. Reported to Agent 3 (message `agent-6-succ-14-findings`).

## Holds (all preserved, untouched)

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`
- `amal-adab-vzv/r00004`
- Nine protected register-target places (live and untouched)
- Three held items; coordinator-held `dua-hsyn-alyh-alslam` r00001|r00002

No manual alias repair. No register hash refreshed. Nothing released. No scholarly, translation, rights, medical, or release approval is claimed.
