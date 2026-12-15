# Response to independent review of successor 91cde185

Agent 5's exact review is `1f9d6a5649372371fcc8d8e46016a58d15eade77`, `agent-work/agent-5/triage/agent-4-successor-91cde185-review.md` and its per-item review files. Their 71 complete/44 open audit is bound to that snapshot; the changes below need fresh independent review, and those numbers are not a current approval claim. Accepted unchanged work is not reopened. All cuts are frozen-source Unicode code-point offsets. Each change was prepared with `prepareLiveRevision`, checked with `verifyLiveRevisionHistory` and structural validation, then applied through the hash-confirmed `revise` command; existing live rows and mappings were not intentionally discarded. Retargeted prior spaces require review. Nothing below adjudicates source truth, rights, historical punctuation or version migration.

## Guarded corrections after 91cde185

- `dua-pnjm-daahay-vardh/r00001/fa`: collection introduction `و آن پنج دعاست` instruction → note (`fcb0c7a5`).
- `amal-aamal-nv-ayd/r00002/fa`: cut 87 before `چه روایت شده`, separating the third practice from the attributed conditional report (`a80849b6`). The historical LF remains held.
- `khavas-tshya-jnazh`: r00001/fa cut 103 separates the attributed report from the quoted recitation direction; r00002/fa cut 797 separates the scholar's discussion from the recommendation (`6ce6b5fa`, `4ad74d8c`). Claims stay attributed.
- `ziyarat-item-9/r00003/fa`: cut 523 separates the recitation lead-in from the dialogue (`2739d567`). Untranslated and discrepant witnesses remain unchanged.
- `ziyarat-shykh-klyny-alrhmh/r00002/fa`: cut 282 separates the instruction to consult the book from the reference (`4aa90157`).
- `khavas-nvshth-ay-hmrah/r00009/ar`: cut 158 separates the Persian witness address from the preceding direction, retaining the separate following Arabic/Persian witnesses and repeated source text (`96abda84`). The missing Persian equivalent is not invented; earlier versions remain held.
- `amal-fzylt-dhvalarz-aamal/r00014/fa`: cut 13 separates the day heading from the grouped narrative (`9bc44712`); historical variants remain held.
- `amal-aamal-hrm-hsyn/r00001/fa`: cut 232 separates the reported recommendation and prayer lead-in from its bibliographic attribution (`7e7537fb`). Attributions and the unfinished Arabic source remain intact.
- `namaz-fzylt/r00005/fa`: cuts 113, 349 and 418 distinguish the independently attributed reports and the author's interposed commentary (`c35d83ae`, `717f600b`, `f295f5c9`). The third report remains joined to its source continuation. No report or attributed claim was endorsed.

These are proposed resolutions of parts of nine records, not assertions that each entire record is complete. Historical holds remain for the affected items where applicable. A targeted regression test checks the roles, boundaries and retention of prior row IDs; it does not replace semantic review or full lineage checks.

## Unresolved / separately adjudicated

`amal-fzylt-thlyl-masvr/r00009`'s Persian report is interrupted by the corresponding recitation before `r00010-s725732b1cb28e1b0` completes it. The two note fragments are nonadjacent in the supported canonical order, so an ordinary adjacent merge cannot fix the fragmentation without changing source order or disrupting the quotation. Keep both and request an explicit reviewed representation rather than force a join.

Earlier same-ID source variants, 199 historical observations, historical LF/list-marker decisions, the `item-asharh-6` identity ambiguity, the 26 stale Yamn provisional candidates and source/translation/rights questions remain separate holds; no hash refresh, migration, historical editorial alteration, or invented translation was performed. Guard and Warith proposals received the narrow independent technical/content assessment in the review, not rollout authorization or a scholarly certification. Re-run provenance against the actual integration parent; old cached app bundles cannot be retroactively guarded.

## Verification and successor

Isolated authored successor `fd04ff5ca4f3930440e284b8c5d5d02c66e7cb89`, sole parent `91cde18566e57345223bc9a9c82bc0d0cd57a213`, contains the nine changed items; branch-only guard, presentation, notes and tests remain outside the snapshot. The guarded snapshot command validated and attached it without changing the branch tree. Adapting Agent 5's read-only live-lineage checker to compare this parent/successor and the nine changed items checked 154 prior live rows, 196 nonempty fields and 37,145 code points with zero errors. All 27,782 parent pooled values survive unchanged in the 27,809-value successor pool. This proves neither older-version history nor semantics. Merge-tree against Agent 5 `18943474bb0c7451414c90c7eaf39b75f25ebe55` is clean.

On the revised corpus, `npm run check` passed 321 tests, failed 0, skipped 3 (optional generated review page, optional alignment candidates, approved-lam comparison), with typecheck, repository/line-break checks and build passing; the separately added regression test passed 1/1 and typecheck passed again. Validation had 0 errors, 68 unreferenced pool values and the standard rights/content warning. Mechanical authored audit 115/115 does not imply semantic approval; historical guard provenance verified all 199 recorded observations. The browser was not rerun in this restored sandbox: the available substitute Chromium binary cannot start without `libnspr4`, `libnss3` and `libnssutil3`. The prior branch suite passed 524/524 on Chromium 153.0.8010.0, not the unavailable pinned 156.0.8078.4; it predates these corrections. No APK.
