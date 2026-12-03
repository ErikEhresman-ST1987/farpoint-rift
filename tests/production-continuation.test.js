import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {newCampaign,campaignRuntime} from '../src/production/campaign/new-game.js';
import {openingView,openingChoice} from '../src/production/campaign/play-opening.js';
import {continuationAction} from '../src/production/campaign/continuation.js';
import {prepare,validate} from '../src/production/campaign/state.js';
const r=campaignRuntime(JSON.parse(fs.readFileSync('public/content/stories/an-old-favor.json','utf8')));
const act=(s,a)=>prepare(s,a,r.reduce,r.domain).state;
function start(){return act(newCampaign('test',{name:'Picard',species:'Human',age:35},()=>.1),{id:'opening-start',revision:0,type:'story.start',payload:{storyId:'an-old-favor'}});}
test('Active opening cannot migrate',()=>{const s=start(),before=JSON.stringify(s);assert.throws(()=>act(s,continuationAction(s)));assert.equal(JSON.stringify(s),before);});
for(const branch of [0,1,2])test('Continue completed legacy campaign '+branch,()=>{
 let s=start();for(let i=0;i<30;i++){const v=openingView(s,r.defs);if(v.complete)break;const rename=v.choices.find(c=>c.rename);const index=rename?rename.index:v.choices.some(c=>c.text.includes('maintenance experience. Let’s'))?branch:0;s=act(s,openingChoice(s,r.defs,index,rename?'Enterprise':undefined));}
 const old=JSON.parse(JSON.stringify(s));assert.equal(old.data.opening.complete,true);const a=continuationAction(old),n=act(old,a);
 assert.deepEqual(n.data.opening,old.data.opening);assert.deepEqual(n.data.stories,old.data.stories);assert.deepEqual(n.data.captain,old.data.captain);assert.deepEqual(n.data.ships,old.data.ships);assert.deepEqual(n.receipts.slice(0,-1),old.receipts);
 assert.equal(n.data.continuation.credits,1250);assert.deepEqual(n.data.continuation.contacts,old.data.opening.contacts);assert.deepEqual(n.data.continuation.scene,{berth:'dock',room:'bridge'});
 assert.equal(prepare(n,a,r.reduce,r.domain).status,'duplicate');assert.throws(()=>act(n,{...a,id:'repeat',revision:n.revision}));validate(JSON.parse(JSON.stringify(n)),r.domain);
 const changed=structuredClone(n);changed.data.continuation.credits=1200;validate(changed,r.domain);assert.equal(changed.data.opening.credits,1250);
 const invalid=structuredClone(n);invalid.data.continuation.credits=-1;assert.throws(()=>validate(invalid,r.domain));
 assert.throws(()=>act(n,{id:'replay',revision:n.revision,type:'story.start',payload:{storyId:'an-old-favor'}}));
});
