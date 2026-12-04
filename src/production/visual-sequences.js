import {renderShip,shipSamples} from './spacecraft-graphics.js';
import {renderEnvironment} from './space-environment.js';
import {renderStructure,structureSamples} from './facility-graphics.js';
import {renderSurface} from './planetary-surfaces.js';
import {renderShipInterior} from './ship-interiors.js';
export const sequenceParts=Object.freeze({operations:Object.freeze(['departure','arrival','docking','undocking','landing','launch','rift-transit']),encounters:Object.freeze(['rendezvous','boarding','evasive','asteroid-navigation','disabled-vessel','rescue']),effects:Object.freeze(['exhaust','sparks','emergency-lights','smoke','scan','moving-stars','atmosphere'])});
const ids=Object.values(sequenceParts).flat();
const stationDefault=structureSamples.find(s=>s.kind==='station').config;
const surfaceDefault={biome:'temperate',site:'wild',profile:'mixed',light:'day'};
const interiorDefault={room:'engineering',profile:'human',condition:'damaged',lighting:'normal'};
const paths={departure:'M0 0L350 -100',arrival:'M-350 100L0 0',docking:'M-330 110L0 0',undocking:'M0 0L-330 110',landing:'M-140 -230L0 0',launch:'M0 0L140 -230','rift-transit':'M-350 80L0 0',rendezvous:'M-260 100L0 0',boarding:'M-220 0L0 0',evasive:'M-260 70Q-80 -170 80 50T350 -90','asteroid-navigation':'M-300 100Q-140 -80 0 0T300 -100','disabled-vessel':'M-35 0L35 15',rescue:'M-280 100L0 0'};
export function sequenceDuration(sequence){if(!ids.includes(sequence))throw Error('Unknown sequence');return sequenceParts.effects.includes(sequence)?0:sequence==='rift-transit'?4500:3500;}
const nested=(svg,x,y,w,h)=>'<g transform="translate('+x+' '+y+')">'+svg.replace('<svg ','<svg width="'+w+'" height="'+h+'" ')+'</g>';
const motion=(d,ms,enabled)=>enabled?'<animateMotion path="'+d+'" dur="'+ms+'ms" fill="freeze" calcMode="paced"/>':'';
const pulse=(attribute,values,dur,enabled)=>enabled?'<animate attributeName="'+attribute+'" values="'+values+'" dur="'+dur+'s" repeatCount="indefinite"/>':'';
export function renderSequence(c,id,{motionEnabled=true,finished=false}={}){
 if(!c||!ids.includes(c.sequence)||typeof id!=='string'||!/^[a-z][a-z0-9_-]*$/i.test(id))throw Error('Invalid sequence configuration');
 const q=c.sequence,ms=sequenceDuration(q),enabled=motionEnabled&&!finished,ship=c.ship??shipSamples[0].config,other=c.otherShip??shipSamples[5].config;
 const surface=['landing','launch','atmosphere'].includes(q),inside=['sparks','emergency-lights','smoke'].includes(q);
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 370" role="img" aria-label="'+q+'"><rect width="1000" height="370" fill="#081421"/>';
 if(surface)s+=nested(renderSurface(c.surface??surfaceDefault,id+'-surface'),0,0,1000,370);
 else if(inside)s+=nested(renderShipInterior({...interiorDefault,...c.interior, ...(q==='emergency-lights'?{lighting:'emergency'}:{})},id+'-interior'),0,0,1000,370);
 else s+=renderEnvironment(c.environment??{stars:'standard',...(q==='asteroid-navigation'?{field:'dense'}:{})},id+'-space');
 if(['docking','undocking','arrival'].includes(q))s+=nested(renderStructure('station',c.station??stationDefault,id+'-station'),650,30,310,260);
 if(['rendezvous','boarding','rescue'].includes(q))s+=nested(renderShip(other,id+'-other'),540,95,170,170);
 if(q==='rift-transit')s+='<g transform="translate(700 135)"><ellipse rx="90" ry="120" fill="#493a79" opacity=".65"/><ellipse rx="70" ry="100" fill="none" stroke="#b9a3ff" stroke-width="8">'+pulse('opacity','.5;1;.5',1.2,enabled)+'</ellipse><ellipse rx="38" ry="75" fill="#14152c"/></g>';
 if(!inside&&q!=='atmosphere'&&q!=='moving-stars'){
 const x=['docking','undocking'].includes(q)?550:q==='rift-transit'?620:surface?420:390,y=surface?190:115;
 const endpoint=paths[q]?.match(/(-?\d+) (-?\d+)$/);const end=finished&&endpoint?' transform="translate('+endpoint[1]+' '+endpoint[2]+')"':'';
 s+='<g'+end+'>'+nested(renderShip(ship,id+'-ship'),x,y,140,140)+(q==='disabled-vessel'?'<circle cx="'+(x+70)+'" cy="'+(y+65)+'" r="5" fill="#ff7655">'+pulse('opacity','1;.15;1',1.5,enabled)+'</circle>':'')+(paths[q]?motion(paths[q],ms,enabled):'')+'</g>';
 if(q==='boarding')s+='<path d="M515 180H555" stroke="#a6c1c8" stroke-width="10" opacity="'+(finished?'1':'0')+'">'+(enabled?'<animate attributeName="opacity" values="0;0;1" keyTimes="0;.8;1" dur="'+ms+'ms" fill="freeze"/>':'')+'</path>';
 }
 if(q==='exhaust')s+='<g transform="translate(460 248)"><path d="M-12 0H12L0 85Z" fill="#59caff">'+pulse('opacity','.35;1;.35',.45,enabled)+'</path></g>';
 if(q==='sparks')for(let i=0;i<7;i++)s+='<path d="M180 130l'+(15+i*8)+' '+(-25+i*9)+'" stroke="#ffd18a" stroke-width="3" opacity=".8">'+pulse('opacity','0;1;0',.7+i*.1,enabled)+'</path>';
 if(q==='emergency-lights')s+='<rect width="1000" height="370" fill="#ff3528" opacity=".13">'+pulse('opacity','.05;.24;.05',1.5,enabled)+'</rect>';
 if(q==='smoke'||q==='atmosphere')for(let i=0;i<6;i++)s+='<ellipse cx="'+(q==='smoke'?200+i*12:90+i*155)+'" cy="'+(q==='smoke'?150-i*13:85+i%2*25)+'" rx="'+(q==='smoke'?24+i*5:80)+'" ry="18" fill="#c2c9ce" opacity=".2">'+(enabled?'<animateTransform attributeName="transform" type="translate" values="0 0;'+(q==='smoke'?'35 -55':'85 0')+';0 0" dur="'+(3+i*.3)+'s" repeatCount="indefinite"/>':'')+'</ellipse>';
 if(q==='scan')s+='<circle cx="460" cy="185" r="75" fill="none" stroke="#8bffe0" stroke-width="3">'+pulse('r','35;170;35',2,enabled)+pulse('opacity','.8;.1;.8',2,enabled)+'</circle>';
 if(q==='moving-stars')for(let i=0;i<35;i++)s+='<path d="M'+(i*73%1000)+' '+(i*43%370)+'h35" stroke="#d7edff" stroke-width="2" opacity=".7">'+(enabled?'<animateTransform attributeName="transform" type="translate" from="120 0" to="-120 0" dur="'+(.8+i%3*.3)+'s" repeatCount="indefinite"/>':'')+'</path>';
 return s+'</svg>';
}
