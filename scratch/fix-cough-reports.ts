import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['dua-hshtm-daahay-vardh','amal-aamal-an','namaz-item-3','item-srfh-drd-shkm'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
function adjust(id:string,lang:'ar'|'fa',oldCuts:number[],oldKinds:string[],parts:(number|string)[],kinds:string[],arabic:number[]=[]){
 const source=plan.sources.find((s:any)=>s.row===id&&s.language===lang),row=layout.rows.find((r:any)=>r.row===id);
 if(JSON.stringify(source.cuts)!==JSON.stringify(oldCuts)||JSON.stringify(source.kinds)!==JSON.stringify(oldKinds))throw new Error('Unexpected plan '+id);
 const original=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]);
 const cuts=parts.map(mark=>{if(typeof mark==='number')return mark;const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous marker '+mark);return codePoints(original.slice(0,i)).length;});
 if(cuts.some((v,i)=>i>0&&cuts[i-1]!>=v)||kinds.length!==cuts.length+1)throw new Error('Invalid cuts '+id);
 source.cuts=cuts;source.kinds=kinds;row.output=kinds.map((kind,part)=>arabic.includes(part)?{ar:{source:lang,part},fa:null,kind}:{ar:null,fa:{source:lang,part},kind});
}
if(item==='item-srfh-drd-shkm'){
 adjust('r00001','fa',[],['note'],['دعای'],['heading','note']);
 adjust('r00002','fa',[],['note'],['اللّهمَّ أَنْتَ رَجَائِی','که دعایی طولانی است'],['note','quotation','note'],[1]);
 adjust('r00003','fa',[],['note'],['از رسول خدا','و نیز از امیر مؤمنان'],['heading','note','note']);
}else if(item==='dua-hshtm-daahay-vardh'){
 adjust('r00001','fa',[246,412],['instruction','instruction','note'],['از حضرت صادق','باری رفع دردها','بِسْمِ اللّٰهِ وَ بِاللّه',246,'اَللّٰهُمَّ فَرِّجْ عَنِّی',412],['heading','note','instruction','recitation','instruction','recitation','instruction'],[3,5]);
 adjust('r00004','ar',[78],['recitation','note'],[78],['recitation','instruction'],[0]);
 adjust('r00006','fa',[102,342],['instruction','recitation','note'],[102,342],['instruction','recitation','instruction'],[1]);
}else if(item==='amal-aamal-an'){
 adjust('r00001','fa',[57,100],['note','note','note'],['روز بسیار مبارکی',57,'روزه که ثواب',100,'خواندن نماز حضرت فاطمه'],['heading','note','heading','note','heading','note']);
 adjust('r00004','fa',[168],['instruction','instruction'],['دو رکعت نماز',168,'هرکه از ستمگری'],['heading','instruction','heading','instruction']);
 adjust('r00007','fa',[109,224],['note','note','note'],[109,'سال صدوچهارده',224,'روز ترویه است'],['note','heading','note','heading','note']);
 const merge=layout.merges.find((m:any)=>m.left==='r00001-s8939275b275c817a'&&m.right==='r00002');if(!merge)throw new Error('Expected original reviewed join');
 const last=layout.rows.find((r:any)=>r.row==='r00001').output.at(-1);if(last.id_scheme||last.kind!=='note'||last.fa?.part!==5||last.fa?.source!=='fa'||last.ar!==null)throw new Error('Unexpected join source');
 merge.left='r00001-s'+sha256(JSON.stringify({row:'r00001',ar:last.ar,fa:last.fa,kind:last.kind})).slice(0,16);
}else{
 adjust('r00003','fa',[],['instruction'],['که حق‌تعالی آن‌ها را عطا می‌کند'],['instruction','note']);
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified canonical reconstruction and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
