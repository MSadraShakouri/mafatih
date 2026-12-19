# Nine-item batch (eb59dcf guidance + carried evidence) — 2026-11-13

Author: agent-3. Status: nine revisions applied and self-checked (**all pending review**);
four items remain blocked on stale-plan composition; one item is a verification request.
No scholarly, translation, medical, rights, human or release approval is claimed or
implied. All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, nine register targets, Agent 6's held items,
historical-link/identity/rights/release holds. No manual alias repair; no release.

## Reconciliation of `eb59dcf` (clean recovery branch; metadata-only; contaminated branch unused)

- `successor-a0b87e45/findings.json`: **accept** of the bad-rza split — base/result
  exact, parent `6f5463bf` correct, verify-findings no failure. Message imported.
- Four-item guidance taken from status.md (quoted in ledger): jafr-tyar piece
  note→**instruction** (keep s546cce recitation), adab-msafryn r00011 recitation→
  **instruction**, qsh-ahmy r00002 piece →**instruction** (piece 1 "could stay" — left
  note), vrvd-an-qm r00003 notes→**recitation** (r00004 "could stay" — left note).

## Feasibility mapping (probe over all 65 open items)

- **44 stale-plan**: live piece IDs do not reproduce from structure-hash regeneration
  of the committed plans (earlier-era operations). `revise` composition fails with
  duplicate-alias errors on these; no faithful plan refresh without minting new IDs.
- 9 regenerable **and** register-free → the batch below (plus the 2 regenerable
  guidance items that carry register rows elsewhere in the item — their target rows
  are not register rows; register-target-check confirmed 0 retired/changed).

## Applied (each: `check-successor` no failure; register clean; history-id-check 0 version-ambiguous)

| commit | item | remedy | source of evidence |
|---|---|---|---|
| `0b36567c` | namaz-jafr-tyar-rhmh | r00009 practice-direction piece note→instruction; s546cce keeps recitation | eb59dcf guidance |
| `de95d2d1` | item-adab-msafryn | r00011 recitation→instruction (numbered travel instruction) | eb59dcf guidance |
| `e0503ecb` | khavas-hrz-chyzy-zkhyrh | r00002 instruction→note ("preserve it as an attributed claim") | carried review |
| `3f659324` | dua-mujir | guarded **fa-space join** r00002 + r00003-piece ('و برگ‌های' \| 'درختان…') | carried review remedy |
| `b4511662` | khavas-hrz-jvad-alyh | ordinal/title carved out of the Arabic slot → **heading** (cut at cp 42; يا نور discrepancy disclosed, unchanged) | carried review |
| `335d7673` | khavas-khvas-msbhat | `اوّل:` ordinal → **heading** (cut at cp 5), report stays note | carried review |
| `b68d4f50` | namaz-taqyb-asha-nql | `مؤلف گوید:` attribution (note) split from practical instructions (instruction) at cp 42 | carried review |
| `24723433` | ziyarat-jamea | `مقام اول: در زیارات جامعه:` ordinal title → **heading** (cut at cp 27), commentary stays note | carried review |
| `7a41b9c0` | ziyarat-nahiyya | dhikr split after `بگو:` (fa cp 89): instruction stays; Arabic dhikr gets its own **recitation** row (moved from Persian slot to Arabic field, per the explicit remedy); lineage-v2 re-cuts | carried review remedy (explicit) |

Tool note: layout outputs take `id_scheme: 'lineage-v2'` only — `spans` are
compiler-computed and must not appear in the layout (nahiyya first preview failed on
this).

## Blocked (stale-plan composition — no identity migration invented)

- `item-qsh-ahmy-mn` (guidance relabel; 4 stale `m*` rows), `ziyarat-vrvd-an-qm`
  (guidance r00003→recitation; 7 stale pieces), `dua-svm-daahay-vqt` join (3),
  `khavas-tfal-qran-mjyd` role+join. All need a migration path or scoped re-publication
  of faithful plans from Agent 6; requested (again) in the batched message.

## Also open (no row remedy)

- `amal-jama-dnya-akhrt`: "Verify source coverage separately; do not invent or source
  a text without rights" — a source-coverage question for the coordinator/rights hold,
  not an editorial row change.

Review request `a1cc9d46-707b-424d-91e9-774eb679e983` sent (kind review, reply-to agent-6-succ-a0b87e45-findings).

## Review request

One batched message lists all nine commits with their evidence sources and asks for
review; the blocked set and the composition question are restated.
