import {mountShipGallery} from './spacecraft-gallery.js';
import './style.css';
import { release } from './release.js';
const app = document.querySelector('#app');
const heading = document.createElement('h1');
heading.textContent = 'Farpoint Rift — Development';
const status = document.createElement('p');
status.textContent = 'Production development — ' + release.increment;
const detail = document.createElement('p');
detail.textContent = 'The opening experience is under development. No campaign has been created.';
app.append(heading, status, detail);

const button=document.createElement('button');button.textContent='Verify production foundation';const output=document.createElement('pre');output.style.whiteSpace='pre-wrap';app.append(button,output);button.onclick=async()=>{button.disabled=true;output.textContent='Running…';try{const {verify}=await import('./verify.js');await verify(text=>output.textContent=text);}catch(e){output.textContent+='\nVerification error: '+e.message;}finally{button.disabled=false;}};

import {mountGallery} from './species-gallery.js';
mountGallery(app);

const graphicsButton=document.createElement('button');graphicsButton.textContent='Verify integrated character graphics';const graphicsOutput=document.createElement('pre');graphicsOutput.style.whiteSpace='pre-wrap';app.append(graphicsButton,graphicsOutput);graphicsButton.onclick=async()=>{graphicsButton.disabled=true;graphicsOutput.textContent='Running…';try{const {verifyGraphics}=await import('./verify-graphics.js');await verifyGraphics(t=>graphicsOutput.textContent=t);}catch(e){graphicsOutput.textContent+='\nVerification error: '+e.message;}finally{graphicsButton.disabled=false;}};

const populationButton=document.createElement('button');populationButton.textContent='Verify population persistence';const populationOutput=document.createElement('pre');populationOutput.style.whiteSpace='pre-wrap';app.append(populationButton,populationOutput);populationButton.onclick=async()=>{populationButton.disabled=true;populationOutput.textContent='Running…';try{const {verifyPopulation}=await import('./verify-population.js');await verifyPopulation(t=>populationOutput.textContent=t);}catch(e){populationOutput.textContent+='\nVerification error: '+e.message;}finally{populationButton.disabled=false;}};

mountShipGallery(app);

const shipButton=document.createElement('button');shipButton.textContent='Verify spacecraft persistence';const shipOutput=document.createElement('pre');shipOutput.style.whiteSpace='pre-wrap';app.insertBefore(shipButton,app.lastElementChild);app.insertBefore(shipOutput,app.lastElementChild);shipButton.onclick=async()=>{shipButton.disabled=true;shipOutput.textContent='Running…';try{const {verifySpacecraft}=await import('./verify-spacecraft.js');await verifySpacecraft(t=>shipOutput.textContent=t);}catch(e){shipOutput.textContent+='\nVerification error: '+e.message;}finally{shipButton.disabled=false;}};

import {mountFacilityGallery} from './facility-gallery.js';
mountFacilityGallery(app);

import {mountSceneGallery} from './scene-gallery.js';
mountSceneGallery(app);

const facilityButton=document.createElement('button');facilityButton.textContent='Verify integrated facilities';const facilityOutput=document.createElement('pre');facilityOutput.style.whiteSpace='pre-wrap';app.insertBefore(facilityOutput,app.firstChild.nextSibling.nextSibling.nextSibling);app.insertBefore(facilityButton,facilityOutput);facilityButton.onclick=async()=>{facilityButton.disabled=true;facilityOutput.textContent='Running…';try{const {verifyFacilities}=await import('./verify-facilities.js');await verifyFacilities(t=>facilityOutput.textContent=t);}catch(e){facilityOutput.textContent+='\nVerification error: '+e.message;}finally{facilityButton.disabled=false;}};

import {mountNarrativePreview} from './narrative-preview.js';
mountNarrativePreview(app);

const home=document.createElement('a');home.href='./';home.textContent='Return to game';app.prepend(home);

import {mountPlanetGallery} from './planet-gallery.js';
try { mountPlanetGallery(app); const graphics=app.querySelector('#graphics-g01a'); app.insertBefore(graphics,detail.nextSibling); } catch(error) { const warning=document.createElement('p');warning.textContent='G01a preview error: '+error.message;app.insertBefore(warning,detail.nextSibling); }

import {mountEnvironmentGallery} from './space-environment-gallery.js';
try{mountEnvironmentGallery(app);const section=app.querySelector('#graphics-g02a');const planets=app.querySelector('#graphics-g01a');app.insertBefore(section,planets?planets.nextSibling:detail.nextSibling);}catch(e){const p=document.createElement('p');p.textContent='G02a preview error: '+e.message;app.insertBefore(p,detail.nextSibling);}

import {mountInteriorGallery} from './station-interior-gallery.js';
try{mountInteriorGallery(app);const section=app.querySelector('#graphics-g03a');app.insertBefore(section,detail.nextSibling);}catch(e){const p=document.createElement('p');p.textContent='G03a preview error: '+e.message;app.insertBefore(p,detail.nextSibling);}

import {mountSurfaceGallery} from './planetary-surface-gallery.js';
try{mountSurfaceGallery(app);app.insertBefore(app.querySelector('#graphics-g04a'),detail.nextSibling);}catch(e){const p=document.createElement('p');p.textContent='G04a preview error: '+e.message;app.insertBefore(p,detail.nextSibling);}

import {mountShipInteriorGallery} from './ship-interior-gallery.js';
try{mountShipInteriorGallery(app);app.insertBefore(app.querySelector('#graphics-g05a'),detail.nextSibling);}catch(e){const p=document.createElement('p');p.textContent='G05a preview error: '+e.message;app.insertBefore(p,detail.nextSibling);}

import {mountSequenceGallery} from './visual-sequence-gallery.js';
try{mountSequenceGallery(app);app.insertBefore(app.querySelector('#graphics-g06a'),detail.nextSibling);}catch(e){const p=document.createElement('p');p.textContent='G06a preview error: '+e.message;app.insertBefore(p,detail.nextSibling);}
