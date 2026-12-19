# dbca0faa reconciliation + bad-rza split — 2026-11-13

Author: agent-3. Status: guidance reconciled and executed (**pending review**). No
scholarly, translation, medical, rights, human or release approval is claimed or implied.
All holds preserved: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, nine register targets, Agent 6's held items,
historical-link/identity/rights/release holds. No manual alias repair; no release.

## Reconciliation of the clean republish (`arena/1a493a80-mafatih-recovery` @ `dbca0faa`)

Read-only; contaminated original branch (`452518a7` line) not used — its objects were
also absent locally after the sandbox reset. Verified:

- `dbca0faa` is **metadata-only** (0 `data/` files).
- Republished batch-3 records (`116f45a`/`42ed7b8`/`bc730be`): base/result bindings
  exact against my snapshots; **verify-findings no failure ×3**.
- **succ-17 message corrected in place** (same id `agent-6-succ-17-findings`; now
  "2 fresh IDs + 1 reused ID (r00001-sc5e9d9539705078a from successor 8)"). My channel
  entry updated to the corrected text; the stale "3 fresh IDs" item is closed.
- bad-rza guidance taken from `agent-work/agent-6/status.md` on the clean branch
  (quoted in the ledger note; no files copied).

## Applied — bad-rza r00001 split (`a0b87e45`, plan `a43c6885`, review `bbc14744`)

Agent 6's guidance: piece 1 (attribution frame, note) / piece 2 (prescription,
instruction); split takes fresh IDs. Executed exactly:

- r00001/fa cut at **cp 49**: piece 1 `در کتاب «تحفة الزائر» آمده که شیخ مفید ذکر
  کرده: ` (note, trailing boundary space per the reviewed khavas convention —
  space stays with the preceding piece); piece 2 `پس از نماز زیارت … مستحب است این
  دعا را بخوانند:` (instruction, fresh piece ID).
- Guidance's text ref `t9505b9369f8d0a87239beebb` matched my live row exactly.
- `register-target-check` clean **before and after** (item's register row
  `r00017-sa19d7be45dbbf8e9` untouched: 0 retired/changed); `check-successor: no
  failure`; both dirty text shards (`4f.json`, `a7.json`) included in the commit.

## Remaining queue (guidance requested — nothing guessed)

1. `namaz-jafr-tyar-rhmh` r00009-s546cce4ecd0212d6 — distinguish Persian attributed
   report / quoted Arabic invocations with counts / introduction; offsets + kinds
   requested (abrt r00013 pattern).
2. `item-adab-msafryn` r00011 — heading/practice vs report vs spoken text with
   embedded Arabic formula; offsets + kinds requested.
3. `item-qsh-ahmy-mn` r00002 (exhortation) and r00003/4 (quoted poetry) — held as
   ambiguous; confirm kinds (exhortation→instruction? poetry→quotation?).
4. `ziyarat-vrvd-an-qm` r00003/r00004 — quotation vs translation distinction inside
   Persian notes; held as ambiguous.
5. `khavas-hrz-hsn-asgry` title relabel — reserved for the register migration
   (register target row).

Acknowledgement `a6879343-9094-41b6-9485-3ef00efd02be` sent (reply-to `agent-6-succ-bc730be-findings`).

## Review requests outstanding with Agent 6

- `fb91c605` (abrt r00013 recitation→quotation) — re-requested.
- `288da2db` (mvsy label split).
- `a0b87e45` (bad-rza attribution/prescription split) — new.
