import fs from 'node:fs';
import path from 'node:path';
import {loadCorpus,validateCorpus,text} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {compileCanonicalSplit,verifyCanonicalResult} from '../src/split-canonical.js';
import {prepareDevelopmentRevision} from '../src/row-revision.js';
import {commit,pretty,preserveKeyOrder} from '../src/editor.js';
import {sha256,codePoints} from '../src/text-ids.js';
const item=process.argv[2];if(!['amal-aamal-stvn-3','khavas-aqyqh','amal-akhr-shaban-rmzan','item-avl-taqybat-mshtrk'].includes(item!))throw new Error('Expected known item');
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
const pp=path.resolve('agent-work/agent-3/plans',item+'.json'),lp=path.resolve('agent-work/agent-3/layouts',item+'.json');
const plan=JSON.parse(fs.readFileSync(pp,'utf8')),layout=JSON.parse(fs.readFileSync(lp,'utf8'));
const src=(id:string,lang:'ar'|'fa')=>plan.sources.find((s:any)=>s.row===id&&s.language===lang);
const lay=(id:string)=>layout.rows.find((r:any)=>r.row===id);
function update(id:string,lang:'ar'|'fa',old:number[],oldKinds:string[],next:(number|string)[],kinds:string[]){
 const s=src(id,lang);if(!s||JSON.stringify(s.cuts)!==JSON.stringify(old)||JSON.stringify(s.kinds)!==JSON.stringify(oldKinds))throw new Error('Unexpected plan '+id+'/'+lang);
 const original=text(base,base.items.get(item!)!.rows.find(r=>r.id===id)![lang]);
 s.cuts=next.map(mark=>{if(typeof mark==='number')return mark;const i=original.indexOf(mark);if(i<0||original.indexOf(mark,i+1)!==-1)throw new Error('Missing or ambiguous marker '+mark);return codePoints(original.slice(0,i)).length;});
 if(s.cuts.some((v:number,i:number)=>i>0&&s.cuts[i-1]>=v)||kinds.length!==s.cuts.length+1)throw new Error('Invalid cuts '+id);s.kinds=kinds;
}
const a=(part:number)=>({source:'ar',part}),f=(part:number)=>({source:'fa',part});
const persian=(source:'ar'|'fa',part:number,kind:string)=>({ar:null,fa:{source,part},kind});
const paired=(ar:number,fa:number)=>({ar:a(ar),fa:f(fa),kind:'recitation'});
if(item==='amal-aamal-stvn-3'){
 update('r00003','ar',[237,363,628,758,943],['note','recitation','recitation','recitation','recitation','recitation'],[237,363,628,943],['note','instruction','recitation','recitation','recitation']);
 const fa=src('r00003','fa');if(JSON.stringify(fa.cuts)!=='[256,522]'||fa.kinds.join(',')!=='recitation,recitation,recitation')throw new Error('Unexpected rendering');
 lay('r00003').output=[persian('ar',0,'note'),persian('ar',1,'instruction'),paired(2,0),paired(3,1),paired(4,2)];
}else if(item==='khavas-aqyqh'){
 update('r00003','ar',[61,104,426,503],['recitation','instruction','recitation','recitation','recitation'],[61,104,'«إِنَّ صَلاٰتِي'],['recitation','instruction','recitation','recitation']);
 const fa=src('r00003','fa');if(JSON.stringify(fa.cuts)!=='[160]'||fa.kinds.join(',')!=='recitation,recitation')throw new Error('Unexpected rendering');
 lay('r00003').output=[{ar:a(0),fa:null,kind:'recitation'},persian('ar',1,'instruction'),paired(2,0),paired(3,1)];
}else if(item==='amal-akhr-shaban-rmzan'){
 update('r00001','ar',[127,462,764,869],['note','recitation','recitation','recitation','recitation'],[127,764,869],['note','recitation','recitation','recitation']);
 const fa=src('r00001','fa');if(JSON.stringify(fa.cuts)!=='[597,689]'||fa.kinds.join(',')!=='recitation,recitation,recitation')throw new Error('Unexpected rendering');
 lay('r00001').output=[persian('ar',0,'note'),paired(1,0),paired(2,1),paired(3,2)];
}else{
 update('r00002','ar',[32,103,216,284],['instruction','recitation','recitation','recitation','recitation'],[32,284],['instruction','recitation','recitation']);
 update('r00002','fa',[245,400,440],['recitation','recitation','recitation','recitation'],[245],['recitation','recitation']);
 lay('r00002').output=[persian('ar',0,'instruction'),paired(1,0),paired(2,1)];
 update('r00003','ar',[105,115],['instruction','instruction','recitation'],['أَسْتَغْفِرُ اللّٰهَ',105,115],['instruction','recitation','instruction','recitation']);
 update('r00003','fa',[],['recitation'],['خدایا مرا از جانب خود راهنمایی کن'],['recitation','recitation']);
 lay('r00003').output=[persian('ar',0,'instruction'),paired(1,0),persian('ar',2,'instruction'),paired(3,1)];
 const row=lay('r00037'),ar=src('r00037','ar'),fa=src('r00037','fa');
 if(JSON.stringify(ar.cuts)!=='[16]'||ar.kinds.join(',')!=='instruction,recitation'||fa.cuts.length||fa.kinds.join(',')!=='recitation'||row.output.length!==3)throw new Error('Unexpected r00037');
 row.output=[row.output[0],paired(1,0)];
}
layout.plan_sha256=sha256(JSON.stringify(plan));const compiled=compileCanonicalSplit(base,plan,layout),prepared=prepareDevelopmentRevision(base,current,item!,compiled);verifyCanonicalResult(base,prepared.corpus,plan,layout);
const errors=validateCorpus(prepared.corpus).errors;if(errors.length)throw new Error(errors.join('; '));
const changes=new Map<string,string|null>();for(const [file,value] of [[pp,plan],[lp,layout],[path.resolve('data/items',item+'.json'),compiled.item],[path.resolve('data/row-splits',item+'.json'),prepared.record]] as const)changes.set(file,pretty(preserveKeyOrder(JSON.parse(fs.readFileSync(file,'utf8')),value)));
console.log(item,'verified source and corpus');if(process.argv.includes('--apply')){commit(prepared.corpus,changes,[],[...compiled.texts.keys()]);console.log('Applied');}
