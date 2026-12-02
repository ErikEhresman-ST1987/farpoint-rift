import {assert,canonical} from '../campaign/state.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(x);
const text=x=>typeof x==='string'&&x.trim().length>0;
const integer=x=>Number.isSafeInteger(x)&&x>=0;
export const families=Object.freeze(['utility','courier','freighter','explorer','mining','rescue','industrial','expedition']);
export const essentialSystems=Object.freeze(['propulsion','power','navigation','communications','life-support','sensors','shielding']);
export const moduleRoles=Object.freeze(['cargo','passenger','tractor','medical','workshop','survey','laboratory','probe','mineral-scanner','mineral-extractor','refinery','gas-scanner','gas-collector','gas-compression','gas-storage','environmental-shielding','salvage']);
export function validateHull(h){
 canonical(h);assert(h&&id(h.id)&&text(h.name)&&families.includes(h.family),'Invalid hull definition');
 assert(integer(h.moduleSpaces)&&integer(h.powerCapacity)&&integer(h.cargoCapacity)&&integer(h.accommodation)&&h.accommodation>=1,'Invalid hull capacity');
 assert(Array.isArray(h.mounts)&&h.mounts.every(text)&&new Set(h.mounts).size===h.mounts.length,'Invalid hull mounts');return h;
}
export function validateEquipment(e){
 canonical(e);assert(e&&id(e.id)&&text(e.name)&&['essential','module'].includes(e.kind),'Invalid equipment definition');
 assert((e.kind==='essential'?essentialSystems:moduleRoles).includes(e.role),'Invalid equipment role');
 assert(integer(e.spaces)&&integer(e.power)&& (e.kind==='essential'?e.spaces===0:e.spaces>0),'Invalid equipment requirements');
 assert(Array.isArray(e.mounts)&&e.mounts.every(text)&&new Set(e.mounts).size===e.mounts.length,'Invalid equipment mounts');return e;
}
export function catalog(hulls,equipment){
 const index=(records,validate)=>{assert(Array.isArray(records),'Invalid definitions');const map=new Map();for(const r of records){validate(r);assert(!map.has(r.id),'Duplicate definition');map.set(r.id,structuredClone(r));}return map;};
 return {hulls:index(hulls,validateHull),equipment:index(equipment,validateEquipment)};
}
export function extendCatalog(previous,hulls,equipment){
 const next=catalog([...previous.hulls.values(),...hulls],[...previous.equipment.values(),...equipment]);return next;
}
export function validateShip(s,defs){
 canonical(s);assert(s&&s.schema===1&&id(s.id)&&id(s.hullId)&&text(s.name),'Invalid ship identity');
 const hull=defs.hulls.get(s.hullId);assert(hull,'Unknown hull');
 assert((s.ownerId===null||id(s.ownerId))&&id(s.locationId)&&['active','stored','retired','scrapped'].includes(s.status),'Invalid ship state');
 assert(integer(s.condition)&&s.condition<=100&&Array.isArray(s.equipment),'Invalid ship condition or equipment');
 const instances=new Set(),slots=new Set();let spaces=0,power=0;
 for(const item of s.equipment){assert(item&&id(item.id)&&!instances.has(item.id)&&integer(item.condition)&&item.condition<=100,'Invalid equipment instance');instances.add(item.id);const e=defs.equipment.get(item.definitionId);assert(e,'Unknown equipment');assert(e.mounts.every(m=>hull.mounts.includes(m)),'Incompatible mount');if(e.kind==='essential'){assert(!slots.has(e.role),'Duplicate essential system');slots.add(e.role);}spaces+=e.spaces;power+=e.power;}
 assert(spaces<=hull.moduleSpaces&&power<=hull.powerCapacity,'Hull capacity exceeded');
 if(s.status==='active'||s.status==='stored')assert(essentialSystems.every(x=>slots.has(x)),'Missing essential system');
 if(s.status==='scrapped')assert(s.equipment.length===0,'Scrapped ship retains installed equipment');
 if(s.history!==undefined)assert(Array.isArray(s.history)&&s.history.every(text),'Invalid significant history');
 return s;
}
export function createShip(data,defs){return validateShip(structuredClone({...data,schema:1}),defs);}
export function validateAvailability(a,defs){
 canonical(a);assert(a&&Array.isArray(a.hulls)&&Array.isArray(a.equipment),'Invalid availability');
 for(const [list,map] of [[a.hulls,defs.hulls],[a.equipment,defs.equipment]]){assert(new Set(list).size===list.length&&list.every(x=>map.has(x)),'Unknown or duplicate available definition');}return a;
}
