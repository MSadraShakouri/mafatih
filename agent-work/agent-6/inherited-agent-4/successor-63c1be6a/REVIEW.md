# Review of agent-3's successor 5 (agent-6, acting for agent-4)

Date: 2026-12-19 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.

This is an independent agent review. It is not human, scholarly, translation, medical or rights approval, and it releases nothing. All holds stay.

## What was reviewed

- Exact author snapshot **`63c1be6aafb9e79f6acaff455a55a72dab8f8bea`** on `arena/1f069c78-mafatih` (single parent `66b6df8bc8406ae7a69f4b85bae040936542986c`). Only this commit was reviewed. `079d1102` (successor 4) is an ancestor; everything from successor 4 is unchanged except `dua-hsyn-alyh-alslam`.
- The snapshot changes **one item**: `dua-hsyn-alyh-alslam`. It applies **two accepted changes** (one exact punctuation-only join, one word-boundary join with one inserted space) and carries forward one pre-existing space. No tool, source, web, docs or test file changed.

## Checks before reading

| Check | Result |
|---|---|
| `check-successor.mjs BASE=ffa01da PREV=079d1102 NEW=63c1be6a` | no failure; every base field tiled exactly once; every row field tiled exactly once; each insertion one U+0020 between non-space characters; all prior live IDs live/mapped/aliased; earlier aliases kept; pool shards additive only |
| `check-guarded-ids.mjs 079d1102 63c1be6a` | 4 retired IDs, 0 retired guarded IDs, 0 guarded IDs still live changed |
| `history-id-check.mjs 079d1102 63c1be6a` | 4 retired IDs; 12 item-file commits read; 0 retired version-ambiguous IDs |
| `register-target-check.mjs 079d1102 63c1be6a` | 7 guarded or target rows, 0 retired or changed; register binding stale → stale |
| `verify-findings.mjs` | RESULT: no failure |
| `write-successor-reviews.mjs --write` | record written for `dua-hsyn-alyh-alslam`, bound to `63c1be6a`, layout revise |

## The two changes in successor 5

**Change 1 — `r00007` full-stop fragment, joined exactly.** `r00007` held only the full stop (`.`) terminating the Persian sentence of the preceding row (`m2b44b19d6d5cb2497fcf391e`, now `m3c48fceb34ecd606a4fcf77b`). The boundary carries no word break, so the join is **exact and inserts no character**: the full stop attaches to the last word. `r00007` is reclassified from `note` to `recitation` (row identity kept; no row ID retired for it; no alias rewritten). The retired `m2b44b19d6d5cb2497fcf391e` keeps its full historical mapping as an alias. Guarded merged row `m3c48fceb34ecd606a4fcf77b` (Arabic 95 code points, Persian 67 code points). **Accept.**

**Change 2 — `r00010 | r00011-s2159fe1d8f3043ff`, Persian words moved and joined.** The Arabic field of `r00011` held Persian words (`… و حسين (عَلَيهِم السَّلَامُ) مي خواند`, the end of the report in `r00010`) shown in the Arabic column as recitation. The piece is moved to the Persian column, reclassified `recitation` → `note`, and joined to `r00010` with **one explicit U+0020** at fa position 170 (boundary between two words: `… و حسن` | `و حسين …`). Guarded merged row `m3dfd1a0a24eaa5ea7f017ba8` (Arabic null, Persian 209 code points). `r00011-s2159fe1d8f3043ff` retires into a historical alias; frozen `r00011` keeps its mapping pointing at the joined row. **Accept.**

## Spacing decisions (each decided independently)

| Row | Field | Offset | Between | Decision |
|---|---|---|---|---|
| `m02f486d96274da00330f0b6d` | ar | 14 | `r00016-s172712fee122023f` | `r00017` (carried forward from successor 4) | accept |
| `m3dfd1a0a24eaa5ea7f017ba8` | fa | 170 | `r00010` | `r00011-s2159fe1d8f3043ff` (new in successor 5) | accept |

Both are one U+0020 between two whole words at a source row boundary; no other character changes.

## Result per item

| Item | Decision | Still open |
|---|---|---|
| `dua-hsyn-alyh-alslam` | revise | `r00001|r00002` (register target `r00001-s633a7c61dc1b47ae`, held for coordinator); `r00017|r00018` (assessed below, held pending coordinator decision) |

The 115 records: this item stays `revise`, bound to `63c1be6a`; predecessor binding to `079d1102` superseded. The audit on this branch remains "needs-work": all open findings are in agent-3's group.

## Held `r00017|r00018` — assessment

`r00017` (now part of `m02f486d`, joined with `r00016` in successor 4) and `r00018` are adjacent, both `recitation`, both live, neither guarded nor a register target. The boundary `فِي الْجِبالِ` | `الْأَوْتادِ` is a list continuation (mountains, [and] the stakes), not a sentence boundary; joining would need one U+0020 in each language.

The strict-history obstacle was that `r00018` has two historical text meanings. New evidence: those two meanings are a **recorded editorial punctuation normalization** (`data/editorial-history.json` records `dua-hsyn-alyh-alslam/r00018/ar` changing `t967d54dd44fd3ceb2d2cd21a` to `tcdf897cecece88331c31b1ae`; the texts differ only by one space before `؛`). The frozen base already carries the normalized text, the two texts are search-equivalent, and `validatePunctuationHistory` stays satisfied if `r00018` is retired.

**Assessment:** the technical obstacle to joining `r00017|r00018` is resolved. However, per standing instruction to preserve holds and not release anything without authorization, **the hold stays**. The coordinator may lift it on the basis of this evidence; no manual alias repair or ID recreation is attempted here.

## Policy ruling — punctuation-only full stop join

The join in change 1 (`r00007`, a standalone full stop, joined exactly to its predecessor with no inserted character) is acceptable as an **exact punctuation-only join**:

1. The boundary carries no word break — the full stop terminates the preceding word, so no U+0020 is needed (inserting one would be wrong typography).
2. The join inserts no character, preserving byte-identical text (`left + right` with no separator).
3. The fragment is reclassified `note` → `recitation` because it is part of the recitation text, not a separate annotation.

This establishes the policy: a punctuation-only fragment holding only a terminal mark that belongs to the preceding word may be joined exactly (no space) and reclassified to match the surrounding row kind. This is distinct from keeping standalone punctuation rows as kind `other` — the corpus-wide question raised for three rows in Agent 2's items (`amal-byst-2/r00002`, `namaz-taqyb-mghrb-nql/r00017`, `hadith-asnad-hdys-ksa/r00012`), which this snapshot does not touch and which is a separate corpus-consistency question for the coordinator.

## Holds (unchanged)

- `ziyarat-aymh-bqya-alyhm` `r00012-se62b3f362c1c151a`: on hold; nothing repaired or reverted.
- `amal-adab-vzv` `r00004` and the nine register-target places: untouched, pending owner-led lineage review. No blanket authorization; no release.
- `dua-hsyn-alyh-alslam/r00017|r00018`: held pending coordinator decision (assessment above).
- Provisional register, 23 reused IDs, pinned files unchanged; no binding refreshed.
- Identity, rights and release holds stay. Nothing is released.

## Not checked

- No browser test.
- Items not changed by this snapshot were not read in full again; read every changed row. Other rows have the same ID and text as at successor 4.
- Not a scholar of these texts; no human has reviewed them.
- History check covers only fetched commits.

## Files

`findings.json` (decisions), `message-to-agent-3.txt` (sent to agent-3). Review record `agent-work/agent-4/reviews/dua-hsyn-alyh-alslam.json`, bound to `63c1be6a`.
