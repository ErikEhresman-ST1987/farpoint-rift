import {destinationDirectory,bridgeIndicators} from './bridge-information.js';
import {travelState,hullCondition} from './travel.js';
import {assert} from './state.js';
import {startingFacilities} from '../content/facilities.js';
import {standardEquipment} from '../content/equipment.js';
export const bridgeConsoles=Object.freeze(['operations','navigation','helm','communications','engineering']);
export const bridgeLabels=Object.freeze({operations:'Operations / cargo',navigation:'Navigation',helm:'Helm',communications:'Communications / contacts',engineering:'Engineering / ship status'});
const relationships={'family-mentor':'Family and mentor','mechanic-family-friend':'Mechanic and family friend','grateful-friend':'Grateful friend','positive-acquaintance':'Positive acquaintance','encounter-recorded':'Encounter recorded'};
export function bridgeView(s){
 const d=s.data,c=d.continuation;assert(c&&c.scene.room==='bridge','Bridge unavailable');
 const ship=d.ships.find(x=>x.id===d.opening.shipId);assert(ship,'Active ship unavailable');
 const destinations=startingFacilities().filter(f=>f.systemId==='avelis').map(f=>({id:f.id,name:f.name,site:f.site,current:f.id===ship.locationId}));
 const location=destinations.find(f=>f.current);assert(location,'Unknown local location');
 return {directory:destinationDirectory(s),indicators:bridgeIndicators(ship,c),name:ship.name,captain:d.captain.identity.givenName,location:location.name,berth:c.scene.berth,scene:structuredClone(c.scene),credits:c.credits,cargo:[...c.cargo],condition:hullCondition(ship,c),travel:structuredClone(travelState(c)),equipment:ship.equipment.map(e=>({name:standardEquipment.find(x=>x.id===e.definitionId)?.name??e.definitionId,condition:e.condition})),contacts:Object.entries(c.contacts).map(([id,p])=>({name:id[0].toUpperCase()+id.slice(1),relationship:relationships[p.relationship]??p.relationship,location:p.vessel??destinations.find(f=>f.id===p.location)?.name??'Location unknown'})),destinations};
}
