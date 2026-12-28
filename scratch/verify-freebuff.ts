import fs from 'node:fs';
import {loadCorpus} from '../src/corpus.js';
import {loadCorpusAtCommit} from '../src/git-corpus.js';
import {verifyCanonicalResult} from '../src/split-canonical.js';
const items=['item-qnvt-hsyn-alyh','khavas-hrz-chyzy-zkhyrh','khavas-hrz-hsn-asgry','khavas-khvas-ql-hvallh','khavas-tfal-qran-mjyd','namaz-askry-alyh-alslam','namaz-hady-alyh-alslam','ziyarat-bad-rza-alyh','khavas-sh-prfaydh-vqt','amal-syghh-astghfar-fzylt','ziyarat-vdaa-rza-a'];
const base=loadCorpusAtCommit('ffa01da92fbba25731356e8158c295b3824763f0'),current=loadCorpus();
for(const item of items) {
 try {
  const plan=JSON.parse(fs.readFileSync('agent-work/agent-3/plans/'+item+'.json','utf8'));
  const layout=JSON.parse(fs.readFileSync('agent-work/agent-3/layouts/'+item+'.json','utf8'));
  verifyCanonicalResult(base,current,plan,layout);
  console.log(item,'PASS');
 }catch(e){console.log(item,'FAIL',e instanceof Error?e.message:e);process.exitCode=1}
}
