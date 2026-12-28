import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256} from '../src/text-ids.js';
const item='ziyarat-kyfyt-rza-alyh',base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
for(const [id,expected] of [['r00004','[36,161]'],['r00024','[65,239,415]'],['r00026','[22]']] as const){
 const ar=plan.sources.find((s:any)=>s.row===id&&s.language==='ar'),fa=plan.sources.find((s:any)=>s.row===id&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row===id);
 if(JSON.stringify(ar.cuts)!==expected||row.output.length!==({'r00004':5,'r00024':6,'r00026':3}[id]))throw Error('Unexpected source '+id);
 if(id==='r00024'){ar.cuts.pop();ar.kinds.pop();}
 const pairs=id==='r00026'?1:2;
 if(fa.kinds.length!==pairs||ar.kinds.length!==pairs+1)throw Error('Unexpected parts');
 row.output=[row.output[0],...Array.from({length:pairs},(_,i)=>({ar:{source:'ar',part:i+1},fa:{source:'fa',part:i},kind:'recitation'}))];
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied; reconstruction, insertion lineage and corpus checks passed');
