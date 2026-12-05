import { z } from 'zod';
import type { Corpus } from './corpus.js';
import { Key } from './schema.js';
import { rowVersion } from './row-version-safety.js';
import type { RowVersionEntry, RowVersionMeaning } from '../web/row-split-anchor.js';

/** Observations warn of potentially different offsets. They do not contain a
 * proposed mapping, endorse a text, or claim complete accessible history. */
export const HistoricalVariantGuardsSchema=z.object({
  format_version:z.literal(1),status:z.literal('guard-only-unreviewed'),
  bridge:z.string().regex(/^[a-f0-9]{40}$/),frozen_base:z.string().regex(/^[a-f0-9]{40}$/),
  items:z.record(Key,z.array(z.object({row:Key,language:z.enum(['ar','fa']),
    observed_commit:z.string().regex(/^[a-f0-9]{40}$/),observed_text_ref:z.string().regex(/^t[a-f0-9]{24}$/),
    source_length:z.number().int().nonnegative()}).strict()).min(1)),
}).strict();

/** Augment, never replace, existing safety findings. An observed old version
 * receives no target: guessing based on text similarity is not lineage. */
export function compileHistoricalVariantGuards(c:Corpus,input:unknown,existing:Map<string,RowVersionEntry[]>):Map<string,RowVersionEntry[]> {
  const findings=HistoricalVariantGuardsSchema.parse(input);
  const result=new Map([...existing].map(([id,entries])=>[id,structuredClone(entries)]));
  for(const [id,observations] of Object.entries(findings.items)){
    const item=c.items.get(id);if(!item)continue;
    const entries=result.get(id)??[],ids=new Set<string>(),labels=new Map<string,Set<string>>();
    for(const obs of observations){
      const key=[obs.row,obs.language,obs.observed_commit].join('\0');
      if(ids.has(key))throw new Error(`${id}/${obs.row}: duplicate historical observation`);ids.add(key);
      const snapshots=labels.get(obs.row)??new Set<string>();snapshots.add(obs.observed_commit);labels.set(obs.row,snapshots);
    }
    const split=c.rowSplits.get(id);
    for(const [rowId,snapshots] of labels){
      let entry=entries.find(e=>e.id===rowId);
      if(!entry){
        const live=item.rows.find(row=>row.id===rowId&&row.kind!=='audio-reciter');
        const redirect=[...(split?.rows??[]),...(split?.aliases??[])].find(row=>row.original.id===rowId);
        let current:RowVersionMeaning|undefined;
        if(live){
          const segment=(lang:'ar'|'fa')=>{const ref=live[lang];if(ref===null)return [];const value=c.texts.get(ref);if(value===undefined)throw new Error(`${id}/${rowId}: missing current text`);const n=Array.from(value).length;return n?[{row:rowId,language:lang,start:0,end:n,target_start:0}]:[]};
          current={snapshots:[rowVersion(id,live)],ar:segment('ar'),fa:segment('fa')};
        }else if(redirect)current={snapshots:[rowVersion(id,redirect.original)],
          ar:redirect.ar.map(s=>({...s,target_start:s.target_start??0})),fa:redirect.fa.map(s=>({...s,target_start:s.target_start??0}))};
        entry={id:rowId,...(current?{current}:{}),historical:[]};entries.push(entry);
      }
      // A collision with any pre-existing meaning is deliberately retained:
      // the resolver fails closed instead of assuming two records are equal.
      for(const snapshot of snapshots)entry.historical.push({snapshots:[snapshot],provisional:true,ar:[],fa:[]});
    }
    result.set(id,entries);
  }
  return result;
}
