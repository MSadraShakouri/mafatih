import {loadCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {fieldLineage} from '../src/row-alias-migration.js';
const items=['item-qnvt-hsyn-alyh','khavas-hrz-chyzy-zkhyrh','khavas-hrz-hsn-asgry','khavas-khvas-ql-hvallh','khavas-tfal-qran-mjyd','namaz-askry-alyh-alslam','namaz-hady-alyh-alslam','ziyarat-bad-rza-alyh'];
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),prior=loadCorpusAtCommit('b9f03b28a7854cf9f65ea2313fabb315d277862c'),after=loadCorpus();
for(const id of items) {
 const entries=(c:typeof base)=>{const item=c.items.get(id)!,record=c.rowSplits.get(id)!;return (record.insertions??[]).map(x=>{
 const r=fieldLineage(base,c,id,item,record,x.row,x.language).find(r=>r.start===x.target_start&&r.origin.startsWith('insertion:'));
 if(!r)throw new Error('bad insertion '+id);return {location:r.origin,language:x.language,reason:x.reason};
 });};
 try{const a=entries(prior),b=entries(after),unmatched=[...b];for(const x of a){let i=unmatched.findIndex(y=>JSON.stringify(y)===JSON.stringify(x));if(i<0)throw new Error('previous insertion disappeared or moved: '+JSON.stringify(x));unmatched.splice(i,1)}
 console.log(id,'PASS prior',a.length,'new',unmatched.length,JSON.stringify(unmatched));
 }catch(e){console.error(id,'FAIL',e);process.exitCode=1}
}
