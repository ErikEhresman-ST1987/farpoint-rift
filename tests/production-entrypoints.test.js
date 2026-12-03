import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8');
test('game and development use separate entrypoints',()=>{
 assert.match(read('index.html'),/production\/main\.js/);
 assert.match(read('development.html'),/production\/development\.js/);
 assert.doesNotMatch(read('src/production/main.js'),/mountGallery|mountNarrativePreview|verifyFacilities/);
 assert.match(read('src/production/development.js'),/mountNarrativePreview/);
 assert.match(read('vite.config.js'),/development\.html/);
});
