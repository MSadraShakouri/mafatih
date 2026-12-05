/** Read-only provenance check for guard-only evidence. Requires complete local
 * Git history; it does not infer mappings or approve a candidate destination. */
import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { gitFile, gitCommit } from '../src/git-corpus.js';
import { HistoricalVariantGuardsSchema } from '../src/historical-variant-guards.js';
import { textId } from '../src/text-ids.js';

const file=process.argv[2]??'agent-work/agent-4/proposals/historical-variant-guards.json';
const evidence=HistoricalVariantGuardsSchema.parse(JSON.parse(fs.readFileSync(file,'utf8')) as unknown);
const bridge=gitCommit(evidence.bridge),base=gitCommit(evidence.frozen_base);
function ancestor(a:string,b:string):boolean {
  const r=spawnSync('git',['merge-base','--is-ancestor',a,b]);
  if(r.status!==0&&r.status!==1)throw new Error(`Cannot check history ${a} ${b}`);
  return r.status===0;
}
if(spawnSync('git',['rev-parse','--is-shallow-repository'],{encoding:'utf8'}).stdout.trim()!=='false')throw new Error('Complete history required');
if(!ancestor(base,bridge))throw new Error('Bridge does not descend from the frozen base');
type Row={id:string;ar:string|null;fa:string|null};
type Item={rows:Row[]};
type Split={rows:Array<{original:Row}>;aliases?:Array<{original:Row}>};
const cache=new Map<string,unknown>();
function read<T>(commit:string,path:string):T {const k=commit+'\0'+path;if(!cache.has(k))cache.set(k,JSON.parse(gitFile(commit,path)) as unknown);return cache.get(k) as T;}
let count=0;const ids=new Set<string>(),duplicates=new Set<string>();
for(const [item,observations] of Object.entries(evidence.items)){
  const current=read<Item>(bridge,`data/items/${item}.json`),split=read<Split>(bridge,`data/row-splits/${item}.json`);
  for(const obs of observations){
    const key=[item,obs.row,obs.language,obs.observed_commit].join('/');if(duplicates.has(key))throw new Error(`${key}: duplicate observation`);duplicates.add(key);
    const sha=gitCommit(obs.observed_commit);if(!ancestor(sha,bridge))throw new Error(`${key}: observation not reachable from bridge`);
    const old=read<Item>(sha,`data/items/${item}.json`).rows.find(row=>row.id===obs.row);
    const now=[...split.rows,...(split.aliases??[])].find(row=>row.original.id===obs.row)?.original ?? current.rows.find(row=>row.id===obs.row);
    if(!old||!now||old[obs.language]!==obs.observed_text_ref||now[obs.language]===obs.observed_text_ref)throw new Error(`${key}: observation or bridge difference is not established`);
    const shard=read<Record<string,string>>(sha,`data/texts/${obs.observed_text_ref.slice(1,3)}.json`),value=shard[obs.observed_text_ref];
    if(typeof value!=='string'||textId(value)!==obs.observed_text_ref||Array.from(value).length!==obs.source_length)throw new Error(`${key}: source text does not match ref and length`);
    ids.add(`${item}/${obs.row}`);count++;
  }
}
console.log(JSON.stringify({observations:count,identities:ids.size,items:Object.keys(evidence.items).length,bridge,base,decision:'guard only; no migration or source-occurrence mapping'},null,2));
