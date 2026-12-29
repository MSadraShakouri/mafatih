# Mafatih remaining-work tracker

Baseline: 18 local commits after the last pushed backup (2b718694), through 19ebda5a. The old inventory has 64 entries; all have been mentioned or inspected in the review ledger, but entries can contain multiple findings. This is coverage, not a completion percentage.

This checklist records known remaining work, not a proven total. Prioritize completing known concrete issues and the app review; do not perform a new 64-item re-review as a prerequisite. Use old inventory notes only to investigate specific unresolved findings. Mark completed only with evidence, add newly found material defects when warranted, and report real progress and remaining known tasks without implying unchecked administrative entries are defects.

The continuous list in `amal-aamal-stvn` now stays together across the original `r00006` and `r00007` boundary in both languages. The revision was reconstructed against the frozen source, and the existing words and previously recorded spaces were retained.

Incorrect imported English item titles are retained separately in `legacy_incorrect_english_title` and no longer used as current titles. Five English documents also use headings copied from their own first paragraphs as display titles: `tr139-rajab-general-dua`, `tr158-monthly-amaal-shabaan`, `tr362-dua-wahdah`, `tr102-dua-3-on-the-night-of-qadr`, and `tr407-dua-after-salaat-6`. The display title for `14th-night-ramadan` is empty because its single paragraph covers the sixth, thirteenth and fourteenth of Ramadan. Their original source metadata and paragraphs remain unchanged. These corrections do not certify the underlying sources or translations.

## Known remaining work and deferred checks

Per the user’s instruction, display and nonessential review checks below are deferred and do not block completing the patches. Keep genuine source/rights constraints explicit.

- [ ] Resolve concrete outstanding source or presentation findings encountered during the final review; consult the original inventory selectively as evidence. The 64-item historical inventory is not a new backlog or mandatory re-review. See `inventory-reconciliation.md` for the earlier, discontinued audit.
- [ ] Review the app display of the thanksgiving formulas and adjacent Persian lead-in in `namaz-hkayt-nafah-gshaysh`.
- [ ] Review the app display of the Arabic quotation and following Persian phrase in `item-adab-msafryn`.
- [ ] Review the app display of eight quoted invocations and repetition phrases in `namaz-jafr-tyar-rhmh`.
- [ ] Review the app display of the trailing Persian fragment in `khavas-daa-dva-tqvyt`.
- [ ] Review the app display of the bracketed editorial quotations in `amal-aamal-jmah-2`, preserving the source's missing closing bracket.
- [ ] Review readability and alignment of the long paired prayer in `namaz-hajt-nvh-alyh`.
- [x] Independently review the two recorded editorial spaces in `khavas-hrz-chyzy-zkhyrh` and `khavas-tfal-qran-mjyd`. Verified each current merged text equals its frozen source halves joined by one U+0020; the boundaries read «صد آیه» and «یعنی قرآنی».
- [x] Investigate whether the imported source for `amal-jama-dnya-akhrt` is complete; preserve the supplied source and do not invent missing prayer text. The current and frozen imports are identical single Persian notes; the archived review was structural only. No authoritative edition was identified in the local project. See the remaining provenance blocker below.
- [x] Restore the recitation in `amal-jama-dnya-akhrt` from the immediately preceding item. The existing English source `dua-maknoon` paragraph `p00006` explicitly refers to the preceding supplication, and paragraph `p00005` places that supplication immediately before this account. The Arabic text is reused exactly from `amal-fzylt-bsm-allh` row `r00004-sfe949c29d3dca676`. The note and its repetition instructions are unchanged. No translation was added. The imported source and permissions remain unverified.
- [x] Reconcile explicitly documented Arabic/Persian source asymmetries without silently changing witnesses. Compared the known mosque Noah reference and repeated Arabic clause, visitation sea/land wording, pillar repetition, Arabic-only aqiqah ending, and bracketed amulet clause against frozen and current text. These are source-preservation checks, not translation certification; newly discovered discrepancies still require review.
- [ ] Verify current navigation and relevant focused regression checks for the final changes; follow the user's restriction against the full suite in the sandbox.
- [ ] Verify independent rights and release restrictions remain respected before considering the work complete.

The full review history and source-level detail are in `independent-freebuff-review.md` alongside this file. This tracker does not assert that every other passage has been checked or that the total effort is known.
