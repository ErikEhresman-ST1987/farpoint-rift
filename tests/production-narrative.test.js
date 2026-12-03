import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {registry,narrativeDomain,narrativeReducer,narrativeView} from '../src/production/content/narrative.js';
import {prepare} from '../src/production/campaign/state.js';
const pkg=JSON.parse(fs.readFileSync('public/content/stories/verification.json','utf8'));
const defs=registry([pkg]),domain=narrativeDomain(defs),reduce=narrativeReducer(defs,()=>true,(d,k,o)=>{d.result=o;});
const initial=()=>({schema:1,id:'test',revision:0,receipts:[],data:{stories:{}}});
const start={id:'start',revision:0,type:'story.start',payload:{storyId:'verification'}};
for(const [index,outcome] of [[0,'helped'],[1,'declined']])test('Ink branch '+outcome,()=>{
 const s=prepare(initial(),start,reduce,domain).state;
 assert.equal(narrativeView(s.data,defs,'verification').choices.length,2);
 const a={id:'choice',revision:1,type:'story.choose',payload:{storyId:'verification',index}};
 const n=prepare(JSON.parse(JSON.stringify(s)),a,reduce,domain).state;
 assert.equal(n.data.result,outcome);assert.equal(n.data.stories.verification.outcome,outcome);
 assert.equal(prepare(n,a,reduce,domain).status,'duplicate');
 assert.throws(()=>prepare(n,{...a,id:'again',revision:2},reduce,domain));
});
test('invalid choice and denied authorization leave original unchanged',()=>{
 const s=prepare(initial(),start,reduce,domain).state,old=JSON.stringify(s);
 assert.throws(()=>prepare(s,{id:'bad',revision:1,type:'story.choose',payload:{storyId:'verification',index:9}},reduce,domain));
 assert.throws(()=>prepare(initial(),start,narrativeReducer(defs,()=>false,()=>{}),domain));
 assert.equal(JSON.stringify(s),old);
});
test('duplicate package rejected',()=>assert.throws(()=>registry([pkg,pkg])));
