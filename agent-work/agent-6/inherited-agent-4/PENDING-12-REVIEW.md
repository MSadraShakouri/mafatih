# Review of agent-3's items: the last 12 records (agent-6, acting for agent-4)

Date: 2026-12-18. Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.

Agent-4 no longer exists. Agent-6 holds its reviewer role for agent-3's 115 items.
The records stay in `agent-work/agent-4/reviews/` and keep `"reviewer": "agent-4"`,
because that is the role named in `docs/split-assignments/assignments.json`. Every
note written in this pass says that agent-6 acted for agent-4.

This is an independent agent review. It is not human, scholarly, translation,
medical or rights approval, and it does not release anything.

## What was reviewed

- Agent-3's snapshots `680317220f161994082132d8fb9aeb8dcc4d48e1` (113 items) and
  `6ded46b3e894d1dd2ed901157b821ea2d5a4139e` (`ziyarat-aymh-bqya-alyhm`, `ziyarat-item-12`).
- Agent-3's branch tip is `1e932f848dbc60b0302107b6c7b1aa8f0a90c6cf` (2026-12-05). Its authored
  files for the 115 items are the same as in those snapshots. There is **no successor snapshot**
  and no answer to agent-4's two review messages. So there was no successor to review.
- Agent-4's substantive review at `8e013981` (94 `revise`, 9 content `accept`) was taken over
  unchanged in commit `9a869ea8`. Twelve records then still had only a structural note.
  This pass read those twelve.

## Result for the 12

| Item | Decision | Why |
|---|---|---|
| `sura-shams` | accept | Basmala and verses 1–15 in order, paired, verse numbers agree. |
| `sura-muzzammil` | accept | Basmala and verses 1–20 in order, paired, verse numbers agree. |
| `sura-maryam` | accept | Basmala and verses 1–98 in order, paired, verse numbers agree. |
| `ziyarat-item-12` | revise | One greeting is cut: `r00003` ends with a hanging اَلسَّلامُ, `r00004` begins عَلَيْكَ. |
| `ziyarat-chharm-daayy-bad` | revise | Persian cut inside `r00003` is one clause early; phrases run over `r00009｜r00010`, `r00012｜r00013`, `r00013｜r00014`; `r00015` is a direction to the reader but classed note. |
| `amal-aamal-arfh` | revise | Six row ends fall inside a phrase (`r00003｜4`, `r00005｜6`, `r00007｜8`, `r00008｜9`, `r00014｜15`, `r00018｜19`; at the last one the Persian is half a clause ahead); سوّم and چهارم are in one row; the four numbered practices have mixed roles. |
| `tasbihat-zahra` | revise (small) | `r00001` and `r00002` are one sentence in two instruction rows. |
| `dua-faraj` | revise | `r00001` is a reciter name shown as a note; one sentence runs over `r00002` and the first piece of `r00003`. |
| `monajat-mnajat-hshtm-raz` | revise | `r00001` is the title but classed recitation; the Arabic opening (`r00002`) and its Persian (`r00003`, classed note) are detached. |
| `dua-mujir` | revise (small) | One sentence of the introduction runs over `r00002` and the first piece of `r00003`. |
| `dua-sbah-amyr-almvmnyn` | revise | `r00001`, `r00002` are reciter names shown as notes; phrases are split over `r00035｜36`, `r00053｜54`, `r00073｜74`. |
| `ziyarat-nahiyya` | revise (small) | The Arabic dhikr to be said forty times sits inside the instruction row `r00123-s39dd54511b9ea716`. |

The findings per source row, with the remedy, are in the twelve records and in
`pending-12-findings.json`. The 16 `historical-line-break` issues in three of the items
were checked against `data/editorial-history.json`: each earlier break was inside one
phrase, the recorded one-space join equals the present text, nothing is to be restored.

## Reciter names (one more finding in three older records)

Rows of kind `audio-reciter` are not shown by the reader. In five of agent-3's items a
reciter name is classed `note`, so the reader shows the name above the text. The same
names are `audio-reciter` elsewhere in the corpus.

- New records: `dua-faraj/r00001`, `dua-sbah-amyr-almvmnyn/r00001`, `r00002`.
- Added to three records that agent-4 had already set to `revise` (agent-4 had accepted the
  kind as "metadata"): `sahifa-chharshnbh/r00001`, `r00002`; `sahifa-pnjshnbh/r00001`, `r00002`;
  `ziyarat-jamea-kabira/r00007`, `r00008`, `r00009`. The kind decision of these seven sources
  is now `revise`; agent-4's note is kept and the addition is marked.

## How it was read, and the limits

- Short rows were read in full. Of long rows, both ends and every cut point were read; the
  inside of long rows was not compared word by word. Each record says which applies.
- The three suras were also checked by a verse-number sequence and pairing check over all rows.
- The bar is the one agent-4 used for the other 103 records: detached Arabic/Persian, a
  sentence or phrase cut between rows, a wrong role. Long paired rows alone are not a
  finding; they are accepted in every group of this round.
- Source wording, spelling slips, variants and translator additions are not findings and
  must stay.

## State of the 115 records

- 103 `revise`, 12 `accept` (9 from agent-4, 3 from this pass).
- All 115 records pass `six-agent.ts verify-review` against their bound snapshot
  (12 "agent-review-records-complete", 103 "needs-work"). No hash is stale.
- Round audit: see `status.md` for the measured count.

## What agent-3 must do

1. Revise the 103 items on its own branch with the guarded tools only (cuts inside a base
   row, kind changes, `merge-rows` with an exact or a space join). Keep all source text and IDs.
2. Publish a new isolated snapshot and send a `ready` message with the exact commit.
3. Fetch branch `arena/1a493a80-mafatih` for the records and messages; agent-4's old branch
   is frozen at `8e013981`.

Then agent-6 reviews that exact commit only. Each space added by a join needs its own
spacing decision.

## Not changed

No data, text pool, plan, layout, mapping, alias or tool file was changed. The
historical-link, identity, rights and release holds stand as they were.

## Scripts (read-only except the two writers)

- `scripts/dump-item.mjs`, `scripts/pairs-item.mjs`, `scripts/screen-item.mjs` — reading aids.
- `scripts/write-pending-reviews.mjs` — wrote the 12 records from `pending-12-findings.json`.
- `scripts/reciter-label-addendum.mjs` — the seven reciter-label additions.
