#!/usr/bin/env python3
"""Read-only independent checks for the 86 LF and 19 marker review issues.

Checks the actual pool, frozen row refs, editorial-history records, review issue
indices and the author's extracted offsets, rather than trusting summary counts.
This is not a transcription/rights review or proof of original print layout.
Run from the integrated checkout: python3 agent-work/agent-5/triage/agent-4-editorial-decisions-check.py
"""
import hashlib
import json
import subprocess
from collections import Counter
from pathlib import Path

ROOT = Path('.')
BASE = 'ffa01da92fbba25731356e8158c295b3824763f0'
REVIEW_BASE = 'd318291c406506490a2811bc87ce284b5d97dac9'
read = lambda p: json.loads(Path(p).read_text())
gitjson = lambda p: json.loads(subprocess.check_output(['git', 'show', f'{BASE}:{p}']))
evidence = read('agent-work/agent-6/followup-agent-4/open-points-evidence.json')
history = read('data/editorial-history.json')
pool = {}
for p in Path('data/texts').glob('*.json'):
    for k, v in read(p).items():
        assert k not in pool or pool[k] == v
        pool[k] = v

def value(ref):
    v = pool[ref]
    assert 't' + hashlib.sha256(v.encode()).hexdigest()[:24] == ref, ref
    return v

def stripped(s, marks=False):
    ignore = ' \n\r\t\u00a0' + ('*-' if marks else '')
    return ''.join(c for c in s if c not in ignore)

base_items = {}; plans = {}; reviews = {}
def load(item):
    if item not in base_items:
        base_items[item] = {r['id']: r for r in gitjson(f'data/items/{item}.json')['rows']}
        plans[item] = read(f'agent-work/agent-4/plans/{item}.json')
        reviews[item] = json.loads(subprocess.check_output(['git','show',f'{REVIEW_BASE}:agent-work/agent-5/reviews/{item}.json']))
    return base_items[item], plans[item], reviews[item]

line_issues = {}; break_count = 0; classes = Counter()
for entry in evidence['line_breaks']:
    item, row, lang, idx = (entry[k] for k in ('item','row','language','issue_index'))
    base, plan, review = load(item); issue = plan['issues'][idx]
    assert issue['kind'] == 'historical-line-break' and issue['row'] == row and issue['language'] == lang
    assert next(x for x in review['semantic_review']['issues'] if x['index']==idx)['decision'] == entry['reviewer_decision']
    assert any(c['item']==item and c['row']==row and c['language']==lang and c['previous']==entry['previous'] and c['replacement']==entry['replacement'] and c['evidence']==entry['evidence'] for c in history['row_corrections'])
    assert base[row][lang] == entry['replacement']
    before, after = value(entry['previous']), value(entry['replacement'])
    assert stripped(before, item=='item-mqdmh') == stripped(after, item=='item-mqdmh')
    actual = [i for i,c in enumerate(before) if c == '\n']
    assert actual == [b['old_offset'] for b in entry['breaks']]
    for b in entry['breaks']:
        assert b['break_removed'] and b['words_stay_apart']
        offset=b['old_offset']; context=before[max(0,offset-24):offset].replace('\n','⏎')+'‹⏎›'+before[offset+1:offset+25].replace('\n','⏎')
        assert b['old_context']==context
        if b['place']=='end-of-field': category='list-boundary'
        elif b['next_is_punctuation_or_end']: category='before-punctuation'
        elif b['after_closing_punctuation']: category='sentence-or-invocation-boundary'
        else: category='within-clause'
        classes[category]+=1;break_count+=1
    line_issues[(item,idx)] = {'item':item,'index':idx,'row':row,'language':lang,'previous':entry['previous'],'replacement':entry['replacement'],
        'offsets':actual,'contexts':[b['old_context'] for b in entry['breaks']],'places':[b['place'] for b in entry['breaks']], 'prior_decision':entry['reviewer_decision']}
assert len(line_issues)==87 and break_count==91

marker_issues = {}; unique_moves = set(); marker_before = {}; marker_after = {}
for entry in evidence['marker_moves']:
    item,row,lang,idx=(entry[k] for k in ('item','row','language','issue_index'))
    base,plan,review=load(item);issue=plan['issues'][idx]
    assert issue['kind']=='historical-marker-move' and issue['row']==row and issue['language']==lang
    assert next(x for x in review['semantic_review']['issues'] if x['index']==idx)['decision']==entry['reviewer_decision']=='escalate'
    role=entry['role']; other=entry['other_row']; source=row if role=='source' else other; dest=other if role=='source' else row
    matches=[m for m in history['line_break_marker_moves'] if m['item']==item and m['language']==lang and m['source_row']==source and m['destination_row']==dest and m['marker']==entry['marker']]
    assert len(matches)==1;move=matches[0];unique_moves.add((item,source,dest,lang,move['marker']))
    prior_src,after_src=value(move['source_previous']),value(move['source_replacement'])
    prior_dest,after_dest=value(move['destination_previous']),value(move['destination_replacement'])
    # Adjacent moves were applied as one batch: a destination may itself lose
    # a trailing marker to the following row. Check whole-row prose and the
    # combined ordered stream, rather than falsely requiring pairwise equality.
    assert stripped(prior_src, True)==stripped(after_src, True)
    assert stripped(prior_dest, True)==stripped(after_dest, True)
    assert prior_src.rstrip().endswith(move['marker']) and after_dest.lstrip().startswith(move['marker'])
    for rid, before, after in [(source,prior_src,after_src),(dest,prior_dest,after_dest)]:
        assert rid not in marker_before or marker_before[rid]==before
        assert rid not in marker_after or marker_after[rid]==after
        marker_before[rid]=before;marker_after[rid]=after
    assert base[source][lang]==move['source_replacement'] and base[dest][lang]==move['destination_replacement']
    marker_issues.setdefault((item,idx),[]).append({'source':source,'destination':dest,'marker':move['marker'],'role':role})
assert len(evidence['marker_moves'])==30 and len(unique_moves)==15 and len(marker_issues)==19
ordered=sorted(marker_before, key=lambda r:int(r.removeprefix('r')))
assert stripped(''.join(marker_before[r] for r in ordered))==stripped(''.join(marker_after[r] for r in ordered))
open_lf={(item,i['index']) for item,review in reviews.items() for i in review['semantic_review']['issues'] if i['decision']=='escalate' and plans[item]['issues'][i['index']]['kind']=='historical-line-break'}
open_markers={(item,i['index']) for item,review in reviews.items() for i in review['semantic_review']['issues'] if i['decision']=='escalate' and plans[item]['issues'][i['index']]['kind']=='historical-marker-move'}
assert open_lf=={k for k,v in line_issues.items() if v['prior_decision']=='escalate'} and open_markers==set(marker_issues)
# The old review note for this item referred to an LF escalation, but its
# immutable plan and editorial row corrections contain none. Verify the entire
# available pre-base item history rather than silently dropping that reference.
item='namaz-ayd-ftr'; base,plan,review=load(item)
assert not any(x['kind']=='historical-line-break' for x in plan['issues'])
assert not any(c['item']==item and c['evidence'].startswith('linebreak-') for c in history['row_corrections'])
file=f'data/items/{item}.json'
commits=subprocess.check_output(['git','log','--full-history','--format=%H',BASE,'--',file],text=True).splitlines()
differences=set()
for commit in commits:
    try: old=json.loads(subprocess.check_output(['git','show',f'{commit}:{file}'],stderr=subprocess.DEVNULL))
    except subprocess.CalledProcessError: continue
    for row in old['rows']:
        if row['id'] not in base: continue
        for language in ('ar','fa'):
            earlier=row.get(language);frozen=base[row['id']].get(language)
            if earlier!=frozen:
                assert earlier and frozen
                before,after=value(earlier),value(frozen)
                assert '\n' not in before and '\n' not in after
                assert stripped(before)==stripped(after)
                differences.add((row['id'],language,earlier,frozen))
assert len(differences)==1 and next(iter(differences))[:2]==('r00006','ar')
result={'line_break_corrections':len(line_issues),'line_breaks':break_count,'line_break_classes':dict(classes),
        'open_line_break_issues':len(open_lf),'marker_entries':len(evidence['marker_moves']),'unique_marker_moves':len(unique_moves),'open_marker_issues':len(marker_issues),
        'namaz_ayd_ftr_prebase_item_versions':len(commits),'namaz_ayd_ftr_same_id_differences':[list(d) for d in sorted(differences)],
        'line_break_issues':list(line_issues.values()),'marker_issues':[{'item':item,'index':idx,'moves':moves} for (item,idx),moves in marker_issues.items()]}
print(json.dumps(result,ensure_ascii=False,indent=2))
