import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['item-avl-taqybat-mshtrk','dua-svm-daahay-vqt','amal-aamal-jmah-2','amal-aamal-stvn'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const src=(id:string,lang:'ar'|'fa')=>plan.sources.find((s:any)=>s.row===id&&s.language===lang);
const lay=(id:string)=>layout.rows.find((r:any)=>r.row===id);
function expect(id:string,lang:'ar'|'fa',cuts:number[],kinds:string[]){const s=src(id,lang);if(!s||JSON.stringify(s.cuts)!==JSON.stringify(cuts)||JSON.stringify(s.kinds)!==JSON.stringify(kinds))throw new Error('Unexpected plan '+id+'/'+lang);return s;}
function cp(id:string,lang:'ar'|'fa',mark:string){const v=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]),i=v.indexOf(mark);if(i<0||v.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous '+mark);return codePoints(v.slice(0,i)).length;}
const aid=(part:number)=>({source:'ar',part}),fid=(part:number)=>({source:'fa',part});
const rowid=(id:string,ar:any,fa:any,kind:string)=>id+'-s'+sha256(JSON.stringify({row:id,ar,fa,kind})).slice(0,16);
if(item==='item-avl-taqybat-mshtrk'){
 const s=expect('r00019','fa',[140,352,421],['recitation','recitation','recitation','recitation']);const ar=expect('r00019','ar',[53],['instruction','recitation']);void ar;
 s.cuts=[];s.kinds=['recitation'];const r=lay('r00019');if(r.output.length!==6)throw new Error('Unexpected layout');r.output=[r.output[0],{ar:aid(1),fa:fid(0),kind:'recitation'}];
}else if(item==='dua-svm-daahay-vqt'){
 expect('r00012','fa',[],['note']);expect('r00013','fa',[33],['note','note']);
 if(!Array.isArray(layout.merges)||layout.merges.some((m:any)=>m.left==='r00012'))throw new Error('Unexpected merges');
 layout.merges.push({left:'r00012',right:'r00013-s29f78d985229d34c',checked:true,spacing:{mode:'fa-space',reason:'Separate Persian words at the source row boundary.'}});
}else if(item==='amal-aamal-jmah-2'){
 expect('r00003','fa',[181],['instruction','note']);const a=expect('r00004','ar',[],['recitation']);expect('r00004','fa',[],['recitation']);
 a.cuts=[cp('r00004','ar','اللّٰهُمَّ إِنِّى تَعَمَّدْتُ')];a.kinds=['note','recitation'];lay('r00004').output=[{ar:null,fa:aid(0),kind:'note'},{ar:aid(1),fa:fid(0),kind:'recitation'}];
 const six=expect('r00006','fa',[58,172],['note','instruction','note']);six.cuts=[58,172,cp('r00006','fa','پس از')];six.kinds=['note','instruction','heading','instruction'];
 lay('r00006').output=six.kinds.map((kind:string,part:number)=>({ar:null,fa:fid(part),kind}));
 const seven=expect('r00007','ar',[],['instruction']);const fa=expect('r00007','fa',[],['recitation']);seven.cuts=[cp('r00007','ar','«فَبِأَیِّ')];seven.kinds=['instruction','quotation'];fa.kinds=['quotation'];
 lay('r00007').output=[{ar:null,fa:aid(0),kind:'instruction'},{ar:aid(1),fa:fid(0),kind:'quotation'}];
 if(!Array.isArray(layout.merges))throw new Error('Missing existing merges');
 layout.merges.push({left:'r00003-s1b27bb8c75bc48e1',right:rowid('r00004',null,aid(0),'note'),checked:true,spacing:{mode:'fa-space',reason:'Separate Persian words at the source row boundary.'}});
 layout.merges.push({left:rowid('r00006',null,fid(3),'instruction'),right:rowid('r00007',null,aid(0),'instruction'),checked:true,spacing:{mode:'fa-space',reason:'Separate Persian words at the source row boundary.'}});
}else{
 expect('r00009','ar',[97,127],['recitation','instruction','recitation']);expect('r00009','fa',[95],['recitation','recitation']);
 const r=lay('r00009');if(r.output.length!==5)throw new Error('Unexpected layout');r.output=[{ar:aid(0),fa:fid(0),kind:'recitation'},{ar:null,fa:aid(1),kind:'instruction'},{ar:aid(2),fa:fid(1),kind:'recitation'}];
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertion lineage and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
