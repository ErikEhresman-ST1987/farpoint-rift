import {renderSequence,sequenceDuration} from './visual-sequences.js';
import {renderSurface} from './planetary-surfaces.js';
import {renderShipInterior} from './ship-interiors.js';
import {renderCharacter} from './characters.js';
import {sceneMarkup} from './scene-graphics.js';
import {facilityArtwork} from './facility-artwork.js';
const kinds=['facility','bridge','surface','ship-interior','sequence','comet','survey-module','storm'];
const finite=['rendezvous','boarding','rescue','evasive','landing','launch','departure','arrival','asteroid-navigation','disabled-vessel'];
export function narrativeArtwork(spec,scene,location,id='narrative-scene',motion=false){
 if(!spec)return scene.room==='bridge'?sceneMarkup(scene,id):facilityArtwork(scene,location,id,[]);
 if(!kinds.includes(spec.kind))throw Error('Unknown narrative artwork');
 let art;
 switch(spec.kind){
 case 'facility':art=facilityArtwork(scene,location,id,[]);break;
 case 'bridge':art=sceneMarkup(scene,id);break;
 case 'surface':art=renderSurface(spec.config,id);break;
 case 'ship-interior':art=renderShipInterior(spec.config,id);break;
 case 'sequence':if(!finite.includes(spec.config.sequence))throw Error('Unsupported narrative sequence');art=renderSequence(spec.config,id,{motionEnabled:motion,finished:!motion});break;
 case 'comet':art=space(id,'<path d="M620 150Q420 115 110 30Q350 160 620 205Z" fill="url(#'+id+'-tail)"/><path d="M590 140L630 126 665 148 676 183 642 210 600 195 582 169Z" fill="#b4c4ca" stroke="#dce9ee" stroke-width="3"/><path d="M602 151L630 143 648 160 624 177Z" fill="#647a88"/>');break;
 case 'survey-module':art=space(id,'<g transform="translate(500 185) rotate(-14)"><path d="M-110 -50H80L115 -20V45L80 70H-110L-140 35V-25Z" fill="#798a91" stroke="#c1c9c5" stroke-width="4"/><path d="M-100 -35H65V50H-100Z" fill="#344a54"/><path d="M-70 -35V50M-20 -35V50M30 -35V50" stroke="#a4aaa3" stroke-width="5"/><path d="M-20 -50V-105M-75 -105H35" stroke="#879da4" stroke-width="7"/><ellipse cx="-20" cy="-105" rx="48" ry="13" fill="#62737b" stroke="#a8b6b7" stroke-width="3"/><path d="M-140 0H-190V38H-140M115 0H160V38H115" fill="#4e6879" stroke="#839aa8" stroke-width="3"/><path d="M-95 58L-60 65M45 -44L70 -38" stroke="#8d6d51" stroke-width="5"/></g>');break;
 case 'storm':art=renderSurface(spec.config,id).replace(/<\/svg>\s*$/,'<g pointer-events="none"><defs><linearGradient id="'+id+'-storm-cloud" x2="0" y2="1"><stop stop-color="#142331"/><stop offset=".65" stop-color="#34485b"/><stop offset="1" stop-color="#526473"/></linearGradient></defs><path d="M0 0H1200V290Q950 200 700 270T0 240Z" fill="url(#'+id+'-storm-cloud)" opacity=".83"/><path d="M0 90Q220 35 450 110T900 95T1200 110V0H0Z" fill="#172633" opacity=".8"/>'+Array.from({length:48},(_,i)=>'<path d="M'+((i*137)%1200)+' '+((i*71)%680)+'l-24 55" stroke="#c0d4df" stroke-width="2" opacity=".32"/>').join('')+'</g></svg>');break;
 }
 if(spec.character&&characterPresentation(spec)==='physical'){const figure=renderCharacter(spec.character,id+'-contact',false);const [,vx,vy,vw,vh]=figure.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);const [,sx,sy,sw,sh]=art.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/).map(Number);const {x,y,scale,foot}=figurePlacement(spec,[sx,sy,sw,sh],[vx,vy,vw,vh]);const inner=figure.slice(figure.indexOf('>')+1,-6);const overlay='<g data-narrative-figure="true" role="img" aria-label="'+spec.character.name+'"><ellipse cx="'+x+'" cy="'+y+'" rx="'+(vw*scale*.25)+'" ry="'+(sh*.006)+'" fill="#101b24" opacity=".45"/><g transform="translate('+(x-vw*scale/2)+' '+y+') scale('+scale+') translate('+(-vx)+' '+(-foot)+')">'+inner+'</g></g>';art=art.replace(/<\/svg>\s*$/,overlay+'</svg>');}
 return art;
}
function space(id,object){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 370"><defs><linearGradient id="'+id+'-tail"><stop stop-color="#75b7d7" stop-opacity="0"/><stop offset="1" stop-color="#b9e1f0" stop-opacity=".8"/></linearGradient></defs><rect width="1000" height="370" fill="#091320"/>'+Array.from({length:100},(_,i)=>'<circle cx="'+((i*137+31)%1000)+'" cy="'+((i*83+19)%370)+'" r="'+(i%7===0?1.4:.65)+'" fill="#d4e3ef" opacity=".7"/>').join('')+object+'</svg>';}
export function narrativeDuration(spec){return spec?.kind==='sequence'?sequenceDuration(spec.config.sequence):0;}

export function characterPresentation(spec){if(!spec?.character)return 'none';return spec.presentation??(['facility','ship-interior','surface','storm'].includes(spec.kind)?'physical':'remote');}
export function dialoguePortrait(spec,id='dialogue-contact'){return characterPresentation(spec)==='remote'?renderCharacter(spec.character,id,true):'';}

// Ground anchors are authored from the existing full-body foot paths, not viewport padding.
export function figurePlacement(spec,[sx,sy,sw,sh],[vx,vy,vw,vh]){const outdoor=['surface','storm'].includes(spec.kind);const foot={Human:370,Velari:368,Draketh:368,Sethari:369,Tavren:370}[spec.character.species];if(!foot)throw Error('Unknown foot anchor');return {x:sx+sw*(outdoor?.36:.32),y:sy+sh*(outdoor?.91:.90),scale:sh*(outdoor?.30:.49)/(foot-vy),foot};}
