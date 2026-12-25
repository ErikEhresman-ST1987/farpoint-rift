import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,domain,reduce,thermal} from '../captain/domain.js';
import {prepare,validate} from '../src/production/campaign/state.js';
import {atMerath,ashore,community,merathSite,merathService,residents,waterReadings,waterReady,residentDialogue} from '../captain/community.js';
import {communityScene,residentFigure} from '../captain/community-visual.js';

function session(s=initial()){
 let counter=0;
 return {get state(){return s},get data(){return s.data},reload(){s=validate(JSON.parse(JSON.stringify(s)),domain)},go(type,extra={}){const a={id:'d03-'+counter++,revision:s.revision,type,...extra};const p=prepare(s,a,reduce,domain);s=p.state;return {a,p}},c(action,operation){return this.go('community.'+action,operation===undefined?{}:{operation})}};
}
function travel(q,destination){q.go('plot',{destination});if(q.data.berth!=='free')q.go('depart');q.go('travel');}
function land(q){travel(q,merathSite);q.go('berth');}
function accept(q){q.c('enter');q.c('talk',{resident:residents[0].id});q.c('accept');q.c('move',{area:'water'});}
function tune(q){q.c('adjust',{key:'supply',value:80});q.c('adjust',{key:'allocation',value:48});}
test('old captain saves retain thermal and Halden work; access requires landing and disembarkation',()=>{
 const q=session();q.go('thermal',{operation:{type:'test',part:'pump'}});
 const id='halden-thermal-service';q.go('work.accept',{opportunity:id});const op=operation=>q.go('work.thermal',{opportunity:id,operation});
 op({type:'test',part:'sensor'});op({type:'replace',part:'sensor'});op({type:'adjust',key:'power',value:74});op({type:'adjust',key:'cooling',value:70});op({type:'toggle'});for(let i=0;i<5;i++)op({type:'tick'});
 const old=structuredClone(q.data);q.reload();assert.deepEqual(q.data,old);assert.equal(community(q.data),null);
 assert.throws(()=>q.c('enter'),/Land/);travel(q,merathSite);assert.equal(atMerath(q.data),false);assert.throws(()=>q.c('enter'),/Land/);q.go('berth');assert.throws(()=>q.c('move',{area:'water'}),/Disembark/);
 q.c('enter');assert.equal(ashore(q.data),true);assert.equal(q.data.merath.area,'gathering');assert.throws(()=>q.go('plot',{destination:'avelis:orenna'}),/Return to the ship/);q.reload();assert.equal(q.data.merath.area,'gathering');
 assert.deepEqual(q.data.thermal,old.thermal);assert.deepEqual(q.data.work,old.work);assert.equal(q.data.credits,old.credits-10);q.c('leave');assert.equal(ashore(q.data),false);
});
test('community is voluntary, local contacts are stable, and early visits cannot pay or alter the system',()=>{
 const q=session();land(q);q.c('enter');assert.throws(()=>q.c('accept'),/Discuss/);assert.throws(()=>q.c('talk',{resident:residents[2].id}),/not available/);
 q.c('move',{area:'greenhouse'});q.c('talk',{resident:residents[1].id});assert.equal(q.c('talk',{resident:residents[1].id}).p.status,'unchanged');q.c('move',{area:'water'});
 assert.throws(()=>q.c('adjust',{key:'supply',value:80}),/Accept/);assert.throws(()=>q.c('verify'),/Accept/);q.c('leave');q.reload();assert.deepEqual(q.data.merath.met,[residents[1].id]);assert.equal(q.data.credits,290);assert.equal(q.data.merath.accepted,false);
});
test('water balancing is non-timed, constrained and recoverable; reward commits once and survives departure/revisit',()=>{
 const q=session();land(q);accept(q);const credits=q.data.credits,ship=structuredClone(thermal(q.data));
 q.c('talk',{resident:residents[2].id});assert.match(residentDialogue(residents[2],q.data.merath),/75–90/);
 assert.throws(()=>q.c('adjust',{key:'bad',value:50}),/Invalid water/);assert.throws(()=>q.c('adjust',{key:'supply',value:101}),/Invalid water/);assert.throws(()=>q.c('verify'),/Adjust/);
 q.c('adjust',{key:'supply',value:100});q.c('adjust',{key:'allocation',value:100});assert.equal(waterReady(q.data.merath),false);assert.throws(()=>q.c('verify'),/Adjust/);
 q.reload();assert.equal(q.data.merath.supply,100);tune(q);assert.deepEqual(waterReadings(q.data.merath),{supply:80,greenhouse:38,settlement:42});assert.equal(waterReady(q.data.merath),true);
 assert.equal(q.data.credits,credits);const before=structuredClone(q.state);const {a,p}=q.c('verify');
 assert.equal(p.status,'committed');assert.equal(q.data.credits,credits+merathService.reward);assert.equal(q.data.merath.accomplishment.reward,60);assert.equal(q.data.hours,before.data.hours);
 assert.equal(prepare(q.state,a,reduce,domain).status,'duplicate');assert.throws(()=>prepare(q.state,{id:'stale',revision:before.revision,type:'community.verify'},reduce,domain),/Stale/);
 assert.equal(q.c('verify').p.status,'unchanged');assert.equal(q.c('adjust',{key:'supply',value:0}).p.status,'unchanged');
 q.reload();assert.equal(q.data.credits,credits+60);assert.deepEqual(q.data.thermal,undefined);assert.deepEqual(thermal(q.data),ship);
 q.c('move',{area:'greenhouse'});q.c('talk',{resident:residents[1].id});assert.match(residentDialogue(residents[1],q.data.merath),/flowing again/);
 q.c('leave');travel(q,'avelis:orenna');travel(q,merathSite);q.go('berth');q.c('enter');assert.equal(q.c('accept').p.status,'unchanged');q.c('move',{area:'water'});assert.equal(q.c('verify').p.status,'unchanged');assert.equal(q.data.credits,credits+60-10);assert.equal(q.data.merath.accomplishment.id,merathService.id);
});
test('invalid saved position, false accomplishment, duplicate residents and credit overflow fail atomically',()=>{
 const q=session();land(q);accept(q);tune(q);const d=structuredClone(q.data);
 d.merath.met.push(d.merath.met[0]);assert.throws(()=>domain(d),/resident history/);
 const wrong=structuredClone(q.data);wrong.berth='free';assert.throws(()=>domain(wrong),/position/);
 const falseReward=structuredClone(q.data);falseReward.merath.accomplishment={id:merathService.id,reward:600,hours:0};assert.throws(()=>domain(falseReward),/accomplishment/);
 const s=structuredClone(q.state);s.data.credits=Number.MAX_SAFE_INTEGER;const snapshot=structuredClone(s);
 assert.throws(()=>prepare(s,{id:'overflow',revision:s.revision,type:'community.verify'},reduce,domain),/Credit limit/);assert.deepEqual(s,snapshot);
});
test('fixed resident appearances and scene bindings are deterministic and improve only from committed outcome',()=>{
 const q=session();land(q);accept(q);const r=q.data.merath;const before=communityScene({...r,area:'greenhouse'});assert.match(before,/IRRIGATION RESTRICTED/);
 const scene=communityScene({...r,area:'gathering'});assert.match(scene,/data-community-area="greenhouse"/);assert.match(scene,/data-community-area="water"/);assert.match(scene,/aria-label="Agricultural greenhouse"/);
 assert.equal(new Set(residents.map(n=>n.id)).size,3);assert.equal(new Set(residents.map(n=>n.appearance.species)).size,3);
 for(const n of residents){assert.equal(residentFigure(n,r),residentFigure(n,r));assert.match(residentFigure(n,r),new RegExp(n.name));}
 tune(q);assert.match(communityScene({...q.data.merath,area:'greenhouse'}),/IRRIGATION RESTRICTED/);q.c('verify');const after=communityScene({...q.data.merath,area:'greenhouse'});assert.match(after,/IRRIGATION RESTORED/);assert.notEqual(before,after);assert.match(communityScene(q.data.merath),/VERIFIED/);
});
test('disembarking suspends only incomplete ship verification; stored settings remain',()=>{
 const q=session();land(q);const op=operation=>q.go('thermal',{operation});
 op({type:'test',part:'pump'});op({type:'replace',part:'pump'});op({type:'adjust',key:'power',value:66});op({type:'adjust',key:'cooling',value:59});op({type:'toggle'});op({type:'tick'});
 assert.equal(q.data.thermal.stable,1);const ship=structuredClone(q.data.thermal);q.c('enter');assert.deepEqual(q.data.thermal,{...ship,stable:0});q.reload();assert.equal(q.data.merath.area,'gathering');
 q.c('leave');assert.equal(q.data.thermal.power,66);assert.equal(q.data.thermal.spares,1);
});
