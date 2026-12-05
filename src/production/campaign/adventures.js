import {assert} from './state.js';
import {registry,narrativeDomain,narrativeReducer,narrativeView,narrativeVariables} from '../content/narrative.js';
export function adventureRuntime(packages){
 const defs=registry(packages);
 for(const p of defs.values())assert(p.manifest.id!=='an-old-favor'&&typeof p.manifest.location==='string'&&typeof p.manifest.room==='string','Invalid adventure eligibility');
 const records=d=>d.continuation?.adventures??{};
 const validate=d=>{if(d.continuation&&Object.hasOwn(d.continuation,'adventures'))assert(d.continuation.adventures&&typeof d.continuation.adventures==='object'&&!Array.isArray(d.continuation.adventures),'Invalid adventures');narrativeDomain(defs)({stories:records(d)});for(const key of Object.keys(records(d)))stage(d,key);};
 const stage=(d,key)=>{const p=defs.get(key),r=records(d)[key];if(!p?.manifest.stages||!r||r.complete)return null;const name=narrativeVariables({stories:records(d)},defs,key,['stage']).stage;assert(Object.hasOwn(p.manifest.stages,name),'Unknown adventure stage');const entry=p.manifest.stages[name];assert(typeof entry.location==='string'&&typeof entry.room==='string'&&typeof entry.objective==='string','Invalid adventure stage');return entry;};
 const eligible=(d,key)=>{const p=defs.get(key),c=d.continuation,ship=d.ships.find(s=>s.id===d.opening.shipId);const target=stage(d,key)??p?.manifest;return !!(p&&c&&ship?.locationId===target.location&&c.scene.room===target.room&&!c.travel?.pending);};
 const reduce=(d,a)=>{const key=a.payload?.storyId;assert(eligible(d,key),'Adventure unavailable here');assert(['adventure.start','adventure.choose'].includes(a.type),'Invalid adventure action');const holder={stories:structuredClone(records(d))};narrativeReducer(defs,()=>true,()=>{})(holder,{...a,type:a.type.replace('adventure.','story.')});d.continuation.adventures=holder.stories;stage(d,key);};
 const opportunities=d=>[...defs.values()].filter(p=>eligible(d,p.manifest.id)&&!records(d)[p.manifest.id]?.complete).map(p=>({id:p.manifest.id,label:p.manifest.contactLabel??p.manifest.title,resume:!!records(d)[p.manifest.id]}));
 const journal=d=>Object.entries(records(d)).map(([id,record])=>{const p=defs.get(id);const outcome=record.complete?record.outcome:null;return {id,title:p.manifest.title,location:stage(d,id)?.location??p.manifest.location,status:record.complete?'Completed':'Active',...(stage(d,id)?{objective:stage(d,id).objective}:{}),outcome:outcome?(p.manifest.outcomeSummaries?.[outcome]??outcome):null};});
 return {validate,reduce,eligible,opportunities,journal,view:(d,key)=>({...narrativeView({stories:records(d)},defs,key),available:eligible(d,key),objective:stage(d,key)?.objective??null})};
}
