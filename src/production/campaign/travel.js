import {assert,canonical} from './state.js';
import {startingFacilities} from '../content/facilities.js';
export const travelEconomy=Object.freeze({capacity:100,fuel:5,wearHalf:1,hours:2,docking:10,refuel:2,repair:5});
export const orennaWaypoint={id:'avelis:orenna',name:'Orenna',site:'Exploration waypoint — no berth',systemId:'avelis'};
export const localDestinations=()=>[...startingFacilities().filter(f=>f.systemId==='avelis'),orennaWaypoint];
const sites=localDestinations();
export const berthAt=id=>{const f=sites.find(x=>x.id===id);assert(f,'Unknown local destination');if(id==='avelis:orenna')return 'free';return ['settlement','observatory'].includes(f.type)?'land':'dock';};
export const travelState=c=>c.travel??{fuel:100,hours:0,halfWear:0,course:null,pending:null};
export const hullCondition=(ship,c)=>ship.condition-travelState(c).halfWear/2;
export function validateTravel(c,ship){
 const t=travelState(c);berthAt(ship.locationId);
 assert(['free',berthAt(ship.locationId)].includes(c.scene.berth),'Invalid local berth');
 assert(Number.isSafeInteger(t.fuel)&&t.fuel>=0&&t.fuel<=100&&Number.isSafeInteger(t.hours)&&t.hours>=0&&[0,1].includes(t.halfWear)&&hullCondition(ship,c)>=0,'Invalid travel resources');
 assert(t.course===null||sites.some(f=>f.id===t.course&&f.id!==ship.locationId),'Invalid course');
 if(t.pending!==null)assert(t.pending.from===ship.locationId&&t.pending.to===t.course&&t.course!==null&&c.scene.berth==='free'&&c.scene.room==='bridge','Invalid pending journey');
 if(!Object.hasOwn(c,'travel'))assert(ship.locationId==='avelis:halden-works'&&canonical(c.scene)===canonical({berth:'dock',room:'bridge'}),'Invalid legacy position');
}
export function travelReduce(d,a){
 const c=d.continuation,ship=d.ships.find(x=>x.id===d.opening.shipId),t=c.travel??=travelState(c),p=a.payload??{};
 assert(c.scene.room==='bridge','Return to bridge');
 if(t.pending)assert(a.type==='travel.arrive','Journey in progress');
 switch(a.type){
 case 'travel.plot':assert(sites.some(f=>f.id===p.destination&&f.id!==ship.locationId),'Invalid destination');t.course=p.destination;break;
 case 'travel.depart':assert(c.scene.berth!=='free'&&t.course&&t.fuel>=5&&hullCondition(ship,c)>=.5&&c.credits>=10,'Departure unavailable');c.scene.berth='free';break;
 case 'travel.engage':assert(c.scene.berth==='free'&&t.course&&t.fuel>=5&&hullCondition(ship,c)>=.5&&c.credits>=10,'Engagement unavailable');assert(ship.equipment.some(e=>e.definitionId==='equipment:standard-propulsion'&&e.condition>0),'Propulsion unavailable');t.fuel-=5;t.hours+=2;if(t.halfWear){ship.condition--;t.halfWear=0;}else t.halfWear=1;t.pending={from:ship.locationId,to:t.course};break;
 case 'travel.arrive':assert(t.pending,'No pending journey');assert(!t.pending.encounter,'Resolve incoming encounter before arrival');ship.locationId=t.pending.to;t.pending=null;t.course=null;break;
 case 'travel.berth':assert(c.scene.berth==='free'&&c.credits>=10&&berthAt(ship.locationId)!=='free','Berthing unavailable');c.credits-=10;c.scene.berth=berthAt(ship.locationId);break;
 default:throw Error('Unknown travel action');
 }
 return d;
}
