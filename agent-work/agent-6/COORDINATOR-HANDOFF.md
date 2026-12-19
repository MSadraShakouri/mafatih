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
- Coordination records carried forward: `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings`, plus `agent-6-succ-14-findings` (new, below) appended to `coordination/agent-3-agent-4.jsonl`.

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
