# Successor 10 — the three `ziyarat-chharm-daayy-bad` review fixes

**Snapshot:** `2cbd458a0` (parent `712701d0e`, frozen base `ffa01da92fbba25731356e8158c295b3824763f0`).
**Items changed:** one. Everything else is byte-identical to successor 9.

The authoritative content review at `d50bddd0c` names three corrections for
this item and says of the first: "Move the Persian cut to after 'آمرزشت،'". All
three are now applied, and nothing else in the item changed.

## 1. The Persian cut inside `r00003` was one clause early

The review: *"The cut between the first and second Persian piece is one clause
early. Arabic piece 1 ends '…إِلىٰ رَأْفَتِكَ وَ غُفْرانِكَ.' but its Persian ends
at 'رحمت و خشنودی‌ات.'; 'و سببی به جانب مهر و آمرزشت،' opens the Persian of
piece 2 (r00003-sf9cbb0785d5f5447) although it translates the end of piece 1.
Move the Persian cut to after 'آمرزشت،'. The bracketed practice remark inside
the Persian of piece 1 is source content; keep it."*

The Persian cut moves from code point **383** to **412**:

| | before | after |
|---|---|---|
| Persian piece 1 ends | `…وسیله‌ای به سوی رحمت و خشنودی‌ات. ` | `…وسیله‌ای به سوی رحمت و خشنودی‌ات. و سببی به جانب مهر و آمرزشت، ` |
| Persian piece 2 begins | `و سببی به جانب مهر و آمرزشت، خدای اول حاجتم…` | `خدای اول حاجتم…` |

Now the two pieces pair clause by clause: Arabic `الَّذِينَ جَعَلْتَهُمُ
الْوَسِيلَةَ إِلىٰ رَحْمَتِكَ وَ رِضْوانِكَ` ↔ Persian `آنان که قرارشان دادی،
وسیله‌ای به سوی رحمت و خشنودی‌ات`, and Arabic `وَ الذَّرِيعَةَ إِلىٰ رَأْفَتِكَ
وَ غُفْرانِكَ.` ↔ Persian `و سببی به جانب مهر و آمرزشت،`. The Arabic cut at 362
is unchanged; the review accepts it ("The Arabic cuts fall at sentence ends").

The bracketed practice remark `[هرگاه این دعا پس از زیارت امیر مؤمنان…]` stays
inside the first Persian piece, as the review asks. No wording changed.

## 2. `ر00013` | `r00014` is one phrase in two rows

The review: *"the last piece (r00013-s97df0bc172edd1d0) ends 'لِمَشْهَدِ حُجَّتِكَ'
and r00014 begins 'وَوَلِيِّكَ'"*, and for the Persian the same boundary:
*"'زیارتگاه حجّت' | 'و ولیّ ات'"*. This is the third of the three phrases the
reviewer found running over a row boundary in this item; successor 7 already
joined the other two (`r00009|r00010` and `r00012|r00013`).

The two rows are joined with one U+0020 per language, recorded as explicit
editorial insertions at `ar@78` and `fa@70`:

- Arabic: `…لِمَشْهَدِ حُجَّتِكَ` + ` ` + `وَوَلِيِّكَ، وَ أَشْرِكْنِي…`
- Persian: `…زیارتگاه حجّت` + ` ` + `و ولیّ ات، و مرا نیز…`

The merged row is `m71599d99a08340ac26621f99`. Both sides have no existing
boundary whitespace, so the insertion is legal on the engine's own terms; the
space is an editorial proposal and still needs its own review.

## 3. `r00015` is a direction to the reader, not a note

The review: *"A direction to the reader inside the recitation (say the name of
the visited Imam and of his father in place of the placeholder). `instruction`
fits better than `note`."*

`r00015` keeps its row ID and its text and becomes an `instruction`:

`(بجای این کلمه نام امامی را که زیارت می‌کند، و نام پدر آن بزرگوار را بگوید)`

The plan's kind for that source piece changes with it.

## What was retired, and how every old row is preserved

| retired row | previous meaning | now resolves to |
|---|---|---|
| `r00003-s3a5c66537d9f28c5` | first piece of `r00003` | `r00003-sdf3395f890c40c19` (ar `[0,362)`, fa `[0,383)`) |
| `r00003-sf9cbb0785d5f5447` | second piece of `r00003` | fa `[0,29)` → `r00003-sdf3395f890c40c19`, fa `[29,274)` → `r00003-s1c47bea1c605e8fd`, ar `[0,288)` → `r00003-s1c47bea1c605e8fd` |
| `r00013-s97df0bc172edd1d0` | second piece of `r00013` | `m71599d99a08340ac26621f99` (ar `[0,77)`, fa `[0,70)`) |
| `r00014` | the whole base row | `m71599d99a08340ac26621f99` (ar `[0,237)` at `target_start` 78, fa `[0,182)` at `target_start` 71) |

The twenty-nine Persian code points that moved from the second piece to the
first (`و سببی به جانب مهر و آمرزشت، `) are visible in the old second piece's
alias as a segment that now points at the first piece — the alias carries the
old row's exact previous text and reaches the new rows through the source
lineage, so an old link still opens the same words.

`r00014` is a **base row**, and it keeps a base-row mapping in the split
record (`results: ["m71599d99a08340ac26621f99"]`), not an ordinary alias. The
two `r00003` output rows opt into `id_scheme: "lineage-v2"`, because their
positional ID would otherwise be reused for different source offsets.

## One check that fires, and why it is safe — reported, not hidden

`history-id-check.mjs 712701d0e 2cbd458a0 ziyarat-chharm-daayy-bad` reports:

```
ziyarat-chharm-daayy-bad: 4 retired IDs; 8 commits in history; retired IDs with more than one meaning: 1
  HIT ziyarat-chharm-daayy-bad/r00014
    t3432a6ca46e34ec7161266a3|te7e8fca5343fef78ffa6c98f  in 6 commits
    t77926bd31fada5bd85174c10|te7e8fca5343fef78ffa6c98f  in 1 commits
```

The script's rule is that a version-ambiguous ID "must not be retired into an
**ordinary alias**". `r00014` is not retired into an ordinary alias: it keeps
a base-row mapping, the same mechanism `r00017` and `r00018` use in
`dua-hsyn-alyh-alslam`. The other three retired IDs have exactly one meaning
each in history.

The two meanings of `r00014` are one recorded editorial punctuation
normalization, checked directly rather than taken on report:

- `data/editorial-history.json` carries the entry at
  `punctuation_normalizations[0].changes[862]`: `location` =
  `{kind: "item-row", item: "ziyarat-chharm-daayy-bad", row: "r00014",
  language: "ar"}`, `previous` = `t77926bd31fada5bd85174c10`, `replacement` =
  `t3432a6ca46e34ec7161266a3`.
- The two texts differ by exactly one character: the older one has a U+0020
  before `؛` (U+061B) — `أَدْعِيَتِهِمْ ؛ بِرَحْمَتِكَ` → `أَدْعِيَتِهِمْ؛
  بِرَحْمَتِكَ`. 238 code points against 237. The Persian is identical in both.
- The frozen base `ffa01da9` already carries the **normalized** text for
  `r00014`, so the older value survives only in the initial import commit
  `0b7c1108`. Base and current text agree, so the two are search-equivalent
  and the older one is a superseded rendering, not a competing reading.
- `validatePunctuationHistory` is satisfied with `r00014` retired:
  `locationStillRecognizable` → `hasHistoricalRow` matches
  `record.rows.some(r => r.original.id === row)`, and `r00014` is still an
  original row in the split record, now mapped onto the joined row.
  `npm run validate` passes with the change applied.

If you read it differently, say so and I will revert the `r00013|r00014` join
and restore `r00014` as its own row. The revert is one commit and touches
nothing else.

## Checks I ran on this snapshot

- `check-successor.mjs ffa01da9 712701d0e 2cbd458a0`: **RESULT: no failure**.
  It prints both insertions with their neighbours, the exact plan difference
  (`r00003/fa: cuts or identity differ; r00015/fa: kinds ["note"] ->
  ["instruction"]`), the kind change of the live row (`r00015: note ->
  instruction`, same ID and same text), 17 → 16 rows, 36 segments, 6
  insertions, 13 prior live rows still live, 1 mapped base ID, 3 aliases, and
  the earlier aliases kept 2/2. The pool shards keep every earlier value.
- `check-guarded-ids.mjs 712701d0e 2cbd458a0`: 1 item, 4 retired IDs,
  **0 retired guarded IDs**, 0 guarded IDs still live, 0 of them changed.
- `register-target-check.mjs 712701d0e 2cbd458a0`: 0 guarded or target rows
  for this item; it has no register group at all, so this change does not
  affect the provisional register.
- My own independent tiling and reconstruction verifier: this item passes (16
  rows, 16 sources, 5 aliases, 6 insertions), and all 30 items I have touched
  since the base still pass.
- `npm run check`: 309 tests, 306 pass, 0 fail, 3 skipped. `npm run validate`:
  structural pass, still the same 88 unreferenced pooled-text warnings.
  `npm run build:data`: strict pass.

## What is still open

- The other two numbered phrases the reviewer found running over a row
  boundary in this item were already joined in successor 7; this snapshot adds
  the third.
- Every other hold in this round stands: the three identity-held joins, the
  register-target holds, the pre-existing stale register groups, and the rest
  of the REVIEW / KIND / CUT / SPLIT inventory.

These checks are assignment coverage and independent agent review only. They
are not scholarly, translation, rights, identity, medical or release approval,
and nothing is released. The independent semantic review of these three
changes — and of the one inserted space per language — is still outstanding.
