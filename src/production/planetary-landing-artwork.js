import {renderSurface} from './planetary-surfaces.js';
import {renderStructure,structureSamples} from './facility-graphics.js';
import {actionLabel} from './scene-graphics.js';
const sites={'avelis:merath-settlement':{biome:'temperate',buildings:[['Agricultural complex','agriculture'],['Residential complex','common'],['Landing terminal','board']]},'avelis:talora-observatory':{biome:'barren',buildings:[['Research laboratory','lab'],['Landing terminal','board']]}};
export function planetaryLandingArtwork(location,id,choices=[],bridge=false){
 const site=sites[location];if(!site)throw Error('Unknown landing site');
 let art=renderSurface({biome:site.biome,site:'wild',profile:'mixed',light:'day'},id).replace('role="img"','role="group"');
 let buildings='<path d="M420 480H780L1020 720H180Z" fill="#85877e" opacity=".65"/>';
 site.buildings.forEach(([name,action],i)=>{
 const sample=structureSamples.find(s=>s.name===name&&s.kind==='facility');if(!sample)throw Error('Missing surface building');
 const x=site.buildings.length===3?100+i*350:200+i*500,y=350,w=300,h=220;
 const attrs=bridge&&action==='board'?' data-berth-access-door="land"':!bridge&&choices.includes(action)?' data-action="'+action+'" role="button" tabindex="0" aria-label="'+actionLabel(action)+'"':'';
 const label=action==='board'?(bridge?'LANDING TERMINAL':'BOARD SHIP'):actionLabel(action).toUpperCase();
 buildings+='<g data-landing-building="'+action+'"'+attrs+'>'+renderStructure('facility',sample.config,id+'-building-'+i).replace('<svg ','<svg x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" ')+'<rect x="'+(x+25)+'" y="575" width="250" height="40" rx="5" fill="#203d4b" stroke="#9fb9bd" stroke-width="2"/><text x="'+(x+150)+'" y="601" text-anchor="middle" font-size="19" fill="#e9d7ad">'+label+'</text></g>';
 });
 return art.replace('</svg>',buildings+'</svg>');
}
