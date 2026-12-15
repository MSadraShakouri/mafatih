# Follow-up recheck of agent-4's 115 items (agent-6)

Date: 2026-12-15. Written by agent-6 at the coordinator's request.

## What this directory is

- It is reviewer evidence for a recheck of the 115 items assigned to agent-4.
- It is **not** a review record of the six-agent tooling. The tooling refuses
  agent-6 as author and as reviewer of these items, and I did not bypass it.
- It changes no item, plan, layout, mapping, review or manifest. It approves
  nothing: no alias, no historical link, no release, no rights question.

Files:

| File | Content |
| --- | --- |
| `item-evidence.json` | One entry per item: hashes of the result I checked, counts, reading depth, outcome, holds, observations. |
| `mechanical-audit.json` | Output of the script: every problem, signal and published-ID count per item. IDs and offsets only, no source text. |
| `proposals.json` | The two defects I can document, as held proposals. |
| `scripts/audit-items.mjs` | The read-only script that produced `mechanical-audit.json`. |

## What I checked against

- Result: integrated snapshot `dca0a0d795e8f83afd98dbeec9d7be0b191ff7c2`
  (branch `origin/agent6-takeover`, one commit on `main` `985f226c`).
- Frozen base: `ffa01da92fbba25731356e8158c295b3824763f0`.
- History of published row IDs: agent-4's branch tip
  `8e013981ff670f8e5ec49b17528df43725bbaa2b`.
- The commit named in the request, `c7cfb1d71de9a974d426f5567e4adfe95663751c`,
  is not on GitHub. I used `dca0a0d7` in its place. The request does not say
  that the two are the same.
- In `dca0a0d7`, agent-4's 460 authored files are byte-identical to his latest
  isolated snapshot `60020dd01230d886e713b2c0c886bc8e42403e0a`. Agent-5's 115
  review records are identical to his tip `a5488c91`. The assignment manifest
  is identical to the frozen base.
- I read the snapshot in a detached worktree outside the repository. I did
  not merge it into `arena/1a493a80-mafatih`.

## Result

| | Items |
| --- | --- |
| Checked | 115 |
| Changed | 0 |
| Checked and left unchanged | 115 |
| Of these, with a documented defect held as a proposal | 2 |
| Of these, with another hold | 8 |

No item is changed for two reasons. First, I found only two defects that I
can document, and both need a row join. Second, the tooling refuses a
revision by agent-6, and a join would retire a published row ID, which needs
an alias that nobody has authorized.

## Mechanical checks (all 115 items, every code point)

The script compares each item with the frozen base through the mapping file.

| Check | Result |
| --- | --- |
| Item fields other than rows equal the base | 115 of 115 |
| Every source code point lands once, same character | 527,152 of 527,152 |
| Output = source + proposed spaces | 527,548 = 527,152 + 396 |
| Characters with no source and no declared space | 0 |
| Source order kept, per language and per row | 115 of 115 |
| Frozen rows outside the mapping carried unchanged | 12 rows in 6 items |
| The project's own `verifyCanonicalResult` | 115 pass |
| Cuts inside a source field | 765, in 344 source rows; 0 inside a word |
| Places where two source pieces meet in one field | 409: 396 with a proposed space, 13 exact; 0 glue two letters |
| Proposed spaces: one U+0020, between two whole source fields, not at an edge, not beside white space, with a reason | 396 of 396 |
| Parts moved between the Arabic and the Persian field | 181; the 8 that a script signal marked were read and are right |
| Aliases resolve to the same characters in a live row | 1,039 of 1,039 |
| Rows with a missing or unknown kind | 0 |

Published row IDs. I collected every row ID with its text from every version
of each item on agent-4's branch (2,201 item versions, 3,906 distinct
meanings) and followed each one, code point by code point, with the reader's
own resolver.

| | Meanings |
| --- | --- |
| Still a live row with the same text | 2,226 |
| Reach the same characters through the mapping or an alias | 1,614 |
| Cannot be followed | 65 |
| Open other text | 1 |

All 66 that fail are listed in the provisional register
`docs/split-assignments/row-version-findings.json`. None is outside it. They
sit in five items: `dua-yamn-thl-hady` 26, `amal-slvat-shaban` 17,
`item-asharh-6` 17, `amal-aamal-hrm-hsyn` 5, `namaz-ayza-hajt-sndhay` 1. The
register binding is stale for all five in this snapshot, so the reader offers
no candidate target for any of the 66. I refreshed nothing.

Pairing signal. For the 1,357 rows that pair Arabic with Persian I compared
each row's length ratio with its item and its neighbours. 26 rows stand out.
25 are untouched source rows. The one joined row (`ziyarat-warith`,
`mf9c7a28…`) was read: both fields start and end at the same phrase.

## Reading

Reading depth differs by item size. `item-evidence.json` gives it per item.

| Depth | Items | What I read |
| --- | --- | --- |
| `full` | 36 | Every row, full text. |
| `full-rows-long-fields-abridged` | 7 | Every row. Fields over 240 code points: first 144 and last 96. |
| `boundary` | 72 | Every cut or joined row: first and last 5 words of each field. Every unchanged row that is not a paired recitation: kind and first 10 words. |

Limits of the `boundary` depth:

- I did not read the middle of long fields. The text there is proven equal to
  the source, so the only finding it could hide is a cut that is missing.
- 940 unchanged rows that pair Arabic with Persian (mostly sura verses and the
  lines of `dua-mashlul`, `item-abvhmzh-smaly`, `ziyarat-warith`) were counted
  and checked by script, not read.
- I read all 396 proposed spaces with the two words on each side.

In every item I looked at source coverage and order (script), each cut and
join, the Arabic–Persian pairing at both ends of each cut, the kind of each
row, the IDs and aliases (script), and each proposed space.

## Two documented defects, held as proposals

Details and hashes are in `proposals.json`.

**D1, `ziyarat-amamyn-askryyn-alyhma`.** Rows `r00005` and
`r00006-sbcf4ce50eb4869fa` are both `instruction` and hold one sentence.
`r00005` is the object clause («و در دعا کردن برای خود، و پدر و مادرت») and
the next row begins with its verb («بکوش»). Agent-5's record notes the
continuation and accepts the rows; nobody joined them. Agent-4 joined the same
pattern elsewhere (`ziyarat-mtlqh-amyrmvmnyn-alyh` r00033 and r00034).
Proposed: join with one Persian space.

**D2, `item-asharh-6`.** Rows `r00003` and `r00004-s86898f86de8b9f04` are both
`note` and hold one sentence. `r00003` ends with the conjunction «تا» and the
next row begins the clause it opens («به «مفاتیح» ضمیمه شود»). No earlier
record mentions it. Proposed: join with one Persian space.

Both stay held. Each join retires a published child ID and needs an alias.
No alias migration is authorized, the tooling refuses the revision, and each
new space needs independent review. D2 must not become a way to add an
ordinary alias for the reused ID of `item-asharh-6`.

## Holds that remain open

- **`dua-yamn-thl-hady`**: 26 earlier row IDs cannot be followed. They are in
  the provisional register; the binding is stale. Not refreshed.
- **`item-asharh-6`**: 16 earlier IDs cannot be followed, and the reused child
  ID `r00002-s33d1515313a177c7` opens other text (Persian offset 51). No
  ordinary alias added.
- **`amal-slvat-shaban`** (17), **`amal-aamal-hrm-hsyn`** (5),
  **`namaz-ayza-hajt-sndhay`** (1): the same kind of earlier IDs, same stale
  binding. The request names only the 26 of Yamn; these 23 have the same
  status.
- **`amal-fzylt-thlyl-masvr`**: not closed. Evidence: frozen `r00009/ar` holds
  a Persian lead-in (code points 0–29) and then the Arabic formula (29–65);
  frozen `r00010/ar` begins with «آمده است. » (0–10), which ends the lead-in's
  sentence. The Persian sentence wraps around the Arabic formula. The fragment
  row `r00010-s725732b1cb28e1b0` cannot join the lead-in without moving text
  across the formula, and it cannot go into the formula's row without mixing
  frame text into the translation. I see no fix inside the row format that
  keeps source order. The decision is the coordinator's.
- **`ziyarat-warith`**: agent-5's finding on `r00014` and `r00030` (one
  direction present in both source fields, shown as two rows) is answered in
  this snapshot by presentation metadata
  `agent-work/agent-4/proposals/parallel-directions.json`, status
  `proposed-unreviewed`. It still needs the assigned reviewer.
- **`amal-aamal-nv-ayd`**: agent-5's hold on a historical line break and
  earlier versions. Unchanged.
- **`amal-avzh-aqrb`**: agent-5's source-context hold (the text refers to a
  verse that the source does not give). Not a split defect.
- **Agent-5's 39 open records** stay open. I marked none complete. By the
  layout notes, 35 are open only for history and link questions (an earlier
  version of a row under the same ID, a historical line break, the reused ID).
  The other 4 are `amal-avzh-aqrb`, `amal-fzylt-thlyl-masvr`,
  `dua-yamn-thl-hady` and `ziyarat-warith`.

## Observations that are not defects

They are listed per item in `item-evidence.json`. The main ones:

- Very long joined rows in `namaz-ayd-ftr` (3,122 Arabic code points, five
  source rows) and `amal-fzylt-aamal-mbahlh` (2,400, 2,015 and 1,750). The
  source rows break inside phrases, and the author joined them. Length alone
  is not a finding under the review policy.
- Four rows begin with a space, because the cut sits before the space that
  follows an Arabic excerpt. The source character is kept.
- Recitation rows with Arabic only (14) or Persian only (2) follow the
  source, which lacks the other language there.

## Checks run on the integrated snapshot `dca0a0d7`

| Check | Result |
| --- | --- |
| `verify-tool-info` | `tool-version-matches` |
| `verify-partitions` against the frozen base | `valid-partitions` |
| `audit-authored --agent agent-4` | complete, 115 of 115 |
| `audit-squashed` | `needs-work`: 647 of 686 complete; the 39 open are all agent-4's items |
| `npm run validate` | pass, with 115 unreferenced pooled values (warning) |
| `scripts/check-historical-variant-guards.ts` | exit 0 |
| `npm run check` | exit 0; 327 tests: 324 pass, 0 fail, 3 skipped |

Not run on this snapshot: the browser specs, an APK build, a device test.

## How to repeat the script

```sh
git worktree add --detach /tmp/takeover dca0a0d795e8f83afd98dbeec9d7be0b191ff7c2
ln -s "$PWD/node_modules" /tmp/takeover/node_modules
cd /tmp/takeover
node --import tsx /path/to/agent-work/agent-6/followup-agent-4/scripts/audit-items.mjs \
  /tmp/takeover 8e013981ff670f8e5ec49b17528df43725bbaa2b /tmp/out.json
```

## What I need from the coordinator

1. A follow-up scope in the tooling, if D1 and D2 are to be applied: a
   follow-up manifest and directories that the guards accept, without an edit
   of the frozen manifest.
2. A decision on the two aliases that D1 and D2 need.
3. A reviewer for any follow-up change, and for the 39 open records.
4. A decision on the Thlyl fragment and on the 66 earlier IDs.
