import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['item-qsh-ahmy-mn','item-slvat-br-hsn','ziyarat-vrvd-an-qm','dua-svm-daahay-vqt'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const src=(id:string,lang:'ar'|'fa')=>plan.sources.find((s:any)=>s.row===id&&s.language===lang);
const lay=(id:string)=>layout.rows.find((r:any)=>r.row===id);
function expect(id:string,lang:'ar'|'fa',cuts:number[],kinds:string[]){const s=src(id,lang);if(!s||JSON.stringify(s.cuts)!==JSON.stringify(cuts)||JSON.stringify(s.kinds)!==JSON.stringify(kinds))throw new Error('Unexpected plan '+id+'/'+lang);return s;}
function cp(id:string,lang:'ar'|'fa',mark:string){const v=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]),i=v.indexOf(mark);if(i<0||v.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous '+mark);return codePoints(v.slice(0,i)).length;}
const aid=(part:number)=>({source:'ar',part}),fid=(part:number)=>({source:'fa',part});
const rowid=(id:string,ar:any,fa:any,kind:string)=>id+'-s'+sha256(JSON.stringify({row:id,ar,fa,kind})).slice(0,16);
if(item==='item-qsh-ahmy-mn'){
 for(const id of ['r00003','r00004','r00006','r00007']){
  expect(id,'ar',[],['recitation']).kinds=['quotation'];expect(id,'fa',[],['recitation']).kinds=['quotation'];
  const row=lay(id);if(row.output.length!==1||row.output[0].kind!=='recitation')throw new Error('Unexpected poetry layout');row.output[0].kind='quotation';
 }
}else if(item==='item-slvat-br-hsn'){
 const fa=expect('r00002','fa',[242],['recitation','recitation']);expect('r00002','ar',[615],['recitation','recitation']);
 fa.cuts=[cp('r00002','fa','پدر و مادرم به فدایت')];
}else if(item==='ziyarat-vrvd-an-qm'){
 const ar=expect('r00003','ar',[276],['note','note']),fa=expect('r00003','fa',[],['note']);
 ar.cuts=[276,cp('r00003','ar','لا إِلَهَ إِلّا اللّه حِصْنِی')];ar.kinds=['note','note','quotation'];fa.kinds=['quotation'];
 lay('r00003').output=[{ar:null,fa:aid(0),kind:'note'},{ar:null,fa:aid(1),kind:'note'},{ar:aid(2),fa:fid(0),kind:'quotation'}];
}else{
 const first=expect('r00001','fa',[],['note']),ar=expect('r00002','ar',[],['instruction']),fa=expect('r00002','fa',[],['note']);
 first.cuts=[cp('r00001','fa','اول:'),cp('r00001','fa','از حضرت امام صادق')];first.kinds=['note','heading','note'];
 lay('r00001').output=first.kinds.map((kind:string,part:number)=>({ar:null,fa:fid(part),kind}));
 ar.cuts=[cp('r00002','ar','اللّه اکبر،'),cp('r00002','ar','و سه مرتبه'),cp('r00002','ar','بِاللّه اَخْرُجُ')];ar.kinds=['note','recitation','instruction','recitation'];fa.kinds=['recitation'];
 lay('r00002').output=[{ar:null,fa:aid(0),kind:'note'},{ar:aid(1),fa:null,kind:'recitation'},{ar:null,fa:aid(2),kind:'instruction'},{ar:aid(3),fa:fid(0),kind:'recitation'}];
 layout.merges.push({left:rowid('r00001',null,fid(2),'note'),right:rowid('r00002',null,aid(0),'note'),checked:true,spacing:{mode:'fa-space',reason:'Separate Persian words at the source row boundary.'}});
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertion lineage and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
