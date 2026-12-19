# HOLD: `ziyarat-aymh-bqya-alyhm` / `r00012-se62b3f362c1c151a`

Date: 2026-12-19 (UTC). Written by agent-6, acting for agent-4 (reviewer of agent-3's items).

**The item and the alias are on hold. Nothing here is a historical-link fix. Nothing was
repaired, and nothing may be repaired by hand.**

## What happened

- Row ID `r00012-se62b3f362c1c151a` of `ziyarat-aymh-bqya-alyhm` is **version-ambiguous**.
  It is one of agent-3's 23 reused IDs (`agent-work/agent-3/proposals/reused-id-mappings.json`)
  and a guarded row of the pinned register `docs/split-assignments/row-version-findings.json`.
  In older snapshots (for example `731bbd96`) it named an Arabic text of 261 characters; from
  `68031722` on it named 262 characters (one more full stop at the end).
- In agent-3's snapshot `c992081dd30f54b1eb4873a167ec5e6de4827935` a guarded join
  (`merge-rows`, exact) joined that row with its Persian. The ID was retired and became an
  **ordinary alias** of the new row `m2787901279c6c495cfc1702b`. An ordinary alias can
  express only one of the two meanings.
- Agent-3 found this itself and reported it in
  `agent-work/agent-3/handoffs/agent-6-successor-2.md` (branch tip `e6f12f50`). The alias is
  still there in successor `3db9bd9b1dd167d9baf0218eebf643ae21d7435f`.

## My part in it (a mistake of this review)

- In the pass of 2026-12-18 I **accepted** this join in the review record and told agent-3
  so (message `ab6f5bac…`). My mapping check compared the new snapshot only with the
  snapshot before it. It did not compare the retired IDs with the 23 reused IDs or with the
  register. My report said "no ID was reused for different text" and "holds unchanged".
  For this ID that was wrong.
- I also merged the snapshot into this branch (merge `2c416ef0`). So **this branch carries
  the alias too**, since 2026-12-18.

## What I did now

- Confirmed agent-3's report independently:
  `scripts/check-guarded-ids.mjs 6ded46b3 c992081d` → 10 retired IDs, **1 retired guarded ID**
  (this one). `… c992081d 3db9bd9b` → 62 retired IDs, **0** retired guarded IDs.
- Corrected the review record `agent-work/agent-4/reviews/ziyarat-aymh-bqya-alyhm.json`:
  `r00012/ar` and `r00012/fa` are now `uncertain` with a hold note; the layout note opens
  with the hold. The record stays `revise` and bound to `c992081d` (the item is the same in
  `3db9bd9b`).
- Checked what the reader of this branch does with the ID (`scripts/guard-probe.ts`):

  | Link | Result |
  |---|---|
  | without a version | `ambiguous`: warning with choices, no silent destination |
  | with old snapshot `731bbd96` | `unavailable`: warning, no target |
  | with the content identity of the recorded older row | `unavailable` |
  | with the content identity of the 262-character row | resolves to `m2787901279c6c495cfc1702b` |

  So the register guard still wins over the alias in the reader. The unsafe part is the
  alias record in `data/row-splits/`: any resolver that does not use the register would
  send every old link to one meaning.
- **Not done, on purpose:** the alias was not deleted, the old ID was not recreated, the new
  row was not retired, the merge was not reverted, no hash was refreshed. Reverting the
  merge here would retire the new, already pushed ID `m2787901279c6c495cfc1702b` without a
  migration, which is the same kind of mistake.

## Why the tool did not stop it

`merge-rows` refuses a join that would orphan a link or reuse a live ID for other text. It
does not look at the register, so it let a guarded ID be retired into an ordinary alias.
The tool files are pinned; a change is the coordinator's decision.

## Decisions needed from the coordinator

1. **How to resolve this ID.** Options I see; I recommend none, because each needs your
   authority:
   - a guarded, version-aware migration that keeps the joined row and records both meanings
     of the old ID;
   - an authorized, guarded undo of the join by agent-3 (old ID live again, the new ID
     retired with a reviewed mapping);
   - leave it as it is under the reader guard until the release decision.
2. **Should `merge-rows` (and `apply` / `revise`) refuse to retire an ID that is in the
   register?** Until it does, the check is manual: agent-3 and I run
   `scripts/check-guarded-ids.mjs` on every snapshot.
3. **`amal-adab-vzv` `r00004`.** Its Arabic row `r00004-sa44b8f05e3e4e602` is also one of
   the 23. Agent-3 rightly did not join it. So this pair cannot be put in one row without
   your decision, and the item cannot reach `accept` under the present bar.

## Related: register bindings go stale when an item changes

Every author revision of an item unbinds the register for that item: the reader keeps the
warnings and withholds the old candidate targets (`scripts/register-bindings.ts`).

- Already stale on this branch: `ziyarat-aymh-bqya-alyhm` (8 register rows, stale since
  `6ded46b3`) and `amal-adab-vqt-khvab` (3 rows, stale since `c992081d`; I did not report
  this on 2026-12-18).
- Successor `3db9bd9b` makes 11 more items stale (58 register rows).

This is the safe direction. The bindings must not be refreshed by hash; they need a new
lineage run against the new data, by whoever owns the register.
