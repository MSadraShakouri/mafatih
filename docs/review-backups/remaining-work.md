# Mafatih remaining-work tracker

Baseline: 18 local commits after the last pushed backup (2b718694), through 19ebda5a. The old inventory has 64 entries; all have been mentioned or inspected in the review ledger, but entries can contain multiple findings. This is coverage, not a completion percentage.

This checklist records a concrete known minimum, not a proven total. Count open checkboxes and report completed/added items each run. Reconcile stale notes against the current corpus before changing status. Add newly discovered concrete work; mark completed only with evidence. Routine source-preserving corrections in a batch can be recorded under the inventory reconciliation task until their scope is enumerated. Never claim completion solely because all old inventory entries were mentioned.

## Known remaining work (12 initial checklist tasks)

- [ ] Reconcile the original 64-item inventory and its individual findings against the current source. Explicit reconciliation: **2/64 checked; 62 to check**, tracked in `inventory-reconciliation.md`; these are not necessarily unfixed.
- [ ] Review the app display of the thanksgiving formulas and adjacent Persian lead-in in `namaz-hkayt-nafah-gshaysh`.
- [ ] Review the app display of the Arabic quotation and following Persian phrase in `item-adab-msafryn`.
- [ ] Review the app display of eight quoted invocations and repetition phrases in `namaz-jafr-tyar-rhmh`.
- [ ] Review the app display of the trailing Persian fragment in `khavas-daa-dva-tqvyt`.
- [ ] Review the app display of the bracketed editorial quotations in `amal-aamal-jmah-2`, preserving the source's missing closing bracket.
- [ ] Review readability and alignment of the long paired prayer in `namaz-hajt-nvh-alyh`.
- [x] Independently review the two recorded editorial spaces in `khavas-hrz-chyzy-zkhyrh` and `khavas-tfal-qran-mjyd`. Verified each current merged text equals its frozen source halves joined by one U+0020; the boundaries read «صد آیه» and «یعنی قرآنی».
- [x] Investigate whether the imported source for `amal-jama-dnya-akhrt` is complete; preserve the supplied source and do not invent missing prayer text. The current and frozen imports are identical single Persian notes; the archived review was structural only. No authoritative edition was identified in the local project. See the remaining provenance blocker below.
- [ ] Resolve the `amal-jama-dnya-akhrt` provenance blocker using an authoritative source or a documented product decision; the imported note references a prayer whose wording is absent. Do not invent the wording.
- [x] Reconcile explicitly documented Arabic/Persian source asymmetries without silently changing witnesses. Compared the known mosque Noah reference and repeated Arabic clause, visitation sea/land wording, pillar repetition, Arabic-only aqiqah ending, and bracketed amulet clause against frozen and current text. These are source-preservation checks, not translation certification; newly discovered discrepancies still require review.
- [ ] Verify current navigation and relevant focused regression checks for the final changes; follow the user's restriction against the full suite in the sandbox.
- [ ] Verify independent rights and release restrictions remain respected before considering the work complete.

The full review history and source-level detail are in `independent-freebuff-review.md` alongside this file. This tracker does not assert that every other passage has been checked or that the total effort is known.
