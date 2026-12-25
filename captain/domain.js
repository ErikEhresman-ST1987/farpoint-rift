import {assert} from '../src/production/campaign/state.js';
import {localDestinations,berthAt,travelEconomy as E} from '../src/production/campaign/travel.js';
import {validateWork,workReduce,suspendFacility} from './opportunities.js';
import {validateCommunity,communityReduce,ashore} from './community.js';
import {validateAdventure,adventureReduce,suspendCabinet} from './adventure.js';
import {start,act} from '../graphics-lab/rules.js';
export const thermal=d=>d.thermal??start();
export const sites=localDestinations();
export const initial=()=>({schema:1,id:crypto.randomUUID(),revision:0,receipts:[],data:{ship:{id:'captain-utility',name:'Utility vessel',location:'avelis:halden-works'},berth:'dock',course:null,fuel:100,hullHalf:200,credits:300,hours:0}});
export function domain(d){assert(d.ship?.id==='captain-utility'&&d.ship.name==='Utility vessel'&&sites.some(s=>s.id===d.ship.location),'Invalid ship');assert(['free',berthAt(d.ship.location)].includes(d.berth),'Invalid berth');assert(d.course===null||sites.some(s=>s.id===d.course&&s.id!==d.ship.location),'Invalid course');for(const [k,max] of [['fuel',100],['hullHalf',200],['credits',Number.MAX_SAFE_INTEGER],['hours',Number.MAX_SAFE_INTEGER]])assert(Number.isSafeInteger(d[k])&&d[k]>=0&&d[k]<=max,'Invalid '+k);if(d.thermal!==undefined){const t=d.thermal;assert(t.mode==='standard'&&[null,'pump','sensor'].includes(t.fault)&&typeof t.online==='boolean'&&typeof t.done==='boolean'&&Array.isArray(t.tested)&&t.tested.every(x=>['pump','sensor'].includes(x))&&typeof t.message==='string','Invalid thermal unit');for(const [k,max] of [['power',100],['cooling',100],['spares',2],['stable',5]])assert(Number.isInteger(t[k])&&t[k]>=0&&t[k]<=max,'Invalid thermal '+k);assert(t.done===(t.stable===5),'Invalid verification');}validateWork(d);validateCommunity(d);validateAdventure(d);return d}
export function reduce(d,a){if(a.type.startsWith('adventure.')){adventureReduce(d,a);return domain(d)}if(a.type.startsWith('community.')){if(['community.move','community.leave'].includes(a.type))suspendCabinet(d);communityReduce(d,a);if(a.type==='community.enter'&&d.thermal?.stable&&!d.thermal.done)d.thermal={...d.thermal,stable:0};return domain(d)}assert(!ashore(d),'Return to the ship first');switch(a.type){
case 'work.accept':case 'work.thermal':workReduce(d,a);break;
case 'thermal':{assert(['adjust','toggle','test','replace','tick','suspend'].includes(a.operation?.type),'Invalid thermal action');const t=thermal(d);d.thermal=a.operation.type==='suspend'?{...t,stable:t.done?5:0}:act(t,a.operation);break;}
case 'plot':assert(sites.some(s=>s.id===a.destination&&s.id!==d.ship.location),'Invalid destination');d.course=a.destination;break;
case 'depart':assert(d.berth!=='free'&&d.course&&d.fuel>=E.fuel&&d.hullHalf>=1,'Departure unavailable');suspendFacility(d);d.berth='free';break;
case 'travel':assert(d.berth==='free'&&d.course&&d.fuel>=E.fuel&&d.hullHalf>=1,'Travel unavailable');d.fuel-=E.fuel;d.hullHalf--;d.hours+=E.hours;d.ship.location=d.course;d.course=null;break;
case 'berth':assert(d.berth==='free'&&berthAt(d.ship.location)!=='free'&&d.credits>=E.docking,'Berthing unavailable');d.credits-=E.docking;d.berth=berthAt(d.ship.location);break;
case 'refuel':assert(d.berth!=='free'&&sites.find(s=>s.id===d.ship.location).services?.some(s=>s.type==='supplies'&&s.status==='available'),'Supplies unavailable');{const n=Math.min(100-d.fuel,Math.floor(d.credits/E.refuel));assert(n>0,'No fuel purchase available');d.fuel+=n;d.credits-=n*E.refuel;}break;
case 'repair':assert(d.berth!=='free'&&d.ship.location==='avelis:halden-works','Repair unavailable');{const n=Math.min(200-d.hullHalf,Math.floor(d.credits/E.repair)*2);assert(n>0,'No repair available');d.hullHalf+=n;d.credits-=Math.ceil(n/2)*E.repair;}break;
default:throw Error('Unknown action')}return domain(d)}

 // Presentation guidance only: eligibility remains enforced by reduce().
export function navigationGuidance(d){
 const destination=sites.find(x=>x.id===d.ship.location), type=berthAt(d.ship.location);
 const ready=d.fuel>=E.fuel&&d.hullHalf>=E.wearHalf;
 const allowed={
  depart:!!(d.berth!=='free'&&d.course&&ready),
  travel:!!(d.berth==='free'&&d.course&&ready),
  berth:d.berth==='free'&&type!=='free'&&d.credits>=E.docking,
  refuel:d.berth!=='free'&&!!destination.services?.some(x=>x.type==='supplies'&&x.status==='available')&&d.fuel<100&&d.credits>=E.refuel,
  repair:d.berth!=='free'&&d.ship.location==='avelis:halden-works'&&d.hullHalf<200&&d.credits>=E.repair
 };
 const labels={depart:'Depart berth',travel:'Engage drive',berth:type==='land'?'Land':type==='dock'?'Dock':'Dock / land',refuel:'Buy fuel (2 credits/unit)',repair:'Repair hull (5 credits/point)'};
 let next=null,message='',caution=false;
 if(d.course){
  if(!ready){caution=true;message='Travel requires '+E.fuel+' fuel and 0.5% hull. '+(allowed.refuel?'Buy fuel if needed. ': '')+(allowed.repair?'Repair hull if needed. ': '')+(allowed.berth?'Berth here to access available services.':'');}
  else {next=allowed.depart?'depart':'travel';message='Next: '+labels[next]+'.';}
 }else if(allowed.berth){next='berth';message='Next: '+labels.berth+' or select another destination.';}
 else if(d.berth==='free'&&type!=='free'){caution=true;message='Berthing requires '+E.docking+' credits. Select another destination to continue.';}
 else if(d.berth==='free'){message='Arrival complete · no berth at this waypoint. Select your next destination.';}
 else {message='Select a destination to plot your course.';}
 return {allowed,labels,next,message,caution};
}

