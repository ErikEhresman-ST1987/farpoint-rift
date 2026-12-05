import {transitArtwork} from './travel-presentation.js';
import {facilityChoices} from './campaign/facility.js';
import {destinationExterior} from './destination-graphics.js';
import {berthAt} from './campaign/travel.js';
import {chartMarkup,plotCourse} from './navigation-chart.js';
import {bridgeView,bridgeConsoles,bridgeLabels} from './campaign/bridge-view.js';
import {sceneMarkup} from './scene-graphics.js';
import './scene-gallery.css';
import './bridge.css';
export function mountBridge(section,s,{history,home,note,perform,journal=[],opportunities=[],openAdventure}){
 const v=bridgeView(s);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b;};
 const heading=el('h2',v.name);heading.tabIndex=-1;
 const status=el('p','Captain '+v.captain+' · '+v.location+', Avelis · '+(v.travel.pending?'In transit':v.berth==='dock'?'Docked':v.berth==='land'?'Landed':'Undocked'),'bridge-status');
 const balance=el('p',v.credits.toLocaleString()+' credits · Hull '+v.condition+'% · Cargo '+(v.cargo.length?v.cargo.length+' items':'empty'),'bridge-status');
 const art=el('div',undefined,'scene-art');art.innerHTML=sceneMarkup(v.scene,'campaign-bridge',undefined,v.indicators);
 const current=v.destinations.find(f=>f.current);const canExit=facilityChoices(v.scene,current.id).includes('exit');const exterior=art.querySelector('[data-exterior]');if(exterior&&!v.travel.pending)exterior.outerHTML=destinationExterior(current.id,v.berth,'campaign-destination');
 if(canExit){const door=art.querySelector('[data-berth-access-door]');if(door){door.setAttribute('role','button');door.setAttribute('tabindex','0');door.setAttribute('aria-label','Disembark');door.style.cursor='pointer';door.onclick=()=>act('facility.move',{action:'exit'});door.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act('facility.move',{action:'exit'});}};}}
 const panel=el('dialog',undefined,'scene-panel bridge-panel');panel.setAttribute('aria-labelledby','bridge-panel-title');
 const menu=el('dialog',undefined,'scene-panel bridge-panel');menu.setAttribute('aria-label','Bridge menu');
 let opener=null;
 panel.addEventListener('close',()=>{for(const b of buttons.values())b.setAttribute('aria-pressed','false');if(opener?.isConnected)opener.focus();});
 const controls=el('div',undefined,'bridge-controls');
 const nav=el('div',undefined,'bridge-controls');
 let selected=null, plotted=v.travel.course, acting=false;
 const buttons=new Map();
 async function act(type,payload={}){if(acting)return;acting=true;const controls=[...section.querySelectorAll('button')].filter(x=>!x.disabled);controls.forEach(x=>x.disabled=true);try{await perform(type,payload);}catch(e){acting=false;controls.forEach(x=>x.disabled=false);const error=el('p',e.message,'bridge-error');if(v.travel.pending){const overlay=stage.querySelector('.travel-overlay');overlay?.append(error,button('Retry arrival',()=>act('travel.arrive')));return;}error.setAttribute('role','alert');(panel.open?panel:stage).append(error);}}

 function show(a,source){
  if(acting||v.travel.pending||!bridgeConsoles.includes(a))return;
  panel.classList.toggle('navigation-panel',a==='navigation');if(menu.open)menu.close();opener=source??document.activeElement;const title=el('h3',bridgeLabels[a]);title.id='bridge-panel-title';panel.replaceChildren(title);
  for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===a));
  const line=t=>panel.append(el('p',t));
  if(a==='operations'){line('Credits: '+v.credits.toLocaleString());line('Cargo: '+(v.cargo.join(', ')||'Empty'));panel.append(el('h4','Destination directory — Avelis'));for(const f of v.directory){panel.append(el('h4',f.name));line(f.discovered?f.rooms.join(' · '):'Undiscovered');if(f.discovered)line(f.services.length?f.services.join(' · '):'No ship services available');}}
  if(a==='engineering'){line('Hull condition: '+v.condition+'%');line('Fuel: '+v.travel.fuel+'/100 units');line('Elapsed travel time: '+v.travel.hours+' hours');for(const e of v.equipment)line(e.name+' — '+e.condition+'%');for(const service of ['Refueling','Hull repair']){const known=v.directory.filter(f=>f.services.includes(service));line(service+': '+(known.length?known.map(f=>f.name).join(', '):'No discovered facility'));}line('See Operations for discovered destination information.');}
  if(a==='communications'){for(const c of v.contacts){line(c.name+' — '+c.relationship+' · '+c.location);}line('Contact directory only; new conversations follow in later increments.');}
  if(a==='helm'){
   line(v.travel.pending?'Journey in progress':v.berth==='free'?'Free flight at '+v.location:v.berth==='land'?'Landed at '+v.location:'Docked at '+v.location);
   const target=v.destinations.find(f=>f.id===plotted);
   line(target?'Course plotted: '+target.name:'No course plotted.');
   line('Fuel '+v.travel.fuel+'/100 · Local journey: 5 fuel, 0.5% hull wear, 2 hours · Arrival berth: 10 credits');
   if(v.travel.pending){line('Arriving automatically…');}
   else {
    const ready=!!target&&v.travel.fuel>=5&&v.condition>=.5&&v.credits>=10;
    if(v.berth!=='free'){const depart=button(v.berth==='land'?'Lift off':'Undock',()=>act('travel.depart'));depart.disabled=!ready;panel.append(depart);}
    else {const engage=button('Engage engines',()=>act('travel.engage'));engage.disabled=!ready;panel.append(engage);const current=v.destinations.find(f=>f.current);const dock=button((berthAt(current.id)==='land'?'Land':'Dock')+' — 10 credits',()=>act('travel.berth'));dock.disabled=v.credits<10;if(berthAt(current.id)!=='free')panel.append(dock);else line('Exploration waypoint — no docking or landing available.');}
    panel.append(button('Open navigation',()=>show('navigation',opener)));
   }
  }
  if(a==='navigation'){
   line('Avelis system — touch a destination to plot a course.');
   const chart=el('div',undefined,'navigation-chart-wrap'),info=el('p');info.setAttribute('role','status');
   const set=button('Set course and return to bridge',()=>act('travel.plot',{destination:plotCourse(v.destinations,selected)}));
   const update=()=>{chart.innerHTML=chartMarkup(v.destinations,selected);
    const f=v.destinations.find(x=>x.id===selected);
    info.textContent=f?f.name+' · '+f.site:'Select a destination. Gold marks your current location.';
    set.disabled=!f||f.current||!!v.travel.pending;
    for(const n of chart.querySelectorAll('[data-destination]')){
     const choose=()=>{if(n.getAttribute('aria-disabled')==='true')return;selected=plotCourse(v.destinations,n.dataset.destination);update();[...chart.querySelectorAll('[data-destination]')].find(x=>x.dataset.destination===selected)?.focus({preventScroll:true});};
     n.onclick=choose;n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}};
    }
   };
   selected=plotted;update();panel.append(chart,info,set);
   const alternate=el('details');alternate.append(el('summary','Accessible destination controls'));for(const f of v.destinations){const control=button(f.name+(f.current?' (current location)':''),()=>{selected=plotCourse(v.destinations,f.id);update();});control.disabled=f.current;alternate.append(control);}panel.append(alternate);
  }
  panel.append(button('Return to bridge',()=>panel.close()));
  if(!panel.open)panel.showModal();
 }
 for(const a of bridgeConsoles){const b=button(bridgeLabels[a],()=>show(a,menuButton));b.setAttribute('aria-pressed','false');buttons.set(a,b);controls.append(b);}
 for(const n of art.querySelectorAll('[data-action]')){const a=n.dataset.action;if(!bridgeConsoles.includes(a))continue;n.setAttribute('aria-label',bridgeLabels[a]);n.onclick=()=>show(a,n);n.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(a,n);}};}
 function showJournal(){menu.close();panel.classList.remove('navigation-panel');opener=menuButton;const title=el('h3','Adventure Journal');title.id='bridge-panel-title';panel.replaceChildren(title);if(!journal.length)panel.append(el('p','No adventures recorded yet. Speak with contacts to discover new adventures.'));for(const entry of journal){panel.append(el('h4',entry.title),el('p',entry.status+' · '+(v.destinations.find(x=>x.id===entry.location)?.name??entry.location)));if(entry.outcome)panel.append(el('p',entry.outcome));else panel.append(el('p',entry.objective??'Return to the contact to continue.'));}panel.append(button('Return to bridge',()=>panel.close()));panel.showModal();}
 const menuButton=button('Menu',()=>menu.showModal());menuButton.disabled=!!v.travel.pending;menuButton.setAttribute('aria-haspopup','dialog');
 const header=el('header',undefined,'bridge-header');const identity=el('div',undefined,'bridge-identity');identity.append(heading,status);header.append(identity,menuButton);
 menu.append(el('h3','Bridge menu'),el('p','Alternative console controls'),controls);if(canExit)menu.append(button('Disembark',()=>act('facility.move',{action:'exit'})));
 nav.append(button('Adventure Journal',showJournal),button('Review opening adventure',()=>{menu.close();history();}),button('Return to main menu',()=>{menu.close();home();}),button('Return to bridge',()=>menu.close()));
 menu.append(nav);
 const stage=el('div',undefined,'bridge-stage');stage.append(art);
 if(v.travel.pending){const target=v.destinations.find(f=>f.id===v.travel.pending.to);const overlay=el('div',undefined,'travel-overlay');overlay.setAttribute('role','status');if(v.travel.pending.encounter){overlay.append(el('p','Incoming signal — journey suspended'));const o=opportunities.find(x=>x.id===v.travel.pending.encounter);if(o)overlay.append(button(o.resume?'Resume encounter':'Respond to signal',()=>openAdventure(o)));overlay.append(button('Return to main menu',home));}else overlay.append(el('p','Traveling to '+target.name+'…'));stage.append(overlay);art.classList.add('travel-active');if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){art.innerHTML=transitArtwork(target.id,'travel-sequence');setTimeout(()=>{if(stage.isConnected&&!acting)art.innerHTML=transitArtwork(target.id,'travel-approach',true);},1200);}}


 section.replaceChildren(header,stage,balance,panel,menu);
 note.textContent='Campaign saved.';
 heading.focus({preventScroll:true});window.scrollTo(0,0);
 if(v.travel.pending&&!v.travel.pending.encounter){const delay=window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:2000;setTimeout(()=>{if(stage.isConnected)act('travel.arrive');},delay);}

}
