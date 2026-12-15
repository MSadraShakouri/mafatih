// agent-6 follow-up recheck of agent-4's 115 items. READ-ONLY reviewer aid.
// It reads a checked-out integrated snapshot (ROOT) and Git objects; it writes
// only the JSON file named by OUT. It changes no data, plan, layout, review or
// mapping, and it is not an approval of anything.
//
//   cd ROOT && node --import tsx <this file> ROOT HISTORY_TIP OUT
//
// ROOT         working tree of the integrated snapshot (its own src/ is used)
// HISTORY_TIP  agent-4's branch tip: source of every published version of an item.
//              Several commits may be given, separated by commas (for example the
//              follow-up commit and agent-4's tip); their histories are united.
// OUT          path of the result JSON
import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';import {pathToFileURL} from 'node:url';import crypto from 'node:crypto';
const [ROOT,HIST,OUT]=process.argv.slice(2);if(!OUT){console.error('usage: ROOT HISTORY_TIP[,HISTORY_TIP] OUT');process.exit(2);}
const HISTS=HIST.split(',');if(HISTS.some(h=>!/^[0-9a-f]{40}$/.test(h))){console.error('give full 40-character commits');process.exit(2);}
process.chdir(ROOT);
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',maxBuffer:1<<30,stdio:['ignore','pipe','ignore']});
const tryGit=(...a)=>{try{return git(...a);}catch{return null;}};
const imp=f=>import(pathToFileURL(path.join(ROOT,f)).href);
const {loadCorpusAtCommit}=await imp('src/git-corpus.ts');const {verifyCanonicalResult}=await imp('src/split-canonical.ts');const {resolveLegacyRowAnchor}=await imp('web/row-split-anchor.ts');
const manifest=JSON.parse(fs.readFileSync('docs/split-assignments/assignments.json','utf8'));
const BASE=JSON.parse(fs.readFileSync('agent-work/agent-4/registration.json','utf8')).base;
const group=manifest.groups.find(g=>g.agent==='agent-4');
const cp=s=>Array.from(s??'');const sha=s=>crypto.createHash('sha256').update(s,'utf8').digest('hex');
const shardCache=new Map();
const shardAt=(commit,k)=>{const key=commit+k;if(!shardCache.has(key)){const r=commit==='WORK'?fs.readFileSync(`data/texts/${k}.json`,'utf8'):tryGit('show',`${commit}:data/texts/${k}.json`);shardCache.set(key,r?JSON.parse(r):{});}return shardCache.get(key);};
const textAt=(commit,id)=>id==null?null:shardAt(commit,id.slice(1,3))[id];
const cur=id=>textAt('WORK',id);
const base=loadCorpusAtCommit(BASE),current=loadCorpusAtCommit(git('rev-parse','HEAD').trim());
const register=JSON.parse(fs.readFileSync('docs/split-assignments/row-version-findings.json','utf8')).items;
let guards={};try{guards=JSON.parse(fs.readFileSync('agent-work/agent-4/proposals/historical-variant-guards.json','utf8')).items;}catch{}
const HARAKAT=/[\u064B-\u0652\u0670]/gu,PERSIAN_ONLY=/[پچژگ]/u,ARABIC_LETTER=/[\u0621-\u064A\u066E-\u06D3]/gu;
const density=s=>{const l=(s.match(ARABIC_LETTER)||[]).length;return l?(s.match(HARAKAT)||[]).length/l:0;};
const out={format_version:1,kind:'followup-mechanical-audit',by:'agent-6',snapshot:git('rev-parse','HEAD').trim(),frozen_base:BASE,history_tip:HIST,
  note:'Mechanical evidence only. IDs, offsets and counts; no source text. A pass here is not a reading and not an approval.',items:[]};
for(const {item} of group.items){
  const R={item,problems:[],flags:[]};const P=m=>R.problems.push(m),F=m=>R.flags.push(m);
  const bItem=JSON.parse(git('show',`${BASE}:data/items/${item}.json`)),cItem=JSON.parse(fs.readFileSync(`data/items/${item}.json`,'utf8')),rec=JSON.parse(fs.readFileSync(`data/row-splits/${item}.json`,'utf8'));
  const plan=JSON.parse(fs.readFileSync(`agent-work/agent-4/plans/${item}.json`,'utf8')),layout=JSON.parse(fs.readFileSync(`agent-work/agent-4/layouts/${item}.json`,'utf8'));
  const rows=new Map(cItem.rows.map((r,i)=>[r.id,{...r,index:i}]));
  R.source_rows=bItem.rows.length;R.output_rows=cItem.rows.length;R.mapping_format=rec.format_version;
  // 0. item-level fields and frozen originals
  {const {rows:_a,...b}=bItem,{rows:_b,...c}=cItem;if(JSON.stringify(b)!==JSON.stringify(c))P('item fields other than rows differ from the frozen base');}
  if(new Set(cItem.rows.map(r=>r.id)).size!==cItem.rows.length)P('duplicate output row ID');
  const made=new Map();const mark=(row,lang,pos,what)=>{const k=row+'/'+lang;if(!made.has(k))made.set(k,[]);const a=made.get(k);if(a[pos]!==undefined)P(`${k}@${pos}: covered twice`);a[pos]=what;};
  // Frozen rows that already carried a kind at the base are outside the split: they must be carried unchanged.
  // Such a row is either in the mapping (re-split) or carried; an unclassified frozen row must be in the mapping.
  const inMapping=new Set(rec.rows.map(e=>e.original.id));const mappedBase=bItem.rows.filter(b=>inMapping.has(b.id)),carried=bItem.rows.filter(b=>!inMapping.has(b.id));R.rows_carried_unchanged=carried.length;
  for(const b of carried)if(b.kind===undefined)P(`frozen row ${b.id}: unclassified at the base but absent from the mapping`);
  if(rec.rows.length!==mappedBase.length)P(`mapping lists ${rec.rows.length} originals, ${mappedBase.length} of them are frozen rows`);
  mappedBase.forEach((b,i)=>{const e=rec.rows[i];if(!e||e.original.id!==b.id||e.original.ar!==(b.ar??null)||e.original.fa!==(b.fa??null))P(`original ${b.id}: mapping original differs from the frozen row or is out of order`);});
  let carriedPoints=0;for(const b of carried){const c=rows.get(b.id);if(!c){P(`carried row ${b.id}: absent`);continue;}const {index:_i,...plain}=c;if(JSON.stringify(plain)!==JSON.stringify(b))P(`carried row ${b.id}: differs from the frozen row`);
    for(const L of ['ar','fa'])if(b[L]){if(textAt(BASE,b[L])!==cur(b[L]))P(`carried row ${b.id}/${L}: text differs`);const n=cp(textAt(BASE,b[L])).length;carriedPoints+=n;for(let i=0;i<n;i++)mark(b.id,L,i,'c');}}
  // 1. coverage of every source code point, text equality, and what each output field is made of
  let srcPoints=0,moved=0;const stream={ar:[],fa:[]};
  for(const e of rec.rows){for(const L of ['ar','fa']){const id=e.original[L];const segs=e[L]??[];if(id==null){if(segs.length)P(`${e.original.id}/${L}: segments for an absent field`);continue;}
    const src=cp(textAt(BASE,id));if(textAt(BASE,id)===undefined){P(`${e.original.id}/${L}: frozen text missing`);continue;}srcPoints+=src.length;let at=0;
    for(const s of segs){if(s.start!==at)P(`${e.original.id}/${L}: gap or overlap at source offset ${at} (segment starts ${s.start})`);at=s.end;const t=rows.get(s.row);
      if(!t){P(`${e.original.id}/${L}: segment targets missing row ${s.row}`);continue;}const tt=cp(cur(t[s.language]));const ts=s.target_start??0;
      for(let i=s.start;i<s.end;i++){if(tt[ts+i-s.start]!==src[i]){P(`${e.original.id}/${L}@${i}: character differs in ${s.row}/${s.language}@${ts+i-s.start}`);break;}}
      for(let i=s.start;i<s.end;i++)mark(s.row,s.language,ts+i-s.start,'s');
      if(s.language!==L){moved++;const piece=src.slice(s.start,s.end).join('');const d=density(piece);
        if(L==='ar'&&s.language==='fa'&&(d>0.25))F(`${e.original.id}/ar ${s.start}-${s.end} moved to the Persian field of ${s.row} but is vowelled like Arabic (mark density ${d.toFixed(2)})`);
        if(L==='fa'&&s.language==='ar'&&(d<0.15||PERSIAN_ONLY.test(piece)))F(`${e.original.id}/fa ${s.start}-${s.end} moved to the Arabic field of ${s.row} but looks Persian (mark density ${d.toFixed(2)})`);}
      stream[L].push({orig:e.original.id,start:s.start,row:t.index,lang:s.language,ts});}
    if(at!==src.length)P(`${e.original.id}/${L}: source covered to ${at} of ${src.length}`);}
    const want=[...new Set([...(e.ar??[]),...(e.fa??[])].map(s=>s.row))];if(JSON.stringify([...want].sort())!==JSON.stringify([...(e.results??[])].sort()))P(`${e.original.id}: results list differs from the rows its segments target`);}
  srcPoints+=carriedPoints;R.source_code_points=srcPoints;R.cross_language_moves=moved;
  // 2. proposed spaces
  const ins=rec.insertions??[];R.proposed_spaces=ins.length;const spaceNotes=[];
  for(const x of ins){const t=rows.get(x.row);const k=`${x.row}/${x.language}@${x.target_start}`;if(!t){P(`space ${k}: row missing`);continue;}const tt=cp(cur(t[x.language]));
    if(x.value!==' '||tt[x.target_start]!==' ')P(`space ${k}: not one U+0020`);mark(x.row,x.language,x.target_start,'i');
    const l=tt[x.target_start-1],r=tt[x.target_start+1];if(l===undefined||r===undefined)P(`space ${k}: at the edge of the field`);else if(/\s/u.test(l)||/\s/u.test(r))P(`space ${k}: next to another white space`);
    if(!x.reason||x.reason.trim().length<8)P(`space ${k}: no reason`);
    // which source ends meet here
    const segsHere=rec.rows.flatMap(e=>['ar','fa'].flatMap(L=>(e[L]??[]).filter(s=>s.row===x.row&&s.language===x.language).map(s=>({orig:e.original.id,L,start:s.start,end:s.end,ts:s.target_start??0,len:cp(textAt(BASE,e.original[L])).length}))));
    const left=segsHere.find(s=>s.ts+s.end-s.start===x.target_start),right=segsHere.find(s=>s.ts===x.target_start+1);
    if(!left||!right){P(`space ${k}: not exactly between two mapped pieces`);continue;}
    const leftWhole=left.end===left.len,rightWhole=right.start===0;
    if(!(leftWhole&&rightWhole))F(`space ${k}: the junction is not an original field boundary on both sides (left ends ${left.orig}/${left.L}@${left.end} of ${left.len}; right starts ${right.orig}/${right.L}@${right.start})`);
    if(left.orig===right.orig&&left.L===right.L)F(`space ${k}: both sides come from the same source field ${left.orig}/${left.L}`);
    spaceNotes.push({at:k,left:`${left.orig}/${left.L}:${left.start}-${left.end}`,right:`${right.orig}/${right.L}:${right.start}-${right.end}`,left_declared:x.left,right_declared:x.right});}
  R.spaces=spaceNotes;
  // 3. every output field is exactly mapped pieces plus declared spaces
  let outPoints=0;for(const r of cItem.rows)for(const L of ['ar','fa']){if(r[L]==null)continue;const tt=cp(cur(r[L]));if(cur(r[L])===undefined){P(`${r.id}/${L}: text missing from the pool`);continue;}outPoints+=tt.length;
    if('t'+sha(cur(r[L])).slice(0,24)!==r[L])P(`${r.id}/${L}: text does not match its hash ID`);const a=made.get(r.id+'/'+L)??[];
    for(let i=0;i<tt.length;i++)if(a[i]===undefined){P(`${r.id}/${L}@${i}: character comes from no source piece and no declared space`);break;}
    if(a.length>tt.length)P(`${r.id}/${L}: mapping reaches beyond the field`);if(/  /u.test(cur(r[L]))&&ins.some(x=>x.row===r.id&&x.language===L))F(`${r.id}/${L}: a doubled space in a field that has a proposed space`);}
  R.output_code_points=outPoints;if(outPoints!==srcPoints+ins.length)P(`code points: output ${outPoints} != source ${srcPoints} + spaces ${ins.length}`);
  // 4. order: each source stream keeps its order in the output
  for(const L of ['ar','fa']){let prev=null;for(const s of stream[L]){if(prev&&(s.row<prev.row||(s.row===prev.row&&s.lang===prev.lang&&s.ts<prev.ts))){P(`order: source ${s.orig}/${L}@${s.start} lands before the piece that precedes it in the source`);break;}prev=s;}}
  {const baseIndex=new Map(bItem.rows.map((b,i)=>[b.id,i]));const first=new Map();for(const e of rec.rows)for(const sg of [...(e.ar??[]),...(e.fa??[])]){const t=rows.get(sg.row);if(!t)continue;const bi=baseIndex.get(e.original.id);if(!first.has(t.index)||bi<first.get(t.index))first.set(t.index,bi);}
    for(const b of carried){const c=rows.get(b.id);if(c)first.set(c.index,baseIndex.get(b.id));}let prev=-1;for(let i=0;i<cItem.rows.length;i++){const v=first.get(i);if(v===undefined){P(`${cItem.rows[i].id}: output row fed by no source row`);continue;}if(v<prev){P(`order: output row ${cItem.rows[i].id} begins with source row ${bItem.rows[v].id}, earlier than the row before it`);break;}prev=v;}}
  // 5. cuts and joins
  const cuts=rec.rows.filter(e=>new Set([...(e.ar??[]),...(e.fa??[])].map(s=>s.row)).size>1).length;const fed=new Map();for(const e of rec.rows)for(const r of new Set([...(e.ar??[]),...(e.fa??[])].map(s=>s.row)))fed.set(r,(fed.get(r)??0)+1);
  R.source_rows_cut=cuts;R.joined_output_rows=[...fed.values()].filter(n=>n>1).length;
  for(const r of cItem.rows){const b=bItem.rows.find(x=>x.id===r.id);if(b&&(b.ar??null)===(r.ar??null)&&(b.fa??null)===(r.fa??null))continue;if(b)F(`${r.id}: carries a frozen row ID but not that row's exact text`);}
  // 6. kinds and pairing signals (for reading; not verdicts)
  const kinds={};for(const r of cItem.rows){kinds[r.kind]=(kinds[r.kind]??0)+1;const a=cur(r.ar)??'',f=cur(r.fa)??'';const al=cp(a).length,fl=cp(f).length;
    if(!r.kind||r.kind==='unknown')P(`${r.id}: kind missing or unknown`);
    if(r.ar&&density(a)<0.12&&al>12)F(`${r.id}: Arabic field is hardly vowelled (${density(a).toFixed(2)}, ${al} cp), kind ${r.kind}`);
    if(r.fa&&density(f)>0.3&&fl>12)F(`${r.id}: Persian field is vowelled like Arabic (${density(f).toFixed(2)}, ${fl} cp), kind ${r.kind}`);
    if(r.ar&&!r.fa&&r.kind==='recitation'&&al>25)F(`${r.id}: recitation with Arabic (${al} cp) and no Persian`);
    if(!r.ar&&r.fa&&r.kind==='recitation')F(`${r.id}: recitation with Persian only (${fl} cp)`);
    if(r.ar&&density(a)>=0.12&&['note','heading','instruction'].includes(r.kind)&&al>25)F(`${r.id}: kind ${r.kind} but holds vowelled Arabic (${al} cp)`);
    if(r.ar&&r.fa&&al>60&&(fl/al<0.4||fl/al>2.6))F(`${r.id}: Persian/Arabic length ratio ${(fl/al).toFixed(2)} (${al}/${fl} cp)`);}
  R.kinds=kinds;
  // 7. aliases map to live rows, character by character
  const aliases=rec.aliases??[];R.aliases=aliases.length;const entries=[...rec.rows,...aliases];
  {const seen=new Set(rec.rows.map(e=>e.original.id));for(const a of aliases){if(seen.has(a.original.id))P(`alias ${a.original.id}: ID listed twice in the mapping`);seen.add(a.original.id);if(rows.has(a.original.id))P(`alias ${a.original.id}: also a live row`);
    for(const L of ['ar','fa']){const id=a.original[L];if(id==null)continue;const src=cp(cur(id)??HISTS.map(h=>textAt(h,id)).find(v=>v!=null));if(!src.length){P(`alias ${a.original.id}/${L}: old text not found`);continue;}let at=0;
      for(const s of a[L]??[]){if(s.start!==at)P(`alias ${a.original.id}/${L}: gap at ${at}`);at=s.end;const t=rows.get(s.row);if(!t){P(`alias ${a.original.id}/${L}: targets missing row ${s.row}`);continue;}const tt=cp(cur(t[s.language])),ts=s.target_start??0;
        for(let i=s.start;i<s.end;i++)if(tt[ts+i-s.start]!==src[i]){P(`alias ${a.original.id}/${L}@${i}: character differs`);break;}}
      if(at!==src.length)P(`alias ${a.original.id}/${L}: covered to ${at} of ${src.length}`);}}}
  // 8. every row ID that agent-4 ever published for the item, character by character
  const commits=[...(tryGit('log','--full-history','--format=%H',...HISTS,`^${BASE}`,'--',`data/items/${item}.json`)??'').trim().split('\n').filter(Boolean),BASE];
  const meanings=new Map();for(const c of commits){const r=tryGit('show',`${c}:data/items/${item}.json`);if(!r)continue;for(const row of JSON.parse(r).rows){const k=JSON.stringify([row.id,row.ar??null,row.fa??null]);if(!meanings.has(k))meanings.set(k,{row,commit:c});}}
  const lineage={versions:commits.length,id_meanings:meanings.size,code_points:0,direct:0,by_mapping:0,unroutable:[],opens_other_text:[]};const byId=new Map();
  for(const {row,commit} of meanings.values()){byId.set(row.id,(byId.get(row.id)??0)+1);const live=rows.get(row.id);
    if(live&&(live.ar??null)===(row.ar??null)&&(live.fa??null)===(row.fa??null)){lineage.direct++;continue;}
    const hasEntry=entries.some(e=>e.original.id===row.id);let bad=null,n=0;
    for(const L of ['ar','fa']){if(row[L]==null)continue;const t=cp(textAt(commit,row[L]));for(let i=0;i<t.length;i++){n++;const a=resolveLegacyRowAnchor(entries,{row:row.id,language:L,offset:i});const tr=rows.get(a.row);const ch=tr&&tr[a.language]?cp(cur(tr[a.language]))[a.offset]:undefined;if(ch!==t[i]){bad=`${L}@${i}`;break;}}if(bad)break;}
    lineage.code_points+=n;if(!bad)lineage.by_mapping++;else if(!hasEntry&&!live)lineage.unroutable.push({id:row.id,first_seen:commit.slice(0,8)});else lineage.opens_other_text.push({id:row.id,at:bad,first_seen:commit.slice(0,8),live:!!live});}
  lineage.ids_with_several_meanings=[...byId].filter(([,n])=>n>1).length;
  const reg=register[item];lineage.in_provisional_register=reg?reg.rows.length:0;lineage.variant_guard_observations=(guards[item]??[]).length;
  const regIds=new Set((reg?.rows??[]).map(r=>r.id)),guardIds=new Set((guards[item]??[]).map(g=>g.row));
  lineage.unguarded=[...lineage.unroutable,...lineage.opens_other_text].filter(x=>!regIds.has(x.id)&&!guardIds.has(x.id)).map(x=>x.id);
  R.lineage=lineage;if(lineage.unroutable.length||lineage.opens_other_text.length)F(`links: ${lineage.unroutable.length} published ID meaning(s) unroutable, ${lineage.opens_other_text.length} open other text; ${lineage.unguarded.length} of them in neither the provisional register nor the variant guards`);
  // 9. the project's own canonical reconstruction
  try{verifyCanonicalResult(base,current,plan,layout);R.canonical_check='pass';}catch(e){R.canonical_check='FAIL';P('canonical check: '+String(e.message).slice(0,160));}
  // 10. agent-5's record, as evidence only
  try{const rv=JSON.parse(fs.readFileSync(`agent-work/agent-5/reviews/${item}.json`,'utf8'));const src=rv.semantic_review.sources;
    R.agent5_review={author_commit:rv.author_commit.slice(0,8),bound_to_this_result:rv.result_item_sha256===sha(fs.readFileSync(`data/items/${item}.json`,'utf8'))||undefined,
      open_sources:src.filter(s=>s.split!=='accept'||s.kind!=='accept').map(s=>`${s.row}/${s.language}:${s.split}/${s.kind}`),layout:rv.layout.decision,
      open_spaces:(rv.spacing_review??[]).filter(s=>s.decision!=='accept').map(s=>`${s.row}/${s.language}@${s.target_start}:${s.decision}`),issues:(rv.semantic_review.issues??[]).filter(i=>i.decision!=='addressed').length};}catch{R.agent5_review=null;}
  out.items.push(R);
}
out.totals={items:out.items.length,with_problems:out.items.filter(i=>i.problems.length).length,with_flags:out.items.filter(i=>i.flags.length).length,
  source_code_points:out.items.reduce((a,i)=>a+i.source_code_points,0),output_code_points:out.items.reduce((a,i)=>a+i.output_code_points,0),proposed_spaces:out.items.reduce((a,i)=>a+i.proposed_spaces,0),aliases:out.items.reduce((a,i)=>a+i.aliases,0)};
fs.writeFileSync(OUT,JSON.stringify(out,null,1)+'\n');console.log(JSON.stringify(out.totals));
