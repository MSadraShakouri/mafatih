import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];
const cases:Record<string,Array<[string,number]>>={
 'namaz-astghash-fatmh-alyha':[['r00001',1]],
 'namaz-vqt-tlva-ghrvb':[['r00003',2],['r00009',1]],
 'ziyarat-chharm-shbhay-qdr':[['r00006',1],['r00009',1]],
 'namaz-adab':[['r00001',1],['r00002',1],['r00004',1]],
 'namaz-hajt-nvh-alyh':[['r00008',1],['r00009',1],['r00010',1],['r00016',1],['r00017',1],['r00018',1],['r00019',1]],
 'namaz-khvf-zalm':[['r00003',1]],
 'namaz-sayr-adab':[['r00001',1],['r00004',1],['r00011',1]],
 'namaz-astkharh-zat-alrqaa':[['r00001',1],['r00006',1]],
 'amal-aamal-msjd-kvfh':[['r00003',1],['r00004',1],['r00007',2],['r00011',1],['r00012',1]],
 'amal-aamal-stvn-3':[['r00007',1],['r00011',1]],
 'ziyarat-adab-mkhsvs-hsyn':[['r00022',1]],
 'ziyarat-rsvl-sly-allh':[['r00006',1]],
};
if(!item||!cases[item])throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
for(const [id,arPart] of cases[item]!){
 const ar=plan.sources.find((s:any)=>s.row===id&&s.language==='ar'),fa=plan.sources.find((s:any)=>s.row===id&&s.language==='fa'),row=layout.rows.find((r:any)=>r.row===id);
 if(!ar||!fa||!row)throw new Error('Missing source '+id);
 if(!((item==='amal-aamal-msjd-kvfh'&&id==='r00012')||(item==='ziyarat-rsvl-sly-allh'&&id==='r00006'))&&(fa.cuts.length||fa.kinds.join(',')!=='recitation'))throw new Error('Unexpected Persian source '+id);
 if((item==='amal-aamal-msjd-kvfh'&&id==='r00012')||(item==='ziyarat-rsvl-sly-allh'&&id==='r00006')){
  const expected=item==='amal-aamal-msjd-kvfh'?'[7,511]':'[8,184]';const expectedFa=item==='amal-aamal-msjd-kvfh'?'[307]':'[257]';
  if(JSON.stringify(ar.cuts)!==expected||JSON.stringify(fa.cuts)!==expectedFa||ar.kinds.join(',')!=='instruction,recitation,recitation'||fa.kinds.join(',')!=='recitation,recitation'||row.output.length!==5)throw new Error('Unexpected two-pair source');
  if(item==='ziyarat-rsvl-sly-allh'){
   const original=text(base,base.items.get(item)!.rows.find(r=>r.id===id)!.ar),mark='هٰذَا يَوْمُ السَّبْتِ',i=original.indexOf(mark);
   if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous Saturday marker');ar.cuts=[8,codePoints(original.slice(0,i)).length];
  }
  row.output=[row.output[0],{ar:{source:'ar',part:1},fa:{source:'fa',part:0},kind:'recitation'},{ar:{source:'ar',part:2},fa:{source:'fa',part:1},kind:'recitation'}];
 }else if(item==='namaz-adab'&&id==='r00004'){
  if(JSON.stringify(ar.cuts)!=='[41,156]'||ar.kinds.join(',')!=='instruction,recitation,recitation')throw new Error('Unexpected two-part Arabic source');
  if(row.output.length!==4||row.output[1].ar?.part!==1||row.output[2].ar?.part!==2||row.output[3].fa?.source!=='fa')throw new Error('Unexpected layout');
  ar.cuts=[41];ar.kinds=['instruction','recitation'];
  row.output=[row.output[0],{ar:{source:'ar',part:1},fa:{source:'fa',part:0},kind:'recitation'}];
 }else if(item==='namaz-astkharh-zat-alrqaa'&&id==='r00001'){
  if(JSON.stringify(ar.cuts)!=='[80,116]'||ar.kinds.join(',')!=='instruction,recitation,recitation')throw new Error('Unexpected two-part Arabic source');
  if(row.output.length!==4||row.output[1].ar?.part!==1||row.output[2].ar?.part!==2||row.output[3].fa?.source!=='fa')throw new Error('Unexpected layout');
  ar.cuts=[80];ar.kinds=['instruction','recitation'];
  row.output=[row.output[0],{ar:{source:'ar',part:1},fa:{source:'fa',part:0},kind:'recitation'}];
 }else{
  const idx=row.output.findIndex((v:any)=>v.kind==='recitation'&&v.ar?.source==='ar'&&v.ar?.part===arPart&&v.fa===null);
  const next=row.output[idx+1];if(idx<0||next?.kind!=='recitation'||next.ar!==null||next.fa?.source!=='fa'||next.fa?.part!==0||ar.kinds[arPart]!=='recitation')throw new Error('Unexpected adjacent prayers '+id);
  row.output[idx].fa={source:'fa',part:0};row.output.splice(idx+1,1);
 }
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
