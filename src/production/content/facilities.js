import {assert,canonical} from '../campaign/state.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(x);
const text=x=>typeof x==='string'&&x.trim().length>0;
export const facilityTypes=Object.freeze(['settlement','commercial-station','engineering-station','mining-base','observatory','outpost','medical-center','research-center','shipyard','agricultural-center']);
export const serviceTypes=Object.freeze(['docking','supplies','commerce','accommodation','basic-repair','advanced-repair','equipment-installation','ship-sales','storage','freight','mineral-extraction','mineral-processing','research','observation','medical','advanced-medical','agriculture','administration']);
export function validateFacility(f){
 canonical(f);assert(f&&f.schema===1&&id(f.id)&&text(f.name)&&text(f.systemId)&&facilityTypes.includes(f.type)&&text(f.site),'Invalid facility identity');
 assert(['operating','restricted','closed'].includes(f.status)&&Array.isArray(f.services),'Invalid facility state');
 const seen=new Set();for(const s of f.services){assert(s&&serviceTypes.includes(s.type)&&!seen.has(s.type)&&['available','limited','unavailable'].includes(s.status),'Invalid or duplicate service');seen.add(s.type);}
 if(f.history!==undefined)assert(Array.isArray(f.history)&&f.history.every(text),'Invalid facility history');return f;
}
export function facilityIndex(records){assert(Array.isArray(records),'Invalid facilities');const map=new Map();for(const f of records){validateFacility(f);assert(!map.has(f.id),'Duplicate facility');map.set(f.id,structuredClone(f));}return map;}
export function serviceStatus(f,type){validateFacility(f);assert(serviceTypes.includes(type),'Unknown service');return f.status==='closed'?'unavailable':f.services.find(s=>s.type===type)?.status??'unavailable';}
export function changeFacility(f,change){validateFacility(f);const n=structuredClone(f);assert(change&&['status','service'].includes(change.kind),'Unknown facility change');if(change.kind==='status')n.status=change.status;else{assert(serviceTypes.includes(change.type),'Unknown service');const i=n.services.findIndex(s=>s.type===change.type);const entry={type:change.type,status:change.status};if(i<0)n.services.push(entry);else n.services[i]=entry;}if(change.note!==undefined){assert(text(change.note),'Invalid history note');(n.history??=[]).push(change.note);}return validateFacility(n);}
const make=(system,slug,name,type,site,services)=>({schema:1,id:system+':'+slug,name,systemId:system,type,site,status:'operating',services:services.map(type=>({type,status:'available'}))});
export function startingFacilities(){return [
make('avelis','merath-settlement','Merath settlement','settlement','Merath',['agriculture']),
make('avelis','caldris-station','Caldris Station','commercial-station','Orbit of Merath',['commerce','supplies']),
make('avelis','halden-works','Halden Works','engineering-station','Near Kestrel Belt',['supplies','basic-repair']),
make('avelis','kestrel-mining-base','Kestrel Mining Base','mining-base','Kestrel Belt',['mineral-extraction']),
make('avelis','talora-observatory','Talora Observatory','observatory','Talora',['observation']),
make('kareth','waypost-station','Waypost Station','outpost','Orbit of Vessara',['supplies','basic-repair','accommodation','commerce','administration']),
{...make('kareth','drenak-mining-base','Drenak Mining Base','mining-base','Drenak Belt',['mineral-extraction','freight']),services:[{type:'mineral-extraction',status:'available'},{type:'freight',status:'available'},{type:'mineral-processing',status:'limited'}]}
];}
