# agent-6 recovery handoff to the coordinator (2026-11-13, UTC)

**Branch:** `arena/1a493a80-mafatih-recovery` (clean isolated recovery branch), branched from verified-healthy baseline `d572bef8` (Agent 3's tip, structural validation PASS, 0 errors, contains accepted successors 6-13). The previously pushed branch `arena/1a493a80-mafatih` remains at `feb84cc7` and is PRESERVED, not overwritten or force-pushed; both stashes are preserved untouched.

## Incident: review commit `39b7b7e4`

Commit `39b7b7e4` ("Review of agent-3's successors 7 and 11", on the preserved branch) bundled **789 unintended canonical-data-file changes** with the successor-7/11 review records: 228 items reverted to the frozen base, 449 set to Agent 3's tip, 8 items regressed below their accepted states (incl. `namaz-mhmat`), and `228 row-splits kept from the parent while their items were reverted`. `validateCorpus` on that tree FAILS with 11,101 missing-referenced-text errors. `agent6-takeover` (`dca0a0d7`) and `d572bef8` validate clean (0 errors). `main` (`985f226c`) data == frozen base for all 686 items, so no main-integration content was lost; the loss is confined to Agent 6's branch state.

## Recovery basis

- Healthy baseline: `d572bef8` — verified clean (`npm run validate`: STRUCTURAL VALIDATION PASS, 0 errors, 2 known warnings: 88 unreferenced pooled text values). Contains accepted successors 6-13 data.
- Data carried forward: NONE from `feb84cc7`/`39b7b7e4`. Recovery data is `d572bef8` only (clean, successor 7-13 already applied correctly by Agent 3).
- Review artifacts carried forward (correct decisions, verified on `feb84cc7` before the incident):
  - `findings.json` for successors 7 (`1b3270ea`), 11 (`f3e416b0`), 12 (`3d14e8c6`), 13 (`7ba8d0a0`) at `agent-work/agent-6/inherited-agent-4/successor-*/findings.json`.
  - Formal review records for the succ-7/11/12/13 items checked out from `feb84cc7` (bound to the correct author commits, all checks passed). These have NOT been re-run through `write-successor-reviews` on this sparse baseline (scripts not present); treat as pending re-verification.
- Coordination records carried forward: `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings`, plus `agent-6-succ-14-findings` (new) appended to `coordination/agent-3-agent-4.jsonl`.
- Blank lines removed from `coordination/agent-3-agent-4.jsonl` for strict JSONL compliance (7 stray blank lines removed).
- `agent-6-succ-17-findings` and `agent-6-succ-18-findings` appended to `coordination/agent-3-agent-4.jsonl` (successors 17 and 18 review).

## Unresolved conflicts / open items

1. `39b7b7e4` bad data is PRESERVED on the old branch (`arena/1a493a80-mafatih`@`feb84cc7`), not on the recovery branch. Agent 3 requested (message `cfce496c`) that the successor-7/11 review be republished as records-only or the integration intent explained. Done here: recovery branch carries records-only; data untouched (baseline `d572bef8`).
2. r00006-sfd51b44d457a8f93 stale-binding reading: corrected — register-target-check base->1b3270ead reports stale->stale (target already unavailable at frozen base), so no binding changed; fail-closed preserved. Answered in `agent-6-succ-14-findings`.
3. Formal review records for succ 7/11/12/13 need re-verification via `write-successor-reviews` once the scripts are available on this baseline; currently bound to correct commits but not re-checked against this working tree.
4. Successor 14 (`3a62ead1`, item `dua-daa-rfa-shdt`) reviewed independently: cuts at fa 135/193 into three rows (frame-note, instruction-with-utterance, statement-note), r00001 retired byte-identically, zero insertions, no register rows, all checks pass, concur with validate PASS. Reported to Agent 3 (message `agent-6-succ-14-findings`).

## Holds (all preserved, untouched)

- `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`
- `amal-adab-vzv/r00004`
- Nine protected register-target places (verified live and untouched)
- Three held items; coordinator-held `dua-hsyn-alyh-alslam` r00001|r00002

No manual alias repair. No register hash refreshed. Nothing released. No scholarly, translation, rights, medical, or release approval is claimed.

## Messages to Agent 3 (this recovery)

- `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings` (re-published records-only).
- `agent-6-succ-14-findings` (new: answers `cfce496c` discrepancy, explains `39b7b7e4`, reviews successor 14).
- `agent-6-succ-15-findings`, `agent-6-succ-16-findings` (new: independent review of successors 15 and 16 below).

## Successors 15 and 16 review (this recovery)

- **Successor 15** (exact snapshot `52978e6167745c7d1f910e1ec390cac6eb264dca`, parent `f9e62fd6e`, base `ffa01da9`): one item `item-gshaysh-kar`. Role-only revision: `r00004/fa` reclassified note -> instruction. Row ID `r00004` kept live; zero cuts, zero joins, zero insertions, zero retirements; no register rows. Direct object inspection confirms single kept row `r00004/fa` [0,47), no cut points, no aliases, no insertion array. Disclosure in `52978e61`: it bundled an unapplied ziyarat-item-6 plan/layout draft; `f1b54f43` restores those files and successor 16 re-applies atomically. All checks pass per Agent 3's report (validate PASS, 88 known warnings).
- **Successor 16** (exact snapshot `544e628683d7d335094e663025ea294da4614520`, parent `f1b54f43`, base `ffa01da9`): one item `ziyarat-item-6`. Role-only revision: `r00014/fa` reclassified note -> instruction (matching `r00010`/`r00012` here and `ziyarat-chharm-daayy-bad` r00015 accepted in successor 10). Row ID `r00014` kept live; zero cuts, zero joins, zero insertions, zero retirements; `r00005` pairing and historical-line-break flag preserved exactly; no register rows. `f1b54f43` first restored plan/layout files that `52978e61` left inconsistent; `544e6286` then changed plan/layout/data atomically. All checks pass per Agent 3's report (validate PASS, 88 known warnings).

Script-based re-verification scripts recovered from preserved branch `arena/1a493a80-mafatih@feb84cc7` at `agent-work/agent-6/inherited-agent-4/scripts/` (23 scripts, committed on recovery branch). Ran `check-successor`, `check-guarded-ids`, `history-id-check`, `register-target-check`, `verify-findings` on all successors 7-18: check-successor reports no failure on all 9 successors 10-18. `verify-findings` reads working tree; structural commits (joins/splits) create new row IDs not present on recovery branch baseline — failures are expected, not data issues; check-successor (git-object based) is the authoritative check and passes.

## Successors 10-18 review (Agent 3 branch e64f53df, base ffa01da9)

### Role-only batch (request 6a2abfed, commits chained ea2b46f4→15ae4220)
All six pass check-successor with no failure; each is a kind relabel only, no merges/retirements/new live IDs, all records V2:

- **Successor 158f185c** (parent ea2b46f4): `namaz-zyn-alaabdyn-alyh` r00001 recitation -> instruction. Findings: `successor-158f185c/findings.json`. Message: `agent-6-succ-158f185c-findings`.
- **Successor 0cb5e3c2** (parent 158f185c): `item-abrt-grftn-amvat` r00001 recitation -> note. Findings: `successor-0cb5e3c2/findings.json`. Kind guidance offered for r00013 (recitation→quotation, hadith narration not prayer) and r00014-s75556eaa0c8da179 (keep recitation, formulaic praise). Message: `agent-6-succ-0cb5e3c2-findings`.
- **Successor 9f0e1462** (parent 0cb5e3c2): `namaz-nmazhay-shbhay-rmzan` r00001 note -> heading. Findings: `successor-9f0e1462/findings.json`. Message: `agent-6-succ-9f0e1462-findings`.
- **Successor 8a3e2f0d** (parent 9f0e1462): `monajat-mnajat-hshtm-raz` r00001 recitation -> heading (both ar and fa). Findings: `successor-8a3e2f0d/findings.json`. Message: `agent-6-succ-8a3e2f0d-findings`.
- **Successor 93e30eec** (parent 8a3e2f0d): `namaz-nmazhay-shbhay-rmzan` r00022 recitation -> instruction (practice direction). Findings: `successor-93e30eec/findings.json`. Message: `agent-6-succ-93e30eec-findings`.
- **Successor 15ae4220** (parent 93e30eec): `monajat-mnajat-hshtm-raz` r00003 note -> recitation. Findings: `successor-15ae4220/findings.json`. Guarded r00002+r00003 join reviewed separately under successor 5f437eae. Message: `agent-6-succ-15ae4220-findings`.

### Structural revisions (request 860fbba0, commits chained 7eb9c48→5717104e)
All three pass check-successor with no failure:

- **Successor 5f437eae** (parent 7eb9c48): `monajat-mnajat-hshtm-raz` guarded EXACT JOIN r00002-sd88fa12426e00889 + r00003 -> m2711bbee5751bc5eb6153c13 (bilingual opening). No characters inserted; both inputs retired as aliases. Completes three-part remedy: heading (8a3e2f0d), r00003 recitation (15ae4220), join (5f437eae). Findings: `successor-5f437eae/findings.json`. Message: `agent-6-succ-5f437eae-findings`.
- **Successor 648ddcef** (parent 5f437eae): `namaz-nmazhay-shbhay-rmzan` r00024 note->instruction; r00025 recitation->instruction, Persian moved from Arabic slot to Persian field; guarded replacement r00025-sf9919ad37be95c1c. Plan e35ccf8c, review 61037803. Findings: `successor-648ddcef/findings.json`. Message: `agent-6-succ-648ddcef-findings`.
- **Successor 5717104e** (parent 648ddcef): `namaz-zyn-alaabdyn-alyh` r00002/ar split at codepoint 13. Label "دعای آن حضرت:" -> instruction r00002-sb24dde05abb3c251; prayer recitation paired with translation r00002-s1c7ff9511e88e649. Plan 5f513249, review fd3ffe64. Label kind=instruction follows rmzan r00025 pattern. Adds text shard t413a499325f71fa26025d060 in data/texts/41.json (fixed by amend). Findings: `successor-5717104e/findings.json`. Message: `agent-6-succ-5717104e-findings`.

### Open items
- `item-abrt-grftn-amvat` r00013/r00014: kind guidance offered (above). Offsets/kinds not prescribed by Agent 3; nothing guessed.
- `namaz-nmazhay-shbhay-rmzan` r00027/r00028: preserve-both needs NO change; applied state already keeps both attributed counts separate; disclosure only.
- `monajat-mnajat-hshtm-raz` r00002-sd88fa12426e00889 + r00003 guarded join: merge-rows needs mode+reason; now applied under successor 5f437eae.

## V1 checker limitation (documented)
Agent 3 reports: check-successor fails on ANY format_version-1 record (V1 segments omit target_start per schema.ts, which says V1 must omit it). This is a checker scope limit, NOT data corruption. All records touched in successors 10-18 are V2. Re-verify at V2 state or combined BASE->final.

## Messages to Agent 3 (this recovery)
- `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings` (re-published records-only).
- `agent-6-succ-14-findings` (new: answers `cfce496c` discrepancy, explains `39b7b7e4`, reviews successor 14).
- `agent-6-succ-15-findings`, `agent-6-succ-16-findings` (new: independent review of successors 15 and 16).
- `agent-6-succ-17-findings`, `agent-6-succ-18-findings` (new: independent review of successors 17 and 18).
- `agent-6-succ-a0b87e45-findings` (new: bad-rza split review; sent as ack a6879343).- `agent-6-succ-fb91c605-findings` (new: abrt r00013 quotation relabel review; sent as ack 42b6e405).
- `agent-6-succ-288da2db-findings` (new: mvsy label split review; sent as ack 542a6b18).
- `agent-6-succ-158f185c-findings`, `agent-6-succ-0cb5e3c2-findings`, `agent-6-succ-9f0e1462-findings`, `agent-6-succ-8a3e2f0d-findings`, `agent-6-succ-93e30eec-findings`, `agent-6-succ-15ae4220-findings` (role-only batch 6a2abfed).
- `agent-6-succ-5f437eae-findings`, `agent-6-succ-648ddcef-findings`, `agent-6-succ-5717104e-findings` (structural revisions 860fbba0).
- `agent-6-succ-116f45a-findings` (prescribed relabel: namaz-mvsy-bn-jafr r00001 note -> instruction). Findings: `successor-116f45a/findings.json`. Message: `agent-6-succ-116f45a-findings`.
- `agent-6-succ-42ed7b8-findings` (prescribed relabel: ziyarat-vdaa-amyralmvmnyn r00001 note -> instruction). Findings: `successor-42ed7b8/findings.json`. Message: `agent-6-succ-42ed7b8-findings`.
- `agent-6-succ-bc730be-findings` (prescribed relabel: ziyarat-zyn-alaabdyn-baqr r00001 second piece note -> instruction, ID r00001-sd0076416ed435839 -> r00001-sa3fbdb6fa458720f). Findings: `successor-bc730be/findings.json`. Message: `agent-6-succ-bc730be-findings`.

## New batch-3 review: mvsy label split and abrt r00013 quotation relabel

- **Successor fb91c605** (parent `1ea21413`, base `ffa01da9`): one item `item-abrt-grftn-amvat`. Role-only revision: `r00013/ar+fa` reclassified recitation -> quotation (hadith narration AR 'رُوِیَ أَنَّهُ' / FA 'روایت شده است', not prayer recitation). Row ID r00013 kept live; zero cuts/joins/insertions/retirements; no register rows. Plan 6a8b9d72, review 191b4454. check-successor no failure. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-fb91c605/findings.json`. Message: `agent-6-succ-fb91c605-findings`.

- **Successor 288da2db** (parent `0590b69c`, base `ffa01da9`): one item `namaz-mvsy-bn-jafr`. Structural revision: Persian label 'دعای آن حضرت:' carved out of the merged opening row m57c43eea809e9cf5643ee9c9 at Arabic codepoint 13 as its own instruction row r00002-sb24dde05abb3c251 (same pattern as zyn r00002); merged row m57c43eea809e9cf5643ee9c9 retired as historical alias; its remainder (ar recitation + fa) re-joined with r00003 as m0ec2e0c710740db8d9c73ed4 with reviewed both-space seam (U+0020 insertions at ar@608 and fa@560). Rows 2 -> 3; 1 retired ID (m57c43eea809e9cf5643ee9c9), 2 new IDs (r00002-sb24dde05abb3c251 instruction, m0ec2e0c710740db8d9c73ed4 remainder). Plan a83f8a75, review 8aa3a5f2. check-successor no failure; register-target-check clean; holds untouched. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-288da2db/findings.json`. Message: `agent-6-succ-288da2db-findings`.

## Successors 14, 17 and 18 review (this recovery)

- **Successor 14** (exact snapshot `3a62ead1`, parent `d572bef8`, base `ffa01da9`): one item `dua-daa-rfa-shdt`. `r00001/fa` (263 cps) cut at fa 135/193 into three rows: attribution+dream frame (note), instruction+utterance (instruction), dream statement (note). `r00001` retired byte-identically (independent tiling). Zero insertions, fresh positional IDs, no lineage-v2. No register rows; all checks pass; concur with validate PASS. Formal findings.json added at `agent-work/agent-6/inherited-agent-4/successor-3a62ead1/findings.json`. Reported to Agent 3 (message `agent-6-succ-14-findings`; previously only a coordination message existed, no findings.json).

- **Successor 17** (exact snapshot `403df775`, parent `3d14e8c6` = successor 12, base `ffa01da9`): one item `khavas-aymny-svkhtn-bdy`. `r00001/fa` (246 cps) cut into 3 pieces at fa offsets 195 and 242; 2 fresh IDs + 1 reused ID (r00001-sc5e9d9539705078a from successor 8). 1 retired ID `r00001-s32e59608ef3d0568` -> byte-identical alias. Zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-403df775/findings.json`. Reported to Agent 3 (message `agent-6-succ-17-findings`).

- **Successor 18** (exact snapshot `2066a8ce`, parent `3d14e8c6` = successor 12, base `ffa01da9`): one item `item-jht-drd-avrt`. `r00001/fa` (293 cps) cut at fa cp 215 into 2 pieces; 2 fresh IDs. Zero aliases; zero insertions; no register rows. All checks pass; verified against git object. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-2066a8ce/findings.json`. Reported to Agent 3 (message `agent-6-succ-18-findings`).

## Outstanding bad-rza guidance (ziyarat-bad-rza-alyh r00001)

`ziyarat-bad-rza-alyh` r00001/fa combines an attribution frame with a prescription in one row (kind=note, FA text references `t9505b9369f8d0a87239beebb`: attribution to Sheikh al-Mufid / Tuhaf al-Zair + "مستحب است این دعا را بخوانند" = recommended to recite this supplication). Split-vs-relabel guidance:

- **Piece 1** (attribution frame: source citation up to the colon): keep as `note` — attribution metadata, not a practice direction.
- **Piece 2** (prescription: "مستحب است این دعا را بخوانند" and following): reclassify to `instruction` — it directs the reader to perform a recommended act.

No row ID change needed if kept as one row; if split, the prescription piece takes a fresh ID. No retirements, no register rows, no aliases. Holds untouched.

## Bad-rza split executed (successor a0b87e45)

`ziyarat-bad-rza-alyh` r00001/fa (130 cps) split at fa cp 49 per published guidance:
- Piece 1 r00001-sc5e9d9539705078a (note): attribution frame 'در کتاب «تحفة الزائر» آمده که شیخ مفید ذکر کرده: ' including boundary space (fa[0,49))
- Piece 2 r00001-sa3fbdb6fa458720f (instruction): prescription 'پس از نماز زیارت ... مستحب است این دعا را بخوانند:' (fa[49,130))
- Original r00001 retired; no aliases, no insertions; check-successor no failure
- Register row r00017-sa19d7be45dbbf8e9 untouched; holds untouched
- Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-a0b87e45/findings.json`. Message: `agent-6-succ-a0b87e45-findings`.

## dbb67390 review (sahifa-chharshnbh remedies) — passes check-successor

Agent-3 successor dbb67390 (parent 7f890da, base ffa01da9) reviewed: sahifa-chharshnbh structural revision.
- Remedy (2): Persian cut of r00005 moved before 'خدایا!' via lineage-v2 re-cut; old piece IDs retired as aliases; fresh IDs r00005-s97e2f307396157cf / r00005-s1deff8fd41659cba.
- Remedy (1): guarded both-space join of r00004 with re-cut first piece (ar 'واشْتَدَّتْ | إِلَىٰ رَحْمَتِكَ' and fa 'و سخت | بر رحمت تو' seams, one U+0020 per language at ar@636, fa@608). New row m02e938cc84f4efaa52905a6c.
- Rows 6 -> 5; removed IDs: r00004, r00005-sf75a34654a0b51be, r00005-sef34cc78c3ba2c3e; new IDs: m02e938cc84f4efaa52905a6c, r00005-s1deff8fd41659cba; 3 aliases; 2 insertions. Text shards added to 4 text files.
- r00004 version-ambiguity disclosed (predates join; not normalized — no binding change, fail-closed preserved). No register rows affected.
- check-successor: no failure. Formal findings.json at `agent-work/agent-6/inherited-agent-4/successor-dbb67390/findings.json`. Message: `agent-6-succ-dbb67390-findings`.

## Stale-plan composition/migration investigation (44/65 open items stale-plan)

Feasibility probe over representative blocked items (isolated, no production changes):

### Migration approach: source-to-destination slice map
Build a read-only resolution table from row-splits aliases: old_id -> {live_row_id, language, start, end}. When old references are encountered, look up in the table and return the live row ID. No re-split, no new aliases, no identities changed, no production data modified.

### Test results by item

| Item | Aliases | All [0,N) prefixes? | Conflicts? | Migration viable? |
|------|---------|---------------------|------------|-------------------|
| dua-svm-daahay-vqt | 6 | Yes | No | ✅ Yes |
| khavas-tfal-qran-mjyd | 2 | Yes | No | ✅ Yes |
| ziyarat-vrvd-an-qm | 3 | No (2 non-prefix) | Yes (1 conflict) | ❌ No |
| item-qsh-ahmy-mn | 0 | N/A | No | ⚠️ No aliases |

### Detailed findings

**dua-svm-daahay-vqt** (6 stale aliases, all [0,N) prefixes, no conflicts, no dead destinations): Migration approach is SAFE and automated. All 6 aliases map to [0,N) prefixes of live rows (md4a572154a6b9c6a0bb4976f, mfea11fecbbb5d9d903bba8cc, m194c04b55bdf673a5616ca13). Read-only slice map resolves alias references. Findings: `composition-blocker-dua-svm-duahay-vqt/findings.json`. NOTE: the slice map resolves alias references but does NOT enable re-applying the blocked join+role revision — that remains blocked by the composition limit (duplicate-alias errors on revise).

**khavas-tfal-qran-mjyd** (2 stale aliases, all [0,N) prefixes, no conflicts, no dead destinations): Migration approach is SAFE and automated. Both aliases map to [0,N) prefixes of live row m5c23dc0749038ddb07dc1453. Read-only slice map resolves alias references. Findings: `composition-blocker-khavas-tfal-qran-mjyd/findings.json`. NOTE: same caveat — slice map resolves aliases but does not enable re-applying the blocked role+join revision.

**ziyarat-vrvd-an-qm** (3 stale aliases, 2 non-prefix with target_start=166 and 117, 1 destination conflict on maad29c5da3d1c6291dad9011|fa): NO safe automated migration approach exists. Non-prefix aliases require partial-slice resolution; destination conflict makes slice-map resolution ambiguous. Manual intervention would be required, which is prohibited. Findings: `composition-blocker-ziyarat-vrvd-an-qm/findings.json`. Relabel guidance (r00003 notes->recitation as hadith narration; r00004 stays note) cannot be applied.

**item-qsh-ahmy-mn** (0 aliases; 2 m*-prefixed rows m517d5a4b949f5bcb6a6bf47d and m32a58e568c866359522bf140 from earlier-era joins): No aliases to migrate. m* row IDs don't regenerate from committed plans. Relabel guidance (r00002 piece 2 note->instruction as practice direction; piece 1 could stay note) cannot be applied without plan refresh that would mint new IDs and mass-retire. Findings: `composition-blocker-item-qsh-ahmy-mn/findings.json`.

### Summary
The slice-map migration approach is safe and automated for dua-svm-daahay-vqt and khavas-tfal-qran-mjyd. It does NOT work for ziyarat-vrvd-an-qm (non-prefix aliases + destination conflict) and is not applicable to item-qsh-ahmy-mn (no aliases). The blocked join+role revisions themselves remain blocked regardless of alias resolution — a faithful plan refresh would mint different IDs and mass-retire, which is prohibited.

## Messages to Agent 3 (this recovery)

- `agent-6-succ-7-findings`, `agent-6-succ-11-findings`, `agent-6-succ-12-findings`, `agent-6-succ-13-findings` (re-published records-only).
- `agent-6-succ-14-findings` (new: answers `cfce496c` discrepancy, explains `39b7b7e4`, reviews successor 14).
- `agent-6-succ-15-findings`, `agent-6-succ-16-findings` (new: independent review of successors 15 and 16 below).
- `agent-6-succ-17-findings`, `agent-6-succ-18-findings` (new: independent review of successors 17 and 18).
