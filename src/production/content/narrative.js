import { Story } from 'inkjs';
import { assert } from '../campaign/state.js';
const id=x=>typeof x==='string'&&/^[a-z][a-z0-9-]*$/.test(x);
export function registry(packages){
 const map=new Map();
 for(const p of packages){
 const m=p.manifest;
 assert(m?.schema===1&&id(m.id)&&typeof m.version==='string'&&/^\d+\.\d+$/.test(m.version)&&typeof m.title==='string'&&m.title&&Array.isArray(m.outcomes)&&m.outcomes.length&&m.outcomes.every(id)&&new Set(m.outcomes).size===m.outcomes.length&&!map.has(m.id),'Invalid story package');
 new Story(p.compiled);
 map.set(m.id,structuredClone(p));
 }
 return map;
}
function session(p,s){
 const story=new Story(p.compiled);
 if(s)story.state.LoadJson(s.ink);
 return story;
}
function advance(p,story){
 const lines=[],outcomes=[];
 let steps=0;
 while(story.canContinue){
 assert(++steps<=1000,'Narrative continuation limit');
 const line=story.Continue().trim();if(line)lines.push(line);
 for(const tag of story.currentTags??[])if(tag.startsWith('outcome:'))outcomes.push(tag.slice(8));
 }
 const complete=story.currentChoices.length===0;
 assert(complete?outcomes.length===1&&p.manifest.outcomes.includes(outcomes[0]):outcomes.length===0,'Invalid narrative outcome');
 return {version:p.manifest.version,ink:story.state.ToJson(),lines,complete,outcome:outcomes[0]??null};
}
export function narrativeDomain(defs){
 return d=>{
 assert(d.stories&&typeof d.stories==='object'&&!Array.isArray(d.stories),'Invalid story records');
 for(const [key,s] of Object.entries(d.stories)){
 const p=defs.get(key);
 assert(p&&s.version===p.manifest.version&&typeof s.ink==='string'&&Array.isArray(s.lines)&&s.lines.every(x=>typeof x==='string')&&typeof s.complete==='boolean'&&(s.complete?p.manifest.outcomes.includes(s.outcome):s.outcome===null),'Invalid story state');
 const story=session(p,s);
 assert(!story.canContinue&&s.complete===(story.currentChoices.length===0),'Invalid story continuation');
 }
 };
}
export function narrativeView(d,defs,key){
 const s=d.stories[key],p=defs.get(key);assert(s&&p,'Unknown active story');
 return {lines:[...s.lines],complete:s.complete,outcome:s.outcome,choices:session(p,s).currentChoices.map((c,index)=>({index,text:c.text}))};
}
export function narrativeReducer(defs,authorize,effect){
 const validate=narrativeDomain(defs);
 return (d,a)=>{
 validate(d);assert(typeof authorize==='function'&&authorize(a,structuredClone(d))===true,'Narrative action denied');
 const key=a.payload?.storyId,p=defs.get(key);assert(p,'Unknown story');
 const s=d.stories[key];let next;
 if(a.type==='story.start'){assert(!s,'Story already started');next=advance(p,session(p));}
 else if(a.type==='story.choose'){assert(s&&!s.complete,'Story not active');const story=session(p,s),i=a.payload.index;assert(Number.isInteger(i)&&i>=0&&i<story.currentChoices.length,'Invalid choice');story.ChooseChoiceIndex(i);next=advance(p,story);}
 else throw Error('Unknown narrative action');
 d.stories[key]=next;
 if(next.complete){assert(typeof effect==='function','Outcome handler required');effect(d,key,next.outcome);}
 validate(d);return d;
 };
}

export function narrativeVariables(d,defs,key,names){const s=d.stories[key],p=defs.get(key);assert(s&&p,'Unknown active story');const story=session(p,s);return Object.fromEntries(names.map(name=>[name,story.variablesState.$(name)]));}
