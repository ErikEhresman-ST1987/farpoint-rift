import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {newCampaign,campaignRuntime} from '../src/production/campaign/new-game.js';
import {openingView,openingChoice} from '../src/production/campaign/play-opening.js';
import {prepare} from '../src/production/campaign/state.js';
const r=campaignRuntime(JSON.parse(fs.readFileSync('public/content/stories/an-old-favor.json','utf8')));
for(const branch of [0,1,2])for(const rename of [false,true])test('Playable opening '+branch+' rename '+rename,()=>{
 let s=newCampaign('test',{name:'Picard',species:'Human',age:35},()=>.1);
 s=prepare(s,{id:'opening-start',revision:0,type:'story.start',payload:{storyId:'an-old-favor'}},r.reduce,r.domain).state;
 for(let i=0;i<30;i++){s=JSON.parse(JSON.stringify(s));const v=openingView(s,r.defs);if(v.complete)break;
 const naming=v.choices.find(c=>c.rename);if(naming)assert.throws(()=>openingChoice(s,r.defs,naming.index,''));
 const index=naming?(rename?naming.index:0):v.choices.some(c=>c.text.includes('maintenance experience. Let’s'))?branch:0;
 const a=openingChoice(s,r.defs,index,naming&&rename?'Enterprise':undefined);s=prepare(s,a,r.reduce,r.domain).state;assert.equal(prepare(s,a,r.reduce,r.domain).status,'duplicate');
 }
 const v=openingView(s,r.defs);assert.equal(v.complete,true);assert.equal(v.choices.length,0);assert.equal(v.ship,rename?'Enterprise':'Wayward Star');assert.equal(v.credits,1250);assert.equal(v.summary.find(x=>x[0]==='Taris')[1],['Grateful friend','Positive acquaintance','Encounter recorded'][branch]);assert.throws(()=>openingChoice(s,r.defs,0));
});
