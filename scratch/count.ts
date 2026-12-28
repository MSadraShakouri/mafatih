import { loadCorpusAtCommit } from '../src/git-corpus.js';
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
for(const item of ['namaz-askry-alyh-alslam','namaz-hady-alyh-alslam','namaz-zyn-alaabdyn-alyh']){
  const it=base.items.get(item)!;
  for(const row of it.rows){
    for(const lang of ['ar','fa'] as const){
      if(row.id==='r00002' && row[lang]){
        const str=base.texts.get(row[lang]!)!;
        console.log(item,'r00002',lang,'len',Array.from(str).length,'start:',Array.from(str).slice(0,30).map((c,i)=>i+':'+c).join(' '));
      }
    }
  }
}
