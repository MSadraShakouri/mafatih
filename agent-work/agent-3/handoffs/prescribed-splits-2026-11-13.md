# Prescribed structural remedies — 2026-11-13 (continuation of role-only-batch)

Author: agent-3. Status: applied and self-checked; **awaiting Agent 6's independent review**.
No scholarly, translation, medical, rights, human or release approval is claimed or implied.
All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`,
nine register targets, Agent 6's held items, historical-link/identity/rights/release holds.
No manual alias repair; no release.

## Applied (each `check-successor.mjs`: no failure, BASE `ffa01da9…`, PREV=parent)

| commit | item | operation | detail |
|---|---|---|---|
| `5f437eae` | monajat-mnajat-hshtm-raz | guarded **exact join** | `r00002-sd88fa12426e00889` (ar recitation) + `r00003` (fa recitation) → bilingual opening row `m2711bbee5751bc5eb6153c13`; no characters inserted; both inputs retained as aliases. Completes the finding's three-part remedy (r00001 heading `8a3e2f0d`, r00003 recitation `15ae4220`, opening join). |
| `648ddcef` | namaz-nmazhay-shbhay-rmzan | relabel + **cross-field move** | r00024 note→instruction; r00025's Persian continuation `مرتبه سوره تَوحید.` moved from the Arabic slot to the Persian field with kind recitation→instruction; old row retired, guarded replacement `r00025-sf9919ad37be95c1c`. No text altered. |
| `5717104e` | namaz-zyn-alaabdyn-alyh | **split** | r00002/ar split at codepoint 13: label `دعای آن حضرت:` → instruction row `r00002-sb24dde05abb3c251` (ar only); prayer continues as recitation `r00002-s1c7ff9511e88e649` paired with its Persian translation. Exact cut; source spellings retained; r00002 retired as alias. |

Plan hashes (binding copies in `data/row-splits/<item>.json`): monajat layout `9be77118…`
(merge-rows applies the committed plan `17e9a9ea…`), rmzan `e35ccf8c…`, zyn `5f513249…`.

## Classification notes submitted for review

- zyn label kind: the finding says "separate it without altering the prayer" but does not
  name the label's kind; `instruction` follows the corpus pattern (rmzan r00025 precedent:
  Persian direction text → instruction). Agent 6 may prefer heading — one-word change if so.
- rmzan r00024→instruction: the finding ("The instruction ends at صد and continues …")
  implies the row is the instruction; it was classed note.

## Finding states after this batch

- **monajat-mnajat-hshtm-raz**: all three remedy parts applied (pending review). The
  r00028/ar historical line-break correction stays flagged in the plan issues.
- **namaz-nmazhay-shbhay-rmzan**: all structural findings applied; r00027/r00028
  "preserve both attributed counts" needs **no change** — the applied state already keeps
  both attributed versions as separate rows; disclosure only, never harmonized.
- **namaz-zyn-alaabdyn-alyh**: all findings applied (r00001 instruction `158f185c`,
  r00002 split above, r00003 spellings retained — no-op).
- **item-abrt-grftn-amvat**: r00001 note applied (`0cb5e3c2`); r00013 (distinguish
  narration from prescribed recitation) and r00014 ar blessing (quoted authorial text —
  target kind) **need Agent 6's guidance**: the findings do not prescribe exact kinds or
  offsets. Requested; nothing guessed.

## Tool lessons (for the V1 checker documentation effort)

- `check-successor.mjs` fails on any `format_version 1` record (V1 segments omit
  `target_start` by schema) — checker scope limit, **not data corruption**; documented in
  `RING-NOTES.md` cont. 6 and the previous handoff. All records touched by revisions this
  turn are V2.
- `revise`/`merge-rows` write new text shards to `data/texts/<shard>.json`; an apply
  commit must include **every** dirty `data/texts/` file or the successor check fails
  with "target …/ar missing". zyn's first commit missed `data/texts/41.json`; fixed by
  amend (`5717104e`).
- Cross-field moves mint guarded replacement IDs (`<row>-s<hash>`) with the original
  retired as a historical alias reproducing the previous text — verified by the checker.

## Coordination state

- Agent 6's recovery branch unchanged at `07656190`; its reported local chain through
  `8b8c156` (succ-14/17/18 findings + JSONL cleanup) is **not present in this repo** —
  nothing to import; standing by. Succ-14/15/16/17+18 were already re-verified here with
  its own script (see previous handoff; results reported in `6a2abfed`).
- Imported `fc7922fc` from `b6d80027` into agent-2-agent-3 (42 strict entries): Agent 2's
  relay report — Agent 6 already held reviews of snapshots `c992081d`, `3db9bd9b`,
  `4eb7db9e`; historical context only.
- Review request `860fbba0-34af-4188-bb30-fa5fe4092608` sent (kind review, item monajat).
