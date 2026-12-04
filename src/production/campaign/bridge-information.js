import {startingFacilities,serviceStatus} from '../content/facilities.js';
import {facilityRooms} from './facility.js';
import {roomNames} from '../content/scene-access.js';
import {travelState,hullCondition} from './travel.js';
// The saved committed action journal is the discovery record. No save migration or replay of effects.
export function discoveredDestinations(s){
 const known=new Set(),valid=new Set(startingFacilities().map(f=>f.id));let location=null,course=null;
 for(const a of s.receipts){
  if(a.type==='campaign.continue'){location=s.data.continuation?.openingShip?.locationId;if(valid.has(location))known.add(location);}
  if(a.type==='travel.plot')course=a.payload?.destination;
  if(a.type==='travel.arrive'){location=course;course=null;}
  if(a.type==='travel.berth'&&valid.has(location))known.add(location);
 }
 return known;
}
export function destinationDirectory(s){
 const known=discoveredDestinations(s);
 return startingFacilities().filter(f=>f.systemId==='avelis').map(f=>{
 const discovered=known.has(f.id);
 return {id:f.id,name:f.name,site:f.site,discovered,rooms:discovered?facilityRooms(f.id).map(r=>roomNames[r]):[],services:discovered?[...(serviceStatus(f,'supplies')==='available'&&facilityRooms(f.id).some(r=>r==='commerce'||r==='engineering')?['Refueling']:[]),...(serviceStatus(f,'basic-repair')==='available'&&facilityRooms(f.id).includes('engineering')?['Hull repair']:[])]:[]};
 });
}
export function bridgeIndicators(ship,c){return {cargo:c.cargo.length,hull:hullCondition(ship,c),fuel:travelState(c).fuel,power:ship.equipment.find(e=>e.definitionId==='equipment:standard-power')?.condition??0,course:travelState(c).course,communications:'idle'};}
