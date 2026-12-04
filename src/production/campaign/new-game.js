import {adventureRuntime} from './adventures.js';
import {assert,validate} from './state.js';
import {catalog,essentialSystems} from '../content/spacecraft.js';
import {standardEquipment} from '../content/equipment.js';
import {spacecraftDomain} from '../content/spacecraft-domain.js';
import {shipSamples} from '../spacecraft-graphics.js';
import {populate} from '../content/population.js';
import {validateCharacter} from '../content/character-identity.js';
import {species} from '../characters.js';
import {openingInitial,openingDomain,openingReducer} from '../content/opening.js';
import {continuingDomain,continuingReducer} from './continuation.js';
import {registry} from '../content/narrative.js';
import {initializeCampaign,readCampaign,commitAction} from './storage.js';
export const starterHull={id:'hull:starter-utility',name:'Utility spacecraft',family:'utility',moduleSpaces:6,powerCapacity:20,cargoCapacity:10,accommodation:4,mounts:['industrial']};
export const starterEconomy=Object.freeze({startingCredits:1000,deliveryPayment:250});
const shipDomain=spacecraftDomain(catalog([starterHull],standardEquipment));
export function campaignRuntime(pkg,adventurePackages=[]){
 const defs=registry([pkg]),base=openingDomain(defs,shipDomain);
 const validatePhase=continuingDomain(base,shipDomain);
 const adventures=adventureRuntime(adventurePackages);
 const domain=d=>{validatePhase(d);adventures.validate(d);validateCharacter(d.captain);assert(d.captain.id===d.opening.captainId,'Captain mismatch');};
 const continuing=continuingReducer(openingReducer(defs,shipDomain),domain);
 return {defs,domain,adventures,reduce:(d,a)=>{if(!a.type.startsWith('adventure.'))return continuing(d,a);domain(d);adventures.reduce(d,a);domain(d);return d;}};
}
export function newCampaign(id,input,random=Math.random){
 const name=input.name.trim();assert(name.length>0&&name.length<=60&&species.includes(input.species)&&Number.isSafeInteger(input.age)&&input.age>=18&&input.age<=120,'Invalid captain details');
 const captain=populate([],[{id:'person:captain',species:input.species,age:input.age,previousEmployment:['Caldris Station maintenance'],discipline:'Maintenance'}],random)[0];
 captain.identity.givenName=name;captain.identity.familyName=null;
 const ship={schema:1,id:'ship:wayward-star',name:'Wayward Star',hullId:starterHull.id,ownerId:null,locationId:'avelis:caldris-station',status:'active',condition:90,equipment:essentialSystems.map(role=>({id:'instance:starter-'+role,definitionId:'equipment:standard-'+role,condition:90})),visual:{...shipSamples[0].config}};
 return {schema:1,id,revision:0,receipts:[],data:{...openingInitial({captainId:captain.id,ship,...starterEconomy}),captain}};
}
export async function enterCampaign(db,runtime,initial){
 let s=await readCampaign(db);
 if(!s){assert(initial,'No saved campaign');s=await initializeCampaign(db,initial,runtime.domain);}
 validate(s,runtime.domain);
 if(!s.data.stories['an-old-favor']){const a={id:'opening-start',revision:s.revision,type:'story.start',payload:{storyId:'an-old-favor'}};s=(await commitAction(db,a,runtime.reduce,runtime.domain)).state;}
 return s;
}
export async function loadRuntime(){const r=await fetch(import.meta.env.BASE_URL+'content/stories/an-old-favor.json');assert(r.ok,'Opening content unavailable');const p=await r.json();assert(p.manifest?.id==='an-old-favor'&&p.manifest.version==='0.2','Unexpected opening content');const a=await fetch(import.meta.env.BASE_URL+'content/stories/the-missing-technician.json');assert(a.ok,'Adventure content unavailable');const q=await a.json();assert(q.manifest?.id==='the-missing-technician'&&q.manifest.version==='1.0','Unexpected adventure content');return campaignRuntime(p,[q]);}
