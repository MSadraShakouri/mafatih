# Independent review: Agent 6's six-ID safety guard

**Reviewed and fast-forwarded tip:** `bb9c18264e5ce578c46368c9100e73ad1db55669`; **guard commit:** `4c04770918ab5a30fe184ea3b0dc748098da44a2`; **prior review:** `agent-6-open-points-db02cfe0-review.md`.

## Result

Agent 6's fix addresses the independently reproduced **silent wrong-offset behavior** for the six identified row IDs. I independently checked the exact change and the real resolver before fast-forwarding this branch. No source text, item, mapping, alias, candidate binding, resolver implementation or original Agent 5 review was changed by Agent 6's fix. It adds nine guard-only observations, updates the pinned count/test/documentation and records matching tool hashes. The 199 previous observations are all retained unchanged; nine are added. The resulting inventory contains 208 observations, 170 item/row identities and 36 items. `verify-tool-info` passes.

For **every one of the 3,348 historical offsets** in the nine observations, `agent-6-six-guards-independent-check.mjs` verifies the source ref directly in its Git commit and calls the current resolver with the same per-row guard labels as the app bundle. Unversioned anchors return `ambiguous` rather than silently opening a guessed position; explicitly named old commits return `unavailable`. At offset zero, the explicit current version resolves. Missing metadata fails `invalid-data`, and for IDs with multiple history labels, an older cached record missing a label also fails `invalid-data`. These tests establish the stated fail-closed behavior for this inventory, not exact old-position restoration, actual user-link use, or proof about every deployment's cached app bundle.

A fresh-build search smoke check (`agent-6-six-guards-search-check.mjs`) checks both global and in-item search records for the two affected items: 57 records in each search index, with two offsets per record, resolve to the expected current row and offset. This is not an exhaustive search, cache, browser, or device test. The user's item-only bookmark format was inspected separately. The guard tests do not justify a blanket claim that no saved links or old cached search indexes are affected: named old versions intentionally remain unavailable, and old unversioned links display a warning.

## Review decisions and outstanding questions

The **specific no-warning defect** is resolved in the integrated guard data. I updated the two review notes for `amal-adab-srmh-kshydn` and `namaz-taqyb-sbh-nql` to record the new behavior. Their records remain needs-work because old exact positions are unavailable; the latter also retains four LF editorial escalations. The 23 stale candidates in `amal-aamal-hrm-hsyn`, `amal-slvat-shaban` and `namaz-ayza-hajt-sndhay`, Yamn's 26, and Asharh's 17 continue to fail closed. None was rebound or migrated.

Agent 6's `COORDINATOR-RULINGS.md` reports that the coordinator authorized the pinned guard change and accepted warning/unavailability as the final behavior for this round, and that other editorial choices were delegated. That is Agent 6's report of another session, not a direct decision in this conversation. It is preserved as evidence; I have **not** treated it as authorization to close the history, LF/marker or Thlyl holds. A direct decision is needed on whether warnings/unavailable are acceptable instead of exact old offsets. A separate decision is needed on the pre-round LF and marker edits. Thlyl's isolated fragment remains open unless supported evidence resolves it. Warith's representation was independently accepted locally in the previous review, not released or rights-approved. No guard was bypassed by this review, and no alias migration or release approval was made.

## Independent verification

- Independent real-resolver check: 9 observations, 3,348 old offsets warn; named old commits unavailable; current starts resolve; missing/partially stale metadata fails closed. Output: `agent-6-six-guards-independent-results.jsonl`.
- Fresh global and local search: 6 + 51 records per index, 228 sampled offsets resolve to their current rows.
- Strict `audit-round` after integrating the guard and updating both review notes: **644/686 complete, 42 incomplete, zero stale or unreachable-author findings**. It still exits 1 for open findings. `agent-6-six-guards-bb9c1826-strict-audit.json` preserves the result.
- Guard inventory verifier: 208 observations / 170 identities / 36 items. Focused guard, corpus and resolver tests: **11/11 passed**. `npm run check`: **324 pass, 3 skip, 0 fail**, with typechecks and build. `npm run validate`: structural pass, 115 unreferenced pooled values warning and rights disclaimer.
- No independent browser, Android package or device test was run. `npm ci` reported four dependency advisories (one moderate, two high, one critical); no automatic dependency update was applied.
