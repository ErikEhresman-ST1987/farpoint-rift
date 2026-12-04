import {renderSequence} from './visual-sequences.js';
import {structureSamples} from './facility-graphics.js';
import {destinationExterior} from './destination-graphics.js';
export function operationSequence(type,berth){return type==='travel.depart'?(berth==='land'?'launch':'undocking'):type==='travel.berth'?(berth==='land'?'landing':'docking'):null;}
export function operationArtwork(sequence,location,id){
 const moon=location==='avelis:talora-observatory',mining=location==='avelis:kestrel-mining-base',commercial=location==='avelis:caldris-station';
 const station=structureSamples.find(s=>s.name===(commercial?'Commercial station':mining?'Industrial station':'Engineering station')).config;
 return renderSequence({sequence,station,surface:{biome:moon?'barren':'temperate',site:'wild',profile:'mixed',light:'day'},environment:{stars:'standard',...(!commercial&&['docking','undocking'].includes(sequence)?{field:mining?'dense':'sparse'}:{})}},id);
}
export function transitArtwork(location,id,arrival=false){return arrival?'<svg xmlns="http://www.w3.org/2000/svg" viewBox="100 40 1000 370">'+destinationExterior(location,'free',id)+'</svg>':renderSequence({sequence:'moving-stars'},id);}
export function playOperation(section,sequence,location){
 if(!sequence||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve();
 return new Promise(resolve=>{
 const dialog=document.createElement('dialog');dialog.className='operation-sequence';dialog.setAttribute('aria-label',sequence);
 const art=document.createElement('div');art.innerHTML=operationArtwork(sequence,location,'operation-sequence');
 const label=document.createElement('p');label.textContent=sequence[0].toUpperCase()+sequence.slice(1)+'…';
 const skip=document.createElement('button');skip.textContent='Skip';skip.type='button';
 let timer;const finish=()=>{clearTimeout(timer);dialog.remove();resolve();};
 skip.onclick=finish;dialog.oncancel=e=>{e.preventDefault();finish();};dialog.append(art,label,skip);section.append(dialog);dialog.showModal();timer=setTimeout(finish,3500);
 });
}
