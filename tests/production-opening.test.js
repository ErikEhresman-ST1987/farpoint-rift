import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {registry,narrativeDomain,narrativeReducer,narrativeView} from '../src/production/content/narrative.js';
import {prepare} from '../src/production/campaign/state.js';
const pkg=JSON.parse(fs.readFileSync('public/content/stories/an-old-favor.json','utf8'));
const defs=registry([pkg]),domain=narrativeDomain(defs),reduce=narrativeReducer(defs,()=>true,(d,k,o)=>{d.outcome=o;});
for(const [branch,expected,phrase] of [[0,'assisted','Already making friends'],[1,'relayed','Good thinking'],[2,'declined','Part of being a captain']])test('Opening path '+expected,()=>{
 let s={schema:1,id:'opening-test',revision:0,receipts:[],data:{stories:{}}};
 const act=(type,payload)=>{s=prepare(JSON.parse(JSON.stringify(s)),{id:'a'+s.revision,revision:s.revision,type,payload:{storyId:'an-old-favor',...payload}},reduce,domain).state;};
 act('story.start',{});let text='',count=0;
 while(true){const v=narrativeView(s.data,defs,'an-old-favor');text+=v.lines.join('\n')+'\n';if(v.complete)break;assert.ok(++count<30);const i=v.choices.some(c=>c.text.includes('maintenance experience. Let’s'))?branch:0;act('story.choose',{index:i});}
 assert.equal(s.data.outcome,expected);assert.ok(text.includes(phrase));assert.ok(text.includes('Safe travels, Captain.'));assert.equal(text.includes('engines come back online'),branch===0);
});
