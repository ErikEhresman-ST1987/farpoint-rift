import {renderInterior,interiorParts} from './station-interiors.js';
const rooms={cargo:'Cargo bay',engineering:'Engineering compartment',quarters:'Crew quarters',common:'Common room',medical:'Medical compartment',airlock:'Airlock'};
export const shipInteriorParts=Object.freeze({room:Object.freeze(Object.keys(rooms)),profile:interiorParts.profile,condition:Object.freeze(['maintained','worn','damaged']),lighting:Object.freeze(['normal','emergency'])});
export const shipInteriorSamples=Object.freeze(Object.keys(rooms).map(room=>Object.freeze({room,profile:'human',condition:'maintained',lighting:'normal'})));
const rect=(x,y,w,h,f,r=0,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="3"/>';
const line=(d,c,w=4)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>';
const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'" font-family="system-ui,sans-serif" font-size="19" text-anchor="middle" fill="#e4e9e9">'+t+'</text>';
const group=(key,s)=>'<g data-ship-interior-target="'+key+'">'+s+'</g>';
const box=(x,y,w,h,a)=>rect(x,y,w,h,'#45565d',7,'#a0a9a8')+rect(x+9,y+9,w-18,h-18,'#30424b',4)+rect(x+15,y+15,9,h-30,a,2)+rect(x+w-24,y+15,9,h-30,a,2)+rect(x+w/2-16,y+h/2-5,32,10,'#aab5b4',2);
const panel=(x,y,w,a)=>rect(x,y,w,83,'#42555d',7,'#9ca9aa')+rect(x+10,y+10,w-20,43,'#122b38',4)+rect(x+20,y+20,w*.5,6,a,2)+rect(x+20,y+34,w*.3,5,'#7a9ba5',2)+[0,1,2,3].map(i=>rect(x+15+i*20,y+62,13,9,i===0?a:'#83969a',2)).join('');
const bed=(x,y,w,a)=>rect(x,y,w,110,'#41525a',10,'#9da9a9')+rect(x+8,y+8,w-16,84,'#c3c8bd',9)+rect(x+14,y+14,65,69,'#e1e1d4',8)+rect(x+85,y+13,w-99,74,a,5)+rect(x+20,y+110,15,25,'#263740')+rect(x+w-35,y+110,15,25,'#263740');
const accents={human:'#b6b9ad',velari:'#80c4b7',draketh:'#c49a70',sethari:'#a8b6d8',tavren:'#b6b187',mixed:'#9dbcb5'};
export function renderShipInterior(c,id){
 if(!c||!Object.entries(shipInteriorParts).every(([k,v])=>v.includes(c[k]))||typeof id!=='string'||!/^[a-z][a-z0-9_-]*$/i.test(id))throw Error('Invalid spacecraft interior configuration');
 const a=accents[c.profile],em=c.lighting==='emergency';
 // Reuse accepted station shell and profile geometry; omit station-specific furniture.
 let s=renderInterior({room:'terminal',profile:c.profile,palette:'heritage',furnishings:'compact'},id).replace('aria-label="Docking terminal"','aria-label="'+rooms[c.room]+'"').replace('DOCKING TERMINAL',rooms[c.room].toUpperCase());
 const start=s.indexOf('<g data-interior-target="information">');if(start<0)throw Error('Shared shell contract changed');s=s.slice(0,start);
 s+=line('M0 150L155 255V440M1200 150L1045 255V440',a,18)+line('M0 475L180 425M1200 475L1020 425','#8b9a9d',9);
 if(c.room==='cargo'){s+=group('cargo',box(60,330,180,120,a)+box(80,455,205,130,a)+box(290,460,130,105,a)+box(925,350,205,130,a)+box(875,490,220,125,a))+group('manifest',panel(295,320,150,a));}
 if(c.room==='engineering'){s+=group('reactor',rect(55,290,350,275,'#354850',12,a)+rect(80,310,300,210,'#172d38',8)+[0,1,2].map(i=>rect(100+i*90,335,70,160,'#537f8c',12,a)+rect(122+i*90,350,26,130,'#a0d8d8',8)).join('')+line('M90 290V250H370V290',a,12))+group('controls',panel(870,340,245,a)+rect(890,423,205,120,'#43555c',5,a));}
 if(c.room==='quarters'){s+=group('bunks',bed(45,315,345,a)+bed(45,480,345,a))+group('locker',rect(890,300,225,270,'#526269',8,a)+line('M965 305V565M1040 305V565','#263840',4)+[0,1,2].map(i=>rect(940+i*75,420,9,30,a,2)).join(''));}
 if(c.room==='common'){s+=group('seating',rect(55,350,330,100,a,18)+rect(55,420,330,95,'#40565e',15)+rect(65,350,18,155,'#63777b',8)+rect(357,350,18,155,'#63777b',8))+group('table',rect(115,530,250,80,'#9c9685',30)+rect(220,610,30,35,'#34444b'))+group('galley',rect(850,320,285,240,'#42565d',8,a)+panel(875,330,230,a)+rect(865,440,255,20,'#a2aaa3',4)+rect(885,470,90,70,'#263a44',4)+rect(1000,470,100,70,'#263a44',4));}
 if(c.room==='medical'){s+=group('treatment-bed',bed(55,440,360,'#79a8a6')+rect(85,375,80,55,'#c5d5d5',7)+line('M125 430V450','#9eacac',5))+group('diagnostics',panel(865,320,250,'#9ddbd2')+rect(880,410,220,150,'#c3d0cd',6,a)+rect(900,430,180,50,'#36545d',4)+line('M980 492V535M958 513H1002','#568e89',9));}
 if(c.room==='airlock'){s+=group('suit-storage',[0,1].map(i=>{const x=70+i*160;return rect(x,290,140,265,'#30434d',12,a)+rect(x+40,310,60,55,'#9baeb4',20)+rect(x+49,322,42,27,'#315466',10)+rect(x+35,370,70,90,'#b0b7b2',12)+rect(x+35,460,29,75,'#8c9b9d',7)+rect(x+76,460,29,75,'#8c9b9d',7);}).join(''))+group('pressure-controls',panel(865,330,245,a)+rect(890,430,195,90,'#45575d',6,a)+label(987,483,'PRESSURE'))+line('M450 460H750','#e3bb64',12);}
 s+=shipDetail(c,a);
 if(c.condition!=='maintained'){s+='<g opacity=".65">'+line('M45 205l70 18m-48 14 55 10M1090 225l55 -18M460 620l65 12m170 25 90 -9','#b4a395',3)+'</g>';}
 if(c.condition==='damaged'){s+=group('damage',rect(20,160,105,105,'#172630',3,'#8e7166')+line('M30 175L75 215 45 260M105 170L80 210 115 245','#d08b55',5)+line('M1050 150l-35 65 28 22 -42 70','#151d25',8)+line('M430 550l25 20 -10 25 35 20','#292b30',7)+rect(1060,270,70,13,'#e18a55',3));}
 if(em){s+='<rect width="1200" height="720" fill="#401923" opacity=".43" pointer-events="none"/>'+rect(180,120,150,14,'#ff5f49',7)+rect(870,120,150,14,'#ff5f49',7)+rect(520,460,160,10,'#ff9a65',4);}
 return s+'</svg>';
}

function shipDetail(c,a){
 let s='<g data-ship-room-detail="'+c.room+'" pointer-events="none">';
 if(c.room==='cargo')s+=line('M65 590H285M875 625H1095',a,4)+line('M75 600H275M885 635H1085','#263740',3);
 if(c.room==='engineering')s+=line('M105 260H350M105 270H350','#8aabb0',3)+[0,1,2].map(i=>rect(115+i*90,510,40,5,a,2)).join('');
 if(c.room==='quarters')s+=rect(910,325,35,12,'#a8b5b5',3)+rect(985,325,35,12,'#a8b5b5',3)+rect(1060,325,35,12,'#a8b5b5',3);
 if(c.room==='common')s+=rect(175,547,48,28,'#c7b69a',4)+rect(270,550,20,23,'#b9d1ce',5);
 if(c.room==='medical')s+=line('M910 454h20l10 -10 12 22 12 -12h90','#9ddbd2',3);
 if(c.room==='airlock')s+=line('M460 470H740','#9c7941',3)+[0,1].map(i=>rect(105+i*160,405,55,6,a,2)).join('');
 return s+'</g>';
}
