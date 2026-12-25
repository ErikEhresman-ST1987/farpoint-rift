import {assert} from '../src/production/campaign/state.js';
import {start,act,ready} from '../graphics-lab/rules.js';

// Authored opportunity and persistent outcome, independent of the ship's equipment.
export const haldenWork=Object.freeze({
 id:'halden-thermal-service',site:'avelis:halden-works',title:'Restore thermal regulation',
 location:'Halden Works',mode:'high',fault:'sensor',reward:80,
 request:'The facility thermal regulator is out of tolerance. Diagnose the failed component, restore it and verify stable operation.',
 result:'Halden Works thermal regulator restored to operational service.'
});
export const opportunities=Object.freeze([haldenWork]);
export const workRecord=(d,id=haldenWork.id)=>d.work?.[id]??null;
export const atWorkSite=(d,def=haldenWork)=>d.ship.location===def.site&&d.berth==='dock';
export const workUnit=(d,id=haldenWork.id)=>workRecord(d,id)?.unit??null;
export function validateWork(d){
 if(d.work===undefined)return;
 assert(d.work&&typeof d.work==='object'&&!Array.isArray(d.work),'Invalid work records');
 for(const [id,r] of Object.entries(d.work)){
  const def=opportunities.find(x=>x.id===id);
  assert(def&&r&&typeof r==='object'&&r.unit,'Invalid work record');
  const t=r.unit;
  assert(t.mode===def.mode&&[null,def.fault].includes(t.fault)&&typeof t.online==='boolean'&&typeof t.done==='boolean'&&typeof t.message==='string','Invalid facility thermal unit');
  assert(Array.isArray(t.tested)&&new Set(t.tested).size===t.tested.length&&t.tested.every(p=>['pump','sensor'].includes(p)),'Invalid facility diagnostics');
  for(const [k,max] of [['power',100],['cooling',100],['spares',2],['stable',5]])assert(Number.isInteger(t[k])&&t[k]>=0&&t[k]<=max,'Invalid facility '+k);
  assert(t.spares===(t.fault===null?1:2)&&(t.fault!==null||t.tested.includes(def.fault)),'Invalid facility repair');
  assert(t.done===(t.stable===5)&&(!t.stable||t.online&&ready(t)),'Invalid facility verification');
  if(t.done){assert(r.accomplishment?.id===id&&r.accomplishment.reward===def.reward&&Number.isSafeInteger(r.accomplishment.hours)&&r.accomplishment.hours>=0&&r.accomplishment.hours<=d.hours,'Invalid work accomplishment');}
  else assert(r.accomplishment===null,'Unverified accomplishment');
 }
}
export function workReduce(d,a){
 const def=opportunities.find(x=>x.id===a.opportunity);
 assert(def,'Unknown opportunity');
 const r=workRecord(d,def.id);
 if(a.type==='work.accept'){
  if(r)return d;
  d.work??={};d.work[def.id]={unit:start(def.mode,def.fault),accomplishment:null};return d;
 }
 assert(a.type==='work.thermal'&&r,'Accept work first');
 assert(atWorkSite(d,def),'Dock at Halden Works to access the facility unit');
 if(r.accomplishment)return d;
 const op=a.operation;
 assert(['adjust','toggle','test','replace','tick','suspend'].includes(op?.type),'Invalid facility action');
 r.unit=op.type==='suspend'?{...r.unit,stable:0}:act(r.unit,op);
 if(r.unit.done){
  assert(Number.isSafeInteger(d.credits+def.reward),'Credit limit exceeded');
  // The fifth verified tick commits both the facility improvement and payment in one transaction.
  d.credits+=def.reward;
  r.accomplishment={id:def.id,reward:def.reward,hours:d.hours};
 }
 return d;
}
export function suspendFacility(d){
 for(const r of Object.values(d.work??{}))if(!r.unit.done&&r.unit.stable)r.unit={...r.unit,stable:0};
}
export function workGuidance(d,def=haldenWork){
 const record=workRecord(d,def.id),here=atWorkSite(d,def);
 if(record?.accomplishment)return {state:'complete',text:def.result+' Payment received: '+def.reward+' credits.',action:here?'inspect':null,label:'Inspect restored unit'};
 if(!record)return {state:'available',text:'Service request available · '+def.reward+' credits on verified completion.',action:'accept',label:'Accept service request'};
 if(here)return {state:'accepted',text:'Docked at Halden Works. Facility equipment is ready for inspection.',action:'open',label:'Enter facility engineering'};
 if(d.ship.location===def.site)return {state:'accepted',text:'Dock at Halden Works before accessing the equipment.',action:'bridge',label:'Return to bridge'};
 return {state:'accepted',text:'Travel to Halden Works and dock to access the equipment.',action:'route',label:'Set course to Halden Works'};
}
