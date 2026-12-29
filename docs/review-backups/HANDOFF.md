# Mafatih segmentation handoff

The working branch is `backup/mafatih-review-20261228`. The latest pushed backup ends at `d895ee907930a5299654ac65d01c241820b18a73`; later local commits are not included until explicitly pushed. Inspect `git log` for the current tip and `git status` for any uncommitted changes.

## Remaining decisions

1. `amal-jama-dnya-akhrt`: the imported item is a single Persian account that says a prayer was taught but does not supply its text. Frozen and current source agree. A search of the local corpus found no second copy. No prayer wording was added. Consult an authoritative edition and its rights, or explicitly leave the supplied entry as-is.
2. The current structural validator reports 127 unreferenced text values. The validator does not scan historical proposal and finding records; these values appear in those records and remain in the active pool. The other 76 values were archived losslessly in `unreferenced-text-archive.json` and removed from the active pool. See the review ledger for the exact method. Do not remove the remaining values without deciding whether the records that refer to them should remain usable.
3. Independent content and visual review were explicitly deferred by the user to another agent. The six display areas are listed in `remaining-work.md`. Existing source asymmetries and inserted spaces are documented in `independent-freebuff-review.md`; they are not translation or scholarly certification.
4. Independent source rights and release restrictions remain unresolved. All six entries in `data/sources.json` are marked `unverified`; preserve those statuses until rights are established.

The full suite has not been run at the user's request. `npm run validate` passed structurally after the archive change, with the 127-value warning. Historical URLs and retired row identities do not need to be preserved; source text, current navigation, repetition counts and independent rights restrictions do.
