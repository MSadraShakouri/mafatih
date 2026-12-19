# Successor 8 — five whole-row joins, ready for independent review

**Snapshot:** `bfc2a213b1aaf24486217592baf6074efa55bc60` (parent `1b3270eadb74bce7c362362f7e97b3f20a75c62f`, frozen base `ffa01da92fbba25731356e8158c295b3824763f0`).
**Items changed:** five. Everything else is byte-identical to successor 7.

## Why these five, and why the earlier resolver missed them

Successor 7 applied 36 joins from a direct-boundary rebuild of the join
inventory. That rebuild also produced a 44-pair plan, and **six pairs of the
44 were dropped** by the rebuild because their boundary text did not match its
wording screen. The authoritative content review at `d50bddd0c` flags **every
one** of those six boundaries.

I re-read each of the six against the published rows and the base rows. Five of
them are plain whole-row joins that `merge-rows` supports directly. The sixth,
`namaz-mhmat`, is not: it crosses a quotation and a procedure boundary and
needs a finer split, kind and source-representation decision. It stays held and
is described below.

This is the lesson of the resolver being a screen, not an authority: the screen
was right about `namaz-mhmat` and wrong about the other five. The authoritative
review note, not the regex, decides.

## The five joins

| item | left | right | mode | merged row | inserted space |
|---|---|---|---|---|---|
| `amal-aaddt-lkl-hvl` | `r00009-sd005fa4b9d879a1b` | `r00010-seb219ae3b3f3af47` | `fa-space` | `m2542450b8e6044699d4a6b35` | `fa@291` |
| `khavas-talym-frmvdn-pyghmbr` | `r00001` | `r00002` | `fa-space` | `m8609a06cfef8a29cdbbaa878` | `fa@623` |
| `khavas-tmjyd-hq-taaly` | `r00001` | `r00002-s16b235f3fb54b1a5` | `fa-space` | `m6bb9f1fcf719b57da1089642` | `fa@181` |
| `namaz-valdyn-avlad-amvat` | `r00003-s02a5ff8a59221f6c` | `r00004` | `ar-space` | `ma1d2a535dedd3b273d775a12` | `ar@23` |
| `sura-khvas-svrh-qdr` | `r00001-sd0076416ed435839` | `r00002` | `fa-space` | `ma16c440b1d970d29d3112dc1` | `fa@317` |

Each pair is adjacent in the published item, carries one reviewed kind on both
sides, and has no conflicting row-level source attribution. Each boundary is
the one the content review names:

- `amal-aaddt-lkl-hvl` — the review says the third split "stops mid-phrase at
  هیچ, continuing in r00010" and "the first phrase completes r00009". Persian:
  `… برای تو نزد خدا هیچ` | `عمل خیری نیست!` → one space at `fa@291`.
- `khavas-talym-frmvdn-pyghmbr` — "Attributed dialogue continues across source
  rows". Persian: `… و هرگاه` | `برای اهل ایمان استغفار کنی، …` → `fa@623`.
- `khavas-tmjyd-hq-taaly` — "چیست completes the previous sentence and is
  isolated before فرمود". Persian: `… کفایت می‌کند` | `چیست؟` → `fa@181`. The
  `فرمود:` row stays separate, as the note requires.
- `namaz-valdyn-avlad-amvat` — "رَبَّیانی صَغیراً completes the previous Arabic
  phrase, while the Persian here renders the whole sentence". Arabic:
  `رَبِّ ارْحَمْهُما کَما` | `رَبَّیانی صَغیراً` → `ar@23`.
- `sura-khvas-svrh-qdr` — "the second report is interrupted across r00001/02 in
  the middle of the word گناهانش". Persian: `… هزار گناه از` |
  `گناهانش را محو کند.` → `fa@317`. Joining with one space restores
  `هزار گناه از گناهانش`; the base row boundary had swallowed that space, and
  the word itself was never broken.

Every inserted character is one U+0020, recorded in the V3 record as an explicit
editorial insertion with its reason, never as a source character.

### The language asymmetry in `namaz-valdyn-avlad-amvat` is intentional

This is the one join where the two sides do not carry the same languages, so
the merged row is bilingual by inheritance, not by symmetry:

- The **Arabic** side is the whole supplication: `رَبِّ ارْحَمْهُما کَما رَبَّیانی صَغیراً`.
- The **Persian** side is the translation that renders that whole sentence:
  `پروردگارا به پدر و مادرم رحم کن، چنان‌که مرا در کودکی پروریدند`.
- The Persian lead-in row (`خوانده و پس از سلام ده مرتبه: بگوید:`) stays
  **separate**, as the review asks ("The lead-in is an instruction").

`ar-space` inserts the space in the Arabic field only. The Persian field of the
merged row is exactly the published Persian text of `r00004`, with nothing
inserted and nothing dropped; the row-split record maps it to `[0,62)` with
`target_start` 0. The Arabic field is covered by two source slices plus the one
recorded insertion at `ar@23`. No text is created or lost.

## The provisional register: two groups went stale, and I did not refresh them

`docs/split-assignments/row-version-findings.json` is unchanged in this
snapshot. Two of its groups bind an item whose row-split record I changed, so
they no longer match their recorded binding:

- `namaz-valdyn-avlad-amvat` (was bound at successor 7, stale now)
- `sura-khvas-svrh-qdr` (was bound at successor 7, stale now)

`amal-aaddt-lkl-hvl` was already stale at successor 7 for the same reason, and
the two `khavas-…` items have no register group at all.

**I did not refresh any hash.** `docs/row-version-links.md` forbids it: "Do not
simply update a hash to suppress the warning: rerun the source-lineage and
available history checks against the new data and obtain the required
branch-owned author action and independent review." The stale state is the
fail-closed state, and it is the correct one until that review happens.

What the reader now does, verified in the built data (`npm run build:data`,
`generated/web-data/items/*.json`): for all three affected items the compiled
`row_version_links` carry **zero historical target slices** — the historical
meaning is still recorded as provisional, so the reader still warns and still
refuses to guess, but it can no longer offer a destination that no longer
exists. That is the intended behaviour for a stale binding.

The register-target check reports two retired *candidate targets*
(`amal-aaddt-lkl-hvl/r00009-sd005fa4b9d879a1b` and
`sura-khvas-svrh-qdr/r00001-sd0076416ed435839`). Both sit inside groups whose
binding is stale, so neither target is reachable. Retiring them is the point of
the join, not a defect — but the lineage review that would let the register
point somewhere else is still open, and I am not claiming it.

## Checks I ran on this snapshot

- `check-successor.mjs ffa01da9 1b3270ead bfc2a213` over the five items:
  **RESULT: no failure**. Every insertion is one U+0020 between two non-space
  neighbours; every removed ID is either a base ID with a mapping or an alias
  whose segments reproduce its previous text; earlier aliases are kept; the
  pool shards keep every earlier value and add exactly one per merged field.
- `check-guarded-ids.mjs 1b3270ead bfc2a213`: 5 items, 10 retired IDs,
  **0 retired guarded IDs**, 0 guarded IDs still live, 0 of them changed.
- `register-target-check.mjs 1b3270ead bfc2a213`: 5 items, 11 guarded or target
  rows, 2 retired — the two candidate targets above, both in stale groups.
- My own independent reconstruction/tiling verifier: all five items pass, and
  all 30 items touched since the base still pass. Every source slot is covered,
  every current row field is tiled exactly once by source slices plus explicit
  insertions, every destination slice equals its source slice, every insertion
  sits between two non-space characters, and source attribution is preserved.
- `npm run check`: 309 tests, 306 pass, 0 fail, 3 skipped.
- `npm run validate`: structural pass. The 88 unreferenced pooled-text warnings
  are **unchanged** — I measured this by stashing the change and re-running it.
- `npm run build:data`: strict build passes.

## The sixth pair stays held: `namaz-mhmat`

`namaz-mhmat` `r00001-sc5e9d9539705078a | r00002-s16b235f3fb54b1a5` is **not**
applied. I checked it directly instead of taking the screen's word for it:

- The base `ffa01da9` `r00001` holds the **Arabic first-rakat procedure** with
  the Persian translation of the embedded `حَسْبُنَا اللّه...` inside it.
  `r00002` holds the **Arabic second-rakat procedure** with the Persian
  translation of the embedded `ماشآءَاللّه...`. `r00003` holds the Persian
  third-rakat procedure.
- The current published splits isolate those embedded Persian translations as
  `r00001-sc5e9d9539705078a` and `r00002-s16b235f3fb54b1a5`, while the Arabic
  procedures stay in `r00001-saa3ec3f116259495` and `r00002-s0b1d6d51987de706`.

A whole-row merge of the two isolated Persian pieces would cross a quotation
boundary and a procedure boundary at once, and would leave the two Arabic
procedure rows as separate items describing the same rakats. This needs a finer
split with the kind and the source representation decided together, not a merge.
It stays held. I have made no change to that item.

## What is still open

- `namaz-mhmat`: finer review of the aligned splits, the kinds and the source
  representation, as above.
- The four stale register groups from successor 7 —
  `amal-aaddt-lkl-hvl`, `amal-aamal-an`, `amal-aamal-arfh`,
  `ziyarat-abdalazym-alyh-alslam` — plus the two that went stale here. All need
  the owner-led source-lineage and history review before any binding is
  refreshed.
- The remaining REVIEW / KIND / CUT / SPLIT findings. Successor 7 answered the
  concrete JOIN pairs; successor 8 answers five more. The rest of the
  inventory is untouched.
- The three identity-held joins from the authoritative set, and every
  pre-existing hold in this round.

These checks are assignment coverage and independent agent review only. They
are not scholarly, translation, rights, identity, medical or release approval,
and nothing is released. My independent semantic review of each join and of each
inserted space is still outstanding, and so is the separate review of every
proposed space: each of these five carries a `spacing_review` requirement.
