import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256} from '../src/text-ids.js';

const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
let current=loadCorpus();
const changes=new Map<string,string|null>(),newIds:string[]=[];
for(const item of ['namaz-askry-alyh-alslam','namaz-hady-alyh-alslam']){
 const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
 const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
 const source=plan.sources.find((s:any)=>s.row==='r00002'&&s.language==='ar');
 const row=layout.rows.find((r:any)=>r.row==='r00002');
 if(!source || JSON.stringify(source.cuts)!=='[13]' || source.kinds[0]!=='instruction' ||
    JSON.stringify(row.output[0])!==JSON.stringify({ar:{source:'ar',part:0},fa:null,kind:'instruction'}))
   throw new Error(item+': draft no longer matches reviewed case');
 source.kinds[0]='heading';
 row.output[0]={ar:null,fa:{source:'ar',part:0},kind:'heading'};
 layout.plan_sha256=sha256(JSON.stringify(plan));
 const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);
 current=prepared.corpus;
 verifyCanonicalResult(base,current,plan,layout);
 const errors=validateCorpus(current).errors;
 if(errors.length)throw new Error(errors.join('; '));
 for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)
  changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
 newIds.push(...compiled.texts.keys());
 console.log(item,'verified');
}
if(process.argv.includes('--apply')){commit(current,changes,[],newIds);console.log('Applied both changes in one transaction');}
else console.log('Preview only');
