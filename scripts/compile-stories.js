import fs from 'node:fs';
import path from 'node:path';
import { Compiler } from 'inkjs/full';
const root='stories';
const output='public/content/stories';
const packages=[];
for(const dir of fs.readdirSync(root,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>d.name).sort()){
 const folder=path.join(root,dir);
 const hasManifest=fs.existsSync(path.join(folder,'manifest.json')),hasInk=fs.existsSync(path.join(folder,'story.ink'));
 if(!hasManifest&&!hasInk)continue;
 if(!hasManifest||!hasInk)throw Error('Incomplete playable story '+dir);
 const manifest=JSON.parse(fs.readFileSync(path.join(folder,'manifest.json'),'utf8'));
 if(manifest.schema!==1||manifest.id!==dir||! /^[a-z][a-z0-9-]*$/.test(dir)||! /^[0-9]+\.[0-9]+$/.test(manifest.version)||typeof manifest.title!=='string'||!manifest.title||!Array.isArray(manifest.outcomes)||!manifest.outcomes.length||new Set(manifest.outcomes).size!==manifest.outcomes.length||manifest.outcomes.some(x=>typeof x!=='string'||! /^[a-z][a-z0-9-]*$/.test(x)))throw Error('Invalid story manifest '+dir);
 let compiled;
 try {
  const compiler=new Compiler(fs.readFileSync(path.join(folder,'story.ink'),'utf8'),{errorHandler:(message,type)=>console.error(dir+': '+message)});
  compiled=compiler.Compile().ToJson();
 } catch(error) {
  console.error('Story compilation failed: '+dir+': '+error.message);
  process.exit(1);
 }
 packages.push({manifest,compiled});
}
fs.mkdirSync(output,{recursive:true});
for(const p of packages)fs.writeFileSync(path.join(output,p.manifest.id+'.json'),JSON.stringify(p));
fs.writeFileSync(path.join(output,'directory.json'),JSON.stringify({schema:1,entries:packages.filter(p=>p.manifest.id!=='verification').map(p=>({id:p.manifest.id,version:p.manifest.version,file:p.manifest.id+'.json'}))}));
