import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {adventureRuntime} from '../src/production/campaign/adventures.js';
const pkg=JSON.parse(fs.readFileSync('public/content/stories/the-missing-technician.json','utf8')),r=adventureRuntime([pkg]),id=pkg.manifest.id;
const fresh=()=>({opening:{shipId:'ship'},ships:[{id:'ship',locationId:pkg.manifest.location}],continuation:{scene:{room:pkg.manifest.room},credits:1250}});
test('Journal is empty for existing saves and undiscovered adventures',()=>{const d=fresh();r.validate(d);assert.deepEqual(r.journal(d),[]);assert.equal(d.continuation.adventures,undefined);});
for(const [choices,outcome] of [[[1],'declined'],[[0,0,0,0],'assisted-facts'],[[0,0,0,1],'assisted-light'],[[0,0,1,0],'specialists-facts'],[[0,0,1,1],'specialists-light']]){
 test('Journal persists actual outcome: '+outcome,()=>{let d=fresh();r.reduce(d,{type:'adventure.start',payload:{storyId:id}});assert.deepEqual(r.journal(d),[{id,title:pkg.manifest.title,location:pkg.manifest.location,status:'Active',outcome:null}]);for(const index of choices){r.reduce(d,{type:'adventure.choose',payload:{storyId:id,index}});d=JSON.parse(JSON.stringify(d));r.validate(d);}assert.deepEqual(r.journal(d),[{id,title:pkg.manifest.title,location:pkg.manifest.location,status:'Completed',outcome:pkg.manifest.outcomeSummaries[outcome]}]);assert.deepEqual(r.opportunities(d),[]);assert.equal(d.continuation.credits,1250);d.ships[0].locationId='elsewhere';assert.equal(r.journal(d).length,1);assert.throws(()=>r.reduce(d,{type:'adventure.start',payload:{storyId:id}}));});
}
