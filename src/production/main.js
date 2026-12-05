import {mountAdventure} from './adventure-interface.js';
import {operationSequence,playOperation} from './travel-presentation.js';
import {mountFacility} from './facility.js';
import {titleArtwork} from './destination-graphics.js';
import './style.css';
import './home.css';
import {release} from './release.js';
import {openCampaign,readCampaign,commitAction} from './campaign/storage.js';
import {validate} from './campaign/state.js';
import {newCampaign,enterCampaign,loadRuntime} from './campaign/new-game.js';
import {openingView,openingChoice} from './campaign/play-opening.js';
import {continuationAction} from './campaign/continuation.js';
import {mountBridge} from './bridge.js';
import {species} from './characters.js';
const app=document.querySelector('#app');app.classList.add('game-home');
const section=document.createElement('section');section.className='home-menu';
const title=document.createElement('h1');title.textContent='Farpoint Rift';
const subtitle=document.createElement('p');subtitle.textContent='A frontier adventure';
const note=document.createElement('p');note.className='home-note';note.setAttribute('role','status');
const button=(label,fn)=>{const b=document.createElement('button');b.textContent=label;b.onclick=fn;return b;};
const fresh=button('New Game',createForm),resume=button('Continue Game',()=>enter()),settings=button('Settings',null);settings.disabled=true;fresh.disabled=resume.disabled=true;
const footer=document.createElement('footer');const version=document.createElement('small');version.textContent=release.increment;const dev=document.createElement('a');dev.href='./development.html';dev.textContent='Development workspace';footer.append(version,dev);app.append(section,footer);
let db,runtime,busy=false;
const titleArt=document.createElement('div');titleArt.className='title-art';titleArt.innerHTML=titleArtwork();titleArt.setAttribute('aria-hidden','true');app.prepend(titleArt);
function home(saved){section.classList.add('title-mode');section.classList.remove('bridge-mode');section.replaceChildren(title,subtitle,fresh,resume,settings,note);fresh.disabled=!!saved;resume.disabled=!saved;note.textContent=saved?'Saved campaign available. New Game is disabled to protect your progress.':'Create your captain to begin.';}
function createForm(){section.classList.remove('title-mode');const form=document.createElement('form');form.className='home-menu';const name=document.createElement('input');name.required=true;name.maxLength=60;name.placeholder='Captain name';const race=document.createElement('select');for(const s of species){const o=document.createElement('option');o.value=o.textContent=s;race.append(o);}const age=document.createElement('input');age.type='number';age.min=18;age.max=120;age.value=35;age.required=true;for(const [label,control] of [['Captain name',name],['Species',race],['Age',age]]){const l=document.createElement('label');l.textContent=label;l.append(control);form.append(l);}const submit=document.createElement('button');submit.type='submit';submit.textContent='Create captain';form.append(submit);form.onsubmit=e=>{e.preventDefault();if(!busy)enter({name:name.value,species:race.value,age:Number(age.value)},submit);};section.replaceChildren(title,form,button('Back',()=>home(false)),note);}
async function enter(input,submit){if(busy)return;busy=true;if(submit)submit.disabled=true;fresh.disabled=resume.disabled=true;note.textContent='Opening campaign…';try{const s=await enterCampaign(db,runtime,input?newCampaign(crypto.randomUUID(),input):undefined);renderCampaign(s);}catch(e){note.textContent=e.message;if(submit)submit.disabled=false;else resume.disabled=false;}finally{busy=false;}}
function renderAdventure(s,key){mountAdventure(section,s,runtime.adventures.view(s.data,key),{key,home:()=>home(true),back:()=>renderCampaign(s),choose:async index=>{const result=await commitAction(db,{id:'adventure-'+s.revision,revision:s.revision,type:'adventure.choose',payload:{storyId:key,index}},runtime.reduce,runtime.domain);if(!runtime.adventures.view(result.state.data,key).complete&&!runtime.adventures.eligible(result.state.data,key))renderCampaign(result.state);else renderAdventure(result.state,key);}});}
function renderCampaign(s){section.classList.remove('title-mode');
 if(!s.data.continuation){renderOpening(s);return;}
 section.classList.add('bridge-mode');
 (s.data.continuation.scene.room==='bridge'?mountBridge:mountFacility)(section,s,{journal:runtime.adventures.journal(s.data),opportunities:runtime.adventures.opportunities(s.data),openAdventure:async o=>{if(busy)return;busy=true;try{if(o.resume){renderAdventure(s,o.id);return;}const result=await commitAction(db,{id:'adventure-'+s.revision,revision:s.revision,type:'adventure.start',payload:{storyId:o.id}},runtime.reduce,runtime.domain);renderAdventure(result.state,o.id);}catch(e){alert(e.message);const latest=await readCampaign(db);if(latest)renderCampaign(latest);}finally{busy=false;}},history:()=>renderOpening(s),home:()=>home(true),note,perform:async(type,payload={})=>{
 const a={id:'travel-'+s.revision,revision:s.revision,type,payload};
 const result=await commitAction(db,a,runtime.reduce,runtime.domain);
 const old=s.data.continuation.scene.berth,next=result.state.data.continuation.scene.berth,sequence=operationSequence(type,type==='travel.depart'?old:next);
 const ship=result.state.data.ships.find(x=>x.id===result.state.data.opening.shipId);
 try{await playOperation(section,sequence,ship.locationId);}finally{renderCampaign(result.state);}
 }});
}
function renderOpening(s){section.classList.remove('title-mode');section.classList.remove('bridge-mode');
 const v=openingView(s,runtime.defs);
 const heading=document.createElement('h2');heading.textContent='An Old Favor';heading.tabIndex=-1;
 const captain=document.createElement('p');captain.textContent='Captain '+s.data.captain.identity.givenName;
 const status=document.createElement('p');status.className='home-note';status.textContent=v.ship+' · '+v.location+' · '+v.credits.toLocaleString()+' credits';
 const narrative=document.createElement('div');narrative.className='opening-prose';
 for(const line of v.lines){const p=document.createElement('p');p.textContent=line;narrative.append(p);}
 const choices=document.createElement('div');choices.className='opening-choices';
 const controls=[];
 let name;
 if(v.choices.some(c=>c.rename)){const l=document.createElement('label');l.textContent='New spacecraft name (only if renaming)';name=document.createElement('input');name.maxLength=60;name.placeholder='Enter spacecraft name';l.append(name);choices.append(l);}
 for(const c of v.choices){const b=button(c.text,async()=>{
 if(busy)return;busy=true;controls.forEach(x=>x.disabled=true);note.textContent='Saving decision…';
 try{const a=openingChoice(s,runtime.defs,c.index,c.rename?name.value.trim():undefined);const result=await commitAction(db,a,runtime.reduce,runtime.domain);renderOpening(result.state);}
 catch(e){note.textContent=e.message+' — no decision applied by this attempt. Return to menu and continue if needed.';controls.forEach(x=>x.disabled=false);}
 finally{busy=false;}
 });controls.push(b);choices.append(b);}
 if(v.complete){const summary=document.createElement('div');summary.className='opening-summary';const h=document.createElement('h3');h.textContent='Opening adventure complete';summary.append(h);for(const [label,value] of v.summary){const p=document.createElement('p');p.textContent=label+': '+value;summary.append(p);}choices.append(summary);const next=button(s.data.continuation?'Return to spacecraft':'Continue to spacecraft',async()=>{if(busy)return;if(s.data.continuation){renderCampaign(s);return;}busy=true;controls.forEach(x=>x.disabled=true);try{const result=await commitAction(db,continuationAction(s),runtime.reduce,runtime.domain);renderCampaign(result.state);}catch(e){note.textContent=e.message;controls.forEach(x=>x.disabled=false);}finally{busy=false;}});controls.push(next);choices.append(next);}
 const back=button('Return to main menu',()=>{if(!busy)home(true);});controls.push(back);
 section.replaceChildren(heading,captain,status,narrative,choices,note,back);
 note.textContent=v.complete?'Campaign saved. Independent travel and work will follow in later increments.':'Campaign saved. Choose your response.';
 heading.focus();section.scrollIntoView({block:'start'});
}
home(false);fresh.disabled=resume.disabled=true;note.textContent='Checking saved campaign…';
(async()=>{try{runtime=await loadRuntime();db=await openCampaign();const s=await readCampaign(db);if(s)validate(s,runtime.domain);home(s);}catch(e){note.textContent='Campaign unavailable: '+e.message;fresh.disabled=resume.disabled=true;}})();
