import {assert} from '../campaign/state.js';
import {validateCharacter} from './character-identity.js';
import {applyPersonalEvent,validatePersonalLinks,recordAssignment} from './personal-history.js';
import {populate} from './population.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(x);
const text=x=>typeof x==='string'&&x.trim().length>0;
export function populationDomain(d){
 assert(Array.isArray(d.people)&&Array.isArray(d.assignments)&&Array.isArray(d.places),'Invalid population domain');
 const people=new Set(),places=new Set(),assigned=new Set();
 for(const c of d.people){validateCharacter(c);assert(!people.has(c.id),'Duplicate person');people.add(c.id);}
 for(const p of d.places){assert(p&&id(p.id)&&['location','facility','ship'].includes(p.kind)&&!places.has(p.id),'Invalid place');places.add(p.id);}
 for(const a of d.assignments){assert(a&&people.has(a.personId)&&places.has(a.placeId)&&text(a.occupation)&&!assigned.has(a.personId),'Invalid assignment');assigned.add(a.personId);}
 validatePersonalLinks(d,people,places);
}
export function populationState(campaignId,places){const data={people:[],assignments:[],places:structuredClone(places)};populationDomain(data);return {schema:1,id:campaignId,revision:0,receipts:[],data};}
export function populationAt(d,placeId){populationDomain(d);assert(d.places.some(p=>p.id===placeId),'Unknown place');return d.assignments.filter(a=>a.placeId===placeId).map(a=>({person:structuredClone(d.people.find(c=>c.id===a.personId)),assignment:structuredClone(a)}));}
// Generate candidates before commit; explicit records travel in the action receipt.
export function planPopulation(d,requests,random=Math.random){
 populationDomain(d);assert(Array.isArray(requests),'Invalid requests');
 const people=populate(d.people,requests,random),existing=new Set(d.people.map(c=>c.id)),assignments=[];
 for(const r of requests){assert(d.places.some(p=>p.id===r.placeId)&&text(r.occupation),'Invalid requested assignment');const prior=d.assignments.find(a=>a.personId===r.id);if(prior){assert(prior.placeId===r.placeId&&prior.occupation===r.occupation,'Use reassignment for existing person');continue;}assert(!assignments.some(a=>a.personId===r.id),'Duplicate request');assignments.push({personId:r.id,placeId:r.placeId,occupation:r.occupation});}
 return {people:people.filter(c=>!existing.has(c.id)),assignments};
}
export function reducePopulation(d,a){
 populationDomain(d);
 if(a.type==='population.add'){
  assert(Array.isArray(a.payload?.people)&&Array.isArray(a.payload?.assignments),'Invalid population addition');
  d.people.push(...structuredClone(a.payload.people));d.assignments.push(...structuredClone(a.payload.assignments));
 }else if(a.type==='population.reassign'){
  const p=a.payload;assert(p&&d.people.some(c=>c.id===p.personId)&&d.places.some(x=>x.id===p.placeId)&&text(p.occupation),'Invalid reassignment');
  const next={personId:p.personId,placeId:p.placeId,occupation:p.occupation};const i=d.assignments.findIndex(x=>x.personId===p.personId);
  const prior=i<0?null:d.assignments[i];
  if(i<0)d.assignments.push(next);else d.assignments[i]=next;
  recordAssignment(d,prior,next,a);
 }else if(a.type==='population.personal-event'){
  applyPersonalEvent(d,a);
 }else throw Error('Unknown population action');
 populationDomain(d);return d;
}
