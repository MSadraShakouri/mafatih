import { z } from 'zod';
import type { Corpus } from './corpus.js';
import { Key, TextId } from './schema.js';

const SourcePart=z.object({row:Key,source_language:z.enum(['ar','fa']),start:z.number().int().nonnegative(),end:z.number().int().positive(),text_ref:TextId}).strict();
export const ParallelDirectionsSchema=z.object({format_version:z.literal(1),status:z.literal('proposed-unreviewed'),
  items:z.record(Key,z.array(z.object({original_row:Key,variants:z.tuple([SourcePart,SourcePart])}).strict()).min(1))}).strict();
export type ParallelDirection={group:string;position:1|2};

/** Presentation metadata only. Verify each full field against its exact frozen
 * source occurrence and live row; stale metadata fails the build instead of
 * silently treating separate directions as variants (or vice versa). */
export function compileParallelDirections(c:Corpus,input:unknown):Map<string,Map<string,ParallelDirection>> {
  const data=ParallelDirectionsSchema.parse(input),out=new Map<string,Map<string,ParallelDirection>>();
  for(const [id,groups] of Object.entries(data.items)){
    const item=c.items.get(id);if(!item)continue; // Synthetic/alternate corpus.
    const record=c.rowSplits.get(id);if(!record)throw new Error(`${id}: parallel directions require a source mapping`);
    const compiled=new Map<string,ParallelDirection>(),groupIds=new Set<string>();
    for(const group of groups){
      if(groupIds.has(group.original_row))throw new Error(`${id}/${group.original_row}: duplicate variant group`);groupIds.add(group.original_row);
      const original=record.rows.find(e=>e.original.id===group.original_row);
      if(!original)throw new Error(`${id}/${group.original_row}: missing original mapping`);
      const indexes=group.variants.map(variant=>item.rows.findIndex(row=>row.id===variant.row));
      if(indexes[0]!<0||indexes[1]!==indexes[0]!+1)throw new Error(`${id}/${group.original_row}: variant rows are missing or not adjacent`);
      if(new Set(group.variants.map(v=>v.source_language)).size!==2)throw new Error(`${id}/${group.original_row}: distinct source fields required`);
      for(const [index,variant] of group.variants.entries()){
        if(compiled.has(variant.row))throw new Error(`${id}/${variant.row}: overlapping variant groups`);
        const row=item.rows[indexes[index]!]!,sourceRef=original.original[variant.source_language],source=sourceRef===null?undefined:c.texts.get(sourceRef),value=c.texts.get(variant.text_ref);
        if(row.kind!=='instruction'||row.ar!==null||row.fa!==variant.text_ref||source===undefined||value===undefined||
           variant.end<=variant.start||Array.from(source).slice(variant.start,variant.end).join('')!==value)
          throw new Error(`${id}/${variant.row}: variant text or role no longer matches its source`);
        const segments=original[variant.source_language];
        if(!segments.some(s=>s.row===variant.row&&s.language==='fa'&&s.start===variant.start&&s.end===variant.end&&(s.target_start??0)===0))
          throw new Error(`${id}/${variant.row}: exact original-source mapping is missing`);
        compiled.set(variant.row,{group:group.original_row,position:index===0?1:2});
      }
    }
    out.set(id,compiled);
  }
  return out;
}
