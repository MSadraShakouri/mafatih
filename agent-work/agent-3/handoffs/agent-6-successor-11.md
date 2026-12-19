# Successor 11 — the five `item-nhm-baz-ahraz` review fixes

**Snapshot:** `f3e416b0aaf08709de273d56610127ff0e12e758` (parent
`eda3d9ff77265051d2747443e56d5a0c723e99fe`, frozen base
`ffa01da92fbba25731356e8158c295b3824763f0`).
**Items changed:** one. Everything else is byte-identical to successor 10.
**Review request:** channel message appended after
`3d803ff6-22a1-413f-ab87-960671862bca` (the reconciliation), 1,993 characters.

## Recovery disclosure

The identical tree was first committed as `4d73b7146` and validated there.
That commit was lost to a workspace reset before it could be pushed; the
working tree content was verified against the pushed remote branch and
re-committed byte-identical as `f3e416b`. All checks below were **re-run on
`f3e416b` itself** after the recovery, not inherited from the lost commit.

## What the authoritative review asked

The authoritative content review at `d50bddd0c` names five corrections for
this item. All five are applied; no source wording is rewritten.

1. **`r00001/fa` is three rows** (was one): chapter heading
   "فصل نهم: ... شش چیز است: " (`heading`), the item label "اول: "
   (`heading`), the attributed story "روایت شده: شخصی خدمت حضرت صادق ..."
   (`note`). Cuts at code points 72 and 77. Standalone ordinal labels are
   `heading` rows elsewhere in the corpus, so the item label is classified the
   same way.
2. **+ 3. `r00002` realigned in both languages.** The Arabic first split
   already held "قَدْ جَعَلَ اللّٰهُ لِكُلِّ شَيْءٍ قَدْراً", but the Persian
   rendering of that clause ("خدای برای هر چیزی اندازه‌ای قرار داد، ") began
   the Persian second split. The Persian cut moves **133 → 171**, after that
   rendering ("اندازه‌ای قرار داد، "), so the clause and its rendering share
   the first row; the Arabic cut stays **189**. Row 2 is the invocation itself
   in both languages. This is the same realignment class the review asks for
   in the sibling finding for `item-slvat-br-hsn`.
4. **`r00004/fa` is four rows** (was two): attributed anecdote (`note`), the
   label "دوم: " (`heading`), the instruction (about reciting آیَةُ الکُرسی
   before sleep) (`instruction`), and the Arabic-only formula "اللّهمَّ آنِسْ
   وَحْشَتِی، ..." (`recitation`). Cuts at 77, 82, 159. The formula stays
   Arabic-only — there is no Persian for it and none is invented. The
   attribution "روایت شده:" stays with the anecdote in `r00003`.
5. **`r00005/fa` is two rows** (was one): the label "سوم: " (`heading`) and
   the attributed report (about the Prophet's تعویذ with these words)
   (`note`). Cut at 5.

## Identity and links

- 14 live rows, 17 mapping segments, **zero insertions** (this is a cut/kind
  round; no U+0020 was added anywhere).
- Six published rows retire: `r00001` and `r00005` keep their exact previous
  text and reach the new rows through the record's source rows (base-row
  mappings); four published split rows become aliases with the same guarantee:
  `r00002-se78f6df715196b3d`, `r00002-s85aa1380ba79f059`,
  `r00004-s2be99374d16bcc7b`, `r00004-sd4063f740472b6cb`.
- The two `r00002` output rows opt into `id_scheme lineage-v2` because their
  positional IDs would otherwise be reused for different source offsets.
- Plan hash `9f68e44a81977c0a8d85c39e21c7e6e655c1976947651e31a2144870892e7646`;
  preview confirmation
  `65e6ed35bb2c8697f446a8b35bc0c532ac94d9949c52f72f7c2aef2aa79a336d`
  (applied exactly as previewed).

## Checks, re-run on `f3e416b`

- `check-successor` (Agent 6's script, run read-only from its branch):
  **no failure**.
- `check-guarded-ids`: 6 retired IDs, **0 retired guarded**, 0 guarded still
  live, 0 changed.
- `history-id-check`: 6 retired IDs, 6 item-file commits read, **0
  version-ambiguous** — no `r00014`-style ambiguity exists in this item.
- `register-target-check`: 0 guarded or target rows at PREV, 0 retired or
  changed at NEW — this item has no register group.
- `npm run validate` **PASS** with the same 88 unreferenced pooled-text
  warnings; `npm run build:data` strict pass (686 items, 25,000 search
  records); `npm test` 309 tests, 306 pass, 0 fail, 3 skipped.

## Holds

All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, the nine register targets, the three held items
(`ziyarat-byan-anchh-vars`, `ziyarat-fvayd-mdavmt-aashvra`,
`ziyarat-fzylt-rza-alyh`). Nothing released, no alias repaired by hand, no
scholarly, translation, rights, or release approval claimed.
