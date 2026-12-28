import fs from 'node:fs';
import { loadCorpus } from '../src/corpus.js';
import { loadCorpusAtCommit } from '../src/git-corpus.js';
import { compileCanonicalSplit } from '../src/split-canonical.js';
import { prepareDevelopmentRevision } from '../src/row-revision.js';
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
const current=loadCorpus('data');
for(const item of process.argv.slice(2)){
  const plan=JSON.parse(fs.readFileSync(`agent-work/agent-3/plans/${item}.json`,'utf8'));
  const layout=JSON.parse(fs.readFileSync(`agent-work/agent-3/layouts/${item}.json`,'utf8'));
  const compiled=compileCanonicalSplit(base,plan,layout);
  const prep=prepareDevelopmentRevision(base,current,item,compiled);
  console.log('###',item,'rows',compiled.item.rows.length,'insertions',prep.record.insertions?.length??0,'aliases',prep.record.aliases?.length??0);
  for(const r of compiled.item.rows){
    const ar=r.ar?compiled.texts.get(r.ar)??current.texts.get(r.ar):null;
    const fa=r.fa?compiled.texts.get(r.fa)??current.texts.get(r.fa):null;
    console.log(' ',r.id,r.kind,'AR:',ar===null?'-':ar.slice(0,70),'| FA:',fa===null?'-':fa.slice(0,50));
  }
}
