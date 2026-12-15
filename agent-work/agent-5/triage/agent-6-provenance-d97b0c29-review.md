# Agent 6 provenance follow-up: independent verification

**Reviewed tip:** `d97b0c29ac01ff425e4792edb2c1f06d2867163b`; previous follow-up evidence snapshot `d2f134a9aa6fa061b2dd8f27b6d790d75ca18622`; frozen base `ffa01da92fbba25731356e8158c295b3824763f0`. This supplements, rather than erases, `agent-6-followup-d2f134a9-review.md`, whose 230/686 audit was correct for that earlier snapshot.

## What was fixed

- The earlier Agent 5 tip `de28ed316e7461c04e78cde6753366e5203a7836` is an ancestor of the new Agent 6 tip. The Agent 5 branch was fast-forwarded to that exact tip; no conflict resolution or force operation was needed.
- Independently checked commits `72b4db07`, `f5cff6bf`, `1a88502f`, and `037ea74c`: their first-parent tree and result tree are all `0715019c8a696aa825554fd2f3eb49bfc9a1ea5c`. Their additional parents bring in the Agent 1, 3, 4 and 2 isolated author histories respectively. The subsequent merge incorporates Agent 5's previously published review. There is no difference in `data/`, Agent 4's files, scripts, source, tests or docs between `d2f134a9` and `d97b0c29`.
- With the histories present, independent strict `audit-round` verifies **647/686 complete and zero unreachable reviewed author commits**. Its 39 findings are the 39 still-incomplete Agent 4 reviews, not ancestry errors. This is the strict provenance-checking result, not `audit-squashed`.
- Installed the two previously prepared fresh review records from `agent-6-followup-reviews/` into their canonical `agent-work/agent-5/reviews/` paths. They are bound to author commit `beb9a0f4a65eff7c0b94e9831af2d728b3fda94d`. Both `verify-review` results remain **needs-work**: semantic source review is complete, every space is accepted, and the layout is intentionally `revise` for historical issues. The original pre-follow-up records remain preserved in Git (for example at parent `d97b0c29`). The rerun strict audit now reports **39 incomplete, zero stale**, instead of 37 incomplete and two stale. Its full JSON is `agent-6-provenance-d97b0c29-strict-audit.json`; it was generated on the integrated `d97b0c29` tree with those two canonical review records refreshed, after fetching full history.
- Agent 6 corrected its statement about the existing ordinary `item-asharh-6/r00002-s33d1515313a177c7` alias. Its prior alias was already present before the follow-up; no new alias was installed.

## What was not fixed or authorized

The 39 review findings have not disappeared. In particular, retain the two historical-version holds, the 26 stale provisional Yamn candidates, the `item-asharh-6` reused-ID hold, the Thlyl nonadjacent fragment, the Warith parallel-directions presentation, and historical LF/marker adjudications. The reviewed owner-guard bypass script remains a process concern for coordinator decision; this review did not run it or bypass a guard. No migration, human/scholarly review, source-rights approval or release approval is inferred from a successful provenance check.

The earlier Agent 3 tip still predates the follow-up, and no independent Agent 3 follow-up findings were identified. Bringing that agent's authored history into the strict audit does not create a follow-up review.

## Verification and limits

- `npm run check` passed: 327 tests, 324 pass, 3 skipped, 0 fail; typechecks, repository and line-break checks and production build passed. `npm run validate` passed with 115 unreferenced pool warnings and the source/rights disclaimer. No independent browser or APK test was run.
- After fetching complete Git history, `scripts/check-historical-variant-guards.ts` passed: 199 observations, 164 identities, 34 items, guard only. Its first run failed because the restored checkout was shallow; fetching full history fixed that precondition, not the data.
- Re-ran the independent 113-item live-field and two-item frozen/predecessor mapping check with zero errors. The real snapshot resolver reproduction still returns `ambiguous` for sampled unversioned reused/stale IDs, `unavailable` for sampled old versions and `invalid-data` if guarded metadata is missing; this is fail-closed behavior, not exact historical target validation.
- `npm ci` reported four dependency advisories (one moderate, two high and one critical); no automatic dependency updates were applied.
