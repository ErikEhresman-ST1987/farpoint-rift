import {pools} from './character-pools.js';
import {createCharacter,validateCharacter} from './character-identity.js';
import {species,chooseAppearance} from '../characters.js';
// Explicit records are authoritative; random choices occur only when a new ID is requested.
export function populate(existing,requests,random=Math.random){
 if(!Array.isArray(existing)||!Array.isArray(requests))throw Error('Invalid population input');
 const people=structuredClone(existing),byId=new Map();
 for(const c of people){validateCharacter(c);if(byId.has(c.id))throw Error('Duplicate character ID');byId.set(c.id,c);}
 const pick=a=>{const n=random();if(!Number.isFinite(n)||n<0||n>=1||!a.length)throw Error('Invalid random choice');return a[Math.floor(n*a.length)];};
 for(const r of requests){
  if(!r||typeof r.id!=='string'||!/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(r.id))throw Error('Invalid population ID');
  if(byId.has(r.id)){if(r.species!==undefined&&byId.get(r.id).identity.species!==r.species)throw Error('Existing species conflict');continue;}
  const s=r.species??pick(species);if(!species.includes(s))throw Error('Invalid species');
  if(!Number.isSafeInteger(r.age)||r.age<0)throw Error('Explicit age required');
  const appearance=chooseAppearance(s,pick);
  if(s==='Human')appearance.age=r.age<30?'young':r.age>=60?'older':'adult';
  const first=pick(pools.personality),second=pick(pools.personality.filter(t=>t!==first&&!([first,t].includes('reserved')&&[first,t].includes('outgoing'))&&!([first,t].includes('patient')&&[first,t].includes('impatient'))));
  const c=createCharacter({id:r.id,identity:{givenName:pick(pools.names[s].given),familyName:pick(pools.names[s].family),species:s,age:r.age,appearance},background:{birthplace:r.birthplace??null,elements:r.background??[],previousEmployment:r.previousEmployment??[],history:[]},personality:[first,second],expertise:[{discipline:r.discipline??pick(pools.expertise),proficiency:pick([1,2,3,4,5])}],aspirations:[{goal:pick(pools.aspirations),status:'active'}],relationships:[]});
  people.push(c);byId.set(c.id,c);
 }
 return people;
}
