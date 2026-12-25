import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,domain,reduce,thermal} from '../captain/domain.js';
import {haldenWork,workRecord,workUnit,atWorkSite,workGuidance} from '../captain/opportunities.js';
import {prepare,validate} from '../src/production/campaign/state.js';
const id=haldenWork.id;
function session(s=initial()){
 let counter=0;
 return {get state(){return s},get data(){return s.data},reload(){s=validate(JSON.parse(JSON.stringify(s)),domain)},go(type,extra={}){let a={id:'d02c-'+s.revision+'-'+counter++,revision:s.revision,type,...extra};let p=prepare(s,a,reduce,domain);s=p.state;return {a,p}},work(operation){return this.go('work.thermal',{opportunity:id,operation})},accept(){return this.go('work.accept',{opportunity:id})}};
}
function fix(q){q.work({type:'test',part:'sensor'});q.work({type:'replace',part:'sensor'});q.work({type:'adjust',key:'power',value:74});q.work({type:'adjust',key:'cooling',value:70});q.work({type:'toggle'});}
function ticks(q,n=5){let result;for(let i=0;i<n;i++)result=q.work({type:'tick'});return result;}
function travel(q,destination){q.go('plot',{destination});if(q.data.berth!=='free')q.go('depart');q.go('travel');}
test('existing campaign is accepted without implicit work or ship mutations',()=>{
 const q=session();q.go('thermal',{operation:{type:'test',part:'pump'}});const old=structuredClone(q.data);
 q.reload();assert.deepEqual(q.data,old);assert.equal(workGuidance(q.data).state,'available');
 q.accept();assert.deepEqual(q.data.thermal,old.thermal);assert.equal(q.data.credits,old.credits);assert.equal(workUnit(q.data).mode,'high');assert.equal(workUnit(q.data).fault,'sensor');assert.equal(workUnit(q.data).spares,2);
 assert.equal(q.accept().p.status,'unchanged');
});
test('remote discovery, routing, berth access, independent work and atomic one-time compensation survive reload/revisit',()=>{
 const q=session();travel(q,'avelis:orenna');q.accept();assert.equal(workGuidance(q.data).action,'route');assert.throws(()=>q.work({type:'test',part:'sensor'}),/Dock/);
 travel(q,haldenWork.site);assert.equal(workGuidance(q.data).action,'bridge');assert.throws(()=>q.work({type:'test',part:'sensor'}),/Dock/);
 q.go('berth');assert.equal(atWorkSite(q.data),true);assert.equal(workGuidance(q.data).action,'open');const ship=structuredClone(thermal(q.data)),credits=q.data.credits;
 fix(q);ticks(q,4);assert.equal(q.data.credits,credits);assert.equal(workRecord(q.data).accomplishment,null);const before=structuredClone(q.state);
 const {a,p}=ticks(q,1);assert.equal(p.status,'committed');assert.equal(q.data.credits,credits+80);assert.equal(workUnit(q.data).done,true);assert.equal(workRecord(q.data).accomplishment.reward,80);assert.deepEqual(thermal(q.data),ship);
 assert.equal(prepare(q.state,a,reduce,domain).status,'duplicate');assert.throws(()=>prepare(q.state,{id:'stale',revision:before.revision,type:'work.thermal',opportunity:id,operation:{type:'tick'}},reduce,domain),/Stale/);
 assert.equal(q.work({type:'tick'}).p.status,'unchanged');assert.equal(q.accept().p.status,'unchanged');q.reload();assert.equal(q.data.credits,credits+80);
 travel(q,'avelis:orenna');assert.equal(workGuidance(q.data).state,'complete');assert.equal(workGuidance(q.data).action,null);travel(q,haldenWork.site);q.go('berth');assert.equal(workGuidance(q.data).action,'inspect');assert.equal(workUnit(q.data).done,true);assert.equal(q.data.credits,credits+70);
});
test('mistakes never consume healthy spares or pay; incomplete verification can be interrupted and resumed',()=>{
 const q=session();q.accept();q.work({type:'replace',part:'sensor'});assert.equal(workUnit(q.data).spares,2);
 q.work({type:'test',part:'pump'});q.work({type:'replace',part:'pump'});assert.equal(workUnit(q.data).spares,2);
 q.work({type:'toggle'});q.work({type:'test',part:'sensor'});q.work({type:'replace',part:'sensor'});assert.equal(workUnit(q.data).spares,2);ticks(q,6);assert.equal(q.data.credits,300);
 q.work({type:'toggle'});fix(q);ticks(q,3);assert.equal(workUnit(q.data).stable,3);
 q.work({type:'suspend'});q.reload();assert.equal(workUnit(q.data).stable,0);assert.equal(workUnit(q.data).spares,1);ticks(q,3);
 q.go('plot',{destination:'avelis:orenna'});q.go('depart');assert.equal(workUnit(q.data).stable,0);assert.equal(q.data.credits,300);q.go('berth');ticks(q);assert.equal(q.data.credits,370);
});
test('invalid work state and credit overflow fail without mutating the previous envelope',()=>{
 const q=session();q.accept();let bad=structuredClone(q.data);bad.work[id].accomplishment={id,reward:80,hours:0};assert.throws(()=>domain(bad),/Unverified/);
 assert.throws(()=>q.go('work.accept',{opportunity:'unknown'}),/Unknown opportunity/);
 fix(q);ticks(q,4);let s=structuredClone(q.state);s.data.credits=Number.MAX_SAFE_INTEGER;
 const snapshot=structuredClone(s);assert.throws(()=>prepare(s,{id:'overflow',revision:s.revision,type:'work.thermal',opportunity:id,operation:{type:'tick'}},reduce,domain),/Credit limit/);assert.deepEqual(s,snapshot);
});
