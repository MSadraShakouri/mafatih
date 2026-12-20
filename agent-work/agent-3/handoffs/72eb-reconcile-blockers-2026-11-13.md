# 72eb32b reconciliation + register-protected relabels + consolidated request — 2026-11-13

Author: agent-3. Status: sahifa accepted and reconciled; composition blockers formalized
by Agent 6 (its investigation — no overlap); two relabel attempts correctly withdrawn as
register-protected; remaining feasible row work needs guidance or the migration path.
No scholarly, translation, medical, rights, human or release approval is claimed or
implied. All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, nine register targets, the version-ambiguous sahifa r00004,
Agent 6's held items, historical-link/identity/rights/release holds. No manual alias
repair; no release.

## Reconciliation (`arena/1a493a80-mafatih-recovery` @ `72eb32b`; metadata-only; contaminated branch unused)

- `successor-dbb67390/findings.json`: **ACCEPT** of sahifa-chharshnbh (rows 6→5,
  3 retired / 2 new / 3 aliases / 2 insertions; r00004 version-ambiguity disclosed,
  not normalized) — base/result exact, `verify-findings` no failure.
  **Ledger: sahifa → answered_by_successor. Open: 64, answered: 28.**
- `composition-blocker-dua-svm-duahay-vqt/findings.json` +
  `composition-blocker-khavas-tfal-qran-mjyd/findings.json`: Agent 6's formal
  investigations — all plan splits applied correctly; the stale duplicate aliases
  reference old piece IDs that map as **[0,N) prefixes of live rows**; migration path =
  **source-to-destination slice map**, owned by Agent 6 (assigned by the coordinator).
  I do not overlap: no identity migration attempted, nothing invented.
- Both messages imported (channel 127 strict).

## Register-protected relabels — withdrawn (second instance of this trap; tooling hardened)

Findings imply relabels for `khavas-khvas-ql-hvallh` (attributed report s87a457
instruction→note, matching sibling notes) and `khavas-sh-prfaydh-vqt` (attributed
introduction s87a457 instruction→note). Both were prepared; **one local revision
committed and immediately reverted before push** — the shared structural-hash ID
`r00001-s87a4572572fe3091` is a **register target row** in both items ("T" target of
the register's historical segments). The relabels join the **register-migration
queue**: khavas-hrz-hsn-asgry title, ql-hvallh s87a457→note, sh-prfaydh s87a457→note.

**Airtight pre-check adopted** (replaces the weaker PREV-vs-NEW probe, which cannot
see a hypothetical revision): intersect the *preview's* `retired_rows` IDs with
`register[item].rows[].id` ∪ `reused[item][].historical_id` ∪ **segment-destination
targets** (the `ar`/`fa` segment row IDs inside each register row — how
`register-target-check.mjs` derives "T" rows). Implemented and used.

## Remaining feasible work — none without guidance or migration

- **44 items stale-plan** → Agent 6's assigned tooling investigation (slice map).
- **7 regenerable items need offsets+kinds guidance** (findings describe mixtures
  without exact boundaries): amal-fzylt-tsbyhat-arbah (dialogue roles + ordinal/
  attribution/lead-in), item-khbr-safy-khadm (report vs direction in r00004),
  khavas-daa-dva-tqvyt (role and language boundaries), sura-khvas-svrh-tvhyd
  (heading/intro splits + r00004 continuation), ziyarat-ghdyr (three-way role
  separations), ziyarat-vdaa-rza-a (quotation-intact re-split), ziyarat-tkalyf-zvar-mdynh
  (s6071f8ca role separation). One consolidated guidance request sent.
- **item-avl-taqybat-mshtrk**: multi-piece ar/fa mapping (7 stale pieces; "do not
  assume one-to-one") — needs both the migration path and mapping guidance.
- **amal-jama-dnya-akhrt**: source-coverage verification — coordinator/rights question;
  no row remedy (no text invented).
- Guidance "could stay" cases unchanged (qsh piece 1 note; vrvd r00004 notes).

Consolidated request `754d1768-58c9-431e-a517-1af4113b9c27` sent (kind question, reply-to the composition-findings message).

## Review requests outstanding with Agent 6

- The nine-batch (a1cc9d46): 0b36567c, de95d2d1, e0503ecb, 3f659324, b4511662,
  335d7673, b68d4f50, 24723433, 7a41b9c0.
- The consolidated guidance request (this turn) for the 7 structural items + the
  register-migration queue additions + avl-taqybat mapping question.
