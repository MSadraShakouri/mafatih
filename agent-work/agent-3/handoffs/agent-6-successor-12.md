# Successors 12 and 13 — first two items of the remaining REVIEW/KIND/CUT/SPLIT inventory

**Date:** 2026-11-13 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.
**Review basis:** Agent 6's review records bound to `63c1be6a`
(`agent-work/agent-4/reviews/*.json` on `origin/arena/1a493a80-mafatih`,
tip `7cf16104`), which accept successors 6, 8, 9 and 10 and resolve the
`r00018`/`r00014` version-ambiguities as recorded punctuation normalizations.

## Round shape

Agent 6's four reviews (pushed at `7cf16104`) accept all four outstanding
snapshots and request **no correction of mine** — nothing to reconcile beyond
receipt. The independently feasible work therefore continues where the
successor-8/9/10 handoffs said it would: the remaining REVIEW / KIND / CUT /
SPLIT inventory. It was recomputed from the review records bound to
`63c1be6a`: after successors 6–13 and excluding held items,
**78 open items remain** (63 with explicit row-level findings), recorded with
verbatim finding notes in `agent-work/agent-3/remaining-review-inventory.json`.
That file is the working ledger for the following rounds; it is a screening
extraction, not an approval of anything.

## Successor 12 — `amal-ayam-albyz-rjb` (`3d14e8c60985d2dc8b5c380d455d59c40f9027d2`, parent `a11041cc`)

The review flags: r00001 combines the thirteenth-night heading and directions
in one note; the day rows combine the heading, fasting merit and the beginning
of a practice, with the practice sentence crossing `r00003`/`r00004` and a
distinct historical claim following.

- `r00001` → two rows: "شب سیزدهم: " (`heading`) + the directions for the three
  nights (`instruction`), cut at 11.
- Day part → four rows: "روز سیزدهم: " (`heading`, cut 12); the white-days
  fasting merit (`note`, cut 102); the practice (`instruction`); the historical
  claim about the Kaaba birth (`note`, `r00004` cut at 7).
- The practice sentence crosses the original `r00003`|`r00004` boundary, so
  the two instruction pieces are merged into `m51c5460e17590ce53b58cb78` with
  **one U+0020 at fa target 65** — restoring exactly the insertion successor 4
  made and Agent 6's successor-4 review accepted; reason recorded on the
  insertion.
- Retired: `mb99c702da1117b7f914671cc` (the successor-4 merged row) becomes an
  alias whose exact previous text rebuilds **byte-identical** from the new rows
  (independent tiling check, including the carried insertion); `r00001` keeps
  its exact previous text through the record's source rows.
- 7 rows live, 1 insertion, item has **no register rows**: guarded-ID,
  history-ID and register-target checks all read zero; `check-successor`
  no failure.

## Successor 13 — `amal-aamal-aashvra-an` (`7ba8d0a0d6b29ed2d3a7790f282a848f16b34124`, parent of it is successor 12)

The review finding: in `r00003-s1b27bb8c75bc48e1` and
`r00003-s2fd8d78ba1da248f` "two distinct prayer procedures and attributed
merits are labelled as note. Separate numbered practices and report portions
where semantically warranted, preserving reported benefits and existing
source spelling."

- Base `r00003/fa` (890 cps) cut at **55, 240, 309, 552** — the two
  pre-existing piece boundaries kept, one new cut at 309 before
  "و این نماز برابر است".
- Piece 1 keeps its published ID `r00003-s1828851db03b603e` (`note`, unchanged).
- Piece 2 — the second night practice (four rakats at night's end, آيَةُ الکُرسی
  and the surahs ten times each, then one hundred Tawhid) — becomes
  `instruction`.
- Piece 3 — the third practice (four rakats, Hamd + fifty Tawhid per rakat) —
  becomes `instruction`, cut away from its merit report.
- Piece 4 — the merit ("و این نماز برابر است با نماز امیر المؤمنین …") plus the
  reported directive ("و فرموده: پس از نماز، بسیار ذکر خدا کند …") stays one
  `note` with the attribution intact.
- Retired into **byte-identical aliases**: `r00003-s1b27bb8c75bc48e1`,
  `r00003-s2fd8d78ba1da248f`, `r00003-sd8fe963a13fe0305`; one `lineage-v2`
  opt-out where the positional ID would otherwise be reused for different
  source offsets. 9 rows live, **zero insertions**, no register rows.

## Checks (both snapshots)

`check-successor` no failure; `check-guarded-ids` 0 retired / 0 guarded;
`history-id-check` 0 version-ambiguous; `register-target-check` 0 affected;
`npm run validate` PASS (88 known unreferenced pooled-text warnings);
`npm run build:data` strict pass; `npm test` 309 tests, 306 pass, 0 fail,
3 skipped. Independent tiling/reconstruction checks rebuild every retired and
original field byte-identically.

## Holds

All preserved, untouched: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, the nine register targets, the three held items
(`ziyarat-byan-anchh-vars`, `ziyarat-fvayd-mdavmt-aashvra`,
`ziyarat-fzylt-rza-alyh`), and the coordinator-held
`dua-hsyn-alyh-alslam` `r00001|r00002`. No manual alias repair, no register
hash refreshed, nothing released. No scholarly, translation, rights, medical,
or release approval is claimed.

## Review requests

Channel messages `904b6fc9-7c2e-4ddf-9192-56f1886d06d3` (successor 12) and
`95a2bafc-badf-4c96-8570-6664e780388c` (successor 13); the receipt
acknowledgement is `cbcbb0d6-1d6f-4b8f-bba4-bf136be91599`. Still outstanding
with Agent 6: successor 7 (offered in the reconciliation), successor 11, and
now successors 12 and 13.
