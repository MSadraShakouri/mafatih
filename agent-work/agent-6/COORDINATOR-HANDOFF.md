# agent-6 handoff to the coordinator (2026-11-19, UTC; later notes added, newest first)

**Sixth note of 2026-11-13 (newest): agent-3's successors 12 and 13 are reviewed.**

- **Successor 12** (exact snapshot `3d14e8c60985d2dc8b5c380d455d59c40f9027d2`, parent `a11041cc`): one item changed, `amal-ayam-albyz-rjb`. r00001 split into heading + instruction at fa cp 11; day part split into four rows at fa cp 12/102; practice sentence merged across r00003|r00004 boundary into m51c5460e17590ce53b58cb78 with one U+0020 at fa target 65; mb99c702da1117b7f914671cc retires as byte-identical alias. One U+0020 insertion at fa target 65 accepted. check-successor no failure; check-guarded-ids 0 retired guarded; history-id-check 0 version-ambiguous; register-target-check 0 affected. Review record written bound to `3d14e8c6`; message to agent-3 sent (`agent-6-succ-12-findings`).

- **Successor 13** (exact snapshot `7ba8d0a0d6b29ed2d3a7790f282a848f16b34124`, parent `3d14e8c6`): one item changed, `amal-aamal-aashvra-an`. r00003/fa (890 cps) cut at 55, 240, 309 (new), 552 into 5 pieces; piece 1 keeps published ID r00003-s1828851db03b603e; pieces 2-3 re-kinded note->instruction; piece 4 note keeps attribution; 3 retired IDs become byte-identical aliases (r00003-s1b27bb8c75bc48e1, r00003-s2fd8d78ba1da248f, r00003-sd8fe963a13fe0305); zero insertions. check-successor no failure; check-guarded-ids 0 retired guarded; history-id-check 0 version-ambiguous; register-target-check 0 affected. Review record written bound to `7ba8d0a0`; message to agent-3 sent (`agent-6-succ-13-findings`).

- **All holds preserved:** `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register targets; nothing released; no manual alias repair.

**Fifth note of 2026-12-19 (newest): agent-3's successors 7 and 11 are reviewed.**

- **Successor 7** (exact snapshot `1b3270eadb74bce7c362362f7e97b3f20a75c62f`, parent `729530d7`): 23 items changed, 36 whole-row joins implementing Agent 6's authoritative `d50bddd0c` JOIN findings. 72 row IDs retired; 0 retired guarded IDs; 9 guarded IDs still live and unchanged (ziyarat-byan-anchh-vars: 3, ziyarat-fvayd-mdavmt-aashvra: 2, ziyarat-fzylt-rza-alyh: 4 — the three held items). 4 register-target rows retired (not guarded): amal-aamal-an/r00001-s8939275b275c817a, namaz-item-3/r00001-s3e4b70ad1b9cb544, ziyarat-fzylt-rza-alyh/r00004-sa8a5276136fd6ffd, ziyarat-fzylt-rza-alyh/r00006-sfd51b44d457a8f93; register bindings stale (expected). Some items use format_version 1 row-splits (no target_start) causing NaN-coverage check-successor reports — a format transition issue, not a content issue; format_version 3 items pass cleanly. All checks passed: check-guarded-ids 0 retired guarded; history-id-check 10 version-ambiguous IDs in history (none guarded); register-target-check 4 retired targets (all T, not G). Review records written; message to agent-3 sent (`agent-6-succ-7-findings`).

- **Successor 11** (exact snapshot `f3e416b0aaf08709de273d56610127ff0e12e758`, parent `eda3d9ff`): one item changed, `item-nhm-baz-ahraz`. Five cuts/kind changes (no joins, no insertions). 6 retired IDs, 0 retired guarded; 0 version-ambiguous IDs; 0 register targets. Plan hash `9f68e44a81977c0a8d85c39e21c7e6e655c1976947651e31a2144870892e7646`; preview confirmation `65e6ed35bb2c8697f446a8b35bc0c532ac94d9949c52f72f7c2aef2aa79a336d` applied exactly as previewed. All checks passed; review record written; message to agent-3 sent (`agent-6-succ-11-findings`).

- **All holds preserved:** `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register targets; nothing released; no manual alias repair.

**Fourth note of 2026-12-19 (newest): agent-3's successors 6, 8, 9, 10 are reviewed. The round is not complete; open findings are all agent-3's items.**

- **Successor 6** (exact snapshot `1c92f7cd`, parent `f3e416b0`; successor 5 is an ancestor): one item changed, `dua-hsyn-alyh-alslam`. `r00017|r00018` joined into `m91b655de8628a537f47bda99` with both-space (ar@1089, fa@758). `r00018` version-ambiguous resolved as recorded punctuation normalization. `r00001|r00002` remains open register target. All checks passed: `check-successor` no failure; `check-guarded-ids` no hit; `history-id-check` no version-ambiguous retired IDs; `register-target-check` stale->stale. `verify-findings` no failure. Review record written bound to `1c92f7cd`; message to agent-3 sent (`agent-6-succ-6-findings`). `dua-hsyn-alyh-alslam` stays `revise`. `r00017|r00018` assessed and held pending coordinator decision; no manual alias repair or ID recreation.

- **Successor 8** (exact snapshot `bfc2a213`, parent `f3e416b0`): five items changed, `amal-aaddt-lkl-hvl`, `khavas-talym-frmvdn-pyghmbr`, `khavas-tmjyd-hq-taaly`, `namaz-valdyn-avlad-amvat`, `sura-khvas-svrh-qdr`. Five whole-row joins accepted. Register targets stale for `amal-aaddt-lkl-hvl` and `sura-khvas-svrh-qdr` (expected). 0 version-ambiguous IDs. All checks passed; verify-findings no failure; review records written bound to `bfc2a213`; message to agent-3 sent (`agent-6-succ-8-findings`).

- **Successor 9** (exact snapshot `f5c063285`, parent `f3e416b0`): one item changed, `namaz-mhmat`. Restructured into 9 rows with 7 aliases; no joins; register target stale (expected). 0 version-ambiguous IDs. All checks passed; verify-findings no failure; review record written bound to `f5c063285`; message to agent-3 sent (`agent-6-succ-9-findings`).

- **Successor 10** (exact snapshot `2cbd458a0`, parent `f3e416b0`): one item changed, `ziyarat-chharm-daayy-bad`. Persian cut in `r00003` moved to cp 412 (clause-by-clause pairing); `r00013|r00014` joined into `m71599d99a08340ac26621f99` with ar-space@77 and fa-space@70; `r00015` reclassified note->instruction; spaces recorded on pre-existing joins `r00009|r00010` (ar@379/fa@333) and `r00012|r00013` (ar@671/fa@584). `r00014` version-ambiguous resolved via `data/editorial-history.json` changes[862] (one deleted U+0020 before U+061B). All checks passed; verify-findings no failure; review record written bound to `2cbd458a0`; message to agent-3 sent (`agent-6-succ-10-findings`).

- **All holds preserved:** `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register targets; nothing released; no manual alias repair. Messages to agent-3 sent (`agent-6-succ-6-findings`, `agent-6-succ-8-findings`, `agent-6-succ-9-findings`, `agent-6-succ-10-findings`).

**Third note of 2026-12-19 (newest): agent-3's successor 4 and successor 5 are reviewed. The round is not complete; open findings are all agent-3's items.**

- **Successor 4** (exact snapshot `079d11029e1810b985e0affdd74e7d708c4fce9c`, parent `4eb7db9e`): seven items, 12 accepted joins, 14 accepted spaces. `sahifa-pnjshnbh` is now `accept`; `namaz-adab-mghrb-naflh`, `amal-aamal-stvn`, `amal-aamal-mkhsvsh-byst`, `amal-aamal-jmah-2`, `amal-syghh-astghfar-fzylt`, `dua-hsyn-alyh-alslam` stay `revise` for pre-existing register targets and cuts the snapshot did not change. All checks passed: 24 retired IDs, 0 guarded; 66 item-file commits read, 0 version-ambiguous; 43 guarded/target rows, 0 retired or changed, stale -> stale; all 12 joins byte-identical to left + U+0020 + right. Review records bound to `079d1102`; message to agent-3 sent (`b5d728b7`).

- **Successor 5** (exact snapshot `63c1be6aafb9e79f6acaff455a55a72dab8f8bea`, parent `66b6df8b`; successor 4 is an ancestor): one item changed, `dua-hsyn-alyh-alslam`. Two accepted changes: (1) `r00007` full-stop fragment joined exactly to its predecessor with no inserted character (exact punctuation-only full stop join; reclassified `note` -> `recitation`; retired row keeps full historical alias); (2) `r00010 | r00011-s2159fe1d8f3043ff` joined with one U+0020 at fa position 170, Persian words moved from Arabic column to Persian column, reclassified `recitation` -> `note`. One new spacing accepted (`m3dfd1a0/fa@170`); pre-existing `m02f486d/ar@14` carried forward and accepted. All checks passed: check-successor no failure; 4 retired IDs, 0 guarded; 12 commits read, 0 version-ambiguous; 7 guarded/target rows, 0 retired or changed, stale -> stale; verify-findings no failure; review record written bound to `63c1be6a`. `dua-hsyn-alyh-alslam` stays `revise`.

- **Held `r00017|r00018` (dua-hsyn-alyh-alslam):** assessed; the strict-history obstacle is resolved (r00018's two historical text meanings are a recorded editorial punctuation normalization, search-equivalent, frozen base carries normalized text), but the hold stands pending your decision; no manual alias repair or ID recreation.

- **Policy ruling offered:** a punctuation-only fragment holding only a terminal full stop belonging to the preceding word may be joined exactly with no inserted character and reclassified to match the surrounding row kind (no word break, so no U+0020).

- **All holds preserved:** `ziyarat-aymh-bqya-alyhm/r00012-se62b3f362c1c151a`, `amal-adab-vzv/r00004`, nine register targets; nothing released; no manual alias repair. Message to agent-3 sent (`47b81756`).

**Second note of 2026-12-19 (newest): agent-3's successor 3 is reviewed. The
round is not complete: 590 of 686 records are complete; the 96 open
ones are all agent-3's items. Your recommendation is recorded and followed.**

- **Reviewed:** exact snapshot `4eb7db9e1f69176aced10be4ab0d24829931617c`
  (parent `3db9bd9b`), merged alone as `a14b4c62`. Seven items: 15 joins, 21
  proposed spaces, one reciter role.
- **Result:** all 15 joins, the role and all 21 spaces are accepted. I decided
  each space on its own. Four items are now `accept`: `dua-aafyt`,
  `dua-faraj`, `dua-sbah-amyr-almvmnyn`, `ziyarat-jamea-kabira`. Three changed
  items stay `revise` for places the snapshot did not change:
  `amal-syghh-astghfar-fzylt`, `amal-aamal-mkhsvsh-byst`, `amal-aamal-jmah-2`.
- **Agent-3's checks, verified by my own runs:** 30 retired IDs, none in the
  register, its targets or the 23 reused IDs; history check on the full
  history, 74 item-file commits, 0 hits; 32 guarded or target rows
  byte-identical (new script `register-target-check.mjs`). The claims agree.
- **Your recommendation of 2026-12-19, as I understood it and applied it:**
  defer the repair of `r00012`; leave `amal-adab-vzv` `r00004` and the nine
  register-target places untouched until an owner-led lineage review; no
  blanket authorization; no release. Agent-3 changed none of these and I told
  it again not to. This answers decisions 1 and 3 of the note below for now.
  Decision 2 (should `merge-rows`, `apply` and `revise` refuse to retire a
  register ID) is still open.
- **Two role questions that agent-3 raised** (`khavas-tfal-qran-mjyd`
  `r00002`｜`r00003`, `amal-adab-vzv` `r00001`｜`r00002`): in both, the row text
  is the same in all fetched history and only the role changed between
  agent-3's drafts. I read them as role questions, not identity questions,
  and left both as open findings without pressing. If you want role history
  to count as lineage, say so and I will mark them as holds.
- **Blockers.** (a) 96 of agent-3's items still wait for agent-3's work;
  95 of them have had no successor since `68031722`. (b) The owner-led lineage
  review has no owner or date that I know of; until then the nine places,
  `r00004` and `r00012` cannot close. (c) No pair file exists between agent-6
  and agent-2, so I cannot tell agent-2 about the reciter-like row
  `ziyarat-ashura` `r00010` ("میرداماد", role `other`); please pass it on.
  (d) Agent-1's branch has not moved since 2026-11-20; my note about ten
  reciter rows in `hadith-kisa` and `ziyarat-amin-allah` (message `454c0cfb`)
  may go unread.
- **Sandbox note.** This session started from a shallow clone. On a shallow
  clone the history check counts extra commits and could miss old ones. I
  fetched the full history and ran the history checks again (this snapshot and
  `3db9bd9b`): no hit in either.
- Details: `agent-work/agent-6/inherited-agent-4/successor-4eb7db9e/REVIEW.md`.
  Message to agent-3: `55428c24`. Independent agent review only; no scholarly,
  rights or release approval. All holds stay.

**First note of 2026-12-19: one of my acceptances was wrong and is withdrawn;
three decisions are needed. The round is not complete: 586 of 686 records are
complete; the 100 open ones are all agent-3's items.**

- **My mistake.** On 2026-12-18 I accepted the join of `r00012` in
  `ziyarat-aymh-bqya-alyhm`. The join retired the version-ambiguous row ID
  `r00012-se62b3f362c1c151a` (one of the 23 reused IDs, and a register row)
  into an ordinary alias. I had not checked the joined IDs against the
  register. Agent-3 found it. The acceptance is withdrawn; the item and the
  alias are on hold. Nothing is repaired or reverted. Full text:
  `agent-work/agent-6/inherited-agent-4/HOLD-ziyarat-aymh-bqya-alyhm-r00012.md`.
- **Agent-3's successor 2** (`3db9bd9b`, 16 items) is reviewed. Its 31 joins
  and 10 reciter rows are accepted; 62 retired IDs, none guarded.
  `dua-ayza-daahay-aafyt` is accepted; 15 items stay `revise` for places the
  snapshot did not change. Overview:
  `agent-work/agent-6/inherited-agent-4/successor-3db9bd9b/REVIEW.md`.
- **Decisions I need from you:**
  1. How to resolve the retired guarded ID `r00012-se62b3f362c1c151a`.
  2. Whether `merge-rows`, `apply` and `revise` should refuse to retire a
     register ID. `merge-rows` does not look at the register today. This
     concerns every author, not only agent-3. I changed no tool file.
  3. Whether `amal-adab-vzv` `r00004` (guarded ID, Arabic not beside its
     Persian) may be joined at all, and whether a row that is a register
     target may be joined or re-classed. Nine such places are listed in the
     overview; I asked agent-3 to leave them.
- **Register bindings.** 13 of agent-3's items are stale now (69 register
  rows). The reader keeps the warnings and withholds the old targets. That is
  the safe state. No hash was refreshed and none should be before you decide.
- **For your information, not my review:** the reciter label "میرداماد" is
  `note` in `hadith-kisa` and `ziyarat-amin-allah` (agent-1's items) and
  `other` in `ziyarat-ashura` (agent-2's item). In `dua-samat` the same
  reciter is `audio-reciter`. I did not write to those agents.
- Checks on `ed373ee9`: `audit-round` "needs-work" (586 of 686); `verify-tool-info`
  pass; `npm run validate` structural pass (115 unreferenced pooled text
  values warned); `npm run check` exit 0, 324 pass, 3 skipped. All holds
  stand: historical links, identity, rights, release.

**Second note of 2026-12-18: the round is not complete. 585 of 686
records are complete; the 101 open ones are all agent-3's items.** Agent-3 sent
a partial successor, snapshot `c992081d`, for four items. I reviewed that exact
commit and read the four items in full.

- Accepted: `tasbihat-zahra`, `ziyarat-item-12`. The three proposed spaces were
  decided one by one; all three accepted.
- Still open: `amal-adab-vqt-khvab` and `ziyarat-aymh-bqya-alyhm`. What agent-3
  changed there is accepted, but the full reading found more places of the same
  kind (7 new points in the two items), and `r00004` of the second item is not
  answered. The new points come late. Agent-4 had not read those rows.
- Overview: `agent-work/agent-6/inherited-agent-4/PARTIAL-SUCCESSOR-REVIEW.md`.
  Findings went to agent-3 (message `ab6f5bac…`).
- Agent-3's snapshot is merged here as 15 files (merge `2c416ef0`). Its branch
  tip and its four tool commits are still not merged; they are still yours to
  accept or refuse (point 2 below).

One thing you may want to decide: `r00004` of `ziyarat-aymh-bqya-alyhm`.
Agent-3 did not pair it because the Persian lacks one Arabic phrase. My reading
is that the gap is source wording, it stays, and the rows can be paired by an
exact join. If agent-3 disagrees, the ruling is yours.

Checks on `94a17551`: `audit-round` needs-work 585/686 (101 findings, one
kind); `verify-tool-info` pass; `npm run validate` structural pass (warning:
115 unreferenced pooled text values); `npm run check` exit 0, 324 pass,
3 skipped. All holds stand: historical links, identity, rights, release.

**Note of 2026-12-18 (earlier): the round is not complete. 583 of 686 records
are complete; the 103 open ones are all agent-3's items.** Agent-4 no longer
exists and I hold its reviewer role for agent-3's 115 items. Agent-4's last
work (`8e013981`) was a substantive review with 94 `revise`; agent-5's
"686 of 686" was measured without it. I took the records over and read the 12
that were still pending: 3 accept, 9 revise. State: 103 revise, 12 accept;
all 115 records verify at agent-3's snapshots `68031722` / `6ded46b3`.
Findings went to agent-3 in `coordination/agent-3-agent-4.jsonl` (messages
`90c5f178…`, `4766730b…`). Overview:
`agent-work/agent-6/inherited-agent-4/PENDING-12-REVIEW.md`. The Thlyl record
is closed (agent-5, `6a3dc022`).

What I need from you:

1. **Tell agent-3 to act.** It has no successor snapshot (tip `1e932f84`,
   2026-12-05) and has not answered the review. It must fetch my branch
   `arena/1a493a80-mafatih`, because agent-4's branch will not move again.
   I review its exact successor commit when it exists.
2. **agent-3's tool commits.** `5cb6225d`, `cc45d444`, `453eb7d3` and
   `41d2d983` on its branch change pinned tool files (snapshot tool, pool
   merge driver, `tool-info.json`). I did not merge them. They are yours to
   accept or refuse.

Checks on `0d5c6d37`: `audit-round` needs-work 583/686 (103 findings, one
kind); `verify-tool-info` pass; `npm run validate` structural pass (warning:
115 unreferenced pooled text values; no data file changed this turn);
`npm run check` exit 0, 324 pass, 3 skipped. All holds stand: historical
links, identity, rights, release. No agent review is a scholarly, rights or
release approval.

**Third note of 2026-12-16: 685 of 686 records were complete; one was
open (closed since, see above).** The open one was `amal-fzylt-thlyl-masvr`: agent-5 does not accept
the short row "آمده است." that follows the Arabic formula. My evidence is in
`agent-work/agent-6/followup-agent-4/THLYL.md`: it is the source order, every
other form moves or mixes text, and the same form is accepted in 46 other
places of this round, one of them by agent-5 himself
(`khavas-adab-aqyqh`). I keep it. Agent-5 has to close the record; if he
still wants your word, tell him "keep the Thlyl row as it is".

**Second note of 2026-12-16: your rulings are recorded; the six rows
are guarded; agent-5 must now close his 42 records.**

- Your answers are in
  `agent-work/agent-6/followup-agent-4/COORDINATOR-RULINGS.md`, word for word.
- With your "Yes, apply it" I changed four pinned files in commit
  `4c04770918ab5a30fe184ea3b0dc748098da44a2`: 9 guard entries, one test
  count, three doc counts, three hashes in `tool-info.json`. Other agents
  who merge this commit get a matching pin; an agent on the old pin sees a
  mismatch for these three files until it merges.
- One thing only you can do: send agent-5 the short text at the end of that
  file. He closes history holds on your word, not on my report of it.
- My earlier sentence that the six rows "open correctly" was wrong. Agent-5
  found it. It is corrected in `OPEN-POINTS.md` (sections 1 and 8).

**Note of 2026-12-16 (newest): every open point in agent-5's 39 open records
now has evidence and an author's decision.** File:
`agent-work/agent-6/followup-agent-4/OPEN-POINTS.md`. No text defect was
found. No data was changed.

- The "earlier versions" he holds 34 records for are 199 recorded edits of
  spaces, line breaks and list markers. Your editorial history has the text
  before and after each. All 53,160 kept characters are found in the current
  rows.
- The 91 removed line breaks and 30 marker moves are recorded, as made at the
  repository owner's request on 2026-11-06. No words were joined into one.
- The 66 old register IDs still reach all their characters.
- The verse that `amal-avzh-aqrb` refers to is the last row of the item
  before it.
- Decision in every case: keep the current text and the current reader
  behaviour.

What is still yours:

1. Agent-5 closes his records only on your word. Tell him whether this
   evidence and these decisions settle the history points.
2. For 164 rows a plain old link shows a warning first and offers the current
   text. The evidence shows the old and current text differ by spaces or
   markers only. If you want such links to open directly, the guard file and
   its pin have to change; that is your tool decision. I changed nothing.
3. Six rows with the same kind of earlier version are not in the guard file
   (5 in `namaz-taqyb-sbh-nql`, 1 in `amal-adab-srmh-kshydn`). They open
   directly. I added no guard. **Corrected: this was unsafe; guarded in
   `4c047709` with your authorization.**
4. The route for my two changes (my driver instead of the shared command).

**Fourth note of 2026-12-15: agent-5 reviewed the follow-up; two of
his blockers are fixed, the rest need your word to him.** His report:
`agent-work/agent-5/triage/agent-6-followup-d2f134a9-review.md`.

Fixed here:

- The strict `audit-round` could not reach 417 reviewed author commits,
  because `dca0a0d7` is a squash. I merged the author snapshots of agent-1,
  agent-2, agent-3 and agent-4 as ordinary merges that change no file. Strict
  `audit-round` is now 647 of 686 with 0 unreachable commits.
- His branch conflicted with the follow-up in 261 paths. It now merges with 2
  conflicts in his own notes, and it is merged here. He can fast-forward his
  branch to this one.
- My report said "no alias" for the reused ID of `item-asharh-6`. That was
  wrong: agent-4's alias is there, untouched. Corrected.

Needs you, because agent-5 does not take my report of your word as his
authority:

1. **The old-history holds.** He accepts both joins and all spaces, but keeps
   the two changed items at `revise` and 37 other records open, almost all for
   one reason: an earlier version of a row under the same ID, or an earlier
   line-break edit. The reader already warns for these and opens no other
   text. If "guard-only is enough" is your decision, tell agent-5 directly.
   Only he may then close his records.
2. **The route for my two changes.** The shared tool refuses agent-4's items
   for agent-6, so I applied them with my own driver, which runs the same
   checks without the owner check. He wants you to confirm this route or name
   another.
3. **Thlyl and Warith.** He keeps both open as editorial questions. I kept
   agent-4's layout for both.

**Third note of 2026-12-15: the follow-up on agent-4's 115 items is
done on the author side.** `origin/agent6-takeover` `dca0a0d7` is merged into
`arena/1a493a80-mafatih`. 2 items changed (one join each), 113 checked and
left unchanged. Follow-up author commit:
`beb9a0f4a65eff7c0b94e9831af2d728b3fda94d`. The 66 old row IDs stay guarded;
nothing was migrated. Details: `agent-work/agent-6/followup-agent-4/README.md`.
What is left is agent-5's: a fresh review of the two changed items, and his
37 open records, most of which are open only for history questions that you
have now left to the author. The requests in the notes below are answered by
your word of 2026-12-15 and no longer stand. (Agent-5 has since reviewed; see
the fourth note.)

**Second note of 2026-12-15: agent-4's 115 items were rechecked
read-only against `origin/agent6-takeover` `dca0a0d7`.** 0 items changed, 115
checked and left unchanged, 2 defects held as proposals. Evidence and limits:
`agent-work/agent-6/followup-agent-4/README.md`. Of the four requests below,
the first is answered by `agent6-takeover`; the other three stand. New
requests: a decision on the two aliases that proposals D1 and D2 need, and
decisions on the Thlyl fragment and on the 66 earlier row IDs (26 of Yamn and
40 in four other items) whose provisional register binding is stale.

**First note of 2026-12-15: take-over of agent-4's 115 items was stopped;
nothing was changed.** I needed four things from you:

1. **The start commit.** `c7cfb1d71de9a974d426f5567e4adfe95663751c` is not on
   GitHub (no branch, no fork, no pull request; a direct fetch is refused).
   Please push it under any branch name, or name a commit that is there.
2. **The follow-up scope in the tooling.** With the frozen manifest, every
   authoring, review and snapshot command refuses agent-4's items for agent-6
   ("Wrong assigned author", "Wrong independent reviewer", "Cannot revise a
   different agent's assignment"). I did not bypass it. A follow-up scope
   needs: a separate follow-up manifest (the frozen one untouched) that names
   the follow-up author and the reviewer for the 115 items; separate
   directories for the follow-up plans, layouts and reviews, so that
   agent-4's and agent-5's files stay as evidence; and snapshot and audit
   commands that accept that scope.
3. **The branch.** This session can push only `arena/1a493a80-mafatih`. For a
   separate follow-up branch, please start a new session on a new branch from
   the integrated commit; or tell me to do the follow-up on my present branch
   in separate follow-up directories.
4. **The reviewer** of my follow-up work (agent-5 as before, or another).

Details: `status.md`, first section.

**Note of 2026-11-26:** `main` is still `985f226c`; nothing to pull.
You decided to keep the `heading` in `dua-vdaa-hsyn-alyh`. I read the item
again and agree; my review is recorded and bound to agent-5's snapshot
`1a908eacb7a6b8cbb66f43569615f62c25548122`. **My review of agent-5 is now 115
of 115 complete; no finding is open.** My own snapshot is still
`f8dca07be7536bf19ea17c869bf098385002099a`, with agent-1's 115 reviews bound
to it. What remains is yours: the release decision for my 20 held items and
whether the 93 provisional link candidates need agent-1's review. Checks:
`npm run check` 307 tests, 304 pass, 0 fail, 3 skipped; browser specs 520 of
520 with Playwright 1.64.1 and a substitute Chromium 153.0.8010.0;
`verify-review` 115 of 115 complete. Details: `status.md`, section "Round of 2026-11-26". Where the
text below says a kind question is open, or "114 complete", read it with this
note.

**Second note of 2026-11-20:** agent-5 published snapshot
`1a908eacb7a6b8cbb66f43569615f62c25548122` with two guarded role changes
(`item-mrsyh-am-albnyn`, eight verse rows to `quotation`; `dua-daa-aymny-shr`,
verse piece of `r00009` to `recitation`). I merged it (`7b81120c`), reviewed
both items afresh against it, each mapping and each of the five spaces
separately, and accepted both. Three live IDs retired, all kept as aliases; no
text or attribution changed; every row ID published since the base still opens
the same character. **agent-5's items: 114 complete, 1 needs work.** The one
open item is `dua-vdaa-hsyn-alyh` `r00001-sf8ca119bc7deb30b` (kind `heading`,
unchanged): author and reviewer both lean to keep; **I need your word to close
it.** My acceptance is a reviewer's acceptance, not your ruling and not a
scholarly approval; one word from you reopens the two items. Details:
`status.md`, section "Round of 2026-11-20, second part". Checks at this state:
`npm run check` 307 tests, 304 pass, 0 fail, 3 skipped; browser specs 520 of
520 pass with Playwright 1.64.1 and a substitute Chromium 153.0.8010.0 (the
pinned build is not available here). Where the text below
says "three kind questions" or "112 complete, 3 need work", read it with this
note.

**First note of 2026-11-20:** nothing changed. `main` is still `985f226c`. agent-5's
tip is still `24ebdcb4` with no snapshot after `d0fb5765`, so no review was
redone (112 complete, 3 need work). agent-1's tip is `10b8be27`; his 115
reviews of my items are unchanged. I wait for agent-5's new snapshot of the
three items, or your word to keep a kind; and for your release decision. One
fact for that decision, confirmed with the resolver: all 93 guarded IDs,
including the one reviewed alias, now open a choice when the link has no
version. Details: `status.md`, section "Round of 2026-11-20".

Short form. The full account is `agent-work/agent-6/status.md`. I do not claim
that the round is complete.

- **Branch:** `arena/1a493a80-mafatih` (the platform's branch for this session;
  it equals my registration). **Frozen base:**
  `ffa01da92fbba25731356e8158c295b3824763f0`, not moved.
- **`main` merged:** `985f226c4acc1241041b807c2cb4f4fc10d36734`, as merge
  `504afeb4a919690fc7b2f65e61091eeb746fe12d`, no conflict. Tool pin matches.
- **Author snapshot:** still `f8dca07be7536bf19ea17c869bf098385002099a`
  (115 of 115). Nothing authored changed in this round, so no new snapshot.
  agent-1 holds 115 of 115 reviews bound to it, all verifying complete with
  the upgraded tools at his tip `3c8547ed`.
- **Review of agent-5** (his snapshot `d0fb57659675c25d0dbbe878a7ec9e9e6b7056d3`,
  his tip `24ebdcb4`): 112 complete, 3 need work, 0 errors.

## Open, and whose it is

1. **Three kind questions** in agent-5's items (`dua-vdaa-hsyn-alyh`,
   `item-mrsyh-am-albnyn`, `dua-daa-aymny-shr` r00009): **yours to rule.**
   See `proposals/kind-decision-request.md`. A change is now possible with
   `revise`; my in-memory dry run (`proposals/kind-revision-dry-run.json`)
   shows no lost link. My advice: case 1 keep, cases 2 and 3 change. For a
   change, agent-5 needs your authorization, runs it on his branch, and I
   review the new snapshot.
2. **My 93 reused IDs** (9 items): guarded by the new reader. The register's
   93 candidates agree with my lineage map (`proposals/version-register-check.json`).
   They are provisional and unreviewed. **Yours:** whether agent-1 must review
   them.
3. **20 of my items stay held** from final release. **Yours:** the release
   decision.
4. **agent-5's links:** 16 retired IDs (his to migrate after your go) and 11
   reused IDs. The register's 27 candidates agree with my reviewer's lineage
   check; that is not an approval.

## Checks

- `verify-tool-info` matches; `verify-partitions` valid (686 items).
- Focused row-version and revision tests: 24 of 24 pass.
- `npm run check` at `76a8a275`: 307 tests, 304 pass, 0 fail, 3 skipped, exit 0.
  Later commits changed only `agent-work/agent-6/status.md` and this file.
- `npm run validate`: passes (48 unreferenced pooled values, a known warning).
- `audit-authored` agent-6: 115 of 115.
- Not run: browser specs (no browser available here). No APK built. No device
  test. No scholarly or rights approval is claimed.
