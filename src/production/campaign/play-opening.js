import {assert} from './state.js';
import {narrativeView} from '../content/narrative.js';
const key='an-old-favor';
export function openingView(s,defs){
 const d=s.data,o=d.opening,ship=d.continuation?.openingShip??d.ships.find(x=>x.id===o.shipId),v=narrativeView(d,defs,key);
 const location=o.stage>=6?'Halden Works, Avelis':o.stage>=4?'In transit, Avelis':'Caldris Station, Avelis';
 const choices=v.choices.map(c=>({...c,rename:o.stage===1&&c.text==='Choose a new spacecraft name.'}));
 const summary=v.complete?[
 ['Spacecraft',ship.name],['Location',location],['Ownership','Transferred to captain'],['Delivery','Completed'],['Payment',o.deliveryPayment.toLocaleString()+' credits'],['Balance',o.credits.toLocaleString()+' credits'],['Elias','Family and mentor'],['Brannik','Mechanic and family friend'],['Taris',o.encounter.response==='assisted'?'Grateful friend':o.encounter.response==='relayed'?'Positive acquaintance':'Encounter recorded'],['Silverwing',o.encounter.response==='assisted'?'Propulsion restored':o.encounter.response==='relayed'?'Assistance arranged; eventual outcome unconfirmed':'Distress call continues; eventual outcome unconfirmed']
 ]:[];
 return {...v,choices,ship:ship.name,location,credits:o.credits,summary};
}
export function openingChoice(s,defs,index,shipName){
 const v=openingView(s,defs),c=v.choices.find(c=>c.index===index);assert(!v.complete&&c,'Choice unavailable');
 if(c.rename)assert(typeof shipName==='string'&&shipName.trim()===shipName&&shipName.length>0&&shipName.length<=60,'Enter a valid spacecraft name');
 else assert(shipName===undefined,'Unexpected spacecraft name');
 return {id:'opening-choice-'+s.revision,revision:s.revision,type:'story.choose',payload:{storyId:key,index,...(c.rename?{shipName}:{})}};
}
