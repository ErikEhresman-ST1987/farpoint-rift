import './style.css';
import './home.css';
import {release} from './release.js';
import {openCampaign,readCampaign} from './campaign/storage.js';
import {validate} from './campaign/state.js';
import {newCampaign,enterCampaign,loadRuntime} from './campaign/new-game.js';
import {narrativeView} from './content/narrative.js';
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
function home(saved){section.replaceChildren(title,subtitle,fresh,resume,settings,note);fresh.disabled=!!saved;resume.disabled=!saved;note.textContent=saved?'Saved campaign available. New Game is disabled to protect your progress.':'Create your captain to begin.';}
function createForm(){const form=document.createElement('form');form.className='home-menu';const name=document.createElement('input');name.required=true;name.maxLength=60;name.placeholder='Captain name';const race=document.createElement('select');for(const s of species){const o=document.createElement('option');o.value=o.textContent=s;race.append(o);}const age=document.createElement('input');age.type='number';age.min=18;age.max=120;age.value=35;age.required=true;for(const [label,control] of [['Captain name',name],['Species',race],['Age',age]]){const l=document.createElement('label');l.textContent=label;l.append(control);form.append(l);}const submit=document.createElement('button');submit.type='submit';submit.textContent='Create captain';form.append(submit);form.onsubmit=e=>{e.preventDefault();if(!busy)enter({name:name.value,species:race.value,age:Number(age.value)},submit);};section.replaceChildren(title,form,button('Back',()=>home(false)),note);}
async function enter(input,submit){if(busy)return;busy=true;if(submit)submit.disabled=true;fresh.disabled=resume.disabled=true;note.textContent='Opening campaign…';try{const s=await enterCampaign(db,runtime,input?newCampaign(crypto.randomUUID(),input):undefined);const v=narrativeView(s.data,runtime.defs,'an-old-favor');const heading=document.createElement('h2');heading.textContent='An Old Favor';const captain=document.createElement('p');captain.textContent='Captain '+s.data.captain.identity.givenName;const lines=v.lines.map(line=>{const p=document.createElement('p');p.textContent=line;return p;});section.replaceChildren(heading,captain,...lines,note,button('Return to main menu',()=>home(true)));note.textContent='Campaign saved. Dialogue choices will be enabled in P01h.';}catch(e){note.textContent=e.message;if(submit)submit.disabled=false;else resume.disabled=false;}finally{busy=false;}}
home(false);fresh.disabled=resume.disabled=true;note.textContent='Checking saved campaign…';
(async()=>{try{runtime=await loadRuntime();db=await openCampaign();const s=await readCampaign(db);if(s)validate(s,runtime.domain);home(s);}catch(e){note.textContent='Campaign unavailable: '+e.message;fresh.disabled=resume.disabled=true;}})();
