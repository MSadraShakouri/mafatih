#!/usr/bin/env python3
"""Check the predecessor's source and alias mappings against this successor.

Run at the merged 60020dd0 successor or a descendant containing its two items.
This validates source characters, coverage and target offsets, not the meaning
of source versions predating the predecessor, the existence of URLs, or rights.
"""
import glob
import json
import subprocess

parent = 'fd04ff5ca4f3930440e284b8c5d5d02c66e7cb89'
items = ['amal-aamal-nv-ayd', 'khavas-tshya-jnazh']
pool = {k: v for f in glob.glob('data/texts/*.json') for k, v in json.load(open(f)).items()}
errors = []
counts = {'identities': 0, 'fields': 0, 'codepoints': 0}
for item in items:
    before = json.loads(subprocess.check_output(['git', 'show', f'{parent}:data/row-splits/{item}.json']))
    after = json.load(open(f'data/row-splits/{item}.json'))
    rows = {r['id']: r for r in json.load(open(f'data/items/{item}.json'))['rows']}
    entries = {e['original']['id']: e for e in after['rows'] + after.get('aliases', [])}
    for entry in before['rows'] + before.get('aliases', []):
        identity = entry['original']['id']; counts['identities'] += 1
        result = entries.get(identity)
        if not result or result['original'] != entry['original']:
            errors.append(f'{item}/{identity}: missing or changed original'); continue
        for lang in ('ar', 'fa'):
            ref = entry['original'].get(lang)
            if not ref: continue
            value = pool[ref]; pos = 0
            counts['fields'] += 1; counts['codepoints'] += len(value)
            for seg in result[lang]:
                target = rows.get(seg['row']); target_ref = target.get(seg['language']) if target else None
                start, end, dest = seg['start'], seg['end'], seg.get('target_start', 0)
                if start != pos or end <= start or not target_ref or value[start:end] != pool[target_ref][dest:dest + end - start]:
                    errors.append(f'{item}/{identity}/{lang}: bad segment {seg}')
                pos = end
            if pos != len(value): errors.append(f'{item}/{identity}/{lang}: incomplete {pos}/{len(value)}')
print(json.dumps({**counts, 'errors': errors}, ensure_ascii=False, indent=2))
if errors: raise SystemExit(1)
