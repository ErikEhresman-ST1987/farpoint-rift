import {planetaryLandingArtwork} from './planetary-landing-artwork.js';
import {renderInterior} from './station-interiors.js';
import {sceneMarkup,actionLabel} from './scene-graphics.js';
const styles=Object.freeze({'avelis:caldris-station':{profile:'mixed',palette:'warm'},'avelis:halden-works':{profile:'human',palette:'cool'},'avelis:kestrel-mining-base':{profile:'draketh',palette:'heritage'}});
const roomMap={terminal:'terminal',commerce:'commercial',engineering:'engineering'};
export function facilityArtwork(scene,location,id,choices){
 if(scene.berth==='land'&&scene.room==='surface')return planetaryLandingArtwork(location,id,choices);
 const style=styles[location],room=roomMap[scene.room];
 if(scene.berth!=='dock'||!style||!room)return sceneMarkup(scene,id,choices);
 let art=renderInterior({room,...style,furnishings:'standard'},id).replace('role="img"','role="group"');
 const primary=scene.room==='terminal'?choices.find(a=>a!=='board'):choices.find(a=>a==='terminal');
 if(primary){art=art.replace('<g data-interior-target="door">','<g data-interior-target="door" role="button" tabindex="0" aria-label="'+actionLabel(primary)+'" data-action="'+primary+'">');art=art.replace('>ACCESS</text>','>'+actionLabel(primary).toUpperCase()+'</text>');}
 const other=choices.filter(a=>a!==primary);
 const controls=other.map((a,i)=>'<g role="button" tabindex="0" aria-label="'+actionLabel(a)+'" data-action="'+a+'"><rect x="'+(410+i*195)+'" y="560" width="185" height="66" rx="8" fill="#203d4b" stroke="#9fb9bd" stroke-width="3"/><text x="'+(502+i*195)+'" y="600" text-anchor="middle" font-size="18" fill="#e9d7ad">'+actionLabel(a)+'</text></g>').join('');
 const service=scene.room==='commerce'?'shop-counter':scene.room==='engineering'?'workbench':null;
 if(service)art=art.replace('<g data-interior-target="'+service+'">','<g data-interior-target="'+service+'" data-facility-services="true" role="button" tabindex="0" aria-label="Facility services">');
 const sign=service?'<text x="245" y="310" text-anchor="middle" fill="#f0dcb5" font-size="21" pointer-events="none">SERVICES</text>':'';
 return art.replace('</svg>',controls+sign+'</svg>');
}
