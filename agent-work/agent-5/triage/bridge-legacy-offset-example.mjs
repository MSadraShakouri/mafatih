// Read-only reproduction of one already-reported historical offset hold.
// Run: node --import tsx agent-work/agent-5/triage/bridge-legacy-offset-example.mjs
// This checks behavior; it neither installs a guard nor authorizes a mapping.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveVersionedRowAnchor } from '../../../web/row-split-anchor.ts';

const item = 'amal-aamal-arfh-2';
const row = 'r00008';
const language = 'ar';
const oldOffset = 128;
const oldSnapshot = '0b7c11083dfc10ca0cfc8fc11cc21e2298e5fad6';
const oldRef = 't75cfa7c7f2f80debe2a3c5af';
const currentRef = 'tafdf74bd5be82b7c2765064e';
const read = path => JSON.parse(fs.readFileSync(path, 'utf8'));
const oldText = Array.from(read(`data/texts/${oldRef.slice(1, 3)}.json`)[oldRef]);
const currentText = Array.from(read(`data/texts/${currentRef.slice(1, 3)}.json`)[currentRef]);
assert.equal(oldText[127], ' ');
assert.deepEqual(oldText.slice(0, 127), currentText.slice(0, 127));
assert.deepEqual(oldText.slice(128), currentText.slice(127));
const record = read(`data/row-splits/${item}.json`);
const redirects = [...record.rows, ...record.aliases];
assert.equal(redirects.find(r => r.original.id === row)?.original[language], currentRef);
const register = read('docs/split-assignments/row-version-findings.json');
assert.equal(register.items[item]?.rows.some(r => r.id === row) ?? false, false);
const result = resolveVersionedRowAnchor(redirects, [], { row, language, offset: oldOffset }, undefined, false);
const currentPosition = resolveVersionedRowAnchor(redirects, [], { row, language, offset: 127 }, undefined, false);
const versioned = resolveVersionedRowAnchor(redirects, [], {
  row, language, offset: oldOffset, version: oldSnapshot,
}, undefined, false);
assert.equal(result.status, 'resolved');
assert.equal(currentPosition.status, 'resolved');
assert.equal(versioned.status, 'unknown-version');
assert.deepEqual(result.anchor, { row: 'm7553b0a83167f086e7dc763c', language, offset: 128 });
assert.deepEqual(currentPosition.anchor, { row: 'm7553b0a83167f086e7dc763c', language, offset: 127 });
console.log(JSON.stringify({ item, row, language, oldSnapshot, oldOffset,
  oldTextRef: oldRef, currentTextRef: currentRef, currentPosition: currentPosition.anchor,
  unversionedLegacyResult: result.anchor, explicitOldSnapshotStatus: versioned.status }, null, 2));
