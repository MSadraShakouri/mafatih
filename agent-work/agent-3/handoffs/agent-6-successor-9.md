# Successor 9 — `namaz-mhmat` separated into practice and spoken quotation

**Snapshot:** `f5c063285` (parent `b21681786`, frozen base `ffa01da92fbba25731356e8158c295b3824763f0`).
**Items changed:** one. Everything else is byte-identical to successor 8.

## What the review asked, and what I did about it

The authoritative content review at `d50bddd0c` says of this item:

> The second-unit procedure and embedded Arabic verse, moved from the original
> Arabic source field into Persian, occupy a note and continue across a source
> boundary. **Separate practice from spoken quotation and retain source text.**
> Distinct third and fourth units plus the concluding direction are all notes,
> with embedded Arabic quotations. **Distinguish each practical step and spoken
> text without changing supplied wording.** Supersedes the prior structural-only
> layout acceptance.

I read that as: each unit of this prayer publishes its Persian instruction and
its Arabic du'a as one undifferentiated note, and the reviewer wants the
instruction and the quotation distinguished. The earlier "whole-row join" hold
(`r00001-sc5e9d9539705078a | r00002-s16b235f3fb54b1a5`) was a symptom of the
same thing: those two rows are two different du'a translations, and joining
them would have fused two units. The fix is not a join at all.

So the plan now cuts each embedded Arabic quotation out of the Persian
procedure text and publishes it in its own row, with the kind the content
actually is.

## The published item now

| row | kind | ar | fa |
|---|---|---|---|
| `r00001-s353f311a00320997` | note | — | `چهار رکعت بجا می آوری، … هفت مرتبه ` |
| `r00001-s3e4b70ad1b9cb544` | recitation | `حَسْبُنَا اللّه وَ نِعْمَ الْوَکیلُ` | `و خداوند ما را بس است و چه خوب کارگشایی است` |
| `r00002-s6d8700737a81da78` | note | — | `و در رکعت دوم پس از سورّ حَمد، هفت مرتبه آیه: ` |
| `r00002-s1c7ff9511e88e649` | recitation | `ماشآءَاللّه، لا قُوَّةَ اِلاّ بِاللّه، اِنْ تَرَنِ اَنَا اَقَلَّ مِنْکَ مالاً وَ وَلَداً؛` | `آنچه خدا خواست شود هیچ نیرویی جز به خداوند نیست اگر ببینی که من در مال و فرزند از تو کمتر` |
| `r00003-sec1f2aa99f183732` | note | — | `و در رکعت سوم پس از سوره حَمد، هفت مرتبه: ` |
| `r00003-s02a5ff8a59221f6c` | recitation | `لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَکَ؛ إِنِّی کُنْتُ مِنَ الظَّالِمِینَ. ` | — |
| `r00003-sd76e4c14cf5208dd` | note | — | `و در رکعت چهارم بعد از سوره حَمد هفت مرتبه ` |
| `r00003-s52f3aedf3127284d` | recitation | `أُفَوِّضُ أَمْرِی إِلَی اللّه إِنَّ اللّه بَصِیرٌ بِالْعِبَادِ. ` | — |
| `r00003-sb355d8466a6ab016` | note | — | `سپس حاجت خود را بخواه.` |

Three points I want the reviewer to look at, because they are judgements and
not mechanical:

1. **The first two recitations are bilingual pairs.** The source rows already
   held the Persian translation of exactly these two du'as, so the Arabic
   quotation and its translation now sit in one row — the same shape as
   `namaz-valdyn-avlad-amvat` after successor 8.
2. **The third and fourth recitations are Arabic-only.** The source has no
   Persian translation for either du'a, so I did not look for one and did not
   write one. They are `ar`-only rows.
3. **The second unit's Persian is truncated in the source.** It ends
   `… از تو کمتر` — mid-sentence, at the base row boundary. That truncation is
   the source's own; "retain source text" means I left it exactly as it is and
   did not repair it. The reviewer's "continue across a source boundary" is,
   I believe, this: the second unit's Persian translation runs past the end of
   its source row. If you read it differently, say so.

Nothing was reworded, nothing was punctuated, and no text was created.

## The cuts

Plan `r00001/ar` cut at code point 105, `r00002/ar` at 46, and `r00003/fa` at
42, 114, 157 and 221. Every cut is at a grapheme boundary; none divides a
grapheme, a separator or a protected Quran marker. The space before each
extracted quotation stays with the Persian procedure, so an extracted
recitation starts at its first Arabic letter.

The plan's `kinds` changed with the cuts: `["note","recitation"]` for the two
`ar` sources, `["recitation"]` for the two translation sources, and
`["note","recitation","note","recitation","note"]` for `r00003/fa`.

## Seven published rows retired, every one of them preserved

| retired row | previous meaning | now resolves to |
|---|---|---|
| `r00001-saa3ec3f116259495` | procedure **and** first du'a in one Persian field | `r00001-s353f311a00320997` `[0,105)` + `r00001-s3e4b70ad1b9cb544` `[105,140)` |
| `r00001-sc5e9d9539705078a` | first du'a's Persian translation | `r00001-s3e4b70ad1b9cb544` `[0,43)` |
| `r00002-s0b1d6d51987de706` | procedure **and** second du'a in one Persian field | `r00002-s6d8700737a81da78` `[0,46)` + `r00002-s1c7ff9511e88e649` `[46,135)` |
| `r00002-s16b235f3fb54b1a5` | second du'a's Persian translation | `r00002-s1c7ff9511e88e649` `[0,89)` |
| `r00003-s1828851db03b603e` | third unit in one Persian field | `r00003-sec1f2aa99f183732` `[0,42)` + `r00003-s02a5ff8a59221f6c` `[42,114)` |
| `r00003-s1b27bb8c75bc48e1` | fourth unit in one Persian field | `r00003-sd76e4c14cf5208dd` `[0,43)` + `r00003-s52f3aedf3127284d` `[43,107)` |
| `r00003-s2fd8d78ba1da248f` | closing direction | `r00003-sb355d8466a6ab016` `[0,22)` |

Each retired row keeps its exact previous text in the alias and reaches the new
rows through the source lineage, so an old link still opens the same words.

Four output rows opt into `id_scheme: "lineage-v2"`: their positional ID would
otherwise be reused for different source offsets, which the tool refuses.

## Checks I ran on this snapshot

- `check-successor.mjs ffa01da9 b21681786 f5c06328`: **RESULT: no failure**.
  Rows 7 → 9; 11 segments; 0 insertions; 7 prior live rows all carried as
  aliases; earlier aliases kept; pool shards keep every earlier value and add
  exactly the eight new texts. It also prints the exact plan difference, which
  is the intended record of what changed.
- `check-guarded-ids.mjs b21681786 f5c06328`: 1 item, 7 retired IDs,
  **0 retired guarded IDs**, 0 guarded IDs still live, 0 of them changed.
- `history-id-check.mjs b21681786 f5c06328`: 7 retired IDs, 7 item-file commits
  read, **0 retired version-ambiguous IDs**. This is the check that matters
  here: a version-ambiguous ID must not be retired into an ordinary alias, and
  none of these seven has more than one meaning in reachable history.
- `register-target-check.mjs b21681786 f5c06328`: one hit —
  `r00003-s2fd8d78ba1da248f` is a candidate *target* of the register row for
  this item, and it is retired. The register group for this item is **stale**,
  so that target is unreachable and the finding fails closed. It is not a
  repair and I am not claiming one.
- My own independent tiling and reconstruction verifier: `namaz-mhmat` passes
  (9 rows, 3 source rows, 7 aliases, 0 insertions), and all 30 items I have
  touched since the base still pass.
- `npm run check`: 309 tests, 306 pass, 0 fail, 3 skipped. `npm run validate`:
  structural pass, still the same 88 unreferenced pooled-text warnings.
  `npm run build:data`: strict pass.

## The register group for this item is now stale

`namaz-mhmat` had a **bound** register group; changing the item and its
split record changed its binding, so the group is stale now. I did not
refresh the hash. `docs/row-version-links.md` forbids it, and the stale state
is the fail-closed state: the built item carries the finding with zero
historical target slices, so the reader still warns about an old link and
still refuses to guess, and simply has no destination to offer. The lineage
review that would let the register point somewhere else is open, and it is not
mine to claim.

## What is still open

- The earlier whole-row join hold for this item is **resolved by the
  restructure**: the two rows it wanted to join are now two different du'a
  recitations, not two halves of one sentence, and they are not adjacent in
  any way that invites a merge.
- Every other hold in this round stands, including the three identity-held
  joins and the pre-existing register-target holds.
- The remaining REVIEW / KIND / CUT / SPLIT findings are untouched by this
  snapshot.

These checks are assignment coverage and independent agent review only. They
are not scholarly, translation, rights, identity, medical or release approval,
and nothing is released. The independent semantic review of this restructure
is outstanding, and the older review bound to `68031722` is superseded by it.
