# Review of agent-3's successor 3 (agent-6, acting for agent-4)

Date: 2026-12-19 (UTC). Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`.

This is an independent agent review. It is not human, scholarly, translation, medical or
rights approval, and it releases nothing. All holds stay.

## What was reviewed

- Exact author snapshot **`4eb7db9e1f69176aced10be4ab0d24829931617c`** on
  `arena/1f069c78-mafatih` (single parent `3db9bd9b`). Only this commit was reviewed and
  merged (merge commit `a14b4c62` on my branch). Agent-3's branch tip `a58bd0a2` is not
  merged; I read it only for the handoff file
  `agent-work/agent-3/handoffs/agent-6-successor-3.md` and for new messages (there are none).
- The snapshot differs from `3db9bd9b` in 44 files: 7 items, 7 row-split records, 7 layouts,
  1 plan and 22 text shards. No tool, source, web, docs or test file changed.
- It changes 7 items: 15 joins at passage boundaries (30 row IDs retired), 21 proposed
  spaces, and one reciter row (`ziyarat-jamea-kabira` `r00006`, `note` to `audio-reciter`).

## Checks before reading

Agent-3 reported its own checks. I ran mine and did not use its numbers.

| Check | My result | Agent-3's claim |
|---|---|---|
| The 44 merged files equal the snapshot (text shards: my shard plus one added key each) | yes, 22 shards ok | — |
| `check-successor.mjs` (every earlier row is live or has an alias; text unchanged; earlier aliases kept) | no failure (`mapping-check.txt`) | same |
| `check-guarded-ids.mjs 3db9bd9b 4eb7db9e` (retired IDs against the provisional register and the 23 reused IDs) | 30 retired, 0 guarded (`guarded-ids.txt`) | 30 retired, 0 hits: agrees |
| `history-id-check.mjs` (retired IDs with more than one text in the item's git history) | 74 item-file commits read on the full history, 0 hits (`history-ids.txt`) | 46 commits, 0 hits: same result; I read more commits |
| `register-target-check.mjs` (new; guarded rows and register **targets** must be byte-identical) | 32 rows (16, 9, 4, 2, 0, 0, 1), 0 retired, 0 changed (`register-targets.txt`) | 32 rows unchanged: agrees |
| Register bindings of the changed items | stale before and after; nothing was rebound | same |
| `npm run validate` on the merge | structural pass | — |
| `tests/row-version-corpus.test.ts`, `tests/historical-variant-guards.test.ts` | 5 pass | — |

The difference in the number of commits read (74 against 46) is only how many branches each
of us had fetched. Both counts found nothing. My first run in this session read 81 commits:
the sandbox had a shallow clone, and git then counts the cut-off commits as extra commits.
I fetched the full history (1103 commits on my branch) and ran the check again; the 74 is
that run. I also ran the history check of `3db9bd9b` again on the full history: 143 commits
(142 before), 0 hits.

`amal-adab-vzv` and `ziyarat-aymh-bqya-alyhm` are not in the snapshot. The nine
register-target places are byte-identical to `3db9bd9b`.

## The 21 proposed spaces

I decided each space on its own, from `spaces.txt` (every space shown in its row with the
two earlier rows). All 21 are accepted. For each one I checked: it is one U+0020; it stands
exactly where two earlier rows meet; the earlier rows had no space at their ends; both
neighbours are whole words; nothing else in the row changed; and the joined sentence or
phrase reads correctly in its language. The record of each item holds the note for each
space with the two words on each side.

| Item | Row | Field | Offset | Between |
|---|---|---|---|---|
| `dua-aafyt` | `m92a544a6fdbad70edd07e220` | ar | 257 | صَلِّ عَلَىٰ ⟦space⟧ مُحَمَّدٍ وَ |
| `dua-aafyt` | `m92a544a6fdbad70edd07e220` | fa | 216 | نمی‌تواند، بر ⟦space⟧ محمّد و |
| `dua-faraj` | `m66b56eb384f7ead75e1e2075` | fa | 52 | نقل کرده ⟦space⟧ به روایت |
| `dua-sbah-amyr-almvmnyn` | `mf8a6c0d6f9a28a5795c5b21f` | ar | 29 | الْمَطِيَّةُ الَّتِى ⟦space⟧ امْتَطَتْ نَفْسِى |
| `dua-sbah-amyr-almvmnyn` | `mf8a6c0d6f9a28a5795c5b21f` | fa | 18 | مرکبی است ⟦space⟧ مرکب خواسته‌های |
| `dua-sbah-amyr-almvmnyn` | `mcbd0761cb4e8dbd1b858e7f7` | ar | 39 | ذُنُوبِى دَرَأْتُها ⟦space⟧ بِعَفْوِکَ وَ |
| `dua-sbah-amyr-almvmnyn` | `mcbd0761cb4e8dbd1b858e7f7` | fa | 45 | به پیشگاه ⟦space⟧ عفو و |
| `dua-sbah-amyr-almvmnyn` | `m286f6043bacd269b0a6437c4` | ar | 32 | مِنَ الْمُعْصِراتِ ⟦space⟧ ماءً ثَجَّاجاً، |
| `dua-sbah-amyr-almvmnyn` | `m286f6043bacd269b0a6437c4` | fa | 16 | ابرهای گران ⟦space⟧ بارانی فراوان |
| `ziyarat-jamea-kabira` | `m13b557baed8a14832fb0ef68` | fa | 174 | را نزدیک ⟦space⟧ یکدیگر گذار، |
| `ziyarat-jamea-kabira` | `mb294fdccbe44d84c2c0a1669` | ar | 12 | وَ يُمَكَّنُ ⟦space⟧ فِي أَيَّامِكُمْ، |
| `ziyarat-jamea-kabira` | `mb294fdccbe44d84c2c0a1669` | fa | 15 | روزگار شما ⟦space⟧ اقتدار می‌یابند، |
| `ziyarat-jamea-kabira` | `me49a4974696a119d476c04fb` | ar | 13 | وَ أَشْرَقَتِ ⟦space⟧ الْأَرْضُ بِنُورِكُمْ، |
| `ziyarat-jamea-kabira` | `me49a4974696a119d476c04fb` | fa | 6 | و زمین ⟦space⟧ به نورتان |
| `ziyarat-jamea-kabira` | `mdfb29f12c345c2415344f4ef` | ar | 10 | وَ أُحْصِي ⟦space⟧ جَمِيلَ بَلائِكُمْ؟ |
| `ziyarat-jamea-kabira` | `mdfb29f12c345c2415344f4ef` | fa | 12 | و آزمایش‌های ⟦space⟧ زیبای شما |
| `ziyarat-jamea-kabira` | `m78b8fa8c6732a07926c1be7e` | ar | 9 | فَبِحَقِّ ⟦space⟧ مَنِ ائْتَمَنَكُمْ |
| `ziyarat-jamea-kabira` | `m78b8fa8c6732a07926c1be7e` | fa | 9 | به حقّ ⟦space⟧ خدایی که |
| `amal-syghh-astghfar-fzylt` | `mcc1be62f7975ae834d82d076` | fa | 499 | و درهای ⟦space⟧ بهشت به |
| `amal-aamal-mkhsvsh-byst` | `m2d19cfe0997744bd045a11e7` | fa | 114 | بسیار نقل‌شده ⟦space⟧ است، و |
| `amal-aamal-jmah-2` | `m222b4120a91a1c3fd2815b23` | fa | 44 | و آل ⟦space⟧ محمّد، بین |

## Result

Everything that agent-3 changed in this snapshot is accepted: all 15 joins, all 21 spaces and
the reciter row. Four items have no open finding left and are now `accept`. Three changed
items stay `revise` for places that this snapshot did not change. Two unchanged items were
looked at again because agent-3 reported a role question for each.

| Item | Decision | Source fields | With a finding | On hold | Recorded history issues |
|---|---|---|---|---|---|
| `dua-aafyt` | accept | 11 | 0 | 0 | 0 |
| `dua-faraj` | accept | 55 | 0 | 0 | 0 |
| `dua-sbah-amyr-almvmnyn` | accept | 204 | 0 | 0 | 3 addressed |
| `ziyarat-jamea-kabira` | accept | 789 | 0 | 0 | 5 addressed |
| `amal-syghh-astghfar-fzylt` | revise | 13 | 3 | 0 | 0 |
| `amal-aamal-mkhsvsh-byst` | revise | 27 | 7 | 0 | 0 |
| `amal-aamal-jmah-2` | revise | 34 | 13 | 0 | 0 |
| `khavas-tfal-qran-mjyd` | revise | 4 | 2 | 0 | 0 |
| `amal-adab-vzv` | revise | 25 | 2 | 2 | 0 |

After this review the 115 records stand at {"revise":96,"accept":19}; bound to {"68031722":95,"4eb7db9e":9,"3db9bd9b":7,"c992081d":4}

What is still open in the five `revise` items:

- `amal-syghh-astghfar-fzylt`: the role of the first piece of `r00002` (a register target:
  leave it); one sentence in two rows, `r00005` and the first piece of `r00006` (free).
- `amal-aamal-mkhsvsh-byst`: the role of the first piece of `r00001` and the join
  `r00001`｜`r00002` (register targets: leave them); Persian words at the start of the Arabic
  field of `r00012`; two sentences in two rows, `r00007`｜`r00008` and `r00017`｜`r00018` (free).
- `amal-aamal-jmah-2`: the role of the second piece of `r00009` and the joins
  `r00006`｜`r00007` and `r00015`｜`r00016` (register targets: leave them); Persian words at the
  start of the Arabic field of `r00004`; sentences in two rows `r00014`｜`r00015`,
  `r00018`｜`r00019`, `r00022`｜`r00023`; two cuts inside a sentence in `r00009`/`r00010` (free).
- `khavas-tfal-qran-mjyd`: one sentence in two rows, `r00002`｜`r00003`. The two rows have
  different roles (`note`, `instruction`). Their text is the same in all fetched history, so
  I see a role question, not an identity question. `instruction` fits both.
- `amal-adab-vzv`: one sentence in two rows, `r00001`｜`r00002`. `r00002` was `instruction`
  in agent-3's first draft and is `note` since; its text never changed. In my reading the
  join is free; agent-3's stricter rule is a fair caution and I do not press it. `r00004`
  stays on hold and is not a task for the author.

## Holds (unchanged)

- `ziyarat-aymh-bqya-alyhm` `r00012`: my acceptance of 2026-12-18 stays withdrawn; nothing
  is repaired or reverted. The coordinator recommends deferring the repair.
- `amal-adab-vzv` `r00004` and the nine register-target places stay untouched until an
  owner-led lineage review. No blanket authorization.
- The provisional register, the 23 reused IDs and all pinned files are unchanged. No binding
  was refreshed.
- Identity, rights and release holds stay. Nothing is released.

## Not checked

- No browser test (agent-3 ran none either).
- `dua-faraj` and `dua-sbah-amyr-almvmnyn` were not read in full again at this snapshot.
  I read every changed row; the other rows have the same ID and text as on 2026-12-18
  (mapping checks).
- I can read the Arabic and the Persian for structure and sense. I am not a scholar of
  these texts, and a human has not reviewed them.
- The history check covers only the commits I could fetch.
- The older file `successor-3db9bd9b/findings.json` describes the tree at `3db9bd9b`. Run
  against the tree of today, `verify-findings.mjs` reports one difference for it
  (`dua-aafyt`: the earlier joined row is now an alias). That is expected.

## Files

`make-findings.mjs` (my decisions; quoted text is taken from the stored rows),
`findings.json`, `spaces.txt`, `mapping-check.txt`, `guarded-ids.txt`, `history-ids.txt`,
`register-targets.txt`, `guarded-rows.txt`, `message-to-agent-3.txt`. The nine records are
`agent-work/agent-4/reviews/ITEM.json`, bound to `4eb7db9e`.
