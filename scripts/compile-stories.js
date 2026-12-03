import fs from 'node:fs';
import path from 'node:path';
import { Compiler } from 'inkjs/full';
const root='stories';
const output='public/content/stories';
const packages=[];
for(const dir of fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort()){
 const folder=path.join(root,dir);
 const manifest=JSON.parse(fs.readFileSync(path.join(folder,'manifest.json'),'utf8'));
 if(manifest.schema!==1||manifest.id!==dir||! /^[a-z][a-z0-9-]*$/.test(dir)||! /^[0-9]+\.[0-9]+$/.test(manifest.version)||typeof manifest.title!=='string'||!manifest.title||!Array.isArray(manifest.outcomes)||!manifest.outcomes.length||new Set(manifest.outcomes).size!==manifest.outcomes.length||manifest.outcomes.some(x=>typeof x!=='string'||! /^[a-z][a-z0-9-]*$/.test(x)))throw Error('Invalid story manifest '+dir);
 const compiled=new Compiler(fs.readFileSync(path.join(folder,'story.ink'),'utf8')).Compile().ToJson();
 packages.push({manifest,compiled});
}
fs.mkdirSync(output,{recursive:true});
for(const p of packages)fs.writeFileSync(path.join(output,p.manifest.id+'.json'),JSON.stringify(p));
fs.writeFileSync(path.join(output,'directory.json'),JSON.stringify({schema:1,entries:packages.map(p=>({id:p.manifest.id,version:p.manifest.version,file:p.manifest.id+'.json'}))}));
