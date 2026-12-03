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
 '<circle r="100" fill="'+ref('shade')+'"/></g><path d="M-96 28A100 100 0 0 1 32 -95" fill="none" stroke="'+p.air+'" stroke-width="1.6" opacity=".75"/></g>';
}
