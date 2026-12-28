import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['amal-aamal-msjd-kvfh','amal-aamal-mkhsvsh-byst','amal-aamal-jmah-2'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const src=(id:string,lang:'ar'|'fa')=>plan.sources.find((s:any)=>s.row===id&&s.language===lang),lay=(id:string)=>layout.rows.find((r:any)=>r.row===id);
function expect(id:string,lang:'ar'|'fa',cuts:number[],kinds:string[]){const s=src(id,lang);if(!s||JSON.stringify(s.cuts)!==JSON.stringify(cuts)||JSON.stringify(s.kinds)!==JSON.stringify(kinds))throw new Error('Unexpected plan '+id+'/'+lang);return s;}
function cp(id:string,mark:string){const v=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)!.fa),i=v.indexOf(mark);if(i<0||v.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous '+mark);return codePoints(v.slice(0,i)).length;}
const fid=(part:number)=>({source:'fa',part});
const add=(left:string,right:string,mode:'fa-space'|'both-space')=>{layout.merges??=[];layout.merges.push({left,right,checked:true,spacing:{mode,reason:'Separate words at the source row boundary.'}});};
if(item==='amal-aamal-msjd-kvfh'){
 add('r00004-se656eb44999bf14d','r00005','both-space');add('r00007-s4151380d7edebf44','r00008','both-space');
}else if(item==='amal-aamal-mkhsvsh-byst'){
 const s=expect('r00001','fa',[456,484,520],['recitation','note','note','note']);expect('r00002','fa',[128,226],['note','note','instruction']);
 s.kinds=['note','note','note','note'];const row=lay('r00001');if(row.output[0].kind!=='recitation')throw new Error('Unexpected layout');row.output[0].kind='note';
 add('r00001-sa021c793590ec5ab','r00002-s16b235f3fb54b1a5','fa-space');
}else{
 const nine=expect('r00009','fa',[231,739],['instruction','recitation','note']);
 nine.cuts=[cp('r00009','شیخ طوسی (رَحمهُ اللّه) فرموده:'),231,cp('r00009','سوره‌های: «اَحقاف»'),cp('r00009','از امام صادق'),cp('r00009','هفتم:'),cp('r00009','پیش از طلوع آفتاب'),739];
 nine.kinds=['heading','note','heading','instruction','note','heading','instruction','note'];
 lay('r00009').output=nine.kinds.map((kind:string,part:number)=>({ar:null,fa:fid(part),kind}));
 const ten=expect('r00010','fa',[56,200,424,648],['recitation','note','note','note','note']);
 ten.cuts=[cp('r00010','و آگاه باش برای خواندن'),cp('r00010','هشتم:'),cp('r00010','غسل جُمعه کند')];ten.kinds=['note','note','heading','note'];
 lay('r00010').output=ten.kinds.map((kind:string,part:number)=>({ar:null,fa:fid(part),kind}));
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertion lineage and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
