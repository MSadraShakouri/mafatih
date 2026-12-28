import { loadCorpus, text } from '../src/corpus.js';
const c=loadCorpus('data');
for(const item of process.argv.slice(2)){
  const it=c.items.get(item)!;
  console.log('###',item,'rows',it.rows.length);
  it.rows.forEach((r,i)=>{
    const ar=r.ar?text(c,r.ar):null, fa=r.fa?text(c,r.fa):null;
    console.log(i,r.id,r.kind,'AR:',ar===null?'-':ar.slice(0,80),'| FA:',fa===null?'-':fa.slice(0,60));
  });
}
