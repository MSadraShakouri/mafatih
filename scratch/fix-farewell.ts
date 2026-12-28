import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item='ziyarat-vdaa-rza-a',base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const source=plan.sources.find((s:any)=>s.row==='r00001'&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row==='r00001');
const original=text(base,base.items.get(item)!.rows.find(r=>r.id==='r00001')!.fa);
const marks=['چون خواستی آن حضرت','سپس این دعا را بخوان:'],positions=marks.map(mark=>{
 const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('marker not unique');return codePoints(original.slice(0,i)).length;
});
if(JSON.stringify(source.cuts)!=='[160]'||source.kinds.join(',')!=='instruction,note'||positions[0]!>=positions[1]!)throw new Error('Unexpected original plan');
source.cuts=positions;source.kinds=['note','instruction','instruction'];
row.output=source.kinds.map((kind:string,part:number)=>({ar:null,fa:{source:'fa',part},kind}));
layout.plan_sha256=sha256(JSON.stringify(plan));
const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);
verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();
for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)
 changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log('Verified source-bound split at',positions.join(', '));
if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
