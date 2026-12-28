import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item='sura-khvas-svrh-tvhyd',base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const source=(id:string)=>plan.sources.find((s:any)=>s.row===id&&s.language==='fa');
const row=(id:string)=>layout.rows.find((r:any)=>r.row===id);
const split=(id:string,marks:string[],old:number[],kinds:string[],arabicPart=-1)=>{
 const s=source(id),r=row(id),original=text(base,base.items.get(item)!.rows.find(r=>r.id===id)!.fa);
 if(JSON.stringify(s.cuts)!==JSON.stringify(old)||s.kinds.some((k:string)=>k!=='note'))throw new Error('Unexpected original plan '+id);
 const offsets=marks.map(mark=>{const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Ambiguous marker '+id);return codePoints(original.slice(0,i)).length;});
 if(offsets.some((n,i)=>i>0&&offsets[i-1]!>=n))throw new Error('Unordered markers');
 s.cuts=offsets;s.kinds=kinds;r.output=kinds.map((kind,part)=>part===arabicPart?{ar:{source:'fa',part},fa:null,kind}:{ar:null,fa:{source:'fa',part},kind});
};
split('r00001',['شیخ کلینی'],[],['heading','note']);
split('r00003',['از موسی بن جعفر','اللّٰهُمَّ','ششم:','شیخ کلینی','هفتم:','و از آن حضرت'],[602,870],['heading','note','recitation','heading','note','heading','note'],2);
const tail=source('r00004'),tailRow=row('r00004');if(tail.cuts.length||tail.kinds.join(',')!=='instruction'||tailRow.output.length!==1||tailRow.output[0].kind!=='instruction')throw new Error('Unexpected final report');
tail.kinds=['note'];tailRow.output[0].kind='note';layout.plan_sha256=sha256(JSON.stringify(plan));
const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log('Verified canonical reconstruction and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
