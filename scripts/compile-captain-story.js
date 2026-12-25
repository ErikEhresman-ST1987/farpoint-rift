import fs from 'node:fs';
import {Compiler} from 'inkjs/full';
import {registry,narrativeReducer,narrativeView} from '../src/production/content/narrative.js';
const id='room-for-tomorrow',root='captain-stories/'+id;
const manifest=JSON.parse(fs.readFileSync(root+'/manifest.json','utf8'));
if(manifest.id!==id||manifest.version!=='0.1'||manifest.outcomes.join(',')!=='archive,nursery')throw Error('Unexpected captain story contract');
const compiled=new Compiler(fs.readFileSync(root+'/story.ink','utf8'),{errorHandler:m=>console.error(m)}).Compile().ToJson();
const p={manifest,compiled},defs=registry([p]);
const step=narrativeReducer(defs,()=>true,()=>{});
for(const [index,outcome] of manifest.outcomes.entries()){
 const d={stories:{}};step(d,{type:'story.start',payload:{storyId:id}});
 if(narrativeView(d,defs,id).choices.length!==2)throw Error('Unexpected captain choices');
 step(d,{type:'story.choose',payload:{storyId:id,index}});
 if(d.stories[id].outcome!==outcome)throw Error('Unexpected captain outcome');
}
fs.mkdirSync('captain/generated',{recursive:true});
fs.writeFileSync('captain/generated/'+id+'.json',JSON.stringify(p));
