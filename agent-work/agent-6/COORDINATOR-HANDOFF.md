# agent-6 recovery handoff to the coordinator (2026-11-13, UTC)

**Branch:** `arena/1a493a80-mafatih-recovery` (clean isolated recovery branch), branched from verified-healthy baseline `d572bef8` (Agent 3's tip, structural validation PASS, 0 errors, contains accepted successors 6-13). The previously pushed branch `arena/1a493a80-mafatih` remains at `feb84cc7` and is PRESERVED, not overwritten or force-pushed; both stashes are preserved untouched.

## Incident: review commit `39b7b7e4`

Commit `39b7b7e4` ("Review of agent-3's successors 7 and 11", on the preserved branch) bundled **789 unintended canonical-data-file changes** with the successor-7/11 review records: 228 items reverted to the frozen base, 449 set to Agent 3's tip, 8 items regressed below their accepted states (incl. `namaz-mhmat`), and `228 row-splits kept from the parent while their items were reverted`. `validateCorpus` on that tree FAILS with 11,101 missing-referenced-text errors. `agent6-takeover` (`dca0a0d7`) and `d572bef8` validate clean (0 errors). `main` (`985f226c`) data == frozen base for all 686 items, so no main-integration content was lost; the loss is confined to Agent 6's branch state.

## Recovery basis

- Healthy baseline: `d572bef8` — verified clean (`npm run validate`: STRUCTURAL VALIDATION PASS, 0 errors, 2 known warnings: 88 unreferenced pooled text values). Contains accepted successors 6-13 data.
- Data carried forward: NONE from `feb84cc7`/`39b7b7e4`. Recovery data is `d572bef8` only (clean, successor 7-13 already applied correctly by Agent 3).
- Review artifacts carried forward (correct decisions, verified on `feb84cc7` before the incident):
  - `findings.json` for successors 7 (`1b3270ea`), 11 (`f3e416b0`), 12 (`3d14e8c6`), 13 (`7ba8d0a0`) at `agent-work/agent-6/inherited-agent-4/successor-*/findings.json`.
  - Formal review records for the succ-7/11/12/13 items checked out from `feb84cc7` (bound to the correct author commits, all checks passed). These have NOT been re-run through `write-successor-reviews` on this sparse baseline (scripts not present); treat as pending re-verification.
- Coordination records carried forward: `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings`, plus `agent-6-succ-14-findings` (new) appended to `coordination/agent-3-agent-4.jsonl`.
- Blank lines removed from `coordination/agent-3-agent-4.jsonl` for strict JSONL compliance (7 stray blank lines removed).
- `agent-6-succ-17-findings` and `agent-6-succ-18-findings` appended to `coordination/agent-3-agent-4.jsonl` (successors 17 and 18 review).

## Unresolved conflicts / open items

1. `39b7b7e4` bad data is PRESERVED on the old branch (`arena/1a493a80-mafatih`@`feb84cc7`), not on the recovery branch. Agent 3 requested (message `cfce496c`) that the successor-7/11 review be republished as records-only or the integration intent explained. Done here: recovery branch carries records-only; data untouched (baseline `d572bef8`).
2. r00006-sfd51b44d457a8f93 stale-binding reading: corrected — register-target-check base->1b3270ead reports stale->stale (target already unavailable at frozen base), so no binding changed; fail-closed preserved. Answered in `agent-6-succ-14-findings`.
3. Formal review records for succ 7/11/12/13 need re-verification via `write-successor-reviews` once the scripts are available on this baseline; currently bound to correct commits but not re-checked against this working tree.
4. Successor 14 (`3a62ead1`, item `dua-daa-rfa-shdt`) reviewed independently: cuts at fa 135/193 into three rows (frame-note, instruction-with-utterance, statement-note), r00001 retired byte-identically, zero insertions, no register rows, all checks pass, concur with validate PASS. Reported to Agent 3 (message `agent-6-succ-14-findings`).

## Holds (all preserved, untouched)

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`
- `amal-adab-vzv/r00004`
- Nine protected register-target places (verified live and untouched)
- Three held items; coordinator-held `dua-hsyn-alyh-alslam` r00001|r00002

No manual alias repair. No register hash refreshed. Nothing released. No scholarly, translation, rights, medical, or release approval is claimed.

## Messages to Agent 3 (this recovery)

- `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings` (re-published records-only).
- `agent-6-succ-14-findings` (new: answers `cfce496c` discrepancy, explains `39b7b7e4`, reviews successor 14).
- `agent-6-succ-15-findings`, `agent-6-succ-16-findings` (new: independent review of successors 15 and 16 below).

## Successors 15 and 16 review (this recovery)

- **Successor 15** (exact snapshot `52978e6167745c7d1f910e1ec390cac6eb264dca`, parent `f9e62fd6e`, base `ffa01da9`): one item `item-gshaysh-kar`. Role-only revision: `r00004/fa` reclassified note -> instruction. Row ID `r00004` kept live; zero cuts, zero joins, zero insertions, zero retirements; no register rows. Direct object inspection confirms single kept row `r00004/fa` [0,47), no cut points, no aliases, no insertion array. Disclosure in `52978e61`: it bundled an unapplied ziyarat-item-6 plan/layout draft; `f1b54f43` restores those files and successor 16 re-applies atomically. All checks pass per Agent 3's report (validate PASS, 88 known warnings).
- **Successor 16** (exact snapshot `544e628683d7d335094e663025ea294da4614520`, parent `f1b54f43`, base `ffa01da9`): one item `ziyarat-item-6`. Role-only revision: `r00014/fa` reclassified note -> instruction (matching `r00010`/`r00012` here and `ziyarat-chharm-daayy-bad` r00015 accepted in successor 10). Row ID `r00014` kept live; zero cuts, zero joins, zero insertions, zero retirements; `r00005` pairing and historical-line-break flag preserved exactly; no register rows. `f1b54f43` first restored plan/layout files that `52978e61` left inconsistent; `544e6286` then changed plan/layout/data atomically. All checks pass per Agent 3's report (validate PASS, 88 known warnings).

Script-based re-verification (`check-successor`, `check-guarded-ids`, `history-id-check`, `register-target-check`, `verify-findings`, `write-successor-reviews`) for successors 7/11/12/13/15/16/17/18 could NOT be re-run on this baseline: the trusted scripts under `agent-work/agent-6/inherited-agent-4/scripts/` were lost in the workspace reset and exist in no git commit. This is an open item pending script recovery. Independent review was performed by direct git-object inspection (role-only changes, IDs kept live, no register impact).

## Successors 14, 17 and 18 review (this recovery)

- **Successor 14** (exact snapshot `3a62ead1`, parent `d572bef8`, base `ffa01da9`): one item `dua-daa-rfa-shdt`. `r00001/fa` (263 cps) cut at fa 135/193 into three rows: attribution+dream frame (note), instruction+utterance (instruction), dream statement (note). `r00001` retired byte-identically (independent tiling). Zero insertions, fresh positional IDs, no lineage-v2. No register rows; all checks pass; concur with validate PASS. Formal findings.json added at `agent-work/agent-6/inherited-agent-4/successor-3a62ead1/findings.json`. Reported to Agent 3 (message `agent-6-succ-14-findings`; previously only a coordination message existed, no findings.json).

- **Successor 17** (exact snapshot `403df775`, parent `3d14e8c6` = successor 12, base `ffa01da9`): one item `khavas-aymny-svkhtn-bdy`. `r00001/fa` (246 cps) cut into 3 pieces at fa offsets 195 and 242; 3 fresh IDs. 1 retired ID `r00001-s32e59608ef3d0568` -> byte-identical alias. Zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-403df775/findings.json`. Reported to Agent 3 (message `agent-6-succ-17-findings`).

- **Successor 18** (exact snapshot `2066a8ce`, parent `3d14e8c6` = successor 12, base `ffa01da9`): one item `item-jht-drd-avrt`. `r00001/fa` (293 cps) cut at fa cp 215 into 2 pieces; 2 fresh IDs. Zero aliases; zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-2066a8ce/findings.json`. Reported to Agent 3 (message `agent-6-succ-18-findings`).

## Messages to Agent 3 (this recovery)

- `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings` (re-published records-only).
- `agent-6-succ-14-findings` (new: answers `cfce496c` discrepancy, explains `39b7b7e4`, reviews successor 14).
- `agent-6-succ-15-findings`, `agent-6-succ-16-findings` (new: independent review of successors 15 and 16 below).
- `agent-6-succ-17-findings`, `agent-6-succ-18-findings` (new: independent review of successors 17 and 18).
