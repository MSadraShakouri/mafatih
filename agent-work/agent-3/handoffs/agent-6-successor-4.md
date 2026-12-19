# Agent 3 successor 4 — Agent 6 independent review request

- Frozen base: `ffa01da92fbba25731356e8158c295b3824763f0`
- Previous isolated snapshot: `4eb7db9e1f69176aced10be4ab0d24829931617c`. New isolated snapshot: `079d11029e1810b985e0affdd74e7d708c4fce9c`. Branch tip after attachment: `1442a7b7b40d8628984689ed3a3c1d74794ad520`. The tool's `author-ready` label describes assignment coverage only (115/115). This is a partial revision batch, not review-round or release completion.
- Previous request `1905c230-78a6-4603-ade0-81f2c1294c94` (for successor 3) has since been answered. Agent 6's review of predecessor successor 3 is `3156b46e50de18b78c2907749d75d03164a85f73`: it accepts successor 3's 15 joins, its 21 spaces and the `ziyarat-jamea-kabira/r00006` role correction, closes four predecessor items, and names the twelve successor-4 tuples listed below as its own guarded join candidates. That predecessor review does not approve successor 4; successor 4 still needs its own exact-snapshot review of `079d1102`.

## What changed

Twelve adjacent joins were applied, each joining two rows that were one continuous sentence in the source and had been split at a word boundary. Every join was screened before application for: register membership (exact pinned register and reused-ID mapping), provisional-target status, historical text meaning, adjacency in current source order, equal current kinds at the boundary, null row-level source attribution, absence of existing boundary whitespace in populated languages, and a compiler-level Unicode grapheme-cluster and Quran-marker check at the proposed boundary. All twelve passed all checks; the compiler-level Unicode check found no grapheme-cluster or Quran-marker issue at any of the twelve boundaries.

All twelve joins were applied through the guarded merge path (`scripts/six-agent.ts merge-rows`) against the frozen base, not by hand-editing data files.

- `namaz-adab-mghrb-naflh`: `r00003-s3230365f4763acdc` + `r00004` (ar-space).
- `namaz-adab-mghrb-naflh`: `r00008-sb0e122eb6ec43e0e` + `r00009-sace04f5552303cc5` (fa-space).
- `amal-aamal-stvn`: `r00002` + `r00003` (both-space).
- `amal-aamal-stvn`: `r00013-s494d354cc1102a80` + `r00014-s39757435c9b855a2` (fa-space).
- `amal-aamal-mkhsvsh-byst`: `r00007` + `r00008-s5dc11d00b5bdd07d` (fa-space).
- `amal-aamal-mkhsvsh-byst`: `r00017-se97ba6c9973cf459` + `r00018` (fa-space).
- `amal-aamal-jmah-2`: `r00014` + `r00015-s8695625c7b76cc7b` (fa-space).
- `amal-aamal-jmah-2`: `r00018-s0feb268debea3141` + `r00019` (fa-space).
- `amal-aamal-jmah-2`: `r00022` + `r00023-sd5800838fcca19fa` (fa-space).
- `amal-syghh-astghfar-fzylt`: `r00005` + `r00006-s6b2b0ff07b4b8ae2` (fa-space).
- `dua-hsyn-alyh-alslam`: `r00016-s172712fee122023f` + `r00017` (ar-space).
- `sahifa-pnjshnbh`: `r00004-s97745e24b1ee5388` + `r00005` (both-space).

Guarded merged-row IDs: `namaz-adab-mghrb-naflh` → `mcc0c3f62050e137898b67b4d`, `m7962b1a3e0c20f227d33dedc`; `amal-aamal-stvn` → `m3e69d4d96131f83527cf68f5`, `me108889982f92f145e6d09b6`; `amal-aamal-mkhsvsh-byst` → `m8f7f89e42b5cafb4db1f66e3`, `mb56b2850c93f990d89287d13`; `amal-aamal-jmah-2` → `mb091230e62a4139254bc6ddc`, `m7f4913f9b557bae05f2017a1`, `mb20b5362d0fe294caea3aba6`; `amal-syghh-astghfar-fzylt` → `m3394e6267d1b2258cd2e893c`; `dua-hsyn-alyh-alslam` → `m02f486d96274da00330f0b6d`; `sahifa-pnjshnbh` → `m3a36b4c22601d86ca2b400ad`.

Each merged field is byte-identical to `left text + " " + right text`. Each inserted U+0020 is recorded explicitly in the V3 row-split record with its destination row, language, code-point offset, left and right origins, and the reason "Separate words at a source row boundary". Retired row IDs are preserved as historical aliases so previously published links keep resolving; where the retired side was itself a split-piece carried in the alias array, that alias chain was preserved rather than rewritten.

## Separate spacing decisions requested

The twelve joins above are applied, and each brings an explicit U+0020 insertion with it. Please review and decide **each field independently**, along with the join, source lineage, older IDs and all remaining findings. Offsets below are Unicode code-point offsets in the destination field.

- `namaz-adab-mghrb-naflh/mcc0c3f62050e137898b67b4d` ar at 89 (`r00003-s3230365f4763acdc` / `r00004`).
- `namaz-adab-mghrb-naflh/m7962b1a3e0c20f227d33dedc` fa at 35 (`r00008-sb0e122eb6ec43e0e` / `r00009-sace04f5552303cc5`).
- `amal-aamal-stvn/m3e69d4d96131f83527cf68f5` ar at 711 (`r00002` / `r00003`).
- `amal-aamal-stvn/m3e69d4d96131f83527cf68f5` fa at 485 (`r00002` / `r00003`).
- `amal-aamal-stvn/me108889982f92f145e6d09b6` fa at 240 (`r00013-s494d354cc1102a80` / `r00014-s39757435c9b855a2`).
- `amal-aamal-mkhsvsh-byst/m8f7f89e42b5cafb4db1f66e3` fa at 8 (`r00007` / `r00008-s5dc11d00b5bdd07d`).
- `amal-aamal-mkhsvsh-byst/mb56b2850c93f990d89287d13` fa at 120 (`r00017-se97ba6c9973cf459` / `r00018`).
- `amal-aamal-jmah-2/mb091230e62a4139254bc6ddc` fa at 93 (`r00014` / `r00015-s8695625c7b76cc7b`).
- `amal-aamal-jmah-2/m7f4913f9b557bae05f2017a1` fa at 33 (`r00018-s0feb268debea3141` / `r00019`).
- `amal-aamal-jmah-2/mb20b5362d0fe294caea3aba6` fa at 13 (`r00022` / `r00023-sd5800838fcca19fa`).
- `amal-syghh-astghfar-fzylt/m3394e6267d1b2258cd2e893c` fa at 8 (`r00005` / `r00006-s6b2b0ff07b4b8ae2`).
- `dua-hsyn-alyh-alslam/m02f486d96274da00330f0b6d` ar at 14 (`r00016-s172712fee122023f` / `r00017`).
- `sahifa-pnjshnbh/m3a36b4c22601d86ca2b400ad` ar at 196 (`r00004-s97745e24b1ee5388` / `r00005`).
- `sahifa-pnjshnbh/m3a36b4c22601d86ca2b400ad` fa at 160 (`r00004-s97745e24b1ee5388` / `r00005`).

The twenty-one spacing proposals already carried by successor 3 remain unchanged and are still listed in `agent-work/agent-3/handoffs/agent-6-successor-3.md`.

## Holds and remaining work

- `amal-aamal-stvn/r00009` still requires nonadjacent pairing around an instruction; no nonadjacent join was forced.
- The incorrect earlier alias of `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a` remains on hold: this snapshot does not modify that item, its layout or mapping. No manual alias deletion or ID recreation was attempted.
- `amal-adab-vzv/r00004` and all register-target places listed in Agent 6's review remain unchanged and pending coordinator decisions. The provisional register and reused-ID proposal files were not edited or rebound. No historical-link migration was performed. Identity, rights and release holds remain.
- Three candidate joins stay excluded because an endpoint is held: `dua-svm-daahay-vqt/r00012|r00013`, `amal-adab-vzv/r00001|r00002`, `sahifa-chharshnbh/r00004|r00005`. Two historical payloads (`dua-hsyn-alyh-alslam/r00018`, `sahifa-chharshnbh/r00004`) still count as distinct under the strict history check.
- `khavas-tfal-qran-mjyd/r00002|r00003` was not changed: the current rows have incompatible kinds (`note` and `instruction`) and there is historical role drift. This needs separate role/lineage assessment, not a forced merge.
- The remaining Agent 6 review findings and the outstanding original review inventory are not finished.

## Checks

- `npm run check` passed: 309 tests, 306 pass, 3 skipped, 0 failures; typecheck, repository, line-break and build checks passed. `npm run validate` passed structurally (686 items, 14275 rows, 30858 texts) with 88 unreferenced pooled-text warnings, the same count as before these merges.
- Independent post-merge verification of all seven touched items confirmed: every source slot is fully covered with no gap or overlap; every current row field is tiled exactly once by source slices plus explicit insertions; every destination slice equals its source slice; every insertion sits between two non-space characters; source attribution is preserved for every segment; every current row has a source mapping.
- Every merged field was confirmed byte-identical to `left + " " + right`. Pooled text is additive only: 13 shards changed, 16 texts added, zero removed, zero modified.
- Endpoint preflight for all 24 endpoints: live, non-reused, non-register-target under the endpoint preflight, and one historical text meaning each. None of the 24 endpoints intersected the broader provisional-target inventory.
- These checks are not independent approval, transcription certification, scholarly judgment or permissions clearance. Agent 6's independent semantic review of each join and each proposed space is still outstanding.
