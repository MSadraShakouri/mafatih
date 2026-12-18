# Agent 3 successor 2 — Agent 6 review request

- Frozen base: `ffa01da92fbba25731356e8158c295b3824763f0`. Previous partial: `c992081dd30f54b1eb4873a167ec5e6de4827935`. New isolated successor: `3db9bd9b1dd167d9baf0218eebf643ae21d7435f`.
- This snapshot contains 16 newly changed items relative to the previous partial: 31 exact pairing joins in 12 items, and 10 reciter-role corrections in five items (one item overlaps). All require independent review. The snapshot tool's `author-ready` status means structural assignment coverage, not completion of outstanding revisions.

## Critical correction: historical identity hold

In the previous partial I mistakenly merged `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, one of the 23 IDs already known to have multiple historical meanings. It was live at `6ded46b3e894d1dd2ed901157b821ea2d5a4139e`, but became an alias of `m2787901279c6c495cfc1702b` in `c992081dd30f54b1eb4873a167ec5e6de4827935`, and remains so in `3db9bd9b1dd167d9baf0218eebf643ae21d7435f`. The alias represents only one observed version, and must not be used to resolve the version-ambiguous link. This violated the explicit hold; the preceding handoff's broad preservation claim was wrong.

Do not release or treat that item or alias as historical-link safe. No repair has been attempted: recreating a previously live version-ambiguous ID or retiring the newly published merged ID needs a guarded, explicitly authorized version-aware migration; do not manually edit canonical data or delete the alias. Independent review may assess other changes while this blocker remains. Of the 23 reused IDs, the other 22 were live and byte-identical before and after this batch. Historical-link, identity, permissions and release holds remain in force.

## Changes since the previous partial

Ten existing whole-row metadata values were reclassified from `note` to `audio-reciter`, retaining IDs, source references and order. The reviewer identified these labels; their placement and similar labels elsewhere in the corpus support the classification, although not every name has an `audio-reciter` example elsewhere. Each preview returned no retired or new live IDs; source mappings and existing aliases were checked after V1-to-V2 conversion.

- `dua-faraj/r00001`
- `dua-sbah-amyr-almvmnyn/r00001`, `r00002`
- `sahifa-chharshnbh/r00001`, `r00002`
- `sahifa-pnjshnbh/r00001`, `r00002`
- `ziyarat-jamea-kabira/r00007`, `r00008`, `r00009`

The following 31 exact joins were independently read at their relevant source occurrences in both languages and previewed. Each pairs adjacent Arabic-only and Persian-only recitation outputs, preserving their references, source differences and surrounding attributed instructions. No editorial spaces were added in this batch. Source variants and attributed medical and reward claims remain unendorsed.

- `amal-aamal-jmah-2`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `amal-aamal-jmah-2`: `r00008-s32a6f39eb1428d59` + `r00008-s6aa777535e6a7bb4`
- `amal-aamal-jmah-2`: `r00013-s31f7c20acf072bbb` + `r00013-s40fb361402b9c6af`
- `amal-aamal-jmah-2`: `r00023-s3bc9caa3cb9d4c62` + `r00023-sc2188a06e4f47e27`
- `amal-aamal-mkhsvsh-byst`: `r00004-sa44b8f05e3e4e602` + `r00004-s0243d87b86c35021`
- `amal-aamal-mkhsvsh-byst`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `amal-aamal-stvn`: `r00004-sa44b8f05e3e4e602` + `r00004-s0243d87b86c35021`
- `amal-aamal-stvn`: `r00010-s68bc5adb439ddf26` + `r00010-s3d412748668b3db4`
- `amal-adab-vzv`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `amal-adab-vzv`: `r00006-sffb0fbe94541cff2` + `r00006-s89e104f91d82493c`
- `amal-adab-vzv`: `r00007-sd40ca7b7f73b78f7` + `r00007-sa4a257ecd4822fc6`
- `amal-adab-vzv`: `r00008-s32a6f39eb1428d59` + `r00008-s6aa777535e6a7bb4`
- `amal-adab-vzv`: `r00009-s7e35f20e21823632` + `r00009-sf45ae3f7757f3e0b`
- `amal-adab-vzv`: `r00010-s68bc5adb439ddf26` + `r00010-s3d412748668b3db4`
- `amal-adab-vzv`: `r00011-s53ddf1fd1e1f5d29` + `r00011-sdced7607b9b0bd6c`
- `amal-adab-vzv`: `r00012-se62b3f362c1c151a` + `r00012-saff7ad5e4797c1a8`
- `amal-adab-vzv`: `r00013-s6aad7304d1f79c1c` + `r00013-s40fb361402b9c6af`
- `amal-syghh-astghfar-fzylt`: `r00001-sccd769a9e29adea8` + `r00001-s633a7c61dc1b47ae`
- `dua-aafyt`: `r00001-sccd769a9e29adea8` + `r00001-s633a7c61dc1b47ae`
- `dua-aafyt`: `r00003-s4ced2172db710711` + `r00003-sa800142d710dfc87`
- `dua-aafyt`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `dua-ayza-daahay-aafyt`: `r00003-se283c95e6594ac46` + `r00003-sa800142d710dfc87`
- `dua-hsyn-alyh-alslam`: `r00006-sffb0fbe94541cff2` + `r00006-s89e104f91d82493c`
- `dua-svm-daahay-vqt`: `r00003-se283c95e6594ac46` + `r00003-sa800142d710dfc87`
- `dua-svm-daahay-vqt`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `dua-svm-daahay-vqt`: `r00015-s8671b75d7b5458a5` + `r00015-s5ca37f5011c30671`
- `khavas-tfal-qran-mjyd`: `r00001-sccd769a9e29adea8` + `r00001-s633a7c61dc1b47ae`
- `namaz-adab-mghrb-naflh`: `r00001-s78ed89b0314fa100` + `r00001-s633a7c61dc1b47ae`
- `namaz-adab-mghrb-naflh`: `r00005-s091ecf41cca5cd79` + `r00005-s123f647288df4b56`
- `namaz-adab-mghrb-naflh`: `r00007-sd40ca7b7f73b78f7` + `r00007-sa4a257ecd4822fc6`
- `ziyarat-jamea-kabira`: `r00314-s8a4f5ad0ba76cd21` + `r00314-s47e87133b2de3f86`

## Remaining specific blockers

- `amal-adab-vzv/r00004-sa44b8f05e3e4e602` is itself a version-ambiguous live ID, so its pairing was not merged. `r00005`–`r00013` were separately assessed and joined without touching it. Existing historical-link proposals targeting this changed item require a fresh source-occurrence assessment, not a hash refresh. The previously assessed destination offset is 110 (frozen source offset 205), not 15; no alias was applied.
- `amal-aamal-stvn/r00009`: Arabic and Persian counterparts are separated by an instruction and other recitation output. No nonadjacent merge was forced, and the intervening instruction remains in place.
- `dua-aafyt/r00003` remains a continuation across the following base-row boundary; the pairing does not claim to resolve every sentence boundary. `amal-aamal-mkhsvsh-byst/r00005` retains the source-language asymmetry; `ziyarat-jamea-kabira/r00314` retains the printed marker.
- Other findings on changed items and the remaining unmodified items are still outstanding; consult the inherited reviews at `fa31b3e161db9596ff8c8e1a9f8ce19b98bbf27f` and the prior 103-item inventory. That inventory is a conservative starting list, not a claim that all findings were read, fixed, or independently accepted.

## Checks and review scope

- For the 31 joins, a read-only comparison against the batch parent verified 687 prior live rows and 1,171 source mapping segments across the 12 paired items; no old aliases existed in those 12, and no problems were reported. Each join's preview and resulting row retained both source text references and left unrelated rows unchanged. The role-only revisions separately preserved all source mappings, aliases, row IDs and references. No text-pool files changed in this batch. These checks do not establish semantic, historical-version or rights approval.
- `npm run validate`: structural pass; 88 unreferenced immutable text values warned. `npm run check`: 309 tests, 306 pass, 3 skip, 0 fail; typecheck, repository, line-break and build passed. Skips: optional generated review page absent; optional alignment candidates absent; approved lam pairs versus old two-search union marked skipped. `git diff --check` and `verify-tool-info` passed. Browser, publication and APK tests were not run; no browser version applies.
- Prior proposed spaces in `tasbihat-zahra` and `ziyarat-item-12` are unchanged and still each require a separate independent spacing decision.
