const station=(()=>{
const  own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const metal='url(#@-metal)',dark='url(#@-dark)',glass='url(#@-glass)',accent='var(--accent)';
const rect=(x,y,w,h,r=3,f=metal)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="#263747" stroke-width="1.5"/>';
const path=(d,f=metal)=>'<path d="'+d+'" fill="'+f+'" stroke="#263747" stroke-width="1.5" stroke-linejoin="round"/>';
const circle=(x,y,r,f=metal)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="#263747" stroke-width="1.5"/>';
const line=(d,w=5,c='#8298a8')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const group=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
const windows=(x,y,n,step=9)=>Array.from({length:n},(_,i)=>rect(x+i*step,y,5,4,1,glass)).join('');
const ribs=(x,y,n,step=10)=>Array.from({length:n},(_,i)=>line('M'+(x+i*step)+' '+y+'v12',1.5,'#455a6c')).join('');
const ring=(r,w)=>'<circle r="'+r+'" fill="none" stroke="#263747" stroke-width="'+(w+4)+'"/><circle r="'+r+'" fill="none" stroke="'+metal+'" stroke-width="'+w+'"/><circle r="'+r+'" fill="none" stroke="'+accent+'" stroke-width="2" stroke-dasharray="7 13"/><circle r="'+(r-w*.32)+'" fill="none" stroke="#d9e5ec" stroke-width="1" opacity=".55"/>';
const pod=(x,y)=>group(x,y,rect(-23,-13,46,26,8)+line('M-19 0H19',1,'#526779')+rect(-17,-9,34,8,3,dark)+windows(-14,3,4,8)+line('M-18 -12h36',2,'#c5d4df'));
const core={
spindle:path('M-24 -55 -12 -68H12L24 -55 29 35 15 53H-15L-29 35Z')+rect(-17,-44,34,76,6,dark)+windows(-13,-27,4,8)+windows(-13,12,4,8)+rect(-30,-5,60,15,3),
hub:circle(0,0,39)+circle(0,0,29,dark)+path('M-18 -26H18L29 -10V10L18 26H-18L-29 10V-10Z')+circle(0,0,12,glass)+windows(-13,17,4,8),
truss:rect(-45,-19,90,38,4,dark)+line('M-42 -16 42 16M-42 16 42 -16',4)+rect(-23,-30,46,60,5)+rect(-15,-22,30,44,3,dark)+windows(-12,-12,3,9),
citadel:path('M-42 -29 -25 -47H25L42 -29V29L25 47H-25L-42 29Z')+path('M-30 -22 -17 -35H17L30 -22V22L17 35H-17L-30 22Z',dark)+rect(-15,-19,30,38,5,glass)+line('M-28 0h56',3)
};
const habitation={
pods:line('M-85 0H85',12)+pod(-65,0)+pod(65,0),
ring:line('M-70 0H70M0 -70V70',9)+ring(69,17),
twin:line('M-65 -32 65 32M-65 32 65 -32',8)+pod(-62,-30)+pod(62,30)+pod(-62,30)+pod(62,-30),
stack:line('M-62 0H62',9)+group(-58,0,rect(-18,-39,36,78,9)+windows(-13,-25,3,9)+windows(-13,0,3,9)+windows(-13,24,3,9))+group(58,0,rect(-18,-39,36,78,9)+windows(-13,-25,3,9)+windows(-13,0,3,9)+windows(-13,24,3,9))
};
const docking={
arms:line('M-30 25 -94 65M30 25 94 65',9)+group(-94,65,rect(-20,-9,40,18,3)+rect(-14,-5,28,10,2,dark))+group(94,65,rect(-20,-9,40,18,3)+rect(-14,-5,28,10,2,dark)),
terminal:line('M0 25V72',12)+rect(-65,62,130,26,5)+rect(-56,68,112,13,2,dark)+ribs(-49,68,10)+windows(-50,59,12,9),
gantry:line('M-48 28V79H48V28',7)+line('M-48 50H48M-48 79 48 50M48 79 -48 50',2)+rect(-58,73,20,16)+rect(38,73,20,16),
pier:line('M0 30V86',10)+rect(-23,57,46,31,4)+rect(-15,64,30,16,2,dark)+windows(-13,84,3,9)
};
const facility={
cargo:group(-91,-55,rect(-23,-17,46,34)+rect(-19,-13,17,26,2,'#9b8059')+rect(2,-13,17,26,2,'#668b91')+ribs(-15,-9,4,9))+group(91,-55,rect(-23,-17,46,34)+rect(-18,-12,36,24,2,dark)+ribs(-14,-7,4,9)),
refinery:group(-90,-55,rect(-24,-19,48,38,5,dark)+rect(-19,-25,16,45,8)+rect(3,-25,16,45,8)+line('M-11 -20V-30H11V-20',3))+group(90,-55,rect(-23,-19,46,38)+circle(-10,0,11)+circle(12,0,9)+line('M-10 0H12',3,accent)),
science:group(-91,-55,line('M0 14V-7',5)+path('M-25 -20Q0 13 25 -20Q0 -7 -25 -20Z')+line('M0 -4V-27',2)+circle(0,-27,3,accent))+group(91,-55,circle(0,0,23,dark)+'<g class="spin">'+line('M-19 0H19M0 -19V19',3)+circle(0,0,6,glass)+'</g>'),
repair:group(-90,-55,rect(-24,-22,48,44,4,dark)+line('M-20 18V-18H20V18',5)+line('M-20 -18 20 18M20 -18 -20 18',2)+rect(-10,-7,20,14,2,glass))+group(90,-55,rect(-22,-19,44,38)+line('M-15 10V-12H14V3',5)+circle(14,3,5,accent)),
utility:group(-91,-55,pod(0,0))+group(91,-55,rect(-19,-17,38,34,8)+circle(0,0,11,glass)),
civic:group(-90,-55,circle(0,0,25)+circle(0,0,19,glass)+line('M-17 0H17M0 -17V17',2))+group(90,-55,circle(0,0,25)+circle(0,0,19,glass)+line('M-17 0H17M0 -17V17',2))
};
const solar=(x,y)=>group(x,y,rect(-32,-11,64,22,2,'#284c75')+Array.from({length:7},(_,i)=>line('M'+(-24+i*8)+' -10v20',1,'#7196b6')).join('')+line('M-31 0h62',1,'#7196b6'));
const power={
solar:line('M-115 0H115M-115 -34V34M115 -34V34',5)+solar(-115,-34)+solar(115,-34)+solar(-115,34)+solar(115,34),
reactor:line('M-110 0H110',8)+group(-111,0,circle(0,0,18,dark)+ring(11,6)+circle(0,0,5,accent))+group(111,0,circle(0,0,18,dark)+ring(11,6)+circle(0,0,5,accent)),
radiator:line('M-118 0H118',7)+group(-117,0,rect(-13,-37,26,74,3,dark)+Array.from({length:7},(_,i)=>line('M-10 '+(-29+i*10)+'h20',3,'#a0aab2')).join(''))+group(117,0,rect(-13,-37,26,74,3,dark)+Array.from({length:7},(_,i)=>line('M-10 '+(-29+i*10)+'h20',3,'#a0aab2')).join(''))
};
const palettes={amber:['#d4c4a2','#7e7464','#ffd083'],teal:['#b5d0d1','#557e85','#79f0d5'],blue:['#c5d7e7','#58728d','#85caff'],rust:['#d1b4a0','#815f55','#ffab80'],green:['#c1cfb4','#647b61','#b9f38e'],silver:['#e0e5e9','#7c8b9b','#c5eaff']};
const parts={core,habitation,docking,facility,power,palette:palettes},keys=Object.keys(parts);
const rows=[['Commercial station','hub','twin','terminal','cargo','solar','amber'],['Industrial station','truss','pods','arms','refinery','radiator','rust'],['Research station','spindle','stack','pier','science','solar','blue'],['Engineering station','truss','twin','gantry','repair','reactor','silver'],['Frontier outpost','spindle','pods','pier','utility','solar','green'],['Residential station','citadel','ring','terminal','civic','reactor','teal']];
const configs=rows.map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i+1]])));
function render(c,id){if(!keys.every(k=>own(parts[k],c[k])))throw Error('Unknown component');if(!/^[a-zA-Z][a-zA-Z0-9-]*$/.test(id))throw Error('Invalid instance');const [light,shade,a]=palettes[c.palette];const defs='<defs><linearGradient id="@-metal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="'+light+'"/><stop offset=".45" stop-color="'+shade+'"/><stop offset=".7" stop-color="'+light+'"/><stop offset="1" stop-color="'+shade+'"/></linearGradient><linearGradient id="@-dark" x2="0" y2="1"><stop stop-color="#526779"/><stop offset="1" stop-color="#202f40"/></linearGradient><linearGradient id="@-glass" x2="0" y2="1"><stop stop-color="#d4f6ff"/><stop offset="1" stop-color="#377b99"/></linearGradient></defs>';
const struts=line('M-91 -55 -25 -15M91 -55 25 -15',6);const lamps='<g class="beacon">'+circle(-94,65,3,a)+circle(94,65,3,a)+'</g>';
return ('<svg viewBox="0 0 340 230" role="img" aria-label="Orbital station" style="--accent:'+a+'">'+defs+'<g transform="translate(170 112)">'+power[c.power]+struts+habitation[c.habitation]+docking[c.docking]+facility[c.facility]+core[c.core]+stationDetail(c)+lamps+'</g></svg>').replaceAll('@',id)}

function stationDetail(c){const d={spindle:'M-20 -52H20M-24 29H24',hub:'M-24 -29L-16 -34H16L24 -29M-26 25L-16 32H16L26 25',truss:'M-20 -27H20M-20 26H20',citadel:'M-24 -43H24M-24 43H24'};return '<g data-structure-detail="station" pointer-events="none">'+line(d[c.core],2,'#d0dce4')+ (c.docking==='terminal'?line('M-58 83H58',2,'#b4c6cf'):c.docking==='pier'?line('M-19 60H19',2,'#b4c6cf'):c.docking==='arms'?line('M-110 59H-78M78 59H110',2,'#b4c6cf'):line('M-45 75H45',2,'#b4c6cf'))+'</g>'}
return {render,configs,parts,keys,rows}})(),facility=(()=>{
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const poly=(p,f,s='#263747')=>'<polygon points="'+p+'" fill="'+f+'" stroke="'+s+'" stroke-width="1" stroke-linejoin="round"/>';
const rect=(x,y,w,h,f,r=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="#263747" stroke-width=".8"/>';
const line=(d,c='#aebdca',w=2,extra='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+extra+'/>';
const ellipse=(x,y,rx,ry,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="#263747" stroke-width=".8"/>';
const group=(x,y,s)=>'<g transform="translate('+x+' '+y+')">'+s+'</g>';
const roofPaint='url(#@-roof)',front='url(#@-front)',side='url(#@-side)',glass='url(#@-glass)',accent='var(--accent)';
function box(x,y,w,d,h){const a=d*.65,b=d*.38;return poly([[x,y-h],[x+a,y-h-b],[x+w+a,y-h-b],[x+w,y-h]].map(p=>p.join(',')).join(' '),roofPaint)+poly([[x,y-h],[x+w,y-h],[x+w,y],[x,y]].map(p=>p.join(',')).join(' '),front)+poly([[x+w,y-h],[x+w+a,y-h-b],[x+w+a,y-b],[x+w,y]].map(p=>p.join(',')).join(' '),side)+line('M'+(x+2)+' '+(y-h+2)+'h'+(w-4),'#d7e0df',.9)+line('M'+(x+2)+' '+(y-3)+'h'+(w-4),'#283b46',1.3)+line('M'+(x+w+2)+' '+(y-h+1)+'l'+(a-4)+' '+(-b+2),'#a8b9bc',.8)}
const windows=(x,y,n,step=10)=>Array.from({length:n},(_,i)=>rect(x+i*step-1,y-1,9,8,'#344957')+rect(x+i*step,y,7,6,glass)+line('M'+(x+i*step+1)+' '+(y+1)+'h5','#d4f0f4',.6)).join('');
const tank=(x,y,w,h)=>rect(x,y-h,w,h,front,w/2)+ellipse(x+w/2,y-h,w/2,w*.23,roofPaint)+line('M'+(x+3)+' '+(y-h/2)+'h'+(w-6),accent,1.5);
const pad=(x,y)=>poly(x+','+y+' '+(x+18)+','+(y-12)+' '+(x+62)+','+(y-12)+' '+(x+44)+','+y,'#435969')+line('M'+(x+18)+' '+(y-4)+'h20',accent,2,'stroke-dasharray="4 3"');
const bodies={
hall:box(38,99,78,36,36),tower:box(48,99,48,34,64)+box(40,99,65,37,16),hangar:box(29,99,88,44,44),terrace:box(33,99,82,42,24)+box(47,75,54,30,26),dome:box(38,99,78,36,20)+'<path d="M42 79Q48 18 84 28Q119 29 125 79Z" fill="'+glass+'" stroke="#526d80" stroke-width="2"/>'+line('M83 29Q61 49 61 79M83 29Q106 49 106 79','#9cbccc',1.5)
};
const roofs={
plain:'',ridge:poly('50,51 76,38 115,38 132,51 106,57 50,57',roofPaint),solar:poly('64,53 78,45 116,45 103,53','#294e77')+line('M76 49h34M83 45l-12 8M96 45l-12 8','#8ab6d3',1),vent:box(77,54,18,13,10)+line('M81 47h10','#405668',2)
};
// Roof fittings are positioned by body-specific anchors, not fixed world coordinates.
const roofY={hall:0,tower:-28,hangar:-8,terrace:-14,dome:0};
const facades={strip:windows(52,87,5,10),portholes:windows(52,86,4,13),shutters:rect(52,83,48,10,'#344657')+Array.from({length:5},(_,i)=>line('M'+(59+i*8)+' 84v8','#8195a4',1)).join(''),panels:rect(52,82,18,11,glass)+rect(78,82,18,11,glass)};
const entries={door:rect(76,91,13,8,'#263747'),airlock:rect(71,88,22,11,'#344657',3)+line('M82 90v8',accent,1),bay:rect(60,79,36,20,'#202f40',2)+line('M64 83h28M64 87h28M64 91h28','#8298a8',1.5),canopy:rect(72,90,20,9,'#344657')+poly('66,88 74,83 100,83 92,88',roofPaint)};
const equipment={
landing:pad(4,113)+line('M18 101h24',accent,2,'stroke-dasharray="5 4" class="flow"')+box(136,94,17,13,27)+ellipse(148,66,9,4,glass),
commerce:box(6,105,23,16,15)+box(15,87,18,12,12)+rect(8,96,17,5,'#b49b6d')+rect(139,83,18,11,glass),
refinery:tank(9,103,19,46)+tank(139,94,18,57)+line('M19 57V46H38M148 37V29H125',accent,2,'stroke-dasharray="5 3" class="flow"'),
mining:line('M8 105V43H35V105M8 43l27 24L8 85l27 20','#aebdca',3)+line('M21 45v31',accent,2)+'<g class="drill">'+poly('15,70 27,70 24,92 21,99 18,92',roofPaint)+'</g>',
research:line('M145 92V46',front,5)+group(145,43,poly('-19,-10 0,6 19,-10 12,4 0,12 -12,4',roofPaint)+line('M0 6V-15',accent,2)+ellipse(0,-15,3,3,accent)),
medical:box(8,105,24,18,18)+rect(14,91,12,10,glass)+line('M20 92v8M16 96h8','#d6f2f2',2)+rect(140,78,17,16,glass)+line('M148 80v12M142 86h12','#e4f7f7',2),
agriculture:box(7,106,27,25,9)+poly('7,97 23,81 50,81 34,97','#587e63')+line('M13 94l16 -10M21 94l16 -10M29 94l16 -10','#b4d891',2)+tank(140,94,17,28),
engineering:line('M12 104V43H35M12 43l23 16','#aebdca',4)+line('M30 43v30',accent,2)+'<g class="drill">'+line('M25 73h10v6h-10Z','#d4b779',3)+'</g>'+box(137,96,19,18,14),
residential:box(7,105,27,20,34)+windows(11,77,2)+windows(11,88,2)+box(137,96,19,17,27)+windows(140,75,2,8),
power:line('M146 97V44',front,5)+group(146,44,'<g class="rotor">'+poly('-3,-3 -5,-26 3,-27 4,-4',roofPaint)+poly('3,-2 25,7 22,14 2,5',roofPaint)+poly('-2,3 -20,19 -25,12 -5,-2',roofPaint)+'</g>'+ellipse(0,0,4,4,accent))+tank(9,105,19,25),
comms:line('M146 95V20M137 95l9 -75 9 75','#aebdca',2)+line('M135 40h22M138 56h16M141 72h10',accent,2)+'<g class="beacon">'+ellipse(146,19,3,3,accent)+'</g>',
frontier:box(7,105,26,20,17)+windows(11,93,2)+tank(140,96,17,22)+pad(92,113)
};
const palettes={sand:['#c9bda3','#8e826c','#5e584d','#ffce85'],steel:['#c6d6df','#718b9d','#465b70','#8be3ff'],green:['#c4d2b4','#78917b','#4c675c','#b9ef9b'],rust:['#d2b3a0','#a07865','#664c45','#ffc28c'],teal:['#b6d2d1','#648e92','#42666d','#85f0d7'],white:['#e0e7e9','#9aadb8','#627886','#bdeaff']};
const parts={body:bodies,roof:roofs,facade:facades,entry:entries,equipment,palette:palettes},keys=Object.keys(parts);
const rows=[['Landing terminal','hangar','solar','strip','bay','landing','steel'],['Commercial center','terrace','plain','panels','canopy','commerce','sand'],['Industrial refinery','hall','vent','shutters','airlock','refinery','rust'],['Mining facility','hangar','plain','shutters','bay','mining','rust'],['Research laboratory','tower','solar','portholes','airlock','research','teal'],['Medical center','terrace','plain','panels','canopy','medical','white'],['Agricultural complex','dome','plain','strip','airlock','agriculture','green'],['Engineering workshop','hangar','vent','shutters','bay','engineering','steel'],['Residential complex','tower','ridge','strip','door','residential','sand'],['Power generation plant','hall','solar','shutters','airlock','power','green'],['Communications center','tower','vent','portholes','door','comms','teal'],['Frontier settlement','hall','ridge','strip','door','frontier','sand']];
const configs=rows.map(r=>Object.fromEntries(keys.map((k,i)=>[k,r[i+1]])));
function render(c,id){if(!keys.every(k=>own(parts[k],c[k]))||!/^[a-z][a-z0-9-]*$/i.test(id))throw Error('Invalid configuration');const [a,b,d,e]=palettes[c.palette];const defs='<defs><linearGradient id="@-front" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset=".2" stop-color="'+b+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><linearGradient id="@-side" x2="1" y2="1"><stop stop-color="'+b+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient><linearGradient id="@-roof" x2="0" y2="1"><stop stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient><linearGradient id="@-glass" x2="0" y2="1"><stop stop-color="#bfe8f3"/><stop offset="1" stop-color="#38677e"/></linearGradient></defs>';const base=ellipse(87,113,82,9,'#172634')+poly('4,106 33,87 155,87 176,101 146,120 25,120','#354959')+poly('4,106 25,120 146,120 176,101 176,107 146,126 25,126 4,112','#253746')+poly('4,106 33,87 155,87 176,101 146,120 25,120','#62766e');return ('<svg viewBox="0 0 180 132" role="img" aria-label="Planetary facility" style="--front:'+b+';--side:'+d+';--accent:'+e+'">'+defs+base+'<g data-structure-detail="facility" pointer-events="none">'+line('M26 119H145','#a2b0a9',1)+line('M8 107L33 91','#a2b0a9',1)+'</g>'+bodies[c.body]+(c.body==='dome'?'':group(0,roofY[c.body],roofs[c.roof]))+facades[c.facade]+entries[c.entry]+equipment[c.equipment]+'</svg>').replaceAll('@',id)}

return {render,configs,parts,keys,rows}})();
const libraries={station,facility};
export const structureSamples=Object.freeze(Object.entries(libraries).flatMap(([kind,lib])=>lib.configs.map((config,i)=>Object.freeze({kind,name:lib.rows[i][0],config:Object.freeze(config)}))));
export const structureParts=Object.freeze(Object.fromEntries(Object.entries(libraries).map(([kind,lib])=>[kind,Object.freeze(Object.fromEntries(lib.keys.map(k=>[k,Object.freeze(Object.keys(lib.parts[k]))])))])));
export function renderStructure(kind,config,id){if(!Object.hasOwn(libraries,kind)||!config)throw Error('Unknown structure');return libraries[kind].render(config,id);}
export function renderDevelopment(record,id){if(!record||!Array.isArray(record.extensions)||record.extensions.length>4||!Number.isInteger(record.condition)||record.condition<0||record.condition>100)throw Error('Invalid development');const items=[record.config,...record.extensions],size=record.kind==='station'?[340,230]:[180,132];const w=size[0],h=size[1],cols=Math.min(items.length,3),rows=Math.ceil(items.length/cols);const art=items.map((c,i)=>{const x=i%cols*w,y=Math.floor(i/cols)*h;return '<g transform="translate('+x+' '+y+')">'+renderStructure(record.kind,c,id+'-part-'+i).replace('<svg ','<svg width="'+w+'" height="'+h+'" ')+(record.condition<50?'<path d="M'+(w*.45)+' '+(h*.4)+'l12 8 -8 12 14 8" fill="none" stroke="#cf7657" stroke-width="3"/>':'')+'</g>';}).join('');return '<svg viewBox="0 0 '+w*cols+' '+h*rows+'" role="img" aria-label="Facility development">'+art+'</svg>';}
