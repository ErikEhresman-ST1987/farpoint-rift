import {assert} from '../campaign/state.js';
const text=x=>typeof x==='string'&&x.trim().length>0;
const inverse={parent:'child',child:'parent',sibling:'sibling','extended-family':'extended-family',partner:'partner',friend:'friend',colleague:'colleague',acquaintance:'acquaintance',mentor:'mentee',mentee:'mentor',captain:'crewmate',crewmate:'captain'};
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const person=(d,id)=>{const c=d.people.find(c=>c.id===id);assert(c,'Unknown person');return c;};
const append=(a,v)=>{if(!a.includes(v))a.push(v);};
export function validatePersonalLinks(d,people,places){
 for(const c of d.people){const seen=new Set();for(const r of c.relationships){assert(people.has(r.personId)&&own(inverse,r.category),'Invalid relationship reference or category');const k=r.personId+'|'+r.category;assert(!seen.has(k),'Duplicate relationship');seen.add(k);const other=d.people.find(p=>p.id===r.personId);assert(other.relationships.some(x=>x.personId===c.id&&x.category===inverse[r.category]),'Missing reciprocal relationship');}}
 if(d.assignmentHistory!==undefined){assert(Array.isArray(d.assignmentHistory),'Invalid assignment history');const seen=new Set();for(const e of d.assignmentHistory){assert(e&&text(e.actionId)&&!seen.has(e.actionId)&&Number.isSafeInteger(e.revision)&&e.revision>=0&&people.has(e.personId)&&e.to&&places.has(e.to.placeId)&&text(e.to.occupation)&&(e.from===null||(e.from&&places.has(e.from.placeId)&&text(e.from.occupation))),'Invalid assignment history entry');seen.add(e.actionId);}}
}
export function recordAssignment(d,prior,next,a){
 if(prior&&prior.placeId===next.placeId&&prior.occupation===next.occupation)return;
 (d.assignmentHistory??=[]).push({actionId:a.id,revision:a.revision,personId:next.personId,from:prior?{placeId:prior.placeId,occupation:prior.occupation}:null,to:{placeId:next.placeId,occupation:next.occupation}});
 const c=person(d,next.personId);if(prior&&prior.occupation!==next.occupation)append(c.background.previousEmployment,prior.occupation);
}
export function applyPersonalEvent(d,a){
 const p=a.payload;assert(p&&text(p.kind),'Invalid personal event');const c=person(d,p.personId);
 if(p.kind==='relationship'){
  const other=person(d,p.otherId);assert(c!==other&&own(inverse,p.category)&&text(p.note),'Invalid relationship event');
  const link=(from,to,category)=>{let r=from.relationships.find(x=>x.personId===to.id&&x.category===category);if(!r){r={personId:to.id,category,history:[]};from.relationships.push(r);}append(r.history,p.note);};
  link(c,other,p.category);link(other,c,inverse[p.category]);
 }else if(p.kind==='history'){assert(text(p.note),'Invalid history note');append(c.background.history,p.note);}
 else if(p.kind==='aspiration'){assert(text(p.goal)&&['active','fulfilled','abandoned'].includes(p.status),'Invalid aspiration event');const existing=c.aspirations.find(x=>x.goal===p.goal);if(existing)existing.status=p.status;else c.aspirations.push({goal:p.goal,status:p.status});}
 else throw Error('Unknown personal event');
}
