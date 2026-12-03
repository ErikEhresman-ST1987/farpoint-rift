import test from 'node:test';
import assert from 'node:assert/strict';
import {merath,renderPlanet} from '../src/production/planet-graphics.js';
test('G01a stable explicit configuration and deterministic rendering',()=>{assert.equal(renderPlanet(merath,'a'),renderPlanet(JSON.parse(JSON.stringify(merath)),'a'));});
test('G01a local definition IDs and references',()=>{const a=renderPlanet(merath,'a'),b=renderPlanet(merath,'b');const ids=s=>[...s.matchAll(/id="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set([...ids(a),...ids(b)]).size,ids(a).length+ids(b).length);for(const s of [a,b])for(const m of s.matchAll(/url\(#([^)]*)\)/g))assert.ok(ids(s).includes(m[1]));});
test('G01a rejects invalid components and placement',()=>{assert.throws(()=>renderPlanet({...merath,geography:'missing'},'a'));assert.throws(()=>renderPlanet(merath,'bad id'));assert.throws(()=>renderPlanet(merath,'a',{r:0}));});
test('G01a scalable and label-free',()=>{const s=renderPlanet(merath,'a',{x:600,y:245,r:185});assert.ok(s.includes('translate(600 245) scale(1.85)'));assert.ok(!s.includes('<text'));});
