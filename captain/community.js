import {assert} from '../src/production/campaign/state.js';

export const merathSite='avelis:merath-settlement';
export const merathService=Object.freeze({id:'merath-water-distribution',reward:60,supply:Object.freeze([75,90]),greenhouse:Object.freeze([35,42]),settlement:Object.freeze([42,48])});
export const areas=Object.freeze({gathering:'Gathering area',greenhouse:'Agricultural greenhouse',water:'Water distribution facility'});
const resident=(id,name,role,area,appearance)=>Object.freeze({id,name,role,area,appearance:Object.freeze({...appearance,name})});
export const residents=Object.freeze([
 resident('merath-sorell','Sorell','Community coordinator','gathering',{species:'Velari',variant:1,color:2,shape:1,outfit:'civilian',marking:'striped',accessory:'badge'}),
 resident('merath-iona','Iona Vale','Agricultural grower','greenhouse',{species:'Human',skin:'bronze',head:'round',hair:'braids',hairColor:'#302c29',build:1.12,eyes:'wide',age:'adult',detail:'freckles',outfit:'survey',accessory:'utility-belt'}),
 resident('merath-barek','Barek','Water technician','water',{species:'Draketh',variant:2,color:1,shape:1.08,outfit:'engineer',marking:'crest',accessory:'tool-pouch'})
]);
export const atMerath=d=>d.ship.location===merathSite&&d.berth==='land';
export const community=d=>d.merath??null;
export const ashore=d=>!!community(d)?.area;
const initialCommunity=()=>({area:null,met:[],accepted:false,supply:60,allocation:30,accomplishment:null});
export const waterReadings=(r)=>{
 const greenhouse=Math.round(r.supply*r.allocation/100),settlement=r.supply-greenhouse;
 return {supply:r.supply,greenhouse,settlement};
};
export const inRange=(v,range)=>v>=range[0]&&v<=range[1];
export const waterReady=r=>Object.entries(waterReadings(r)).every(([k,v])=>inRange(v,merathService[k]));
export function validateCommunity(d){
 if(d.merath===undefined)return;
 const r=d.merath;
 assert(r&&typeof r==='object'&&!Array.isArray(r),'Invalid Merath record');
 assert(r.area===null||(Object.hasOwn(areas,r.area)&&atMerath(d)),'Invalid community position');
 assert(Array.isArray(r.met)&&new Set(r.met).size===r.met.length&&r.met.every(id=>residents.some(n=>n.id===id)),'Invalid resident history');
 assert(typeof r.accepted==='boolean','Invalid service acceptance');
 for(const k of ['supply','allocation'])assert(Number.isInteger(r[k])&&r[k]>=0&&r[k]<=100,'Invalid water setting');
 if(!r.accepted)assert(r.supply===60&&r.allocation===30&&!r.accomplishment,'Unaccepted water service changed');
 if(r.accepted)assert(r.met.includes(residents[0].id),'Missing coordinator contact');
 if(r.accomplishment!==null){
  const a=r.accomplishment;
  assert(r.accepted&&waterReady(r)&&a?.id===merathService.id&&a.reward===merathService.reward&&Number.isSafeInteger(a.hours)&&a.hours>=0&&a.hours<=d.hours,'Invalid water accomplishment');
 }
}
export function communityReduce(d,a){
 assert(atMerath(d),'Land at Merath before entering the settlement');
 const r=d.merath??=initialCommunity();
 if(a.type==='community.enter'){assert(!r.area,'Already ashore');r.area='gathering';return d;}
 assert(r.area,'Disembark before visiting the community');
 switch(a.type){
 case 'community.leave':r.area=null;break;
 case 'community.move':assert(Object.hasOwn(areas,a.operation?.area),'Unknown settlement area');r.area=a.operation.area;break;
 case 'community.talk':{
  const person=residents.find(n=>n.id===a.operation?.resident);
  assert(person&&person.area===r.area,'Resident not available here');
  if(!r.met.includes(person.id))r.met.push(person.id);break;
 }
 case 'community.accept':
  assert(r.area==='gathering'&&r.met.includes(residents[0].id),'Discuss the request with Sorell at the gathering area');
  if(!r.accomplishment)r.accepted=true;break;
 case 'community.adjust':{
  assert(r.area==='water'&&r.accepted,'Accept the service and visit the water facility');
  if(r.accomplishment)break;
  const {key,value}=a.operation??{};
  assert(['supply','allocation'].includes(key)&&Number.isInteger(value)&&value>=0&&value<=100,'Invalid water adjustment');
  r[key]=value;break;
 }
 case 'community.verify':
  assert(r.area==='water'&&r.accepted,'Accept the service and visit the water facility');
  if(r.accomplishment)break;
  assert(waterReady(r),'Adjust supply and allocation until all three readings are within range');
  assert(Number.isSafeInteger(d.credits+merathService.reward),'Credit limit exceeded');
  d.credits+=merathService.reward;r.accomplishment={id:merathService.id,reward:merathService.reward,hours:d.hours};break;
 default:throw Error('Unknown community action');
 }
 return d;
}
export function residentDialogue(person,r){
 if(r.accomplishment)return ({
  gathering:'You restored the water supply to both the settlement and greenhouse. Thank you, Captain. We have recorded your service and transferred 60 credits.',
  greenhouse:'The irrigation is flowing again. We can tend the plants without borrowing water from the community reserve. I’m glad you stopped by.',
  water:'Both branches are within their operating ranges. I’ve logged your verified settings; the regulator is back in service.'
 })[person.area];
 return ({
  gathering:r.accepted?'Barek is waiting at the water facility. Iona can explain the greenhouse’s needs, if you want to speak with her first.':'Welcome to Merath. Our water distributor is out of balance. Iona’s greenhouse and the settlement share the reservoir. We can pay 60 credits for a verified restoration, if you have time.',
  greenhouse:'The greenhouse needs 35–42 flow units. We are keeping the plants going by hand, but we need dependable irrigation again.',
  water:r.accepted?'Set the supply within 75–90, then adjust the greenhouse share. Whatever is left goes to the settlement. Aim for 35–42 to the greenhouse and 42–48 to the settlement. You can adjust without penalty, then verify.':'Sorell coordinates requests at the gathering area. Speak with them before working on the distributor.'
 })[person.area];
}
