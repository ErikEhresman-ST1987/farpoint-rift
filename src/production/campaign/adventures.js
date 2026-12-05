import {assert} from './state.js';
import {registry,narrativeDomain,narrativeReducer,narrativeView} from '../content/narrative.js';
export function adventureRuntime(packages){
 const defs=registry(packages);
 for(const p of defs.values())assert(p.manifest.id!=='an-old-favor'&&typeof p.manifest.location==='string'&&typeof p.manifest.room==='string','Invalid adventure eligibility');
 const records=d=>d.continuation?.adventures??{};
 const validate=d=>{if(d.continuation&&Object.hasOwn(d.continuation,'adventures'))assert(d.continuation.adventures&&typeof d.continuation.adventures==='object'&&!Array.isArray(d.continuation.adventures),'Invalid adventures');narrativeDomain(defs)({stories:records(d)});};
 const eligible=(d,key)=>{const p=defs.get(key),c=d.continuation,ship=d.ships.find(s=>s.id===d.opening.shipId);return !!(p&&c&&ship?.locationId===p.manifest.location&&c.scene.room===p.manifest.room&&!c.travel?.pending);};
 const reduce=(d,a)=>{const key=a.payload?.storyId;assert(eligible(d,key),'Adventure unavailable here');assert(['adventure.start','adventure.choose'].includes(a.type),'Invalid adventure action');const holder={stories:structuredClone(records(d))};narrativeReducer(defs,()=>true,()=>{})(holder,{...a,type:a.type.replace('adventure.','story.')});d.continuation.adventures=holder.stories;};
 const opportunities=d=>[...defs.values()].filter(p=>eligible(d,p.manifest.id)&&!records(d)[p.manifest.id]?.complete).map(p=>({id:p.manifest.id,label:p.manifest.contactLabel??p.manifest.title,resume:!!records(d)[p.manifest.id]}));
 const journal=d=>Object.entries(records(d)).map(([id,record])=>{const p=defs.get(id);const outcome=record.complete?record.outcome:null;return {id,title:p.manifest.title,location:p.manifest.location,status:record.complete?'Completed':'Active',outcome:outcome?(p.manifest.outcomeSummaries?.[outcome]??outcome):null};});
 return {validate,reduce,eligible,opportunities,journal,view:(d,key)=>narrativeView({stories:records(d)},defs,key)};
}
