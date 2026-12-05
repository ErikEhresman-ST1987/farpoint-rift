import {narrativeArtwork} from './narrative-graphics.js';
import {renderInterior} from './station-interiors.js';
import {renderCharacter} from './characters.js';
import {facilityArtwork} from './facility-artwork.js';
const ordan={name:'Ordan',species:'Draketh',variant:1,color:3,outfit:'engineer',marking:'striped'};
const sela={name:'Sela',species:'Sethari',variant:2,color:0,outfit:'engineer',marking:'speckled'};
export function adventureArtwork(key,view,scene,location){
 if(key!=='the-missing-technician')return narrativeArtwork(view.artwork,scene,location,'adventure-scene');
 const lines=view.lines.join(' '),released=lines.includes('Sela emerges')||(view.complete&&view.outcome!=='declined'),compartment=released||lines.includes('access mechanism is unresponsive');
 let art=compartment?renderInterior({room:'engineering',profile:'draketh',palette:'heritage',furnishings:'standard'},'adventure-scene'):facilityArtwork(scene,location,'adventure-scene',[]);
 if(compartment){art=art.replace('ENGINEERING WORKSHOP','AUXILIARY COMPARTMENT').replace('>ACCESS</text>',released?'>OPEN</text>':'>JAMMED</text>');
 if(released)art=art.replace('</svg>','<path d="M495 190H705L730 230V435H470V230Z" fill="#101d25" stroke="#b39b7e" stroke-width="6"/><path d="M500 205H700V420H500Z" fill="#263c43"/><path d="M510 420L560 345H640L690 420Z" fill="#56686a"/></svg>');}
 const figure=(p,id,x)=>renderCharacter(p,id,false).replace('<svg ','<svg x="'+x+'" y="290" width="190" height="350" ');
 return art.replace('</svg>',figure(ordan,'ordan-adventure',260)+(released?figure(sela,'sela-adventure',750):'')+'</svg>');
}
