#!/usr/bin/env python3
"""Read-only 91cde185-to-fd04ff5c live-row preservation check (not old-version adjudication).

Usage: python3 agent-work/agent-5/triage/successor-lineage-check.py
Requires the two full commits locally; extracts their data into a temporary directory.
For every live bridge row in the nine items whose author files changed, check each
source-language code point either remains in the same live row or is routed by
its explicit original/alias mapping into equal target code points. This is not
proof of semantic boundaries, external links, rights, or pre-bridge versions.
"""
import json
import subprocess
import tarfile
import tempfile
from pathlib import Path

BRIDGE = '91cde18566e57345223bc9a9c82bc0d0cd57a213'
SUCCESSOR = 'fd04ff5ca4f3930440e284b8c5d5d02c66e7cb89'
changed = subprocess.check_output(['git', 'diff', '--name-only', BRIDGE, SUCCESSOR, '--', 'agent-work/agent-4/plans', 'agent-work/agent-4/layouts', 'data/items', 'data/row-splits'], text=True).splitlines()
items = sorted({Path(p).stem for p in changed if p.endswith('.json')})
if len(items) != 9:
    raise SystemExit(f'Expected 9 changed item IDs, got {len(items)}')

def extract(commit, dest):
    archive = subprocess.check_output(['git', 'archive', commit, 'data/items', 'data/row-splits', 'data/texts'])
    import io
    with tarfile.open(fileobj=io.BytesIO(archive)) as tar:
        for member in tar.getmembers():
            parts = Path(member.name).parts
            if not parts or member.name.startswith('/') or '..' in parts or not (member.isdir() or member.isfile()):
                raise ValueError(f'Unsafe archive entry: {member.name}')
        tar.extractall(dest)

def read(root, path):
    return json.loads((root / path).read_text())

def pool(root):
    return {key: value for path in (root / 'data/texts').glob('*.json') for key, value in json.loads(path.read_text()).items()}

with tempfile.TemporaryDirectory() as tmp:
    a, b = Path(tmp) / 'bridge', Path(tmp) / 'successor'
    a.mkdir(); b.mkdir(); extract(BRIDGE, a); extract(SUCCESSOR, b)
    old_pool, new_pool = pool(a), pool(b)
    counts = {'items': 0, 'live_rows': 0, 'fields': 0, 'codepoints': 0}
    errors = []
    for item in items:
        old = read(a, f'data/items/{item}.json')['rows']
        new = {r['id']: r for r in read(b, f'data/items/{item}.json')['rows']}
        record = read(b, f'data/row-splits/{item}.json')
        maps = {r['original']['id']: r for r in record['rows'] + record.get('aliases', [])}
        counts['items'] += 1
        for row in old:
            counts['live_rows'] += 1
            for lang in ('ar', 'fa'):
                ref = row.get(lang)
                if not ref:
                    continue
                value = old_pool[ref]
                counts['fields'] += 1; counts['codepoints'] += len(value)
                direct = new.get(row['id'])
                if direct and direct.get(lang) and new_pool[direct[lang]] == value:
                    continue
                mapping = maps.get(row['id'])
                if not mapping or mapping['original'].get(lang) != ref:
                    errors.append(f'{item}/{row["id"]}/{lang}: missing source mapping'); continue
                cursor = 0
                for segment in mapping[lang]:
                    target = new.get(segment['row'])
                    target_ref = target and target.get(segment['language'])
                    start, end, dest = segment['start'], segment['end'], segment.get('target_start', 0)
                    if start != cursor or end <= start or not target_ref or value[start:end] != new_pool[target_ref][dest:dest + end - start]:
                        errors.append(f'{item}/{row["id"]}/{lang}: invalid segment {segment}')
                    cursor = end
                if cursor != len(value):
                    errors.append(f'{item}/{row["id"]}/{lang}: incomplete coverage {cursor}/{len(value)}')
    print(json.dumps({**counts, 'errors': errors}, ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit(1)
