import './style.css';
import { release } from './release.js';
const app = document.querySelector('#app');
const heading = document.createElement('h1');
heading.textContent = 'Farpoint Rift';
const status = document.createElement('p');
status.textContent = 'Production development — ' + release.increment;
const detail = document.createElement('p');
detail.textContent = 'The opening experience is under development. No campaign has been created.';
app.append(heading, status, detail);

const button=document.createElement('button');button.textContent='Verify production foundation';const output=document.createElement('pre');output.style.whiteSpace='pre-wrap';app.append(button,output);button.onclick=async()=>{button.disabled=true;output.textContent='Running…';try{const {verify}=await import('./verify.js');await verify(text=>output.textContent=text);}catch(e){output.textContent+='\nVerification error: '+e.message;}finally{button.disabled=false;}};

import {mountGallery} from './species-gallery.js';
mountGallery(app);
