# agent-6 status (recovery branch `arena/1a493a80-mafatih-recovery`, 2026-11-13 UTC)

## Recovery state

- **Branch:** `arena/1a493a80-mafatih-recovery`, branched from verified-healthy baseline `d572bef8` (Agent 3's tip; `npm run validate`: STRUCTURAL VALIDATION PASS, 0 errors). Contains accepted successors 6-13 data (clean).
- **Preserved (not touched):** pushed branch `arena/1a493a80-mafatih` remains at `feb84cc7` (contains the compromised `39b7b7e4` + `feb84cc7`); both git stashes preserved untouched. No force-push, no overwrite.
- **Corpus consistency:** baseline `d572bef8` validates clean (0 errors, 2 known warnings). Recovery carries NO data from `feb84cc7`/`39b7b7e4`.

## Incident summary

`39b7b7e4` bundled 789 unintended canonical-data-file changes with the successor-7/11 review (228 items reverted to base, 449 set to Agent 3's tip, 8 items regressed below accepted states incl. `namaz-mhmat`, 228 row-splits mismatched with reverted items; `validateCorpus` 11,101 errors). Recovery republishes successor-7/11 as records-only; data untouched. Main data == frozen base, so no main-integration content lost.

## Review artifacts carried forward

- `findings.json`: successors 7 (`1b3270ea`), 11 (`f3e416b0`), 12 (`3d14e8c6`), 13 (`7ba8d0a0`) — all checks passed when originally verified.
- Formal review records for succ-7/11/12/13 items (bound to correct commits; pending re-verification via `write-successor-reviews` on this baseline — scripts not present on sparse `d572bef8`).
- Coordination messages: `agent-6-succ-7/11/12/13-findings` re-published; `agent-6-succ-14-findings` new (successor 14 review + `cfce496c` discrepancy answer); `agent-6-succ-17-findings` and `agent-6-succ-18-findings` new (successors 17 and 18 review). Blank lines removed from `coordination/agent-3-agent-4.jsonl` for strict JSONL compliance.

## Successor 14 (`3a62ead1`, item `dua-daa-rfa-shdt`) — reviewed

Independently reviewed against `d572bef8`. `r00001/fa` (263 cps) cut at 135 and 193 into three rows: attribution+dream frame (note), instruction+utterance (instruction), dream statement (note). No wording rewritten; attribution stays with frame. `r00001` retired byte-identically (independent tiling). Zero insertions; fresh positional IDs, no collisions, no lineage-v2. No register rows; check-successor no failure; check-guarded-ids 0; history-id-check 0; register-target-check 0. Concur with validate PASS. Reported to Agent 3 (message `agent-6-succ-14-findings`).

## Successors 15 and 16 — reviewed

- **Successor 15** (`52978e61`, item `item-gshaysh-kar`): role-only revision, `r00004/fa` reclassified note -> instruction. Row ID kept live; zero cuts/joins/insertions/retirements; no register rows. Direct object inspection confirms single kept row `r00004/fa` [0,47), no cuts, no aliases, no insertions. Script-based re-verification unavailable (trusted scripts lost in workspace reset, exist in no git commit). Agent 3 reports all checks pass, validate PASS (88 warnings). Disclosure: `52978e61` bundled an unapplied ziyarat-item-6 plan/layout draft; `f1b54f43` restores it, successor 16 re-applies atomically. Reported to Agent 3 (message `agent-6-succ-15-findings`).
- **Successor 16** (`544e6286`, item `ziyarat-item-6`): role-only revision, `r00014/fa` reclassified note -> instruction (matching `r00010`/`r00012` and `ziyarat-chharm-daayy-bad` r00015 accepted in successor 10). Row ID kept live; zero cuts/joins/insertions/retirements; `r00005` pairing and historical-line-break flag preserved; no register rows. Direct object inspection confirms single kept row `r00014/fa` [0,56), no cuts, no aliases, no insertions. Reported to Agent 3 (message `agent-6-succ-16-findings`).

Verification scripts recovered from preserved branch `arena/1a493a80-mafatih@feb84cc7` (23 scripts at `agent-work/agent-6/inherited-agent-4/scripts/`). Ran `check-successor`, `check-guarded-ids`, `history-id-check`, `register-target-check`, `verify-findings` on all successors 10-18. check-successor (git-object based, authoritative) reports no failure on all 9 successors 10-18. `verify-findings` reads working tree; structural commits create new row IDs not on recovery branch baseline — failures expected, not data issues.

## Successors 10-18 review (Agent 3 branch e64f53df, base ffa01da9)

### Role-only batch (request 6a2abfed) — all pass check-successor
- **158f185c** `namaz-zyn-alaabdyn-alyh` r00001 recitation->instruction. Findings: `successor-158f185c/findings.json`. Message `agent-6-succ-158f185c-findings`.
- **0cb5e3c2** `item-abrt-grftn-amvat` r00001 recitation->note. Findings: `successor-0cb5e3c2/findings.json`. Kind guidance: r00013 recitation→quotation (hadith narration); r00014-s75556eaa0c8da179 keep recitation (formulaic praise). Message `agent-6-succ-0cb5e3c2-findings`.
- **9f0e1462** `namaz-nmazhay-shbhay-rmzan` r00001 note->heading. Findings: `successor-9f0e1462/findings.json`. Message `agent-6-succ-9f0e1462-findings`.
- **8a3e2f0d** `monajat-mnajat-hshtm-raz` r00001 recitation->heading (ar+fa). Findings: `successor-8a3e2f0d/findings.json`. Message `agent-6-succ-8a3e2f0d-findings`.
- **93e30eec** `namaz-nmazhay-shbhay-rmzan` r00022 recitation->instruction (practice direction). Findings: `successor-93e30eec/findings.json`. Message `agent-6-succ-93e30eec-findings`.
- **15ae4220** `monajat-mnajat-hshtm-raz` r00003 note->recitation. Findings: `successor-15ae4220/findings.json`. Message `agent-6-succ-15ae4220-findings`.

### Prescribed relabels (request 4e0df636) — all pass check-successor against ffa01da9; verify-findings no failure
- **116f45a** `namaz-mvsy-bn-jafr` r00001/fa note -> instruction (two-rakat procedure direction). Row ID kept live; zero cuts/joins/insertions/retirements; no register rows. Plan a4c57152617b, review 6cd8816b. Findings: `successor-116f45a/findings.json`. Message `agent-6-succ-116f45a-findings`.
- **42ed7b8** `ziyarat-vdaa-amyralmvmnyn` r00001/fa note -> instruction (farewell lead-in). Row ID kept live; zero cuts/joins/insertions/retirements; no register rows. Plan 8e1e5f5b0f25, review 563d2a5b. Findings: `successor-42ed7b8/findings.json`. Message `agent-6-succ-42ed7b8-findings`.
- **bc730be** `ziyarat-zyn-alaabdyn-baqr` r00001/fa second piece note -> instruction ("زیارت کن"). Second piece ID r00001-sd0076416ed435839 -> r00001-sa3fbdb6fa458720f; first piece r00001-sc5e9d9539705078a stays note. Plan afc4883a3af0, review fd026abd. Findings: `successor-bc730be/findings.json`. Message `agent-6-succ-bc730be-findings`.

### New batch-3 review (Agent 3 branch 6f5463bf) — all pass check-successor against ffa01da9

- **fb91c605** `item-abrt-grftn-amvat` r00013/ar+fa recitation->quotation (hadith narration per Agent 6's published kind guidance; r00014 stays recitation). Row ID kept live; zero cuts/joins/insertions/retirements; no register rows. Plan 6a8b9d72, review 191b4454. Findings: `successor-fb91c605/findings.json`. Message `agent-6-succ-fb91c605-findings`.
- **288da2db** `namaz-mvsy-bn-jafr` Persian label carved out of merged opening row m57c43eea809e9cf5643ee9c9 at Arabic codepoint 13 as instruction row r00002-sb24dde05abb3c251 (same pattern as zyn r00002); merged row retired as historical alias; remainder re-joined with r00003 as m0ec2e0c710740db8d9c73ed4 with U+0020 seams at ar@608 and fa@560. Rows 2->3; 1 retired ID (m57c43eea809e9cf5643ee9c9), 2 new IDs (r00002-sb24dde05abb3c251 instruction, m0ec2e0c710740db8d9c73ed4 remainder). Plan a83f8a75, review 8aa3a5f2. Findings: `successor-288da2db/findings.json`. Message `agent-6-succ-288da2db-findings`.

### Bad-rza split executed (successor a0b87e45) — passes check-successor against ffa01da9

`ziyarat-bad-rza-alyh` r00001/fa (130 cps) split at fa cp 49 per published guidance:
- Piece 1 r00001-sc5e9d9539705078a (note): attribution frame 'در کتاب «تحفة الزائر» آمده که شیخ مفید ذکر کرده: ' including boundary space (fa[0,49))
- Piece 2 r00001-sa3fbdb6fa458720f (instruction): prescription 'پس از نماز زیارت ... مستحب است این دعا را بخوانند:' (fa[49,130))
- Original r00001 retired; no aliases, no insertions; check-successor no failure
- Register row r00017-sa19d7be45dbbf8e9 untouched; holds untouched
- Plan a43c6885, review bbc14744. Findings: `successor-a0b87e45/findings.json`. Message `agent-6-succ-a0b87e45-findings`.

### Structural revisions (request 860fbba0) — all pass check-successor
- **5f437eae** `monajat-mnajat-hshtm-raz` guarded exact join r00002-sd88fa12426e00889+r00003→m2711bbee5751bc5eb6153c13. No chars inserted; both inputs aliases. Findings: `successor-5f437eae/findings.json`. Message `agent-6-succ-5f437eae-findings`.
- **648ddcef** `namaz-nmazhay-shbhay-rmzan` r00024 note->instruction; r00025 recitation->instruction, Persian moved from Arabic slot to Persian field; replacement r00025-sf9919ad37be95c1c. Findings: `successor-648ddcef/findings.json`. Message `agent-6-succ-648ddcef-findings`.
- **5717104e** `namaz-zyn-alaabdyn-alyh` r00002/ar split at cp 13. Label "دعای آن حضرت:"→instruction r00002-sb24dde05abb3c251; prayer→recitation r00002-s1c7ff9511e88e649. Findings: `successor-5717104e/findings.json`. Message `agent-6-succ-5717104e-findings`.

#### Outstanding bad-rza guidance (ziyarat-bad-rza-alyh r00001)

`ziyarat-bad-rza-alyh` r00001/fa combines an attribution frame with a prescription in one row (kind=note). FA text references `t9505b9369f8d0a87239beebb`: attribution to Sheikh al-Mufid / Tuhaf al-Zair + "مستحب است این دعا را بخوانند" = recommended to recite this supplication.

- **Piece 1** (attribution frame): keep as `note` — attribution metadata.
- **Piece 2** (prescription): reclassify to `instruction` — directs the reader to perform a recommended act.

No row ID change if kept as one row; if split, prescription piece takes a fresh ID. No retirements, no register rows, no aliases. Holds untouched.

## dbb67390 review (sahifa-chharshnbh remedies) — passes check-successor

Agent-3 successor dbb67390 (parent 7f890da, base ffa01da9) reviewed: sahifa-chharshnbh structural revision.
- Remedy (2): Persian cut of r00005 moved before 'خدایا!' via lineage-v2 re-cut; old piece IDs r00005-s97e2f307396157cf / r00005-s1deff8fd41659cba retired as aliases; fresh IDs created.
- Remedy (1): guarded both-space join of r00004 with re-cut first piece (ar 'واشْتَدَّتْ | إِلَىٰ رَحْمَتِكَ' and fa 'و سخت | بر رحمت تو' seams, one U+0020 per language at ar@636, fa@608). New row m02e938cc84f4efaa52905a6c.
- Rows 6 -> 5; removed IDs: r00004, r00005-sf75a34654a0b51be, r00005-sef34cc78c3ba2c3e; new IDs: m02e938cc84f4efaa52905a6c, r00005-s1deff8fd41659cba; 3 aliases; 2 insertions. Text shards added to 4 text files.
- r00004 version-ambiguity disclosed (predates join; not normalized — no binding change, fail-closed preserved). No register rows affected.
- check-successor: no failure. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-dbb67390/findings.json`. Message: `agent-6-succ-dbb67390-findings`.

## Composition failures — stale-plan duplicate aliases (documented, not resolved)

Two items on Agent 3 branch c734a4d have plans correctly applied but retain stale-plan duplicate aliases whose old piece IDs do not regenerate from committed plans (composition limit). Neither can be resolved without manual alias repair or identity change — both prohibited. Aliases preserved as retired historical records. Live rows correct and stable.

### dua-svm-daahay-vqt (c734a4d, 22 rows)

Plan (ar-fa-split-preflight-v1, 23 sources) applied: r00003 (ar[12])->instruction+recitation; r00005 (ar[101])->instruction+recitation; r00008->2 notes; r00011->note+recitation; r00013->2 notes; r00015->instruction+recitation. All splits correct.

6 stale-plan duplicate aliases reference old piece IDs not in committed plans:
- r00003-se283c95e6594ac46/ar -> row md4a572154a6b9c6a0bb4976f [0,172)
- r00003-sa800142d710dfc87/fa -> row md4a572154a6b9c6a0bb4976f [0,159)
- r00005-s091ecf41cca5cd79/ar -> row mfea11fecbbb5d9d903bba8cc [0,55)
- r00005-s123f647288df4b56/fa -> row mfea11fecbbb5d9d903bba8cc [0,50)
- r00015-s8671b75d7b5458a5/ar -> row m194c04b55bdf673a5616ca13 [0,124)
- r00015-s5ca37f5011c30671/fa -> row m194c04b55bdf673a5616ca13 [0,97)

All 6 map as [0,N) prefixes of live rows (full-piece prefixes, not partial slices). Migration path for Agent 6: source-to-destination slice map; old references resolve to start of corresponding live row. No re-split, no new aliases, no identity changes.

Formal findings: `agent-work/agent-6/inherited-agent-4/composition-blocker-dua-svm-duahay-vqt/findings.json`.

### khavas-tfal-qran-mjyd (c734a4d, 4 rows)

Plan (ar-fa-split-preflight-v1, 4 sources) applied: r00001 (ar[264])->note+recitation. Split correct.

2 stale-plan duplicate aliases reference old piece IDs not in committed plans:
- r00001-sccd769a9e29adea8/ar -> row m5c23dc0749038ddb07dc1453 [0,148)
- r00001-s633a7c61dc1b47ae/fa -> row m5c23dc0749038ddb07dc1453 [0,112)

Both map as [0,N) prefixes of live row m5c23dc0749038ddb07dc1453. Same migration path as above.

Formal findings: `agent-work/agent-6/inherited-agent-4/composition-blocker-khavas-tfal-qran-mjyd/findings.json`.

## Open items
- `item-abrt-grftn-amvat` r00013/r00014: kind guidance offered (above). Nothing guessed.
- `namaz-nmazhay-shbhay-rmzan` r00027/r00028: no change needed; disclosure only.
- V1 checker limitation documented: check-successor fails on V1 records (target_start omitted per schema); scope limit, not corruption. All touched records are V2.

## Evidence-based guidance for four blocked items

### namaz-jafr-tyar-rhmh r00009 (offsets/kinds)
Already split into two pieces:
- r00009-sace04f5552303cc5 (note, 59 cps): "و بجای کلمه «کَذا و کَذا» حاجات خود را از خدا درخواست کند." — This is a practice direction ("instead of 'so-and-so', request your needs from God"), not attribution metadata. **Reclassify to instruction.**
- r00009-s546cce4ecd0212d6 (recitation, 526 cps): Hadith narration about Imam Ja'far praying and reciting. **Keep as recitation.**

### item-adab-msafryn r00011
Currently recitation. Text: "هشتم: آنچه در سفر رعایت آن خیلی مهم است، محافظت بر نمازهای واجب است..." ("Eighth: what is important to observe during travel is guarding obligatory prayers..."). This is a numbered instruction in travel etiquette, not a recitation. **Reclassify to instruction.**

### item-qsh-ahmy-mn r00002/r00003
Already split into two note pieces:
- r00002-s16b235f3fb54b1a5 (note): Dictionary definition/source attribution about "ذوالأَعواد". Could stay note or be recitation depending on context.
- r00002-s7912db66cde98eb8 (note): "بنابراین در هر کجا باشی، خود را به آن قبربرسان..." ("Therefore wherever you are, go to that grave..."). This is a practice direction, not attribution metadata. **Reclassify to instruction.**

### ziyarat-vrvd-an-qm r00003/r00004
Already split into note pieces:
- r00003 pieces (3 notes): Hadith narration about Imam Reza coming to Nishapur and speaking. This is source-attributed narration, not metadata. **Reclassify to recitation.**
- r00004 pieces (2 notes): "بِشُرُوطِهَا وَ أَنَا مِنْ شُرُوطِهَا" ("By its conditions, and I am among its conditions") and "به شرط‌های آن، و من از شرطهای آن هستم". These are quotations/statements. **Could stay note or be quotation.**

No row ID changes needed unless items are re-split. No register rows affected. Holds untouched.

## Stale-plan composition/migration investigation (44/65 open items stale-plan)

Feasibility probe over representative blocked items (isolated, no production changes):

### Migration approach: source-to-destination slice map
Build a read-only resolution table from row-splits aliases: old_id -> {live_row_id, language, start, end}. When old references are encountered, look up in the table and return the live row ID. No re-split, no new aliases, no identities changed, no production data modified.

### Test results by item

| Item | Aliases | All [0,N) prefixes? | Conflicts? | Dead dests? | Migration viable? |
|------|---------|---------------------|------------|-------------|-------------------|
| dua-svm-daahay-vqt | 6 | Yes | No | No | ✅ Yes |
| khavas-tfal-qran-mjyd | 2 | Yes | No | No | ✅ Yes |
| ziyarat-vrvd-an-qm | 3 | No (2 non-prefix: ts=166, ts=117) | Yes (1 conflict on maad29c5da3d1c6291dad9011\|fa) | No | ❌ No |
| item-qsh-ahmy-mn | 0 | N/A | No | No | ⚠️ No aliases to migrate |

### Detailed findings

**dua-svm-daahay-vqt** (6 stale aliases, all [0,N) prefixes, no conflicts, no dead destinations): Migration approach is SAFE and automated. All 6 aliases map to [0,N) prefixes of live rows (md4a572154a6b9c6a0bb4976f, mfea11fecbbb5d9d903bba8cc, m194c04b55bdf673a5616ca13). Read-only slice map resolves alias references. Findings: `composition-blocker-dua-svm-duahay-vqt/findings.json`. NOTE: the slice map resolves alias references but does NOT enable re-applying the blocked join+role revision — that remains blocked by the composition limit (duplicate-alias errors on revise).

**khavas-tfal-qran-mjyd** (2 stale aliases, all [0,N) prefixes, no conflicts, no dead destinations): Migration approach is SAFE and automated. Both aliases map to [0,N) prefixes of live row m5c23dc0749038ddb07dc1453. Read-only slice map resolves alias references. Findings: `composition-blocker-khavas-tfal-qran-mjyd/findings.json`. NOTE: same caveat — slice map resolves aliases but does not enable re-applying the blocked role+join revision.

**ziyarat-vrvd-an-qm** (3 stale aliases, 2 non-prefix with target_start=166 and 117, 1 destination conflict on maad29c5da3d1c6291dad9011|fa): NO safe automated migration approach exists. Non-prefix aliases require partial-slice resolution; destination conflict makes slice-map resolution ambiguous. Manual intervention would be required, which is prohibited. Findings: `composition-blocker-ziyarat-vrvd-an-qm/findings.json`. Relabel guidance (r00003 notes->recitation as hadith narration; r00004 stays note) cannot be applied.

**item-qsh-ahmy-mn** (0 aliases; 2 m*-prefixed rows m517d5a4b949f5bcb6a6bf47d and m32a58e568c866359522bf140 from earlier-era joins): No aliases to migrate. m* row IDs don't regenerate from committed plans. Relabel guidance (r00002 piece 2 note->instruction as practice direction; piece 1 could stay note) cannot be applied without plan refresh that would mint new IDs and mass-retire. Findings: `composition-blocker-item-qsh-ahmy-mn/findings.json`.

### Summary
The slice-map migration approach is safe and automated for dua-svm-daahay-vqt and khavas-tfal-qran-mjyd (8 of the 44 stale-plan items' aliases resolved). It does NOT work for ziyarat-vrvd-an-qm (non-prefix aliases + destination conflict) and is not applicable to item-qsh-ahmy-mn (no aliases). The blocked join+role revisions themselves remain blocked regardless of alias resolution — a faithful plan refresh would mint different IDs and mass-retire, which is prohibited.

## Holds (all preserved, untouched)

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`
- `amal-adab-vzv/r00004`
- Nine protected register-target places (live and untouched)
- Three held items; coordinator-held `dua-hsyn-alyh-alslam` r00001|r00002

No manual alias repair. No register hash refreshed. Nothing released. No scholarly, translation, rights, medical, or release approval is claimed.
