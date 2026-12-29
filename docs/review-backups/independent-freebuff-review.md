# Independent Freebuff review and follow-up

Working copy: /workspace/mafatih-freebuff, based on b9f03b28a7854cf9f65ea2313fabb315d277862c. The original checkout was not modified in this review. No push or merge was performed.

Freebuff stopped without producing its requested completion report. It changed eight items; that is not evidence that the requested 44 checks were completed. Mechanical reconstruction against frozen source ffa01da92fbba25731356e8158c295b3824763f0 passes for those eight and for the three additional items revised in this review. Existing editorial spaces were checked against source-boundary lineage. Two newly introduced Persian spaces in khavas-hrz-chyzy-zkhyrh and khavas-tfal-qran-mjyd appear linguistically reasonable; they remain explicit editorial insertions and deserve independent editorial review.

Freebuff left the Persian label دعای آن حضرت: in the Arabic field for namaz-askry-alyh-alslam and namaz-hady-alyh-alslam. Corrected both to Persian headings. Also revised khavas-sh-prfaydh-vqt to separate a Persian introduction, the Arabic formula, and a Persian attributed claim; amal-syghh-astghfar-fzylt to classify Persian narration as a note; and ziyarat-vdaa-rza-a to keep its parenthetical reference intact while separating instructions. Regression tests cover these cases. Preservation of historical links and retired row identities is not a requirement; current navigation and independent rights restrictions remain applicable.

Passing source reconstruction checks establish text preservation under the recorded editorial insertions, not semantic or scholarly correctness, rights clearance, or completion of the outstanding inventory. The inventory includes stale entries and must be reconciled individually. Full project-check results are recorded separately in current-check.log.

## Subsequent Rajab review

Reviewed the Agent 6 findings for amal-daahay-rjb r00004 and r00008 against the frozen source and current presentation. Separated each numbered heading, attribution, and reading direction, retaining the exact source characters including boundary spaces; canonical reconstruction and corpus validation pass. The existing other rows and the attributed claims remain intact. Added a regression test, observed it fail before the change, and confirmed it passes afterward. This addresses two findings in one item, not the entire remaining inventory. The previous project check passed 312 tests, failed 0 and skipped 4; the follow-up full check is in rajab-check.log.

Checked amal-jama-dnya-akhrt against its frozen source: both contain the same single Persian narrative row, no Arabic text and no separate prayer wording, despite the narrative referring to a prayer. The reviewed source coverage is intact, but this does not establish whether the imported source was complete. Left the gap unchanged; resolving it requires authoritative source/provenance evidence, not invented text.

## Jawad amulet and free-worker follow-up

Reviewed existing Kilo free-worker drafts. In khavas-hrz-jvad-alyh the current heading is Persian but was stored in the Arabic field; moved the entire existing title to Persian without changing its text or prayer alignment. Canonical source reconstruction and corpus validation passed; a focused regression test failed before the change and passed afterward. The prior Kilo draft classified most of that Persian title as Arabic, so it was not adopted. In khavas-daa-dva-tqvyt the worker's proposed final Arabic segment includes the Persian word را،; do not apply the proposal as written. The final phrase's grammar needs a source-aware solution. No additional free worker was started and no spending incurred in this review. Per user instruction, the full sandbox suite was not rerun after this change.

## Evening-prayer follow-up

In namaz-adab-mghrb-naflh, verified that the prior r00003/r00004 Arabic-Persian alignment concern is already resolved in the current row. Independently identified r00006 as a Persian instruction followed by an Arabic formula in the source Arabic field, with its Persian rendering stored in a separate instruction row. Recut the source at the start of the formula, retained the Persian instruction, and paired the Arabic recitation with its existing Persian rendering; no text was invented. Source reconstruction and corpus validation passed. The focused regression failed before and passed after the edit. The full sandbox suite was not run. The existing free-worker drafts contain repeated language-classification errors, so the recurring task was paused per the user's condition; the free worker remains stopped.

## Visitation batch

Reviewed ziyarat-fzylt-amyralmvmnyn-alyh against its frozen source and findings. Separated the first section heading from its introductory note and separated two distinct attributed reports in r00004 while retaining their wording and attribution. Both revisions passed canonical source reconstruction and corpus validation; each new focused regression failed before its fix and passed afterward. The existing note about a reported healing claim was preserved without endorsing it. Other r00002/r00003 continuity and r00003/r00004 continuation observations remain to be reviewed separately; do not mark the entire item complete.

Reconciled old findings by inspecting current text: ziyarat-jamea already has its first ordinal heading separated from the following note; namaz-hady-alyh-alslam already displays its practical instruction and Persian prayer heading correctly. This does not resolve other alignment findings in those items. Targeted suite tests/freebuff-label-regression.test.ts: 9 passed, 0 failed. No full sandbox suite was run.

## Surah and thanksgiving batch

Reviewed and revised two items, preserving all source characters via compileCanonicalSplit, prepareDevelopmentRevision and verifyCanonicalResult, with validateCorpus reporting no errors for each.

- sura-khvas-svrh-tvhyd: separated four ordinal headings (fourth through seventh) from their attributed reports; moved the embedded Arabic supplication into an Arabic recitation row; classified the seventh report's continuation as note instead of instruction. The fifth reported health/protection claims remain attributed, not endorsed. The seventh report still crosses a source row boundary; the earlier continuity finding is not fully resolved. The fifth report also still combines attribution and practice directions, so do not mark every finding on the item complete.
- namaz-hkayt-nafah-gshaysh: separated the attributed report, instructions and three Arabic formulas from the formerly combined note. Counts, quotation characters, original order and the printed 'صدر' were retained; no translation was added. The clause 'بگو' follows the first displayed formula as in the source, so check presentation in a later UI review.
- Reconciled the specific namaz-taqyb-asha-nql note-versus-instruction finding: current output already has a compiler note followed by an instruction. Reconciled the specific ziyarat-nahiyya r00123 finding: current output already has an instruction, Arabic recitation and subsequent instruction. These are current-state checks, not new edits.

Regression tests for both changed items failed before the revisions and passed after. Focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 11 passed, 0 failed. No full sandbox suite was run. No paid or free external model was called in this batch.

## Attributed practices and visitation batch

Reviewed current output and frozen source, then made four corrections across three items using source-bound plans and layouts. Each mutation passed canonical reconstruction, preservation of previous editorial insertions, and corpus validation; source wording, punctuation, ordering, claims and repetition counts were retained.

- item-adab-msafryn r00011: separated its ordinal heading, practical explanation, attributed report, practice lead-in, Arabic formula and Persian continuation into appropriate heading, instruction, note and recitation rows. The source's Persian phrase 'را ترک مکن' follows the displayed Arabic quote, so assess that visual flow in a later UI review; no rendering was invented.
- namaz-jafr-tyar-rhmh r00009: separated eight quoted Arabic invocations from the attributed Persian narrative and its repetition-count phrases. Count phrases remain notes as reported narration; the subsequent prayer lead-in remains attached to the narration. No translation was invented. Check the resulting row-by-row flow in a later UI review.
- ziyarat-tkalyf-zvar-mdynh r00002: changed practical visitation directions from recitation to instruction and separated the poetry lead-in as note; independently reclassified the earlier fragment completing an attributed conditional report as note. The fragment remains across its original source boundary and should be considered for a future continuity review.
- Reviewed khavas-khvas-msbhat r00001/r00002: current output already has an introductory note followed by an ordinal heading and separate attributed report; the two specific findings are reconciled in current state, not newly changed.

Focused regression tests for all four corrections were observed failing before their respective changes and passing afterwards. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 15 passed, 0 failed. No full sandbox test suite was run. No external model or paid API was used in this batch. The remaining inventory is not yet fully reconciled.

## Reports and invocations batch

Reviewed four items against their frozen source and earlier findings. Each changed item was prepared through source-bound canonical plans/layouts; canonical reconstruction, prior insertion lineage and corpus validation passed. No claims were validated and no source words or translations were added.

- amal-fzylt-tsbyhat-arbah: separated the reported dialogue, direction, Arabic formula and attributed merit statement in r00002; separated the eleventh ordinal heading and attributed lead-in in r00003. The long report still contains other source-boundary continuations and claims that may need review; do not mark all source-level issues resolved.
- item-khbr-safy-khadm: reclassified a Persian narrated exchange as note and separated the attributed safety report from the ensuing travel-recitation direction. The earlier narrative crosses r00001/r00002 and remains a continuity consideration; the alleged protective effects remain attributed, not confirmed.
- khavas-daa-dva-tqvyt: separated two Arabic invocations from Persian directions and preserved the trailing Persian 'را،' as a separate direction instead of incorrectly including it in Arabic. The final short fragment may read awkwardly as a separate row; inspect in the UI. The imported remedies and dosing remain source reports, not medical advice.
- ziyarat-ghdyr: separated the attributed report, transition, first and second visit headings, explanatory notes, visitation and permission directions, and the subsequent quotation lead-in. The printed punctuation and any incomplete source phrasing were retained.

Each new focused regression was observed failing before its associated change and passing after. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 19 passed, 0 failed. No full sandbox test suite was run and no external model or paid API was used. Unresolved inventory and later visual review remain.

## Practice headings and reported claims batch

Reviewed and revised four items. Each was compiled from the frozen source, checked with verifyCanonicalResult and prepareDevelopmentRevision (including existing editorial insertions), and passed validateCorpus. No source characters or translations were invented.

- dua-hshtm-daahay-vardh: separated the chapter heading, attribution, directions and two Arabic recitations; corrected the final weeping, wiping and blessing directions from note to instruction. Printed wording and alleged benefits remain source material, not medical advice.
- amal-aamal-an: separated seven day/practice headings from their following notes and instructions. Two previously reviewed cross-row merges and their editorial spaces remain present; after the first source row was resegmented, its reviewed merge endpoint was updated to the new compiler-derived segment ID, and source/insertion checks passed. The historical claim crossing r00006/r00007 and other continuations still need separate semantic review.
- namaz-item-3: separated the repetition/request direction from its claimed outcome, retaining the latter as a note rather than asserting that the claim is established. Earlier Arabic/Persian continuations remain to be checked.
- item-srfh-drd-shkm: separated cough and stomach headings, isolated the Arabic opening as a quotation rather than inventing the rest of the prayer, retained the reference to Bihar al-Anwar, and separated the two attributed reports. 'دعای' / 'جامعه‌ای' still crosses the original row boundary and remains a continuity/display issue. The historical remedy claims remain attributed and are not medical advice. The r00007 instruction followed by Arabic-only formula was already present and was not changed.

New targeted regressions failed before their associated edits and passed afterwards. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 23 passed, 0 failed. No full sandbox test suite or external model was run. Inventory and later visual review remain incomplete.

## Prayer alignment and presentation batch

Reviewed four items against frozen source and current output. Each revision used source-bound plans and layouts and passed canonical reconstruction, preservation of prior editorial insertions and corpus validation; no source text or translation was invented.

- dua-aday-dyn: separated the ordinal heading, attributed narrative and recitation lead-in. The Arabic/Persian r00002/r00003 continuation was already joined in the current bilingual recitation; the previously reviewed both-language editorial spaces remain preserved. The later outcome claim remains an attributed note and is not independently validated.
- dua-saat-12: separated the twelfth-hour heading from its Persian description, which originated in the source Arabic field. The following bilingual prayer already joins r00002/r00003 and was left intact, including the previously reviewed both-language spaces.
- dua-svm-daahay-vqt: separated the fifth heading and attributed lead-in, moving the Arabic prayer out of a Persian note and pairing it with the already supplied Persian rendering. The original alternate wording '(بلَابِحَوْلٍ)' remains intact. Other departure-prayer continuations, including r00001/r00002, r00008/r00009 and r00012/r00013, remain unresolved; do not mark the entire item complete.
- item-qsh-ahmy-mn: reclassified the practical exhortation after the attributed report as instruction. Other findings in this item, including quoted poetry and narrative alignment, remain open.
- Reconciled dua-mujir's specific r00002/r00003 Persian sentence continuation: current output already joins it in a note, with the prior editorial spacing retained. This is an inspection, not a new edit.

Four new focused regressions failed before their changes and passed afterward. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 27 passed, 0 failed. No full sandbox test suite or external model was run. The inventory and visual review remain incomplete.

## Bilingual prayer alignment batch

Reviewed the existing Arabic and Persian witnesses and paired eight corresponding passages across four items. Changes were made through canonical layouts and source plans; all four passed verifyCanonicalResult, previous editorial-insertion lineage checks, and validateCorpus. No new source text, translation or editorial spaces were introduced.

- namaz-astghash-fatmh-alyha r00001: paired the short invocation with its existing Persian witness after the attributed practice. The reported claim was not certified.
- namaz-vqt-tlva-ghrvb r00003 and r00009: paired the protection request and fourfold glorification with their respective Persian witnesses, keeping the tenfold directions and source transcription unchanged.
- ziyarat-chharm-shbhay-qdr r00006 and r00009: paired the greeting to the divine proof and the separate greeting to the martyrs with their respective Persian witnesses, preserving the approach instructions.
- namaz-adab r00001, r00002 and r00004: paired the two distinct supplications and the post-iqama prayer with their existing Persian witnesses. For r00004 the original Arabic split between adjacent parts was removed so the complete source Arabic can pair with the one complete Persian rendering; the original characters and source order are unchanged. Other unrelated continuity issues in this item are not implied resolved.

Four focused regression cases failed before the changes and passed afterwards. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 31 passed, 0 failed. No full sandbox suite or external model was run. The old departure-prayer and other cross-row continuity findings, overall inventory reconciliation and later display review remain incomplete.

## Position-specific and other bilingual prayers batch

Reviewed and paired 13 existing Arabic–Persian prayer passages across four items through canonical source plans and layouts. Each item passed verifyCanonicalResult, preservation of prior editorial-insertion lineage and validateCorpus; no new text, translation or editorial spaces were introduced.

- namaz-hajt-nvh-alyh r00008, r00009, r00010, r00016, r00017, r00018 and r00019: paired each prayer with its own existing rendering; retained the intervening right-cheek, left-cheek, forehead and prostration directions and the attributed reference to Jonah. Source spellings were preserved.
- namaz-khvf-zalm r00003: paired the blessing, mercy and help request with its existing Persian rendering after the instruction.
- namaz-sayr-adab r00001, r00004 and r00011: paired the bowing, prostration and morning prayers with their existing renderings. The r00004 Arabic and Persian texts both continue across the next source row; this pairing alone does not resolve that continuity. Embedded Arabic and glosses in instructions remain separately reviewable.
- namaz-astkharh-zat-alrqaa r00001 and r00006: paired the written formula and distinct later supplication with their respective Persian renderings. The two adjacent Arabic pieces of the written formula were joined at their existing source boundary, without adding characters, before pairing to the complete Persian rendering.

Four targeted regression cases failed before their changes and passed afterward, including assertions retaining the right/left position directions. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 35 passed, 0 failed. No full sandbox test suite or external model was run. Other inventory, cross-row continuations and display review remain incomplete.

## Mosque and visitation alignment batch

Reviewed and paired 11 existing Arabic–Persian passages across four items through source-bound canonical plans and layouts. Each changed item passed verifyCanonicalResult, prior editorial-insertion lineage preservation and validateCorpus. No new source text, translation or editorial spaces were added.

- amal-aamal-msjd-kvfh r00003, r00004, r00007, r00011 and r00012: paired the approach formula, entrance greeting, Bab al-Fil invocation, greeting to Noah and two distinct closing-invocation segments with their existing Persian witnesses. The r00012 Persian first segment explicitly says 'ای نوح' where the paired Arabic source does not name Noah in that segment; the source asymmetry was preserved and is not a translation certification. r00004 and r00007 continue into later source rows, so their pairing does not resolve all continuity findings.
- amal-aamal-stvn-3 r00007 and r00011: paired the two later prayers with their existing renderings while retaining the intervening directions. The unequal r00003 segmentation remains open.
- ziyarat-adab-mkhsvs-hsyn r00022: paired the greeting with its Persian witness while leaving the attributed report and source wording intact. The distinct r00026 multi-part passage remains open.
- ziyarat-rsvl-sly-allh r00006: shifted the Arabic segment boundary to the start of the Saturday clause so that the preceding address stays with the Persian passage that contains it, then paired both existing witnesses by clause. Existing bracketed Arabic variant wording is retained.

Four targeted regression cases failed before changes and passed afterward; assertions explicitly retain the r00012 source asymmetry and the r00006 address. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 39 passed, 0 failed. No full sandbox test suite or external model was run. The remaining inventory, cross-row continuations and display review remain incomplete.

## Unequal bilingual clause divisions batch

Reviewed four items with unequal Arabic/Persian divisions and paired clauses by their contents rather than old part numbers. Each mutation passed compileCanonicalSplit, verifyCanonicalResult, prior editorial-insertion lineage checks through prepareDevelopmentRevision, and validateCorpus. No text, translation or editorial spaces were invented.

- amal-aamal-stvn-3 r00003: reclassified the Persian practice as instruction, aligned its three Arabic/Persian clause groups, and joined the two adjacent Arabic pieces that correspond to the single middle Persian segment without adding characters. The final clause continues in the next source row and remains a continuity consideration.
- khavas-aqyqh r00003: retained the Arabic-only ending of the preceding prayer, its separate practice direction, and aligned the two subsequent Arabic/Persian groups at the second verse. Existing source variants and missing rendering for the preceding ending remain unchanged.
- amal-akhr-shaban-rmzan r00001: paired the first two adjacent Arabic pieces with the combined Persian rendering, followed by the two separate matching clauses. Subsequent continuations and attributed reports remain unchanged.
- item-avl-taqybat-mshtrk r00002, r00003 and r00037: aligned the three opening Arabic clauses with their combined Persian rendering, aligned the following clause with its combined rendering, extracted the Arabic formula embedded in the first r00003 instruction and paired it with its existing Persian clause, preserved the next instruction, and paired the later independent prayer. The multi-piece r00019 and other findings remain open.

Four focused regression cases failed before changes and passed afterward. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 43 passed, 0 failed. No full sandbox suite or external model was run. Inventory reconciliation and later display review remain incomplete.

## Continuity and paired prayer batch

Reviewed and revised four items through source-bound canonical plans and layouts. verifyCanonicalResult, prior editorial-insertion lineage preservation and validateCorpus passed for each. Three Persian U+0020 spaces were deliberately inserted at word boundaries during cross-source-row joins, each recorded with its rationale in the split record; no source words or translations were added.

- item-avl-taqybat-mshtrk r00019: combined four adjacent Persian source pieces (without adding characters) and paired the whole existing rendering with the corresponding Arabic prayer. The separate direction stays ahead of it.
- dua-svm-daahay-vqt r00012/r00013: joined the two halves of the attributed assurance into one note, with one recorded space at the word boundary. Other previously noted r00001/r00002 and r00008/r00009 continuations are not resolved by this change.
- amal-aamal-jmah-2 r00003/r00004: separated the Persian end of the reported Friday-prayer lead-in from the source Arabic field, joined it to its preceding note using one recorded space, and retained the Arabic prayer paired with its existing Persian witness. r00006/r00007: separated the fourth heading, joined the source-boundary instruction with one recorded space, and paired the quoted Arabic verse with the supplied Persian rendering. Existing earlier reviewed merges and editorial insertions were preserved.
- amal-aamal-stvn r00009: paired the two distinct Arabic/Persian portions around the preserved prostration instruction. The earlier r00007/r00008/r00009 cross-row continuation and clause alignment remain open; this is not an assertion that the whole item is resolved.

Five focused regression cases failed before the changes and passed afterward. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 48 passed, 0 failed. No full sandbox test suite or external model was run. Inventory reconciliation and later display review remain incomplete.

## Cross-row continuity and tasbih batch

Reviewed four items against frozen source and current output. Each revision used source-bound canonical plans/layouts, passed verifyCanonicalResult, preserved earlier editorial insertion lineage through prepareDevelopmentRevision, and passed validateCorpus. Six U+0020 spaces were explicitly recorded at source-row word boundaries: one Persian space for the departure-prayer report, one Persian space for the cough entry, and two spaces in each language for the two bilingual pillar-prayer joins. No source words or translations were invented.

- dua-svm-daahay-vqt r00008/r00009: separated the fourth ordinal heading and joined the attributed lead-in through the end of the following source row as a note. The earlier r00001/r00002 continuation and other findings remain open; the previously completed r00012/r00013 join remains intact.
- item-srfh-drd-shkm r00001/r00002: joined the Persian words 'دعای' and 'جامعه‌ای' in the existing report with a recorded space, leaving the quoted Arabic excerpt and source reference separate. Historical remedy claims remain attributed, not medical advice.
- amal-aamal-stvn r00007/r00008/r00009: joined the two bilingual source-boundary continuations through the end of the first r00009 prayer portion, keeping the following prostration instruction and distinct prayer separate. Source spelling and bracketed variant text are unchanged.
- ziyarat-adab-mkhsvs-hsyn r00026: separated the initial Arabic formula from the Persian introduction and grouped the full Arabic tasbih with its supplied Persian witness, without changing wording or inserted characters. Existing source typographical differences remain as supplied.

Four focused regression cases failed before changes and passed afterward. An earlier r00009 alignment test was updated to assert the same text and prostration separation within the newly joined row. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 52 passed, 0 failed. No full sandbox suite or external model was run. Other inventory and later visual review remain incomplete.

## Quotations, testimony and departure prayer batch

Reviewed and revised four items using source-bound plans/layouts; verifyCanonicalResult, preservation of earlier editorial insertion lineage via prepareDevelopmentRevision, and validateCorpus passed for each. One new Persian U+0020 space was recorded at the original source-row boundary in the departure-prayer attribution. No source words or translations were invented.

- item-qsh-ahmy-mn r00003/r00004 and r00006/r00007: reclassified the two bilingual poems as quotations instead of prescribed recitations; their existing bilingual joins and previously recorded spaces remain intact. Other embedded Arabic and narrative findings in the item remain open.
- item-slvat-br-hsn r00002: moved the Persian split to the beginning of 'پدر و مادرم به فدایت' so the preceding testimony and the next invocation align with their existing Arabic clauses. The previously reviewed r00001/r00002 join and both-language spaces remain intact. The r00002/r00003 ending still crosses the next source row and remains a continuity issue.
- ziyarat-vrvd-an-qm r00003: isolated the Arabic statement from the Persian narration and paired it with its existing Persian rendering as a quotation, retaining the chain of attribution in notes. Earlier and later reviewed joins remain intact; no report or historical claim was certified.
- dua-svm-daahay-vqt r00001/r00002: separated the first ordinal heading, joined the attributed narrative to its source-row continuation with one documented space, extracted the Arabic formulas and paired the second with its supplied Persian rendering. The first short Arabic formula has no supplied Persian, which was not invented. Previously completed r00008/r00009 and r00012/r00013 joins remain intact.

Four focused regression cases failed before the changes and passed afterward. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 56 passed, 0 failed. No full sandbox suite or external model was run. Other inventory and visual review remain incomplete.

## Four source-boundary continuations batch

Reviewed four adjacent source-boundary continuations and joined them through checked canonical layouts. Each changed item passed verifyCanonicalResult, preservation of all earlier editorial-insertion lineage via prepareDevelopmentRevision, and validateCorpus. Seven U+0020 spaces were recorded at original word boundaries: one Persian space for the report, and one Arabic plus one Persian space for each of the three bilingual joins. No source words or translations were invented.

- item-slvat-br-hsn r00002/r00003: joined the final Arabic and Persian sentence continuations, preserving the previous r00001/r00002 merge and its reviewed spacing.
- sura-khvas-svrh-tvhyd r00003/r00004: joined the seventh attributed report across its source-row boundary. The earlier fifth-report attribution/direction distinctions and any other findings remain separately reviewable; the claim is not endorsed.
- amal-aamal-stvn-3 r00003/r00004: joined the Arabic and Persian prayer continuations at the 'great hope' phrase. The following r00004/r00005 transition still continues and was not claimed resolved.
- namaz-sayr-adab r00004/r00005: joined the Arabic and Persian prostration prayer continuations. Other embedded formulas in instructions remain separately reviewable.

Four focused regression cases failed before changes and passed afterward. An existing surah test was adjusted to find the same preserved continuation inside the new joined note. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 60 passed, 0 failed. No full sandbox suite or external model was run. The overall inventory and later display review remain incomplete.

## Mosque continuations and Friday/night practices batch

Reviewed four findings across three items using source-bound canonical plans/layouts. Each changed item passed verifyCanonicalResult, previous editorial-insertion lineage checks via prepareDevelopmentRevision, and validateCorpus. Five U+0020 spaces were explicitly recorded at original word boundaries: one in each language for each of two mosque-prayer joins, and one Persian space for the night-practice report. No source words or translations were invented.

- amal-aamal-msjd-kvfh r00004/r00005 and r00007/r00008: joined the Arabic/Persian entrance greeting and Bab al-Fil invocation across their source row boundaries. A repeated Arabic phrase in the source remains repeated; its absence from the Persian rendering was not silently corrected or treated as a translation certification. The entrance greeting continues further into r00006, which remains a separate continuity consideration.
- amal-aamal-mkhsvsh-byst r00001/r00002: classified the introductory Persian report as note rather than recitation and joined the fourth-practice attribution across its source boundary with one recorded space. Existing other reviewed merges remain intact.
- amal-aamal-jmah-2 r00009: distinguished the fifth, sixth and seventh headings, the sixth practice direction and its attributed benefits; none of the reported claims was independently validated.
- amal-aamal-jmah-2 r00010: kept the source's first bracketed editorial excerpt together as a note, kept the second quoted excerpt together until its closing guillemet, and separated the eighth heading. The second opening square bracket has no closing square bracket in the frozen source; no bracket was invented. The source text and attribution remain intact. Check the resulting display in a later UI review.

Four targeted regression cases failed before the changes and passed afterward. Final focused suite: node --import tsx --test tests/freebuff-label-regression.test.ts, 64 passed, 0 failed. No full sandbox suite or external model was run. Remaining inventory and visual review are incomplete.

## Inventory reconciliation: headings, report and amulet continuation

Checked four previously unaccounted inventory entries against the current output and their recorded findings:

- item-qnvt-hsyn-alyh: the ordinal Persian title is already a Persian heading, followed by the bilingual prayer and a separate note. The specified finding is resolved in current state.
- khavas-hrz-hsn-asgry: the ordinal title is already a Persian heading; the Arabic and Persian prayer is paired. The specified finding is resolved in current state.
- khavas-khvas-ql-hvallh: the reported protection statement is already classified as a note. This checks the specified role finding only; it does not certify the claim or the whole item.
- khavas-hrz-zyn-alaabdyn: the r00003/r00004 and r00004/r00005 continuations were already joined. Joined the remaining r00005/r00006 prayer continuation in Arabic and Persian, recording one source-boundary space in each language. The bracketed Arabic phrase remains present without an invented Persian equivalent. Canonical reconstruction, preservation of earlier insertion lineage and corpus validation passed.

Four focused current-state assertions passed, covering these headings, the report role, and the preserved bilingual continuation and asymmetry. No full test suite was run. Further findings and display review remain open; the inventory is not a completion count.

## Riza visitation and inventory reconciliation

- ziyarat-kyfyt-rza-alyh r00004: paired the two distinct Arabic departure invocations with their matching existing Persian passages. r00024: paired the first invocation, then grouped the two remaining consecutive Arabic portions with the single Persian portion that translates them. r00026: paired the greeting with its existing Persian rendering. This resolves the three listed alignment findings without introducing source words or spaces. Canonical reconstruction, existing insertion lineage and corpus validation passed; five focused paired-passage checks passed. An initial ad hoc assertion selected an earlier similar phrase and failed; restricting it to a row matching both language clauses passed.
- The same item has an additional conspicuous r00016 alignment issue: several Persian blessing clauses appear one segment behind the Arabic names. This was not changed in this batch and needs source-based clause review before the item is considered complete. Other cross-row continuations also remain.
- monajat-mnajat-kshf-zlm: the cited r00001/r00002 bilingual continuation is already one paired prayer in current output. The particular inventory finding is reconciled.
- ziyarat-bad-rza-alyh: the quoted source attribution is a note and the following practical direction is an instruction. The particular inventory finding is reconciled; other passages were not certified.
- khavas-rfa-framvshy: confirmed the opening report still ends mid-instruction at 'دست را بر' and its r00002 continuation begins 'پیشانی‌ات بگذار'. It remains open; its later attributed report and untranslated Arabic excerpts remain separate.

No full suite was run. Of the six previously unaccounted entries, three have now had their specified findings reviewed (one with an additional open issue), while amal-aamal-arfh, khavas-rfa-framvshy and ziyarat-abdalazym-alyh-alslam remain to be addressed. Earlier follow-ups and visual review remain open independently of this count.

## Blessing alignment and three continuations

- ziyarat-kyfyt-rza-alyh r00016: corrected the previously identified misalignment by separating the Arabic Ja'far blessing from the preceding clause and separating the Persian Ali ibn Muhammad blessing from the preceding Muhammad ibn Ali clause. The six Arabic and Persian segments now follow the same names and clause sequence; the first remains a continuation of r00015. No wording, translations or spaces were added. This resolves the specific r00016 mismatch; other continuity issues remain.
- amal-aamal-msjd-kvfh r00005/r00006: joined the bilingual continuation of the entrance greeting through the end of the prayer, retaining the previously documented repeated Arabic phrase and all other source wording. Recorded one space per language at the row boundary.
- amal-aamal-mkhsvsh-byst r00002: joined the attributed fourth-practice note to its next sentence using the whitespace already present, without inserting characters.
- amal-aamal-jmah-2 r00009/r00010: joined the Friday report to its bracketed editorial excerpt and continuation, recording one Persian space at the boundary. The source excerpt remains intact and no source punctuation was invented.

All four changes passed canonical source reconstruction, prior-insertion lineage and corpus validation. Four focused tests passed (the Friday assertion was adapted to locate the same excerpt inside the newly continuous report). No full suite ran. The three previously unaccounted inventory entries amal-aamal-arfh, khavas-rfa-framvshy, and ziyarat-abdalazym-alyh-alslam remain, alongside earlier follow-ups and display review.

## Remaining inventory entries: source continuations and practice headings

- khavas-rfa-framvshy r00001/r00002: separated the reported context from the practical direction and joined 'دست را بر' to 'پیشانی‌ات بگذار و بگو' with one recorded Persian space. The second attribution and three untranslated Arabic recitation fragments remain distinct. This addresses the specified cross-row finding.
- ziyarat-abdalazym-alyh-alslam r00001/r00002: separated the reported Arabic quotation from the Persian narrative, paired it with its existing Persian rendering as attributed quotation and joined its continuation across the source boundary. Two spaces were recorded, one per language. The other inventory-specified r00003/04, r00005/06, r00008/09 and r00010/11 continuations were already joined in the current layout. Source attribution and historical claims remain intact.
- amal-aamal-arfh r00008/r00009: joined the existing bilingual verse continuation with one recorded space per language. r00018/r00019: joined the prayer continuation with one recorded space per language, keeping the existing uneven source-language clause divisions rather than inventing matching text. r00020: separated the third and fourth numbered headings from their practice directions. The previous r00003/04, r00005/06, r00007/08 and r00014/15 joins already exist. Other wording and the roles of the first two practices may still benefit from review; the full item has not been certified.

Each changed item passed canonical reconstruction, prior editorial insertion lineage and corpus validation. Four focused assertions passed for the report, numbered headings, verse and bilingual quotation; an initial ad hoc command had a syntax error and was corrected before the checks passed. No full suite ran. All 64 entries in the old inventory have now at least been mentioned or inspected in this ledger; this is not a claim all findings or the project are complete. Earlier documented follow-ups and display review remain open.

## Remaining practice labels and Riza prayer boundaries

- amal-aamal-arfh r00002/r00020: separated the first and second numbered headings from the report and practical instruction respectively. The first report retains its attributed promise and the second retains the thousand repetitions; the third and fourth headings remain as previously revised.
- ziyarat-kyfyt-rza-alyh r00005/r00006 and r00022/r00023: joined each short Arabic prayer opening to its continuation and existing complete Persian rendering. One Arabic space is recorded at each source boundary; no Persian text or space was inserted. The two instructions preceding them remain separate.
- ziyarat-bad-rza-alyh r00017/r00018: joined the bilingual closing greeting to its continuation, recording one space per language.

All three changed items passed canonical reconstruction, prior insertion lineage and corpus validation; four focused assertions passed for the four numbered headings and repetition instruction, the two paired prayer openings and the closing greeting. No full suite ran. Other documented follow-ups, corpus-wide review and display review remain open.

## Attributed report, quotation and prayer-label follow-ups

- item-khbr-safy-khadm r00001/r00002, r00002/r00003 and r00006/r00007: joined three attributed Persian report continuations at their original word boundaries. Each join records one Persian space; attributed claims remain reports and the later travel instruction and prayers remain separate.
- item-qsh-ahmy-mn r00007/r00008: classified the final bilingual poem verse as quotation, then joined it to the earlier two quoted verses. One space per language was recorded. Source text and poem attribution remain intact.
- namaz-sayr-adab r00013: separated the Persian 'بگویی:' instruction from the existing Arabic formula and retained its existing Persian rendering paired with it; no text or spaces were inserted.

All three changed items passed canonical source reconstruction, prior-insertion lineage and corpus validation. Five focused assertions passed for the three report continuations, the complete quotation, and the separated instruction and paired formula. No full suite was run. Other documented follow-ups and visual review remain open.

## Prayer formulas and reported visitation follow-ups

- namaz-sayr-adab r00002/r00003: joined the seven/five/three repetition instruction across its source boundary and separated the embedded Arabic bowing prayer, pairing it with its existing Persian rendering. r00007: separated the Arabic-only forgiveness formula, the Persian 'also say' direction, and the second Arabic prayer paired with its existing Persian rendering. No missing translation was invented.
- ziyarat-fzylt-amyralmvmnyn-alyh r00003/r00004: joined the continuing attributed account using existing boundary whitespace; no new space was inserted. An initial attempt to add a space was rejected by the compiler because whitespace was already present; no change was committed from that attempt.
- amal-aamal-stvn-3 r00004/r00005: joined the bilingual continuation with one recorded space per language. The Arabic source repeats the same phrase at the boundary, and the Persian witness does not repeat it; both witnesses remain exactly as supplied, without harmonization.

Each changed item passed canonical reconstruction, prior-insertion lineage and corpus validation. Six focused source/alignment assertions and nine selected regression tests passed. No full suite was run. Remaining inventory findings and display review are not certified complete.

## Recovered workspace: five prayer and instruction continuations

- ziyarat-kyfyt-rza-alyh r00013/r00014, r00015/r00016 and r00020/r00021: joined three Arabic–Persian prayer and greeting continuations. Each boundary records one Arabic and one Persian space. Existing bracketed variants and the earlier corrected alignment of the subsequent named blessings are preserved.
- item-avl-taqybat-mshtrk r00015/r00016: classified the practical direction as instruction and joined its continuation, retaining the instruction to repeat seven times. One Persian boundary space is recorded.
- namaz-adab r00003/r00004: separated the end of the reported prayer-between-calls statement from the subsequent instruction and joined the statement across the source boundary. The following instruction and paired prayer remain separate. One Persian boundary space is recorded.

All three items passed canonical source reconstruction, previous-insertion lineage and corpus validation. Five focused boundary assertions and the selected named-blessing regression passed; no full suite was run. Other previously documented follow-ups and visual review remain open.

## Recovery checkpoint and three instruction continuations

Recovered workspace access and committed the pre-existing project work and a copy of this ledger on local branch backup/mafatih-review-20261228 (checkpoint cf22abdc2ea56718f0cbda7685eee0191bd1d493). The checkpoint has not been pushed and remains dependent on the workspace.

- ziyarat-kyfyt-rza-alyh r00025/r00026: reclassified the visitor's direction as instruction and joined its continuation with one recorded Persian space.
- item-avl-taqybat-mshtrk r00020/r00021: joined the attributed prayer lead-in with its continuation as a note, recording one Persian space.
- ziyarat-bad-rza-alyh r00014/r00015: separated the source attribution from the practical direction and joined the direction across the row boundary, recording one Persian space.

All three changed items passed canonical source reconstruction, prior insertion lineage and corpus validation. Three focused boundary assertions and an attribution assertion passed. No full suite was run. Remaining follow-ups and visual review are open.

## Embedded formulas in prayer directions

- namaz-sayr-adab r00001: separated the Arabic refuge formula from the surrounding Persian directions; the formula has no source-provided translation and remains Arabic-only. The later existing bilingual bowing formula remains paired.
- namaz-sayr-adab r00004: separated the Arabic response from its surrounding directions and paired it with its existing bracketed Persian explanation. Preserved the following prostration direction and the previously joined Arabic/Persian prostration prayer.

Canonical source reconstruction, existing insertion lineage and corpus validation passed. Five focused assertions and the selected prostration continuation regression passed. No full suite was run. The recovery branch was pushed after the earlier checkpoint; this later work is local unless subsequently pushed. Other follow-ups and visual review remain open.

## Common post-prayer continuations

- item-avl-taqybat-mshtrk r00023: moved the existing Persian 'و نیز می گویی' instruction out of the Arabic prayer field, preserving the existing Arabic–Persian prayer pairing.
- r00025/r00026: joined the prayer for illumination and its closing assurance in both languages. r00032/r00033: joined the bilingual greeting that continues through 'the young people of paradise'. r00035/r00036: joined the declaration of loyalty and its continuation. Each join records one source-boundary space per language; source wording and attributions remain unchanged.

Canonical source reconstruction, previous insertion-lineage checks and corpus validation passed. Four focused alignment and continuity assertions passed; no full suite was run. Remaining follow-ups and display review are not complete.

## Paired continuations and practice role

- item-avl-taqybat-mshtrk r00010/r00011: joined the Arabic/Persian invocation continuation with one recorded space per language; r00034: classified the direction to ask for one's needs as instruction.
- amal-aamal-stvn-3 r00005/r00006: joined the bilingual prayer continuation with one recorded space per language.
- ziyarat-bad-rza-alyh r00002/r00003/r00004: joined two successive bilingual continuations, recording one Arabic and one Persian space at each original boundary. The Arabic source refers to seas while the existing Persian rendering says 'دیارها'; both witnesses remain as supplied and the translation is not certified.

All three changed items passed canonical source reconstruction, previous insertion-lineage and corpus validation. Four focused assertions and five selected regressions passed; no full suite was run. Additional follow-ups and display review remain open.

## Repetition counts and prayer continuations

- amal-fzylt-tsbyhat-arbah r00001/r00002, r00002/r00003 and r00005/r00006: joined three attributed reports at their original source word boundaries; each adds one documented Persian space. The reported religious claims remain attributed.
- namaz-jafr-tyar-rhmh r00004/r00005: joined the Persian practice description, preserving all tenfold repetitions and the stated total of 300. r00007/r00008: joined the Arabic/Persian prayer continuation with one recorded space per language.

Both changed items passed canonical source reconstruction, prior insertion-lineage and corpus validation. Five focused continuity/count checks and four selected regressions passed; no full suite was run. Further follow-ups and display review remain open.

## Prayer and practice source boundaries

- namaz-jafr-tyar-rhmh r00010/r00011 and r00013/r00014: joined two Arabic/Persian prayer continuations, each with one explicitly recorded space per language, preserving the source's bracketed witness wording. r00016/r00017: joined the author's report about three days' fasting using one recorded Persian space.
- namaz-sayr-adab r00008/r00009: reclassified the continuation of the prostration and qunut directions as instruction and joined the two Persian halves with one recorded space. Hand and finger directions remain in source order.

Both items passed canonical source reconstruction, prior insertion-lineage checks and corpus validation. Four focused continuity/role assertions passed; no full suite was run. Remaining follow-ups and display review are open.

## Visitation and surah report boundaries

- ziyarat-bad-rza-alyh r00005/r00006 and r00007/r00008: joined two Arabic/Persian prayer continuations with one recorded space per language at each boundary. r00009/r00010: joined the author's source attribution with its continuation, recording one Persian space.
- sura-khvas-svrh-tvhyd r00001/r00002: joined the attributed report to its quoted conclusion with one recorded Persian space; the two distinct surah titles and attribution remain intact.

Both changed items passed canonical source reconstruction, previous insertion-lineage checks and corpus validation. Four focused boundary assertions and two selected regression tests passed; no full suite was run. Additional follow-ups and visual review remain open.

## Qom quotation and inventory reconciliation

- ziyarat-vrvd-an-qm r00004: isolated the attributed Arabic condition from the Persian narrative and paired it with its existing Persian rendering as a quotation. r00006: classified the following historical narrative as note rather than recitation. The attribution and claims remain as supplied; no historical certification is implied.
- Rechecked namaz-item-3 against its inventory: the r00001/r00002 bilingual prayer continuation is already joined, and r00003 already separates the repetition direction from the attributed outcome. These are current-state confirmations, not new edits.

The changed Qom item passed canonical source reconstruction, previous insertion-lineage checks and corpus validation. Four focused quotation/narrative/current-state assertions and five selected regressions passed; no full suite was run. Further review and visual checks remain open.

## Monthly-prayer alignment and earlier prayer opening

- amal-akhr-shaban-rmzan r00002: shifted two Persian boundaries so each existing 'خدایا!' appears with the Arabic invocation it translates. Joined the r00001/r00002 forgiveness request and r00002/r00003 continuation, recording one space per language at each boundary. All source wording and the later bracketed variant remain intact.
- khavas-aqyqh r00002/r00003: joined the Arabic-only prayer opening to its continuation with one recorded Arabic space. No Persian translation was invented; the distinct later paired invocations remain separate.

Both changed items passed canonical source reconstruction, prior insertion-lineage checks and corpus validation. Five focused alignment checks passed. An existing aqiqah regression initially failed because it expected the continuation to begin a row; updated it to assert the same text within the newly joined prayer, after which both selected regressions passed. No full suite was run. Additional follow-ups and display review remain open.

## Attributed practices and Arabic-only continuations

- dua-hshtm-daahay-vardh r00003/r00004 and r00007/r00008: joined two Arabic-only prayer continuations, each with one recorded Arabic space. r00002: separated the second heading, reported attribution and practical direction while retaining their original wording.
- khavas-daa-dva-tqvyt r00001/r00002: separated the attributed source claim from the remedy direction and joined the direction across its source boundary. One Persian space was recorded; the three-day and five-day sequence and all source wording remain intact. The reported remedy is not validated as medical advice.

Both items passed canonical source reconstruction, previous insertion-lineage and corpus validation. Five focused source/count checks and seven selected regression tests passed; no full suite was run. Further review and visual checks remain open.

## Reported practice headings

- dua-hshtm-daahay-vardh r00005, r00006 and r00007: separated the third, fourth and fifth numbered headings from their attributed reports. In r00006 also separated the practical instruction from its attribution, preserving the three repetitions. The previously joined r00007/r00008 Arabic prayer remains intact, and the historical remedy reports are not validated as medical advice.

Canonical source reconstruction, previous insertion-lineage checks and corpus validation passed. Five focused assertions and fourteen selected regression tests passed; no full suite was run. Other follow-ups and display review remain open.

## Noah-station prayer witness grouping

- namaz-hajt-nvh-alyh r00013/r00014/r00015: previously three Arabic segments were followed by three Persian-only segments and a bilingual continuation, causing the two witnesses to display apart. Grouped the corresponding source segments in their original order, then joined the final bilingual continuation, yielding a single paired prayer row. Existing boundary whitespace was retained within each source row; one Arabic and one Persian space were explicitly recorded at the r00013/r00015 and r00014/r00015 source boundaries. The following prostration instruction remains separate. No source wording or translation was added.
- This resolves the separated-witness finding at the cost of one longer paired row; inspect its readability in the later display review. The individual prayers are not claimed to have been independently translated or scholarly certified.

Canonical source reconstruction, prior insertion-lineage checks and corpus validation passed. Four focused checks across the paired prayer and its following instruction and one selected regression passed. No full suite was run. Remaining follow-ups and visual review are open.

## Visitation commentary and departure heading

- ziyarat-kyfyt-rza-alyh r00027: classified the practical visitation and prayer directions as instruction, retaining the named surahs and all source wording. r00028/r00029: classified the author's Persian textual commentary as note rather than recitation and joined its source-row continuation with one recorded Persian space. The discussion of variant wording remains attributed and unaltered.
- dua-svm-daahay-vqt r00006: separated the third numbered heading from the attributed narration and classified the narration as note. The following paired prayer remains separate.

Both changed items passed canonical source reconstruction, previous insertion-lineage checks and corpus validation. Four focused assertions and five selected regression tests passed; no full suite was run. Further follow-ups and display review remain open.

## Attributed proverb and story question

- item-qsh-ahmy-mn r00001: extracted the Arabic proverb and its existing Persian explanation into a paired quotation, retaining the author's introduction and following narrative as notes. Also extracted the Arabic question and its supplied Persian rendering into a second paired quotation, retaining the following Persian response and story as narrative. No source characters or translations were inserted; the account remains attributed rather than historically certified.

Canonical source reconstruction, previous insertion-lineage checks and corpus validation passed. Four focused quotation/narrative checks and two selected regression tests passed; no full suite ran. Further follow-ups and display review remain open.

## Departure-practice headings and attributions

- dua-svm-daahay-vqt r00005, r00012/r00013 and r00015: separated the second, sixth, seventh and eighth numbered headings from attributed reports. Preserved the sixth report's ten repetitions and its previously joined ending, and preserved both existing Arabic/Persian prayer pairings and their source wording.

Canonical source reconstruction, previous insertion-lineage checks and corpus validation passed. Four focused heading checks plus count and pairing checks passed. An existing assurance regression initially expected the heading and narration in one row; it was adapted to assert the same complete attributed report after separation, and all four selected departure tests passed. No full suite ran. Further follow-ups and visual review remain open.

## Narrated thanksgiving continuations

- namaz-hkayt-nafah-gshaysh r00002: corrected the opening historical narrative's classification from recitation to note. r00001/r00002, r00002/r00003 and r00005/r00006: joined three narrative continuations, each with one recorded Persian space. The separately rendered prayers and their repetition instructions remain intact; historical claims remain attributed.

Canonical source reconstruction, previous insertion-lineage and corpus validation passed. Four focused narrative/prayer checks and one selected thanksgiving regression passed; no full suite was run. Further follow-ups and display review remain open.

## Sunrise and sunset practice headings

- namaz-vqt-tlva-ghrvb r00001, r00003, r00004, r00006/r00007 and r00009: separated the first through fifth numbered headings from their respective reports or directions. Classified attributed reports as notes and the fifth direct instruction as instruction; joined the fourth report across its source boundary with one recorded Persian space. Preserved the stated tenfold morning/evening counts, threefold count, attributed claims and the existing Arabic–Persian prayer pairings.

Canonical source reconstruction, prior insertion-lineage checks and corpus validation passed. Five heading and focused source/count checks and one selected regression passed; no full suite ran. Remaining follow-ups and visual review are open.

## Prayer titles and practice directions

- namaz-hajt-nvh-alyh r00001/r00004: separated two prayer section titles from the directions and explanatory location note. Preserved the named location, and kept the existing paired prayers and position directions intact.
- namaz-jafr-tyar-rhmh r00001/r00002: separated the introductory account of reported merits from the practical description, and classified the following fifteenfold recitation direction as instruction. Four prayer units, two tashahhuds, two salutations, named surahs and repetition counts remain as supplied.

Both items passed canonical source reconstruction, previous insertion-lineage checks and corpus validation. Four focused practice-role/count checks and two selected regression tests passed; no full suite ran. Remaining follow-ups and visual review remain open.

## Travel poetry and attributed narrative

- item-adab-msafryn r00005–r00010: classified the six bilingual verses introduced as Ibn A'sam's words as quotations rather than prescribed recitations, preserving each existing Arabic/Persian pairing and line order. r00002/r00003: joined the attributed travel narrative across its source word boundary with one recorded Persian space. The later thirtyfold recitation direction remains separate and unchanged.

Canonical source reconstruction, previous insertion-lineage checks and corpus validation passed. Four focused attribution/quotation/count checks and one selected regression passed; no full suite was run. Additional follow-ups and display review remain open.

## Independent review of recorded editorial spaces

Reviewed both previously flagged Persian spaces against frozen source ffa01da9 and the current corpus. In khavas-hrz-chyzy-zkhyrh the source halves end 'صد' and begin 'آیه'; in khavas-tfal-qran-mjyd they end 'یعنی' and begin 'قرآنی'. Each current joined passage is exactly the relevant original halves plus one U+0020, preserving all source characters. Both separations are appropriate word boundaries; the attributed religious claims are not certified. Marked the corresponding tracker task complete: 11 checklist tasks remain open, including inventory reconciliation whose scope is not yet fully enumerated. No full suite ran.

## Provenance investigation and source discrepancies

Compared amal-jama-dnya-akhrt in the current corpus with frozen source ffa01da9: both contain exactly the same single 271-character Persian note and no Arabic field or prayer wording. The note reports that a prayer was taught but does not provide it. Its archived review expressly covered structural/linguistic structure, not source completeness, and the local project references found do not provide an authoritative edition establishing whether the import omitted anything. The investigation step is complete; the provenance question remains an explicit blocker in the tracker. No text was invented.

Rechecked that the previously documented mosque 'ای نوح' and visitation sea/land differences remain present in the supplied Persian witnesses; they were not harmonized. These checks do not exhaust all source asymmetries. The tracker remains at 11 open tasks: one investigation was completed and one specific provenance blocker was added. Focused current-versus-frozen assertions passed; no full suite ran.

## Documented source-asymmetry reconciliation

Compared known documented cases against frozen source ffa01da9 and the current corpus: the mosque's Persian Noah reference and repeated Arabic clause, the visitation sea/land wording, the repeated pillar phrase, the bracketed Arabic amulet clause, and the Arabic-only aqiqah ending. The current text preserves the corresponding source characteristics without adding missing translation or harmonizing witnesses. This checks source preservation and pairing context, not translation accuracy; newly discovered discrepancies still need review.

Six focused source/current assertions passed; no full suite was run. Marked the documented-asymmetry task complete. Ten checklist tasks remain open; the original inventory reconciliation has unenumerated scope and the provenance issue remains blocked pending authoritative evidence or a documented product decision.

## Explicit inventory reconciliation started

Created a fresh inventory reconciliation record rather than counting ledger mentions as completion. Checked amal-aamal-an and amal-aamal-arfh against their specific inventory notes, current split-record source lineage, numbered-heading roles and canonical reconstruction from frozen source. The eight specified boundary pairs share result rows, and eleven numbered headings are separate. These are structural/source checks, not comprehensive translation, historical, rights or display certification. Two of 64 inventory entries have explicit reconciliation records; the other 62 still need checking, although previous work may already have fixed them. The high-level tracker remains at 10 open tasks. No full suite ran.

## Jafar prayer: ten invocations and repetition counts

- namaz-jafr-tyar-rhmh r00015: split ten previously combined Arabic invocations into separate recitation rows, paired each with its existing bracketed Persian gloss, and separated the ten existing tenfold repetition directions. The final blessing remains paired with its existing complete Persian translation; the next source row's separate count remains intact. No words, punctuation, translations or counts were invented.
- Canonical source reconstruction, previous insertion-lineage and corpus validation passed; a focused assertion checked all ten invocations, ten glosses, ten repetition directions and the final paired prayer. No full suite ran. The user requested that display review and nonessential review be deferred until after patches are finished; this item remains marked for later display review.

## Seven travel-practice headings

- item-adab-msafryn r00002–r00004: separated the first seven numbered headings from travel instructions, preserving the existing eighth heading and six attributed bilingual poetic quotations. Joined the fifth instruction across its source boundary with one recorded Persian space; the earlier attributed narrative join remains intact. Historical and remedy-related claims remain as supplied for later review.
- Canonical source reconstruction and corpus validation passed. A lightweight check confirmed all eight headings, the continued instruction and six quotations. No independent review or full suite was performed; visual review is deferred as requested.

## Additional numbered-practice segmentation

Separated seven existing numbered headings from their following text: ziyarat-adab-mkhsvs-hsyn r00016/r00017; khavas-hrz-zyn-alaabdyn r00001; amal-daahay-rjb r00001/r00014/r00018; and amal-aamal-mkhsvsh-byst r00014. Retained each following passage's existing role and all source characters. Canonical reconstruction and corpus validation passed for all four items, and a lightweight check confirmed all seven headings. No independent or visual review was performed; those remain deferred.

## Friday and visitation numbered headings

- Separated four numbered Friday-practice headings in amal-aamal-jmah-2 and five visitation-practice headings in ziyarat-adab-mkhsvs-hsyn. Existing prayer pairings, directions, source wording, counts and attribution were retained; prior merge references were updated where source segment indices changed.
- Canonical source reconstruction and corpus validation passed for both items; a lightweight check confirmed the nine headings. Independent and visual review are deferred as requested.

## Prayer and visitation segmentation patches

- namaz-hajt-nvh-alyh r00006/r00007: joined a bilingual prayer split mid-sentence; r00011/r00012: separated the prayer title and joined its four-unit instruction across the source boundary.
- namaz-jafr-tyar-rhmh r00016: classified the final tenfold repetition and request direction as instruction, following the newly segmented invocations.
- ziyarat-adab-mkhsvs-hsyn r00005: separated the Persian travel directions, Arabic spoken formula and attributed narrative; retained existing later headings and source claims.

All three items passed canonical source reconstruction and corpus validation, with five lightweight source/role/count checks. The initial Noah-station compile attempt failed safely because the continuation's split ID was specified incorrectly; it was corrected before applying. No independent review or full suite was performed; later review remains deferred.

## Remaining assigned quotation and heading patches

- khavas-hrz-chyzy-zkhyrh r00002: separated the reported sevenfold Arabic invocation from its surrounding attributed report while preserving the existing prior source-boundary join and source wording.
- ziyarat-abdalazym-alyh-alslam r00001: separated the existing ordinal heading from the attributed biography, updating the existing quotation merge for the shifted source segment.

Both passed canonical source reconstruction and corpus validation; a lightweight check confirmed the sevenfold count, Arabic formula, heading and previously paired quotation. No independent or visual review was performed. The missing source prayer in amal-jama-dnya-akhrt remains a provenance issue for later handling; no wording was invented.

## Surah report and direction patch

- sura-khvas-svrh-tvhyd r00003: separated two practical directions from the surrounding attributed outcome and report, preserving the Arabic-only formula, the reported claims and the previously joined seventh-report continuation. No wording or translation was invented.
- Canonical source reconstruction and corpus validation passed, with a lightweight role/formula check. No independent or visual review or full suite was performed. The separate missing-prayer source issue remains recorded for later.

## Unreferenced text-pool cleanup

The structural validator flagged 203 text values with no references in its corpus scan. A broader project search found 127 referenced in agent-work, documentation, scratch records or tests, so these remain in the active pool. The other 76 had no matching ID reference in the searched project files; they were moved from the active pool into docs/review-backups/unreferenced-text-archive.json, preserving their exact string values. All 76 were checked against the prior commit. Structural validation passes with 127 warnings remaining. The values in project records were not deleted; no full suite ran.
