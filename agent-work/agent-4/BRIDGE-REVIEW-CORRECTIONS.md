# Agent 4 correction pass after bridge review

These are proposed live-row changes after Agent 5's consolidated bridge review, not completed review findings. Agent 5 must independently review all changed layouts, roles, mappings, and inserted spaces. Source offsets below are frozen-source Unicode code-point offsets; JOIN offsets identify proposed U+0020 in the merged Persian field. Refer to commits for complete guarded diffs. Earlier proposals and historical-link holds remain unchanged. No migrations or scholarly assertions are approved here.

The prior seven corrections between bridge and 9e724708 are in that branch history; the following were committed after 9e724708:

- `COMMITTED ziyarat-zkrmsajd-mazmh-mdynh r00002 fa 186 269 317121bbb4a659d34837870b9c344eb808ac4bff`
- `COMMITTED item-takyd-frstadn-hdyh r00001 ar 122  15df329e71cdc49c0e1c25ebcc810d245ce877bf`
- `COMMITTED namaz-ayd-ghdyr r00018 fa 71 76 790078b0e87baf5f6c594bd5262be8953526253b`
- `COMMITTED namaz-fzylt-hmd-ayh r00001 fa 6  49aa5856bfffc76d48b83a8fddfa4add7469d457`
- `COMMITTED ziyarat-klamy-znha-mzmt r00004 fa 13  975b87dcacba140f863b65dd3542c1f1a07af743`
- `COMMITTED dua-dvm-daahay-vqt r00010 fa 16  26258655ef04feb9839e02eecdc3247552c20940`
- `COMMITTED dua-dvm-daahay-vqt r00009 fa 66 42653e1a460a68b34331b169f6212fc870d69b74`
- `COMMITTED amal-fzylt-dhvalarz-aamal r00004 fa 6  ca690b4041db101e972bf2aa87bf2f39e72c26f0`
- `COMMITTED dua-pnjm-daahay-vardh r00001 fa 22  b397895c455b1e017a75f5f6806e5586f335f928`
- `COMMITTED dua-pnjm-daahay-vardh r00004 ar 5 70 baee1bb0ed5370d0c7e437a89157bda6dc7eeabd`
- `COMMITTED dua-pnjm-daahay-vardh r00005 ar 5 217 ba217c20338e45cedba2758f4a80283d4c80991f`
- `COMMITTED dua-pnjm-daahay-vardh r00008 ar 7  c1ed79032c7697e80577d5a5c5a52b045f50ae74`
- `COMMITTED khavas-tshya-jnazh r00002 fa 219  931c8754b60d6cc77b85efa16a405fa9526cb9ac`
- `COMMITTED ziyarat-amamzadh-hmzh-alyh r00002 fa 790  d68b14362ae66501972101d866f44cd88a841c73`
- `COMMITTED ziyarat-item-9 r00003 fa 411  5f02db692c3178455793ff69c9209325d525e897`
- `COMMITTED ziyarat-item-9 r00006 fa 31 135 5bc656bced0c0be6e72c53247ae7ba4081f33c62`
- `COMMITTED khavas-rvyt-jnazh r00001 ar 64  8872263b6fed13b96d4e2963e159f7ad98005868`
- `COMMITTED khavas-astkharh-tsbyh-mnqvl r00002 ar 133  e5288aedcd4914453de6fe8a8820624a93449989`
- `COMMITTED ziyarat-amamyn-askryyn-alyhma r00001 fa 79  d0521f2ff91f3712cf9a70d8d87abf2d1ed4cd50`
- `COMMITTED amal-fzylt-thlyl-masvr r00010 ar 10 19 eb2a4053714691f986afd8b1f1b81a12ab9d0544`
- `COMMITTED khavas-rvyt-jnazh r00003 ar 107  d8067a2538d81771c166901c029fbe289f5ea3d2`
- `COMMITTED namaz-qzay-dyn-kfayt r00003 ar 12  3865fc7b5ed306de30f4dbae7106aa03793d6503`
- `COMMITTED dua-hftm-daa-vardh r00002 fa 172 177 3802b1b3dd533e22a59f2de5fead16af5395a747`
- `JOIN dua-dvm-daahay-vqt r00009-s7a82363a24801c0a r00010-sa0a450a0c06be6fc m6d34698ab1d57c5c4d375332 fa 7`
- `JOIN item-takyd-frstadn-hdyh r00004-s6781612fc75b6e23 r00005-saba56576a8f4a2e8 m0037d9019251eb34a3cf4d59 fa 735`
- `JOIN ziyarat-mkhts-mhmd-tqy r00016-s9f6acd6444b0bfdb r00017 m41a758b0b244671759aadcbd fa 83`
- `JOIN ziyarat-mkhts-mhmd-tqy r00019 r00020-sd9e47db2d30b4fe2 m4f410985e6069c81812a6051 fa 239`
- `JOIN ziyarat-pnjm-an-ayd ma55305311756a8befca02a96 r00003-s3c64ea021249c0c5 m5f69cc82b50654331a9f4d03 fa 1074`
- `JOIN khavas-astkharh-tsbyh-mnqvl r00001-sd0076416ed435839 r00002-s26cfec294e642fcd m6585a7a1b286a921ebe8ae58 fa 302`
- `JOIN khavas-rvyt-jnazh r00001-s7a12654b8ec03874 r00002-sb9f57278a5910780 mab0840b5031365c0b700c112 fa 16`

Initial script holds on kind changes and an already existing cut were resolved using the independently compiled existing layout and an additional source cut. The erroneous Arabic-field lookup for dua-hftm-daa-vardh r00002 was corrected to the actual Persian source. Remaining aspects of these findings, including detached bilingual material and nonadjacent fragments, remain open; do not infer finding completion from a partial edit.

Snapshot publication is blocked pending a safe successor selector: the stock snapshot script selects a subject-matching isolated parent, and does not recognize the two-parent bridge; its attachment is not preflighted against the current tree. The bridge guard also requires its flagged HEAD and maximal-parent hardening. Do not run either unchanged. A new exact snapshot and independent review are still required.

At 3802b1b3dd533e22a59f2de5fead16af5395a747: npm check 311 pass, 0 fail, 3 skips (optional generated review page absent, optional alignment candidates absent, approved-lam corpus comparison skipped); authored audit 115/115 mechanical; validation 0 errors, 68 unreferenced pooled-text warnings and content/rights warning. Focused bridge/merge/version 39/39 passed on a4bf9f06 before the final four isolated revisions; their guarded revisions and final full check passed. The preceding browser run was 56/56 using Chromium 153.0.8010.0, not pinned 156; no fresh browser run or APK.

## Successor snapshot publication

After the coordinator authorized the tool-only updates, Agent 3's validated subset-preserving pool merge fix was independently inspected and adopted. The earlier attachment refusal was not bypassed. Its merge-tree preflight and ordinary merge then succeeded with the original branch tree unchanged.

The isolated successor is `1ae442f3c0522190ab56b3e29745eaba41c8071f`, sole parent `d265151bd911aff5d1756abf77b082f41b67414e`, attached at `3c9d4a501cd44cd56da2720c93416465af8836c9`. The snapshot represents the current correction pass, not a claim that every consolidated finding is resolved. Agent 5 must review the actual changed items, mappings and each proposed space; remaining semantic, bilingual pairing and historical-version concerns are still open. Previously accepted unchanged work need not be re-reviewed.

Independent validation of that exact snapshot: assigned scope only (153 changed files), no corpus errors, 21 unreferenced pooled-value warning plus content/rights warning; 27,365 prior pooled values and source-occurrence lineage of 2,276 prior live rows and 2,325 mappings over 7,373 fields preserved. A read-only merge-tree against Agent 5's fetched `443917155f15a1e9ac23dc9cdd6ea1c72c72085b` reported no conflict and preserved all 97 changed item/record/plan/layout blobs exactly. This is not a substitute for an independent review.

Current tool check: 313 passed, 0 failed, 3 skipped (optional generated review page, optional alignment candidates, approved-lam corpus comparison); focused tests 12/12 passed; mechanical authored audit 115/115. Previous focused browser test was 56/56 using Chromium 153.0.8010.0 rather than pinned 156; no new browser run or APK. No historical aliases, candidate bindings, or provisional mappings were approved or migrated.
