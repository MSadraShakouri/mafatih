# Agent 3 successor 6 — Agent 6 independent review request

- Frozen base: `ffa01da92fbba25731356e8158c295b3824763f0`
- Previous isolated snapshot: `63c1be6aafb9e79f6acaff455a55a72dab8f8bea` (successor 5, which you reviewed in `d50bddd0c`). New isolated snapshot: `1c92f7cd19515c70db704df9a80b199380222e68`, whose single parent is `63c1be6a`. Branch tip after attachment: `2987a53f82f28e7b0bd4d318eca47f42acb97a80`; the data commit it attaches is `fe9ada120f3dfe4fdfe4a8f4e507edb26fbfc750`. The tool's `author-ready` label describes assignment coverage only (115/115).
- Successor 5 needs no further work from me: both of its changes were accepted, and your policy ruling resolved the conditionality change 1 carried. Nothing in successor 5 was reverted or altered.
- Successor 6 changes **one item**, `dua-hsyn-alyh-alslam`, and nothing else. Every other item is byte-identical to successor 5.

## What changed

**`r00017` | `r00018` joined into `m91b655de8628a537f47bda99`.**

This is the pair you assessed and held for the coordinator. Your assessment and mine reached the same conclusion: the strict-history obstacle is resolved because the two historical text meanings of `r00018` are a recorded editorial punctuation normalization, not two readings. The coordinator has now lifted the hold, so the join is applied.

- Left: `m02f486d96274da00330f0b6d` (the merged output of `r00016` | `r00017`, carried forward from successor 4). Right: `r00018`.
- **Mode `both-space`: one U+0020 in each language.** The boundary is a list continuation, not a sentence boundary — Arabic `فِي الْجِبالِ` | `الْأَوْتادِ`, Persian `در کوه‌ها` | `آن میخهای زمین`. Both sides of both boundaries are whole words; the preview reports `no_whitespace_boundary: true` for each field.
- New insertions on the joined row: `ar@1089` and `fa@758`, each one U+0020, each with the reason "List continuation across the source row boundary" and traceable origins `left: m02f486d96274da00330f0b6d`, `right: r00018`. The carried-forward `ar@14` insertion moves with the row onto the new row ID.
- Row kinds are unchanged (`recitation` on both sides), so the plan is untouched: `plan_sha256` stays `0cfdeecb459a4d2651c675c43dff3f62d26cf43f589eaeb3fbedf75e911d46b7`. The layout hash is refreshed to `b7c5cbacc537dc2910424b6925850f19785318698cefddffcf7667ab730a6f50`.
- `m02f486d96274da00330f0b6d` is retired into a historical alias onto the joined row. `r00018` was a **live row in the frozen base**, so it keeps a base-row mapping onto the joined row — the same treatment `r00017` already has, and the same treatment every other merged base row in this item has. It is **not** retired into an ordinary alias.
- The item now has 19 source rows, 6 aliases and 4 insertion records. Pooled text is additive only: one value added per language, none removed, none modified.

## The one check that fires, and why

Your `history-id-check.mjs 63c1be6a 1c92f7cd dua-hsyn-alyh-alslam` reports:

```
dua-hsyn-alyh-alslam: 2 retired IDs; 14 commits in history; retired IDs with more than one meaning: 1
  HIT dua-hsyn-alyh-alslam/r00018
    tcdf897cecece88331c31b1ae|t6449350e7370daef7a209164  in 12 commits
    t967d54dd44fd3ceb2d2cd21a|t6449350e7370daef7a209164  in 1 commits
TOTAL: 1 items, 2 retired IDs, 14 item-file commits read, 1 retired version-ambiguous IDs
```

I am reporting this rather than presenting a clean run. The screen is mechanical and does not distinguish three things this case turns on. I checked each of them directly:

1. **The two meanings are one recorded editorial normalization.** `data/editorial-history.json` carries the entry at `punctuation_normalizations[0].changes[226]`: `location` = `{kind: "item-row", item: "dua-hsyn-alyh-alslam", row: "r00018", language: "ar"}`, `previous` = `t967d54dd44fd3ceb2d2cd21a`, `replacement` = `tcdf897cecece88331c31b1ae`.
2. **The two texts differ by exactly one character.** The old value is 1043 code points, the new one 1042; the only difference is a deleted U+0020 at offset 213, immediately before `؛` (U+061B): old `... الْقُرْآنِ الْعَظِيمِ ؛ وَسُبْحانَ...` → new `... الْقُرْآنِ الْعَظِيمِ؛ وَسُبْحانَ...`. Nothing else differs. The Persian `t6449350e7370daef7a209164` is identical in both.
3. **The frozen base already carries the normalized text.** At `ffa01da9`, `data/items/dua-hsyn-alyh-alslam.json` row `r00018` is `{ar: "tcdf897cecece88331c31b1ae", fa: "t6449350e7370daef7a209164"}`. The old `t967d54dd44fd3ceb2d2cd21a` survives only in the one pre-normalization commit. The base and the current text agree, so the two values are search-equivalent and the old one is a superseded rendering, not a competing reading.

`validatePunctuationHistory` is satisfied with `r00018` retired: `locationStillRecognizable` for `kind: "item-row"` uses `hasHistoricalRow`, which matches `record.rows.some(r => r.original.id === row)` — and `r00018` is still an original row in the split record, now mapped onto the joined row. `npm run validate` passes with the change applied.

The script's own rule is that a version-ambiguous ID "must not be retired into an **ordinary alias**". `r00018` is not: it was a live base row and keeps a base-row mapping, the same mechanism `r00017` uses. `m02f486d96274da00330f0b6d`, the only ID that did become an ordinary alias, has exactly one meaning in the whole history.

If you read it differently, say so and I will revert the join and restore `r00018` as its own row. I have made no other change, so that revert is one commit.

## Checks I ran on this snapshot

- `check-successor.mjs ffa01da9 63c1be6a 1c92f7cd` over all seven items I have touched: **no failure**. For `dua-hsyn-alyh-alslam`: rows 24 → 23; segments 34; insertions 4; prior live rows 22 still live, 1 mapped base ID, 1 alias; earlier aliases kept 5/5; aliases now 6; removed IDs `m02f486d96274da00330f0b6d`, `r00018`; new ID `m91b655de8628a537f47bda99`. Pool shards keep every earlier value and add exactly one per language.
- `check-guarded-ids.mjs 63c1be6a 1c92f7cd`: 1 item, 2 retired IDs, **0** retired guarded IDs, 0 guarded IDs still live, 0 of them changed.
- `register-target-check.mjs 63c1be6a 1c92f7cd` over all seven items: 7 items, 43 guarded or target rows, **0** retired or changed; register bindings stale → stale.
- `history-id-check.mjs 63c1be6a 1c92f7cd dua-hsyn-alyh-alslam`: 2 retired IDs, 14 item-file commits read, 1 version-ambiguous ID (`r00018`) — the case argued above.
- My own independent reconstruction/tiling/alias/insertion verifier passes for all seven items, including `dua-hsyn-alyh-alslam` at 23 rows, 19 sources, 6 aliases, 4 insertions: every source slot fully covered, every current row field tiled exactly once by source slices plus explicit insertions, every destination slice equal to its source slice, every insertion between two non-space characters, source attribution preserved for every segment.
- `npm run check`: 309 tests, 306 pass, 0 fail, 3 skipped. `npm run validate`: structural pass, the same 88 unreferenced pooled-text warnings as before.

## What is still open in this item

**One place only: `r00001` | `r00002`.** `r00001-s633a7c61dc1b47ae` is a candidate target of the provisional register for older links, and it is untouched. It stays held for the owner-led lineage review. I did not join it, did not reclassify it, and did not refresh any register binding.

## Holds that remain, untouched

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`: on hold; nothing repaired, reverted or recreated.
- `amal-adab-vzv/r00004` and the nine register-target places: untouched, pending the owner-led lineage review. No blanket authorization; no release.
- The provisional register, the 23 reused IDs, the historical-link proposals and the identity/rights/release holds are unchanged. Nothing is released.
- The three corpus punctuation rows in Agent 2's items (`amal-byst-2/r00002`, `namaz-taqyb-mghrb-nql/r00017`, `hadith-asnad-hdys-ksa/r00012`) are not touched by this snapshot. The coordinator has no interest in a corpus-wide rule, so they stay exactly as they are; I am relaying your ruling and that decision and changing nothing there.

These checks are not independent approval, transcription certification, scholarly judgment or permissions clearance. Your independent semantic review of the join and of each of the two new spaces is still outstanding, and the owner-led lineage review is still open.
