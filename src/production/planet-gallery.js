import {merath,renderPlanet} from './planet-graphics.js';
import {sceneMarkup} from './scene-graphics.js';
import {destinationExterior} from './destination-graphics.js';
const stars=Array.from({length:90},(_,i)=>'<circle cx="'+(100+i*137.7%1000)+'" cy="'+(40+i*71.3%370)+'" r="'+(i%9===0?1.5:.7)+'" fill="#d4e9f4" opacity=".65"/>').join('');
export function mountPlanetGallery(app){
 const section=document.createElement('section');section.id='graphics-g01a';
 section.innerHTML='<h2>Modular Graphics Library — G01a</h2><h3>Merath · Avelis system</h3><p>Ocean-rich inhabited world. Development artwork only; no campaign changes.</p><div style="display:flex;flex-wrap:wrap;gap:16px;align-items:start"><div style="flex:1 1 280px;max-width:480px"><h4>Enlarged asset</h4><svg viewBox="-115 -115 230 230" role="img" aria-label="Merath enlarged" style="width:100%;background:#081421;border-radius:8px">'+renderPlanet(merath,'g01-large')+'</svg></div><div style="flex:1 1 280px;max-width:480px"><h4>Current production artwork</h4><svg viewBox="100 40 1000 370" role="img" aria-label="Current Merath" style="width:100%;background:#081421;border-radius:8px">'+destinationExterior('avelis:merath-settlement','free','g01-old')+'</svg></div></div><h3>Existing bridge — game-size preview</h3><div data-g01-bridge style="width:100%;max-width:1200px"></div><p><button type="button" data-g01-reset>Rebuild preview</button> <span data-g01-result role="status"></span></p>';
 const bridge=section.querySelector('[data-g01-bridge]');
 const draw=()=>{bridge.innerHTML=sceneMarkup({room:'bridge',berth:'free'},'g01-bridge');const svg=bridge.querySelector('svg');svg.style.width='100%';svg.style.height='auto';const view=bridge.querySelector('#g01-bridge-view-environment');if(!view)throw Error('Missing existing viewscreen');view.innerHTML='<rect x="100" y="40" width="1000" height="370" fill="#081421"/>'+stars+renderPlanet(merath,'g01-orbit',{x:600,y:245,r:185});for(const node of bridge.querySelectorAll('[data-action]')){node.removeAttribute('role');node.removeAttribute('tabindex');node.removeAttribute('data-action');}};
 draw();section.querySelector('[data-g01-reset]').onclick=()=>{const before=bridge.innerHTML;draw();section.querySelector('[data-g01-result]').textContent=before===bridge.innerHTML?'Identical preview restored.':'Preview differs.';};
 app.append(section);
}
