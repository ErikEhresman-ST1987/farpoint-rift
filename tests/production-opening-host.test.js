import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {registry,narrativeView} from '../src/production/content/narrative.js';
import {openingInitial,openingDomain,openingReducer} from '../src/production/content/opening.js';
import {prepare} from '../src/production/campaign/state.js';
import {initial,domain as shipDomain} from '../src/production/spacecraft-verification-fixtures.js';
const defs=registry([JSON.parse(fs.readFileSync('public/content/stories/an-old-favor.json','utf8'))]);
const domain=openingDomain(defs,shipDomain),reduce=openingReducer(defs,shipDomain);
for(const branch of [0,1,2])test('Opening host transactions branch '+branch,()=>{
 const ship={...initial().data.ships[0],name:'Wayward Star',ownerId:null,locationId:'avelis:caldris-station'};
 let s={schema:1,id:'opening-host-test',revision:0,receipts:[],data:openingInitial({captainId:'person:test',ship,startingCredits:100,deliveryPayment:25})};
 const act=(type,payload)=>{const a={id:'a'+s.revision,revision:s.revision,type,payload:{storyId:'an-old-favor',...payload}};s=prepare(s,a,reduce,domain).state;assert.equal(prepare(s,a,reduce,domain).status,'duplicate');s=JSON.parse(JSON.stringify(s));};
 act('story.start',{});assert.equal(s.data.ships[0].ownerId,'person:test');
 for(let i=0;i<30;i++){const v=narrativeView(s.data,defs,'an-old-favor');if(v.complete)break;
 const naming=v.choices.some(c=>c.text.includes('Choose a new spacecraft name'));
 if(naming){const before=JSON.stringify(s);assert.throws(()=>act('story.choose',{index:1}));assert.equal(JSON.stringify(s),before);}
 const index=naming?1:v.choices.some(c=>c.text.includes('maintenance experience. Let’s'))?branch:0;
 act('story.choose',{index,...(naming?{shipName:'Test Voyager'}:{})});
 }
 const o=s.data.opening;assert.equal(o.complete,true);assert.equal(o.credits,125);assert.equal(o.assignment,'completed');assert.deepEqual(o.cargo,[]);assert.equal(s.data.ships[0].name,'Test Voyager');assert.equal(s.data.ships[0].locationId,'avelis:halden-works');assert.equal(o.encounter.response,['assisted','relayed','declined'][branch]);assert.equal(o.contacts.taris.relationship,['grateful-friend','positive-acquaintance','encounter-recorded'][branch]);
});
