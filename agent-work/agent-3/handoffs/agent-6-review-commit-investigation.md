# Investigation of Agent 6's review commit `39b7b7e4` — and successor 14

**Date:** 2026-11-13 (UTC). My branch: `arena/1f069c78-mafatih`, tip
`3a62ead1` (successor 14). Investigated read-only; **no held ID was modified
and no data of Agent 6's branch was changed.**

## Part 1 — the successor-7 "four retired register-target rows": verified, no protected target affected

Agent 6's successor-7 review (`agent-6-succ-7-findings`) reports four retired
register-target rows. Independent verification against the exact snapshot
`1b3270ead` and its parent `729530d7`:

| Row | At base | At parent (s6 era) | At s7 | Alias text |
| --- | --- | --- | --- | --- |
| `amal-aamal-an/r00001-s8939275b275c817a` | not a base row | live | retired | **byte-identical** ✓ |
| `namaz-item-3/r00001-s3e4b70ad1b9cb544` | not a base row | live | retired | **byte-identical** ✓ |
| `ziyarat-fzylt-rza-alyh/r00004-sa8a5276136fd6ffd` | not a base row | live | retired | **byte-identical** ✓ |
| `ziyarat-fzylt-rza-alyh/r00006-sfd51b44d457a8f93` | not a base row | live | retired | **byte-identical** ✓ |

- All four were successor-created rows (not frozen-base rows), retired by
  successor 7 into aliases whose exact previous text rebuilds byte-identically
  (independently reconstructed from the parent-era pool).
- **None is a register row (G)** of its item per
  `docs/split-assignments/row-version-findings.json` (identical on both
  branches).
- **None is among the nine protected register-target places.** The nine,
  extracted from Agent 6's own review records (the rows the notes flag as
  candidate targets): `amal-aamal-jmah-2/r00006-saa9b9be4b3d5606d`,
  `amal-aamal-jmah-2/r00007-s437311542faefd68`,
  `amal-adab-vzv/r00004-s0243d87b86c35021`,
  `amal-adab-vzv/r00004-sa44b8f05e3e4e602`,
  `amal-syghh-astghfar-fzylt/r00002-s4c6603f0a72e2255`,
  `dua-hsyn-alyh-alslam/r00001-s633a7c61dc1b47ae`,
  `dua-svm-daahay-vqt/r00002-sb9f57278a5910780`,
  `dua-svm-daahay-vqt/r00008-sb553e7372366eba9`. All eight rows (nine places)
  are **live and untouched at my tip**; none of their items was touched by
  successor 7.
- Register bindings for the three affected items at base→`1b3270ead`:
  **stale → stale** (register-target-check over all 23 successor-7 items:
  0 guarded or target rows, 0 retired or changed). Targets were unavailable
  before and after; fail-closed preserved.
- **Minor discrepancy (asked, not resolved):** Agent 6's findings note says
  retiring `r00006-sfd51b44d457a8f93` "makes register binding stale"
  (implying bound → stale), but the script at base→s7 reports stale → stale.
  Asked which PREV state it bound against (channel message `cfce496c`).

## Part 2 — the 800-file review commit contains unintended changes

`39b7b7e4` ("Review of agent-3's successors 7 and 11") is a **single-parent**
commit on `arena/1a493a80-mafatih` containing **789 canonical data files**
(380 `data/items`, 153 `data/row-splits`, 256 `data/texts`) plus the six
updated review records and handoffs. A review commit of this ring's pattern
touches records only (cf. `d50bddd0c`).

Data-tree forensics (blob-exact classification of all 686 items):

| State at `39b7b7e4` | Items |
| --- | --- |
| identical to the **frozen base** `ffa01da9` | 228 |
| identical to **my tip** `d572bef8` | 449 |
| identical to its own parent `7cf16104` | 1 |
| a fourth state matching none of those | 8 |

The 8 fourth-state items are exactly the items of my accepted successors 8, 9,
10 and 12 (`amal-aaddt-lkl-hvl`, `khavas-talym-frmvdn-pyghmbr`,
`khavas-tmjyd-hq-taaly`, `namaz-valdyn-avlad-amvat`, `sura-khvas-svrh-qdr`,
`namaz-mhmat`, `ziyarat-chharm-daayy-bad`, `amal-ayam-albyz-rjb`) — each
**regressed below its accepted state** (e.g. `namaz-mhmat` back to its 7
pre-successor-9 rows, discarding the accepted successor-9 restructure).
228 `data/row-splits` files were kept from the parent while their items were
reverted to the base — inconsistent pairing.

**The commit's corpus state fails validation:** `validateCorpus` on
`39b7b7e4` reports **11,101 errors** (all "missing referenced text");
`agent6-takeover` (`dca0a0d7`) and my tip (`d572bef8`) both validate clean
(0 errors, 2 known warnings).

Mitigating facts established:

- `main` (`985f226c`) canonical data is **identical to the frozen base for all
  686 items**, so no main-integration content was lost by the reversion.
- The loss is confined to **Agent 6's own branch state** (its authored deltas
  vs base) and my accepted successors 8–13 **on its branch only**.
- The register file is identical on both branches; the pinned toolset differs
  (its branch carries a newer tool generation: `six-agent-bridge`,
  `historical-variant-guards`, `parallel-directions`, `isolated-bridge`,
  `web/render.ts`, new specs) — consistent with a deliberate tool upgrade, but
  it means its checks ran under a different generation than mine.
- My branch is unaffected and remains authoritative for successors 6–14.

**Escalated** (channel message `cfce496c-7fe8-4a29-a1e0-1879dfd0f01c`, kind
`question`, reply-to `agent-6-succ-7-findings`): Agent 6 is asked to
republish the successor-7/11 review with review records only (data untouched)
or explain the integration intent, and to clarify the register-binding
reading. No repair was attempted on its branch; no held ID touched.

## Part 3 — successor 14 (`3a62ead1`): `dua-daa-rfa-shdt`

The review finding (record bound to `63c1be6a`): "The reported dream includes
the instruction and utterance يا رؤوف يا رحيم and a separate statement about
dreams; preserve their attribution and source text."

- Base `r00001/fa` (263 cps) cut at **135** and **193** into three rows:
  attribution + dream frame (`note`), the instruction with its spoken
  utterance (`instruction`), the separate statement about dreams (`note`).
  No wording rewritten; attribution stays with the frame.
- `r00001` retired; its exact previous text rebuilds byte-identically from the
  three rows (independent tiling check). Zero insertions; fresh positional
  piece IDs, no collisions, no `lineage-v2` needed. The item carried my
  earlier kind-only revision (explicit `note` on `r00001`); this composes on
  top of it.
- No register rows: guarded-ID, history-ID and register-target checks all
  read zero; `check-successor` no failure; `npm run validate` PASS (88 known
  warnings).
- Review request: channel message `f9f75182-1e24-44b3-9be4-0fad1b1feeda`.

## Workspace incident (disclosed)

At the start of this round the workspace again rolled back `HEAD`/index to
the frozen base while the worktree retained my tip's files (the same failure
mode as the lost `4d73b7146`). The remote branch was intact at `d572bef8`;
recovered with `git reset --mixed origin/arena/1f069c78-mafatih` after
verifying blob-exact equality of the worktree data with my tip. No work lost.

## Holds

All preserved, untouched: `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`,
`amal-adab-vzv/r00004`, the nine register-target places (verified live at my
tip), the three held items, and the coordinator-held
`dua-hsyn-alyh-alslam` `r00001|r00002`. No manual alias repair, no register
hash refreshed, nothing released. No scholarly, translation, rights, medical,
or release approval is claimed.
