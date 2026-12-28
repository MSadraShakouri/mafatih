import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['dua-aday-dyn','dua-saat-12','dua-svm-daahay-vqt','item-qsh-ahmy-mn'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
function adjust(id:string,lang:'ar'|'fa',oldCuts:number[],oldKinds:string[],parts:(number|string)[],kinds:string[]){
 const source=plan.sources.find((s:any)=>s.row===id&&s.language===lang),row=layout.rows.find((r:any)=>r.row===id);
 if(JSON.stringify(source.cuts)!==JSON.stringify(oldCuts)||JSON.stringify(source.kinds)!==JSON.stringify(oldKinds))throw new Error('Unexpected plan '+id);
 const original=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]);
 const cuts=parts.map(mark=>{if(typeof mark==='number')return mark;const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous marker '+mark);return codePoints(original.slice(0,i)).length;});
 if(cuts.some((v,i)=>i>0&&cuts[i-1]!>=v)||kinds.length!==cuts.length+1)throw new Error('Invalid cuts '+id);
 source.cuts=cuts;source.kinds=kinds;row.output=kinds.map((kind,part)=>({ar:null,fa:{source:lang,part},kind}));
 return row;
}
if(item==='dua-aday-dyn'){
 adjust('r00001','fa',[],['note'],['از کتاب «نثر اللئالی»','حضرت فرمود، بگو:'],['heading','note','instruction']);
}else if(item==='dua-saat-12'){
 adjust('r00001','ar',[],['note'],['از زرد شدن خورشید'],['heading','note']);
}else if(item==='item-qsh-ahmy-mn'){
 adjust('r00002','fa',[708],['note','note'],[708],['note','instruction']);
}else{
 const fa=plan.sources.find((s:any)=>s.row==='r00011'&&s.language==='fa');
 if(!fa||fa.cuts.length||fa.kinds.join(',')!=='recitation')throw new Error('Unexpected Persian witness');
 const row=adjust('r00011','ar',[],['note'],['از امام رضا','بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ'],['heading','note','recitation']);
 row.output[2]={ar:{source:'ar',part:2},fa:{source:'fa',part:0},kind:'recitation'};
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified canonical reconstruction and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
