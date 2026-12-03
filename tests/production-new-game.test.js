import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {newCampaign,campaignRuntime} from '../src/production/campaign/new-game.js';
import {validate,prepare} from '../src/production/campaign/state.js';
const r=campaignRuntime(JSON.parse(fs.readFileSync('public/content/stories/an-old-favor.json','utf8')));
for(const species of ['Human','Velari','Draketh','Sethari','Tavren'])test('Captain initialization '+species,()=>{const s=newCampaign('test',{name:'Voyager',species,age:35},()=>.1);validate(s,r.domain);const a={id:'opening-start',revision:0,type:'story.start',payload:{storyId:'an-old-favor'}};const n=prepare(s,a,r.reduce,r.domain).state;assert.equal(n.data.captain.identity.givenName,'Voyager');assert.equal(n.data.ships[0].ownerId,'person:captain');validate(JSON.parse(JSON.stringify(n)),r.domain);assert.equal(prepare(n,a,r.reduce,r.domain).status,'duplicate');});
test('Invalid captain rejected',()=>assert.throws(()=>newCampaign('test',{name:' ',species:'Human',age:35})));
