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

## Subsequent content pass: 56 of the 68

A further independent content reading of 56 formerly structural-only items resulted in **47 additional needs-work records and 9 content acceptances**. Together with the earlier 47 this makes **94 needs-work Agent 3 records**, whose exact source-specific findings and author bindings are in the individual JSON files. The nine acceptances are limited to this content/alignment assessment; none is a human, scholarly, translation, medical, historical or rights certification. The new findings include mid-sentence source boundaries, source-language asymmetries, practical instructions and attributed quotations mislabelled as recitations, and headings embedded in prose. Historical claims are preserved as claims. Corrections and fresh independent review remain necessary; these are not applied edits.

## Coverage still needed

The following **12** records have not received this new substantive pass. `ziyarat-item-12` has a previously accepted correction at its later author snapshot `6ded46b3`; it must not be evaluated using the earlier 680 snapshot. The remaining entries retain their prior structural-only assessments. Mechanical acceptance is not an indication of a completed new content reading:

- `ziyarat-item-12`
- `ziyarat-chharm-daayy-bad`
- `sura-shams`
- `amal-aamal-arfh`
- `sura-muzzammil`
- `tasbihat-zahra`
- `dua-faraj`
- `monajat-mnajat-hshtm-raz`
- `dua-mujir`
- `sura-maryam`
- `dua-sbah-amyr-almvmnyn`
- `ziyarat-nahiyya`

The per-item review files remain authoritative; earlier structural evidence is historical and is superseded where newer decisions differ. Preserve all source witnesses, source spans and published IDs; use guarded lineage-aware operations, never invented translations or forced nonadjacent joins. Provisional-link, historical/version, editorial and rights holds are not resolved.

## Validation

All 56 newly updated records passed their individual `verify-review` checks at their bound author snapshot: nine complete (exit 0), 47 needs-work (exit 1). The earlier 47 needs-work records were likewise verified. The latest local `audit-round` returns needs-work: 21 mechanically complete of 686, 665 findings (94 Agent 3 needs-work and 571 other-agent records missing); mechanical completeness is not substantive or release approval. No data, plans, layouts, pools, aliases or provisional mappings were changed in this pass.

The most recent `npm run check` was before these review-only JSON changes: 324 tests passed, 0 failed, 3 skipped, plus typechecks, repository and line-break checks and production build. Previous browser run was 524/524 on Chromium 153, before later corrections; a fresh run is unavailable here due to missing NSS/NSPR libraries. No APK was produced.

A fresh `npm run check` was attempted after the JSON changes but timed out at 180 seconds during the test phase, after reporting test 235 as passing; it did not complete and is not counted as a successful rerun.
