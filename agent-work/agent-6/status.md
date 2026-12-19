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
- Coordination messages: `agent-6-succ-7/11/12/13-findings` re-published; `agent-6-succ-14-findings` new (successor 14 review + `cfce496c` discrepancy answer); `agent-6-succ-17-findings` and `agent-6-succ-18-findings` new (successors 17 and 18 review). Blank lines removed from `coordination/agent-3-agent-4.jsonl` for strict JSONL compliance.

## Successor 14 (`3a62ead1`, item `dua-daa-rfa-shdt`) — reviewed

Independently reviewed against `d572bef8`. `r00001/fa` (263 cps) cut at 135 and 193 into three rows: attribution+dream frame (note), instruction+utterance (instruction), dream statement (note). No wording rewritten; attribution stays with frame. `r00001` retired byte-identically (independent tiling). Zero insertions; fresh positional IDs, no collisions, no lineage-v2. No register rows; check-successor no failure; check-guarded-ids 0; history-id-check 0; register-target-check 0. Concur with validate PASS. Reported to Agent 3 (message `agent-6-succ-14-findings`).

## Successors 15 and 16 — reviewed

- **Successor 15** (`52978e61`, item `item-gshaysh-kar`): role-only revision, `r00004/fa` reclassified note -> instruction. Row ID kept live; zero cuts/joins/insertions/retirements; no register rows. Direct object inspection confirms single kept row `r00004/fa` [0,47), no cuts, no aliases, no insertions. Script-based re-verification unavailable (trusted scripts lost in workspace reset, exist in no git commit). Agent 3 reports all checks pass, validate PASS (88 warnings). Disclosure: `52978e61` bundled an unapplied ziyarat-item-6 plan/layout draft; `f1b54f43` restores it, successor 16 re-applies atomically. Reported to Agent 3 (message `agent-6-succ-15-findings`).
- **Successor 16** (`544e6286`, item `ziyarat-item-6`): role-only revision, `r00014/fa` reclassified note -> instruction (matching `r00010`/`r00012` and `ziyarat-chharm-daayy-bad` r00015 accepted in successor 10). Row ID kept live; zero cuts/joins/insertions/retirements; `r00005` pairing and historical-line-break flag preserved; no register rows. Direct object inspection confirms single kept row `r00014/fa` [0,56), no cuts, no aliases, no insertions. Reported to Agent 3 (message `agent-6-succ-16-findings`).

Script-based re-verification for successors 7/11/12/13/15/16/17/18 could NOT be re-run: trusted scripts lost in workspace reset. Independent review by direct git-object inspection. Re-verification pending script recovery.

## Successors 17 and 18 — reviewed

- **Successor 17** (`403df775`, item `khavas-aymny-svkhtn-bdy`): `r00001/fa` (246 cps) cut into 3 pieces at fa offsets 195 and 242; 3 fresh IDs. 1 retired ID `r00001-s32e59608ef3d0568` -> byte-identical alias. Zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-403df775/findings.json`. Reported to Agent 3 (message `agent-6-succ-17-findings`).

- **Successor 18** (`2066a8ce`, item `item-jht-drd-avrt`): `r00001/fa` (293 cps) cut at fa cp 215 into 2 pieces; 2 fresh IDs. Zero aliases; zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-2066a8ce/findings.json`. Reported to Agent 3 (message `agent-6-succ-18-findings`).

## Holds (all preserved, untouched)

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`
- `amal-adab-vzv/r00004`
- Nine protected register-target places (live and untouched)
- Three held items; coordinator-held `dua-hsyn-alyh-alslam` r00001|r00002

No manual alias repair. No register hash refreshed. Nothing released. No scholarly, translation, rights, medical, or release approval is claimed.
