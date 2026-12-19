// agent-6, acting reviewer for agent-3's items (agent-4 no longer exists). Builds findings.json for
// agent-3's successor 4 (exact snapshot 079d1102). Every successor-4 join is accepted: one U+0020
// between whole words, byte-identical to left + " " + right, no register target / guarded / reused ID
// touched (guard and register-target checks: 0). Pre-existing open findings from earlier rounds are
// carried forward; none is a successor-4 finding.
//   node agent-work/agent-6/inherited-agent-4/successor-079d1102/make-findings.mjs
import fs from 'node:fs';
import { exactQuotes, liveRows } from '../scripts/exact-quotes.mjs';
const BASE = 'ffa01da92fbba25731356e8158c295b3824763f0';
const RESULT = '079d11029e1810b985e0affdd74e7d708c4fce9c';
const GUARD = ' Neither earlier row ID is a register row, a register target or one of the 23 reused IDs, and neither has named more than one text in the fetched history of this item. Both are kept: a base row keeps its mapping, any other row becomes an alias.';
const WAIT = ' Leave this register-target place untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.';
const DEF = 'Read in full at this snapshot, Arabic and Persian. The cuts and the role fit the text. No successor-4 finding; pre-existing open findings below are carried forward.';
const space = (item, row, lang, at) => {
  const live = liveRows(item).rows.find(r => r.id === row);
  const t = (lang === 'ar' ? live.A : live.P);
  const cp = [...t];
  const left = cp.slice(0, at).join('').split(' ').slice(-2).join(' ');
  const right = cp.slice(at + 1).join('').split(' ').slice(0, 2).join(' ');
  return [`${row}/${lang}/${at}`, { decision: 'accept', note: `Accepted successor-4 space. One U+0020 between '${left}' and '${right}' at the place where two earlier rows were joined. Both sides are whole words; the earlier rows had no space at their ends, so without it the two words would run together. No other character changes.` }];
};
const items = {};
items['namaz-adab-mghrb-naflh'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00003 with r00004 in the Arabic field (one row mcc0c3f62050e137898b67b4d, ar-space at 89) and r00008 with r00009 in the Persian field (one row m7962b1a3e0c20f227d33dedc, fa-space at 35). Both joins are accepted: each is one U+0020 between whole words, byte-identical to left + right, and neither retired ID is guarded or a register target. The Arabic verse is now whole. The Persian rendering of that verse still spans r00003/fa and r00004/fa as separate rows (successor 4 joined Arabic only), so those two cuts remain open as carried-forward findings. This item has no register rows.`,
  spacing: Object.fromEntries([
    space('namaz-adab-mghrb-naflh','mcc0c3f62050e137898b67b4d','ar',89),
    space('namaz-adab-mghrb-naflh','m7962b1a3e0c20f227d33dedc','fa',35)
  ]),
  sources: {
    'r00003/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: the Arabic of r00003 ends with a comma and the second half plus the Persian of the whole verse are in r00004, so the Arabic of r00003 has no Persian beside it. Successor 4 joined the Arabic side (r00003/ar with r00004/ar into mcc0c3f62050e137898b67b4d, accepted); the Persian fields r00003/fa and r00004/fa remain separate rows, so the Persian-side rendering concern is unchanged. Guarded join candidate with r00004.${WAIT}` },
    'r00004/ar': { split: 'accept', kind: 'accept', note: `Answered by successor 4: r00004/ar begins the second half of the verse that starts in r00003; it is now joined with r00003/ar into mcc0c3f62050e137898b67b4d (accepted, ar-space at 89).${GUARD}` },
    'r00004/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: the Persian is the rendering of r00003 and r00004 together. Successor 4 joined Arabic only, so r00003/fa and r00004/fa remain separate Persian rows; unchanged.${WAIT}` },
    'r00008/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the last piece of r00008 stops inside the sentence and goes on in the first piece of r00009; they are now joined into m7962b1a3e0c20f227d33dedc (accepted, fa-space at 35).${GUARD}` },
    'r00009/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the first piece of r00009 is the rest of the sentence from r00008; they are now joined into m7962b1a3e0c20f227d33dedc (accepted, fa-space at 35).${GUARD}` }
  }
};
items['amal-aamal-stvn'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00002 with r00003 (one row m3e69d4d96131f83527cf68f5, ar-space at 711 and fa-space at 485) and r00013-s494d354cc1102a80 with r00014-s39757435c9b855a2 (one row me108889982f92f145e6d09b6, fa-space at 240). All three joins are accepted: each is one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. The phrases are now whole. Remaining open (carried forward): the cuts around r00007|r00008 and r00008|r00009, and the two Arabic/Persian pieces of r00009, are not successor-4 joins and stay as they were. Recorded history issue 0 is addressed (the earlier line-break join equals the present value; nothing to restore).`,
  spacing: Object.fromEntries([
    space('amal-aamal-stvn','m3e69d4d96131f83527cf68f5','ar',711),
    space('amal-aamal-stvn','m3e69d4d96131f83527cf68f5','fa',485),
    space('amal-aamal-stvn','me108889982f92f145e6d09b6','fa',240)
  ]),
  sources: {
    'r00007/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: the last phrase has its Persian at the start of r00008, not here. Guarded join candidate with r00008.${WAIT}` },
    'r00007/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: the Persian ends one phrase earlier than the Arabic.${WAIT}` },
    'r00008/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: r00008 ends and 'the name that completes the phrase' is the first piece of r00009. Guarded join candidate.${WAIT}` },
    'r00008/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: r00008 begins with the Persian of the last phrase of r00007 and goes on in r00009.${WAIT}` },
    'r00009/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: two Arabic pieces with the instruction between them; neither has its Persian beside it. Keep the instruction between the pairs.${WAIT}` },
    'r00009/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: two Persian pieces, each the rendering of one Arabic piece of r00009, but standing after both. See r00009/ar.${WAIT}` }
  },
  issues: { '0': { decision: 'addressed', note: 'Read the recorded history for this field: the earlier value had one line break before the closing comma, and the recorded join without a space equals the present value. Nothing to restore. The field is now in the joined row m5c117d9274d874d73e2e0b76 and ends with the comma.' } }
};
items['amal-aamal-mkhsvsh-byst'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00007 with r00008-s5dc11d00b5bdd07d (one row m8f7f89e42b5cafb4db1f66e3, fa-space at 8) and r00017-se97ba6c9973cf459 with r00018 (one row mb56b2850c93f990d89287d13, fa-space at 120). Both joins are accepted: each is one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. The pre-existing spacing m2d19cfe0997744bd045a11e7/fa@114 (r00016-s2548cdc989d420da with r00017-sd9f5d555ff18014b) is unchanged from successor 3 and stays accepted. Remaining open register targets (carried forward, untouched): the role of the first piece of r00001 and the join r00001|r00002, and the Persian instruction at the start of the Arabic of r00012. These are not successor-4 findings.`,
  spacing: Object.fromEntries([
    space('amal-aamal-mkhsvsh-byst','m2d19cfe0997744bd045a11e7','fa',114),
    space('amal-aamal-mkhsvsh-byst','m8f7f89e42b5cafb4db1f66e3','fa',8),
    space('amal-aamal-mkhsvsh-byst','mb56b2850c93f990d89287d13','fa',120)
  ]),
  sources: {
    'r00001/fa': { split: 'revise', kind: 'revise', note: `Carried forward from 4eb7db9e: the first piece is an explanation of the night and its acts, not text to recite; it is classed recitation and should be a note. Two rows of r00001 are candidate targets of the provisional register for older links. A join or a role change retires that ID. Today this breaks no link, because the register binding of this item is stale and the reader withholds these targets. Leave this row untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.${WAIT} Cut: the last piece stops inside the sentence; it goes on in the first piece of r00002. Guarded join candidate.` },
    'r00012/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 4eb7db9e: the field begins with a Persian instruction and then the Arabic prayer; there is no cut, so the instruction is shown inside the Arabic recitation. Register target: leave untouched until the owner-led lineage review.${WAIT}` },
    'r00017/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the last piece goes on in the first piece of r00018; they are now joined into mb56b2850c93f990d89287d13 (accepted, fa-space at 120).${GUARD}` },
    'r00018/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the rest of the sentence from the last piece of r00017; they are now joined into mb56b2850c93f990d89287d13 (accepted, fa-space at 120).${GUARD}` }
  }
};
items['amal-aamal-jmah-2'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00014 with r00015-s8695625c7b76cc7b (one row mb091230e62a4139254bc6ddc, fa-space at 93), r00018-s0feb268debea3141 with r00019 (one row m7f4913f9b557bae05f2017a1, fa-space at 33), and r00022 with r00023-sd5800838fcca19fa (one row mb20b5362d0fe294caea3aba6, fa-space at 13). All three joins are accepted: each is one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. The pre-existing spacing m222b4120a91a1c3fd2815b23/fa@44 (r00016-s1b2c3defad3ec65b with r00017-sd9f5d555ff18014b) is unchanged from successor 3 and stays accepted. Remaining open register targets (carried forward, untouched): the join r00006|r00007, the role of r00009, and the join r00015|r00016; plus the free cuts in r00009/r00010 and the Persian at the head of the Arabic of r00004. These are not successor-4 findings.`,
  spacing: Object.fromEntries([
    space('amal-aamal-jmah-2','m222b4120a91a1c3fd2815b23','fa',44),
    space('amal-aamal-jmah-2','mb091230e62a4139254bc6ddc','fa',93),
    space('amal-aamal-jmah-2','m7f4913f9b557bae05f2017a1','fa',33),
    space('amal-aamal-jmah-2','mb20b5362d0fe294caea3aba6','fa',13)
  ]),
  sources: {
    'r00003/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 4eb7db9e: the last piece stops inside the sentence; its end is at the head of the Arabic field of r00004. See r00004/ar. The first cut is good.${WAIT}` },
    'r00004/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 4eb7db9e: the field begins with Persian words and then the Arabic prayer; there is no cut, so these words are shown inside the Arabic recitation. Register target: leave untouched until the owner-led lineage review.${WAIT}` },
    'r00006/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 4eb7db9e: the last piece goes on in the first piece of r00007. Guarded join candidate. Row r00006-saa9b9be4b3d5606d is a candidate target of the provisional register for older links. Leave this row untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.${WAIT}` },
    'r00007/ar': { split: 'revise', kind: 'accept', note: `Carried forward from 4eb7db9e: this Persian instruction is the rest of the sentence from r00006. Row r00007-s437311542faefd68 is a candidate target of the provisional register for older links. Leave this row untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.${WAIT}` },
    'r00009/fa': { split: 'revise', kind: 'revise', note: `Carried forward from 4eb7db9e: the second piece is shown in the Arabic column as recitation though it begins with Persian words; make one Persian note of these three pieces. None of them is guarded or a register target.` },
    'r00010/fa': { split: 'revise', kind: 'revise', note: `Carried forward from 4eb7db9e: the cut between the third and the fourth piece is inside a quotation; move this cut to after the closing bracket. None of these rows is guarded or a register target.` },
    'r00014/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: ends mid-sentence and the sentence goes on in the first piece of r00015; they are now joined into mb091230e62a4139254bc6ddc (accepted, fa-space at 93).${GUARD}` },
    'r00018/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the last piece stops inside the verb; the rest is r00019; they are now joined into m7f4913f9b557bae05f2017a1 (accepted, fa-space at 33).${GUARD}` },
    'r00022/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: three words of a sentence that goes on in the first piece of r00023; they are now joined into mb20b5362d0fe294caea3aba6 (accepted, fa-space at 13).${GUARD}` },
    'r00023/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the rest of the sentence from r00022; they are now joined into mb20b5362d0fe294caea3aba6 (accepted, fa-space at 13).${GUARD}` }
  }
};
items['amal-syghh-astghfar-fzylt'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00005 with r00006-s6b2b0ff07b4b8ae2 (one row m3394e6267d1b2258cd2e893c, fa-space at 8). The join is accepted: one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. The pre-existing spacing mcc1be62f7975ae834d82d076/fa@499 (r00008-sb0e122eb6ec43e0e with r00009-sace04f5552303cc5) is unchanged from successor 3 and stays accepted. Remaining open register target (carried forward, untouched): the role of the first piece of r00002 (Persian narration classed recitation). This is not a successor-4 finding.`,
  spacing: Object.fromEntries([
    space('amal-syghh-astghfar-fzylt','mcc1be62f7975ae834d82d076','fa',499),
    space('amal-syghh-astghfar-fzylt','m3394e6267d1b2258cd2e893c','fa',8)
  ]),
  sources: {
    'r00002/ar': { split: 'accept', kind: 'revise', note: `Carried forward from 4eb7db9e: the first piece is Persian narration classed recitation; it should be a note. Row r00002-s4c6603f0a72e2255 is a candidate target of the provisional register for older links. Leave this row untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.${WAIT}` },
    'r00005/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the start of a sentence; the rest is the first piece of r00006; they are now joined into m3394e6267d1b2258cd2e893c (accepted, fa-space at 8).${GUARD}` },
    'r00006/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the end of the sentence from r00005; they are now joined into m3394e6267d1b2258cd2e893c (accepted, fa-space at 8).${GUARD}` }
  }
};
items['dua-hsyn-alyh-alslam'] = { decision: 'revise', default: DEF,
  layout: `Successor 4 joins r00016-s172712fee122023f with r00017 (one row m02f486d96274da00330f0b6d, ar-space at 14). The join is accepted: one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. The opening words now stand with their Persian beside them. Remaining open (carried forward): the Persian-in-Arabic of r00011/ar, the join r00001|r00002 (a register target), and several cuts that successor 4 did not touch. These are not successor-4 findings.`,
  spacing: Object.fromEntries([
    space('dua-hsyn-alyh-alslam','m02f486d96274da00330f0b6d','ar',14)
  ]),
  sources: {
    'r00001/fa': { split: 'revise', kind: 'accept', note: `Carried forward from 3db9bd9b: this Persian piece is the rendering of the start of the prayer; it stops inside the phrase and goes on in the Persian of r00002. Guarded join candidate. Row r00001-s633a7c61dc1b47ae is a candidate target of the provisional register for older links. Leave this row untouched: the coordinator recommends no change to the register-target places until an owner-led lineage review.${WAIT}` },
    'r00011/ar': { split: 'revise', kind: 'revise', note: `Carried forward from 3db9bd9b: the Arabic field holds Persian words that are the end of the report in r00010; they are shown in the Arabic column as recitation. Show them in the Persian column as a note, and join them to r00010.` },
    'r00016/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the last piece is the first two words of the prayer of r00017; they are now joined into m02f486d96274da00330f0b6d (accepted, ar-space at 14).${GUARD}` },
    'r00017/ar': { split: 'accept', kind: 'accept', note: `Answered by successor 4: begins with the end of the phrase from r00016; they are now joined into m02f486d96274da00330f0b6d (accepted, ar-space at 14).${GUARD}` }
  }
};
items['sahifa-pnjshnbh'] = { decision: 'accept', default: DEF,
  layout: `Successor 4 joins r00004-s97745e24b1ee5388 with r00005 (one row m3a36b4c22601d86ca2b400ad, ar-space at 196 and fa-space at 160). Both joins are accepted: each is one U+0020 between whole words, byte-identical to left + right, and no retired ID is guarded or a register target. All of this item's open findings were the cuts r00004|r00005 in Arabic and Persian, and both are now answered. This item has no register rows and no reused ID.`,
  spacing: Object.fromEntries([
    space('sahifa-pnjshnbh','m3a36b4c22601d86ca2b400ad','ar',196),
    space('sahifa-pnjshnbh','m3a36b4c22601d86ca2b400ad','fa',160)
  ]),
  sources: {
    'r00004/ar': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the second piece ends and the word that completes it begins r00005; they are now joined into m3a36b4c22601d86ca2b400ad (accepted, ar-space at 196).${GUARD}` },
    'r00004/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: the second piece ends and goes on in r00005; they are now joined into m3a36b4c22601d86ca2b400ad (accepted, fa-space at 160).${GUARD}` },
    'r00005/ar': { split: 'accept', kind: 'accept', note: `Answered by successor 4: begins with the end of the phrase from r00004; joined into m3a36b4c22601d86ca2b400ad (accepted, ar-space at 196).${GUARD}` },
    'r00005/fa': { split: 'accept', kind: 'accept', note: `Answered by successor 4: begins with the end of the phrase from r00004; joined into m3a36b4c22601d86ca2b400ad (accepted, fa-space at 160).${GUARD}` }
  }
};
exactQuotes(items);
const out = { note: 'Review by agent-6, acting for agent-4, of agent-3\'s successor 4: exact snapshot 079d11029e1810b985e0affdd74e7d708c4fce9c (parent 4eb7db9e1f69176aced10be4ab0d24829931617c). Seven changed items: twelve accepted joins and their inserted spaces (14 spacing targets), decided one by one; pnjshnbh is now accept, the other six stay revise for pre-existing register targets and cuts that successor 4 did not change. Every retired row ID was checked against the provisional register, its targets, the 23 reused IDs and the fetched history of its item: 24 retired IDs, 0 guarded, 0 version-ambiguous; 43 guarded or target rows, 0 retired or changed. Independent agent assessment only; no scholarly, translation, rights or release approval.', base: BASE, result: RESULT, items };
fs.writeFileSync(new URL('./findings.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(Object.entries(items).map(([k, v]) => `${k}: ${v.decision}; sources ${Object.keys(v.sources||{}).length}; spaces ${Object.keys(v.spacing||{}).length}; issues ${Object.keys(v.issues||{}).length}`).join('\n'));
