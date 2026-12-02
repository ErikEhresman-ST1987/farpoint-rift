import {initial as shipInitial,defs,install} from './spacecraft-verification-fixtures.js';
import {startingFacilities} from './content/facilities.js';
import {integratedFacilityDomain,integratedFacilityReducer,facilityContacts} from './content/facility-integration.js';
import {planPopulation} from './content/population-domain.js';
import {canonical} from './campaign/state.js';
export const locationId='kareth:waypost-station',destination='avelis:halden-works';
export const domain=integratedFacilityDomain(defs),reduce=integratedFacilityReducer(defs,a=>a.id.startsWith('fixture-'));
export function initial(){const s=shipInitial(),facilities=startingFacilities(),f=facilities.find(f=>f.id===locationId);f.services.push({type:'equipment-installation',status:'available'});const inventory=s.data;inventory.ships[0].locationId=f.id;inventory.stock.forEach(x=>x.locationId=f.id);return {...s,id:'facility-verification',data:{facilities,inventory,population:{people:[],assignments:[],places:facilities.map(f=>({id:f.id,kind:'facility'}))}}};}
const action=(s,type,payload)=>({id:'fixture-'+s.revision,revision:s.revision,type,payload});
const p={shipId:'ship:test',ownerId:'person:test',locationId};
export const steps=[
['Persistent contact created',s=>action(s,'population.add',planPopulation(s.data.population,[{id:'test:mechanic',species:'Human',age:35,placeId:locationId,occupation:'Mechanic',discipline:'engineering'}])),(n,s)=>facilityContacts(n.data,locationId).length===1],
['Equipment installed locally',s=>action(s,'facility.install',{...install(s).payload,locationId}),(n,s)=>n.data.inventory.stock.length===1&&n.data.inventory.ships[0].equipment.length===s.data.inventory.ships[0].equipment.length+4],
['Facility damage recorded',s=>action(s,'facility.develop',{facilityId:locationId,development:{population:80,sections:2,condition:0}}),n=>n.data.facilities.find(f=>f.id===locationId).development.condition===0],
['Damaged facility rejects repair',s=>action(s,'facility.repair',{...p,condition:100}),null],
['Facility recovery recorded',s=>action(s,'facility.develop',{facilityId:locationId,development:{population:90,sections:2,condition:100}}),n=>n.data.facilities.find(f=>f.id===locationId).development.condition===100],
['Ship repaired after recovery',s=>action(s,'facility.repair',{...p,condition:100}),n=>n.data.inventory.ships[0].condition===100],
['Contact relocates without identity change',s=>action(s,'population.reassign',{personId:'test:mechanic',placeId:destination,occupation:'Mechanic'}),(n,s)=>facilityContacts(n.data,locationId).length===0&&facilityContacts(n.data,destination).length===1&&canonical(n.data.population.people[0].identity)===canonical(s.data.population.people[0].identity)]
];
