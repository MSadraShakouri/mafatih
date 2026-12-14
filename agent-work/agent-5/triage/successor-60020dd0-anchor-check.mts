/** Exercise prior-row boundary redirects. Run: node --import tsx agent-work/agent-5/triage/successor-60020dd0-anchor-check.mts */
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { resolveLegacyRowAnchor } from '../../../web/row-split-anchor.js';
const r=JSON.parse(readFileSync('data/row-splits/khavas-tshya-jnazh.json','utf8'));
for(const [offset,expected] of [
  [29,{row:'r00001-s6f71aa5e00836a8a',language:'fa',offset:29}],
  [30,{row:'r00001-s7f0b27b541607276',language:'ar',offset:0}],
  [126,{row:'r00001-s7f0b27b541607276',language:'ar',offset:96}],
  [127,{row:'r00001-s7f0b27b541607276',language:'ar',offset:97}],
] as const){
  const actual=resolveLegacyRowAnchor([...r.rows,...r.aliases],{row:'r00001-sb90a9e6ffe370c05',language:'fa',offset});
  assert.deepEqual(actual,expected); console.log(offset,actual);
}
const p=JSON.parse(readFileSync('data/row-splits/amal-aamal-nv-ayd.json','utf8'));
for(const [row,offset,expected] of [
  ['r00002-sd1f866a67bc32284',62,62], ['r00002-sef3bacf3195b44eb',0,63], ['r00002-sef3bacf3195b44eb',35,98],
] as const){
  const actual=resolveLegacyRowAnchor([...p.rows,...p.aliases],{row,language:'fa',offset});
  assert.deepEqual(actual,{row:'m6aaca0d7fd1c87c96959cd91',language:'fa',offset:expected}); console.log(row,offset,actual);
}
