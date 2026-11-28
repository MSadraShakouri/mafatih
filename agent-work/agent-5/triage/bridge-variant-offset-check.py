#!/usr/bin/env python3
"""Read-only diff of already-reported historical variants and bridge source refs.

Run from the repo root on the bridge corpus; emits JSON on stdout. Differences
are one textual alignment, not lineage evidence, an alias, or migration approval.
Offsets count Unicode code points. The script does not modify any input.
"""
import collections
import difflib
import glob
import json

with open('agent-work/agent-5/triage/bridge-historical-variants.json', encoding='utf8') as f:
    history = json.load(f)
with open('docs/split-assignments/row-version-findings.json', encoding='utf8') as f:
    guard = json.load(f)['items']
pool = {}
for filename in glob.glob('data/texts/*.json'):
    with open(filename, encoding='utf8') as f:
        pool.update(json.load(f))
results = []
for item, entries in history['items'].items():
    with open(f'data/items/{item}.json', encoding='utf8') as f:
        current = json.load(f)
    with open(f'data/row-splits/{item}.json', encoding='utf8') as f:
        mapping = json.load(f)
    live = {row['id']: row for row in current['rows']}
    originals = {row['original']['id']: row['original']
                 for row in mapping.get('rows', []) + mapping.get('aliases', [])}
    guarded_ids = {row['id'] for row in guard.get(item, {}).get('rows', [])}
    for entry in entries:
        row, language = entry['row'], entry['language']
        old_ref = entry['observed_text_ref']
        current_ref = originals.get(row, live.get(row, {})).get(language)
        if old_ref not in pool or current_ref not in pool:
            raise ValueError(f'{item}/{row}/{language}: source reference unavailable')
        old, new = pool[old_ref], pool[current_ref]
        operations = []
        for kind, old_start, old_end, new_start, new_end in difflib.SequenceMatcher(
                None, old, new, autojunk=False).get_opcodes():
            if kind == 'equal':
                continue
            operations.append({
                'operation': kind,
                'old_start': old_start, 'old_end': old_end,
                'current_start': new_start, 'current_end': new_end,
                'old_codepoints': [f'U+{ord(c):04X}' for c in old[old_start:old_end]],
                'current_codepoints': [f'U+{ord(c):04X}' for c in new[new_start:new_end]],
            })
        changed = {point for op in operations
                   for point in op['old_codepoints'] + op['current_codepoints']}
        if not operations or not changed <= {'U+000A', 'U+0020', 'U+002A', 'U+002D'}:
            raise ValueError(f'{item}/{row}/{language}: unexpected change; inspect independently')
        classification = 'list-marker' if changed & {'U+002A', 'U+002D'} else 'whitespace'
        results.append({
            'item': item, 'row': row, 'language': language,
            'observed_commit': entry['observed_commit'],
            'observed_text_ref': old_ref, 'current_original_ref': current_ref,
            'old_length': len(old), 'current_length': len(new),
            'registered_guard_for_row': row in guarded_ids,
            'classification': classification, 'changes': operations,
        })
summary = {
    'observations': len(results),
    'items': len({row['item'] for row in results}),
    'distinct_item_rows': len({(row['item'], row['row']) for row in results}),
    'distinct_item_row_fields': len({(row['item'], row['row'], row['language']) for row in results}),
    'registered_guard_observations': sum(row['registered_guard_for_row'] for row in results),
    'classifications': dict(collections.Counter(row['classification'] for row in results)),
}
print(json.dumps({
    'format_version': 1,
    'scope': 'Read-only text alignment for previously reported bridge historical-variant observations. Offsets are Unicode code points; repeated text can admit multiple alignments. This is not source-occurrence lineage, an installed alias, an approved correction, or evidence of actual link usage.',
    'bridge': history['bridge'], 'frozen_base': history['frozen_base'],
    'summary': summary, 'observations': results,
}, ensure_ascii=False, indent=2))
