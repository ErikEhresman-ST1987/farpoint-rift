// G02a: native SVG environment components; presentation only.
import {renderPlanet,merath} from './planet-graphics.js';
import {renderStructure,structureSamples} from './facility-graphics.js';
import {renderShip,shipSamples} from './spacecraft-graphics.js';
const W=1000,H=370;
const stars=Object.freeze({sparse:110,standard:220,dense:440});
const rockShapes=Object.freeze({angular:'M-28 -9L-16 -26 8 -29 29 -13 25 13 8 27 -17 20 -30 5Z',elongated:'M-36 -8L-21 -20 9 -17 35 -5 29 13 4 20 -26 13Z',rounded:'M-25 -15Q-12 -31 8 -25L25 -15 29 5 14 25 -9 28 -26 12Z'});
const nebulae=Object.freeze({violet:['#7453a4','#3a568c'],teal:['#388f96','#526a9b'],amber:['#b87550','#704e79']});
const stellar=Object.freeze({blue:'#a8dfff',gold:'#ffe0a0',red:'#ff9a79'});
const field=Object.freeze({sparse:7,dense:22});
const configs=[
 ['Sparse starfield',{stars:'sparse'}],['Standard starfield',{stars:'standard'}],['Dense starfield',{stars:'dense'}],
 ['Individual asteroid',{stars:'standard',asteroid:'angular'}],['Sparse asteroid field',{stars:'standard',field:'sparse'}],['Dense asteroid field',{stars:'standard',field:'dense'}],
 ['Violet nebula',{stars:'dense',nebula:'violet'}],['Teal nebula',{stars:'standard',nebula:'teal'}],['Amber nebula',{stars:'standard',nebula:'amber'}],
 ['Blue star',{stars:'sparse',star:'blue'}],['Gold star',{stars:'sparse',star:'gold'}],['Red star',{stars:'sparse',star:'red'}],
 ['Orbital environment',{stars:'standard',orbit:true}]];
export const environmentSamples=Object.freeze(configs.map(([label,c],i)=>Object.freeze({label,config:Object.freeze({id:'environment-'+(i+1),...c})})));
export const environmentParts=Object.freeze({stars:Object.keys(stars),asteroid:Object.keys(rockShapes),field:Object.keys(field),nebula:Object.keys(nebulae),star:Object.keys(stellar)});
function random(seed){let n=seed>>>0;return()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
export function renderAsteroid(shape,id,{x=0,y=0,size=1,angle=0}={}){
 if(!Object.hasOwn(rockShapes,shape)||!/^[a-z][a-z0-9_-]*$/i.test(id)||![x,y,size,angle].every(Number.isFinite)||size<=0)throw Error('Invalid asteroid');
 const d=rockShapes[shape];const detail=Array.from({length:9},(_,i)=>{const x=-23+(i*17)%47,y=-21+(i*13)%43;return '<path d="M'+x+' '+y+'l5 -3 4 2 -3 4Z" fill="'+(i%2?'#d2c6af':'#292e38')+'" opacity=".24"/>';}).join('');return '<g transform="translate('+x+' '+y+') rotate('+angle+') scale('+size+')"><defs><linearGradient id="'+id+'-rock" x2=".8" y2="1"><stop stop-color="#a5a39b"/><stop offset="1" stop-color="#3d424b"/></linearGradient><clipPath id="'+id+'-clip"><path d="'+d+'"/></clipPath></defs><path d="'+d+'" fill="url(#'+id+'-rock)" stroke="#777c82" stroke-width=".8"/><g clip-path="url(#'+id+'-clip)"><path d="M-30 -9L-9 -15 4 -5 -6 12 -23 20Z M9 -27L26 -12 12 0 4 -5Z" fill="#c1b8a7" opacity=".25"/><path d="M-9 -15L4 -5 12 0 8 19" fill="none" stroke="#41454c" stroke-width="1.4"/><ellipse cx="-12" cy="-4" rx="6" ry="4" fill="#484a4e" opacity=".6"/><ellipse cx="15" cy="10" rx="4" ry="3" fill="#3c4149" opacity=".6"/>'+detail+'</g></g>';
}
export function renderEnvironment(c,id){
 if(!c||!/^[a-z][a-z0-9_-]*$/i.test(id)||!Object.hasOwn(stars,c.stars))throw Error('Invalid environment');
 for(const [key,registry] of Object.entries({asteroid:rockShapes,field,nebula:nebulae,star:stellar}))if(c[key]!==undefined&&!Object.hasOwn(registry,c[key]))throw Error('Unknown environment component: '+key);
 if(c.orbit!==undefined&&typeof c.orbit!=='boolean')throw Error('Invalid orbit option');
 const rnd=random(24017),ref=k=>'url(#'+id+'-'+k+')';let art='<rect width="1000" height="370" fill="#081421"/>';
 if(c.nebula){const colors=nebulae[c.nebula];art+='<defs>'+colors.map((color,i)=>'<radialGradient id="'+id+'-neb'+i+'"><stop stop-color="'+color+'" stop-opacity=".6"/><stop offset=".55" stop-color="'+color+'" stop-opacity=".23"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient>').join('')+'</defs>';for(let i=0;i<12;i++)art+='<ellipse cx="'+(100+i*72)+'" cy="'+(185+Math.sin(i*.7)*70)+'" rx="'+(110+rnd()*100)+'" ry="'+(35+rnd()*65)+'" transform="rotate(-15 '+(100+i*72)+' 185)" fill="'+ref('neb'+i%2)+'"/>';}
 if(c.nebula)art+=nebulaDetail(id,nebulae[c.nebula]);
 for(let i=0;i<stars[c.stars];i++)art+='<circle cx="'+(rnd()*W).toFixed(1)+'" cy="'+(rnd()*H).toFixed(1)+'" r="'+(i%13===0?1.6:.45+rnd()*.65).toFixed(2)+'" fill="'+(i%17===0?'#ffe0b2':i%7===0?'#b5d7ff':'#e7edf5')+'" opacity="'+(.35+rnd()*.6).toFixed(2)+'"/>';
 if(c.star){const color=stellar[c.star];art+='<defs><radialGradient id="'+id+'-star"><stop stop-color="#fff8e8"/><stop offset=".35" stop-color="'+color+'"/><stop offset=".48" stop-color="'+color+'" stop-opacity=".65"/><stop offset="1" stop-color="'+color+'" stop-opacity="0"/></radialGradient></defs><circle cx="500" cy="185" r="155" fill="'+ref('star')+'"/><circle cx="500" cy="185" r="53" fill="'+color+'"/><circle cx="487" cy="171" r="30" fill="#fff9e8" opacity=".35"/>';}
 if(c.star)art+=stellarDetail(id,stellar[c.star]);
 if(c.asteroid)art+=renderAsteroid(c.asteroid,id+'-single',{x:500,y:185,size:3.5,angle:18});
 if(c.field){const shapes=Object.keys(rockShapes);for(let i=0;i<field[c.field];i++)art+=renderAsteroid(shapes[i%3],id+'-a'+i,{x:45+rnd()*910,y:60+rnd()*250,size:.3+rnd()*1.2,angle:rnd()*360});}
 if(c.orbit){art+=renderPlanet(merath,id+'-planet',{x:700,y:220,r:175});const station=structureSamples.find(s=>s.kind==='station');if(station)art+='<svg x="155" y="55" width="210" height="145" viewBox="0 0 340 230">'+renderStructure(station.kind,station.config,id+'-station')+'</svg>';art+='<svg x="350" y="225" width="100" height="100">'+renderShip(shipSamples[0].config??shipSamples[0],id+'-ship')+'</svg>';}
 return '<g data-environment="'+id+'">'+art+'</g>';
}

function nebulaDetail(id,colors){
 let a='<g data-nebula-detail="true" pointer-events="none"><defs><radialGradient id="'+id+'-cloudveil"><stop stop-color="'+colors[0]+'" stop-opacity=".25"/><stop offset="1" stop-color="'+colors[1]+'" stop-opacity="0"/></radialGradient></defs>';
 for(let i=0;i<18;i++){const x=70+i*50,y=185+Math.sin(i*.9)*65;a+='<ellipse cx="'+x+'" cy="'+y.toFixed(1)+'" rx="'+(45+i%4*17)+'" ry="'+(18+i%3*12)+'" fill="url(#'+id+'-cloudveil)"/>';}
 return a+'</g>';
}
function stellarDetail(id,color){
 return '<g data-stellar-detail="true" pointer-events="none"><defs><clipPath id="'+id+'-stellar-disc"><circle cx="500" cy="185" r="53"/></clipPath><filter id="'+id+'-stellar-grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".12 .15" numOctaves="3" seed="731"/><feColorMatrix type="saturate" values="0"/></filter></defs><g clip-path="url(#'+id+'-stellar-disc)"><rect x="447" y="132" width="106" height="106" filter="url(#'+id+'-stellar-grain)" opacity=".15"/></g><circle cx="500" cy="185" r="54" fill="none" stroke="'+color+'" stroke-width="2" opacity=".6"/></g>';
}
