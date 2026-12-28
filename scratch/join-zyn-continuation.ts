import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256} from '../src/text-ids.js';
const cases:Record<string,{left:string,right:string,mode:'fa-space'|'both-space'}>={
 'khavas-hrz-zyn-alaabdyn':{left:'r00005-sef34cc78c3ba2c3e',right:'r00006',mode:'both-space'},
 'item-slvat-br-hsn':{left:'r00002-s85aa1380ba79f059',right:'r00003',mode:'both-space'},
 'sura-khvas-svrh-tvhyd':{left:'r00003-s587ae8bab0215fbf',right:'r00004',mode:'fa-space'},
 'amal-aamal-stvn-3':{left:'r00003-se4f1cdfe15468757',right:'r00004',mode:'both-space'},
 'namaz-sayr-adab':{left:'r00004-se656eb44999bf14d',right:'r00005',mode:'both-space'},
};
const item=process.argv[2],choice=item?cases[item]:undefined;if(!item||!choice)throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
layout.merges??=[];if(layout.merges.some((m:any)=>m.left===choice.left||m.right===choice.right))throw new Error('Join already exists or conflicts');
layout.merges.push({left:choice.left,right:choice.right,checked:true,spacing:{mode:choice.mode,reason:'Separate words at the source row boundary.'}});
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertion lineage and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
