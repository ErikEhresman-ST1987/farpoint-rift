import {narrativeArtwork,narrativeDuration,dialoguePortrait} from './narrative-graphics.js';
import {adventureArtwork} from './adventure-artwork.js';
import './adventure-interface.css';
export function mountAdventure(section,s,view,{key,home,back,choose}){
 const c=s.data.continuation,ship=s.data.ships.find(x=>x.id===s.data.opening.shipId);
 const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 section.classList.add('bridge-mode');
 const header=el('header',undefined,'bridge-header'),heading=el('h2',view.title??'Conversation');heading.tabIndex=-1;
 const button=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;return b;};
 header.append(heading,button('Main menu',home));
 const stage=el('div',undefined,'adventure-stage'),art=el('div',undefined,'scene-art');try{art.innerHTML=adventureArtwork(key,view,c.scene,ship.locationId);}catch(e){console.error('Adventure artwork failed',e);art.textContent='Artwork unavailable — conversation remains playable.';}
 const panel=el('div',undefined,'adventure-dialogue');panel.setAttribute('aria-label','Conversation');
 try{const portrait=dialoguePortrait(view.artwork);if(portrait){const contact=el('div',undefined,'adventure-contact'),face=el('div',undefined,'adventure-contact-face');face.innerHTML=portrait;contact.append(face,el('strong',view.artwork.character.name));panel.append(contact);}}catch(e){console.error('Dialogue portrait failed',e);}
 for(const line of view.lines)panel.append(el('p',line));
 const controls=el('div',undefined,'adventure-choices'),status=el('p',undefined,'bridge-status');status.setAttribute('role','status');let busy=false;
 for(const choice of view.choices)controls.append(button(choice.text,async()=>{if(busy)return;busy=true;for(const b of section.querySelectorAll('button'))b.disabled=true;try{await choose(choice.index);}catch(e){status.textContent=e.message;busy=false;for(const b of section.querySelectorAll('button'))b.disabled=false;}}));
 controls.append(button(view.complete?(c.travel?.pending?'Resume journey':'Return to facility'):'Leave conversation',back));
 if(view.artwork?.kind==='sequence'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){let timer;const stop=()=>{clearTimeout(timer);if(art.isConnected)art.innerHTML=adventureArtwork(key,view,c.scene,ship.locationId);};controls.prepend(button('Play visual sequence',()=>{clearTimeout(timer);art.innerHTML=narrativeArtwork(view.artwork,c.scene,ship.locationId,'adventure-scene',true);timer=setTimeout(stop,narrativeDuration(view.artwork));}),button('Skip sequence',stop));}
 panel.append(controls,status);stage.append(art,panel);section.replaceChildren(header,stage,el('p',view.complete?'Adventure concluded.':'Decisions are saved.','bridge-status'));heading.focus({preventScroll:true});
}
