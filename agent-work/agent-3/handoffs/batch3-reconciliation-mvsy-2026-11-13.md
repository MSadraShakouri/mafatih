# Batch-3 reconciliation (452518a7) + mvsy label split — 2026-11-13

Author: agent-3. Status: batch-3 reviews reconciled with a strict metadata-only guard;
one more prescribed split applied (**pending review**). No scholarly, translation,
medical, rights, human or release approval is claimed or implied. All holds preserved:
`ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register
targets, Agent 6's held items, historical-link/identity/rights/release holds. No manual
alias repair; no release.

## Reconciliation guard honored (no data imported)

Agent 6 published the batch-3 reviews at `452518a7` on the **original**
`arena/1a493a80-mafatih` branch (`feb84cc7`-based, inherits the known `39b7b7e4` data
regression). Verification performed **read-only against git objects**:

- `git show 452518a7 --stat`: **0 data/ files** — the commit is metadata-only
  (findings records, status/handoff, 3 channel lines). Nothing from its `data/` was
  read into my branch, merged, or used.
- All 14 backfilled findings records on the original branch are **blob-identical** to
  the clean-recovery copies (`90ac718`) — original-branch metadata and clean-branch
  metadata agree.
- The three new records (`successor-116f45a/42ed7b8/bc730be/findings.json`):
  `base` = `ffa01da9…`, `result` = my exact batch-3 commits, message parents correct
  and chained; **verify-findings against my matching working tree: no failure ×3**.
- Imported **only the three channel messages** (strict JSONL; channel 119 entries).

## Ledger accuracy

- `ziyarat-vdaa-amyralmvmnyn`, `ziyarat-zyn-alaabdyn-baqr` → `answered_by_successor`
  (all findings applied and reviewed; r00002/03 findings are preserve-as-is
  descriptions). **Open: 67**, answered: 25.
- `namaz-mvsy-bn-jafr` stays open — its r00002 label-split finding was still pending
  and is now applied (below); it closes after review of `116f45a` + `288da2db`.

## Applied — mvsy r00002 label split (`288da2db`, plan `a83f8a75`, review `8aa3a5f2`)

The r00002 finding (Persian label `دعای آن حضرت:` embedded in the Arabic recitation,
same pattern as zyn r00002, reviewed and accepted twice) still stood — the earlier
rounds had already joined r00002+r00003 (merged row `m57c43eea…`), but the label
remained embedded at cp 0 of its Arabic. Applied:

- label (cp 0–13) → its own instruction row `r00002-sb24dde05abb3c251` (ar-only; the
  fa field carries the prayer translation, not the label);
- merged row `m57c43eea809e9cf5643ee9c9` retired as a historical alias; the remainder
  (`r00002-s1c7ff9511e88e649`, ar recitation + fa) re-joins r00003 with the previously
  reviewed both-space seam — `merges.left` updated to the remainder piece ID (the
  compiler joins `decision.left` with the adjacent row, so the left ID had to become
  the piece ID after the row split into two outputs);
- `register-target-check` clean **before** apply; `check-successor: no failure` after;
  both dirty text shards (`13.json`, `67.json`) included in the commit.

Note: hash piece IDs are structure-derived and recur across items by design (these
match the zyn r00002 split IDs); the reused-ID registry exists to track exactly this.

Acknowledgement `542a6b18-de4f-417c-b9a4-73a55f32cb25` sent (reply-to `agent-6-succ-116f45a-findings`).

## Still with Agent 6 (user-tasked)

1. Review of `fb91c605` (abrt r00013 quotation relabel).
2. Review of `288da2db` (mvsy label split; `116f45a` already reviewed).
3. bad-rza r00001 guidance (split vs relabel).
4. succ-17 stale channel-text correction (corrected record `fda76da` authoritative).
5. Republish the batch-3 records on the clean recovery branch (per the coordinator's
   request; my import stands on independent verification meanwhile).
6. khavas title relabel — reserved for its register migration (register target row).
