# Independent review of Agent 4 corrected successor fd04ff5c

Frozen base `ffa01da92fbba25731356e8158c295b3824763f0`; previously reviewed parent `91cde18566e57345223bc9a9c82bc0d0cd57a213`; new isolated author snapshot **`fd04ff5ca4f3930440e284b8c5d5d02c66e7cb89`**. The nine changed items were independently reread, their changed row text and roles inspected in context, and all retargeted U+0020 spaces individually assessed. Their new hash-bound records are in `../reviews/`. Four records are complete and five remain needs-work or held. This is agent review, not human, scholarly, medical, source-rights or release certification.

## Complete in this review (4)

- `ziyarat-item-9`: reported dialogue and benefit are separate from the recitation lead-in. Preserve the different epithet, source typo and untranslated greeting.
- `ziyarat-shykh-klyny-alrhmh`: biography/reference and instruction to consult the book are distinct.
- `amal-aamal-hrm-hsyn`: attribution is distinct from the recommendation and prayer lead-in. Preserve the unfinished Arabic source formula and attributed claims.
- `namaz-fzylt`: independent reports and compiler commentary are separated; the third report remains grouped with its source continuation.

## Remaining work or adjudication (5)

- `dua-pnjm-daahay-vardh`: introduction is correctly classified, but the earlier `r00005/ar` source variant remains a version-aware historical hold.
- `amal-aamal-nv-ayd`: practical instruction and attributed claim are separated. The conditional report still ends with an incomplete condition in `r00002-sd1f866a67bc32284`, with its outcome in adjacent `r00002-sef3bacf3195b44eb`: group the report if link-safe, preserving both claims and anchors. Its historical LF and earlier `r00004/ar`, `r00005/ar`, `r00005/fa` variants remain held independently.
- `khavas-tshya-jnazh`: attributed narrative and advice were separated, but instruction `r00001-sb90a9e6ffe370c05` still embeds the supplied Arabic prayer after its lead-in. Distinguish the quoted recitation from the instruction without inventing a translation; preserve its citation, source and links.
- `khavas-nvshth-ay-hmrah`: spoken address and direction are distinct; the earlier `r00005/ar` source variant remains a version-aware hold. Preserve the repeated Arabic and untranslated source asymmetry.
- `amal-fzylt-dhvalarz-aamal`: day heading and narrative are distinct; earlier `r00006/ar` and `r00009/ar` source variants remain version-aware holds.

All 39 proposed spacing decisions in these nine records are accepted: 34 carried, five newly retargeted. The latter are `amal-aamal-nv-ayd/mf0cf4f0d16f38972fdacbb01/fa/132` (month and name), `khavas-tshya-jnazh/m7bcc5f79157daaebc99ad037/fa/97` (number and noun), `ziyarat-item-9/mea3785c23a55ddccb0aa8571/fa/287` (preposition and noun), `amal-fzylt-dhvalarz-aamal/mdaa48e15940bfd6318b8382d/fa/38` (name and honorific), and `namaz-fzylt/m11a82910da215d63c02048f0/fa/165` (conjunction and subject). Each is a word boundary, not a source-text endorsement. `verify-review` exits 0 for the four completed items and 1 with needs-work for the five holds, as intended.

## Lineage, merge and checks

The prior review handoff tip was `18943474bb0c7451414c90c7eaf39b75f25ebe55`; the successor merge commit is `81c75c8750456cef223b845ad5abd4ba401435e5`. Unlike the peer's stated clean merge-tree, an actual merge on this restored branch produced **16 pooled-text conflicts**. All conflicted paths were pooled shards, each shared key had identical values, and each was resolved by keywise union. Independently checked all 57,230 parent pool-value observations against the merged 256 shards, plus all 36 changed author item, mapping, plan and layout paths against the isolated successor: zero discrepancies. The reproducible `successor-fd04-lineage-check.py` compares the parent and successor: 154 old live rows, 196 nonempty fields and 37,145 code points across nine items, with zero mapping errors. These checks do not address earlier same-ID source versions or prove semantics.

At this state `audit-round` reports **75 complete and 40 invalid-or-incomplete** among Agent 4's 115, plus 571 missing other-agent records in the 686-item branch-local audit. It is not a full integrated round. The separate `amal-fzylt-thlyl-masvr` nonadjacent report, `item-asharh-6` identity, historical LF/marker and earlier variant holds, 26 stale provisional Yamn candidates, translation/source rights and human review remain unchanged; do not force a join, refresh candidates, migrate aliases or infer scholarly approval.

Independent `npm run check`: 307 tests, 304 pass, 3 skip, 0 fail; typechecks, repository/line-break checks and production build passed. `npm run validate` passed structurally with 42 unreferenced pool warnings and its normal content/rights limitation. `npm ci` reported 4 dependency audit vulnerabilities (1 moderate, 2 high, 1 critical); no dependency changes were made. No independent browser run or APK. The branch-only guard and Warith proposals were not part of this snapshot and remain separately assessed, not merged or rollout-authorized.
