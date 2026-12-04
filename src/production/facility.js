import {facilityChoices,serviceQuote} from './campaign/facility.js';
import {travelState,hullCondition} from './campaign/travel.js';
import {startingFacilities} from './content/facilities.js';
import {roomNames} from './content/scene-access.js';
import {actionLabel} from './scene-graphics.js';
import {facilityArtwork} from './facility-artwork.js';
export function mountFacility(section,s,{home,perform,note,opportunities=[],openAdventure=()=>{}}){
 const d=s.data,c=d.continuation,ship=d.ships.find(x=>x.id===d.opening.shipId),f=startingFacilities().find(x=>x.id===ship.locationId),choices=facilityChoices(c.scene,ship.locationId);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 let busy=false;const panel=el('dialog',undefined,'scene-panel bridge-panel');panel.setAttribute('aria-label','Facility controls');
 const act=async(type,payload)=>{if(busy)return;busy=true;try{await perform(type,payload);}catch(e){busy=false;const msg=el('p',e.message,'bridge-error');msg.setAttribute('role','alert');(panel.open?panel:header).append(msg);}};
 const button=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;return b;};
 const move=a=>act('facility.move',{action:a});
 const heading=el('h2',f.name);heading.tabIndex=-1;const header=el('header',undefined,'bridge-header'),identity=el('div',undefined,'bridge-identity');identity.append(heading,el('p',roomNames[c.scene.room],'bridge-status'));header.append(identity,button('Menu',()=>show()));
 const art=el('div',undefined,'scene-art');art.innerHTML=facilityArtwork(c.scene,ship.locationId,'campaign-facility',choices);
 for(const n of art.querySelectorAll('[data-action]')){const a=n.dataset.action;if(!choices.includes(a))continue;n.onclick=()=>move(a);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();move(a);}};}
 function show(service){panel.replaceChildren(el('h3',service?'Facility services':'Facility menu'));if(!service){for(const a of choices)panel.append(button(actionLabel(a),()=>move(a)));panel.append(button('Return to main menu',home));}
 for(const type of ['refuel','repair']){const max=type==='refuel'?100-travelState(c).fuel:100-hullCondition(ship,c);const unit=type==='refuel'?1:.5;try{if(max<=0){serviceQuote(c,ship,type,unit);continue;}serviceQuote(c,ship,type,unit);}catch{continue;}const label=el('label',type==='refuel'?'Fuel units':'Hull percentage points');const input=el('input');input.type='number';input.min=unit;input.max=max;input.step=unit;input.value=max;label.append(input);const cost=el('p');const buy=button(type==='refuel'?'Purchase fuel':'Repair hull',()=>act('facility.service',{service:type,amount:Number(input.value)}));const update=()=>{try{const n=serviceQuote(c,ship,type,Number(input.value));cost.textContent=n+' credits';buy.disabled=n>c.credits;}catch{cost.textContent='Enter a valid amount';buy.disabled=true;}};input.oninput=update;update();panel.append(label,cost,buy);}
 panel.append(button('Close',()=>panel.close()));if(!panel.open)panel.showModal();}
 const serviceTarget=art.querySelector('[data-facility-services]');if(serviceTarget){serviceTarget.style.cursor='pointer';serviceTarget.onclick=()=>show(true);serviceTarget.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(true);}};}
 const stage=el('div',undefined,'bridge-stage');stage.append(art);const footer=el('div',undefined,'adventure-opportunities');for(const o of opportunities)footer.append(button((o.resume?'Resume conversation: ':'Speak with ')+o.label,()=>openAdventure(o)));footer.append(el('p',c.credits+' credits · Fuel '+travelState(c).fuel+'/100 · Hull '+hullCondition(ship,c)+'%','bridge-status'));section.replaceChildren(header,stage,footer,panel);note.textContent='Campaign saved.';heading.focus({preventScroll:true});window.scrollTo(0,0);
}
