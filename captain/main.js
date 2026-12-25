import {openCampaign,initializeCampaign,commitAction,readCampaign,recoverCampaign} from '../src/production/campaign/storage.js';
import {validate} from '../src/production/campaign/state.js';
import {chartMarkup} from '../src/production/navigation-chart.js';
import {workshop} from '../graphics-lab/visual.js';
import {readings,configs,ready} from '../graphics-lab/rules.js';
import {haldenWork,workRecord,workUnit,atWorkSite,workGuidance} from './opportunities.js';
import {atMerath,ashore,community,areas,residents,waterReadings,waterReady,inRange,merathService,residentDialogue} from './community.js';
import {communityScene,residentFigure} from './community-visual.js';
import {adventure,adventureAvailable,cabinetAt,cabinetOpen,cabinetUnit,decisionReady,storyView,adventureContentError,adventureGuidance,outcomeLabel,dialogue} from './adventure.js';
import {sites,initial,domain,reduce,thermal,navigationGuidance} from './domain.js';
const $=id=>document.getElementById(id);let db,s,busy=false,room='bridge',pendingCourse=null,clock=0,suspendPending=false;
const isWorkshop=()=>room==='engineering'||room==='facility'||room==='cabinet';
const activeUnit=()=>room==='cabinet'?cabinetUnit(s.data):room==='facility'?workUnit(s.data):thermal(s.data);
const operationType=()=>room==='cabinet'?'adventure.thermal':room==='facility'?'work.thermal':'thermal';
const status=m=>$('status').textContent=m;
function render(){const d=s.data;if(ashore(d))room=cabinetOpen(d)&&!adventureContentError()?'cabinet':'community';else if(room==='community'||room==='cabinet')room='bridge';if(room==='facility'&&(!workRecord(d)||!atWorkSite(d)))room='work';$('rooms').hidden=ashore(d);$('community').hidden=room!=='community';$('pageTitle').textContent=ashore(d)?'Merath settlement':"Captain's bridge";$('bridge').hidden=room!=='bridge';$('engineering').hidden=!isWorkshop();$('work').hidden=room!=='work';$('location').textContent=sites.find(x=>x.id===d.ship.location).name+' · '+({dock:'Docked',land:'Landed',free:'In space'}[d.berth]);$('gauges').replaceChildren(...[['Fuel',d.fuel+'%'],['Hull',d.hullHalf/2+'%'],['Credits',d.credits],['Ship time',d.hours+' h']].map(([k,v])=>{let e=document.createElement('div'),n=document.createElement('strong');e.textContent=k;n.textContent=v;e.append(n);return e}));const active=document.activeElement?.dataset.destination;
const target=pendingCourse??d.course;
const select=$('destination');
select.replaceChildren(new Option('Choose destination…',''),...sites.filter(x=>x.id!==d.ship.location).map(x=>new Option(x.name,x.id)));
select.options[0].disabled=true;select.value=target??'';select.disabled=busy;
$('course').textContent='Course: '+(sites.find(x=>x.id===target)?.name??'None')+(pendingCourse?' · Saving…':'');
const cue=navigationGuidance(d);
$('nextAction').textContent=busy?'Saving — please wait…':cue.message;
$('nextAction').classList.toggle('caution',!busy&&cue.caution);
for(const e of document.querySelectorAll('#actions button')){
 const action=e.dataset.action, isNext=!busy&&cue.next===action;
 e.disabled=busy||!cue.allowed[action];
 e.classList.toggle('next-action',isNext);
 e.textContent=cue.labels[action]+(isNext?' · Next':'');
}
drawChart(active);drawWork();drawThermal();drawCommunity();}
async function send(type,operation){if(busy||!s)return;if(type==='plot')pendingCourse=operation;busy=true;render();try{const a={id:crypto.randomUUID(),revision:s.revision,type,...(['thermal','work.thermal'].includes(type)||(type.startsWith('community.')||type.startsWith('adventure.'))&&operation!==undefined?{operation}:{}),...(type.startsWith('work.')?{opportunity:haldenWork.id}:{}),...(type==='plot'?{destination:operation}:{})};const p=await commitAction(db,a,reduce,domain);s=p.state;status(type==='adventure.choose'&&adventure(s.data)?.accomplishment?'Saved · Room for Tomorrow completed · 70 credits paid':type==='community.verify'&&community(s.data)?.accomplishment?'Saved · water service restored and 60 credits paid':type==='work.thermal'&&workRecord(s.data)?.accomplishment?'Saved · facility restored and payment received':'Saved · '+type+' complete');return true;}catch(e){status((type==='plot'?'Course not saved · ':'')+e.message+' — reload to refresh saved state.');return false;}finally{pendingCourse=null;busy=false;render()}}
for(const e of document.querySelectorAll('button[data-action]'))e.addEventListener('click',()=>send(e.dataset.action));
$('recover').onclick=async()=>{if(!confirm('Restore the previous valid checkpoint?'))return;try{await recoverCampaign(db,domain);s=validate(await readCampaign(db),domain);$('recover').hidden=true;render();status('Previous checkpoint restored.')}catch(e){status(e.message)}};
async function startup(){try{db=await openCampaign('farpoint-rift-redesign-captain-v1');s=await initializeCampaign(db,initial(),domain);if(!ashore(s.data)&&thermal(s.data).stable&&!thermal(s.data).done){const p=await commitAction(db,{id:crypto.randomUUID(),revision:s.revision,type:'thermal',operation:{type:'suspend'}},reduce,domain);s=p.state;}if(workUnit(s.data)?.stable&&!workUnit(s.data).done&&atWorkSite(s.data)){const p=await commitAction(db,{id:crypto.randomUUID(),revision:s.revision,type:'work.thermal',opportunity:haldenWork.id,operation:{type:'suspend'}},reduce,domain);s=p.state;}if(cabinetOpen(s.data)&&cabinetUnit(s.data)?.stable&&!cabinetUnit(s.data).done&&!adventureContentError()){const p=await commitAction(db,{id:crypto.randomUUID(),revision:s.revision,type:'adventure.thermal',operation:{type:'suspend'}},reduce,domain);s=p.state;}render();status('Campaign ready · saved locally');}catch(e){status('Campaign unavailable: '+e.message);if(db)$('recover').hidden=false}}

function chooseDestination(id){
 if(!s||busy)return;
 if(!sites.some(x=>x.id===id&&x.id!==s.data.ship.location)||id===s.data.course){$('destination').value=s.data.course??'';return;}
 return send('plot',id);
}
function drawChart(active){
 const d=s.data, target=pendingCourse??d.course;
 const nodes=sites.map(x=>({...x,current:x.id===d.ship.location}));
 $('chart').innerHTML=chartMarkup(nodes,target);
 $('selection').textContent=pendingCourse?'Saving selected course…':target?'Course saved · green line marks route.':'Select a destination; gold marks your location.';
 for(const e of $('chart').querySelectorAll('[data-destination]')){
  if(busy)e.setAttribute('aria-disabled','true');
  const choose=()=>{if(e.getAttribute('aria-disabled')!=='true')chooseDestination(e.dataset.destination)};
  e.onclick=choose;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose()}};
  if(active===e.dataset.destination)e.focus({preventScroll:true});
 }
}
$('destination').onchange=()=>chooseDestination($('destination').value);
$('bridgeArt').innerHTML='<svg viewBox="0 0 800 190" aria-label="Utility vessel bridge"><defs><linearGradient id="cbmetal" x2="0" y2="1"><stop stop-color="#8396a0"/><stop offset="1" stop-color="#253b49"/></linearGradient></defs><rect width="800" height="190" fill="url(#cbmetal)"/><path d="M65 15H735L775 112H25Z" fill="#091c2a" stroke="#9ab1bd" stroke-width="5"/>'+Array.from({length:48},(_,i)=>'<circle cx="'+(70+i*97%660)+'" cy="'+(22+i*31%80)+'" r="1" fill="#d4e8f2"/>').join('')+'<path d="M0 112L800 112V190H0Z" fill="#344d5b"/><g role="button" tabindex="0" data-room="nav" aria-label="Navigation console"><rect x="40" y="120" width="320" height="60" rx="7" fill="#102c3b" stroke="#8cb8c5"/><text x="200" y="155" fill="#b6e4df" text-anchor="middle" font-size="22">NAVIGATION</text></g><g role="button" tabindex="0" data-room="engineering" aria-label="Engineering bay"><rect x="440" y="120" width="320" height="60" rx="7" fill="#102c3b" stroke="#8cb8c5"/><text x="600" y="155" fill="#b6e4df" text-anchor="middle" font-size="22">ENGINEERING →</text></g></svg>';
$('scene').innerHTML=workshop('captainThermal');
async function changeRoom(next){
 if(busy||!s||next===room||ashore(s.data))return;
 if(next==='facility'&&(!workRecord(s.data)||!atWorkSite(s.data)))return;
 if(isWorkshop()&&!activeUnit().done&&!(await send(operationType(),{type:'suspend'})))return;
 room=next;clock=performance.now();suspendPending=false;render();
}
$('goBridge').onclick=()=>changeRoom('bridge');$('goEngineering').onclick=()=>changeRoom('engineering');$('goWork').onclick=$('openWork').onclick=()=>changeRoom('work');$('returnWork').onclick=async()=>{if(room==='cabinet'){if(await send('adventure.close')){if(cabinetUnit(s.data)?.done&&!adventure(s.data)?.accomplishment)d04Mode='decision';render();$('adventureTitle').focus();}}else changeRoom('work');};
for(const e of $('bridgeArt').querySelectorAll('[data-room]')){const go=()=>e.dataset.room==='engineering'?changeRoom('engineering'):$('chart').scrollIntoView({block:'nearest'});e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}}
function drawThermal(){if(!isWorkshop()){$('scene').classList.remove('running');return;}const cabinet=room==='cabinet',facility=room==='facility',t=activeUnit(),v=readings(t),c=configs[t.mode];$('engTitle').textContent=cabinet?'Merath · Agricultural thermal cabinet':facility?'Halden Works · Facility engineering':'Engineering bay';$('engOwner').textContent=cabinet?'Community-owned high-load regulator · Room for Tomorrow':facility?'Facility-owned high-load thermal regulator · 80-credit service request':'Ship-owned thermal regulation unit';$('returnWork').hidden=!facility&&!cabinet;$('returnWork').textContent=cabinet?'Return to greenhouse':'Return to service request';$('facilityNext').hidden=!facility&&!cabinet;$('scene').setAttribute('aria-label',cabinet?'Merath agricultural cabinet regulator':facility?'Halden Works service equipment':'Ship engineering equipment');$('scene').classList.toggle('running',isWorkshop()&&t.online&&!document.hidden);$('scene').querySelector('[data-unit-light]').setAttribute('fill',t.done?'#8fe0b6':t.online?'#e8bc68':'#63727a');$('scene').querySelector('[data-unit-text]').textContent=t.done?'VERIFIED':t.online?'RUNNING':'STANDBY';$('engStatus').textContent=t.message;$('power').textContent=t.online?'Stop unit':'Start unit';$('pv').textContent=t.power;$('cv').textContent=t.cooling;$('powerRange').value=t.power;$('coolingRange').value=t.cooling;$('meters').innerHTML=[['Temperature',v.heat,c.target],['Flow',v.flow,c.flow],['Output',v.output,50]].map(([n,x,y],i)=>'<div><small>'+n+'</small><strong class="'+((i===2?x>=y:Math.abs(x-y)<=c.tolerance)?'good':'warn')+'">'+x+'</strong><small>Target '+(i===2?'≥ '+y:y+' ± '+c.tolerance)+'</small></div>').join('');$('progress').textContent='Spares: '+t.spares+' · Stability: '+t.stable+'/5'+(t.done?(cabinet?(adventure(s.data)?.accomplishment?' · Cabinet assigned · '+outcomeLabel(adventure(s.data).accomplishment.outcome):' · Cabinet verified — ready for assignment'):facility?' · Facility restored · 80 credits paid':' · Ship thermal unit restored and saved'):'');for(const e of $('scene').querySelectorAll('[data-component]')){let p=e.dataset.component;e.querySelector('[data-indicator]').setAttribute('fill',t.tested.includes(p)?(t.fault===p?'#ffbf65':'#8fe0b6'):'#8296a2');e.setAttribute('aria-disabled',String(t.done||busy));}for(const e of $('engineering').querySelectorAll('button,input'))e.disabled=e.id==='returnWork'?busy:t.done||busy;drawFacilityCue(t,facility||cabinet,cabinet);}
const op=a=>{if(!isWorkshop()||busy||!s||activeUnit().done||a.type==='tick'&&document.hidden)return;clock=performance.now();return send(operationType(),a)};
$('power').onclick=()=>op({type:'toggle'});for(const [id,key] of [['powerRange','power'],['coolingRange','cooling']])$(id).onchange=e=>op({type:'adjust',key,value:+e.target.value});for(const e of document.querySelectorAll('[data-test]'))e.onclick=()=>op({type:'test',part:e.dataset.test});for(const e of document.querySelectorAll('[data-replace]'))e.onclick=()=>op({type:'replace',part:e.dataset.replace});for(const e of $('scene').querySelectorAll('[data-component]')){const go=()=>{if(!busy&&s&&isWorkshop()&&!activeUnit().done)op({type:'test',part:e.dataset.component})};e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}}
// Suspend incomplete verification on visibility changes, including changes during a pending write.
setInterval(()=>{
 if(!s||busy||!isWorkshop()||activeUnit().done)return;
 if(suspendPending){suspendPending=false;op({type:'suspend'});return;}
 if(!document.hidden&&activeUnit().online&&performance.now()-clock>=1000){
  if(performance.now()-clock>1800){op({type:'suspend'});return;}
  op({type:'tick'});
 }
},250);
document.addEventListener('visibilitychange',()=>{
 clock=performance.now();
 if(!s||!isWorkshop()||activeUnit().done)return;
 if(busy)suspendPending=true;else op({type:'suspend'});
});
function drawWork(){
 const d=s.data,cue=workGuidance(d),r=workRecord(d);
 $('workTitle').textContent=haldenWork.title;
 $('workRequest').textContent=haldenWork.request;
 $('workReward').textContent='Compensation: '+haldenWork.reward+' credits · Facility supplies two spare components.';
 $('workStatus').textContent=busy?'Saving — please wait…':cue.text;
 $('workStatus').classList.toggle('work-complete',cue.state==='complete');
 $('workOutcome').hidden=!r?.accomplishment;
 $('workOutcome').textContent=r?.accomplishment?'Accomplishment recorded at ship hour '+r.accomplishment.hours+' · 80 credits received.':'';
 $('workTeaserText').textContent=cue.state==='available'?'Available service request · Halden Works · 80 credits':cue.state==='complete'?'Halden Works · Thermal regulator restored':'Active service request · Halden Works';
 $('goWork').textContent=cue.state==='available'?'Work opportunities · 1 new':'Work opportunities';
 $('workAction').hidden=!cue.action;
 $('workAction').textContent=(cue.label??'')+' · Next';
 $('workAction').disabled=busy;
 $('workAction').classList.toggle('next-action',!!cue.action);
 for(const id of ['goBridge','goEngineering','goWork','openWork'])$(id).disabled=busy;
}
$('workAction').onclick=async()=>{
 if(!s||busy)return;
 const cue=workGuidance(s.data);
 if(cue.action==='accept')await send('work.accept');
 else if(cue.action==='open'||cue.action==='inspect')await changeRoom('facility');
 else if(cue.action==='bridge')await changeRoom('bridge');
 else if(cue.action==='route'){
  if(s.data.course!==haldenWork.site&&!(await send('plot',haldenWork.site)))return;
  await changeRoom('bridge');
 }
};

function drawFacilityCue(t,facility,cabinet=false){
 const panel=$('engineering');
 for(const e of panel.querySelectorAll('.next-action'))e.classList.remove('next-action');
 if(!facility)return;
 let text='',button=null;
 if(t.done){text=cabinet?(adventure(s.data)?.accomplishment?'Cabinet verified and assigned. Return to the greenhouse.':'Cabinet verified — ready for assignment. Return to the greenhouse.'):'Service verified. Payment received. Return to the service request or bridge.';button=$('returnWork');}
 else if(!t.tested.includes('pump')&&!t.tested.includes('sensor')){text='Next: test a component to diagnose the fault.';button=panel.querySelector('[data-test="pump"]');}
 else if(t.fault&&!t.tested.includes(t.fault)){text='Next: inspect the remaining component.';button=panel.querySelector('[data-test="'+(t.tested.includes('pump')?'sensor':'pump')+'"]');}
 else if(t.fault&&t.online){text='Next: stop the unit before replacing the failed component.';button=$('power');}
 else if(t.fault){text='Next: replace the diagnosed failed component.';button=panel.querySelector('[data-replace="'+t.fault+'"]');}
 else if(!t.online){text='Next: start the unit and calibrate power and cooling.';button=$('power');}
 else if(ready(t)){text='Hold steady: verifying five consecutive stable readings.';}
 else{text='Next: adjust power and cooling until all readings are within their targets.';}
 $('facilityNext').textContent=busy?'Saving — please wait…':text;
 if(button&&!busy)button.classList.add('next-action');
}

let conversationId=null,sceneKey='',figureKey='',d04Mode=null;
function drawCommunity(){
 const d=s.data,r=community(d);
 $('merathAccess').hidden=!atMerath(d)||ashore(d);
 $('merathAccessText').textContent=r?.accomplishment?(adventure(d)&&!adventure(d).accomplishment?'Merath · Water service restored · Room for Tomorrow active':'Merath · Water service restored'):'Merath settlement · Visit the community';
 $('disembark').disabled=busy;
 $('disembark').classList.toggle('next-action',!d.course);
 $('disembark').textContent=d.course?'Disembark':'Disembark · Next';
 if(!ashore(d)||room==='cabinet')return;
 const area=r.area,person=residents.find(n=>n.area===area),done=!!r.accomplishment;
 $('communityTitle').textContent=areas[area];
 $('communityStatus').textContent=busy?'Saving — please wait…':done?'Water distribution restored · 60 credits received':r.accepted?(area==='water'?'Service accepted · Balance water distribution.':'Service accepted · Visit the water facility to balance distribution.'):'Explore the settlement, or speak with Sorell about the water service.';
 $('communityStatus').classList.toggle('restored',done);
 $('returnShip').disabled=busy;
 const k=JSON.stringify([area,done,r.supply,r.allocation,busy,adventure(d)?.unit.done,adventure(d)?.accomplishment?.outcome,!!adventure(d)]);
 if(k!==sceneKey){
  const active=document.activeElement?.dataset.communityArea;
  $('communityScene').innerHTML=communityScene(r,busy,adventure(d));
  for(const e of $('communityScene').querySelectorAll('[data-community-area]')){
   const go=()=>{if(!busy&&e.getAttribute('aria-disabled')==='false')visitArea(e.dataset.communityArea);};
   e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}};
   if(active===e.dataset.communityArea&&!busy)e.focus({preventScroll:true});
  }
  const cabinet=$('communityScene').querySelector('[data-cabinet]');if(cabinet){const go=()=>{if(!busy&&cabinet.getAttribute('aria-disabled')==='false')openCabinet()};cabinet.onclick=go;cabinet.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}};}
  sceneKey=k;
 }
 for(const e of $('communityAreas').querySelectorAll('[data-area]')){
  const selected=e.dataset.area===area;
  e.disabled=busy||selected;e.setAttribute('aria-current',selected?'location':'false');
  e.classList.toggle('next-action',!busy&&r.accepted&&!done&&e.dataset.area==='water'&&!selected);
 }
 const fig=person.id+done;
 if(fig!==figureKey){$('residentArt').innerHTML=residentFigure(person,r);figureKey=fig;}
 $('residentName').textContent=person.name;
 $('residentRole').textContent=person.role+' · '+person.appearance.species+(r.met.includes(person.id)?' · Met':'');
 $('talkResident').textContent='Speak with '+person.name;
 $('talkResident').disabled=busy;
 $('talkResident').classList.toggle('next-action',!busy&&!r.accepted&&area==='gathering'&&!r.met.includes(person.id));
 const show=conversationId===person.id&&r.met.includes(person.id);
 $('residentDialogue').hidden=!show;
 $('residentDialogue').textContent=show?residentDialogue(person,r):'';
 $('acceptMerath').hidden=area!=='gathering'||!show||r.accepted;
 $('acceptMerath').disabled=busy;
 $('acceptMerath').classList.add('next-action');
 drawAdventure(d,area,person);
 $('waterPanel').hidden=area!=='water';
 if(area!=='water')return;
 const v=waterReadings(r),ready=waterReady(r);
 $('waterGuidance').textContent=busy?'Saving — please wait…':done?'Verified: water supply restored to both branches.':!r.accepted?'Speak with Sorell in the gathering area to accept the service.':ready?'All readings within range. Verify distribution to complete the service.':'Set reservoir supply and greenhouse share until every reading is within range. Adjust freely; there is no timer.';
 $('waterGuidance').classList.toggle('restored',done||ready);
 $('waterMeters').innerHTML=[['Supply','supply'],['Greenhouse','greenhouse'],['Settlement','settlement']].map(([label,key])=>'<div><small>'+label+'</small><strong class="'+(inRange(v[key],merathService[key])?'good':'warn')+'">'+v[key]+'</strong><small>Target '+merathService[key].join('–')+' flow units</small></div>').join('');
 $('waterSupply').value=r.supply;$('waterAllocation').value=r.allocation;
 $('supplyValue').textContent=r.supply;$('allocationValue').textContent=r.allocation+'%';
 $('waterSupply').disabled=$('waterAllocation').disabled=busy||!r.accepted||done;
 $('waterVerify').disabled=busy||!r.accepted||done||!ready;
 $('waterVerify').textContent=done?'Distribution verified':'Verify distribution'+(ready&&r.accepted?' · Next':'');
 $('waterVerify').classList.toggle('next-action',ready&&!done&&r.accepted);
 $('waterPayment').textContent=done?'Accomplishment recorded · 60 credits paid · Ship hour '+r.accomplishment.hours:'Compensation: 60 credits on verified completion.';
}
async function visitArea(area){
 if(!s||busy||!ashore(s.data)||community(s.data).area===area)return;
 conversationId=null;d04Mode=null;
 if(await send('community.move',{area}))$('communityTitle').focus();
}
$('disembark').onclick=async()=>{conversationId=null;d04Mode=null;if(await send('community.enter'))$('communityTitle').focus();};
$('returnShip').onclick=async()=>{conversationId=null;d04Mode=null;if(await send('community.leave'))$('location').focus();};
for(const e of $('communityAreas').querySelectorAll('[data-area]'))e.onclick=()=>visitArea(e.dataset.area);
$('talkResident').onclick=async()=>{
 if(!s||busy||!ashore(s.data))return;
 const p=residents.find(n=>n.area===community(s.data).area);
 conversationId=p.id;
 await send('community.talk',{resident:p.id});
};
$('acceptMerath').onclick=()=>send('community.accept');
for(const [id,key,out] of [['waterSupply','supply','supplyValue'],['waterAllocation','allocation','allocationValue']]){
 $(id).oninput=e=>$(out).textContent=e.target.value+(key==='allocation'?'%':'');
 $(id).onchange=e=>send('community.adjust',{key,value:+e.target.value});
}
$('waterVerify').onclick=()=>send('community.verify');


function showAdventureLines(lines){
 const box=$('adventureDialogue');box.hidden=!lines.length;
 box.replaceChildren(...lines.map(line=>{const p=document.createElement('p');p.textContent=line;return p}));
}
function drawAdventure(d,area,person){
 const r=adventure(d),eligible=adventureAvailable(d);
 $('adventurePanel').hidden=!eligible;
 if(!eligible)return;
 $('adventureStatus').textContent=busy?'Saving — please wait…':adventureGuidance(d);
 $('adventureTalk').hidden=(!r&&area!=='gathering')||!!adventureContentError();
 $('adventureTalk').textContent=r?.accomplishment?'Speak with '+person.name+' about Room for Tomorrow':r?'Speak with '+person.name+' about the cabinet':'Discuss Room for Tomorrow';
 $('adventureAccept').hidden=!!r||area!=='gathering'||d04Mode!=='offer';
 $('adventureLater').hidden=$('adventureAccept').hidden;
 $('adventureAdvice').hidden=!r||!!r.accomplishment||r.unit.done||area!=='water'||!['consult','advice'].includes(d04Mode);
 $('cabinetInspect').hidden=!r||area!=='greenhouse'||!!adventureContentError();
 $('cabinetInspect').textContent=r?.unit.done?'Inspect verified cabinet':'Inspect thermal cabinet';
 $('cabinetInspect').classList.toggle('next-action',!!r&&!r.unit.done&&area==='greenhouse');
 const decision=decisionReady(d)&&d04Mode!=='deferred';
 $('adventureDecision').hidden=!decision;
 if(decision){
  $('decisionLines').replaceChildren(...storyView(r).lines.map(line=>{const p=document.createElement('p');p.textContent=line;return p}));
 }
 $('adventureResult').hidden=!r?.accomplishment;
 $('adventureResult').textContent=r?.accomplishment?'Room for Tomorrow — '+outcomeLabel(r.accomplishment.outcome)+' established. Service compensation: 70 credits received.':'';
 let lines=[];
 if(!r){if(d04Mode==='offer')lines=dialogue.offer;else if(d04Mode==='later')lines=[dialogue.defer];}
 else if(r.accomplishment){if(d04Mode==='ending')lines=storyView(r)?.lines??[];else if(d04Mode==='consult')lines=[dialogue[r.accomplishment.outcome][area]];}
 else if(area==='gathering'&&['accepted','consult'].includes(d04Mode))lines=[dialogue.accept];
 else if(area==='greenhouse'){
  if(d04Mode==='consult')lines=dialogue.iona;
  if(d04Mode==='repeat')lines=[r.unit.done?dialogue.waiting:dialogue.unfinished];
  if(d04Mode==='deferred')lines=[dialogue.waiting];
  if(d04Mode==='decision')lines=[dialogue.verified];
 }
 else if(area==='water'&&['consult','advice'].includes(d04Mode))lines=[...(r.unit.done?[dialogue.barekVerified,dialogue.barek[1]]:dialogue.barek),...(d04Mode==='advice'?[dialogue.advice]:[])];
 showAdventureLines(lines);
 if(area==='greenhouse'&&d04Mode==='consult'&&!r?.accomplishment&&lines.length){const p=document.createElement('p');p.className='story-observation';p.textContent='Beside the planting beds, Iona sorts a small collection of labeled seed containers.';$('adventureDialogue').prepend(p);}
 for(const id of ['adventureTalk','adventureAccept','adventureLater','adventureAdvice','cabinetInspect','chooseArchive','chooseNursery','deferDecision'])$(id).disabled=busy||!!adventureContentError();
 $('adventureAccept').classList.add('next-action');
 $('adventureTalk').classList.toggle('next-action',!r||!!r&&!r.accomplishment&&['greenhouse','water'].includes(area)&&!r.consulted.includes(person.id));
}
$('adventureTalk').onclick=async()=>{
 if(!s||busy||!ashore(s.data)||adventureContentError())return;
 const r=adventure(s.data),area=community(s.data).area,person=residents.find(n=>n.area===area);
 if(!r){d04Mode='offer';render();return;}
 const already=r.consulted.includes(person.id);
 if(!r.accomplishment&&area!=='gathering'&&!already){
  if(!await send('adventure.consult',{resident:person.id}))return;
 }
 d04Mode=!r.accomplishment&&area==='greenhouse'&&already?(decisionReady(s.data)?'decision':'repeat'):'consult';render();
};
$('adventureAccept').onclick=async()=>{if(await send('adventure.accept')){d04Mode='accepted';render();}};
$('adventureLater').onclick=()=>{d04Mode='later';render()};
$('adventureAdvice').onclick=()=>{d04Mode='advice';render()};
async function openCabinet(){if(!s||busy||!cabinetAt(s.data)||!adventure(s.data)||adventureContentError())return;
 if(await send('adventure.open')){clock=performance.now();suspendPending=false;render();$('engTitle').setAttribute('tabindex','-1');$('engTitle').focus();}
}
$('cabinetInspect').onclick=openCabinet;
$('deferDecision').onclick=()=>{d04Mode='deferred';render();$('adventureTalk').focus()};
async function chooseOutcome(outcome){
 if(!s||busy||!decisionReady(s.data))return;
 if(await send('adventure.choose',{outcome})){d04Mode='ending';render();$('adventureTitle').focus();}
}
$('chooseArchive').onclick=()=>chooseOutcome('archive');
$('chooseNursery').onclick=()=>chooseOutcome('nursery');
startup();
