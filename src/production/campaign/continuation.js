import {validateFacilityPosition,facilityReduce} from './facility.js';
import {validateTravel,travelReduce} from './travel.js';
import {assert,canonical} from './state.js';
import {sceneChoices} from '../content/scene-access.js';
const key='an-old-favor';
export function continuingDomain(base,shipDomain){
 return d=>{
  if(!Object.hasOwn(d,'continuation')){base(d);return;}
  const c=d.continuation,o=d.opening;
  assert(c?.schema===1&&o?.complete===true&&d.stories[key]?.complete===true,'Invalid continuing campaign');
  assert(c.openingShip?.id===o.shipId,'Invalid opening ship archive');
  base({...d,ships:[c.openingShip],stock:[]});
  shipDomain(d);
  const ship=d.ships.find(x=>x.id===o.shipId);
  assert(ship&&ship.ownerId===o.captainId&&ship.status==='active','Missing active spacecraft');
  assert(Number.isSafeInteger(c.credits)&&c.credits>=0&&Array.isArray(c.cargo)&&c.cargo.every(x=>typeof x==='string'&&x.length>0),'Invalid current resources');
  assert(c.contacts&&typeof c.contacts==='object'&&!Array.isArray(c.contacts),'Invalid current contacts');
  for(const id of Object.keys(o.contacts))assert(c.contacts[id]&&typeof c.contacts[id]==='object','Missing established contact');
  sceneChoices(c.scene);
  // P02a supports only the initial physical position; later increments extend this rule.
  validateTravel(c,ship);validateFacilityPosition(c,ship);
 };
}
export function continuingReducer(baseReduce,domain){
 return (d,a)=>{
  domain(d);
  if(a.type==='campaign.continue'){
   assert(!Object.hasOwn(d,'continuation')&&d.opening.complete&&d.stories[key]?.complete,'Opening must be complete');
   assert(a.payload?.storyId===key,'Invalid continuation request');
   const ship=d.ships.find(x=>x.id===d.opening.shipId);
   d.continuation={schema:1,openingShip:structuredClone(ship),credits:d.opening.credits,cargo:structuredClone(d.opening.cargo),contacts:structuredClone(d.opening.contacts),scene:{berth:'dock',room:'bridge'}};
  }else if(a.type.startsWith('facility.')){assert(d.continuation,'Complete opening first');facilityReduce(d,a);
  }else if(a.type.startsWith('travel.')){
   assert(d.continuation,'Complete opening first');travelReduce(d,a);
  }else{
   assert(!Object.hasOwn(d,'continuation'),'Opening is archived');
   return baseReduce(d,a);
  }
  domain(d);return d;
 };
}
export const continuationAction=s=>({id:'continue-after-opening',revision:s.revision,type:'campaign.continue',payload:{storyId:key}});
