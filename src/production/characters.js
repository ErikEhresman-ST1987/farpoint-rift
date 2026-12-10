import {garment,accessory} from './character-garments.js';
const skins={warm:['#d6a17e','#a66c51','#f0c5a0'],deep:['#85543e','#54352e','#b37a56'],fair:['#e8b9a4','#b98072','#f8d7c3'],olive:['#b98e64','#806044','#dfb48a']};
Object.assign(skins,{umber:['#704b38','#483025','#a97959'],rose:['#d4a097','#98675f','#f2c7b8'],bronze:['#a66d48','#70432f','#d49a6d']});
const heads={oval:'M76 49Q100 34 124 49L130 78Q129 104 113 117Q100 126 87 117Q71 104 70 78Z',square:'M73 48Q100 38 127 48L130 91 120 115 100 122 80 115 70 91Z',long:'M79 46Q100 32 121 46L126 85Q124 111 100 126Q76 111 74 85Z',round:'M74 49Q100 34 126 49Q139 77 126 103Q115 122 100 122Q85 122 74 103Q61 77 74 49Z'};
Object.assign(heads,{angular:'M77 45Q100 31 123 45L132 78 121 103 100 125 79 103 68 78Z',broad:'M69 50Q100 30 131 50L136 85Q132 114 100 123Q68 114 64 85Z'});
const hair={short:'M70 79L68 56Q70 34 100 34Q132 34 133 60L128 77 120 55 108 59 88 53 76 67Z',swept:'M69 81Q57 43 83 33Q119 20 135 51L129 78 120 53Q96 68 77 58Z',bald:'',braids:'M70 83Q57 48 78 35Q105 21 128 42Q143 58 130 85L122 55 101 46 79 57Z M69 65Q54 93 65 124L75 129 77 82Z M130 65Q146 93 135 124L125 129 123 82Z',bob:'M70 102Q54 77 65 48Q76 27 102 29Q140 29 139 75L133 112 121 105 127 69 115 50 78 65 78 105Z',curl:'M68 77Q58 68 65 57Q58 43 73 40Q76 26 90 33Q103 21 114 33Q133 27 137 43Q148 55 132 77L124 58Q111 66 100 53Q86 65 76 57Z'};
Object.assign(hair,{cropped:'M70 65L70 51Q100 25 130 51L130 65 119 53 81 53Z',long:'M68 104L62 62Q62 29 100 29Q138 29 138 62L145 127 125 124 125 65 112 49 78 61 78 124 59 127Z'});
const outfits={engineer:['#667f8b','#334c5d','#e5a952'],pilot:['#516b91','#293d5e','#75c9d9'],medic:['#c1d2d4','#637d8a','#79d1ad'],merchant:['#967452','#4e3e39','#e4c17c'],survey:['#74896b','#3e594d','#b9d88d'],civilian:['#8a738e','#493e60','#d7b6db']};
Object.assign(outfits,{security:['#53646b','#293941','#9bb9c1'],formal:['#45465d','#272839','#d8c08b']});
export const expressions=Object.freeze(['neutral','friendly','concerned','serious','surprised']);
export const accessories=Object.freeze(['none','eyewear','communicator','badge','utility-belt','tool-pouch','headwear']);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function validate(p){if(!p||!own(skins,p.skin)||!own(heads,p.head)||!own(hair,p.hair)||!own(outfits,p.outfit)||!['wide','narrow'].includes(p.eyes)||!['young','adult','older'].includes(p.age)||!['none','scar','beard','glasses','freckles'].includes(p.detail)||!/^#[0-9a-f]{6}$/i.test(p.hairColor)||!Number.isFinite(p.build)||p.build<.8||p.build>1.3)throw Error('Invalid character configuration')}
const hairDetail={short:'M77 49Q96 38 119 47',swept:'M75 48Q99 28 125 44',braids:'M65 91L73 97M64 103L73 109M127 97L135 91M127 109L135 103',bob:'M69 57Q74 39 96 35M131 49Q136 67 131 91',curl:'M76 44Q82 36 88 43M98 36Q106 29 113 40',cropped:'M78 49Q100 36 122 49',long:'M67 65Q66 91 70 115M132 65Q135 90 137 115',bald:''};
function faceDetail(d,l){return '<g data-human-face-detail="true" pointer-events="none"><path d="M68 79Q72 75 73 83M127 83Q128 75 132 79" fill="none" stroke="'+d+'" stroke-width="1.2"/><path d="M79 89Q85 85 92 89M108 89Q115 85 121 89M94 111Q100 114 106 111" fill="none" stroke="'+l+'" stroke-width="1.8" opacity=".55"/></g>'}
function face(p,id){const [s,d,l]=skins[p.skin],h=p.hairColor,ey=p.eyes==='wide'?3.7:2.3;return '<g stroke-linejoin="round"><path d="M87 108L85 139Q100 150 115 139L113 108" fill="'+d+'"/><ellipse cx="71" cy="83" rx="7" ry="11" fill="'+s+'"/><ellipse cx="129" cy="83" rx="7" ry="11" fill="'+s+'"/><path d="'+heads[p.head]+'" fill="url(#'+id+'skin)" stroke="'+d+'" stroke-width="1.4"/><path d="M77 91Q81 105 92 113L84 98Z" fill="'+d+'" opacity=".35"/>'+faceDetail(d,l)+'<path data-brows="human" d="M78 71Q85 67 94 71M106 71Q115 67 122 71" fill="none" stroke="'+h+'" stroke-width="2.7" stroke-linecap="round"/><g class="blink"><ellipse cx="86" cy="79" rx="7" ry="'+ey+'" fill="#e9e1d9"/><ellipse cx="114" cy="79" rx="7" ry="'+ey+'" fill="#e9e1d9"/><circle cx="87" cy="79" r="2.7" fill="#37484b"/><circle cx="113" cy="79" r="2.7" fill="#37484b"/><circle cx="86.3" cy="78" r=".9" fill="#fff"/><circle cx="112.3" cy="78" r=".9" fill="#fff"/></g><path d="M100 77L96 91 103 93" fill="none" stroke="'+d+'" stroke-width="1.8" stroke-linecap="round"/><path d="M90 104Q100 108 110 103" fill="none" stroke="'+d+'" stroke-width="2.4" stroke-linecap="round"/><path d="'+hair[p.hair]+'" fill="'+h+'" stroke="'+h+'" stroke-width="1.2"/>'+(p.hair==='bald'?'':'<path data-human-hair-detail="true" d="'+hairDetail[p.hair]+'" fill="none" stroke="#fff" opacity=".22" stroke-width="1.8"/>')+(p.age==='older'?'<path d="M83 61Q100 57 117 61M76 86L81 88M119 88L124 86M86 99L83 105M114 99L117 105" fill="none" stroke="'+d+'" opacity=".8" stroke-width="1.3"/>':'')+(p.detail==='beard'?'<path d="M74 94Q84 105 90 103L94 109 106 109 110 103Q116 105 126 94L120 114 100 124 80 114Z" fill="'+h+'" opacity=".85"/>':p.detail==='glasses'?'<g fill="none" stroke="#43525e" stroke-width="2"><rect x="76" y="73" width="20" height="13" rx="4"/><rect x="104" y="73" width="20" height="13" rx="4"/><path d="M96 78H104"/></g>':p.detail==='scar'?'<path d="M119 86L111 97" stroke="'+l+'" stroke-width="2"/>':p.detail==='freckles'?'<g fill="'+d+'"><circle cx="81" cy="88" r="1.3"/><circle cx="87" cy="90" r="1.2"/><circle cx="113" cy="90" r="1.2"/><circle cx="119" cy="88" r="1.3"/></g>':'')+'</g>'}
function render(p,id,portrait=false){validate(p);if(!/^[a-zA-Z0-9-]+$/.test(id))throw Error('Invalid instance ID');const [s,d,l]=skins[p.skin],[a,b,c]=outfits[p.outfit];const body='<g transform="translate(100 0) scale('+p.build+' 1) translate(-100 0)" stroke-linejoin="round"><path d="M65 218L62 283 65 350 87 350 100 255 113 350 135 350 138 283 135 218Z" fill="'+b+'" stroke="#253443" stroke-width="2"/><path d="M65 348L57 365Q57 370 86 370L88 350M135 348L143 365Q143 370 114 370L112 350" fill="#26313d"/><path d="M65 139Q44 142 39 164L30 228 45 233 65 179M135 139Q156 142 161 164L170 228 155 233 135 179" fill="'+a+'" stroke="'+b+'" stroke-width="2"/><path d="M30 228L28 245Q33 255 42 249L47 233M170 228L172 245Q167 255 158 249L153 233" fill="'+s+'" stroke="'+d+'"/><path d="M64 140L85 130 100 142 115 130 136 140 143 181 135 235Q100 244 65 235L57 181Z" fill="url(#'+id+'cloth)" stroke="'+b+'" stroke-width="2"/><path d="M85 130L100 142 115 130 120 146 100 158 80 146Z" fill="'+b+'"/><path d="M100 158V232M66 188H94M106 188H134" fill="none" stroke="'+b+'" stroke-width="2"/><path d="M65 224H135V235H65Z" fill="'+b+'"/><rect x="94" y="224" width="12" height="10" rx="2" fill="'+c+'"/><path d="M68 151H84V157H68ZM116 151H132V157H116Z" fill="'+c+'"/><path d="M69 169H87V182H69Z" fill="'+b+'"/><path d="M112 171H130" stroke="'+c+'" stroke-width="3"/><path d="M69 245L73 310M131 245L127 310" stroke="'+a+'" opacity=".35" stroke-width="3"/></g>';return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+p.name+'" viewBox="'+(portrait?'45 22 110 132':'0 15 200 365')+'"><defs><linearGradient id="'+id+'skin" x1="0" x2="1" y1="0" y2=".7"><stop stop-color="'+l+'"/><stop offset=".5" stop-color="'+s+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><linearGradient id="'+id+'cloth"><stop stop-color="'+b+'"/><stop offset=".45" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+body+face(p,id)+'</svg>'}
const alienSpecies={
Velari:{colors:[['#81b5ad','#396e70','#b8ded0'],['#a1b8c9','#526b91','#d0e2ec'],['#b7a58c','#766b65','#e4d1ae']],names:['Saren','Ilyra','Neris']},
Draketh:{colors:[['#b39a80','#705747','#e0c5a0'],['#8f9b9d','#4b6069','#c2cfd0'],['#a47768','#65443f','#d7a694']],names:['Darek','Vosha','Korrin']},
Sethari:{colors:[['#a9aeb7','#515e75','#e2e6ed'],['#bd8c60','#79533d','#e9c69a'],['#719c9c','#365d68','#acd1ca']],names:['Aven','Tessa','Rilak']},
Tavren:{colors:[['#a78d72','#685344','#d8c1a3'],['#8a909a','#4b5263','#c5cbd1'],['#c1a58d','#795c4d','#ead4ba']],names:['Tovin','Mella','Ruvan']}
};
const extraColors={
Velari:[['#78958b','#405e58','#b6cbb4'],['#b2a1c3','#675a83','#ded0ec'],['#699da9','#355d71','#a7d6df']],
Draketh:[['#88715e','#4e4035','#c2a78b'],['#b4aa91','#72654e','#e0d3b3'],['#777e91','#414b60','#b4bdd0']],
Sethari:[['#ddd0b7','#8c7964','#f6e9d0'],['#786f91','#443e62','#bcb3d5'],['#9e776e','#63463f','#dbb5a5']],
Tavren:[['#5f5148','#382e2a','#a68c76'],['#c7bdb0','#81746a','#eee4d8'],['#a76e50','#694432','#e3ae84']]
};
for(const [key,colors] of Object.entries(extraColors))alienSpecies[key].colors.push(...colors);
const markings={
Velari:{speckled:'M99 58h2m-7 5h2m48-5h2m3 5h2',striped:'M94 53Q104 59 109 64M146 53Q136 59 131 64',crest:'M120 39L115 53 120 61 125 53Z'},
Draketh:{speckled:'M96 51h2m7-3h2m26 0h2m7 3h2',striped:'M94 43L100 55M146 43L140 55',crest:'M113 36L120 29 127 36 120 55Z'},
Sethari:{speckled:'M99 55h2m-5 7h2m40-7h2m3 7h2',striped:'M92 54L106 61M148 54L134 61',crest:'M114 44L120 30 126 44 120 57Z'},
Tavren:{speckled:'M96 60h2m-5 5h2m46-5h2m3 5h2',striped:'M95 52L108 62M145 52L132 62',crest:'M112 42L120 37 128 42 120 61Z'}
};
function alienRender(p,id,portrait=false){
if(!own(alienSpecies,p.species)||!Number.isInteger(p.variant)||p.variant<0||p.variant>2||!own(outfits,p.outfit)||!/^[a-zA-Z0-9-]+$/.test(id))throw Error('Invalid alien configuration');
if(p.color!==undefined&&(!Number.isInteger(p.color)||p.color<0||p.color>5))throw Error('Invalid coloration');const [s,d,l]=alienSpecies[p.species].colors[p.color??p.variant],[a,b,c]=outfits[p.outfit],v=p.variant;
const skin='url(#'+id+'skin)',cloth='url(#'+id+'cloth)';
const path=(d,f,stroke='none',w=1.5)=>'<path d="'+d+'" fill="'+f+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
const ellipse=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/>';
const eye=(x,y,rx=7,ry=4)=>ellipse(x,y,rx,ry,'#e6eee4')+ellipse(x+1,y,rx*.38,ry*.8,'#263c42');
const eyes=(x1,x2,y,rx,ry)=>'<g class="blink">'+eye(x1,y,rx,ry)+eye(x2,y,rx,ry)+'</g>';
let body='',head='',view='0 0 240 390',pv='58 20 124 145';
if(p.species==='Velari'){
body=path('M93 218L88 293 91 355 108 355 120 252 132 355 149 355 152 293 147 218Z',b,d)+path('M91 350L80 368 109 368 110 352M149 350L160 368 131 368 130 352',d)+path('M92 131Q72 135 67 164L55 237 66 245 90 172M148 131Q168 135 173 164L185 237 174 245 150 172',cloth,b)+path('M55 237L49 253 54 260 60 252 64 262 70 246M185 237L191 253 186 260 180 252 176 262 170 246',skin,d)+path('M91 133L106 121 120 136 134 121 149 133 151 174 143 234 97 234 89 174Z',cloth,b)+path('M106 121L120 136 134 121 139 139 120 154 101 139Z',b)+path('M120 154V228M98 206H142','none',b,2)+path('M99 150H112V156H99M128 150H141V156H128',c);
head=path('M108 103L106 132 120 145 134 132 132 103',skin,d)+path('M89 59L70 48 78 83 90 92M151 59L170 48 162 83 150 92',skin,d)+path(v===1?'M91 45Q120 21 149 45L154 75Q148 111 120 123Q92 111 86 75Z':'M96 40Q120 24 144 40Q159 59 151 87L137 114 120 125 103 114 89 87Q81 59 96 40Z',skin,d)+path('M99 47Q120 34 141 47L120 57Z',l)+eyes(103,137,72,9,5)+path('M120 75L115 88 122 90M109 101Q120 105 131 101','none',d,2)+path('M91 87L99 90M91 94L101 97M149 87L141 90M149 94L139 97','none',d,2)+(v===2?ellipse(120,49,4,7,d):'');
}else if(p.species==='Draketh'){
body=path('M80 222L73 288 78 350 104 350 120 263 136 350 162 350 167 288 160 222Z',b,d)+path('M78 347L65 368H105L105 350M162 347L175 368H135L135 350',d);
for(const [side,flip] of [[0,false],[1,true]]){body+='<g transform="'+(flip?'translate(240 0) scale(-1 1)':'translate(0 0)')+'">'+path('M83 161Q55 157 43 181L22 239 39 249 67 205 89 192Z',cloth,b)+path('M22 239L17 257Q24 271 36 262L42 249',skin,d)+path('M82 128Q48 122 34 150L15 195 34 205 58 166 87 161Z',cloth,b)+path('M15 195L10 215Q18 228 30 219L37 205',skin,d)+'</g>'}
body+=path('M79 131L99 119 120 132 141 119 161 131 171 174 159 239H81L69 174Z',cloth,b)+path('M99 119L120 132 141 119 147 143 120 155 93 143Z',b)+path('M86 162H112V185H86ZM128 162H154V185H128Z',b)+path('M120 155V230M83 221H157','none',b,3)+path('M90 168H107V173H90M133 168H150V173H133',c);
head=path('M99 102L96 129H144L141 102',skin,d)+path(v===1?'M79 52L96 35H144L161 52 157 97 142 119H98L83 97Z':'M80 49L100 31H140L160 49 165 81 151 113 120 125 89 113 75 81Z',skin,d)+path('M82 62L101 48 120 56 139 48 158 62 150 71 120 66 90 71Z',d)+eyes(100,140,76,8,4)+path('M110 79L104 94 120 98 136 94 130 79',l,d)+path('M99 107L120 110 141 107','none',d,3)+(v===2?path('M143 81L134 100','none',l,3):path('M103 37L108 48M120 33V49M137 37L132 48','none',d,2));
}else if(p.species==='Sethari'){
body=path('M94 218L88 279 99 306 86 350 99 355 118 307 120 251 122 307 141 355 154 350 141 306 152 279 146 218Z',b,d)+path('M86 350L74 365 86 369 94 360 101 369 108 365 99 353M154 350L166 365 154 369 146 360 139 369 132 365 141 353',d)+path('M95 132Q70 130 55 153L39 220 54 238 65 219 72 230 95 174M145 132Q170 130 185 153L201 220 186 238 175 219 168 230 145 174',skin,d)+path('M61 166L49 208M70 175L60 219M179 166L191 208M170 175L180 219','none',d,2)+path('M94 132L106 121 120 134 134 121 146 132 153 181 144 239H96L87 181Z',cloth,b)+path('M106 121L120 134 134 121 141 143 120 158 99 143Z',b)+path('M120 158V232M99 188H141','none',b,2)+path('M99 155H112V161H99M128 155H141V161H128',c);
head=path('M107 101L104 132 120 144 136 132 133 101',skin,d)+path(v===0?'M88 63L81 44 103 49 112 20 125 43 146 28 143 49 159 63 153 95 137 119 120 126 103 119 87 95Z':v===1?'M86 62L94 43 110 38 120 21 130 38 146 43 154 62 151 95 135 120H105L89 95Z':'M86 64L76 49 99 48 120 28 141 48 164 49 154 64 151 96 136 120H104L89 96Z',skin,d)+path('M92 61Q105 49 115 64L120 79 125 64Q135 49 148 61L143 86 120 96 97 86Z',l)+eyes(103,137,72,8,5)+path('M120 77L105 91 120 109 135 91Z','#c9a36c','#826344',2)+path('M105 91H135','none','#826344',1.5)+path('M91 94L104 108M149 94L136 108','none',d,2);
}else{
body=path('M82 222L78 290 83 350 106 350 120 259 134 350 157 350 162 290 158 222Z',b,d)+path('M83 345L70 365Q82 373 107 368L108 350M157 345L170 365Q158 373 133 368L132 350',skin,d)+path('M86 135Q61 132 49 162L32 245 49 253 76 184M154 135Q179 132 191 162L208 245 191 253 164 184',cloth,b)+path('M32 245L28 265Q38 278 49 265L52 250M208 245L212 265Q202 278 191 265L188 250',skin,d)+path('M84 135L105 120 120 135 135 120 156 135 166 181 156 235H84L74 181Z',cloth,b)+path('M105 120L120 135 135 120 141 144 120 155 99 144Z',b)+path('M120 155V230M86 220H154','none',b,3)+path('M91 166H110V184H91ZM130 166H149V184H130Z',b)+path('M94 170H107V175H94M133 170H146V175H133',c);
head=path('M104 101L102 132 120 145 138 132 136 101',skin,d)+path(v===1?'M89 63Q61 26 85 28L110 48M151 63Q179 26 155 28L130 48':'M89 63L77 25 108 45M151 63L163 25 132 45',skin,d)+path('M87 51Q120 27 153 51L162 83 150 108 120 126 90 108 78 83Z',skin,d)+path('M85 82L94 94 89 102 105 111 120 123 135 111 151 102 146 94 155 82 135 90 120 84 105 90Z',l)+eyes(101,139,73,8,5)+path('M109 91Q120 86 131 91L120 101Z',d)+path('M120 101V108M108 109Q120 115 132 109','none',d,2)+(v===2?path('M105 44L120 61 135 44Z',d):path('M87 86L96 89M153 86L144 89','none',d,2));
}
if(p.marking!==undefined&&p.marking!=='none'){
 if(!own(markings[p.species],p.marking))throw Error('Invalid marking');
 head+=path(markings[p.species][p.marking],p.marking==='crest'?l:'none',d,2.8);
}
return '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+p.name+' '+p.species+'" viewBox="'+(portrait?pv:view)+'"><defs><linearGradient id="'+id+'skin" x1="0" x2="1" y1="0" y2=".7"><stop stop-color="'+l+'"/><stop offset=".5" stop-color="'+s+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><linearGradient id="'+id+'cloth"><stop stop-color="'+b+'"/><stop offset=".45" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>'+body+head+'</svg>';
}
const humanSamples=[
{id:'h01',name:'Mara',role:'Engineer',skin:'olive',head:'square',hair:'short',hairColor:'#302c29',build:1.12,eyes:'wide',age:'adult',detail:'scar',outfit:'engineer'},
{id:'h02',name:'Jonas',role:'Pilot',skin:'fair',head:'long',hair:'swept',hairColor:'#79503a',build:.91,eyes:'narrow',age:'adult',detail:'beard',outfit:'pilot'},
{id:'h03',name:'Amara',role:'Physician',skin:'deep',head:'oval',hair:'braids',hairColor:'#29232a',build:.94,eyes:'wide',age:'adult',detail:'none',outfit:'medic'},
{id:'h04',name:'Elias',role:'Merchant',skin:'warm',head:'round',hair:'bald',hairColor:'#aab0ad',build:1.2,eyes:'narrow',age:'older',detail:'beard',outfit:'merchant'},
{id:'h05',name:'Lin',role:'Surveyor',skin:'olive',head:'round',hair:'bob',hairColor:'#242b31',build:.87,eyes:'narrow',age:'young',detail:'none',outfit:'survey'},
{id:'h06',name:'Nadia',role:'Passenger',skin:'fair',head:'oval',hair:'swept',hairColor:'#b7b6ad',build:1.03,eyes:'wide',age:'older',detail:'glasses',outfit:'civilian'},
{id:'h07',name:'Darius',role:'Technician',skin:'deep',head:'square',hair:'curl',hairColor:'#24252a',build:1.15,eyes:'wide',age:'young',detail:'none',outfit:'engineer'},
{id:'h08',name:'Sofia',role:'Courier',skin:'warm',head:'long',hair:'curl',hairColor:'#7a3829',build:.96,eyes:'wide',age:'adult',detail:'freckles',outfit:'pilot'}];

export const species=['Human','Velari','Draketh','Sethari','Tavren'];
export function chooseAppearance(s,pick){
 if(!species.includes(s))throw Error('Invalid species');
 if(s==='Human')return {species:s,skin:pick(Object.keys(skins)),head:pick(Object.keys(heads)),hair:pick(Object.keys(hair)),hairColor:pick(['#302c29','#79503a','#29232a','#aab0ad','#7a3829']),build:pick([.87,.94,1,1.12,1.2]),eyes:pick(['wide','narrow']),age:pick(['young','adult','older']),detail:pick(['none','scar','beard','freckles'])};
 return {species:s,variant:pick([0,1,2]),color:pick([0,1,2,3,4,5]),shape:pick([1,.89,1.08,.96]),marking:pick(['none','speckled','striped','crest'])};
}
export const wardrobe=Object.freeze(Object.keys(outfits));
export const baselineSamples=Object.freeze([...humanSamples.slice(0,4).map((p,i)=>({...p,id:'human-'+(i+1),name:'Human '+(i+1),species:'Human'})),...species.slice(1).flatMap((s,j)=>Array.from({length:4},(_,i)=>({id:s.toLowerCase()+'-'+(i+1),name:s+' '+(i+1),species:s,variant:i%3,color:(i===3?1:i),outfit:wardrobe[(i+j)%wardrobe.length],shape:i===3?.89:1})))].map(Object.freeze));
const extraHumans=[...humanSamples.slice(4),...Array.from({length:4},(_,i)=>({...humanSamples[i],skin:['umber','rose','bronze','fair'][i],head:['angular','broad','angular','broad'][i],hair:['cropped','long','long','cropped'][i],detail:['freckles','none','glasses','scar'][i]}))].map((p,i)=>({...p,id:'human-'+(i+5),name:'Human '+(i+5),species:'Human'}));
export const samples=Object.freeze([...baselineSamples,...extraHumans,...species.slice(1).flatMap((s,j)=>Array.from({length:8},(_,i)=>({id:s.toLowerCase()+'-'+(i+5),name:s+' '+(i+5),species:s,variant:i%3,color:(i+3)%6,outfit:wardrobe[(i+j)%wardrobe.length],shape:[1,.89,1.08,.96][i%4],marking:['speckled','striped','crest','none'][Math.floor(i/2)]})))].map(Object.freeze));
// Temporary expression state. Coordinates match the established species face anchors.
const faceAnchors={Human:[100,79,104,14],Velari:[120,72,101,17],Draketh:[120,76,107,20],Sethari:[120,72,91,17],Tavren:[120,73,109,19]};
function express(svg,p){
 const e=p.expression??'neutral';if(!expressions.includes(e))throw Error('Invalid expression');
 if(e==='neutral')return svg;
 const [x,y,m,w]=faceAnchors[p.species];
 const eyeScale={friendly:.72,concerned:1.05,serious:.65,surprised:1.35}[e];
 // Nested eye transform preserves the existing blink animation.
 svg=svg.replace(/<g class="blink">([\s\S]*?)<\/g>/,(_,eyes)=>'<g class="blink"><g transform="translate(0 '+y+') scale(1 '+eyeScale+') translate(0 '+(-y)+')">'+eyes+'</g></g>');
 const mouth={
 Human:'M90 104Q100 108 110 103',Velari:'M120 75L115 88 122 90M109 101Q120 105 131 101',Draketh:'M99 107L120 110 141 107',Sethari:'M105 91H135',Tavren:'M120 101V108M108 109Q120 115 132 109'
 }[p.species];
 const width=p.species==='Draketh'?21:p.species==='Sethari'?15:11;
 const left=x-width,right=x+width;
 const curve=e==='friendly'?m+7:e==='concerned'?m-5:e==='serious'?m:m+5;
 let d='M'+left+' '+m+'Q'+x+' '+curve+' '+right+' '+m;
 if(e==='surprised')d=p.species==='Sethari'?'M105 91Q120 97 135 91':'M'+(x-4)+' '+m+'Q'+x+' '+(m-6)+' '+(x+4)+' '+m+'Q'+x+' '+(m+9)+' '+(x-4)+' '+m+'Z';
 if(p.species==='Velari')d='M120 75L115 88 122 90'+d;
 if(p.species==='Tavren')d='M120 101V108'+d;
 svg=svg.replace('d="'+mouth+'"','d="'+d+'"');
 // Brows are localized and do not change the head silhouette.
 const tilt=e==='concerned'?-4:e==='serious'?4:0, lift=e==='surprised'?5:0;
 const brow='M'+(x-w-7)+' '+(y-9-lift-tilt)+'Q'+(x-w)+' '+(y-13-lift)+' '+(x-w+7)+' '+(y-9-lift+tilt)+'M'+(x+w-7)+' '+(y-9-lift+tilt)+'Q'+(x+w)+' '+(y-13-lift)+' '+(x+w+7)+' '+(y-9-lift-tilt);
 if(p.species==='Human')return svg.replace(/(<path data-brows="human" d=")[^"]+(")/,(_,a,b)=>a+brow+b);
 return svg.slice(0,-6)+'<g data-expression="'+e+'"><path d="'+brow+'" fill="none" stroke="#35434a" stroke-width="2" stroke-linecap="round"/></g></svg>';
}
export function renderCharacter(p,id,portrait=false){
 if(!p||!species.includes(p.species)||!/^[-a-zA-Z0-9]+$/.test(id))throw Error('Invalid character');
 if(p.shape!==undefined&&![1,.89,1.08,.96].includes(p.shape))throw Error('Invalid shape');
 if(p.motion!==undefined&&typeof p.motion!=='boolean')throw Error('Invalid motion');
 if(p.accessory!==undefined&&!accessories.includes(p.accessory))throw Error('Invalid accessory');
 p={...p,name:String(p.name??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]))};
 let svg=p.species==='Human'?render(p,id,portrait):alienRender(p,id,portrait);
 svg=express(svg,p);
 const extra=garment(p,outfits[p.outfit])+accessory(p);
 svg=svg.slice(0,-6)+extra+'</svg>';
 if(p.shape!==undefined&&p.shape!==1){const at=svg.indexOf('</defs>')+7;svg=svg.slice(0,at)+'<g transform="translate(120 0) scale('+p.shape+' 1) translate(-120 0)">'+svg.slice(at,-6)+'</g></svg>';}
 return svg.replace('<svg ','<svg data-motion="'+(p.motion===true?'active':'still')+'" ');
}
