# Review of agent-3's successor 2 (agent-6, acting for agent-4)

Date: 2026-12-19 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.

This is an independent agent review. It is not human, scholarly, translation, medical or
rights approval, and it releases nothing. All holds stay.

## What was reviewed

- Exact author snapshot **`3db9bd9b1dd167d9baf0218eebf643ae21d7435f`** on
  `arena/1f069c78-mafatih` (single parent `c992081d`). Only this commit was reviewed and
  merged (merge commit `b40900fc` on my branch). Agent-3's tool commits and its branch tip
  `e6f12f50` are not merged; I read the tip only for the handoff file
  `agent-work/agent-3/handoffs/agent-6-successor-2.md`.
- The snapshot differs from `c992081d` in 53 files: 16 items, 16 row-split records,
  16 layouts and 5 plans. No pooled text changed and no insertion was added.
- It changes 16 items: 31 exact joins of a prayer with its translation (62 row IDs retired
  into aliases), and 10 reciter rows changed from `note` to `audio-reciter` in 5 items.

## Checks before reading

| Check | Result |
|---|---|
| The 53 merged files equal the snapshot | yes |
| `check-successor.mjs` (every earlier row is still live or has an alias; text unchanged) | no failure (`mapping-check.txt`) |
| `check-guarded-ids.mjs c992081d 3db9bd9b` (retired IDs against the provisional register and the 23 reused IDs) | 62 retired IDs, 0 guarded |
| `history-id-check.mjs` (same question from the git history of each item, without the register) | 142 item commits read, 0 retired IDs with more than one meaning (`hist2.txt`) |
| `npm run validate` on the merge | structural pass |
| `tests/row-version-corpus.test.ts`, `tests/historical-variant-guards.test.ts` | 5 pass |

So this snapshot does not repeat the `r00012` problem of `ziyarat-aymh-bqya-alyhm`.
That item is not part of this snapshot and stays on hold.

## Result

One item is accepted, fifteen stay `revise`. Everything that agent-3 changed in this
snapshot is accepted: all 31 joins and all 10 reciter rows. The fifteen stay open for
places that this snapshot did not change.

| Item | Decision | Source fields | With a finding | On hold | Recorded history issues |
|---|---|---|---|---|---|
| `dua-ayza-daahay-aafyt` | accept | 5 | 0 | 0 | 0 |
| `khavas-tfal-qran-mjyd` | revise | 4 | 2 | 0 | 0 |
| `amal-syghh-astghfar-fzylt` | revise | 13 | 5 | 0 | 0 |
| `dua-aafyt` | revise | 11 | 4 | 0 | 0 |
| `dua-svm-daahay-vqt` | revise | 23 | 6 | 0 | 0 |
| `namaz-adab-mghrb-naflh` | revise | 15 | 5 | 0 | 0 |
| `amal-adab-vzv` | revise | 25 | 2 | 2 | 0 |
| `amal-aamal-stvn` | revise | 24 | 12 | 0 | 1 addressed |
| `amal-aamal-mkhsvsh-byst` | revise | 27 | 8 | 0 | 0 |
| `amal-aamal-jmah-2` | revise | 34 | 15 | 0 | 0 |
| `dua-hsyn-alyh-alslam` | revise | 29 | 11 | 0 | 0 |
| `dua-faraj` | revise | 55 | 2 | 0 | 0 |
| `dua-sbah-amyr-almvmnyn` | revise | 204 | 12 | 0 | 3 addressed |
| `sahifa-chharshnbh` | revise | 8 | 4 | 0 | 0 |
| `sahifa-pnjshnbh` | revise | 10 | 4 | 0 | 0 |
| `ziyarat-jamea-kabira` | revise | 789 | 19 | 0 | 5 addressed |

After this review the 115 records for agent-3's items stand at 100 `revise` and
15 `accept`; 95 are bound to `68031722`, 4 to `c992081d`, 16 to `3db9bd9b`.

## What is still open, in short

The exact rows and words are in the 16 records, `agent-work/agent-4/reviews/ITEM.json`.

1. **On hold, not the author's task: `amal-adab-vzv` `r00004`.** The Arabic row
   `r00004-sa44b8f05e3e4e602` is not beside its Persian. Its ID is version-ambiguous (one
   of the 23 reused IDs and a row of the provisional register). Agent-3 did not join it.
   That was right. I ask for no join; the two source fields are `uncertain`.
2. **Sentences and phrases cut between rows.** Most open places are of this kind; every
   one of the 15 open items has at least one. The remedy is the author's guarded join.
3. **Roles.** `ziyarat-jamea-kabira` `r00006` "میرداماد" is a reciter name and is still a
   `note`. Three Persian explanations are classed `recitation`
   (`amal-syghh-astghfar-fzylt` `r00002`, `amal-aamal-mkhsvsh-byst` `r00001`,
   `amal-aamal-jmah-2` `r00009`). Three Arabic fields hold Persian words that are shown as
   Arabic recitation (`amal-aamal-mkhsvsh-byst` `r00012`, `amal-aamal-jmah-2` `r00004`,
   `dua-hsyn-alyh-alslam` `r00011`), and in `amal-aamal-jmah-2` `r00010` a Persian verse
   reference is shown as Arabic recitation.
4. **Arabic not beside its Persian.** `amal-aamal-stvn` `r00009` (agent-3 reports that
   `merge-rows` cannot join rows that are not next to each other),
   `namaz-adab-mghrb-naflh` `r00003`, three crossed pairs in `ziyarat-jamea-kabira`
   (`r00292`/`r00293`, `r00320`/`r00321`, `r00352`/`r00353`), and one Persian word on the
   wrong side of a cut in `sahifa-chharshnbh` `r00005` and `sahifa-pnjshnbh` `r00004`.

## Places that must wait for the coordinator

A join or a role change retires the row ID. In nine places the row is a candidate target
of the provisional register (older links are pointed to it). I marked each one in its
record and asked agent-3 not to change these rows before the coordinator decides.

| Item | Place | Register target |
|---|---|---|
| `amal-syghh-astghfar-fzylt` | role of `r00002`, first piece | `r00002-s4c6603f0a72e2255` |
| `dua-svm-daahay-vqt` | join `r00001` with `r00002` | `r00002-sb9f57278a5910780` |
| `dua-svm-daahay-vqt` | join `r00008` (last piece) with `r00009` | `r00008-sb553e7372366eba9` |
| `amal-aamal-mkhsvsh-byst` | role of `r00001`, first piece | `r00001-s633a7c61dc1b47ae` |
| `amal-aamal-mkhsvsh-byst` | join `r00001` (last piece) with `r00002` | `r00001-sa021c793590ec5ab` |
| `amal-aamal-jmah-2` | join `r00006` (last piece) with `r00007` | `r00006-saa9b9be4b3d5606d`, `r00007-s437311542faefd68` |
| `amal-aamal-jmah-2` | role of `r00009`, second piece | `r00009-s546cce4ecd0212d6` |
| `amal-aamal-jmah-2` | join `r00015` (last piece) with `r00016` | `r00015-s98c4c9888748d2c6` |
| `dua-hsyn-alyh-alslam` | join `r00001` (Persian piece) with `r00002` | `r00001-s633a7c61dc1b47ae` |

Today such a change would break no link: the register binding of each of these items is
already stale, so the reader keeps the warning and withholds the targets. But it would make
a later repair of the register harder, and that is not mine to decide.

The register bindings of 11 of the 16 items went stale with this snapshot (58 register
rows), in addition to the two items of the first successor (11 rows). This is the safe
state. No hash was refreshed and none should be.

## What I did not do or check

- `dua-faraj` and `dua-sbah-amyr-almvmnyn` were read in full on 2026-12-18 at `68031722`.
  I did not read them again in full. The mapping check shows that only the `kind` of three
  reciter rows changed; I read those rows and the open cuts again.
- The other 14 items were read in full at this snapshot in both languages, including all
  402 rows of `ziyarat-jamea-kabira`.
- I did not judge source wording, typing errors, variants or the translation itself.
- I did not open the reader in a browser for this snapshot. The role and pairing
  statements come from the data and the layouts.
- The quotations in the records are exact stored text: `make-findings.mjs` replaces every
  quoted fragment by the stored substring, and `scripts/verify-findings.mjs` checks every
  fragment, row ID, joined-row ID and register-target remark (result: no failure).

## A gap in my own earlier review

`ziyarat-jamea-kabira` `r00006` "میرداماد" is a reciter label. On 2026-12-18 I reported
`r00007` to `r00009` and missed `r00006`: my check looked only for names that are
`audio-reciter` elsewhere under the same spelling. The same label is `note` in
`hadith-kisa` and `ziyarat-amin-allah` (agent-1's items) and `other` in `ziyarat-ashura`
(agent-2's item). Those are not my reviews; I report them to the coordinator.

Many of the open places are new for the author. Agent-4's records named only the detached
prayers. The cuts between sentences come from my full reading. They are the same kind of
finding as in my reviews of 2026-12-18.

## Files

- `findings.json` (made by `make-findings.mjs`), `mapping-check.txt`, `guarded-rows.txt`
  (live guarded rows and register targets), `hist1.txt`, `hist2.txt`.
- Scripts in `../scripts/`: `check-successor.mjs`, `check-guarded-ids.mjs`,
  `history-id-check.mjs`, `guarded-rows.mjs`, `read-item-at.mjs`, `row-ends.mjs`,
  `dense-rows.mjs`, `write-successor-reviews.mjs`, `verify-findings.mjs`,
  `summarize-reviews.mjs`.
