#!/usr/bin/env python3
"""Read-only independent review of Agent 6's exact two-item follow-up.

Run from any checkout containing the specified Git objects. Compares *every*
predecessor live field and recorded mapping/alias against the exact successor,
checks frozen source coverage and all destination code points, and checks the
113 unchanged items' referenced pooled text. Does not adjudicate older reused
IDs, authorize aliases, or check actual user links.
"""
import hashlib
import json
import subprocess

BEFORE = '60020dd01230d886e713b2c0c886bc8e42403e0a'
AFTER = 'beb9a0f4a65eff7c0b94e9831af2d728b3fda94d'
BASE = 'ffa01da92fbba25731356e8158c295b3824763f0'
CHANGED = {'item-asharh-6', 'ziyarat-amamyn-askryyn-alyhma'}
cache = {}
def obj(commit, path):
    key = commit, path
    if key not in cache:
        cache[key] = json.loads(subprocess.check_output(['git', 'show', f'{commit}:{path}'], stderr=subprocess.DEVNULL))
    return cache[key]
def text(commit, ref):
    if not ref:
        return None
    value = obj(commit, f'data/texts/{ref[1:3]}.json')[ref]
    assert 't' + hashlib.sha256(value.encode()).hexdigest()[:24] == ref, ref
    return value

def item(commit, name):
    return obj(commit, f'data/items/{name}.json')
def record(commit, name):
    return obj(commit, f'data/row-splits/{name}.json')

counts = dict(unchanged_items=0, unchanged_fields=0, unchanged_codepoints=0,
              predecessor_live_rows=0, predecessor_live_fields=0, predecessor_live_points=0,
              predecessor_identities=0, predecessor_identity_fields=0, predecessor_identity_points=0,
              frozen_fields=0, frozen_points=0, destination_points=0, spaces=0)
errors = []
def check_identity(name, identity, old_values, entries, rows):
    new = rows.get(identity)
    mapping = entries.get(identity)
    for lang, value in old_values.items():
        if value is None:
            continue
        if new and text(AFTER, new.get(lang)) == value:
            continue
        if not mapping or text(AFTER, mapping['original'].get(lang)) != value:
            errors.append(f'{name}/{identity}/{lang}: missing/changed original'); continue
        pos = 0
        for s in mapping[lang]:
            r = rows.get(s['row']); target = text(AFTER, r.get(s['language'])) if r else None
            start, end, offset = s['start'], s['end'], s.get('target_start', 0)
            if start != pos or end <= start or target is None or value[start:end] != target[offset:offset+end-start]:
                errors.append(f'{name}/{identity}/{lang}: incorrect mapping {s}')
            pos = end
        if pos != len(value): errors.append(f'{name}/{identity}/{lang}: coverage {pos}/{len(value)}')

manifest = obj(AFTER, 'docs/split-assignments/assignments.json')
names = [x['item'] for g in manifest['groups'] if g['agent'] == 'agent-4' for x in g['items']]
assert len(names) == 115
for name in names:
    if name not in CHANGED:
        for prefix in ('data/items', 'data/row-splits', 'agent-work/agent-4/plans', 'agent-work/agent-4/layouts'):
            if obj(BEFORE, f'{prefix}/{name}.json') != obj(AFTER, f'{prefix}/{name}.json'):
                errors.append(f'{name}: unexpected change in {prefix}')
        for row in item(BEFORE, name)['rows']:
            for lang in ('ar', 'fa'):
                ref = row.get(lang)
                if ref:
                    a, b = text(BEFORE, ref), text(AFTER, ref)
                    counts['unchanged_fields'] += 1; counts['unchanged_codepoints'] += len(a)
                    if a != b: errors.append(f'{name}/{row["id"]}/{lang}: pool value differs')
        counts['unchanged_items'] += 1
        continue
    old = item(BEFORE, name)['rows']
    new = {r['id']: r for r in item(AFTER, name)['rows']}
    before, after = record(BEFORE, name), record(AFTER, name)
    entries = {e['original']['id']: e for e in after['rows'] + after.get('aliases', [])}
    for row in old:
        counts['predecessor_live_rows'] += 1
        values = {l: text(BEFORE, row.get(l)) for l in ('ar', 'fa')}
        for v in values.values():
            if v is not None:
                counts['predecessor_live_fields'] += 1; counts['predecessor_live_points'] += len(v)
        check_identity(name, row['id'], values, entries, new)
    for e in before['rows'] + before.get('aliases', []):
        identity = e['original']['id']; counts['predecessor_identities'] += 1
        current = entries.get(identity)
        if not current or current['original'] != e['original']:
            errors.append(f'{name}/{identity}: predecessor original changed'); continue
        values = {l: text(BEFORE, e['original'].get(l)) for l in ('ar', 'fa')}
        for v in values.values():
            if v is not None:
                counts['predecessor_identity_fields'] += 1; counts['predecessor_identity_points'] += len(v)
        check_identity(name, identity, values, entries, new)
    # Compare each frozen source character with its exact destination and also
    # mark destinations to catch unaccounted, overlapped or invented content.
    marks = {(r['id'], l): [0] * len(text(AFTER, r.get(l)) or '') for r in new.values() for l in ('ar', 'fa')}
    base_rows = {r['id']: r for r in item(BASE, name)['rows']}
    for e in after['rows']:
        srcrow = base_rows[e['original']['id']]
        for lang in ('ar', 'fa'):
            ref = srcrow.get(lang)
            if not ref: continue
            value = text(BASE, ref); counts['frozen_fields'] += 1; counts['frozen_points'] += len(value)
            pos = 0
            for s in e[lang]:
                start, end, offset = s['start'], s['end'], s.get('target_start', 0)
                r = new[s['row']]; target = text(AFTER, r.get(s['language']))
                if start != pos or end <= start or target is None or value[start:end] != target[offset:offset+end-start]:
                    errors.append(f'{name}/{srcrow["id"]}/{lang}: frozen source mismatch')
                for p in range(offset, offset+end-start): marks[(s['row'], s['language'])][p] += 1
                pos = end
            if pos != len(value): errors.append(f'{name}/{srcrow["id"]}/{lang}: incomplete frozen source')
    for space in after.get('insertions', []):
        r = new[space['row']]; p = space['target_start']; target = text(AFTER, r[space['language']])
        if space['value'] != ' ' or target[p] != ' ': errors.append(f'{name}: bad insertion')
        marks[(space['row'], space['language'])][p] += 1; counts['spaces'] += 1
    for (row, lang), m in marks.items():
        counts['destination_points'] += len(m)
        if any(n != 1 for n in m): errors.append(f'{name}/{row}/{lang}: unmatched/overlapping destination')
print(json.dumps({**counts, 'errors': errors}, indent=2))
if errors: raise SystemExit(1)
