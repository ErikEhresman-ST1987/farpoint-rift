// Authored garment overlays in shared torso coordinates; species-specific fit.
const fits={Human:[100,140,1,1],Velari:[120,132,.72,1],Draketh:[120,130,1.12,1],Sethari:[120,132,.78,1],Tavren:[120,135,1,1]};
const path=(d,fill,stroke,w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
export function garment(p,colors){
 const [a,b,c]=colors,[x,y,sx,sy]=fits[p.species];let g='';
 const P=(d,f,st=b,w=2)=>path(d,f,st,w);
 switch(p.outfit){
 case 'engineer':g=P('M-32 5H-17L-12 46H12L17 5H32L31 90H-31Z',b)+P('M-25 53H25V80H-25Z',a)+P('M-25 59H25','none',c);break;
 case 'pilot':g=P('M-33 4L-12 0 0 18 12 0 33 4 29 72 0 82 -29 72Z',a)+P('M-12 0L0 18 12 0 8 30H-8Z',b)+P('M0 30V78M-24 43L-8 48M24 43L8 48','none',c);break;
 case 'medic':g=P('M-33 4L-14 0 0 22 14 0 33 4 30 112 5 117 0 80 -5 117 -30 112Z',a)+P('M-14 0L0 22 -14 40 -24 12M14 0L0 22 14 40 24 12',b)+P('M17 52H27V64H17Z',c);break;
 case 'merchant':g=P('M-34 4L-16 0 0 34 16 0 34 4 31 88H-31Z',a)+P('M-16 0L-25 18 -12 28 0 34 -8 72Z',b)+P('M16 0L25 18 12 28 0 34 8 72Z',b)+P('M0 40V86','none',c);break;
 case 'survey':g=P('M-35 4H-18L-12 18H12L18 4H35L31 90H-31Z',b)+P('M-28 28H-5V50H-28ZM5 28H28V50H5ZM-28 58H-5V79H-28ZM5 58H28V79H5Z',a)+P('M-26 34H-7M7 34H26','none',c);break;
 case 'civilian':g=P('M-32 4L-14 0Q0 25 14 0L32 4 29 82Q0 92 -29 82Z',a)+P('M-14 0Q0 25 14 0','none',c,4)+P('M-29 76Q0 86 29 76','none',b);break;
 case 'security':g=P('M-34 4L-15 0 0 12 15 0 34 4 30 85H-30Z',b)+P('M-28 18H-3V45H-28ZM3 18H28V45H3ZM-25 50H25V68H-25Z',a)+P('M-24 73H24','none',c,4);break;
 case 'formal':g=P('M-34 4L-16 0 0 25 16 0 34 4 30 94 0 82 -30 94Z',a)+P('M-16 0L0 25 16 0 8 42H-8Z','#e2dfd6')+P('M-16 0L-24 19 -8 43 0 25M16 0L24 19 8 43 0 25',b)+P('M0 44V80M-25 48H-12','none',c);break;
 }
 return `<g data-garment="${p.outfit}" transform="translate(${x} ${y}) scale(${sx*(p.species==='Human'?p.build:1)} ${sy})">${g}</g>`;
}
export function accessory(p){
 const [x,y,sx]=fits[p.species],k=p.accessory??'none';const scale=sx*(p.species==='Human'?p.build:1);let g='',head=false;
 const P=(d,f,st='#34444b',w=2)=>path(d,f,st,w);
 switch(k){
 case 'none':return '';
 case 'badge':g=P('M17 26H27V38H17Z','#d8c58b');break;
 case 'utility-belt':g=P('M-32 82H32V91H-32Z','#343c43')+P('M-6 82H6V91H-6Z','#c7b99a');break;
 case 'tool-pouch':g=P('M19 78H32V102H19Z','#695d4d')+P('M19 78H32V85H19Z','#a28d70');break;
 case 'communicator':g=P('M-28 14H-19V31H-28Z','#34444b')+P('M-26 17H-21','none','#8bd9d4');break;
 case 'eyewear':head=true;g='<g fill="none" stroke="#334b59" stroke-width="2"><rect x="-25" y="-6" width="21" height="12" rx="4"/><rect x="4" y="-6" width="21" height="12" rx="4"/><path d="M-4 0H4"/></g>';break;
 case 'headwear':head=true;g=P('M-26 -26Q0 -39 26 -26L25 -18H-25Z','#485a68')+P('M-25 -18H25','none','#c1b28b',3);break;
 default:throw Error('Invalid accessory');
 }
 const eyeScale=p.species==='Human'? .8:p.species==='Draketh'?1.35:1.15;
 return `<g data-accessory="${k}" transform="translate(${x} ${head?(p.species==='Human'?79:73):y}) scale(${head?eyeScale:scale} 1)">${g}</g>`;
}
