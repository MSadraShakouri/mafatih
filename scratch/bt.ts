import { loadCorpusAtCommit } from '../src/git-corpus.js';
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0');
for(const item of ['khavas-tfal-qran-mjyd']){
 const it=base.items.get(item)!;
 for(const r of it.rows) for(const lang of ['ar','fa'] as const) if(r[lang]) console.log(r.id,lang,JSON.stringify(base.texts.get(r[lang]!)));
}
