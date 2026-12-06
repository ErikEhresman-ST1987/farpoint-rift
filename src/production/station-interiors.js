// G03a: presentation-only station interiors, common 1200 x 720 projection.
import {samples,renderCharacter} from './characters.js';
const profiles={
 human:{wall:'#777d82',trim:'#a9b5bc',light:'#ffe0ad',door:'M485 440V180H715V440Z',beam:'M0 95H1200'},
 velari:{wall:'#527c7e',trim:'#91bdb4',light:'#bceee0',door:'M485 440V260Q485 155 600 155Q715 155 715 260V440Z',beam:'M0 135Q600 -35 1200 135'},
 draketh:{wall:'#71655a',trim:'#b39b7e',light:'#ffd19a',door:'M455 440V225L495 175H705L745 225V440Z',beam:'M0 110H1200M85 0V465M1115 0V465'},
 sethari:{wall:'#646b85',trim:'#a7b3ce',light:'#dceaff',door:'M500 440V205L600 100L700 205V440Z',beam:'M0 180L600 20L1200 180'},
 tavren:{wall:'#74775f',trim:'#b2ad88',light:'#f5e4b5',door:'M480 440V200Q480 180 500 180H700Q720 180 720 200V440Z',beam:'M0 100H1200M115 100V410M1085 100V410'},
 mixed:{wall:'#61777c',trim:'#a5b4ad',light:'#f5dfb5',door:'M475 440V240Q475 175 540 175H660Q725 175 725 240V440Z',beam:'M0 110H1200M85 0V465M1115 0V465'}
};
const rooms={terminal:'Docking terminal',administration:'Reception and administration',commercial:'Commercial center',engineering:'Engineering workshop'};
const palettes={heritage:null,cool:'#83b8cf',warm:'#d1a06e'};
const furnishings=['standard','compact'];
export const interiorParts=Object.freeze({room:Object.freeze(Object.keys(rooms)),profile:Object.freeze(Object.keys(profiles)),palette:Object.freeze(Object.keys(palettes)),furnishings:Object.freeze(furnishings)});
export const interiorSamples=Object.freeze(Object.keys(rooms).flatMap(room=>Object.keys(profiles).map(profile=>Object.freeze({room,profile,palette:'heritage',furnishings:'standard'}))));
const rect=(x,y,w,h,fill,rx=0,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const label=(x,y,t,size=19)=>'<text x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="'+size+'" text-anchor="middle" fill="#e7edf0">'+t+'</text>';
const group=(key,body)=>'<g data-interior-target="'+key+'">'+body+'</g>';
function consoleAt(x,y,w,accent){return rect(x,y,w,72,'#253945',8,'#75858b')+rect(x+12,y+9,w-24,36,'#102733',4)+rect(x+20,y+16,w*.46,5,accent,2)+rect(x+20,y+28,w*.29,4,'#86a9b3',2)+Array.from({length:4},(_,i)=>rect(x+15+i*19,y+54,13,7,i===0?accent:'#71838b',2)).join('');}
function crate(x,y,w,h,accent){return rect(x,y,w,h,'#59666a',5,'#a2aaa5')+rect(x+7,y+7,w-14,h-14,'#394951',3)+rect(x+12,y+12,8,h-24,accent,2)+rect(x+w-20,y+12,8,h-24,accent,2)+rect(x+w/2-12,y+h/2-4,24,8,'#a9b4b4',2);}
function bench(x,y,w,accent){return rect(x,y,w,65,'#33464f',10)+rect(x+5,y+6,w-10,30,accent,8)+rect(x,y+39,w,25,'#586c72',7)+rect(x+14,y+65,10,32,'#26323b')+rect(x+w-24,y+65,10,32,'#26323b');}
function counter(x,y,w,accent){return '<path d="M'+x+' '+y+'h'+w+'l24 24h-'+(w+48)+'Z" fill="#a4a49a"/>'+rect(x-24,y+24,w+48,105,'#384b55',6,'#78898b')+rect(x-10,y+38,w+20,8,accent,3)+rect(x+10,y+65,w-20,45,'#293a43',4);}
export function renderInterior(c,id){
 if(!c||!/^[a-z][a-z0-9_-]*$/i.test(id)||!Object.hasOwn(rooms,c.room)||!Object.hasOwn(profiles,c.profile)||!Object.hasOwn(palettes,c.palette)||!furnishings.includes(c.furnishings))throw Error('Invalid interior configuration');
 const p=profiles[c.profile],a=palettes[c.palette]??p.trim,ref=k=>'url(#'+id+'-'+k+')';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" role="img" aria-label="'+rooms[c.room]+'"><defs><linearGradient id="'+id+'-wall" x2="0" y2="1"><stop stop-color="'+p.wall+'"/><stop offset="1" stop-color="#263742"/></linearGradient><linearGradient id="'+id+'-floor" x2="0" y2="1"><stop stop-color="#26343d"/><stop offset="1" stop-color="#647278"/></linearGradient><linearGradient id="'+id+'-door" x2="0" y2="1"><stop stop-color="#50636b"/><stop offset="1" stop-color="#182932"/></linearGradient></defs>';
 s+=rect(0,0,1200,720,ref('wall'))+'<path d="M0 0L185 125H1015L1200 0V440L1015 410H185L0 440Z" fill="#1d2c35" opacity=".35"/><path d="M0 440L185 410H1015L1200 440V720H0Z" fill="'+ref('floor')+'"/><path d="M185 410L0 720M400 410L260 720M600 410V720M800 410L940 720M1015 410L1200 720M0 540H1200M0 650H1200" fill="none" stroke="#a5b3b5" opacity=".22" stroke-width="2"/>';
 s+=interiorDetail(c,id,p,a);
 s+='<path d="'+p.beam+'" fill="none" stroke="'+p.trim+'" stroke-width="'+(c.profile==='draketh'?28:15)+'" stroke-linejoin="round"/><path d="M220 125H980" stroke="'+p.light+'" stroke-width="8" stroke-linecap="round"/>';
 s+=group('door','<path d="'+p.door+'" fill="'+ref('door')+'" stroke="'+a+'" stroke-width="13" stroke-linejoin="round"/><path d="M600 270V430" stroke="#172630" stroke-width="3"/>'+rect(620,350,12,32,p.light,3)+rect(550,285,100,25,'#24343d',4)+label(600,303,'ACCESS',13));
 s+=rect(420,65,360,45,'#223640',6,'#77898e')+label(600,94,rooms[c.room].toUpperCase(),21);
 for(const x of [185,820])s+=rect(x,160,195,130,'#30434c',8,a)+rect(x+12,172,171,106,'#1c303a',5)+rect(x+25,188,145,5,p.light,2)+rect(x+25,207,105,5,'#6c929e',2)+rect(x+25,225,125,5,'#6c929e',2);
 if(c.room==='terminal'){s+=group('information',consoleAt(80,330,205,a))+group('seating',bench(55,470,270,a))+group('cargo',crate(920,430,120,105,a)+crate(1050,475,100,90,a));}
 if(c.room==='administration'){s+=group('service-counter',consoleAt(145,340,150,a)+counter(95,405,310,a))+group('seating',bench(865,470,260,a))+group('records',rect(850,310,245,95,'#34454d',5,a)+label(972,345,'INFORMATION',17)+rect(875,365,195,8,p.light,3));}
 if(c.room==='commercial'){s+=group('shop-counter',counter(90,405,310,a)+consoleAt(160,330,130,a))+group('display',rect(865,310,250,220,'#2b414c',8,a)+rect(880,325,220,170,'#53727c',4)+[0,1,2].map(i=>rect(900+i*65,350,43,50,['#c3a27a','#7caaa5','#a6a6bb'][i],5)).join('')+rect(890,420,200,7,'#a7b5b5')+label(990,480,'SUPPLIES',18));}
 if(c.room==='engineering'){s+=group('workbench',counter(80,415,330,a)+consoleAt(125,340,180,a)+rect(320,365,60,22,'#b3a38b',4))+group('machinery',rect(875,305,240,235,'#45565c',8,a)+rect(890,320,210,55,'#213641',5)+rect(905,335,120,8,p.light,2)+[0,1,2].map(i=>rect(900+i*64,395,50,110,'#6c7b7e',5,'#a6b1af')).join(''));}
 s+=roomDetail(c,a,p);
 if(c.furnishings==='standard')s+=group('storage',crate(35,575,85,70,a))+rect(1090,580,55,75,'#34464c',8)+ '<path d="M1118 585Q1080 550 1100 530Q1120 550 1118 585Q1155 540 1155 565Q1140 590 1118 585" fill="#819e78"/>';
 return s+'</svg>';
}
export function interiorContact(appearance,id){return renderCharacter(appearance??samples[0],id,false);}

function interiorDetail(c,id,p,a){
 const ref=k=>'url(#'+id+'-'+k+')';
 let s='<g data-interior-detail="true" pointer-events="none"><defs><linearGradient id="'+id+'-panel-depth" x2="0" y2="1"><stop stop-color="'+p.trim+'" stop-opacity=".24"/><stop offset="1" stop-color="#111f29" stop-opacity=".48"/></linearGradient><radialGradient id="'+id+'-floor-glow" cx=".5" cy="0" r=".85"><stop stop-color="'+p.light+'" stop-opacity=".22"/><stop offset="1" stop-color="'+p.light+'" stop-opacity="0"/></radialGradient><filter id="'+id+'-floor-grain" x="0%" y="0%" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".12 .22" numOctaves="3" seed="731"/><feColorMatrix type="saturate" values="0"/></filter><clipPath id="'+id+'-floor-clip"><path d="M0 440L185 410H1015L1200 440V720H0Z"/></clipPath></defs>';
 s+='<g clip-path="'+ref('floor-clip')+'"><rect y="410" width="1200" height="310" fill="'+ref('floor-glow')+'"/><rect y="410" width="1200" height="310" filter="'+ref('floor-grain')+'" opacity=".08"/><path d="M185 410L0 720M1015 410L1200 720" stroke="'+a+'" stroke-width="5" opacity=".45" fill="none"/></g>';
 for(const x of [22,390,750,1030]){s+='<rect x="'+x+'" y="145" width="145" height="255" rx="'+(c.profile==='velari'?25:6)+'" fill="'+ref('panel-depth')+'" stroke="'+p.trim+'" stroke-opacity=".3" stroke-width="2"/><path d="M'+(x+12)+' 160v225h121" fill="none" stroke="#162831" opacity=".5" stroke-width="3"/>';for(let i=0;i<4;i++)s+='<path d="M'+(x+20)+' '+(355+i*8)+'h35" stroke="'+p.trim+'" opacity=".32" stroke-width="2"/>';}
 s+='<path d="M185 125L0 0M1015 125L1200 0M300 125L240 0M900 125L960 0" fill="none" stroke="'+p.trim+'" opacity=".4" stroke-width="6"/><path d="M220 125H980" stroke="'+p.light+'" opacity=".12" stroke-width="32" stroke-linecap="round"/>';
 return s+'</g>';
}

function roomDetail(c,a,p){
 let s='<g data-station-room-detail="'+c.room+'" pointer-events="none">';
 if(c.room==='commercial')s+=rect(900,409,200,5,'#243943')+rect(913,363,17,24,'#e1c6a1',3)+rect(978,363,17,24,'#b4d7ce',3)+rect(1043,363,17,24,'#d3d4df',3)+rect(910,440,50,18,'#c5ad8c',3)+rect(975,440,45,18,'#91b7b1',3)+rect(1035,440,45,18,'#b0b5c4',3);
 if(c.room==='engineering')s+='<path d="M900 305V290H1090V305M910 305V280H1080V305" fill="none" stroke="'+a+'" stroke-width="6"/>'+[0,1,2].map(i=>rect(909+i*64,412,32,5,p.light,2)+rect(909+i*64,475,32,4,'#35464c',2)).join('')+rect(320,392,55,7,'#b6b8ac',2);
 return s+'</g>';
}
