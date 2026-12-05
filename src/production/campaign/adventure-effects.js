import {assert} from './state.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*$/.test(x);
const kinds=['payment','cargo-load','cargo-deliver','passenger-board','passenger-deliver','contact','discovery','salvage'];
export function validateEffects(m){
 if(!m.effects)return;
 assert(Array.isArray(m.effects),'Invalid effects');const seen=new Set();
 for(const e of m.effects){assert(id(e.id)&&!seen.has(e.id)&&kinds.includes(e.kind)&&((typeof e.stage==='string')!== (typeof e.outcome==='string')),'Invalid effect definition');seen.add(e.id);
 if(e.stage)assert(Object.hasOwn(m.stages??{},e.stage),'Unknown effect stage');else assert(m.outcomes.includes(e.outcome),'Unknown effect outcome');
 if(e.kind==='payment')assert(Number.isSafeInteger(e.amount)&&e.amount>0,'Invalid payment');
 else {assert(id(e.item),'Invalid effect item');if(e.kind==='cargo-load'||e.kind==='cargo-deliver')assert(Number.isSafeInteger(e.units)&&e.units>0&&e.units<=10,'Invalid cargo units');if(['contact','discovery','salvage'].includes(e.kind))assert(typeof e.detail==='string'&&e.detail.length>0,'Invalid effect detail');}
 }
}
const key=(story,item)=>'adventure:'+story+':'+item;
export function applyEffects(d,m,stage,outcome,capacity){
 if(!m.effects)return;
 const c=d.continuation;
 const selected=m.effects.filter(e=>outcome?e.outcome===outcome:e.stage===stage);
 if(!selected.length)return;
 const ledger=c.adventureEffects??={};
 const done=ledger[m.id]??=[];
 for(const e of selected){if(done.includes(e.id))continue;
 const k=key(m.id,e.item);
 switch(e.kind){
 case 'payment':assert(Number.isSafeInteger(c.credits+e.amount),'Credit overflow');c.credits+=e.amount;break;
 case 'cargo-load':assert(c.cargo.length+e.units<=capacity.cargoCapacity&&!c.cargo.includes(k),'Cargo capacity unavailable');c.cargo.push(...Array(e.units).fill(k));break;
 case 'cargo-deliver':assert(c.cargo.filter(x=>x===k).length===e.units,'Missing assigned cargo');c.cargo=c.cargo.filter(x=>x!==k);break;
 case 'passenger-board':{const p=c.passengers??=[];assert(p.length<capacity.accommodation&&!p.includes(k),'Accommodation unavailable');p.push(k);break;}
 case 'passenger-deliver':assert(c.passengers?.includes(k),'Missing passenger');c.passengers=c.passengers.filter(x=>x!==k);break;
 case 'contact':c.contacts[e.item]={relationship:e.detail};break;
 case 'discovery':(c.discoveries??={})[k]=e.detail;break;
 case 'salvage':assert(c.cargo.length<capacity.cargoCapacity&&!c.cargo.includes(k),'Salvage capacity unavailable');c.cargo.push(k);(c.discoveries??={})[k]=e.detail;break;
 }
 done.push(e.id);
 }
 ledger[m.id]=done;
}
export function validateEffectState(c,defs,capacity){
 if(!c)return;
 if(c.adventureEffects!==undefined){assert(c.adventureEffects&&typeof c.adventureEffects==='object'&&!Array.isArray(c.adventureEffects),'Invalid effect ledger');for(const [story,ids] of Object.entries(c.adventureEffects)){const m=defs.get(story)?.manifest;assert(c.adventures?.[story]&&m?.effects&&Array.isArray(ids)&&new Set(ids).size===ids.length&&ids.every(id=>m.effects.some(e=>e.id===id)),'Invalid effect receipt');}}
 if(c.passengers!==undefined)assert(Array.isArray(c.passengers)&&c.passengers.length<=capacity.accommodation&&new Set(c.passengers).size===c.passengers.length&&c.passengers.every(x=>typeof x==='string'&&x.startsWith('adventure:')),'Invalid passengers');
 if(c.discoveries!==undefined)assert(c.discoveries&&typeof c.discoveries==='object'&&!Array.isArray(c.discoveries)&&Object.entries(c.discoveries).every(([k,v])=>k.startsWith('adventure:')&&typeof v==='string'&&v.length),'Invalid discoveries');
 if(c.cargo)assert(c.cargo.length<=capacity.cargoCapacity,'Cargo capacity exceeded');
}
