import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCorpus,text} from '../src/corpus.js';

test('prayer titles formerly in Arabic fields are presented as Persian headings', () => {
  const corpus=loadCorpus();
  for(const id of ['namaz-askry-alyh-alslam','namaz-hady-alyh-alslam']) {
    const rows=corpus.items.get(id)!.rows;
    const label=rows.find(row=>text(corpus,row.ar)==='دعای آن حضرت:'||text(corpus,row.fa)==='دعای آن حضرت:');
    assert.ok(label,id+' title missing');
    assert.equal(label.ar,null,id+' title in Arabic field');
    assert.equal(text(corpus,label.fa),'دعای آن حضرت:');
    assert.equal(label.kind,'heading');
    const next=rows[rows.indexOf(label)+1]!;
    assert.equal(next.kind,'recitation');
    assert.ok(next.ar&&next.fa,id+' prayer should retain Arabic and Persian');
  }
});

test('the bedtime report separates the Persian introduction, Arabic recitation and Persian claim', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('khavas-sh-prfaydh-vqt')!.rows;
  assert.equal(rows.length,3);
  assert.equal(rows[0]!.kind,'note');
  assert.match(text(corpus,rows[0]!.fa),/^مؤلّف گوید/);
  assert.equal(rows[1]!.kind,'recitation');
  assert.match(text(corpus,rows[1]!.ar),/^یَفْعَلُ اللّه/);
  assert.equal(rows[1]!.fa,null);
  assert.equal(rows[2]!.kind,'note');
  assert.match(text(corpus,rows[2]!.fa),/^مانند این است/);
});

test('Persian narration in istighfar is not shown as recitation', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('amal-syghh-astghfar-fzylt')!.rows;
  const row=rows.find(row=>text(corpus,row.fa).startsWith('دوزخ می گوید:'));
  assert.ok(row);
  assert.equal(row.ar,null);
  assert.equal(row.kind,'note');
});

test('farewell visit keeps the parenthetical reference intact between its directions', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('ziyarat-vdaa-rza-a')!.rows;
  assert.equal(rows[0]!.kind,'note');
  assert.match(text(corpus,rows[0]!.fa),/^شیخ عباس قمی/);
  assert.equal(rows[1]!.kind,'instruction');
  const first=text(corpus,rows[1]!.fa);
  assert.match(first,/\(فرمول/);
  assert.match(first,/همین مجموعه آمده است\)؛/);
  assert.equal(rows[2]!.kind,'instruction');
  assert.match(text(corpus,rows[2]!.fa),/^سپس این دعا را بخوان:/);
});

test('Rajab prayer headings and source attributions precede their reading directions', () => {
  const corpus=loadCorpus(), rows=corpus.items.get('amal-daahay-rjb')!.rows;
  for (const [heading,attribution,direction] of [
    ['سوّم:', 'شیخ در کتاب «مصباح»', 'در ماه رجب این دعا را بخوان:'],
    ['چهارم:', 'شیخ طوسی فرموده:', 'در هر روز ماه رجب مستحب است این دعا را بخوانند:'],
  ] as const) {
    const index=rows.findIndex(row=>text(corpus,row.fa).trim()===heading);
    assert.ok(index>=0,heading+' heading missing');
    assert.equal(rows[index]!.kind,'heading');
    assert.equal(rows[index+1]!.kind,'note');
    assert.ok(text(corpus,rows[index+1]!.fa).startsWith(attribution));
    assert.equal(rows[index+2]!.kind,'instruction');
    assert.equal(text(corpus,rows[index+2]!.fa),direction);
    assert.equal(rows[index+3]!.kind,'recitation');
  }
});

test('the Jawad amulet title is a Persian heading', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('khavas-hrz-jvad-alyh')!.rows;
  assert.equal(rows[0]!.kind,'heading');
  assert.equal(rows[0]!.ar,null);
  assert.match(text(corpus,rows[0]!.fa),/^هفتم: حرز حضرت جواد/);
  assert.equal(rows[1]!.kind,'recitation');
  assert.ok(rows[1]!.ar && rows[1]!.fa);
});

test('the evening prayer keeps its instruction separate from the Arabic and Persian recitation', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('namaz-adab-mghrb-naflh')!.rows;
  const index=rows.findIndex(row=>text(corpus,row.fa).startsWith('سپس سه مرتبه می گویی:'));
  assert.ok(index>=0);
  assert.equal(rows[index]!.kind,'instruction');
  assert.doesNotMatch(text(corpus,rows[index]!.fa),/اَلْحَمْدُ/);
  const prayer=rows[index+1]!;
  assert.equal(prayer.kind,'recitation');
  assert.match(text(corpus,prayer.ar),/^اَلْحَمْدُ/);
  assert.match(text(corpus,prayer.fa),/^ستایش خدای را/);
});

test('the first visitation section title is distinct from its introductory note', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('ziyarat-fzylt-amyralmvmnyn-alyh')!.rows;
  assert.equal(rows[0]!.kind,'note');
  assert.doesNotMatch(text(corpus,rows[0]!.fa),/مطلب اول/);
  assert.equal(rows[1]!.kind,'heading');
  assert.match(text(corpus,rows[1]!.fa),/^مطلب اول: در فضیلت زیارت آن حضرت است\./);
  assert.equal(rows[2]!.kind,'note');
});

test('the visitation reports retain distinct attributions', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('ziyarat-fzylt-amyralmvmnyn-alyh')!.rows;
  const index=rows.findIndex(row=>text(corpus,row.fa).startsWith('سیّد عبد الکریم ابن طاووس'));
  assert.ok(index>=0);
  assert.doesNotMatch(text(corpus,rows[index]!.fa),/و نیز از آن حضرت روایت کرده/);
  assert.equal(rows[index+1]!.kind,'note');
  assert.match(text(corpus,rows[index+1]!.fa),/^و نیز از آن حضرت روایت کرده/);
  assert.match(text(corpus,rows[index+2]!.fa),/^و همچنین از امام صادق/);
});

test('the surah reports distinguish four ordinal headings, attribution, formula and claim', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('sura-khvas-svrh-tvhyd')!.rows;
  for(const heading of ['چهارم:','پنجم:','ششم:','هفتم:']) {
    const row=rows.find(r=>text(corpus,r.fa).trim()===heading);
    assert.ok(row,heading+' missing');
    assert.equal(row.kind,'heading');
  }
  const formula=rows.find(r=>text(corpus,r.ar).startsWith('اللّٰهُمَّ اکْشِفْ'));
  assert.ok(formula,'Arabic formula missing');
  assert.equal(formula.kind,'recitation');
  assert.equal(formula.fa,null);
  const claim=rows.find(r=>text(corpus,r.fa).includes('هنگام خواب بخواند، از عذاب قبر'));
  assert.ok(claim,'attributed claim continuation missing');
  assert.equal(claim.kind,'note');
});

test('the thanksgiving prostration separates attributed directions and three spoken formulas', () => {
  const corpus=loadCorpus(),rows=corpus.items.get('namaz-hkayt-nafah-gshaysh')!.rows;
  const first=rows.findIndex(r=>text(corpus,r.fa).includes('از حضرت رضا')&&text(corpus,r.fa).includes('روایت شده که'));
  assert.ok(first>=0);
  assert.equal(rows[first]!.kind,'note');
  assert.equal(rows[first+1]!.kind,'instruction');
  for(const quote of ['«شُکراً شُکراً»','«عَفْوَاً عَفْوَاً»','«شُکْرَاللّه»']) {
    const r=rows.find(row=>text(corpus,row.ar).trim()===quote);
    assert.ok(r,quote+' missing');
    assert.equal(r.kind,'recitation');
    assert.equal(r.fa,null);
  }
  const report=rows.find(r=>text(corpus,r.fa).includes('و نیز از آنحضرت نقل‌شده:'));
  assert.ok(report);
  assert.equal(report.kind,'note');
});

test('travel prayer directions preserve the attributed report and Arabic formula', () => {
  const c=loadCorpus(),rows=c.items.get('item-adab-msafryn')!.rows;
  const heading=rows.findIndex(r=>text(c,r.fa).trim()==='هشتم:');
  assert.ok(heading>=0);
  assert.equal(rows[heading]!.kind,'heading');
  assert.equal(rows[heading+1]!.kind,'instruction');
  const report=rows.find(r=>text(c,r.fa).startsWith('و حال آنکه در روایتی'));
  assert.ok(report);assert.equal(report.kind,'note');
  const formula=rows.find(r=>text(c,r.ar).startsWith('«سُبْحانَ اللّه'));
  assert.ok(formula);assert.equal(formula.kind,'recitation');assert.equal(formula.fa,null);
});

test('the reported Jafar prayer separates eight Arabic invocations from Persian narration', () => {
  const c=loadCorpus(),rows=c.items.get('namaz-jafr-tyar-rhmh')!.rows;
  const intro=rows.findIndex(r=>text(c,r.fa).startsWith('شیخ طوسی و سیّد ابن طاووس'));
  assert.ok(intro>=0);assert.equal(rows[intro]!.kind,'note');
  const end=rows.findIndex((r,i)=>i>intro&&text(c,r.fa).includes('سپس این دعا را خواندند:'));
  assert.ok(end>intro);
  const spoken=rows.slice(intro,end+1).filter(r=>r.kind==='recitation'&&r.ar!==null&&r.fa===null);
  assert.equal(spoken.length,8);
  assert.match(text(c,spoken[0]!.ar),/یا رَبِّ یا رَبِّ/);
  assert.match(text(c,spoken[7]!.ar),/یا اَرحَمَ الرّاحِمینَ/);
});

test('visitors directions and poetry lead-in are not recitation', () => {
  const c=loadCorpus(),rows=c.items.get('ziyarat-tkalyf-zvar-mdynh')!.rows;
  const direction=rows.find(r=>text(c,r.fa).startsWith('و رسول خدا و ائمه بقیع'));
  assert.ok(direction);assert.equal(direction.kind,'instruction');
  assert.doesNotMatch(text(c,direction.fa),/و چه خوب گفته‌شده:/);
  const lead=rows.find(r=>text(c,r.fa).startsWith('و چه خوب گفته‌شده:'));
  assert.ok(lead);assert.equal(lead.kind,'note');
});

test('the continuation of the attributed Medina report remains a note', () => {
  const c=loadCorpus(),rows=c.items.get('ziyarat-tkalyf-zvar-mdynh')!.rows;
  const i=rows.findIndex(r=>text(c,r.fa).startsWith('بخواهد روزه بگیرد برای او بهتر است.'));
  assert.ok(i>0);assert.equal(rows[i]!.kind,'note');
  assert.match(text(c,rows[i-1]!.fa),/ولی اگر کسی$/);
  assert.equal(rows[i-1]!.kind,'note');
});

test('the four praises distinguish reported dialogue, instruction, Arabic and reward', () => {
  const c=loadCorpus(),rows=c.items.get('amal-fzylt-tsbyhat-arbah')!.rows;
  const intro=rows.find(r=>text(c,r.fa).startsWith('گفتند: آری یا رسول اللّه'));
  assert.ok(intro);assert.equal(intro.kind,'note');
  const direction=rows.find(r=>text(c,r.fa).startsWith('پس از هر نماز سی بار بگویید:'));
  assert.ok(direction);assert.equal(direction.kind,'instruction');
  const formula=rows.find(r=>text(c,r.ar).startsWith('سُبْحانَ اللّه، وَ الْحَمْدُ'));
  assert.ok(formula);assert.equal(formula.kind,'recitation');assert.equal(formula.fa,null);
  const claim=rows.find(r=>text(c,r.fa).trimStart().startsWith('که پایه‌های اینها در زمین'));
  assert.ok(claim);assert.equal(claim.kind,'note');
  const heading=rows.find(r=>text(c,r.fa).trim()==='یازدهم:');assert.ok(heading);assert.equal(heading.kind,'heading');
});

test('the Safi narrative and reported safety claim are distinct from directions', () => {
  const c=loadCorpus(),rows=c.items.get('item-khbr-safy-khadm')!.rows;
  const exchange=rows.find(r=>text(c,r.fa).startsWith('عرض کردم: لبیّک ای آقای من'));
  assert.ok(exchange);assert.equal(exchange.kind,'note');
  const report=rows.find(r=>text(c,r.fa).startsWith('از حضرت صادق')&&text(c,r.fa).includes('در سفر «آیَةُ الکُرسی»'));
  assert.ok(report);assert.equal(report.kind,'note');
  const lead=rows.find(r=>text(c,r.fa).startsWith('و در سفر بگوید:'));
  assert.ok(lead);assert.equal(lead.kind,'instruction');
});

test('the memory passage keeps both Arabic formulas separate from Persian directions', () => {
  const c=loadCorpus(),rows=c.items.get('khavas-daa-dva-tqvyt')!.rows;
  const one=rows.find(r=>text(c,r.ar).startsWith('یا حَیُّ یا قَیّومُ'));
  const two=rows.find(r=>text(c,r.ar).startsWith('سُبْحَانَ مَنْ لاَ یَعْتَدِی'));
  assert.ok(one);assert.ok(two);assert.equal(one.kind,'recitation');assert.equal(two.kind,'recitation');
  assert.equal(one.fa,null);assert.equal(two.fa,null);assert.doesNotMatch(text(c,two.ar),/را،/);
  const tail=rows.find(r=>text(c,r.fa).trim()==='را،');assert.ok(tail);assert.equal(tail.kind,'instruction');
});

test('the Ghadir visit keeps its report, section labels, instructions and lead-in distinct', () => {
  const c=loadCorpus(),rows=c.items.get('ziyarat-ghdyr')!.rows;
  const report=rows.find(r=>text(c,r.fa).startsWith('از حضرت رضا')&&text(c,r.fa).includes('ابن ابی نصر'));
  assert.ok(report);assert.equal(report.kind,'note');assert.doesNotMatch(text(c,report.fa),/اوّل:/);
  for(const label of ['اوّل:','دوم:']){const r=rows.find(row=>text(c,row.fa).trim()===label);assert.ok(r,label);assert.equal(r.kind,'heading');}
  const stand=rows.find(r=>text(c,r.fa).startsWith('چون اراده زیارت نمایی'));
  assert.ok(stand);assert.equal(stand.kind,'instruction');
  const permission=rows.find(r=>text(c,r.fa).startsWith('و رخصت بخواه'));
  assert.ok(permission);assert.equal(permission.kind,'instruction');assert.doesNotMatch(text(c,permission.fa),/شیخ شهید/);
  const lead=rows.find(r=>text(c,r.fa).startsWith('و شیخ شهید گفته:'));
  assert.ok(lead);assert.equal(lead.kind,'note');
});

test('the eighth prayer chapter distinguishes heading, attribution, formulas and directions', () => {
  const c=loadCorpus(),rows=c.items.get('dua-hshtm-daahay-vardh')!.rows;
  const heading=rows.find(r=>text(c,r.fa).startsWith('فصل هشتم: در بیان چند دعا'));
  assert.ok(heading);assert.equal(heading.kind,'heading');assert.doesNotMatch(text(c,heading.fa),/از حضرت صادق/);
  const source=rows.find(r=>text(c,r.fa).startsWith('از حضرت صادق')&&text(c,r.fa).includes('نقل‌شده:'));
  assert.ok(source);assert.equal(source.kind,'note');
  for(const start of ['بِسْمِ اللّٰهِ وَ بِاللّه','اَللّٰهُمَّ فَرِّجْ عَنِّی']){
    const r=rows.find(x=>text(c,x.ar).startsWith(start));assert.ok(r,start);assert.equal(r.kind,'recitation');assert.equal(r.fa,null);
  }
  for(const start of ['و حریص با شکه','و سه مرتبه جای درد','سپس بر محَمد']){
    const r=rows.find(x=>text(c,x.fa).startsWith(start));assert.ok(r,start);assert.equal(r.kind,'instruction');
  }
});

test('the first day and its practices have distinct ordinal headings', () => {
  const c=loadCorpus(),rows=c.items.get('amal-aamal-an')!.rows;
  for(const label of ['روز اوّل:','اوّل:','دوّم:','سوّم:','چهارم:','روز هفتم:','روز هشتم:']){
    const r=rows.find(x=>text(c,x.fa).trim()===label);assert.ok(r,label);assert.equal(r.kind,'heading');
  }
  const reward=rows.find(r=>text(c,r.fa).startsWith('روزه که ثواب روزه هشتاد ماه'));
  assert.ok(reward);assert.equal(reward.kind,'note');
});

test('the prayer repetition direction distinguishes its claimed outcome', () => {
  const c=loadCorpus(),rows=c.items.get('namaz-item-3')!.rows;
  const dir=rows.find(r=>text(c,r.fa).startsWith('را مکرّر می‌گویی'));
  assert.ok(dir);assert.equal(dir.kind,'instruction');assert.doesNotMatch(text(c,dir.fa),/که حق‌تعالی آن‌ها را عطا می‌کند/);
  const claim=rows.find(r=>text(c,r.fa).startsWith('که حق‌تعالی آن‌ها را عطا می‌کند'));
  assert.ok(claim);assert.equal(claim.kind,'note');
});

test('the cough and stomach entries retain source references and attributed reports', () => {
  const c=loadCorpus(),rows=c.items.get('item-srfh-drd-shkm')!.rows;
  for(const label of ['برای سرفه:','برای درد شکم:']){const r=rows.find(x=>text(c,x.fa).trim()===label);assert.ok(r,label);assert.equal(r.kind,'heading');}
  const excerpt=rows.find(r=>text(c,r.ar).startsWith('اللّهمَّ أَنْتَ رَجَائِی'));
  assert.ok(excerpt);assert.equal(excerpt.kind,'quotation');assert.equal(excerpt.fa,null);
  const reference=rows.find(r=>text(c,r.fa).startsWith('که دعایی طولانی است'));
  assert.ok(reference);assert.equal(reference.kind,'note');assert.match(text(c,reference.fa),/بحار الأنوار/);
  for(const start of ['از رسول خدا','و نیز از امیر مؤمنان']){
    const r=rows.find(x=>text(c,x.fa).startsWith(start));assert.ok(r,start);assert.equal(r.kind,'note');
  }
});

test('the debt prayer separates its ordinal, attributed story and recitation lead-in', () => {
  const c=loadCorpus(),rows=c.items.get('dua-aday-dyn')!.rows;
  assert.equal(text(c,rows[0]!.fa).trim(),'بیست وپنجم:');assert.equal(rows[0]!.kind,'heading');
  assert.equal(rows[1]!.kind,'note');assert.match(text(c,rows[1]!.fa),/^از کتاب «نثر اللئالی»/);
  assert.equal(rows[2]!.kind,'instruction');assert.match(text(c,rows[2]!.fa),/^حضرت فرمود، بگو:/);
  assert.equal(rows[3]!.kind,'recitation');assert.ok(rows[3]!.ar&&rows[3]!.fa);
});

test('the twelfth hour is a heading followed by its description', () => {
  const c=loadCorpus(),rows=c.items.get('dua-saat-12')!.rows;
  assert.equal(text(c,rows[0]!.fa).trim(),'ساعت دوازدهم:');assert.equal(rows[0]!.kind,'heading');
  assert.equal(rows[1]!.kind,'note');assert.match(text(c,rows[1]!.fa),/^از زرد شدن خورشید/);
  assert.equal(rows[2]!.kind,'recitation');assert.ok(rows[2]!.ar&&rows[2]!.fa);
});

test('the fifth departure prayer pairs the existing Arabic and Persian witnesses', () => {
  const c=loadCorpus(),rows=c.items.get('dua-svm-daahay-vqt')!.rows;
  const i=rows.findIndex(r=>text(c,r.fa).trim()==='پنجم:');assert.ok(i>=0);
  assert.equal(rows[i]!.kind,'heading');assert.equal(rows[i+1]!.kind,'note');
  const prayer=rows[i+2]!;assert.equal(prayer.kind,'recitation');
  assert.match(text(c,prayer.ar),/^بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ/);
  assert.match(text(c,prayer.fa),/^به نام خدا که رحمتش بسیار/);
});

test('the practical exhortation is an instruction following its attributed report', () => {
  const c=loadCorpus(),rows=c.items.get('item-qsh-ahmy-mn')!.rows;
  const i=rows.findIndex(r=>text(c,r.fa).startsWith('بنابراین در هر کجا باشی'));
  assert.ok(i>0);assert.equal(rows[i]!.kind,'instruction');assert.equal(rows[i-1]!.kind,'note');
});

const pairedPrayerCases: Array<{item:string,pairs:Array<[string,string]>}> = [
  {item:'namaz-astghash-fatmh-alyha',pairs:[['يا مَوْلاتِي يا فاطِمَةُ','ای سرپرستم ای فاطمه']]},
  {item:'namaz-vqt-tlva-ghrvb',pairs:[['أَعُوذُ بِاللّٰهِ السَّمِيعِ','پناه می‌برم به خدای شنوای'],['سُبْحَانَ اللّٰهِ','پاک و منزه است خدا']]},
  {item:'ziyarat-chharm-shbhay-qdr',pairs:[['اَلسَّلامُ عَلَيْكَ يَا حُجَّةَ','سلام بر تو ای حجّت خدا'],['اَلسَّلامُ عَلَیْکُمْ أَيُّهَا الصِّدِيقُونَ','سلام بر شما ای راستی پیشگان']]},
  {item:'namaz-adab',pairs:[['اَللّٰهُمَّ إِنِّي أُقَدِّمُ','خدایا من محمّد'],['اَللّٰهُمَّ اجْعَلْ قَلْبِي','خدایا قرار ده، دلم'],['إِلَيْكَ تَوَجَّهْتُ','خدایا به سوی تو رو کردم']]},
];
for(const {item,pairs} of pairedPrayerCases) test(`${item}: Arabic prayers appear with their existing Persian witnesses`,()=>{
  const c=loadCorpus(),rows=c.items.get(item)!.rows;
  for(const [ar,fa] of pairs){
    const r=rows.find(row=>text(c,row.ar).trimStart().startsWith(ar));
    assert.ok(r,ar+' missing');assert.equal(r.kind,'recitation');
    assert.ok(text(c,r.fa).trimStart().startsWith(fa),fa+' not paired');
  }
});

const pairedMorePrayerCases: Array<{item:string,pairs:Array<[string,string]>}> = [
  {item:'namaz-hajt-nvh-alyh',pairs:[['اللّهمَّ إِنَّ يُونُسَ بْنَ مَتَّى','خدایا یونس بن متی'],['اللّهمَّ إِنَّكَ أَمَرْتَ بِالدُّعَاءِ','خدایا به دعا امر کردی'],['يَا مُعِزَّ كُلِّ ذَلِيلٍ','ای عزیزکننده هر خوار'],['إِلَهِي قَدْ عَلِمْتَ حَوَائِجِي','معبود من تو حاجاتم را دانسته‌ای'],['إِنْ كُنْتُ بِئْسَ الْعَبْدُ','اگر بد بنده‌ای بودم'],['اللّهمَّ إِنْ عَظُمَ الذَّنْبُ','خدایا اگر گناه بزرگ شد'],['ارْحَمْ مَنْ أَسَاءَ وَ اقْتَرَفَ','رحم کن به کسی که بد کرده']]},
  {item:'namaz-khvf-zalm',pairs:[['أَسْأَلُكَ اَللّٰهُمَّ أَنْ تُصَلِّيَ','از تو می‌خواهم خدایا']]},
  {item:'namaz-sayr-adab',pairs:[['سُبْحانَ رَبِّی الْعَظیمِ','منزّه است پروردگار بزرگم'],['اَللّٰهُمَّ لَكَ سَجَدْتُ','خدایا برای تو سجده کردم'],['اللّهمَّ مَنْ كانَ أَصْبَحَ','خداوندا، هرکس که صبح کند']]},
  {item:'namaz-astkharh-zat-alrqaa',pairs:[['بِسْمِ اللّه الرَّحْمنِ الرَّحیمِ.','به نام خدا که رحمتش بسیار'],['اللّهمَّ خِرْلی، وَ اخْتَرْلی','خداوندا برایم خیر بخواه']]},
];
for(const {item,pairs} of pairedMorePrayerCases) test(`${item}: each source prayer is paired with its own rendering`,()=>{
  const c=loadCorpus(),rows=c.items.get(item)!.rows;
  for(const [ar,fa] of pairs){const r=rows.find(row=>text(c,row.ar).trimStart().startsWith(ar));
    assert.ok(r,ar+' missing');assert.equal(r.kind,'recitation');assert.ok(text(c,r.fa).trimStart().startsWith(fa),fa+' not paired');}
  if(item==='namaz-hajt-nvh-alyh'){
    const right=rows.findIndex(row=>text(c,row.ar).trimStart().startsWith('اللّهمَّ إِنَّ يُونُسَ'));
    const left=rows.findIndex(row=>text(c,row.ar).trimStart().startsWith('اللّهمَّ إِنَّكَ أَمَرْتَ'));
    assert.match(text(c,rows[right-1]!.fa),/طرف راست صورت/);assert.match(text(c,rows[left-1]!.fa),/طرف چب صورت/);
  }
});

const pairedFourthBatch: Array<{item:string,pairs:Array<[string,string]>}> = [
 {item:'amal-aamal-msjd-kvfh',pairs:[['اللّه أَکْبَر، وَ لا إِلَهَ','خدا بزرگتر است و معبودی'],['اَلسَّلامُ عَلَىٰ سَيِّدِنا رَسُولِ','سلام بر سرور ما رسول خدا'],['اللّه أَکْبَرُ اللّه أَکْبَرُ','خدا بزرگتر است، خدا بزرگتر است'],['سَلامٌ عَلَی نُوحٍ','سلام بر نوح در جهانیان'],['نَحْنُ عَلَی وَصِیَّتِکَ','ما تعهّد به وصیّت توییم'],['اَلسَّلامُ عَلَیٰ الْبَشِيرِ','سلام بر مژده دهنده و بیم ده']]},
 {item:'amal-aamal-stvn-3',pairs:[['یَا سَیِّدِی یَا سَیِّدِی','ای آقای من، ای آقای من'],['غَدَوْتُ بِحَوْلِ اللّٰهِ','صبح کردم به نیرو و قَدرت خدا']]},
 {item:'ziyarat-adab-mkhsvs-hsyn',pairs:[['اَلسَّلامُ عَلَیْکَ یَا حُجَّةَ اللّه','سلام بر تو ای حجّت خدا']]},
 {item:'ziyarat-rsvl-sly-allh',pairs:[['أُصِبْنا بِكَ يَا حَبِيبَ','ای محبوب دل‌های ما'],['هٰذَا يَوْمُ السَّبْتِ','امروز روز شنبه است']]},
];
for(const {item,pairs} of pairedFourthBatch) test(`${item}: supplied Arabic and Persian passages align by content`,()=>{
 const c=loadCorpus(),rows=c.items.get(item)!.rows;
 for(const [ar,fa] of pairs){const r=rows.find(row=>text(c,row.ar).trimStart().startsWith(ar));assert.ok(r,ar+' missing');assert.equal(r.kind,'recitation');assert.ok(text(c,r.fa).trimStart().startsWith(fa),fa+' not paired');}
 if(item==='amal-aamal-msjd-kvfh'){
  const r=rows.find(row=>text(c,row.ar).trimStart().startsWith('نَحْنُ عَلَی وَصِیَّتِکَ'))!;
  assert.match(text(c,r.fa),/ای نوح/);assert.doesNotMatch(text(c,r.ar),/نُوح/);
 }
 if(item==='ziyarat-rsvl-sly-allh'){
  const r=rows.find(row=>text(c,row.ar).trimStart().startsWith('أُصِبْنا بِكَ'))!;
  assert.match(text(c,r.ar),/يَا سَيِّدَنا يَا رَسُولَ/);assert.match(text(c,r.fa),/ای سرور ما، ای فرستاده خدا/);
 }
});

test('the pillar prayer keeps the practice separate and aligns its three clause groups', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-stvn-3')!.rows;
 const dir=rows.find(r=>text(c,r.fa).startsWith('به هر حال در آنجا دو رکعت نماز'));
 assert.ok(dir);assert.equal(dir.kind,'instruction');
 for(const [ar,fa] of [['بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ','به نام خدا که رحمتش'],['اَللّٰهُمَّ إِنْ تُعَذِّبْنِي','خدایا اگر عذابم کنی'],['اَللّٰهُمَّ فَإِنِّي أَسْأَلُكَ','خدایا از تو درخواست می‌کنم']]){
  const r=rows.find(x=>text(c,x.ar).trimStart().startsWith(ar!));assert.ok(r,ar);assert.ok(text(c,r.fa).startsWith(fa!));assert.equal(r.kind,'recitation');
 }
});

test('the aqiqah text retains the earlier prayer and pairs the two later clauses', () => {
 const c=loadCorpus(),rows=c.items.get('khavas-aqyqh')!.rows;
 const prior=rows.find(r=>text(c,r.ar).includes('اللّهمَّ اجْعَلْها وِقاءً'));assert.ok(prior);assert.equal(prior.fa,null);
 for(const [ar,fa] of [['«يَا قَوْمِ إِنِّي بَرِيءٌ','ای قوم از آنچه شما'],['«إِنَّ صَلاٰتِي','به درستی که نمازم']]){
  const r=rows.find(x=>text(c,x.ar).trimStart().startsWith(ar!));assert.ok(r,ar);assert.ok(text(c,r.fa).startsWith(fa!));assert.equal(r.kind,'recitation');
 }
});

test('the month supplications align their unequal source divisions by clause', () => {
 const c=loadCorpus(),rows=c.items.get('amal-akhr-shaban-rmzan')!.rows;
 for(const [ar,fa] of [['اللّهمَّ إِنَّ هَذَا الشَّهْرَ','خدایا، این ماه مبارک'],['إِلَهِی وَعَظْتَنِی','خدایاپندم فرمودی'],['فَاعْفُ عَنِّی یَا کَرِیمُ','از من درگذر ای کریم']]){
  const r=rows.find(x=>text(c,x.ar).trimStart().startsWith(ar!));assert.ok(r,ar);assert.ok(text(c,r.fa).startsWith(fa!));assert.equal(r.kind,'recitation');
 }
});

test('the common follow-up prayers pair corresponding clauses and preserve both directions', () => {
 const c=loadCorpus(),rows=c.items.get('item-avl-taqybat-mshtrk')!.rows;
 for(const [ar,fa] of [['لَا إِلٰهَ إِلّا اللّٰهُ إِلٰهاً','معبودی جز خدا نیست، معبودی یگانه'],['لَا إِلٰهَ إِلّا اللّٰهُ وَحْدَهُ','معبودی غیر از خدا نیست یگانه'],['أَسْتَغْفِرُ اللّٰهَ الَّذى','از خدا که جز او معبودی نیست'],['اَللّٰهُمَّ اهْدِنِى مِنْ عِنْدِكَ','خدایا مرا از جانب خود راهنمایی کن'],['اَللّٰهُمَّ إِنِّى أَسْأَلُكَ الْعَفْوَ','بار خدایا از تو بخشش و تندرستی']]){
  const r=rows.find(x=>text(c,x.ar).trimStart().startsWith(ar!));assert.ok(r,ar);assert.ok(text(c,r.fa).trimStart().startsWith(fa!),fa+' not paired');assert.equal(r.kind,'recitation');
 }
 const dirs=rows.filter(r=>text(c,r.fa).trimStart().startsWith('آنگاه بگو:'));
 assert.ok(dirs.length>=2);for(const r of dirs)assert.equal(r.kind,'instruction');
});

test('the follow-up prayer has its whole supplied Persian rendering beside it', () => {
 const c=loadCorpus(),rows=c.items.get('item-avl-taqybat-mshtrk')!.rows;
 const r=rows.find(x=>text(c,x.ar).trimStart().startsWith('اَللّٰهُمَّ إِنِّى أَسْأَلُكَ بِاسْمِكَ الْمَكْنُونِ'));
 assert.ok(r);assert.equal(r.kind,'recitation');
 assert.match(text(c,r.fa),/^خدایا از تو می‌خواهم به نام پوشیده/);
 assert.match(text(c,r.fa),/همانا تویی دانای نهانها\.$/);
});

test('the departure-prayer reported assurance reads as a complete sentence', () => {
 const c=loadCorpus(),rows=c.items.get('dua-svm-daahay-vqt')!.rows;
 const r=rows.find(x=>text(c,x.fa).startsWith('از حضرت صادق') && text(c,x.fa).includes('ده مرتبه: سوره'));
 assert.ok(r);assert.equal(r.kind,'note');assert.match(text(c,r.fa),/تا به منزلش بازگردد، خدا از او محافظت نماید\./);
});

test('the Friday prayer joins the reported lead-in and pairs its existing witnesses', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-jmah-2')!.rows;
 const lead=rows.find(r=>text(c,r.fa).startsWith('و شیخ طوسی روایت کرده:'));
 assert.ok(lead);assert.equal(lead.kind,'note');assert.match(text(c,lead.fa),/در تعقیب نماز صبح روز جُمعه بخواند:/);
 const prayer=rows.find(r=>text(c,r.ar).trimStart().startsWith('اللّٰهُمَّ إِنِّى تَعَمَّدْتُ'));
 assert.ok(prayer);assert.equal(prayer.kind,'recitation');assert.match(text(c,prayer.fa),/^خدایا! با حاجت خویش/);
});

test('the Friday fourth practice keeps the Quranic quotation with its translation', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-jmah-2')!.rows;
 const heading=rows.find(r=>text(c,r.fa).trim()==='چهارم:');assert.ok(heading);assert.equal(heading.kind,'heading');
 const dir=rows.find(r=>text(c,r.fa).startsWith('پس از نماز صبح سوره «اَلرَّحمن»'));
 assert.ok(dir);assert.equal(dir.kind,'instruction');
 const quote=rows.find(r=>text(c,r.ar).startsWith('«فَبِأَیِّ آلاءِ'));
 assert.ok(quote);assert.equal(quote.kind,'quotation');assert.match(text(c,quote.fa),/^کدامین نعمتهای پروردگارتان/);
});

test('the pillar prayer keeps its two distinct Arabic-Persian pairs around the prostration', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-stvn')!.rows;
 const a=rows.findIndex(r=>text(c,r.ar).includes('مُحَمَّدٍ وَ آلِهِ، فَاسْتَجِبْ'));
 const b=rows.findIndex(r=>text(c,r.ar).startsWith('يَا مَنْ يَقْدِرُ عَلَىٰ حَوائِجِ'));
 assert.ok(a>=0&&b>a);assert.match(text(c,rows[a]!.fa),/و خاندانش درود فرستی/);
 assert.equal(rows[a+1]!.kind,'instruction');assert.match(text(c,rows[a+1]!.fa),/^پس به سجده برو/);
 assert.match(text(c,rows[b]!.fa),/^ای آن‌که بر برآوردن حاجات/);
});

test('the fourth departure prayer retains its attribution as a continuous sentence', () => {
 const c=loadCorpus(),rows=c.items.get('dua-svm-daahay-vqt')!.rows;
 const i=rows.findIndex(r=>text(c,r.fa).trim()==='چهارم:');assert.ok(i>=0);assert.equal(rows[i]!.kind,'heading');
 assert.equal(rows[i+1]!.kind,'note');assert.match(text(c,rows[i+1]!.fa),/^از حضرت امام صادق/);
 assert.match(text(c,rows[i+1]!.fa),/نقل شده است که وقتی‌که از منزل خود بیرون می‌روی بگو:/);
 assert.equal(rows[i+2]!.kind,'recitation');
});

test('the cough-prayer description does not break between Persian words', () => {
 const c=loadCorpus(),rows=c.items.get('item-srfh-drd-shkm')!.rows;
 const r=rows.find(x=>text(c,x.fa).startsWith('دعای جامعه‌ای وارد شده:'));
 assert.ok(r);assert.equal(r.kind,'note');
 const i=rows.indexOf(r);assert.equal(rows[i+1]!.kind,'quotation');assert.match(text(c,rows[i+1]!.ar),/^اللّهمَّ أَنْتَ رَجَائِی/);
});

test('the pillar prayer keeps its cross-row Arabic and Persian continuation together', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-stvn')!.rows;
 const i=rows.findIndex(r=>text(c,r.ar).includes('وَ حَفِيفُ الشَّجَرِ'));
 assert.ok(i>=0);const r=rows[i]!;assert.equal(r.kind,'recitation');
 assert.match(text(c,r.ar),/بِحَقِّ فاطِمَةَ عَلَيْكَ، وَبِحَقِّكَ عَلَى الْحَسَنِ/);
 assert.match(text(c,r.ar),/أَنْتَ أَهْلُهُ|فَاسْتَجِبْ لِي دُعَائِي/);
 assert.match(text(c,r.fa),/به حقّ تو بر فاطمه، و به حق فاطمه بر تو/);
 assert.match(text(c,r.fa),/و خاندانش درود فرستی، دعایم را/);
 assert.equal(rows[i+1]!.kind,'instruction');assert.match(text(c,rows[i+1]!.fa),/^پس به سجده برو/);
});

test('the visitation tasbih includes the opening Arabic phrase with the full Persian witness', () => {
 const c=loadCorpus(),rows=c.items.get('ziyarat-adab-mkhsvs-hsyn')!.rows;
 const i=rows.findIndex(r=>text(c,r.fa).startsWith('و تسبیح حضرت فاطمه'));
 assert.ok(i>=0);assert.equal(rows[i]!.kind,'note');assert.doesNotMatch(text(c,rows[i]!.fa),/سُبْحانَ ذِي الْجَلالِ/);
 const r=rows[i+1]!;assert.equal(r.kind,'recitation');
 assert.match(text(c,r.ar),/^سُبْحانَ ذِي الْجَلالِ الْبَاذِخِ/);
 assert.match(text(c,r.ar),/وَقْعَ الطَّيْرِ فِي الْهَوَاءِ\.$/);
 assert.match(text(c,r.fa),/^منزّه است صاحب شوکت/);assert.match(text(c,r.fa),/عبور پرنده را در هوا/);
});

test('the two narrated poems remain bilingual quotations', () => {
 const c=loadCorpus(),rows=c.items.get('item-qsh-ahmy-mn')!.rows;
 for(const [ar,fa] of [['لُذْ إِلَی جُودِهِ','به جودش پناه بر'],['إِذَا مُتُّ فَادْفِنِّی','زمانی که از دنیا رفتم']]){
  const r=rows.find(x=>text(c,x.ar).startsWith(ar!));assert.ok(r,ar);assert.equal(r.kind,'quotation');assert.ok(text(c,r.fa).startsWith(fa!));
 }
});

test('the blessings align the continuing testimony before the next invocation', () => {
 const c=loadCorpus(),rows=c.items.get('item-slvat-br-hsn')!.rows;
 const first=rows.find(r=>text(c,r.ar).startsWith('اَللّٰهُمَّ صَلِّ عَلَى الْحَسَنِ'));
 assert.ok(first);assert.match(text(c,first.ar),/وَ اسْتَحَلَّ دَمَكَ/);assert.match(text(c,first.fa),/و خونت را حلا دانست/);
 const next=rows.find(r=>text(c,r.ar).startsWith('بِأَبِي أَنْتَ وَ أُمِّي'));
 assert.ok(next);assert.match(text(c,next.fa),/^پدر و مادرم به فدایت/);assert.doesNotMatch(text(c,next.fa),/و گواهی می‌دهم که تو به عهد خدا وفا کردی/);
});

test('the reported statement is a bilingual quotation distinct from its chain', () => {
 const c=loadCorpus(),rows=c.items.get('ziyarat-vrvd-an-qm')!.rows;
 const quote=rows.find(r=>text(c,r.ar).startsWith('لا إِلَهَ إِلّا اللّه حِصْنِی'));
 assert.ok(quote);assert.equal(quote.kind,'quotation');assert.match(text(c,quote.fa),/^تَوحید قلعه من است/);
 const i=rows.indexOf(quote);assert.equal(rows[i-1]!.kind,'note');assert.match(text(c,rows[i-1]!.fa),/شنیدم خدا عزّ و جلّ فرمود:$/);
});

test('the first departure practice separates the heading and Arabic formulas with supplied rendering', () => {
 const c=loadCorpus(),rows=c.items.get('dua-svm-daahay-vqt')!.rows;
 const i=rows.findIndex(r=>text(c,r.fa).trim()==='اول:');assert.ok(i>=0);assert.equal(rows[i]!.kind,'heading');
 assert.equal(rows[i+1]!.kind,'note');assert.match(text(c,rows[i+1]!.fa),/خواست از خانه خارج شود، هنگام نیّت خروج سه مرتبه بگوید:/);
 const first=rows[i+2]!;assert.equal(first.kind,'recitation');assert.match(text(c,first.ar),/^اللّه اکبر،/);assert.equal(first.fa,null);
 assert.equal(rows[i+3]!.kind,'instruction');assert.match(text(c,rows[i+3]!.fa),/^و سه مرتبه/);
 const second=rows[i+4]!;assert.equal(second.kind,'recitation');assert.match(text(c,second.ar),/^بِاللّه اَخْرُجُ/);assert.match(text(c,second.fa),/^به کمک خدا بیرون می‌روم/);
});

test('the blessings prayer completes its Arabic and Persian final sentence together', () => {
 const c=loadCorpus(),rows=c.items.get('item-slvat-br-hsn')!.rows;
 const r=rows.find(x=>text(c,x.ar).startsWith('بِأَبِي أَنْتَ وَ أُمِّي'));assert.ok(r);assert.equal(r.kind,'recitation');
 assert.match(text(c,r.ar),/وَ بِمَنْزِلَتِكُمْ مُوقِنٌ/);assert.match(text(c,r.fa),/و به مقام شما یقین دارم/);
});

test('the seventh surah report reads continuously across the source boundary', () => {
 const c=loadCorpus(),rows=c.items.get('sura-khvas-svrh-tvhyd')!.rows;
 const r=rows.find(x=>text(c,x.fa).startsWith('و از آن حضرت روایت کرده: هر که سوره'));
 assert.ok(r);assert.equal(r.kind,'note');assert.match(text(c,r.fa),/«أَلْهَاکُمُ التَّکَاثُرُ» را هنگام خواب بخواند، از عذاب قبر در امان باشد\./);
});

test('the pillar prayer keeps its invocation continuous in both languages', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-stvn-3')!.rows;
 const r=rows.find(x=>text(c,x.ar).startsWith('اَللّٰهُمَّ فَإِنِّي أَسْأَلُكَ يَا كَنْزَ'));
 assert.ok(r);assert.equal(r.kind,'recitation');assert.match(text(c,r.ar),/يَا عَظِيمَ الرَّجَاءِ/);assert.match(text(c,r.fa),/ای بزرگ امید‌ای دستگیر/);
});

test('the prostration prayer keeps the Arabic and Persian continuation together', () => {
 const c=loadCorpus(),rows=c.items.get('namaz-sayr-adab')!.rows;
 const r=rows.find(x=>text(c,x.ar).trimStart().startsWith('اَللّٰهُمَّ لَكَ سَجَدْتُ'));
 assert.ok(r);assert.equal(r.kind,'recitation');assert.match(text(c,r.ar),/وَ شَقَّ سَمْعَهُ وَبَصَرَهُ/);assert.match(text(c,r.fa),/و گوش و چشمش را گشود/);
});

test('the mosque entrance and Bab al-Fil prayers continue in both languages', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-msjd-kvfh')!.rows;
 const entry=rows.find(r=>text(c,r.ar).trimStart().startsWith('اَلسَّلامُ عَلَىٰ سَيِّدِنا رَسُولِ'));
 assert.ok(entry);assert.match(text(c,entry.ar),/الْفارُوقِ بِالْقِسْطِ الَّذِي فَرَّقَ اللّٰهُ/);assert.match(text(c,entry.fa),/جداکننده به داد که خدا به وسیله او/);
 assert.match(text(c,entry.ar),/وَ يَحْيىٰ مَنْ حَيَّ عَنْ بَيِّنَةٍ؛ وَ یَحْیَا مَنْ حَیَّ عَنْ بَیِّنَةٍ/);
 const gate=rows.find(r=>text(c,r.ar).trimStart().startsWith('اللّه أَکْبَرُ اللّه أَکْبَرُ'));
 assert.ok(gate);assert.match(text(c,gate.ar),/وَ بِوِلایَةِ أَمِيرِ الْمُؤْمِنِينَ/);assert.match(text(c,gate.fa),/و به ولایت امیر مؤمنان/);
});

test('the twenty-third-night account remains a note and its report continues', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-mkhsvsh-byst')!.rows;
 const intro=rows.find(r=>text(c,r.fa).startsWith('بقیه اعمال شب بیست وسوم:'));
 assert.ok(intro);assert.equal(intro.kind,'note');
 const report=rows.find(r=>text(c,r.fa).startsWith('چهارم: محمّد بن عیسی'));
 assert.ok(report);assert.equal(report.kind,'note');assert.match(text(c,report.fa),/از امامان صالح \(عَلَیهِم السَّلَامُ\) روایت کرده/);
});

test('Friday practice headings, directions and reported benefits have distinct roles', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-jmah-2')!.rows;
 for(const label of ['پنجم:','ششم:','هفتم:']){const r=rows.find(x=>text(c,x.fa).trim()===label);assert.ok(r,label);assert.equal(r.kind,'heading');}
 const practice=rows.find(r=>text(c,r.fa).startsWith('سوره‌های: «اَحقاف»'));assert.ok(practice);assert.equal(practice.kind,'instruction');
 const report=rows.find(r=>text(c,r.fa).startsWith('از امام صادق')&&text(c,r.fa).includes('هرکه در هر شب جُمعه'));
 assert.ok(report);assert.equal(report.kind,'note');assert.match(text(c,report.fa),/و نیز آن حضرت فرمود/);
});

test('the Friday editorial quotations stay intact without inventing a closing bracket', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-jmah-2')!.rows;
 const first=rows.find(r=>text(c,r.fa).includes('[آیه ۲۵۵ سوره بقره:'));
 assert.ok(first);assert.equal(first.kind,'note');assert.match(text(c,first.fa),/العَظیمُ»\] را می‌خواند/);
 const second=rows.find(r=>text(c,r.fa).startsWith('و آگاه باش برای خواندن آیَةُ الکُرسی'));
 assert.ok(second);assert.equal(second.kind,'note');assert.match(text(c,second.fa),/\[علاّمه مجلسی گوید:/);assert.match(text(c,second.fa),/هُم فیها خالِدونَ»\s*$/);
 assert.doesNotMatch(text(c,second.fa),/\]/);
 const heading=rows.find(r=>text(c,r.fa).trim()==='هشتم:');assert.ok(heading);assert.equal(heading.kind,'heading');
});


test('Riza visitation blessings pair the same names across languages', () => {
 const c=loadCorpus(), rows=c.items.get('ziyarat-kyfyt-rza-alyh')!.rows;
 for (const [ar,fa] of [['جَعْفَرِ بْنِ مُحَمَّدٍ','جعفر بن محمّد صادق'],['مُوسَى بْنِ جَعْفَرٍ','موسی بن جعفر'],['عَلِيِّ بْنِ مُوسَى الرِّضَا','علی بن موسی‌الرضا'],['مُحَمَّدِ بْنِ عَلِيٍّ','محمّد بن علی'],['عَلِيِّ بْنِ مُحَمَّدٍ','علی بن محمّد']] as const) {
  assert.ok(rows.some(r=>r.ar && r.fa && text(c,r.ar).includes(ar) && text(c,r.fa).includes(fa)),fa);
 }
});

test('Imam Ali visitation does not use an unrelated English title', () => {
 const c=loadCorpus(), item=c.items.get('ziyarat-fzylt-amyralmvmnyn-alyh')!;
 assert.equal(item.title.en, null);
 assert.equal(text(c,item.legacy_incorrect_english_title), 'Visiting the Graves of the Faithful Believers');
});

test('incorrect imported English titles are preserved as historical metadata', () => {
 const c=loadCorpus();
 const cases = [
  ['amal-aaddt-lkl-hvl','Prayer for Parents'],
  ['amal-aamal-aashvra-an','1st Day of Zilhajj'],
  ['amal-aamal-arfh-2','Night & Day of 25th Zilqad (The Spreading of the Earth)'],
  ['amal-aamal-ayd-ftr','Short Duas for the Days of Ramadhan'],
  ['amal-aamal-byst-vykm','The 15th Night of Ramadhan'],
  ['amal-aamal-hfdhm-mvlvd','The Last Day of Zilhajj'],
  ['amal-aamal-hfdhm','The 13th Night of Ramadhan'],
  ['amal-aamal-jmah-2','Ziyarah of Lady Fatimah al Zahra (s) on Sundays'],
  ['amal-aamal-mbas-2','Dua al Baha'],
  ['amal-aamal-mbas',"Holy Prophet's Sermon in the Holy Month of Ramadhan"],
 ] as const;
 for (const [id, original] of cases) {
  const item=c.items.get(id)!;
  assert.equal(item.title.en,null,id);
  assert.equal(text(c,item.legacy_incorrect_english_title),original,id);
 }
});

test('additional imported English titles with clearly different subjects are not shown', () => {
 const c=loadCorpus();
 const cases = [
  ['amal-aamal-mkhsvsh-byst','Dua on the 22nd Night of Ramadhan'],
  ['amal-aamal-nv-ayd','3rd Jamadi al Akhirah (Martyrdom of Lady Fatimah al-Zahra (s))'],
  ['amal-aamal-nvzdhm-rmzan','Aamal of the 21st Night of Ramadhan'],
  ['amal-aamal-nymh-rjb','(B) First Night of Rajab'],
  ['amal-aamal-rbya-alsany','Aamal from 12th to 17th Nights of Rabi al Awwal'],
  ['amal-aamal-rjb',"(H) Aamal of Laylat al Mab'as (27th Night)"],
  ['amal-aamal-rmzan-2','Dua No. 43 of Sahifa al Kamilah'],
  ['amal-aamal-shbhay-qdr','The 14th Night of Ramadan'],
  ['amal-aamal-shval','Prayers for the Nights of Ramadhan'],
  ['amal-aamal-zval-jmah','5th Whispered Prayer of the Beseechers (Munajaat al Raghebeen)'],
  ['amal-ahd-bhshty','Quranic Verses for Safety from Burning & Drowning'],
  ['amal-arbayn',"The Eighth of Dhu'l-Hijjah"],
  ['amal-bqyh-aamal-byst','19th Night of Ramadhan'],
  ['amal-byst-3','Dua for the 25th Night of Ramadhan'],
  ['amal-byst-4','Dua for the 26th Night of Ramadhan'],
  ['amal-byst-5','27th Night of Ramadan'],
  ['amal-byst-6','Dua for the 29th Night of Ramadhan'],
  ['amal-byst-7','Dua for the 30th Night of Ramadhan'],
  ['amal-byst-vhftm','Dua for the 28th Night of Ramadhan'],
  ['amal-bystm-vladt-zhra','1st, 8th & 9th of Rabi al Awwal'],
  ['amal-daa-bradran-mvmn','Preparing the Shroud (Kafan) of Dead'],
  ['amal-fzylt-tsbyh-trbt','Cleansing the Teeth'],
  ['amal-fzylt-tsbyhat-arbah','Dua for Restoration of Health'],
 ] as const;
 for (const [id, original] of cases) {
  const item=c.items.get(id)!;
  assert.equal(item.title.en,null,id);
  assert.equal(text(c,item.legacy_incorrect_english_title),original,id);
 }
});

test('more imported English titles with unrelated subjects are kept in historical metadata', () => {
 const c=loadCorpus();
 const cases = [
  [
    "amal-khtbh-rsvl-sly",
    "The 6th Night of Ramadan"
  ],
  [
    "amal-mjavl-bvdn-daayy",
    "General Aamal of Each Month"
  ],
  [
    "amal-mkhtsr-rmzan",
    "23rd Night of Ramadhan"
  ],
  [
    "amal-mknvn-vfzylt-an",
    "Taweez Against Toothache"
  ],
  [
    "amal-nymh-shaban",
    "First Night of Shaban"
  ],
  [
    "amal-sjdh-mvsy-kazm",
    "Dua Before Reading a Book"
  ],
  [
    "amal-sy-am-rmzan",
    "Dua for the 24th Night of Ramadhan"
  ],
  [
    "amal-tkbyrat",
    "The Prayer of The Bedouin (Salat Al-Rabi)"
  ],
  [
    "amal-tsbyh-zhra-alyha",
    "Prayer for Solving Difficulties"
  ],
  [
    "amal-ttmh-aamal-mbas",
    "Fifteenth Day of Shaban"
  ],
  [
    "amal-tvl-amr",
    "Dua Before Leaving the House"
  ],
  [
    "amal-vfat-fatmh-alyha",
    "20th Jamadi al Akhirah (Birthday of Lady Fatima al-Zahra (s))"
  ],
  [
    "dua-aml-am-davd",
    "(J) Aamal of the Day of Mab'as (27th Day)"
  ],
  [
    "dua-daayy-jbryyl-pyghmyr",
    "15th Whispered Prayer of the Abstainers (Munajaat al Zahideen)"
  ],
  [
    "dua-hj",
    "(C) First Day of Rajab"
  ],
  [
    "dua-iftitah",
    "The Last Day of the Rajab"
  ],
  [
    "dua-mkhtsrtryn-daahay-shr",
    "The 1st Day of Ramadhan"
  ],
  [
    "dua-nudba",
    "Ziyarah on the Day of Arbaeen; the Twentieth of Safar"
  ],
  [
    "dua-shr",
    "One Thousand Unit Prayers"
  ],
  [
    "dua-tvsl",
    "Dua Sayfi al Sagir (Dua Qamoos)"
  ],
  [
    "fazilat-svrhqdrvtryqtfryqmrtbhmrtbhanbrshbanhrvz",
    "Dua for Repaying the Debts"
  ],
  [
    "fazilat-svrhtvhydbadazhrnmaz",
    "Taweez for Neutralizing Sorcery"
  ],
  [
    "khavas-adab-grftn-ab",
    "The 10th Day & Night of Muharram (Ashura)"
  ],
  [
    "khavas-fzylt-nvshtn-bsm",
    "Writing of Will Before Death"
  ],
  [
    "khavas-tavyz-btlan-shr",
    "Taweez Against Fever"
  ],
  [
    "namaz-aamal-shbhay-rmzan",
    "(G) Aamal & Dua of Umme Dawood"
  ],
  [
    "namaz-adab-asha-taqyb",
    "Prompting the Dead (Talqeen)"
  ],
  [
    "namaz-adab-kyfyt",
    "1st Night of Shawwal"
  ],
  [
    "namaz-adab-mghrb-naflh",
    "Dua for the Deceased"
  ],
  [
    "namaz-adab-zhr",
    "Tasbih az Zahra"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('imported prayer and visitation titles do not identify different subjects', () => {
 const c=loadCorpus();
 const cases = [
  [
    "namaz-amrzsh-gnahan",
    "Supplicatory Prayers for Healing"
  ],
  [
    "namaz-amyralmvmnyn-alyh-alslam",
    "Another Dua Tawassul"
  ],
  [
    "namaz-askry-alyh-alslam",
    "4th Whispered Prayer of the Hopefuls (Munajaat al Rajeen)"
  ],
  [
    "namaz-baqr-alyh-alslam",
    "Dua Taught by Jibrael to the Holy Prophet (s)"
  ],
  [
    "namaz-dv-rkat-mshtml",
    "Zilqad"
  ],
  [
    "namaz-fzylt-ayh-alkrsy",
    "Prayers on the Days of the Week"
  ],
  [
    "namaz-fzylt-hmd-ayh",
    "Prayer for Forgiveness"
  ],
  [
    "namaz-hady-alyh-alslam",
    "3rd Whispered Prayer of the Fearful (Munajaat al Khaefeen)"
  ],
  [
    "namaz-hsyn-alyh-alslam",
    "Namaz of Imam Ali (a.s.)"
  ],
  [
    "namaz-jvad-alyh-alslam",
    "2nd Whispered Prayer of the Complainers (Munajaat al Shakeen)"
  ],
  [
    "namaz-mjtby-alyh-alslam",
    "Dua Faraj (Release from Grief)"
  ],
  [
    "namaz-mvsy-bn-jafr",
    "1st Whispered Prayer of the Repenters (Munajaat al Taebeen)"
  ],
  [
    "namaz-rza-alyh-alslam",
    "Merits of Fridays"
  ],
  [
    "namaz-sadq-alyh-alslam",
    "Dua Amaan (The Supplication for Security)"
  ],
  [
    "namaz-sahb-alzman-alyh",
    "Ziyarah of Amir al Muminin (a) on Sundays"
  ],
  [
    "namaz-sayr-adab",
    "Prayer for the Night of Burial"
  ],
  [
    "namaz-taqyb-asha-nql",
    "Taqibaat e Namaz e Fajr"
  ],
  [
    "namaz-taqyb-asr-nql",
    "Taqibaat e Namaz e Isha"
  ],
  [
    "namaz-vqt-tlva-ghrvb",
    "The Supplication on Sundays"
  ],
  [
    "namaz-yk-shnbh-an",
    "Prayers & Du'as of Night of Eid ul Fitr"
  ],
  [
    "namaz-zyn-alaabdyn-alyh",
    "Supplication for Release from Prison"
  ],
  [
    "sahifa-chharshnbh",
    "The Supplication on Fridays"
  ],
  [
    "sahifa-dvshnbh",
    "The Supplication on Wednesdays"
  ],
  [
    "sahifa-hllal-shyfh-mkrmh",
    "Dua Ya Uddati"
  ],
  [
    "sahifa-jmah",
    "Aamal of Zuhr Prayers on Friday"
  ],
  [
    "sahifa-pnjshnbh",
    "Recommended Rites of Friday"
  ],
  [
    "sahifa-sh-shnbh",
    "The Supplication on Thursdays"
  ],
  [
    "sahifa-shnbh",
    "The Supplication on Mondays"
  ],
  [
    "sahifa-ykshnbh",
    "The Supplication on Tuesdays"
  ],
  [
    "ziyarat-aly-alnqy-alyh",
    "Ziyarah of the Imams in al Baqi"
  ],
  [
    "ziyarat-amyralmvmnyn-alyh-alslam",
    "Ziyarah of Imam al Mahdi (a.t.f.s.) on Friday"
  ],
  [
    "ziyarat-aymh-bqya-alyhm",
    "Ziyarah of the Head of Imam Husayn (a) in the Tomb of Imam Ali(a) and Masjid al Hannanah"
  ],
  [
    "ziyarat-fzylt-hmzh-alyh",
    "Merits and Methods of Visiting Imam Ali ibn Moosa al Reza"
  ],
  [
    "ziyarat-fzylt-nymh-an",
    "Eid Prayer"
  ],
  [
    "ziyarat-hmzh-alyh-alslam",
    "First Form of Ziyarah of the Famous Ziyarah of Ashura"
  ],
  [
    "ziyarat-hsn-alyh-alslam",
    "9th Whispered Prayer of the Lovers (Munajaat al Muhibbeen)"
  ],
  [
    "ziyarat-hsn-askry-alyh",
    "Ziyarah of Imam al Husayn (a) on Mondays"
  ],
  [
    "ziyarat-hsyn-alyh-alslam",
    "10th Whispered Prayer of Those Asking for Mediation (Munajaat al Mutawassileen)"
  ],
  [
    "ziyarat-jamah-zyart-svm",
    "Dua Alqamah"
  ],
  [
    "ziyarat-jamea",
    "Ziyarah of Imam al Jawad"
  ],
  [
    "ziyarat-jlalt-syd-mhmd",
    "Ziyarah of Imam Ali al Naqi al Hadi"
  ],
  [
    "ziyarat-jnab-fatmh-bnt",
    "Merits and Method of Visiting Imam al Husayn's Tomb"
  ],
  [
    "ziyarat-mvsy-kazm-rza",
    "11th Whispered Prayer of the Utterly Poor (Munajaat al Muftaqireen)"
  ],
  [
    "ziyarat-qtah-ay-qsydh",
    "Ziyarah on the Holy Prophet's Birthday"
  ],
  [
    "ziyarat-rjybyh-alhmd-allh",
    "(E) Thirteenth of Rajab"
  ],
  [
    "ziyarat-rsvl-sly-allh",
    "7th Whispered Prayer of the Obedient (Munajaat al Mutieena Lillah)"
  ],
  [
    "ziyarat-shhday-ahd",
    "Method of Visiting Imam al Reza"
  ],
  [
    "ziyarat-slvat-br-rsvl",
    "Merits and Method of Visiting the Tomb of Imam Ali - Ameerul Momeneen"
  ],
  [
    "ziyarat-vdaa-rsvl-sly",
    "Ziyarah of the Imams of Samarra and the Rites of the Sardaab"
  ],
  [
    "ziyarat-zhra-alyha-alslam",
    "8th Whispered Prayer of the Devotees (Munajaat al Murideen)"
  ],
  [
    "ziyarat-zkr-sayr-zyarat",
    "The Whispered Prayer (Munajat) of Ameerul Momeneen (a)"
  ],
  [
    "ziyarat-zman-alyh-alslam",
    "12th Whispered Prayer of the Knowers (Munajaat al Aarifeen)"
  ],
  [
    "ziyarat-zyn-alaabdyn-baqr",
    "Ziyarah of Imam Hasan al Askari (a) on Thursday"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('calendar and practice titles retain unrelated imports only as historical metadata', () => {
 const c=loadCorpus();
 const cases = [
  [
    "amal-aamal-mkhsvsh-shaban",
    "Fifteenth Night of Shaban"
  ],
  [
    "amal-aamal-nymh",
    "Other Aamal of the First Night"
  ],
  [
    "amal-aamal-shaban",
    "General Aamal in Shaban"
  ],
  [
    "amal-aamal-sy-am",
    "Aamal of Shab Qadr"
  ],
  [
    "amal-aamal-syzdhm-rmzan",
    "Aamal of the Last Ten Nights of Ramadhan"
  ],
  [
    "amal-adab-byt-alkhla",
    "Ritual Ablution (Wuzu)"
  ],
  [
    "amal-adab-msjd-rftn",
    "Dua Maknoon and Its Merits"
  ],
  [
    "amal-adab-vzv",
    "Etiquettes of Prayers"
  ],
  [
    "amal-akhr-shaban-rmzan",
    "First Day of Shaban"
  ],
  [
    "amal-ayam-albyz-rjb",
    "Dua al Hajj"
  ],
  [
    "amal-byan-ankh-aashvra",
    "The Seventh of Dhu'l-Hijjah"
  ],
  [
    "amal-byst",
    "Miscellaneous Aamal for the 21st Night"
  ],
  [
    "amal-daa-rfa-pshymany",
    "Special Qualities of Some the Qur'anic Chapters and Verses"
  ],
  [
    "amal-daahay-sjdh-shkr",
    "Etiquettes and Supplications Pertaining to Death"
  ],
  [
    "amal-fzylt-aamal-nymh",
    "(I) Remaining Aamal of Laylat al Mab'as"
  ],
  [
    "amal-fzylt-dhvalarz-aamal",
    "The Twenty-Fifth of Shawwal"
  ],
  [
    "amal-fzylt-jmah",
    "Dedication of Names of the Holy Prophet and Imams to Days of the Week"
  ],
  [
    "amal-fzylt-kyfyt-sjdh",
    "Verses to Restore the Lost Things"
  ],
  [
    "amal-fzylt-msvak",
    "Etiquettes of Attending Mosques"
  ],
  [
    "amal-fzylt-shaban",
    "Third of Shaban"
  ],
  [
    "amal-fzylt-taqyb",
    "Prayer for Settling the Debts and Saving from Despotic Rulers"
  ],
  [
    "amal-fzylt-thlyl-masvr",
    "Taweez Against Headache & Ear Ache"
  ],
  [
    "amal-khbry-shryf-fzylt",
    "The Rites of Ramadan Nights & Dua al Iftitah"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('remaining clearly unrelated imported titles stay out of current names', () => {
 const c=loadCorpus();
 const cases = [
  [
    "amal-aamal-an",
    "11th, 15th & 23rd of Zilqad"
  ],
  [
    "amal-aamal-mkhsvs-rvzha",
    "(F) Fifteenth of Rajab"
  ],
  [
    "amal-aamal-rvyt-hlal",
    "Aamal-e-Sehar in the Holy Month of Ramadhan"
  ],
  [
    "amal-aamal-shrhay-mbark",
    "Aamal & Duas for the Days of Ramadhan"
  ],
  [
    "amal-amrzsh-gnahan",
    "Dua in the Mornings and Evenings"
  ],
  [
    "dua-daa-dfa-shr",
    "Imam Husayn's Dua in Prayers"
  ],
  [
    "dua-frj-zman-ajl",
    "Dua for Immediate Fulfillment"
  ],
  [
    "dua-sfvan-marvf-alqmh",
    "Ziyarah on the Day of Ashura"
  ],
  [
    "dua-ya-mn-azhr",
    "Dua of Imam Husayn (a) on the Day of Ashura"
  ],
  [
    "dua-ya-mn-kbs",
    "Duas for Each Hour of the Day"
  ],
  [
    "dua-yamn-thl-hady",
    "Imam Ali's Whispered Prayer (Munajat Manzoom)"
  ],
  [
    "namaz-fatmh-alyha-alslam",
    "Namaz of the Rest of the Imams (a.s.)"
  ],
  [
    "namaz-hkayt-nafah-gshaysh",
    "Thanksgiving Prostration (Sajdat al-Shukr)"
  ],
  [
    "namaz-nmazhay-shbhay-rmzan",
    "Last Night of Ramadhan"
  ],
  [
    "namaz-taqyb-sbh-nql",
    "Supplications at Sunrise & Sunset"
  ],
  [
    "ziyarat-valdh-qaym-alyh",
    "Ziyarah of Imam al Mehdi (a)"
  ],
  [
    "ziyarat-zyarthay-sahb-alamr",
    "Ziyarah on the Day & Night of Be'asat (Proclamation)"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('specific prayer titles are not replaced with unrelated general imports', () => {
 const c=loadCorpus();
 const cases = [
  [
    "khavas-hrz-hady-alyh",
    "Hirz e Imam al Mahdi (a)"
  ],
  [
    "khavas-hrz-jafr-sadq",
    "A Famous Dua for Sustenance"
  ],
  [
    "namaz-aamal-jmady-alakhr",
    "Aamal of the Month of Rabi al Saani & Jamadi al Ula"
  ],
  [
    "namaz-adab",
    "An Effective Daily Prayer"
  ],
  [
    "namaz-ayd-ftr",
    "Aamal for the Day of Eid ul Fitr"
  ],
  [
    "namaz-kyfyt-hzar-rkat",
    "First Night of Ramadhan"
  ],
  [
    "namaz-taqybat-mkhtsh-sbh",
    "Dua Before and After Ritual Prayers"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('titles contradicted by the source entry are not used as current names', () => {
 const c=loadCorpus();
 const cases = [
  [
    "item-asharh-2",
    "True Incident for Fulfillment of Desires"
  ],
  [
    "item-asharh-3",
    "6th Whispered Prayer of the Thankful (Munajaat al Shakereen)"
  ],
  [
    "item-asharh-6",
    "Etiquettes of Going to Toilet"
  ],
  [
    "amal-asharh",
    "The Ritual Bathing (Ghusl) of the Deceased"
  ],
  [
    "dua-sahar",
    "Dua Ya Mafzai"
  ],
  [
    "amal-aamal-ta-hfdhm",
    "The Fifteenth of Zilhajj"
  ],
  [
    "amal-byst-sfr",
    "The Last Day of Safar"
  ],
  [
    "ziyarat-tkalyf-zvar-mdynh",
    "Comprehensive Forms of Ziyarah"
  ]
] as const;
 for (const [id, original] of cases) { const item=c.items.get(id)!; assert.equal(item.title.en,null,id); assert.equal(text(c,item.legacy_incorrect_english_title),original,id); }
});

test('the comprehensive prayer includes the preceding source supplication', () => {
 const c=loadCorpus();
 const entry=c.items.get('amal-jama-dnya-akhrt')!;
 const source=c.items.get('amal-fzylt-bsm-allh')!.rows.find(r=>r.id==='r00004-sfe949c29d3dca676')!;
 const note=c.english.get('dua-maknoon')!.paragraphs.find(p=>p.id==='p00006')!;
 assert.match(text(c,note.text), /aforementioned supplicatory utterance/);
 assert.equal(entry.rows.length,2);
 assert.equal(entry.rows[1]!.ar,source.ar);
 assert.equal(entry.rows[1]!.fa,null);
 assert.equal(entry.rows[1]!.kind,'recitation');
});

test('pillar prayer keeps its list continuous across the source boundary', () => {
 const c=loadCorpus(), rows=c.items.get('amal-aamal-stvn')!.rows;
 const row=rows.find(r=>text(c,r.ar).includes('شُعاعُ الشَّمْسِ') && text(c,r.ar).includes('حَفِيفُ الشَّجَرِ'));
 assert.ok(row);
 assert.equal(row.kind,'recitation');
 assert.match(text(c,row.fa),/شعاع خورشید.*خروش آب، و صدای درخت/u);
});

test('English document labels use their own text while preserving imported metadata', () => {
 const c=loadCorpus();
 const cases = [
  ['tr139-rajab-general-dua','THE SERMON ON THE EID AL FITR DAY','Rajab General Dua'],
  ['tr158-monthly-amaal-shabaan','GENERAL TAQIBAAT','Monthly amaal Shabaan'],
  ['tr362-dua-wahdah','NAMAZ OF HOLY PROPHET(S)','Dua Wahdah'],
  ['tr102-dua-3-on-the-night-of-qadr','TASBEEHAT & SALAWAT FOR EVERY DAY IN RAMADHAN','Dua 3 on the night of Qadr'],
  ['tr407-dua-after-salaat-6',"IMAM BAQIR'S (A) DUA",'Dua after Salaat - 6'],
 ] as const;
 for (const [id,label,original] of cases) {
  const doc=c.english.get(id)!;
  assert.ok(text(c,doc.paragraphs[0]!.text).includes(label),id);
  assert.equal(text(c,doc.display_title?.en),label,id);
  assert.equal(text(c,doc.source_metadata.title),original,id);
 }
});

test('a document covering multiple Ramadan dates does not claim a single date as its title', () => {
 const c=loadCorpus(), doc=c.english.get('14th-night-ramadan')!;
 const content=text(c,doc.paragraphs[0]!.text);
 assert.match(content,/THE 6TH OF RAMADAN/);
 assert.match(content,/THE 13TH NIGHT OF RAMADHAN/);
 assert.match(content,/THE 14TH NIGHT OF RAMADAN/);
 assert.equal(doc.display_title?.en,null);
 assert.equal(text(c,doc.source_metadata.title),'The 14th Night of Ramadan');
});

test('item titles reuse matching headings from existing English documents', () => {
 const c=loadCorpus();
 const cases = [
  ['amal-jama-dnya-akhrt','dua-maknoon','p00006','COMPREHENSIVE DUA FOR THE WORLD & HEREAFTER','Dua for Fulfillment of Wishes'],
  ['amal-tsbyhat-slvat-rmzan','tr102-dua-3-on-the-night-of-qadr','p00001','TASBEEHAT & SALAWAT FOR EVERY DAY IN RAMADHAN',"Recitation of the Holy Qur'an in Ramadan"],
 ] as const;
 for(const [id,docId,paragraph,label,original] of cases){
  const item=c.items.get(id)!, doc=c.english.get(docId)!;
  assert.ok(text(c,doc.paragraphs.find(p=>p.id===paragraph)!.text).startsWith(label),id);
  assert.equal(text(c,item.title.en),label,id);
  assert.equal(text(c,item.legacy_incorrect_english_title),original,id);
 }
});

test('the narrated 360-fold formula is Arabic recitation followed by a Persian note', () => {
 const c=loadCorpus(), rows=c.items.get('amal-aaddt-lkl-hvl')!.rows;
 const index=rows.findIndex(r=>text(c,r.ar).startsWith('سُبْحانَ اللّه، وَ الْحَمْدُللّه'));
 assert.ok(index>0);
 assert.equal(rows[index-1]!.kind,'instruction');
 assert.match(text(c,rows[index-1]!.fa),/سیصدوشصت/);
 assert.equal(rows[index]!.kind,'recitation');
 assert.equal(rows[index]!.fa,null);
 assert.match(text(c,rows[index]!.ar),/لا حَوْلَ وَ لاقُوَّةَ اِلاّ بِاللّه؛/);
 assert.equal(rows[index+1]!.kind,'note');
 assert.match(text(c,rows[index+1]!.fa),/عرضه داشت: پروردگارا بیشتر بفرما/);
});

test('the account introducing the Prophet visitation is a note before the direction and recitation', () => {
 const c=loadCorpus(),rows=c.items.get('ziyarat-rsvl-sly-allh')!.rows;
 const index=rows.findIndex(r=>text(c,r.fa).startsWith('و آن زیارت [زیارت تعلیم داده‌شده به بزنطی]'));
 assert.ok(index>=0);
 assert.equal(rows[index]!.kind,'note');
 assert.match(text(c,rows[index]!.fa),/ابن ابی نصر خدمت حضرت رضا/);
 assert.equal(rows[index+1]!.kind,'instruction');
 assert.match(text(c,rows[index+1]!.fa),/^فرمود می‌گویی:/);
 assert.equal(rows[index+2]!.kind,'recitation');
 assert.match(text(c,rows[index+2]!.ar),/^اَلسَّلامُ عَلَيْكَ يَا رَسُولَ/);
});

test('attributed accounts remain narrative notes instead of recitations', () => {
 const c=loadCorpus();
 const cases = [
  ['amal-aamal-stvn-3','در حدیث معتبر از ابو حمزه ثمالی نقل‌شده'],
  ['ziyarat-fzylt-rza-alyh','فرمود: آری چون روز قیامت شود، چهار نفر از پیشینیان'],
 ] as const;
 for(const [id,prefix] of cases){
  const row=c.items.get(id)!.rows.find(r=>text(c,r.fa).startsWith(prefix));
  assert.ok(row,id);
  assert.equal(row.kind,'note',id);
  assert.equal(row.ar,null,id);
 }
});

test('the third of Shaban has a complete heading, continuous report, and separate direction', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-shaban')!.rows;
 const index=rows.findIndex(r=>text(c,r.fa).trim()==='روز سوّم:');
 assert.ok(index>=0);
 assert.equal(rows[index]!.kind,'heading');
 assert.equal(rows[index+1]!.kind,'note');
 assert.match(text(c,rows[index+1]!.fa),/وکیل حضرت امام حسن عسگری.*بیرون آمد که:/);
 assert.match(text(c,rows[index+1]!.fa),/در روز پنجشنبه سوم شعبان متولّد شد/);
 assert.equal(rows[index+2]!.kind,'instruction');
 assert.match(text(c,rows[index+2]!.fa),/^پس آن روز را روزه بگیر، و این دعا را بخوان:/);
});

for (const [id, phrase] of [
 ['amal-aamal-stvn-3','مؤلّف گوید: این مقام'],
 ['amal-fzylt-tsbyh-trbt','و به روایت دیگر، اگر با ذکر'],
 ['hadith-asnad-hdys-ksa','در این سند بزرگانی همچون'],
 ['khavas-aymny-svkhtn-bdy','گفت: زیرا از رسول خدا'],
] as const) test(`a source sentence remains continuous in ${id}`, () => {
 const c=loadCorpus(),rows=c.items.get(id)!.rows;
 const row=rows.find(r=>text(c,r.fa).includes(phrase));
 assert.ok(row,phrase);
 assert.equal(row.kind,'note');
});

test('the first Ramadan night and its first practice have complete headings', () => {
 const c=loadCorpus(),rows=c.items.get('amal-aamal-rvyt-hlal')!.rows;
 const index=rows.findIndex(r=>text(c,r.fa).trim()==='شب اوّل:');
 assert.ok(index>=0);
 assert.equal(rows[index]!.kind,'heading');
 assert.equal(rows[index+1]!.kind,'note');
 assert.match(text(c,rows[index+1]!.fa),/^در‌ان چند عمل مستحب است:/);
 assert.equal(rows[index+2]!.kind,'heading');
 assert.equal(text(c,rows[index+2]!.fa).trim(),'اوّل:');
 assert.equal(rows[index+3]!.kind,'instruction');
 assert.match(text(c,rows[index+3]!.fa),/^استهلال/);
});

test('the threefold visitation formula has its full direction and paired text', () => {
 const c=loadCorpus(),rows=c.items.get('ziyarat-rsvl-sly-allh')!.rows;
 const index=rows.findIndex(r=>text(c,r.fa).trim()==='آنگاه سه بار بگو');
 assert.ok(index>=0);
 assert.equal(rows[index]!.kind,'instruction');
 const prayer=rows[index+1]!;
 assert.equal(prayer.kind,'recitation');
 assert.match(text(c,prayer.ar),/^«إِنَّا للّه وَ إِنَّا إِلَیْهِ رَاجِعُونَ»$/);
 assert.equal(text(c,prayer.fa),'همه از خداییم و به سوی او باز می‌گردیم');
});
