// G01a: trusted authored geometry, explicit component IDs, no campaign state.
const geography=Object.freeze({
 'merath-coasts-v1':[
 'M-91 -55 Q-78 -72 -62 -77 L-55 -68 -43 -73 -35 -60 -18 -58 -12 -47 -24 -40 -19 -30 -32 -24 -28 -12 -42 -7 -48 8 -61 2 -66 -12 -78 -18 -75 -32 -88 -36Z',
 'M-47 16 L-35 10 -22 19 -18 31 -25 39 -17 50 -30 65 -37 83 -49 73 -53 58 -63 47 -58 34Z',
 'M22 -85 L39 -79 44 -66 62 -64 70 -51 85 -47 91 -33 76 -27 72 -15 59 -19 51 -7 39 -13 34 -26 20 -31 24 -43 12 -55Z',
 'M45 18 L57 11 67 20 78 18 89 34 79 45 83 57 68 69 51 65 43 52 31 45 34 32Z',
 'M-4 -10 L4 -16 12 -9 8 1 -2 4Z M11 9 L18 5 23 13 16 20Z M-5 51 L3 44 10 53 5 63Z M-77 27 L-70 21 -66 29 -72 35Z'
 ]});
const terrain=Object.freeze({'merath-relief-v1':[
 'M-76 -55 Q-56 -69 -40 -54 L-31 -44 -45 -37 -58 -44 -69 -31Z',
 'M-48 24 L-34 20 -29 32 -38 48 -43 66 -50 48Z',
 'M28 -70 L43 -62 49 -46 65 -39 54 -27 40 -37 34 -53Z',
 'M47 30 L60 22 73 36 66 51 53 48Z'
 ]});
const clouds=Object.freeze({'merath-clouds-v1':[
 'M-99 -43 Q-78 -57 -57 -48 T-16 -43 Q-39 -36 -58 -39 T-99 -33Z',
 'M-22 -69 Q1 -81 24 -69 T68 -65 Q45 -58 22 -63 T-22 -61Z',
 'M-91 5 Q-65 -8 -44 5 T1 11 Q-18 17 -42 12 T-91 14Z',
 'M5 -18 Q28 -30 48 -18 T95 -13 Q70 -4 48 -11 T5 -10Z',
 'M-57 47 Q-34 34 -8 45 T39 48 Q19 57 -7 52 T-57 56Z',
 'M31 76 Q56 61 84 67 L92 73 Q62 72 39 83Z'
 ]});
const palettes=Object.freeze({'ocean-temperate-v1':{ocean:['#4babc7','#236b9c','#123e70'],land:['#b5bd78','#72975d','#496e52'],relief:'#a6a17a',air:'#82d8ff'}});
export const merath=Object.freeze({id:'avelis:merath',geography:'merath-coasts-v1',terrain:'merath-relief-v1',clouds:'merath-clouds-v1',palette:'ocean-temperate-v1'});
export function renderPlanet(c,id,{x=0,y=0,r=100}={}){
 if(typeof id!=='string'||!/^[a-zA-Z][a-zA-Z0-9_-]*$/.test(id))throw Error('Invalid planet render ID');
 if(c&&Object.hasOwn(c,'surface')){if(![x,y,r].every(Number.isFinite)||r<=0)throw Error('Invalid planet placement');return renderAdditional(c,id,x,y,r);}
 if(!c||![[geography,c.geography],[terrain,c.terrain],[clouds,c.clouds],[palettes,c.palette]].every(([a,k])=>Object.hasOwn(a,k)))throw Error('Unknown planet component');
 if(![x,y,r].every(Number.isFinite)||r<=0)throw Error('Invalid planet placement');
 const p=palettes[c.palette], ref=k=>'url(#'+id+'-'+k+')', paths=(a)=>a.map(d=>'<path d="'+d+'"/>').join('');
 const stops=a=>a.map((v,i)=>'<stop offset="'+i/(a.length-1)+'" stop-color="'+v+'"/>').join('');
 return '<g data-planet="'+merath.id+'" transform="translate('+x+' '+y+') scale('+r/100+')"><defs>'+
 '<clipPath id="'+id+'-disc"><circle r="100"/></clipPath><clipPath id="'+id+'-land">'+paths(geography[c.geography])+'</clipPath>'+
 '<radialGradient id="'+id+'-ocean" cx=".32" cy=".25" r=".9">'+stops(p.ocean)+'</radialGradient>'+
 '<linearGradient id="'+id+'-landpaint" x2=".7" y2="1">'+stops(p.land)+'</linearGradient>'+
 '<radialGradient id="'+id+'-shade" cx=".27" cy=".25" r=".91"><stop offset=".35" stop-color="#071424" stop-opacity="0"/><stop offset=".65" stop-color="#071424" stop-opacity=".16"/><stop offset=".86" stop-color="#071424" stop-opacity=".67"/><stop offset="1" stop-color="#071424" stop-opacity=".96"/></radialGradient>'+
 '<radialGradient id="'+id+'-air"><stop offset=".89" stop-color="'+p.air+'" stop-opacity="0"/><stop offset=".955" stop-color="'+p.air+'" stop-opacity=".45"/><stop offset="1" stop-color="'+p.air+'" stop-opacity="0"/></radialGradient></defs>'+
 '<circle r="106" fill="'+ref('air')+'"/><g clip-path="'+ref('disc')+'"><circle r="100" fill="'+ref('ocean')+'"/>'+
 '<g fill="#5db9b6" stroke="#5db9b6" stroke-width="3" stroke-linejoin="round" opacity=".7">'+paths(geography[c.geography])+'</g>'+
 '<g fill="'+ref('landpaint')+'">'+paths(geography[c.geography])+'</g>'+
 '<g clip-path="'+ref('land')+'" fill="'+p.relief+'" opacity=".65">'+paths(terrain[c.terrain])+'</g>'+
 '<g clip-path="'+ref('land')+'" fill="none" stroke="#d5c9a1" stroke-width=".9" opacity=".65"><path d="M-70 -57l8 -5 7 9 6 -4 8 12 M-46 25l5 10 -4 8 4 10 M31 -66l9 10 4 12 12 7 M48 32l9 -5 10 12"/></g>'+
 '<g fill="#f0f6f4" opacity=".65">'+paths(clouds[c.clouds])+'</g>'+
 '<g fill="none" stroke="#e5f3f6" stroke-width="1.1" stroke-linecap="round" opacity=".45"><path d="M-86 -28Q-60 -38 -32 -29 M-12 -57Q10 -65 34 -56 M12 0Q40 -10 72 1 M-50 61Q-24 53 1 61 M-83 21Q-61 15 -44 22"/></g>'+
 '<path d="M-43 -94Q-20 -83 0 -93T44 -94L45 -110H-45Z M-25 97Q-4 88 18 97L25 110H-30Z" fill="#e1edf0" opacity=".8"/>'+
 planetMaterial(id,'merath')+'<circle r="100" fill="'+ref('shade')+'"/></g><path d="M-96 28A100 100 0 0 1 32 -95" fill="none" stroke="'+p.air+'" stroke-width="1.6" opacity=".75"/></g>';
}

// G01b: additional authored component families; original Merath assembly remains unchanged.
const surfaces=Object.freeze({
 terrestrial:{colors:['#65a9c6','#245a86','#15385c'],air:'#87cfff',layers:[
 ['#80a86a','M-100 -65L-76 -80 -52 -76 -39 -60 -18 -64 -7 -43 -20 -24 -8 -9 -28 5 -37 29 -55 34 -65 15 -86 8 -100 -12Z M15 -100L48 -85 59 -68 85 -59 100 -37 100 10 76 18 60 2 44 12 30 -5 13 -18 25 -40 9 -61Z M-5 42L20 28 38 38 53 58 37 84 10 99 -8 75Z'],
 ['#b4b780','M-74 -57L-54 -64 -35 -48 -45 -31 -67 -38Z M42 -56L68 -48 76 -29 55 -19 38 -34Z M8 51L27 44 39 59 20 73Z'],
 ['#387b91','M-61 -17Q-45 -27 -38 -13L-47 1 -59 -4Z M53 -7Q65 -17 73 -6L63 5Z'],
 ['#e5f1ef','M-45 -94Q-20 -80 5 -92T50 -94L50 -110H-50Z M-30 97Q0 83 30 97L30 110H-30Z']]},
 desert:{colors:['#e8bd78','#bc804a','#70432f'],air:'#e5b47c',layers:[
 ['#9d593a','M-100 -43Q-55 -72 -12 -48T100 -54V-29Q45 -6 0 -29T-100 -17Z M-100 40Q-60 14 -15 39T100 30V65Q45 87 0 62T-100 70Z'],
 ['#f0ce8e','M-100 -8Q-55 -31 -10 -8T100 -12V1Q45 20 0 4T-100 9Z M-85 76Q-40 48 4 76T85 78L80 100H-80Z'],
 ['#77452f','M-61 -61L-39 -39 -48 -23 -20 -4 -31 12 -12 29 -20 48 -28 27 -46 15 -37 -5 -60 -24 -52 -39Z']]},
 rocky:{colors:['#b6a79a','#81756c','#4c4547'],air:null,layers:[['#746960','M-100 -35L-65 -65 -32 -50 -15 -18 -35 7 -76 15 -100 0Z M12 25L45 3 83 19 100 55 68 80 25 65Z']]},
 volcanic:{colors:['#77605b','#463c42','#231f2b'],air:'#d98252',layers:[['#282832','M-100 -55L-55 -80 -20 -52 -5 -14 -39 8 -80 -8Z M8 15L45 -10 90 9 100 57 63 80 28 62Z'],['#a74a32','M-80 -40L-51 -24 -31 -37 -12 -12 10 -3 25 22 50 12 78 35 100 27 100 35 78 43 50 20 24 31 5 5 -17 -5 -33 -29 -50 -16Z']]},
 frozen:{colors:['#e2f2f4','#a2cbdc','#507c9f'],air:'#a8e8ff',layers:[['#f2f7f5','M-100 -70L-55 -80 -30 -48 -5 -52 20 -80 70 -70 100 -35 65 -12 30 -25 5 -8 -30 -20 -60 5 -100 -10Z M-100 65L-65 32 -35 49 -5 28 25 44 55 25 100 55V110H-100Z'],['#739eb8','M-90 15L-58 3 -35 17 -9 9 15 24 44 12 75 26 100 18 100 24 75 32 44 18 15 30 -9 15 -35 23 -58 9Z']]},
 gas:{colors:['#ead0a0','#b78c65','#775c64'],air:'#e8c5a3',layers:[['#a46c55','M-110 -65Q-40 -52 10 -62T110 -59V-40Q40 -30 -10 -43T-110 -43Z M-110 8Q-40 20 10 8T110 10V32Q40 43 -10 30T-110 30Z'],['#f1d9b2','M-110 -28Q-40 -17 10 -28T110 -25V-12Q40 0 -10 -12T-110 -12Z M-110 52Q-40 62 10 50T110 52V66Q40 76 -10 65T-110 65Z'],['#846777','M-110 -85Q0 -73 110 -85V-76Q0 -64 -110 -76Z M-110 79Q0 91 110 79V89Q0 101 -110 89Z']]},
 'rocky-moon':{colors:['#b8b9bb','#777b83','#414650'],air:null,layers:[['#646b76','M-100 -52Q-66 -82 -32 -55T-10 -5Q-44 27 -78 5L-100 -10Z M18 30Q52 2 85 28L100 65 60 86 25 70Z']]},
 'icy-moon':{colors:['#d7e7e9','#9db9c5','#637f91'],air:null,layers:[['#b7d0d8','M-100 -45L-70 -70 -40 -45 -10 -60 20 -30 50 -45 100 -10V15L55 -15 20 0 -15 -30 -45 -15 -75 -35 -100 -10Z']]}
});
const craterSets=Object.freeze({rocky:[[-52,-42,16],[38,-54,12],[12,15,22],[-65,40,9],[62,43,13],[-20,65,7],[70,-12,5]],'rocky-moon':[[-38,-42,24],[38,-35,15],[-12,28,18],[58,42,10],[-68,35,8],[22,72,6],[65,-65,8]],'icy-moon':[[-48,-40,13],[42,34,11],[10,-60,6]]});
const fractures=Object.freeze({frozen:'M-90 -12L-62 -5 -48 -24 -24 -17 -8 -36 15 -22 32 -35 55 -20 82 -32 M-70 65L-45 44 -24 55 -5 32 15 40 42 20 68 34 90 20','icy-moon':'M-95 -30L-55 -10 -35 -20 -8 8 20 -2 48 28 90 40 M-65 -85L-42 -50 -48 -22 -20 12 -30 40 -5 85 M15 -95L25 -58 10 -30 32 4 25 38 55 75'});
const sampleNames={terrestrial:'Terrestrial',desert:'Desert',rocky:'Rocky barren',volcanic:'Volcanic',frozen:'Frozen',gas:'Gas giant','rocky-moon':'Rocky moon','icy-moon':'Icy moon'};
export const planetSamples=Object.freeze([{label:'Merath — ocean-rich',config:merath},...Object.keys(sampleNames).map(k=>Object.freeze({label:sampleNames[k],config:Object.freeze({id:'sample:'+k,surface:k,rings:k==='gas'})}))]);
function renderAdditional(c,id,x,y,r){
 if(!Object.hasOwn(surfaces,c.surface)||c.id!=='sample:'+c.surface||typeof c.rings!=='boolean')throw Error('Unknown planet component');
 const s=surfaces[c.surface],ref=k=>'url(#'+id+'-'+k+')',stops=s.colors.map((v,i)=>'<stop offset="'+i/2+'" stop-color="'+v+'"/>').join('');
 const craters=(craterSets[c.surface]||[]).map(([a,b,z])=>'<g transform="translate('+a+' '+b+')"><circle r="'+z+'" fill="#303844" opacity=".36"/><circle cx="1" cy="2" r="'+(z*.76)+'" fill="#46505a" opacity=".32"/><path d="M'+(-z)+' 0A'+z+' '+z+' 0 0 1 '+z+' 0" fill="none" stroke="#e0dcd2" stroke-width="1.5" opacity=".55"/></g>').join('');
 const dunes=c.surface==='desert'?Array.from({length:13},(_,i)=>'<path d="M-100 '+(-75+i*12)+' Q-50 '+(-90+i*12)+' 0 '+(-75+i*12)+' T100 '+(-75+i*12)+'" fill="none" stroke="#f8d59a" opacity=".24" stroke-width="1.2"/>').join(''):'';
 const cloud=c.surface==='terrestrial'?'<g fill="#eff8f7" opacity=".57"><path d="M-95 -38Q-65 -52 -35 -39T25 -40Q-5 -30 -35 -31T-95 -29Z M-10 20Q20 7 50 20T100 19Q75 30 50 28T-10 28Z M-85 63Q-50 47 -15 60L-20 66Q-55 58 -85 70Z"/></g>':'';
 const storm=c.surface==='gas'?'<g transform="translate(38 23) rotate(-8)"><ellipse rx="24" ry="11" fill="#9e5746"/><ellipse rx="17" ry="7" fill="#d39776"/><ellipse rx="9" ry="3" fill="#a96c57"/></g>':'';
 const lava=c.surface==='volcanic'?'<path d="M-80 -40L-51 -24 -31 -37 -12 -12 10 -3 25 22 50 12 78 35 100 27 M25 22L10 48 -5 62 M-31 -37L-18 -65" fill="none" stroke="#ff9b40" stroke-width="2.4" stroke-linejoin="round"/><g fill="#ffd078"><circle cx="-31" cy="-37" r="3"/><circle cx="25" cy="22" r="3"/></g>':'';
 const rings=c.rings&&c.surface==='gas';const ring=(front)=>'<g transform="rotate(-17)" fill="none" stroke-linecap="round">'+[ [128,4,'#a99483'],[137,8,'#c9b79b'],[149,3,'#8e8190'] ].map(([a,w,color])=>'<path d="M'+(-a)+' 0 A'+a+' '+(a*.29)+' 0 0 '+(front?0:1)+' '+a+' 0" stroke="'+color+'" stroke-width="'+w+'" opacity=".8"/>').join('')+'</g>';
 return '<g data-planet="'+c.id+'" transform="translate('+x+' '+y+') scale('+r/100+')"><defs><clipPath id="'+id+'-disc"><circle r="100"/></clipPath><radialGradient id="'+id+'-base" cx=".3" cy=".25" r=".9">'+stops+'</radialGradient><radialGradient id="'+id+'-shade" cx=".27" cy=".25" r=".91"><stop offset=".35" stop-color="#071424" stop-opacity="0"/><stop offset=".65" stop-color="#071424" stop-opacity=".16"/><stop offset=".86" stop-color="#071424" stop-opacity=".67"/><stop offset="1" stop-color="#071424" stop-opacity=".96"/></radialGradient>'+(s.air?'<radialGradient id="'+id+'-air"><stop offset=".89" stop-color="'+s.air+'" stop-opacity="0"/><stop offset=".955" stop-color="'+s.air+'" stop-opacity=".42"/><stop offset="1" stop-color="'+s.air+'" stop-opacity="0"/></radialGradient>':'')+'</defs>'+(rings?ring(false):'')+(s.air?'<circle r="106" fill="'+ref('air')+'"/>':'')+'<g clip-path="'+ref('disc')+'"><circle r="100" fill="'+ref('base')+'"/>'+s.layers.map(([fill,d])=>'<path fill="'+fill+'" d="'+d+'"/>').join('')+dunes+craters+lava+cloud+storm+(fractures[c.surface]?'<path d="'+fractures[c.surface]+'" fill="none" stroke="#597e96" stroke-width="1.8" opacity=".75"/>':'')+planetMaterial(id,c.surface)+'<circle r="100" fill="'+ref('shade')+'"/></g>'+(s.air?'<path d="M-96 28A100 100 0 0 1 32 -95" fill="none" stroke="'+s.air+'" stroke-width="1.5" opacity=".65"/>':'')+(rings?ring(true):'')+'</g>';
}

function planetMaterial(id,surface){
 const key=id+'-surface-grain',gas=surface==='gas';
 let a='<g data-celestial-material="'+surface+'" pointer-events="none"><defs><filter id="'+key+'" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="'+(gas?'.025 .18':'.085 .12')+'" numOctaves="3" seed="731"/><feColorMatrix type="saturate" values="0"/></filter></defs><rect x="-100" y="-100" width="200" height="200" filter="url(#'+key+')" opacity="'+(gas?.12:.16)+'"/>';
 if(gas){for(let i=0;i<15;i++){const y=-84+i*12;a+='<path d="M-100 '+y+'Q-55 '+(y+5)+' -10 '+y+'T100 '+(y+2)+'" fill="none" stroke="'+(i%2?'#fff0cf':'#765663')+'" stroke-width="'+(1+i%3)+'" opacity=".24"/>';}a+='<path d="M17 23Q38 8 59 23Q38 38 17 23M26 23Q38 15 50 23" fill="none" stroke="#f2c8a4" opacity=".5" stroke-width="1.4"/>';}
 return a+'</g>';
}
