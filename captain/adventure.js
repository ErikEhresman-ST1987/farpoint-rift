import {assert} from '../src/production/campaign/state.js';
import {registry,narrativeDomain,narrativeReducer,narrativeView,narrativeVariables} from '../src/production/content/narrative.js';
import pack from './generated/room-for-tomorrow.json' with {type:'json'};
import {atMerath,community,ashore,residents} from './community.js';
import {start,act,ready} from '../graphics-lab/rules.js';

export const adventureId='room-for-tomorrow',reward=70;
const outcomes=['archive','nursery'],consultants=[residents[1].id,residents[2].id];
let defs,problem;
try{
 assert(pack.manifest.id===adventureId&&pack.manifest.version==='0.1'&&pack.manifest.outcomes.join(',')===outcomes.join(','),'Unsupported Room for Tomorrow package');
 defs=registry([pack]);
}catch(e){problem=e.message}
export const adventureContentError=()=>problem;
export const adventure=d=>d.roomForTomorrow??null;
export const adventureAvailable=d=>!!community(d)?.accomplishment;
export const cabinetAt=d=>atMerath(d)&&community(d)?.area==='greenhouse';
export const cabinetOpen=d=>!!adventure(d)?.panel;
export const cabinetUnit=d=>adventure(d)?.unit;
export const decisionReady=d=>!!(cabinetAt(d)&&adventure(d)?.unit.done&&adventure(d).consulted.length===2&&!adventure(d).accomplishment&&!cabinetOpen(d)&&!problem);
export const outcomeLabel=id=>id==='archive'?'Protected seed archive':id==='nursery'?'Shared community nursery':'Cabinet';
const holder=r=>({stories:{[adventureId]:r.story}});
const advance=(h,type,index)=>narrativeReducer(defs,()=>true,()=>{})(h,{type,payload:{storyId:adventureId,...(index===undefined?{}:{index})}});
export const storyView=r=>problem||!r?null:narrativeView(holder(r),defs,adventureId);

export function validateAdventure(d){
 if(d.roomForTomorrow===undefined)return;
 const r=d.roomForTomorrow;
 assert(r&&adventureAvailable(d)&&r.version==='0.1'&&typeof r.panel==='boolean'&&Array.isArray(r.consulted)&&new Set(r.consulted).size===r.consulted.length&&r.consulted.every(id=>consultants.includes(id)),'Invalid Room for Tomorrow record');
 assert(!r.panel||cabinetAt(d),'Invalid cabinet access');
 const t=r.unit;
 assert(t&&t.mode==='high'&&[null,'pump'].includes(t.fault)&&typeof t.online==='boolean'&&typeof t.done==='boolean'&&typeof t.message==='string','Invalid cabinet regulator');
 assert(Array.isArray(t.tested)&&new Set(t.tested).size===t.tested.length&&t.tested.every(x=>['pump','sensor'].includes(x)),'Invalid cabinet diagnostics');
 for(const [k,max] of [['power',100],['cooling',100],['spares',2],['stable',5]])assert(Number.isInteger(t[k])&&t[k]>=0&&t[k]<=max,'Invalid cabinet '+k);
 assert(t.spares===(t.fault===null?1:2)&&(t.fault!==null||t.tested.includes('pump')),'Invalid cabinet repair');
 assert(t.done===(t.stable===5)&&(!t.stable||t.online&&ready(t))&&(!t.stable||t.done||r.panel),'Invalid cabinet verification');
 const a=r.accomplishment,n=r.story;
 assert(n&&n.version==='0.1'&&typeof n.ink==='string'&&Array.isArray(n.lines)&&n.lines.every(x=>typeof x==='string')&&typeof n.complete==='boolean','Invalid saved adventure narrative');
 if(a!==null){
  assert(t.done&&r.consulted.length===2&&outcomes.includes(a.outcome)&&a.id===adventureId&&a.reward===reward&&Number.isSafeInteger(a.hours)&&a.hours>=0&&a.hours<=d.hours&&n.complete&&n.outcome===a.outcome,'Invalid Room for Tomorrow accomplishment');
 }else assert(!n.complete&&n.outcome===null,'Unassigned cabinet has narrative outcome');
 // If the bundled package is unavailable, preserve the validated local record and lock D04 actions only.
 if(!problem){
  narrativeDomain(defs)(holder(r));
  const v=narrativeVariables(holder(r),defs,adventureId,['resolution']).resolution;
  assert(v===(a?.outcome??'pending'),'Invalid narrative branch');
  assert(n.complete||storyView(r).choices.length===2,'Invalid pending choice');
 }
}
export function suspendCabinet(d){
 const r=adventure(d);if(!r)return;
 if(!r.unit.done&&r.unit.stable)r.unit={...r.unit,stable:0};
 r.panel=false;
}
export function adventureReduce(d,a){
 assert(!problem,'Room for Tomorrow content unavailable');
 assert(adventureAvailable(d)&&atMerath(d)&&ashore(d),'Restore Merath water service and disembark first');
 const area=community(d).area,operation=a.operation,r=adventure(d);
 if(a.type==='adventure.accept'){
  assert(area==='gathering','Speak with Sorell at the gathering area');
  if(r)return;
  const h={stories:{}};advance(h,'story.start');
  d.roomForTomorrow={version:'0.1',consulted:[],panel:false,unit:start('high','pump'),story:h.stories[adventureId],accomplishment:null};return;
 }
 assert(r,'Accept Room for Tomorrow first');
 if(a.type==='adventure.consult'){
  const person=residents.find(x=>x.id===operation?.resident);
  assert(!r.panel&&person&&person.area===area&&consultants.includes(person.id),'Consult the resident at their location');
  if(!r.consulted.includes(person.id))r.consulted.push(person.id);return;
 }
 if(a.type==='adventure.open'){assert(cabinetAt(d),'Visit the greenhouse cabinet');r.panel=true;return;}
 if(a.type==='adventure.close'){assert(cabinetAt(d)&&r.panel,'Cabinet is not open');suspendCabinet(d);return;}
 if(a.type==='adventure.thermal'){
  assert(cabinetAt(d)&&r.panel,'Inspect the greenhouse cabinet first');
  assert(['adjust','toggle','test','replace','tick','suspend'].includes(operation?.type),'Invalid cabinet action');
  if(operation.type==='adjust')assert(['power','cooling'].includes(operation.key)&&Number.isInteger(operation.value)&&operation.value>=0&&operation.value<=100,'Invalid cabinet setting');
  if(['test','replace'].includes(operation.type))assert(['pump','sensor'].includes(operation.part),'Invalid cabinet component');
  if(r.unit.done)return;
  r.unit=operation.type==='suspend'?{...r.unit,stable:0}:act(r.unit,operation);return;
 }
 if(a.type==='adventure.choose'){
  assert(cabinetAt(d)&&!r.panel,'Return to the greenhouse decision');
  if(r.accomplishment){assert(operation?.outcome===r.accomplishment.outcome,'Cabinet already assigned');return;}
  assert(decisionReady(d),'Verify cabinet and hear both viewpoints first');
  const index=outcomes.indexOf(operation?.outcome);assert(index>=0,'Invalid recommendation');
  assert(Number.isSafeInteger(d.credits+reward),'Credit limit exceeded');
  const h=holder(r);advance(h,'story.choose',index);
  const next=h.stories[adventureId];assert(next.complete&&next.outcome===outcomes[index],'Unexpected narrative outcome');
  r.story=next;r.accomplishment={id:adventureId,outcome:next.outcome,reward,hours:d.hours};d.credits+=reward;return;
 }
 throw Error('Unknown adventure action');
}
export const dialogue=Object.freeze({
 offer:[
 "Captain! Now that the water is flowing again, we've been making plans for the greenhouse. Perhaps a few too many plans.",
 "Barek recovered a thermal cabinet. I promised residents we could use it to start plants for their home gardens, but Iona needs it for a seed archive. There's only room for one arrangement, and the cabinet isn't working.",
 "Would you look at it and help us decide? Iona and I would value an independent recommendation. We can pay seventy credits when the work is finished, whichever use you recommend."
 ],
 accept:"Thank you. Hear Iona's reasons and speak with Barek about the cabinet. I'll respect whichever recommendation you make once you've heard us both.",
 defer:"Of course. Stop by if you find yourself with some time.",
 iona:[
 "Several of our older growers have spent years saving seed from plants that do well here. At the moment, each keeps their own supply.",
 "I promised them a dependable reserve. If someone's crop fails, or they can no longer tend their garden, we won't have to start again with whatever varieties happen to be available.",
 "Sorell has a good reason for wanting the cabinet too. If you recommend the nursery, we'll keep the seeds in their current storage and continue the work as best we can. I can accept that."
 ],
 barek:[
 "The cabinet's frame is sound. The regulator is another matter. I wouldn't put a single seed in there until someone's tested it under load.",
 "Both the sealed reserve drawers and nursery racks are suitable for the same cabinet, but they take up the whole chamber. We can't simply divide it in two.",
 "I've left two spare components with the cabinet in the greenhouse. Test the regulator, repair whatever is faulty, and verify it before anyone puts it to work."
 ],
 barekVerified:"I've seen the verified readings. Good work, Captain. Both proposed uses are suitable now.",
 advice:"Test the pump and sensor first. Switch the unit off before replacing a failed component. Once it's running, balance power and cooling until the temperature and flow are stable and the output is sufficient.",
 verified:"It's holding steady. Now we can make a real decision about what goes inside.",
 waiting:"The cabinet is ready whenever we've settled on a use for it. There's no need to rush your decision.",
 unfinished:"The cabinet is still available for you to work on. The greenhouse is doing well with the restored irrigation.",
 archive:{
  greenhouse:"We've finally got a common place for the varieties our growers have been saving. Thank you for helping us keep that promise.",
  gathering:"I'd hoped to have more starter plants to offer, but we'll keep the program going in the regular beds. Next time I make a promise, I'll check what Iona has promised first.",
  water:"The archive regulator is holding its settings. It's good to see that old cabinet doing useful work again."
 },
 nursery:{
  greenhouse:"We're keeping the seed collection going as before. The nursery has a proper place for starter plants now, and I'll be able to show people how to look after them.",
  gathering:"Residents who never thought they could grow their own food will have somewhere to begin. I'll make sure Iona is involved before I promise the next program.",
  water:"The nursery regulator is holding its settings. It's good to see that old cabinet doing useful work again."
 }
});
export function adventureGuidance(d){
 const r=adventure(d);if(!adventureAvailable(d))return null;
 if(problem)return 'Room for Tomorrow content unavailable — existing progress retained.';
 if(!r)return 'Speak with Sorell about the recovered cabinet.';
 if(r.accomplishment)return 'Room for Tomorrow · '+outcomeLabel(r.accomplishment.outcome)+' established · 70 credits paid';
 if(!r.consulted.includes(consultants[0]))return 'Speak with Iona at the greenhouse about the seed reserve.';
 if(!r.consulted.includes(consultants[1]))return 'Speak with Barek at the water facility about the cabinet.';
 if(!r.unit.done)return 'Inspect the greenhouse cabinet and restore the thermal regulator.';
 return 'The cabinet is verified. Recommend its use when you’re ready.';
}
