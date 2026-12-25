import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,domain,reduce} from '../captain/domain.js';
import {prepare,validate} from '../src/production/campaign/state.js';
import {communityScene} from '../captain/community-visual.js';
import {adventure,adventureAvailable,decisionReady,storyView,dialogue} from '../captain/adventure.js';
const merath='avelis:merath-settlement',iona='merath-iona',barek='merath-barek';
function session(s=initial()){
 let n=0;
 return {get s(){return s},get d(){return s.data},reload(){s=validate(JSON.parse(JSON.stringify(s)),domain)},go(type,op,extra={}){const a={id:'d04-'+n++,revision:s.revision,type,...(op===undefined?{}:{operation:op}),...extra};const p=prepare(s,a,reduce,domain);s=p.state;return {a,p}},c(op,value){return this.go('community.'+op,value)},a(op,value){return this.go('adventure.'+op,value)}};
}
function travel(q,to){q.go('plot',undefined,{destination:to});if(q.d.berth!=='free')q.go('depart');q.go('travel');}
function land(q){travel(q,merath);q.go('berth');q.c('enter');}
function move(q,area){q.c('move',{area});}
function restore(q){land(q);q.c('talk',{resident:'merath-sorell'});q.c('accept');move(q,'water');q.c('adjust',{key:'supply',value:80});q.c('adjust',{key:'allocation',value:48});q.c('verify');move(q,'gathering');}
function consult(q,id){move(q,id===iona?'greenhouse':'water');q.a('consult',{resident:id});}
function open(q){move(q,'greenhouse');q.a('open');}
const op=(q,type,extra={})=>q.a('thermal',{type,...extra});
function repair(q){op(q,'test',{part:'pump'});op(q,'replace',{part:'pump'});op(q,'adjust',{key:'power',value:74});op(q,'adjust',{key:'cooling',value:70});op(q,'toggle');}
function verify(q){for(let i=0;i<5;i++)op(q,'tick');}
test('optional D04 absent on old saves, requires actual D03, landed and gathering; no implicit effects',()=>{
 const q=session();assert.equal(adventure(q.d),null);assert.throws(()=>q.a('accept'),/Restore/);
 land(q);assert.throws(()=>q.a('accept'),/Restore/);q.c('talk',{resident:'merath-sorell'});q.c('accept');move(q,'water');q.c('adjust',{key:'supply',value:80});q.c('adjust',{key:'allocation',value:48});q.c('verify');
 assert.equal(adventureAvailable(q.d),true);assert.throws(()=>q.a('accept'),/Sorell/);move(q,'gathering');q.c('leave');assert.throws(()=>q.a('accept'),/disembark/);
 q.reload();assert.equal(adventure(q.d),null);q.c('enter');const old=structuredClone(q.d);q.a('accept');assert.equal(q.d.credits,old.credits);assert.deepEqual(q.d.merath,old.merath);assert.equal(q.a('accept').p.status,'unchanged');assert.equal(adventure(q.d).unit.fault,'pump');assert.equal(storyView(adventure(q.d)).choices.length,2);
 assert.throws(()=>q.a('consult',{resident:iona}),/location/);assert.throws(()=>q.a('open'),/greenhouse/);assert.throws(()=>q.a('choose',{outcome:'archive'}),/greenhouse/);
});
for(const outcome of ['archive','nursery'])test('actual cabinet work, '+outcome+' branch, atomic payment and persistent outcome',()=>{
 const q=session();restore(q);const before=structuredClone(q.d);q.a('accept');
 for(const id of outcome==='archive'?[iona,barek]:[barek,iona])consult(q,id);
 open(q);assert.throws(()=>q.a('choose',{outcome}),/greenhouse decision/);
 op(q,'test',{part:'sensor'});op(q,'replace',{part:'sensor'});assert.equal(adventure(q.d).unit.spares,2);
 op(q,'toggle');op(q,'test',{part:'pump'});op(q,'replace',{part:'pump'});assert.equal(adventure(q.d).unit.fault,'pump');op(q,'toggle');
 repair(q);verify(q);assert.equal(adventure(q.d).unit.done,true);assert.equal(q.d.credits,before.credits);assert.equal(adventure(q.d).accomplishment,null);
 q.a('close');assert.equal(decisionReady(q.d),true);q.reload();assert.equal(decisionReady(q.d),true);
 assert.throws(()=>q.a('choose',{outcome:'forged'}),/recommendation/);
 const {a,p}=q.a('choose',{outcome});assert.equal(p.status,'committed');assert.equal(q.d.credits,before.credits+70);assert.equal(adventure(q.d).accomplishment.outcome,outcome);assert.equal(storyView(adventure(q.d)).outcome,outcome);
 assert.equal(prepare(q.s,a,reduce,domain).status,'duplicate');assert.throws(()=>prepare(q.s,{...a,operation:{outcome:outcome==='archive'?'nursery':'archive'}},reduce,domain),/Receipt conflict/);
 assert.equal(q.a('choose',{outcome}).p.status,'unchanged');assert.throws(()=>q.a('choose',{outcome:outcome==='archive'?'nursery':'archive'}),/already assigned/);
 assert.deepEqual(q.d.merath,{...before.merath,area:'greenhouse'});assert.deepEqual(q.d.thermal,before.thermal);assert.deepEqual(q.d.work,before.work);
 assert.match(communityScene(q.d.merath,false,adventure(q.d)),outcome==='archive'?/SEED ARCHIVE/:/COMMUNITY NURSERY/);assert.ok(dialogue[outcome].gathering);q.reload();
 q.c('leave');travel(q,'avelis:orenna');travel(q,merath);q.go('berth');q.c('enter');assert.equal(adventure(q.d).accomplishment.outcome,outcome);assert.equal(q.d.credits,before.credits+60);assert.equal(q.d.merath.accomplishment.reward,60);
});
test('incomplete verification suspends on close, area or shore exit; verified unassigned can defer and resume',()=>{
 const q=session();restore(q);q.a('accept');open(q);repair(q);op(q,'tick');op(q,'tick');assert.equal(adventure(q.d).unit.stable,2);
 q.a('close');assert.equal(adventure(q.d).unit.stable,0);assert.throws(()=>op(q,'tick'),/Inspect/);
 q.a('open');op(q,'tick');move(q,'water');assert.equal(adventure(q.d).panel,false);assert.equal(adventure(q.d).unit.stable,0);
 open(q);op(q,'tick');q.c('leave');assert.equal(adventure(q.d).unit.stable,0);q.reload();q.c('enter');open(q);verify(q);q.a('close');assert.equal(decisionReady(q.d),false);assert.throws(()=>q.a('choose',{outcome:'archive'}),/viewpoints/);
 consult(q,barek);consult(q,iona);assert.equal(decisionReady(q.d),true);q.c('leave');q.reload();assert.equal(adventure(q.d).accomplishment,null);assert.equal(adventure(q.d).unit.done,true);q.c('enter');move(q,'greenhouse');assert.equal(decisionReady(q.d),true);
});
test('malformed actions, record and overflow rejected without mutation',()=>{
 const q=session();restore(q);q.a('accept');consult(q,iona);consult(q,barek);open(q);
 assert.throws(()=>op(q,'adjust',{key:'power',value:101}),/setting/);assert.throws(()=>op(q,'test',{part:'other'}),/component/);
 repair(q);verify(q);q.a('close');
 const corrupt=structuredClone(q.s);corrupt.data.roomForTomorrow.story.version='9.9';assert.throws(()=>validate(corrupt,domain),/narrative/);
 const fake=structuredClone(q.s);fake.data.roomForTomorrow.accomplishment={id:'room-for-tomorrow',reward:70,outcome:'archive',hours:q.d.hours};assert.throws(()=>validate(fake,domain),/accomplishment/);
 const overflow=structuredClone(q.s);overflow.data.credits=Number.MAX_SAFE_INTEGER;const original=structuredClone(overflow);
 assert.throws(()=>prepare(overflow,{type:'adventure.choose',revision:overflow.revision,id:'overflow',operation:{outcome:'archive'}},reduce,domain),/Credit limit/);assert.deepEqual(overflow,original);
 assert.throws(()=>prepare(q.s,{type:'adventure.choose',revision:q.s.revision-1,id:'stale',operation:{outcome:'archive'}},reduce,domain),/Stale/);
});
