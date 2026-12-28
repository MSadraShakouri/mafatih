import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256} from '../src/text-ids.js';
const item='ziyarat-tkalyf-zvar-mdynh',base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const source=plan.sources.find((s:any)=>s.row==='r00002'&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row==='r00002');
if(!source||source.cuts.length!==3||source.cuts[0]!==36||source.cuts[1]!==258||source.kinds.join(',')!=='instruction,note,instruction,note'||row.output[0].kind!=='instruction'||row.output[0].fa?.source!=='fa'||row.output[0].fa?.part!==0)throw new Error('Unexpected plan');
source.kinds[0]='note';row.output[0].kind='note';layout.plan_sha256=sha256(JSON.stringify(plan));
const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);
verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();
for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)
 changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log('Verified source, layout and earlier editorial insertions');
if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
