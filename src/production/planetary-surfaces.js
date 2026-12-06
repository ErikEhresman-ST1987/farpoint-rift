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
 if(c.biome==='temperate')s+=temperateDetail(id,dusk);
 else s+=materialDetail(c.biome,id);
 if(c.site!=='wild'){s+=path('M530 490H660L850 720H350Z','#8d8d83','opacity=".65"');const names=sites[c.site];names.forEach((name,i)=>{const sample=structureSamples.find(v=>v.kind==='facility'&&v.name===name);if(!sample)throw Error('Missing facility '+name);const profile=c.profile==='mixed'?['velari','draketh','human'][i]:c.profile;const config={...sample.config,...profiles[profile]};const x=names.length===1?420:[120,440,760][i];const y=names.length===1?350:[335,370,335][i];s+='<g data-surface-target="facility-'+i+'" transform="translate('+x+' '+y+')">'+renderStructure('facility',config,id+'-facility-'+i).replace('<svg ','<svg width="300" height="220" ')+'</g>';});}
 for(const [i,x] of [35,105,220,1000,1100,1170].entries())s+=c.biome==='temperate'?temperateTree(x,650+(i%3)*25,.75+(i%3)*.35,id):foreground(c.biome,x,650+(i%3)*25,.75+(i%3)*.35);
 if(dusk)s+='<rect width="1200" height="720" fill="#392b54" opacity=".16" pointer-events="none"/>';
 return s+'</svg>';
}

function temperateDetail(id,dusk){
 const ref=k=>'url(#'+id+'-'+k+')';
 let a='<g data-environment-detail="temperate" pointer-events="none"><defs><linearGradient id="'+id+'-meadow" x2=".2" y2="1"><stop stop-color="#8da67a"/><stop offset=".55" stop-color="#647f52"/><stop offset="1" stop-color="#a5a477"/></linearGradient><linearGradient id="'+id+'-ridge" x2=".2" y2="1"><stop stop-color="#a5b7b6"/><stop offset="1" stop-color="#536f76"/></linearGradient><radialGradient id="'+id+'-canopy" cx=".3" cy=".25"><stop stop-color="#a0b77b"/><stop offset=".6" stop-color="#537d52"/><stop offset="1" stop-color="#304f43"/></radialGradient><filter id="'+id+'-soil" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".065 .12" numOctaves="3" seed="731"/><feColorMatrix type="saturate" values="0"/></filter><clipPath id="'+id+'-meadow-clip"><path d="M0 435Q220 400 440 435T840 420T1200 440V720H0Z"/></clipPath></defs>';
 a+='<path d="M0 355L95 240 155 275 265 155 360 245 435 205 560 340 690 220 775 275 905 160 1030 260 1200 210V365Q950 315 720 350T360 365T0 380Z" fill="'+ref('ridge')+'" opacity=".8"/>';
 a+='<path d="M95 240L155 275 265 155 230 242 190 260 165 310Z M435 205L560 340 490 300 455 275Z M690 220L775 275 905 160 865 255 815 300Z M905 160L1030 260 975 242 940 220Z" fill="#d0d9d0" opacity=".28"/><path d="M0 380Q180 300 360 365T720 350T1200 370V440H0Z" fill="#72927b"/><path d="M0 407Q160 345 340 399T690 390T1200 405V460H0Z" fill="#527c62" opacity=".65"/>';
 a+='<path d="M0 435Q220 400 440 435T840 420T1200 440V720H0Z" fill="'+ref('meadow')+'"/><g clip-path="'+ref('meadow-clip')+'"><rect x="0" y="400" width="1200" height="320" filter="'+ref('soil')+'" opacity=".14"/>';
 for(let i=0;i<34;i++){const x=(i*197+43)%1200,y=455+(i*83)%255,w=18+(i*17)%65;a+='<path d="M'+x+' '+y+'q'+w/2+' -7 '+w+' 0" fill="none" stroke="'+(i%2?'#d2ca91':'#405e43')+'" stroke-width="'+(1+i%3)+'" opacity=".24"/>';}
 a+='</g><path d="M0 345Q300 315 600 345T1200 335V385Q900 350 600 380T0 385Z" fill="#d9e5dc" opacity=".12"/>';
 if(dusk)a+='<rect width="1200" height="720" fill="#8e5860" opacity=".09"/>';
 return a+'</g>';
}
function temperateTree(x,y,k,id){
 return '<g transform="translate('+x+' '+y+') scale('+k+')" pointer-events="none"><ellipse cx="9" cy="1" rx="30" ry="7" fill="#263d32" opacity=".28"/><path d="M-5 0L-3 -46 4 -48 7 0Z" fill="#655744"/><path d="M0 -15L-14 -39M2 -22L17 -48" stroke="#655744" stroke-width="4"/><path d="M-28 -36Q-39 -58 -20 -72Q-20 -91 2 -85Q24 -92 31 -70Q46 -53 27 -35Q14 -23 -1 -31Q-18 -23 -28 -36Z" fill="url(#'+id+'-canopy)"/><path d="M-23 -59Q-15 -77 2 -74M8 -66Q20 -70 25 -57" fill="none" stroke="#b7c990" stroke-width="3" opacity=".35"/></g>';
}

function materialDetail(b,id){
 const ref=k=>'url(#'+id+'-'+k+')';
 const colors={oceanic:['#d9e8e3','#547d91'],desert:['#f3d9a2','#9d754e'],barren:['#b5b2ac','#4d4e58'],frozen:['#effaff','#729bb5'],volcanic:['#9a8075','#352e36']}[b];
 const ground=b==='oceanic'?'M0 435Q240 400 430 470T790 475Q1030 410 1200 465V720H0Z':'M0 435Q220 400 440 435T840 420T1200 440V720H0Z';
 let a='<g data-environment-detail="'+b+'" pointer-events="none"><defs><clipPath id="'+id+'-material-clip"><path d="'+ground+'"/></clipPath><filter id="'+id+'-material-noise" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="'+(b==='desert'?'.035 .12':'.075 .11')+'" numOctaves="3" seed="731"/><feColorMatrix type="saturate" values="0"/></filter><linearGradient id="'+id+'-material-light" x2=".25" y2="1"><stop stop-color="'+colors[0]+'" stop-opacity=".5"/><stop offset="1" stop-color="'+colors[1]+'" stop-opacity=".2"/></linearGradient><radialGradient id="'+id+'-material-crater" cx=".35" cy=".25"><stop stop-color="'+colors[1]+'"/><stop offset=".8" stop-color="'+colors[1]+'"/><stop offset="1" stop-color="'+colors[0]+'"/></radialGradient></defs>';
 a+='<g clip-path="'+ref('material-clip')+'"><rect x="0" y="400" width="1200" height="320" filter="'+ref('material-noise')+'" opacity="'+(b==='frozen'?'.09':'.16')+'"/>';
 if(b==='barren'){for(let i=0;i<8;i++){const x=65+i*153,y=480+(i*71)%205,r=19+(i*13)%42;a+='<ellipse cx="'+x+'" cy="'+y+'" rx="'+r+'" ry="'+r*.23+'" fill="'+ref('material-crater')+'" opacity=".7"/><path d="M'+(x-r)+' '+y+'q'+r+' '+(-r*.45)+' '+2*r+' 0" fill="none" stroke="#c4beb2" opacity=".38" stroke-width="2"/>';}}
 if(b==='desert'){for(let i=0;i<5;i++)a+='<path d="M0 '+(470+i*52)+'Q260 '+(420+i*52)+' 540 '+(480+i*52)+'T1200 '+(465+i*52)+'" fill="none" stroke="'+colors[i%2]+'" stroke-width="5" opacity=".23"/>';}
 if(b==='frozen'){for(let i=0;i<12;i++){const x=(i*173+40)%1200,y=465+(i*79)%235;a+='<path d="M'+x+' '+y+'l24 -8 19 4 28 -12m-47 16 12 11" fill="none" stroke="#719bb7" opacity=".35" stroke-width="2"/>';}}
 if(b==='volcanic'){for(let i=0;i<15;i++){const x=(i*173+40)%1200,y=470+(i*79)%235;a+='<path d="M'+x+' '+y+'l18 -7 21 4 12 -9" fill="none" stroke="#302c32" opacity=".55" stroke-width="3"/>';}}
 a+='</g>';
 if(b==='oceanic'){a+='<g opacity=".45">';for(let i=0;i<14;i++){const x=20+(i*181)%1050,y=347+(i*17)%65;a+='<path d="M'+x+' '+y+'q25 -3 50 0t50 0" fill="none" stroke="#d9eee9" stroke-width="2"/>';}a+='</g><g opacity=".35"><path d="M720 365q35 -4 70 0t70 0M120 390q30 -4 60 0t60 0" fill="none" stroke="#e1f2ee" stroke-width="3"/></g>';}
 return a+'</g>';
}
