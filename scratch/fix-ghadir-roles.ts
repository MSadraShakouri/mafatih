import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['amal-fzylt-tsbyhat-arbah','item-khbr-safy-khadm','khavas-daa-dva-tqvyt','ziyarat-ghdyr'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
function adjust(id:string,oldCuts:number[],oldKinds:string[],parts:(number|string)[],kinds:string[],arabic:number[]=[]){
 const source=plan.sources.find((s:any)=>s.row===id&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row===id);
 if(JSON.stringify(source.cuts)!==JSON.stringify(oldCuts)||JSON.stringify(source.kinds)!==JSON.stringify(oldKinds))throw new Error('Unexpected plan '+id);
 const original=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)!.fa);
 const cuts=parts.map(mark=>{if(typeof mark==='number')return mark;const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous marker '+mark);return codePoints(original.slice(0,i)).length;});
 if(cuts.some((v,i)=>i>0&&cuts[i-1]!>=v)||kinds.length!==cuts.length+1)throw new Error('Invalid cuts '+id);
 source.cuts=cuts;source.kinds=kinds;row.output=kinds.map((kind,part)=>arabic.includes(part)?{ar:{source:'fa',part},fa:null,kind}:{ar:null,fa:{source:'fa',part},kind});
}
if(item==='ziyarat-ghdyr'){
 adjust('r00002',[422,697],['note','note','note'],['بدان که برای این روز شریف','اوّل:','زیارت «امین اللّه»','دوم:','زیارتی است که به سندهای معتبر','چون اراده زیارت نمایی',697,'و شیخ شهید گفته:'],['note','note','heading','note','heading','note','instruction','instruction','note']);
}else if(item==='amal-fzylt-tsbyhat-arbah'){
 adjust('r00002',[216,323,733],['note','note','instruction','note'],[216,323,'پس از هر نماز سی بار بگویید:','سُبْحانَ اللّه، وَ الْحَمْدُ',' که پایه‌های اینها در زمین',733],['note','note','note','instruction','recitation','note','note'],[4]);
 adjust('r00003',[9,155,301,467,766],['note','note','note','note','note','instruction'],[9,155,301,467,766,'کلینی به سند حسن'],['note','note','note','note','note','heading','note']);
}else if(item==='item-khbr-safy-khadm'){
 adjust('r00002',[83,665],['note','recitation','note'],[83,665],['note','note','note']);
 adjust('r00004',[],['instruction'],['و در سفر بگوید:'],['note','instruction']);
}else{
 adjust('r00002',[174],['instruction','instruction'],['یا حَیُّ یا قَیّومُ',174,'سُبْحَانَ مَنْ لاَ یَعْتَدِی',' را،'],['instruction','recitation','instruction','recitation','instruction'],[1,3]);
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified canonical reconstruction and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
