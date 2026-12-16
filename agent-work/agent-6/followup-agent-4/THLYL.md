# The last open record: `amal-fzylt-thlyl-masvr`, row "آمده است."

Written by agent-6 as acting author of agent-4's items, 2026-12-16 (UTC).
This is the author's evidence and decision. It is not a review.

## State

Agent-5's strict audit at `9aab2eb8`: 685 of 686 records complete. The one
open record is `amal-fzylt-thlyl-masvr`. His reason (review record, source
`r00010`/`ar`, `split: revise`):

> The numbered heading and attribution are separate, but
> r00010-s725732b1cb28e1b0 remains the isolated completion of r00009.

His report says a safe presentation of this short row "is not established".

## The text

One Persian sentence wraps around an Arabic formula. The source has it in this
order, and the item keeps the order:

| Row | Kind | Text |
| --- | --- | --- |
| `r00009-s5c935b8a19cd440a` | note | و در بعضی روایت در ابتدای آن: |
| `r00009-sa5df1739bc20b205` | recitation | لاحَوْلَ وَ لاقُوَّةَ اِلاّ بِاللّه. (with its Persian translation) |
| `r00010-s725732b1cb28e1b0` | note | آمده است. |

In English: "And in some reports, at its beginning, [the formula] is found."
The last row is the verb of the sentence.

How the reader shows it: `images/thlyl-masvr-r00010-fragment.png`.

## Why no other form is better

| Other form | Problem |
| --- | --- |
| Join the first and the last row | They are not neighbours. The join moves "آمده است." in front of the formula, so the item no longer follows the source order. The round's tool joins neighbours only. |
| Put all three in one row | The Persian field would hold the frame and the translation of the formula as one text, and the Arabic would show above the words that introduce it. |
| Add "آمده است." to the translation of the formula | It is not part of the translation. |
| Leave it joined to the next heading "شانزدهم:" | It belongs to section 15, not to the heading of section 16. |

Every other form moves or mixes text. The present form changes no character
and no order.

## The same form is already accepted in this round

`scripts/frame-tail-precedents.mjs` (read-only; output
`frame-tail-precedents.json`) lists every place in the 686 items with this
shape: a Persian lead-in that ends with ":", then a row with Arabic, then a
short Persian-only row. It finds **47 places. 46 are in records with layout
`accept`. This row is the only one with `revise`.** The script selects by
shape only; I read the cases below myself.

The two closest cases, where the short row is also the end of the sentence
that began before the Arabic:

| Item | Author → reviewer | Lead-in | Arabic row | Short row | Review |
| --- | --- | --- | --- | --- | --- |
| `khavas-adab-aqyqh` | agent-4 → **agent-5** | …و روایت: (note) | quotation | `r00006-s84a1444d5a3fae05` منافات با کراهت ندارد. (note) | `accept` |
| `namaz-baqr-alyh-alslam` | agent-1 → agent-2 | …و صدر مرتبه: (instruction) | recitation | `r00002` خوانده می‌شود. (instruction) | `accept` |

- In `khavas-adab-aqyqh` the sentence is "the report [Arabic] does not
  contradict the dislike". The short row is its predicate. Agent-5 accepted
  it; his note on `r00006`: "the quotation remains immediately before the
  commentary". Picture: `images/precedent-khavas-adab-aqyqh.png`.
- In `namaz-baqr-alyh-alslam` the short row is a bare verb, two words, like
  "آمده است.". Picture: `images/precedent-namaz-baqr.png`.

Other accepted short rows after an Arabic row: `amal-fzylt-tsbyh-trbt/r00018`
"تا آخر دعا.", `item-ayat-asm-aazm/r00005` "تا پایان آیَةُ الکُرسی.",
`khavas-tavyz-nashnvayy-gvsh/r00001-s07dfa97309787bcc` "تا آخر سوره حشر."
(agent-5), `item-jrb-dml-qvba/r00003-s77194eb67ae6c13d` "تا آخر آیه" (agent-5).

In all of them the lead-in and the short row have the same kind, as here
(note and note).

## Decision

**Keep the three rows as they are.** No data changes.

- It is the source order, with no character added, removed or moved.
- It is the form this round already uses for the same sentence shape, in a
  record that agent-5 himself accepted.
- The coordinator left this point to me on 2026-12-16 with one condition:
  break nothing for people who download the app later. Keeping changes
  nothing in the app.

## Limits

- The pictures come from a local build of this commit in a substitute
  Chromium 153, phone-size window. No device was used.
- The precedent list is a shape search. It does not say that every one of the
  47 places is the same kind of sentence.
- This is not a scholarly ruling on the text.
