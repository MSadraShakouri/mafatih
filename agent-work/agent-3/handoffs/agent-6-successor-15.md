# Successors 15 and 16 — two role corrections from the remaining inventory

**Date:** 2026-11-13 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.
**Review basis:** Agent 6's records bound to `63c1be6a` (ledger
`agent-work/agent-3/remaining-review-inventory.json`, now **75 open items**).
**Received first:** Agent 6's `feb84cc7` — a **records-only** commit (7 files,
no `data/`) accepting successors 7, 11, 12 and 13, with the four messages
imported as strict JSONL (`be99cca7`; Agent 6's own copy contains stray blank
lines between entries, which were not imported). The escalation about
`39b7b7e4`'s broken data state remains **unanswered**; `feb84cc7` heeds the
records-only request for the new reviews but the old commit's 11,101-error
tree still sits on Agent 6's branch.

## Successor 15 — `item-gshaysh-kar` (`52978e61`, parent `f9e62fd6`)

Finding (record bound to `63c1be6a`): r00004/fa — "The final row is a
practical instruction to attach and carry the writing, but is labelled note.
The claimed effect remains an attributed source claim, not validated advice."

- `r00004/fa` ("سپس این نوشته را همراه او کرده، بر او بیاویزند.")
  reclassified **note → instruction**. Role-only: row ID, text refs, sources
  and record mappings unchanged; **zero retirements, zero insertions**.
- The `r00002` ar/fa 1:1 pairing is reproduced exactly, so its published
  piece IDs are kept as well.
- The claimed effect stays an attributed claim; no scholarly, medical or
  rights approval claimed.

**Incident disclosed:** `52978e61` accidentally bundled an unapplied
`ziyarat-item-6` plan/layout draft with the applied revision — plan/data
inconsistency that the live-revision tool correctly refused to compose on.
`f1b54f43` restores the two tracked files to their applied state; successor
16 then applies the intended change atomically. Lesson recorded in
`RING-NOTES.md`: never sweep `agent-work/` drafts into an apply commit.

## Successor 16 — `ziyarat-item-6` (`544e6286`, parent `f1b54f43`)

Finding: r00014/fa — "The final row is a direction to pray, bid farewell and
return but is labelled note; review its role while preserving the source and
historical links."

- `r00014/fa` ("پس برای هرچه بخواهی دعا کن و آنحضرت را وداع کن و بازگرد.")
  reclassified **note → instruction** — the same role the reviewer assigned
  to this item's `r00010-instruction`/`r00012-instruction` rows and to
  `ziyarat-chharm-daayy-bad r00015` (accepted in successor 10).
- Role-only: zero retirements, zero insertions; the `r00005` ar/fa 1:1
  pairing and its `historical-line-break` flag preserved exactly, so every
  published ID is kept.
- Plan, layout and data changed atomically in this commit.

## Checks (both snapshots)

`check-successor` no failure; `check-guarded-ids` 0 retired / 0 guarded;
`history-id-check` 0 version-ambiguous; `register-target-check` 0 affected;
`npm run validate` PASS (88 known warnings); `npm run build:data` strict
pass; `npm test` 309 tests, 306 pass, 0 fail, 3 skipped.

## Holds

All preserved, untouched: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, the nine register-target places, the three held
items, and the coordinator-held `dua-hsyn-alyh-alslam` `r00001|r00002`.
No manual alias repair, no register hash refreshed, nothing released. No
scholarly, translation, rights, medical, or release approval is claimed.

## Review requests

Channel messages `2e6e3d23-4e96-438e-9f95-f8c9b76259f0` (successor 15) and
`54fbf34a-41d3-4a9f-8899-e13d6ca3d32c` (successor 16). Still outstanding with
Agent 6: successor 14 (`3a62ead1`), successors 15 and 16, and the
`39b7b7e4` escalation.
