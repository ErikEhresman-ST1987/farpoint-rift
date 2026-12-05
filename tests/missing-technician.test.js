import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {registry,narrativeReducer,narrativeView,narrativeDomain} from '../src/production/content/narrative.js';
import {adventureArtwork} from '../src/production/adventure-artwork.js';
const pkg=JSON.parse(fs.readFileSync('public/content/stories/the-missing-technician.json','utf8')),key=pkg.manifest.id,defs=registry([pkg]);
for(const [choices,outcome] of [[[1],'declined'],[[0,0,0,0],'assisted-facts'],[[0,0,0,1],'assisted-light'],[[0,0,1,0],'specialists-facts'],[[0,0,1,1],'specialists-light']]){
 test('Missing Technician: '+outcome,()=>{let d={stories:{}};const reduce=narrativeReducer(defs,()=>true,()=>{});reduce(d,{type:'story.start',payload:{storyId:key}});for(const index of choices){reduce(d,{type:'story.choose',payload:{storyId:key,index}});d=JSON.parse(JSON.stringify(d));narrativeDomain(defs)(d);}const v=narrativeView(d,defs,key);assert.equal(v.outcome,outcome);assert.equal(v.complete,true);assert.throws(()=>reduce(d,{type:'story.start',payload:{storyId:key}}));const art=adventureArtwork(key,v,{berth:'dock',room:'mining'},pkg.manifest.location);assert.match(art,/Ordan/);if(outcome==='declined')assert.doesNotMatch(art,/Sela Sethari/);else assert.match(art,/Sela Sethari/);});
}
