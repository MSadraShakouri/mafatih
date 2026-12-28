import { loadCorpusAtCommit } from '../src/git-corpus.js';
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
for(const item of (process.argv.slice(2))){
  const it=base.items.get(item)!;
  console.log('###',item);
  for(const r of it.rows){
    const ar=r.ar?base.texts.get(r.ar)!:null, fa=r.fa?base.texts.get(r.fa)!:null;
    console.log(r.id,'AR len',ar?Array.from(ar).length:null,'FA len',fa?Array.from(fa).length:null,'AR start:',ar?Array.from(ar).slice(0,25).join(''):'-');
  }
}
