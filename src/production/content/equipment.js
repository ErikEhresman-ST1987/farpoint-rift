import {assert,canonical} from '../campaign/state.js';
import {catalog,essentialSystems,moduleRoles,validateShip} from './spacecraft.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(x);
const titles={'gas-collector':'Gas collector','gas-storage':'Gas containment tanks','gas-compression':'Gas compressor','mineral-extractor':'Mineral extractor','survey':'Survey sensors','probe':'Exploration probes','tractor':'Tractor and towing system','workshop':'Engineering workshop'};
const label=x=>titles[x]??x.replaceAll('-',' ').replace(/^./,c=>c.toUpperCase());
const make=(role,kind,spaces,power,mounts=[])=>Object.freeze({id:'equipment:standard-'+role,name:label(role),kind,role,spaces,power,mounts:Object.freeze(mounts)});
export const standardEquipment=Object.freeze([...essentialSystems.map(role=>make(role,'essential',0,1)),...moduleRoles.map(role=>make(role,'module',['laboratory','refinery','mineral-extractor','gas-collector','workshop','passenger'].includes(role)?2:1,['mineral-extractor','gas-collector','refinery','tractor'].includes(role)?3:1,['mineral-extractor','gas-collector','tractor','salvage'].includes(role)?['industrial']:[]))]);
const condition=x=>Number.isSafeInteger(x)&&x>=0&&x<=100;
export function validateInventory(d,defs){
 canonical(d);assert(d&&Array.isArray(d.ships)&&Array.isArray(d.stock),'Invalid equipment inventory');const ships=new Set(),instances=new Set();
 const unique=i=>{assert(!instances.has(i.id),'Duplicate equipment instance across inventory');instances.add(i.id);};
 for(const s of d.ships){validateShip(s,defs);assert(!ships.has(s.id),'Duplicate ship');ships.add(s.id);s.equipment.forEach(unique);}
 for(const entry of d.stock){assert(entry&&id(entry.ownerId)&&id(entry.locationId)&&entry.item&&id(entry.item.id)&&defs.equipment.has(entry.item.definitionId)&&condition(entry.item.condition),'Invalid stored equipment');unique(entry.item);}
 return d;
}
export function reconfigure(d,request,defs,authorize){
 validateInventory(d,defs);assert(request&&id(request.shipId)&&id(request.ownerId)&&id(request.locationId)&&Array.isArray(request.install)&&Array.isArray(request.remove),'Invalid installation request');
 assert(typeof authorize==='function'&&authorize(structuredClone(request),structuredClone(d))===true,'Installation not authorized');
 const next=structuredClone(d),s=next.ships.find(x=>x.id===request.shipId);
 assert(s&&s.ownerId===request.ownerId&&s.locationId===request.locationId&&['active','stored'].includes(s.status),'Ship unavailable');
 const install=new Set(request.install),remove=new Set(request.remove);assert(install.size===request.install.length&&remove.size===request.remove.length&&[...install,...remove].every(id),'Invalid equipment selection');
 for(const itemId of remove){const i=s.equipment.findIndex(x=>x.id===itemId);assert(i>=0,'Equipment not installed');const [item]=s.equipment.splice(i,1);next.stock.push({ownerId:s.ownerId,locationId:s.locationId,item});}
 for(const itemId of install){assert(!remove.has(itemId),'Conflicting equipment selection');const i=next.stock.findIndex(x=>x.item.id===itemId&&x.ownerId===s.ownerId&&x.locationId===s.locationId);assert(i>=0,'Equipment not available locally');const [entry]=next.stock.splice(i,1);s.equipment.push(entry.item);}
 return validateInventory(next,defs);
}
export function equipmentRoles(s,defs){validateShip(s,defs);return new Set(s.equipment.filter(i=>i.condition>0).map(i=>defs.equipment.get(i.definitionId).role));}
export function equipmentCapabilities(s,defs){const r=equipmentRoles(s,defs),has=(...roles)=>roles.every(x=>r.has(x));return {mineralExtraction:has('mineral-extractor','mineral-scanner'),gasHarvesting:has('gas-collector','gas-storage','gas-scanner'),survey:has('survey'),scientificResearch:has('laboratory'),probeDeployment:has('probe'),towing:has('tractor'),salvage:has('salvage'),fieldRepair:has('workshop'),medicalSupport:has('medical'),expandedCargo:has('cargo'),passengerAccommodation:has('passenger')};}
