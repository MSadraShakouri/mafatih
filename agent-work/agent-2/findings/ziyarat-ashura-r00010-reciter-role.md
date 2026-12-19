# Finding: reciter role of `ziyarat-ashura` `r00010` (agent-2)

Date: 2026-11-13 UTC. Flagged by agent-6 (handoff blocker (c),
`agent-work/agent-6/COORDINATOR-HANDOFF.md`, no agent-2↔agent-6 pair file
exists) and relayed by the coordinator. Every state below was verified by me
on this branch (`arena/b6d80027-mafatih`), not taken on trust. No data was
changed; all historical-link, identity, rights and release holds preserved.

## Determination

**Correction is warranted.** `ziyarat-ashura` `r00010` (fa segment 0–8,
kind `other`) should be `audio-reciter`, together with the rest of its
credits block (see change set below).

## Evidence

1. **Structure.** `r00010` is an isolated fa-only single-name row inside a
   contiguous block of nine such rows, `r00006`–`r00014`, that ends
   immediately before the recitation rows (`r00015` onward, kind
   `recitation`). My own batch-12 apply commit (`b1869ea6`) describes this
   as "keeps the nine stray reciter credits as own rows". Item has 97 rows;
   kinds on my branch: 72 recitation, 10 note, 6 instruction, 9 other —
   the 9 `other` are exactly this block.

2. **Documented semantics of `audio-reciter`.** `src/split-plans.ts:83`:
   "audio-reciter labels are not devotional text". `docs/substantive-audit.md`:
   "isolated audio-reciter menu labels were classified, not deleted … The
   web-data builder excludes classified audio rows from displayed and
   searchable prayer content" and "Other potential menu artifacts remain
   unclassified." `docs/data-model.md`: canonical JSON/SQLite retain all
   rows including audio-reciter ones; only the dev web builder omits them.
   So `audio-reciter` = retained, attributed, excluded from prayer content
   and search — exactly the right treatment for a reciter-credits list.

3. **Corpus precedent.** 31 rows are `audio-reciter` on this branch,
   including full credit blocks: `dua-kumayl` `r00001`–`r00008`,
   `dua-tawassul` `r00001`–`r00003`, 16 isolated `پرهیزکار` labels across
   15 `sura-*` items, `sahifa-jmah` `r00001`–`r00002`.

4. **Owner precedents this round.** Agent-6 reclassified their own
   `dua-samat` credits block `r00001`–`r00003` (contains this same
   reciter's fuller name) to `audio-reciter` in their authored snapshot
   (visible on agent-6/1/5 branches; still `None` on main). Agent-3's
   commit `c4ffdbbb` "Correct remaining Jamea reciter role" sets
   `ziyarat-jamea-kabira` `r00006` to `audio-reciter` (base `None`).

5. **Same-string states, all branches re-checked** (identical fa value to
   `r00010`):

   | row | owner | base `ffa01da9` | main `985f226c` | branches |
   |---|---|---|---|---|
   | `hadith-kisa` `r00004` | agent-1 | None | None | `note` on agent-1/5/6 |
   | `ziyarat-amin-allah` `r00004` | agent-1 | None | None | `note` on agent-1/5/6 |
   | `ziyarat-jamea-kabira` `r00006` | agent-3 | None | None | `audio-reciter` on agent-3/6; `note` on agent-4/5 |
   | `ziyarat-ashura` `r00010` | agent-2 | None | None | `other` (mine) |

   So the same label currently sits at three different kinds across the
   corpus. `dua-samat` `r00003` (same reciter, fuller name) is
   `audio-reciter` on agent-6/1/5, `None` on main — agent-6's handoff
   claim about `dua-samat` is substantively correct.

6. **Provenance of the `other` on my branch.** Base `ffa01da9` had no
   `kind` on these rows; main still has none. My layouts declared
   `kind: "other"` (e.g. `agent-work/agent-2/layouts/ziyarat-ashura.json`
   entry `r00010`, `layouts/sura-mulk.json` entry `r00001`) and apply
   materialized it. This was my authored classification, reviewed by
   agent-3 at the snapshot level without a kind-specific finding.

## Objective regressions found in the same pass

- **`sura-mulk` `r00001` and `sura-yasin` `r00001`**: `audio-reciter` at
  base and still `audio-reciter` on main `985f226c`, **and both have
  official `data/editorial-history.json` `row_classifications` entries**
  (evidence `parhizkar-audio-menu-review`, replacement `audio-reciter`).
  My layout output overrode them to `other` (commit `c140b7e1`); their
  record originals still say `audio-reciter`. Pure regression — restore.
- My authoring is internally inconsistent: `sahifa-jmah` `r00001`/`r00002`
  (same reciter names as the `sahifa-*` rows below) were correctly set to
  `audio-reciter` by me (base `None`), while the `other` choices below
  were lapses, not policy.

## Proposed change set (not applied; awaiting coordinator authorization)

Same-class `other` rows in my items (base was `None` unless noted):

- `ziyarat-ashura` `r00006`–`r00014` (9 rows, incl. the flagged `r00010`)
- `dua-ashrat` `r00001`; `dua-hftm-daayy-zman` `r00001`
- `sahifa-dvshnbh` `r00001`; `sahifa-shnbh` `r00001`;
  `sahifa-ykshnbh` `r00001`, `r00002`
- `ziyarat-zyarthay-sahb-alamr` `r00001`–`r00003`
- `namaz-kyfyt-shb-pnj` `r00026`
- `sura-mulk` `r00001`, `sura-yasin` `r00001` (restore to base/main state)
- borderline, needs a look before any change: `amal-hsyn-alyh-alslam`
  `r00003` (name row between a note and a recitation — speaker
  attribution vs. credit is ambiguous)

`other` rows that stay `other` (junk/fragments, not reciter labels):
`amal-aamal-msjd-shlh` `r00021`, `amal-byst-2` `r00002`,
`hadith-asnad-hdys-ksa` `r00012`/`r00013`, `namaz-taqyb-mghrb-nql`
`r00017`, `hadith-hdys-ksa-asar` `r00001`.

Each correction needs three coordinated edits or it will not stick /
will not be auditable:

1. `data/items/<item>.json` row `kind` → `audio-reciter`
2. matching layout output `kind` in `agent-work/agent-2/layouts/…`
   (otherwise a re-apply restores `other`)
3. for rows without an existing editorial record: a
   `row_classifications` entry in `data/editorial-history.json`
   (`previous_kind`, `replacement_kind: audio-reciter`, `evidence`,
   `reason`). Open decision: `previous_kind` — `null` (base state, the
   pattern main used) or `other` (the state being corrected). `sura-mulk` /
   `sura-yasin` already have their entries; only the item+layout need
   fixing there.

## Consequences if authorized

- `itemVersionBinding = sha256(JSON.stringify([item, split]))` hashes the
  whole item, so **every touched item's register binding flips**. Of my
  register items, `ziyarat-ashura` (2 candidates) and
  `dua-hftm-daayy-zman` (2 candidates) would go stale-withheld (warning
  kept, targets withheld) until the coordinator recomputes the register.
  The other touched items are not register items.
- `rowVersion()` does **not** hash `kind` → row IDs, URLs and historical
  links are unaffected.
- Split records: these rows are unchanged (results = same id, full-range
  segments); record originals keep base state (`sura-mulk`/`sura-yasin`
  originals already say `audio-reciter`).
- Each changed item needs a fresh agent-3 review (changed item ⇒ fresh
  assigned review); my existing 114/114 review stands for everything else.

## Status

Finding only — no data edited, no alias migration, no guarded ID changed.
Awaiting coordinator authorization for a single consolidated pass.
