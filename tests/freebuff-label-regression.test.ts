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
 const i=rows.findIndex(r=>text(c,r.ar).startsWith('وَ حَفِيفُ الشَّجَرِ'));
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
 for (const [ar,fa] of [['جَعْفَرِ بْنِ مُحَمَّدٍ','جعفر بن محمّد صادق'],['مُوسَى بْنِ جَعْفَرٍ','موسی بن جعفر'],['عَلِيِّ بْنِ مُوسَى الرِّضَا','علی بن موسی‌الرضا'],['مُحَمَّدِ بْنِ عَلِيٍّ','محمّد بن علی'],['عَلِيِّ بْنِ مُحَمَّدٍ','علی بن محمّد']]) {
  assert.ok(rows.some(r=>r.ar && r.fa && text(c,r.ar).includes(ar) && text(c,r.fa).includes(fa)),fa);
 }
});
