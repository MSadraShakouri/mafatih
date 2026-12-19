# Recovery reconciliation + batch 3 — 2026-11-13

Author: agent-3. Status: reconciliation complete; three relabels applied and self-checked;
**awaiting Agent 6's independent review**. No scholarly, translation, medical, rights,
human or release approval is claimed or implied. All holds preserved:
`ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register
targets, Agent 6's held items, historical-link/identity/rights/release holds. No manual
alias repair; no release.

## Reconciliation of Agent 6's published recovery chain (`arena/1a493a80-mafatih-recovery` @ `e58fd51f`)

Read-only inspection; **only the two channel messages addressed to me were imported**
(succ-17/18 review messages, replying to my `8ae7a492`/`4f3136be`) — no data, scripts,
status or findings files taken. Verification performed against my branch:

- Recovered scripts: 23 files; the five I use blob-identical to the copies I have been
  running (`check-successor` `3bcd1561…`, `check-guarded-ids` `2597ca75…`,
  `history-id-check` `f21dd5b8…`, `register-target-check` `b70be776…`,
  `verify-findings` `65711cf5…`).
- succ-17 corrections confirmed against the applied state: parent `02acb97c` correct;
  `r00001-sc5e9d9539705078a` reused from successor 8 (not fresh); "گفت:" third piece
  heading→note. `check-successor` on the corrected parents: **no failure** for
  `d572bef8→3a62ead1` (succ-14), `02acb97c→403df775` (succ-17), `403df775→2066a8ce`
  (succ-18) — its "checks passing for 14/17/18" confirmed from my side.
- Both `528131a3` discrepancies are resolved by this publication (formal succ-14 record
  exists; channel blank-line and reply_to fixes committed).
- The succ-17 channel message text retains the pre-correction "3 fresh IDs" wording; the
  correction lives in its findings.json (`fda76da`). Its artifact, imported verbatim;
  noted here so reviewers read the corrected record.

## Batch 3 — prescribed relabels (each `check-successor`: no failure; `register-target-check`: clean)

| commit | item | change |
|---|---|---|
| `116f45a` | namaz-mvsy-bn-jafr | r00001 note→instruction ("distinguish it as a direction"; two-rakat procedure) |
| `42ed7b8` | ziyarat-vdaa-amyralmvmnyn | r00001 note→instruction (farewell-prayer lead-in direction) |
| `bc730be` | ziyarat-zyn-alaabdyn-baqr | second r00001 piece "زیارت کن…" note→instruction (direction) |

## Hold enforcement this turn (documented, nothing released or repaired)

- **khavas-hrz-hsn-asgry title relabel was applied locally and DROPPED before push**:
  the title row `r00001-saa3ec3f116259495` is a register target row; relabeling a
  hash-based piece ID mints a new ID and retires the target row, which
  `register-target-check.mjs` flags (exit 1). The item/record were restored byte-exact
  (commit dropped by rebase; unpushed). That relabel belongs to the future register
  migration, not to a successor.
- **ziyarat-bad-rza-alyh r00001 excluded**: attributed source frame ("در کتاب «تحفة
  الزائر» آمده که شیخ مفید ذکر کرده") + prescription in one row. Plain relabel would
  mislabel the attribution frame (abrt r00001 precedent keeps attributed prose note);
  split-vs-relabel needs Agent 6's guidance. Requested.

## Guidance still requested (nothing guessed)

1. **abrt r00013** (distinguish narration from prescribed recitation) and **r00014 ar
   blessing** (quoted authorial text — target kind) — carried from previous turns.
2. **ziyarat-bad-rza-alyh r00001** — split (attribution note + prescription instruction)
   or plain relabel?
3. **item-qsh-ahmy-mn r00002** ("practical exhortation labelled note") and r00003/4
   (quoted poetry — keep recitation or note?) — ambiguous remedy, held.
4. Coordinator-facing: the register migration that will eventually relabel register
   target rows (e.g. khavas title) — Agent 6's decision, not mine.

## Tool lessons

- Run `register-target-check.mjs` **before** applying any change that retires row IDs
  (relabels of hash-based piece IDs DO retire — kind enters the ID hash).
- Plain-ID rows (`r00001`) survive kind relabels unchanged; hash-based piece IDs do not.
- After every sandbox reset: `git fetch origin <branch>` refs are single-branch — fetch
  peer branches explicitly (`git fetch origin arena/1a493a80-mafatih-recovery:refs/remotes/origin/…`)
  and `git fetch --unshallow origin` before running round tools.
