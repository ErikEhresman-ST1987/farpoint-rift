import {canonical} from '../campaign/state.js';
import {species,renderCharacter} from '../characters.js';
const require=(ok,msg)=>{if(!ok)throw Error(msg)};
const obj=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const str=x=>typeof x==='string'&&x.trim().length>0;
const id=x=>str(x)&&/^[a-z][a-z0-9-]*:[a-z][a-z0-9-]*$/.test(x);
const strings=x=>Array.isArray(x)&&x.every(str)&&new Set(x).size===x.length;
const records=(x,fn)=>Array.isArray(x)&&x.every(fn);
export function validateCharacter(c){
 canonical(c);
 require(obj(c)&&c.schema===1&&id(c.id),'Invalid character identity');
 const i=c.identity,b=c.background;
 require(obj(i)&&str(i.givenName)&&(i.familyName===null||str(i.familyName))&&species.includes(i.species)&&Number.isSafeInteger(i.age)&&i.age>=0&&obj(i.appearance),'Invalid identity');
 require(i.appearance.species===i.species&&!('outfit' in i.appearance)&&!('accessory' in i.appearance)&&!('expression' in i.appearance)&&!('motion' in i.appearance)&&!('name' in i.appearance)&&!('id' in i.appearance),'Invalid permanent appearance');
 renderCharacter({...i.appearance,name:'Validation',outfit:'civilian'},'validation');
 require(obj(b)&&(b.birthplace===null||id(b.birthplace))&&strings(b.elements)&&strings(b.previousEmployment)&&strings(b.history),'Invalid background');
 require(strings(c.personality)&&c.personality.length>=2,'Invalid personality');
 require(!(['reserved','outgoing'].every(t=>c.personality.includes(t))||['patient','impatient'].every(t=>c.personality.includes(t))),'Conflicting personality');
 require(records(c.expertise,e=>obj(e)&&str(e.discipline)&&Number.isInteger(e.proficiency)&&e.proficiency>=1&&e.proficiency<=5)&&new Set(c.expertise.map(e=>e.discipline)).size===c.expertise.length,'Invalid expertise');
 require(records(c.aspirations,a=>obj(a)&&str(a.goal)&&['active','fulfilled','abandoned'].includes(a.status)),'Invalid aspirations');
 require(records(c.relationships,r=>obj(r)&&id(r.personId)&&r.personId!==c.id&&str(r.category)&&strings(r.history)),'Invalid relationships');
 return c;
}
export function createCharacter(data){return validateCharacter(structuredClone({...data,schema:1}));}
