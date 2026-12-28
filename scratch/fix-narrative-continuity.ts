import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['dua-svm-daahay-vqt','item-srfh-drd-shkm','amal-aamal-stvn','ziyarat-adab-mkhsvs-hsyn'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const src=(id:string,lang:'ar'|'fa')=>plan.sources.find((s:any)=>s.row===id&&s.language===lang);
const lay=(id:string)=>layout.rows.find((r:any)=>r.row===id);
function expect(id:string,lang:'ar'|'fa',cuts:number[],kinds:string[]){const s=src(id,lang);if(!s||JSON.stringify(s.cuts)!==JSON.stringify(cuts)||JSON.stringify(s.kinds)!==JSON.stringify(kinds))throw new Error('Unexpected plan '+id+'/'+lang);return s;}
function cp(id:string,lang:'ar'|'fa',mark:string){const v=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]),i=v.indexOf(mark);if(i<0||v.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous '+mark);return codePoints(v.slice(0,i)).length;}
const aid=(part:number)=>({source:'ar',part}),fid=(part:number)=>({source:'fa',part});
const rowid=(id:string,ar:any,fa:any,kind:string)=>id+'-s'+sha256(JSON.stringify({row:id,ar,fa,kind})).slice(0,16);
const add=(left:string,right:string,mode:'fa-space'|'both-space')=>{layout.merges??=[];layout.merges.push({left,right,checked:true,spacing:{mode,reason:'Separate words at the source row boundary.'}});};
if(item==='dua-svm-daahay-vqt'){
 const eight=expect('r00008','fa',[68],['note','note']),nine=expect('r00009','fa',[],['instruction']);
 eight.cuts=[68,cp('r00008','fa','از حضرت امام صادق')];eight.kinds=['note','heading','note'];
 lay('r00008').output=eight.kinds.map((kind:string,part:number)=>({ar:null,fa:fid(part),kind}));
 nine.kinds=['note'];lay('r00009').output=[{ar:null,fa:fid(0),kind:'note'}];
 add(rowid('r00008',null,fid(2),'note'),'r00009','fa-space');
}else if(item==='item-srfh-drd-shkm'){
 expect('r00001','fa',[11],['heading','note']);expect('r00002','fa',[19,75],['note','quotation','note']);
 add('r00001-sd0076416ed435839','r00002-s16b235f3fb54b1a5','fa-space');
}else if(item==='ziyarat-adab-mkhsvs-hsyn'){
 const ar=expect('r00026','ar',[96,142,188,229,278],['note','recitation','recitation','recitation','recitation','recitation']);
 expect('r00026','fa',[],['recitation']);ar.cuts=[cp('r00026','ar','سُبْحانَ ذِي الْجَلالِ')];ar.kinds=['note','recitation'];
 lay('r00026').output=[{ar:null,fa:aid(0),kind:'note'},{ar:aid(1),fa:fid(0),kind:'recitation'}];
}else{
 expect('r00007','ar',[],['recitation']);expect('r00007','fa',[],['recitation']);expect('r00008','ar',[],['recitation']);expect('r00008','fa',[],['recitation']);
 expect('r00009','ar',[97,127],['recitation','instruction','recitation']);expect('r00009','fa',[95],['recitation','recitation']);
 add('r00007','r00008','both-space');layout.plan_sha256=sha256(JSON.stringify(plan));
 const preview=compileCanonicalSplit(base,plan,layout),entry=preview.record.rows.find((r:any)=>r.original.id==='r00007');
 if(!entry||entry.results.length!==1)throw new Error('Unable to resolve first merged row');
 add(entry.results[0],rowid('r00009',aid(0),fid(0),'recitation'),'both-space');
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertions and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
