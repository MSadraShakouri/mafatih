import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256} from '../src/text-ids.js';
const cases:Record<string,{left:string,right:string,mode:'fa-space'|'both-space'|null}>={
 'amal-aamal-msjd-kvfh':{left:'m80bd11cf9dc5ee56475f92c4',right:'r00006',mode:'both-space'},
 'amal-aamal-mkhsvsh-byst':{left:'m489901cc0fc0b21278bfd5f4',right:'r00002-s7912db66cde98eb8',mode:null},
 'amal-aamal-jmah-2':{left:'r00009-s600a3cdf069e0c44',right:'r00010-seb219ae3b3f3af47',mode:'fa-space'},
};
const item=process.argv[2],choice=item?cases[item]:undefined;if(!item||!choice)throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
layout.merges??=[];if(layout.merges.some((m:any)=>m.left===choice.left||m.right===choice.right))throw new Error('Join already exists or conflicts');
layout.merges.push({left:choice.left,right:choice.right,checked:true,...(choice.mode?{spacing:{mode:choice.mode,reason:'Separate words at the source row boundary.'}}:{})});
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source, insertion lineage and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
