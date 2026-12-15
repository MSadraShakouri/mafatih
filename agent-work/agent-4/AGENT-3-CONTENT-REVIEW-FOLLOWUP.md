# Agent 3 content-review follow-up

Review target: Agent 3 isolated snapshot `6ded46b3e894d1dd2ed901157b821ea2d5a4139e`; frozen base `ffa01da92fbba25731356e8158c295b3824763f0`. The latest Agent 3 branch fetched for this pass is `1e932f848dbc60b0302107b6c7b1aa8f0a90c6cf`. Against earlier reviewed snapshot `680317220f161994082132d8fb9aeb8dcc4d48e1`, only the item/mapping/plan/layout files of `ziyarat-aymh-bqya-alyhm` and `ziyarat-item-12` changed; the former review is bound to 6ded, the latter retains its accepted 6ded review. Other item reviews remain bound to 68031722 and their authored paths are unchanged at 6ded.

Earlier records made an explicit **structural/linguistic-structure-only** assessment but were recorded as layout accept. We now supersede those layout acceptances where the content reading identifies concrete problems. Thirty items contain the 78 previously catalogued detached bilingual source rows; their source-bound records now name the distinct Arabic and Persian output IDs and explicitly request clause-aware alignment. Unequal segmentation, embedded instructions, source omissions and discrepancies are not assumed to be one-to-one. Seventeen further items contain specific practical/narrative/recitation/heading boundary concerns found by screening and reading the affected rows. These are review findings, not applied corrections, and each record describes the affected row and source role. Prior accepted unchanged `ziyarat-item-12` work is not reopened.

No data, plan, layout, pooled text, aliases or provisional mappings were changed by this follow-up. Preserve all source witnesses, attributed religious/medical claims and existing IDs; use only guarded source-lineage operations. Historical/version, editorial and rights holds are not resolved. A reading of selected problematic rows is not a full scholarly, translation, human or rights certification, and no individual item is declared completely reviewed solely on this pass.

## 47 explicit needs-work records

- `amal-aamal-aashvra-an`
- `amal-aamal-jmah-2`
- `amal-aamal-mkhsvsh-byst`
- `amal-aamal-msjd-kvfh`
- `amal-aamal-stvn`
- `amal-aamal-stvn-3`
- `amal-adab-vqt-khvab`
- `amal-adab-vzv`
- `amal-akhr-shaban-rmzan`
- `amal-daahay-rjb`
- `amal-fzylt-tsbyhat-arbah`
- `amal-syghh-astghfar-fzylt`
- `dua-aafyt`
- `dua-ayza-daahay-aafyt`
- `dua-hshtm-daahay-vardh`
- `dua-hsyn-alyh-alslam`
- `dua-svm-daahay-vqt`
- `item-adab-msafryn`
- `item-avl-taqybat-mshtrk`
- `item-gshaysh-kar`
- `item-khbr-safy-khadm`
- `khavas-aqyqh`
- `khavas-khvas-ql-hvallh`
- `khavas-sh-prfaydh-vqt`
- `khavas-tfal-qran-mjyd`
- `namaz-adab`
- `namaz-adab-mghrb-naflh`
- `namaz-astghash-fatmh-alyha`
- `namaz-astkharh-zat-alrqaa`
- `namaz-hajt-nvh-alyh`
- `namaz-hkayt-nafah-gshaysh`
- `namaz-jafr-tyar-rhmh`
- `namaz-khvf-zalm`
- `namaz-mhmat`
- `namaz-sayr-adab`
- `namaz-vqt-tlva-ghrvb`
- `ziyarat-adab-mkhsvs-hsyn`
- `ziyarat-aymh-bqya-alyhm`
- `ziyarat-bad-rza-alyh`
- `ziyarat-chharm-shbhay-qdr`
- `ziyarat-ghdyr`
- `ziyarat-item-6`
- `ziyarat-jamea-kabira`
- `ziyarat-kyfyt-rza-alyh`
- `ziyarat-rsvl-sly-allh`
- `ziyarat-tkalyf-zvar-mdynh`
- `ziyarat-vdaa-rza-a`

## Coverage still needed

The other **68** review records retain earlier structural-only acceptance; they are not asserted to have received full semantic content review. This is a partial follow-up, not completion of every remaining semantic review. They remain candidates for independent contextual inspection; do not equate `audit-round` “complete” with semantic acceptance.

The exact per-item review files under `agent-work/agent-4/reviews/` are the authoritative structured findings. The prior `DEEP-REVIEW-EVIDENCE.md` is historical evidence, not a blanket acceptance; where it conflicts with the new per-item layout decision, the new decision wins.

## Validation

All 47 altered review records were individually passed to `verify-review` at their bound author commits; each returned the expected `needs-work` (exit 1), not a schema or provenance failure. `audit-round` at the frozen base returned `needs-work`, with 68 mechanically complete records, 47 invalid-or-incomplete Agent 3 records and 571 missing other-agent records. This is local-branch mechanical status, not the integrated six-agent round. Browser tests are not applicable to these review-only changes; no APK.

`npm run check` passed 324 tests, 0 failed, 3 skipped (optional generated review page, optional alignment candidates, approved-lam corpus comparison), plus typechecks, repository and line-break checks, and production build. It ran during this review-only pass; the final structured audit and 47 individual `verify-review` calls were run after each corresponding record was updated. Agent 3 was notified in message `1ccb2b9e-7a3d-471a-b4cc-697d230a3d2a`.
