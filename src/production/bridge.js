import {chartMarkup,plotCourse} from './navigation-chart.js';
import {bridgeView,bridgeConsoles,bridgeLabels} from './campaign/bridge-view.js';
import {sceneMarkup} from './scene-graphics.js';
import './scene-gallery.css';
import './bridge.css';
export function mountBridge(section,s,{history,home,note}){
 const v=bridgeView(s);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b;};
 const heading=el('h2',v.name);heading.tabIndex=-1;
 const status=el('p','Captain '+v.captain+' · '+v.location+', Avelis · '+(v.berth==='dock'?'Docked':v.berth==='land'?'Landed':'Undocked'),'bridge-status');
 const balance=el('p',v.credits.toLocaleString()+' credits · Hull '+v.condition+'% · Cargo '+(v.cargo.length?v.cargo.length+' items':'empty'),'bridge-status');
 const art=el('div',undefined,'scene-art');art.innerHTML=sceneMarkup(v.scene,'campaign-bridge');
 const panel=el('dialog',undefined,'scene-panel bridge-panel');panel.setAttribute('aria-labelledby','bridge-panel-title');
 const menu=el('dialog',undefined,'scene-panel bridge-panel');menu.setAttribute('aria-label','Bridge menu');
 let opener=null;
 panel.addEventListener('close',()=>{for(const b of buttons.values())b.setAttribute('aria-pressed','false');if(opener?.isConnected)opener.focus();});
 const controls=el('div',undefined,'bridge-controls');
 const nav=el('div',undefined,'bridge-controls');
 let selected=null, plotted=null;
 const buttons=new Map();
 function show(a,source){
  if(!bridgeConsoles.includes(a))return;
  panel.classList.toggle('navigation-panel',a==='navigation');if(menu.open)menu.close();opener=source??document.activeElement;const title=el('h3',bridgeLabels[a]);title.id='bridge-panel-title';panel.replaceChildren(title);
  for(const [key,b] of buttons)b.setAttribute('aria-pressed',String(key===a));
  const line=t=>panel.append(el('p',t));
  if(a==='operations'){line('Credits: '+v.credits.toLocaleString());line('Cargo: '+(v.cargo.join(', ')||'Empty'));}
  if(a==='engineering'){line('Hull condition: '+v.condition+'%');for(const e of v.equipment)line(e.name+' — '+e.condition+'%');line('Repair and equipment changes are not yet available.');}
  if(a==='communications'){for(const c of v.contacts){line(c.name+' — '+c.relationship+' · '+c.location);}line('Contact directory only; new conversations follow in later increments.');}
  if(a==='helm'){
   line('Spacecraft docked at '+v.location+'.');
   const target=v.destinations.find(f=>f.id===plotted);
   line(target?'Course plotted: '+target.name:'No course plotted. Select a destination in Navigation.');
   const engage=button('Engage engines — available in P02c',null);engage.disabled=true;panel.append(engage);
   panel.append(button('Open navigation',()=>show('navigation',opener)));
  }
  if(a==='navigation'){
   line('Avelis system — touch a destination to plot a course.');
   const chart=el('div',undefined,'navigation-chart-wrap'),info=el('p');info.setAttribute('role','status');
   const set=button('Set course and return to bridge',()=>{plotted=plotCourse(v.destinations,selected);panel.close();});
   const update=()=>{chart.innerHTML=chartMarkup(v.destinations,selected);
    const f=v.destinations.find(x=>x.id===selected);
    info.textContent=f?f.name+' · '+f.site:'Select a destination. Gold marks your current location.';
    set.disabled=!f||f.current;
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
 const menuButton=button('Menu',()=>menu.showModal());menuButton.setAttribute('aria-haspopup','dialog');
 const header=el('header',undefined,'bridge-header');const identity=el('div',undefined,'bridge-identity');identity.append(heading,status);header.append(identity,menuButton);
 menu.append(el('h3','Bridge menu'),el('p','Alternative console controls'),controls);
 nav.append(button('Review opening adventure',()=>{menu.close();history();}),button('Return to main menu',()=>{menu.close();home();}),button('Return to bridge',()=>menu.close()));
 menu.append(nav);
 const stage=el('div',undefined,'bridge-stage');stage.append(art);
 section.replaceChildren(header,stage,balance,panel,menu);
 note.textContent='Campaign saved. Console inspection and destination selection do not change your save.';
 heading.focus({preventScroll:true});window.scrollTo(0,0);
}
