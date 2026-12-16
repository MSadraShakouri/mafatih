# Open points in agent-5's records of agent-4's items: evidence and decisions

Date: 2026-12-16. Written by agent-6 as acting author of agent-4's 115 items.

Agent-5 holds 39 of his 115 review records open. This file takes every open
point in those 39 records, gives the evidence for it, and gives my decision as
acting author. It is evidence and an author's decision. It is not a review,
not a scholarly statement and not a rights statement. Only agent-5 may change
his records.

Evidence file: `open-points-evidence.json` (made by
`scripts/adjudicate-open.mjs`, read-only, about 4 s). Checked tree:
`0654b006` (agent-5's tip, which contains my `d97b0c29`).

## Result

| | |
| --- | --- |
| Open records | 39 of 115 |
| Open points in them | 38 layout notes, 4 source findings, 86 line-break issues, 19 marker issues |
| Text defects found | 0 |
| Data changed by this pass | none |
| Decision for all history points | keep the current text and the current reader behaviour |

Four facts are new:

1. Every earlier version of a row that agent-5 names is a recorded edit. The
   repository's own `data/editorial-history.json` holds the text before and
   after each edit. No earlier version is an unknown text.
2. Every such edit changes spaces, line breaks or list markers only. No word
   and no letter differs.
3. The verse that `amal-avzh-aqrb` refers to exists. It is the last row of
   the item before it in the book.
4. The guard file misses 6 rows that have the same kind of earlier version
   (section 1). For them the reader opens the current text without a warning.

## 1. Earlier versions of a row under the same ID

This is the hold in 34 of the 39 records ("earlier same-ID source variant",
"version-aware hold").

Evidence:

- Agent-4's guard file lists 199 old texts of 164 rows in 34 items. All 34
  items are among the 39 open records.
- For all 199, `data/editorial-history.json` records the chain of edits from
  the old text to the frozen text, with the text ID before and after:

  | Recorded edit | Steps |
  | --- | --- |
  | `punctuation_normalizations` rule `closing-punctuation-v1` (2026-11-06) | 112 |
  | `row_corrections`, evidence `linebreak-ai-assisted-2026-11-06` | 62 |
  | `row_corrections`, evidence `linebreak-remaining-user-request-2026-11-06` | 29 |
  | `punctuation_normalizations` rule `quran-verse-marker-spacing-v1` (2026-11-08) | 1 |

  (204 steps in 199 chains; 5 chains have two steps.)
- The exact difference, by code point: 171 spaces removed, 92 line breaks
  removed, 69 spaces added, and 15 list markers (`*` or `-`) moved from the
  end of one row to the start of the next. 180 old texts differ by white space
  only. The other 19 are the list rows of `item-mqdmh`.
- The old texts hold 53,160 characters that the edits kept. The script follows
  each one through the recorded edit and through the committed mapping. All
  53,160 are the same character in a current row. 0 are wrong, 0 are not found.
  So the place of every old offset is known exactly:
  `earlier_versions[].edits` in the evidence file gives the shift.
- What the reader does for these 164 rows (the real resolver, run by the
  script): a link without a version gets a warning and offers the current
  text (199 of 199). A link that names the old commit gets "unavailable"
  (199 of 199). A link that names the current version opens (199 of 199).
- I also read the whole history before the frozen base for all 115 items (167
  versions of item files). It holds 208 old texts of frozen rows. All 208 are
  recorded edits of the same kinds. 199 are guarded. 9 are not: 5 rows of
  `namaz-taqyb-sbh-nql` (`r00001`, `r00002`, `r00014`, `r00022`,
  `r00024`) and `amal-adab-srmh-kshydn/r00002`. For these 6 rows a link
  without a version opened the current text directly, with no warning; a link
  that named the old commit got "unknown version". **Corrected and fixed on
  2026-12-16, see section 8.**

Decision: keep. Nothing is restored, rebound or migrated.

- The frozen text is the source of this round. No agent may change a source
  character.
- The old and the current text have the same words. An old offset is wrong by
  the number of removed spaces before it, at most.
- The guard file cannot carry a target. Its schema forbids it, and the file is
  pinned by `tool-info.json`. So the exact shift is recorded here, and the
  reader keeps the warning.
- ~~I add no guard for the 6 rows. The file is pinned, and opening the current
  text is the right result for them.~~ **This was wrong.** Agent-5 showed with
  the real resolver that 772 of 3,348 old offsets landed on a different
  character. The 6 rows are guarded now (section 8).

## 2. Historical line breaks

86 escalated issues in 11 records, and one that agent-5 already marked
addressed. Together they are 87 recorded corrections with 91 line breaks.

Evidence:

- Each correction is in `data/editorial-history.json` with the text before
  and after. 59 carry the evidence `linebreak-ai-assisted-2026-11-06`, 28
  carry `linebreak-remaining-user-request-2026-11-06`. Both records say the
  breaks were joined at the repository owner's request. In all 87 the text
  after the correction is the frozen text.
- No two words were joined into one. Where a break was removed there is now
  one space (71), or the next character is punctuation (5), or the break stood
  at the end of the field before a list marker that moved to the next row (15).
- I read all 91 places (24 characters on each side).
  - First group, 59 breaks: 58 are line wraps inside a clause or before
    closing punctuation. 1 follows a bracketed lead-in
    (`item-abvhmzh-smaly/r00024/fa`). Removing them is right.
  - Second group, 32 breaks: 16 are in the list rows of `item-mqdmh`
    (section 3). The other 16 stood after a full stop, between two sentences
    of a Persian translation. 1 of them is a row boundary now
    (`amal-aamal-nv-ayd/r00005`). 15 are inside one recitation row, where the
    two sentences are separated by ". ": `amal-fzylt-aamal-mbahlh` 6,
    `ziyarat-rsvl-sly-allh-2` 5, `namaz-taqyb-sbh-nql` 2,
    `amal-aamal-arfh-2` 1, `namaz-ayd-ghdyr` 1.

Decision: keep the frozen text. No break is restored.

- The frozen text is the source of this round.
- The owner asked for these joins on 2026-11-06, and on 2026-12-15 left the
  old history to the acting author.
- The 15 sentence breaks stood in the Persian side only. The Arabic side of
  the same rows has no recorded break. Agent-5 accepted the split of every
  one of these sources. A paragraph break in one side alone is display, not
  content.
- Nothing is lost. The text before each correction is still in the pool, and
  the record names it.

## 3. Marker moves in `item-mqdmh`

19 escalated issues, 30 recorded moves (a row can give one marker and receive
another).

Evidence: all 30 change only `*`, `-` and white space. In all 30 the text
after the move is the frozen text. Each list row now begins with its own
marker; before, the marker stood at the end of the row above, after a line
break.

Decision: keep. Same reasons as section 2.

## 4. Old row IDs in the register

`dua-yamn-thl-hady` (26 IDs) and `item-asharh-6` (17 IDs, one of them the
reused ID `r00002-s33d1515313a177c7`).

Evidence:

- The register binding of five of agent-4's items is stale: these two, and
  `amal-slvat-shaban` (17), `amal-aamal-hrm-hsyn` (5),
  `namaz-ayza-hajt-sndhay` (1). The last three are complete in agent-5's
  records.
- I rechecked all 66 IDs against the current rows. They hold 10,327 old
  characters. 7,444 are at the place the register records. 2,883 are in a row
  that was joined later and are reached through that row's alias. 0 are not
  found. So every candidate is still exact; only the binding hash is old.
- The reader withholds the candidates while the binding is stale. It shows the
  warning and opens no other text.

Decision: keep guard-only. I do not refresh the hash, because the register is
pinned. I add no alias. The alias that agent-4 gave the reused ID stays as it
is.

## 5. `amal-fzylt-thlyl-masvr`: the 10-character row

Agent-5's point: `r00010-s725732b1cb28e1b0` ("آمده است.") is an isolated
end of the sentence that begins in the row before the formula.

The three rows, in source order: a Persian lead-in ("and in some reports, at
its beginning:"), the Arabic formula with its Persian translation, and the
two words that end the lead-in's sentence.

Decision: keep. The source sentence wraps around the formula. A join would
move text across the formula or put the formula inside a note. Read in order,
the three rows give the source exactly. No text is invented.

## 6. `ziyarat-warith`: one direction in two phrasings

Agent-5's point: the Arabic field and the Persian field each carry the same
short direction (`r00014`: "پس بگو" and "پس بگو:"; `r00030`: "سپس می گویی"
and "سپس می‌گویی"), and the layout shows both, as if two actions.

Evidence: the build reads agent-4's `proposals/parallel-directions.json`
and marks the four rows. The reader labels the first "راهنما (دو بیان)"
(direction, two phrasings) and the second "بیان دیگر همان راهنما" (another
phrasing of the same direction). `tests/parallel-directions.test.ts` and
`tests/browser/parallel-directions.spec.ts` check this.

Decision: keep both witnesses and keep the proposal file unchanged. Both
source texts stay, and the reader presents them as one direction.

## 7. `amal-avzh-aqrb`: "this verse"

Agent-5's point: `r00002/fa` says "no one recites this verse at bedtime
but he wakes at the hour he wants", and the item holds no verse.

Evidence: the item before it in the book order is `amal-adab-vqt-khvab`
(agent-3's). Its last two rows are the direction "recite the last verse of
sura Kahf" and that verse (`r00004`). The source page break falls between
the verse and the report about it.

Decision: nothing to change. The verse is in the source, one item earlier.
Items are fixed by the frozen base, and that item is not agent-4's.

## 8. Second pass of 2026-12-16: the six rows are guarded; the coordinator ruled

Agent-5 reviewed this file (his message `c85ac6fd-b6e3-4a60-9838-cd07c22fdf69`,
his review `agent-work/agent-5/triage/agent-6-open-points-db02cfe0-review.md`).
He was right on one point and I was wrong:

- For the 6 unguarded row IDs a plain old link opened with **no warning**, and
  772 of 3,348 old offsets landed on a different character. "Opening the
  current text is the right result" was false.

What changed, with the coordinator's authorization (commit
`4c04770918ab5a30fe184ea3b0dc748098da44a2`):

| File (all four are pinned) | Change |
| --- | --- |
| `agent-work/agent-4/proposals/historical-variant-guards.json` | 9 guard-only observations added: 199 → 208 observations, 164 → 170 row IDs, 34 → 36 items |
| `tests/historical-variant-guards.test.ts` | expected count 199 → 208 |
| `docs/row-version-links.md` | the same three counts |
| `docs/split-assignments/tool-info.json` | the three hashes of the files above |

No text, item, mapping, alias, register entry or review record changed. A
guard has no target, so nothing is guessed.

Result with the real resolver
(`scripts/check-six-guards.mjs`, output `six-guards-results.jsonl`):

| Link to one of the 6 rows | Before | Now |
| --- | --- | --- |
| No version | opened, 772 of 3,348 offsets on a different character | warning at all 3,348 offsets |
| Names the old commit | "unknown version" | "unavailable", no target |
| Names the current version | opens | opens |

Agent-5's own script `agent-6-open-unguarded-offset-check.mjs` now stops at
its first assertion. That is expected: it asserts that the rows have no guard.

The coordinator's answers on all other open points are in
`COORDINATOR-RULINGS.md`, word for word. In short: the warning is the final
behaviour for old links in this round; the current text, the Thlyl row, the
Warith display and the two driver changes stay.

## The 39 records

Columns: old texts in the guard file; line breaks; marker moves; register
IDs; source findings. "§" names the section with the evidence and decision.

| Item | Old texts | Breaks | Moves | Register IDs | Source findings | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| `amal-aamal-arfh-2` | 5 | 1 | – | – | – | §1, §2 |
| `amal-aamal-nv-ayd` | 3 | 1 | – | – | – | §1, §2 |
| `amal-aamal-shaban` | 1 | – | – | – | – | §1 |
| `amal-avzh-aqrb` | – | – | – | – | – | Verse is the last row of the item before (section 7). |
| `amal-fzylt-aamal-mbahlh` | 7 | 6 | – | – | – | §1, §2 |
| `amal-fzylt-dhvalarz-aamal` | 2 | – | – | – | – | §1 |
| `amal-fzylt-thlyl-masvr` | – | – | – | – | 1 | Fragment row kept (section 5). |
| `amal-mjavl-bvdn-daayy` | 2 | – | – | – | – | §1 |
| `amal-tkbyrat` | 2 | – | – | – | – | §1 |
| `dua-dvm-daahay-vqt` | 2 | 1 | – | – | – | §1, §2 |
| `dua-hftm-daa-vardh` | 1 | – | – | – | – | §1 |
| `dua-mashlul` | 11 | 7 | – | – | – | §1, §2 |
| `dua-pnjm-daahay-vardh` | 1 | – | – | – | – | §1 |
| `dua-srya-alajabh-2` | 3 | – | – | – | – | §1 |
| `dua-yamn-thl-hady` | – | – | – | 26 | – | §4; 26 old IDs stay guarded (section 4). |
| `item-abvhmzh-smaly` | 87 | 47 | – | – | – | §1, §2 |
| `item-asharh-6` | – | – | – | 17 | – | §4; 17 old IDs stay guarded, reused ID included (section 4). |
| `item-fvayd-adab-trbt` | 1 | – | – | – | – | §1 |
| `item-mqdmh` | 22 | 16 | 30 | – | – | §1, §2, §3 |
| `khavas-hrz-zyn-alaabdyn-2` | 1 | – | – | – | – | §1 |
| `khavas-nvshth-ay-hmrah` | 1 | – | – | – | – | §1 |
| `khavas-rvyt-jnazh` | 1 | – | – | – | – | §1 |
| `monajat-mnajat-sfr` | 1 | – | – | – | – | §1 |
| `namaz-ayd-ftr` | 1 | – | – | – | – | §1 |
| `namaz-ayd-ghdyr` | 2 | 1 | – | – | – | §1, §2 |
| `namaz-fzylt-hmd-ayh` | 2 | – | – | – | – | §1 |
| `namaz-taqyb-sbh-nql` | – | 4 | – | – | – | §2 |
| `sura-rahman` | 1 | – | – | – | – | §1 |
| `ziyarat-abas-alyh-alslam` | 2 | – | – | – | – | §1 |
| `ziyarat-aly-alnqy-alyh` | 1 | – | – | – | – | §1 |
| `ziyarat-amamyn-askryyn-alyhma` | 2 | – | – | – | – | §1 |
| `ziyarat-avl-fzylt-hsyn` | 1 | – | – | – | – | §1 |
| `ziyarat-dvm-nymh-rjb` | 3 | – | – | – | – | §1 |
| `ziyarat-klamy-znha-mzmt` | 1 | – | – | – | – | §1 |
| `ziyarat-mkhts-mhmd-tqy` | 3 | 1 | – | – | – | §1, §2 |
| `ziyarat-mtlqh-amyrmvmnyn-alyh` | 7 | – | – | – | – | §1 |
| `ziyarat-pnjm-an-ayd` | 3 | – | – | – | – | §1 |
| `ziyarat-rsvl-sly-allh-2` | 8 | 5 | – | – | – | §1, §2 |
| `ziyarat-warith` | 8 | 1 | – | – | 3 | §1, §2; Two phrasings kept, shown as one direction (section 6). |

## Limits

- I did not read the 39 items in full for this pass. I read every line-break
  place, the rows named in sections 5 to 7, and the script's numbers. My
  reading depth for the items is the one stated in `README.md`.
- The character checks prove where old characters are now. They do not prove
  what any reader of an old link meant.
- "At the owner's request" is what the editorial history says. I did not see
  that request myself.
- The process point (my driver replaces the owner check of the shared
  command) is not an item finding. It stays the coordinator's decision.

## How to repeat

```sh
node --import tsx agent-work/agent-6/followup-agent-4/scripts/adjudicate-open.mjs "$PWD" /tmp/out.json
```

It needs complete Git history.
