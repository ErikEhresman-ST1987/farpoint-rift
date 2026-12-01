import {samples,renderCharacter,wardrobe,accessories,expressions} from './characters.js';
import {createCharacter,validateCharacter} from './content/character-identity.js';
export function characterFixtures(){return samples.map((p,i)=>{const {id,name,role,outfit,...appearance}=p;return createCharacter({id:'test:person-'+(i+1),identity:{givenName:name,familyName:null,species:p.species,age:35,appearance},background:{birthplace:null,elements:[],previousEmployment:[],history:[]},personality:['cautious','compassionate'],expertise:[],aspirations:[],relationships:[]});});}
export function characterDomain(d){if(!Array.isArray(d.people)||new Set(d.people.map(c=>c.id)).size!==d.people.length)throw Error('Invalid people');d.people.forEach(validateCharacter);}
export function fixtureState(){return {schema:1,id:'graphics-test',revision:0,receipts:[],data:{people:characterFixtures()}};}
export function renderFixture(c,i,portrait=true){return renderCharacter({...c.identity.appearance,name:c.identity.givenName,outfit:wardrobe[i%wardrobe.length],accessory:accessories[i%accessories.length],expression:expressions[i%expressions.length]},'integrated-'+i,portrait);}
