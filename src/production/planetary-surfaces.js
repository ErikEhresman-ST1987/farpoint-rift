import {renderStructure,structureSamples} from './facility-graphics.js';
const biomes={
 temperate:['#527fa5','#d5e3d6','#788e91','#607e67','#829e70','#b9b49a'],
 oceanic:['#4b8cae','#d7e9e6','#799ca7','#43849a','#d0c3a0','#e4d6b3'],
 desert:['#8299b0','#f1d4a4','#a87d65','#b68b60','#d5b37b','#ead0a0'],
 barren:['#28394f','#87909d','#666773','#575a63','#85817c','#aaa19a'],
 frozen:['#587caa','#e2f0f7','#9eb6cc','#a8c4d5','#dce8ed','#f4f8fa'],
 volcanic:['#473c50','#b88b80','#514650','#51464a','#74615b','#9a7666']
};
const profiles={human:{body:'hall',roof:'ridge',facade:'strip',entry:'door',palette:'steel'},velari:{body:'dome',roof:'plain',facade:'portholes',entry:'airlock',palette:'teal'},draketh:{body:'hangar',roof:'vent',facade:'shutters',entry:'bay',palette:'rust'},sethari:{body:'tower',roof:'solar',facade:'portholes',entry:'door',palette:'white'},tavren:{body:'terrace',roof:'plain',facade:'panels',entry:'canopy',palette:'green'}};
const sites={wild:[],outpost:['Research laboratory'],settlement:['Residential complex','Commercial center','Landing terminal'],industrial:['Mining facility','Engineering workshop','Power generation plant']};
export const surfaceParts=Object.freeze({biome:Object.freeze(Object.keys(biomes)),site:Object.freeze(Object.keys(sites)),profile:Object.freeze([...Object.keys(profiles),'mixed']),light:Object.freeze(['day','dusk'])});
export const surfaceSamples=Object.freeze(Object.keys(biomes).map(biome=>Object.freeze({biome,site:'wild',profile:'mixed',light:'day'})));
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
const ellipse=(x,y,rx,ry,fill)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'"/>';
function foreground(b,x,y,k){const t='transform="translate('+x+' '+y+') scale('+k+')"';let a='';if(b==='temperate'||b==='oceanic'){a=path('M0 0L-5 -42H5L4 0Z','#655e47')+ellipse(-9,-43,21,30,'#476e58')+ellipse(12,-50,18,26,'#64856a');}else if(b==='frozen'){a=path('M-28 0L-12 -52 2 -24 19 -65 35 0Z','#b1d4e5')+path('M-12 -52L2 -24 0 0H-12Z','#eef7fa');}else{a=path('M-30 0L-23 -18 -4 -29 22 -20 34 0Z',b==='desert'?'#a37c57':'#55545a')+path('M-23 -18L-4 -29 22 -20 4 -13Z',b==='desert'?'#d0aa79':'#8d8180');}return '<g '+t+'>'+a+'</g>';}
export function renderSurface(c,id){
 if(!c||!/^[a-z][a-z0-9_-]*$/i.test(id)||!Object.hasOwn(biomes,c.biome)||!Object.hasOwn(sites,c.site)||!surfaceParts.profile.includes(c.profile)||!surfaceParts.light.includes(c.light))throw Error('Invalid surface configuration');
 const [sky,horizon,mountain,mid,ground,accent]=biomes[c.biome],ref=k=>'url(#'+id+'-'+k+')',dusk=c.light==='dusk';
 let s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 720" role="img" aria-label="'+c.biome+' planetary surface"><defs><linearGradient id="'+id+'-sky" x2="0" y2="1"><stop stop-color="'+(dusk?'#30354e':sky)+'"/><stop offset="1" stop-color="'+(dusk?'#d99b83':horizon)+'"/></linearGradient><linearGradient id="'+id+'-ground" x2="0" y2="1"><stop stop-color="'+ground+'"/><stop offset="1" stop-color="'+accent+'"/></linearGradient></defs><rect width="1200" height="720" fill="'+ref('sky')+'"/>';
 s+=ellipse(930,120,48,48,dusk?'#ffc48b':'#fff0cb');
 if(c.biome!=='barren')s+='<g fill="#e9edf0" opacity=".25">'+ellipse(230,130,135,15,'#e9edf0')+ellipse(350,145,100,12,'#e9edf0')+'</g>';
 if(c.biome==='oceanic'){s+=path('M0 310L120 265 220 295 340 255 450 320H1200V450H0Z',mountain)+path('M0 330H1200V580H0Z',mid)+path('M0 435Q240 400 430 470T790 475Q1030 410 1200 465V720H0Z',ref('ground'));for(let i=0;i<7;i++)s+=path('M'+(30+i*160)+' '+(355+i%3*20)+'h110','none','stroke="#d8e7e6" stroke-width="3" opacity=".45"');s+=path('M0 435Q240 400 430 470T790 475Q1030 410 1200 465','none','stroke="#f0e7d2" stroke-width="9" opacity=".8"');}
 else {s+=path('M0 355L95 240 155 275 265 155 360 245 435 205 560 340 690 220 775 275 905 160 1030 260 1200 210V500H0Z',mountain);
 if(c.biome==='frozen')s+=path('M95 240L155 275 265 155 360 245 310 220 270 195 235 235 210 220Z M775 275L905 160 1030 260 950 225 905 195 865 235Z','#f1f6f8');
 if(c.biome==='volcanic')s+=path('M690 340L825 190 875 178 920 195 1050 340Z','#4d4146')+path('M825 190L875 178 920 195 885 210 850 205Z','#ed8451')+path('M875 200L900 245 880 280 930 340','none','stroke="#e7844d" stroke-width="8"');
 s+=path('M0 380Q180 300 360 365T720 350T1200 370V520H0Z',mid)+path('M0 435Q220 400 440 435T840 420T1200 440V720H0Z',ref('ground'));
 if(c.biome==='desert')s+=path('M0 510Q250 420 500 510T1000 500L1200 480V720H0Z','#c7a16b')+path('M0 610Q300 510 600 605T1200 580V720H0Z',accent);
 if(c.biome==='barren')s+=ellipse(230,545,105,25,'#66646a')+ellipse(230,541,83,17,'#99918a');
 if(c.biome==='volcanic')s+=path('M900 445L850 500 925 555 890 620 980 720','none','stroke="#b94f36" stroke-width="22"')+path('M900 445L850 500 925 555 890 620 980 720','none','stroke="#ffb05b" stroke-width="7"');
 }
 if(c.site!=='wild'){s+=path('M530 490H660L850 720H350Z','#8d8d83','opacity=".65"');const names=sites[c.site];names.forEach((name,i)=>{const sample=structureSamples.find(v=>v.kind==='facility'&&v.name===name);if(!sample)throw Error('Missing facility '+name);const profile=c.profile==='mixed'?['velari','draketh','human'][i]:c.profile;const config={...sample.config,...profiles[profile]};const x=names.length===1?420:[120,440,760][i];const y=names.length===1?350:[335,370,335][i];s+='<g data-surface-target="facility-'+i+'" transform="translate('+x+' '+y+')">'+renderStructure('facility',config,id+'-facility-'+i).replace('<svg ','<svg width="300" height="220" ')+'</g>';});}
 for(const [i,x] of [35,105,220,1000,1100,1170].entries())s+=foreground(c.biome,x,650+(i%3)*25,.75+(i%3)*.35);
 if(dusk)s+='<rect width="1200" height="720" fill="#392b54" opacity=".16" pointer-events="none"/>';
 return s+'</svg>';
}
