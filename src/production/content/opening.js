import {assert,canonical} from '../campaign/state.js';
import {narrativeDomain,narrativeReducer,narrativeVariables} from './narrative.js';
const key='an-old-favor', origin='avelis:caldris-station', destination='avelis:halden-works';
const amount=x=>Number.isSafeInteger(x)&&x>=0;
const validName=x=>typeof x==='string'&&x.trim()===x&&x.length>0&&x.length<=60&&!/[\u0000-\u001f\u007f]/.test(x);
const vars=(d,defs)=>narrativeVariables(d,defs,key,['checkpoint','branch','rename_ship']);
export function openingInitial({captainId,ship,startingCredits,deliveryPayment}){
 assert(typeof captainId==='string'&&captainId&&ship?.id&&ship.ownerId===null&&ship.locationId===origin&&ship.name==='Wayward Star'&&amount(startingCredits)&&amount(deliveryPayment)&&amount(startingCredits+deliveryPayment),'Invalid opening configuration');
 return {stories:{},ships:[structuredClone(ship)],stock:[],opening:{captainId,shipId:ship.id,startingCredits,deliveryPayment,credits:0,stage:0,assignment:'unassigned',cargo:[],contacts:{},encounter:null,complete:false,chosenName:null}};
}
function expected(o,stage,branch,complete){
 const contacts={};
 if(stage>=1)contacts.elias={location:origin,relationship:'family-mentor'};
 if(stage>=3)contacts.brannik={location:destination,relationship:'mechanic-family-friend'};
 if(stage>=5)contacts.taris={vessel:'Silverwing',relationship:branch==='assisted'?'grateful-friend':branch==='relayed'?'positive-acquaintance':'encounter-recorded'};
 return {stage,assignment:stage>=7?'completed':stage>=3?'accepted':'unassigned',cargo:stage>=3&&stage<6?['machinery-components']:[],credits:(stage>=3?o.startingCredits:0)+(stage>=7?o.deliveryPayment:0),contacts,encounter:stage>=5?{response:branch,propulsion:branch==='assisted'?'restored':'unconfirmed',assistance:branch==='assisted'?'personal':branch==='relayed'?'coordinated':'declined'}:null,complete};
}
export function openingDomain(defs,shipDomain){
 return d=>{
 narrativeDomain(defs)(d);shipDomain(d);
 const o=d.opening,s=d.ships.find(s=>s.id===o?.shipId);
 assert(o&&s&&typeof o.captainId==='string'&&o.captainId&&amount(o.startingCredits)&&amount(o.deliveryPayment)&&amount(o.startingCredits+o.deliveryPayment),'Invalid opening state');
 const v=d.stories[key]?vars(d,defs):{checkpoint:0,branch:'',rename_ship:false};
 const stage=v.checkpoint;assert(Number.isInteger(stage)&&stage>=0&&stage<=7&&(stage<5||['assisted','relayed','declined'].includes(v.branch)),'Invalid opening checkpoint');
 const e=expected(o,stage,v.branch,d.stories[key]?.complete??false);
 for(const k of Object.keys(e))assert(canonical(o[k])===canonical(e[k]),'Opening state mismatch: '+k);
 assert(s.ownerId===(stage>=1?o.captainId:null)&&s.locationId===(stage>=6?destination:stage>=4?'avelis:opening-transit':origin),'Opening ship mismatch');
 assert(stage>=2?validName(o.chosenName)&&s.name===o.chosenName&&(v.rename_ship||o.chosenName==='Wayward Star'):o.chosenName===null&&s.name==='Wayward Star','Opening name mismatch');
 };
}
export function openingReducer(defs,shipDomain){
 const domain=openingDomain(defs,shipDomain);
 const reduce=narrativeReducer(defs,a=>a.payload?.storyId===key,()=>{});
 return (d,a)=>{
 domain(d);const o=d.opening,prior=o.stage;
 reduce(d,a);const v=vars(d,defs),stage=v.checkpoint;
 assert(stage>=prior,'Opening checkpoint reversed');
 const s=d.ships.find(s=>s.id===o.shipId);
 if(prior<2&&stage>=2){const name=v.rename_ship?a.payload.shipName:'Wayward Star';assert(validName(name),'Valid spacecraft name required');o.chosenName=name;s.name=name;}
 else assert(a.payload.shipName===undefined,'Unexpected spacecraft name');
 if(stage>=1)s.ownerId=o.captainId;
 s.locationId=stage>=6?destination:stage>=4?'avelis:opening-transit':origin;
 Object.assign(o,expected(o,stage,v.branch,d.stories[key].complete));
 domain(d);return d;
 };
}
