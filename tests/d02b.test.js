import test from 'node:test';import assert from 'node:assert/strict';import {initial,domain,reduce,thermal,sites,navigationGuidance} from '../captain/domain.js';import {prepare} from '../src/production/campaign/state.js';import {chartMarkup} from '../src/production/navigation-chart.js';
test('legacy captain data accepted and thermal work persists without changing travel resources',()=>{let s=initial();let original=structuredClone(s.data);const go=operation=>{let a={id:'t'+s.revision,revision:s.revision,type:'thermal',operation};s=prepare(s,a,reduce,domain).state};go({type:'test',part:'pump'});go({type:'replace',part:'pump'});go({type:'adjust',key:'power',value:66});go({type:'adjust',key:'cooling',value:59});go({type:'toggle'});for(let i=0;i<5;i++)go({type:'tick'});assert.equal(thermal(s.data).done,true);assert.equal(thermal(s.data).spares,1);let {thermal:_,...rest}=s.data;assert.deepEqual(rest,original);domain(JSON.parse(JSON.stringify(s.data)));});
test('chart uses saved location and course',()=>{let d=initial().data;let svg=chartMarkup(sites.map(x=>({...x,current:x.id===d.ship.location})),'avelis:orenna');assert.match(svg,/YOU ARE HERE/);assert.match(svg,/aria-pressed="true"/);});

test('saved selection guides explicit departure, travel and arrival with unchanged costs',()=>{
 let s=initial();const act=(type,destination)=>{s=prepare(s,{id:'nav'+s.revision,revision:s.revision,type,...(type==='plot'?{destination}:{})},reduce,domain).state};
 assert.equal(navigationGuidance(s.data).next,null);
 act('plot','avelis:merath-settlement');assert.equal(s.data.berth,'dock');assert.equal(s.data.fuel,100);assert.equal(s.data.hours,0);
 assert.equal(navigationGuidance(s.data).next,'depart');
 s=JSON.parse(JSON.stringify(s));domain(s.data);assert.equal(navigationGuidance(s.data).next,'depart');
 act('depart');assert.equal(navigationGuidance(s.data).next,'travel');
 act('travel');assert.equal(s.data.ship.location,'avelis:merath-settlement');assert.equal(s.data.course,null);assert.equal(s.data.fuel,95);assert.equal(s.data.hours,2);assert.equal(s.data.hullHalf,199);
 assert.equal(navigationGuidance(s.data).next,'berth');assert.equal(navigationGuidance(s.data).labels.berth,'Land');
 act('berth');assert.equal(s.data.credits,290);assert.equal(navigationGuidance(s.data).next,null);
 act('plot','avelis:orenna');act('depart');act('travel');assert.equal(navigationGuidance(s.data).allowed.berth,false);assert.match(navigationGuidance(s.data).message,/no berth/);
});
test('unavailable actions never recommended; course changes do not spend resources',()=>{
 const d=initial().data;reduce(d,{type:'plot',destination:'avelis:orenna'});reduce(d,{type:'plot',destination:'avelis:kestrel-mining-base'});
 assert.equal(d.fuel,100);assert.equal(d.credits,300);assert.equal(d.course,'avelis:kestrel-mining-base');
 assert.throws(()=>reduce(d,{type:'plot',destination:d.ship.location}),/Invalid destination/);
 d.fuel=4;assert.equal(navigationGuidance(d).next,null);assert.equal(navigationGuidance(d).allowed.depart,false);assert.equal(navigationGuidance(d).caution,true);
 d.fuel=100;d.hullHalf=0;assert.equal(navigationGuidance(d).allowed.depart,false);
 d.hullHalf=200;d.berth='free';d.course=null;d.credits=9;assert.equal(navigationGuidance(d).allowed.berth,false);assert.equal(navigationGuidance(d).caution,true);
});
