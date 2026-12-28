import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['item-adab-msafryn','namaz-jafr-tyar-rhmh','ziyarat-tkalyf-zvar-mdynh'].includes(item!))throw new Error('Expected known item');
const id=item==='item-adab-msafryn'?'r00011':item==='namaz-jafr-tyar-rhmh'?'r00009':'r00002';
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const source=plan.sources.find((s:any)=>s.row===id&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row===id);
const original=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)!.fa);
const cp=(mark:string)=>{const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous marker: '+mark);return codePoints(original.slice(0,i)).length;};
let cuts:number[],kinds:string[],arabicParts:number[];
if(item==='item-adab-msafryn'){
 if(source.cuts.length||source.kinds.join(',')!=='instruction')throw new Error('Unexpected travel plan');
 cuts=['آنچه در سفر','و حال آنکه در روایتی','و پس از نمازهای شکسته','«سُبْحانَ اللّه',' را ترک مکن'].map(cp);
 kinds=['heading','instruction','note','instruction','recitation','instruction'];arabicParts=[4];
}else if(item==='ziyarat-tkalyf-zvar-mdynh'){
 if(JSON.stringify(source.cuts)!=='[36,258]'||source.kinds.join(',')!=='instruction,note,recitation')throw new Error('Unexpected visitation plan');
 cuts=[36,258,cp('و چه خوب گفته‌شده:')];kinds=['instruction','note','instruction','note'];arabicParts=[];
}else{
 if(JSON.stringify(source.cuts)!=='[59]'||source.kinds.join(',')!=='instruction,recitation')throw new Error('Unexpected prayer plan');
 const points=codePoints(original),pairs:number[]=[];
 for(let i=59;i<points.length;i++)if(points[i]==='«'){const end=points.indexOf('»',i+1);if(end<0)throw new Error('Unclosed quote');pairs.push(i,end+1);i=end;}
 if(pairs.length!==16)throw new Error('Expected eight quoted formulas; got '+pairs.length/2);
 cuts=[59,...pairs];kinds=['instruction','note'];arabicParts=[];
 for(let j=0;j<8;j++){arabicParts.push(kinds.length);kinds.push('recitation','note');}
}
if(cuts.some((n,i)=>i>0&&cuts[i-1]!>=n)||kinds.length!==cuts.length+1)throw new Error('Invalid source offsets');
source.cuts=cuts;source.kinds=kinds;row.output=kinds.map((kind,part)=>arabicParts.includes(part)?{ar:{source:'fa',part},fa:null,kind}:{ar:null,fa:{source:'fa',part},kind});
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified canonical reconstruction and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
