import assert from 'node:assert/strict';
import test from 'node:test';
import { loadCorpus, text } from '../src/corpus.js';

test('reviewed boundaries retain source text, roles and retired row redirects', () => {
  const corpus=loadCorpus();
  const cases=[
    ['dua-pnjm-daahay-vardh','و آن پنج دعاست.','note','r00001-s87a4572572fe3091'],
    ['amal-aamal-nv-ayd','چه روایت شده:','note','r00002-s06816b62ff3dbb4a'],
    ['khavas-tshya-jnazh','پس از فارغ شدن از نماز بگوید:','instruction','r00001-s04ce471781b35704'],
    ['khavas-tshya-jnazh','و اگر هر دو صورت را بجا آوردند','instruction','r00002-s4915a5ea46af25ee'],
    ['ziyarat-item-9','می‌گویی:','instruction','r00003-s93a3dba23916af70'],
    ['ziyarat-shykh-klyny-alrhmh','به آنجا رجوع کنید.','instruction','r00002-s45ea719c1c5090b2'],
    ['khavas-nvshth-ay-hmrah','ای فلان ','recitation','r00009-s6cbe7906025214f1'],
    ['amal-fzylt-dhvalarz-aamal','روز آخر ماه:','heading','m3eb4d329b130b696a41e8c66'],
    ['amal-aamal-hrm-hsyn','مستحبّ است دعای مظلوم','instruction','m14473af30ed8174b063a6ff7'],
    ['namaz-fzylt','نیز روایت شده:','note','m5ca080d369fad4980c2d88d6'],
    ['namaz-fzylt','به هر صورت روایات','note','m5ca080d369fad4980c2d88d6'],
    ['namaz-fzylt','شیخ به سند صحیح','note','m5ca080d369fad4980c2d88d6'],
  ] as const;
  for(const [id,prefix,kind,old] of cases){
    const item=corpus.items.get(id)!;
    const matches=item.rows.filter(row=>prefix==='ای فلان ' ? text(corpus,row.fa)===prefix : text(corpus,row.fa).startsWith(prefix));
    assert.equal(matches.length,1,`${id}: ${prefix}`);
    assert.equal(matches[0]!.kind,kind,`${id}: ${prefix}`);
    const history=corpus.rowSplits.get(id)!;
    assert.ok(item.rows.some(row=>row.id===old)||[...history.rows,...history.aliases??[]].some(entry=>entry.original.id===old),`${id}: lost ${old}`);
  }
});

test('the attributed funeral prayer keeps its Arabic source and historical Persian anchor', () => {
  const corpus=loadCorpus(), item=corpus.items.get('khavas-tshya-jnazh')!;
  const lead=item.rows.find(row=>text(corpus,row.fa).startsWith('پس از فارغ شدن از نماز بگوید:'))!;
  const prayer=item.rows[item.rows.indexOf(lead)+1]!;
  assert.equal(lead.kind,'instruction');
  assert.equal(prayer.kind,'recitation');
  assert.equal(prayer.fa,null);
  assert.equal(text(corpus,prayer.ar),'«رَبَّنَا آتِنَا فِی الدُّنْیَا حَسَنَةً، وَ فِی الْآخِرَةِ حَسَنَةً، وَ قِنَا عَذَابَ النَّارِ» ');
  const history=corpus.rowSplits.get('khavas-tshya-jnazh')!;
  const former=history.aliases?.find(entry=>entry.original.id==='r00001-sb90a9e6ffe370c05');
  assert.ok(former);
  assert.ok(former.fa.some(segment=>segment.row===prayer.id&&segment.language==='ar'));
});

test('the attributed monthly report joins condition and outcome without an insertion', () => {
  const corpus=loadCorpus(),item=corpus.items.get('amal-aamal-nv-ayd')!;
  const joined=item.rows.find(row=>text(corpus,row.fa).startsWith('چه روایت شده: هرکه خود را'))!;
  assert.equal(joined.kind,'note');
  assert.equal(text(corpus,joined.fa),'چه روایت شده: هرکه خود را به خوردن آن در اول هر ماه مقیّد کند، امید است در آن ماه حاجتش ردّ نشود. ');
  const history=corpus.rowSplits.get('amal-aamal-nv-ayd')!;
  for(const old of ['r00002-sd1f866a67bc32284','r00002-sef3bacf3195b44eb'])
    assert.ok(history.aliases?.some(entry=>entry.original.id===old&&entry.fa.some(segment=>segment.row===joined.id)));
});
