import {planetaryLandingArtwork} from './planetary-landing-artwork.js';
import {renderShip,shipSamples} from './spacecraft-graphics.js';
import {renderPlanet,merath,planetSamples} from './planet-graphics.js';
import {renderEnvironment} from './space-environment.js';
import {renderDockingBerth} from './docking-graphics.js';
import {renderStructure,structureSamples} from './facility-graphics.js';
const names={'avelis:orenna':'Orenna','avelis:merath-settlement':'Merath settlement','avelis:caldris-station':'Caldris Station','avelis:halden-works':'Halden Works','avelis:kestrel-mining-base':'Kestrel Mining Base','avelis:talora-observatory':'Talora Observatory'};
const moonConfig=planetSamples.find(s=>s.config.surface==='rocky-moon').config;
function environment(id,field){return '<g transform="translate(100 40)">'+renderEnvironment({stars:'standard',...(field?{field}: {})},id)+'</g>';}
function structure(name,id,x,y,w,h){const s=structureSamples.find(s=>s.name===name);if(!s)throw Error('Unknown destination structure');return renderStructure(s.kind,s.config,id).replace('<svg ','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" ');}
export function destinationExterior(location,berth,id='approach'){
 if(!Object.hasOwn(names,location))throw Error('Unknown exterior');
 const moon=location==='avelis:talora-observatory',land=moon||location==='avelis:merath-settlement',commercial=location==='avelis:caldris-station',mining=location==='avelis:kestrel-mining-base';
 let view;
 if(!land&&berth==='dock'){view=renderDockingBerth(commercial?'commercial':mining?'mining':'engineering',id+'-berth');}
 else if(land&&berth==='land'){
 view=planetaryLandingArtwork(location,id+'-surface',[],true).replace('<svg ','<svg x="100" y="40" width="1000" height="370" preserveAspectRatio="none" ');
 }else{
 view=environment(id+'-space',!land&&!commercial?(mining?'dense':'sparse'):null);
 if(location==='avelis:orenna'){view+=renderPlanet(planetSamples.find(s=>s.config.surface==='gas').config,id+'-world',{x:600,y:245,r:125});}
 else if(land){view+=renderPlanet(moon?moonConfig:merath,id+'-world',{x:600,y:245,r:moon?120:145});if(moon)view+=renderPlanet(merath,id+'-merath',{x:865,y:155,r:50});}
 else{if(commercial)view+=renderPlanet(merath,id+'-world',{x:825,y:260,r:140});const name=commercial?'Commercial station':mining?'Industrial station':'Engineering station';const w=320,h=w*230/340;view+=structure(name,id+'-station',600-w/2,245-h/2,w,h);}
 }
 return '<g data-destination-exterior="'+location+'" data-exterior="'+berth+'">'+view+'<rect x="350" y="104" width="500" height="28" rx="6" fill="#081421" opacity=".85"/><text x="600" y="124" text-anchor="middle" fill="#e2e9e8" font-size="18" letter-spacing="2">'+names[location].toUpperCase()+(berth==='dock'?' · BERTH':berth==='land'?' · LANDING SITE':' · APPROACH')+'</text></g>';
}
export {titleArtwork} from './legacy-destination-graphics.js';
