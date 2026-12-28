import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';

const item='khavas-sh-prfaydh-vqt',base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const source=plan.sources.find((s:any)=>s.row==='r00001'&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row==='r00001');
const original=text(base,base.items.get(item)!.rows.find(r=>r.id==='r00001')!.fa);
const marker='مانند این است';const index=original.indexOf(marker);
if(index<0||original.indexOf(marker,index+1)!==-1||JSON.stringify(source.cuts)!=='[61]'||source.kinds.join(',')!=='instruction,note')throw new Error('Unexpected original plan or marker');
const offset=codePoints(original.slice(0,index)).length;
source.cuts=[61,offset];source.kinds=['note','recitation','note'];
row.output=[
 {ar:null,fa:{source:'fa',part:0},kind:'note'},
 {ar:{source:'fa',part:1},fa:null,kind:'recitation'},
 {ar:null,fa:{source:'fa',part:2},kind:'note'},
];
layout.plan_sha256=sha256(JSON.stringify(plan));
const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);
verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;
if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();
for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)
 changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log('Verified source-bound split at',offset);
if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
