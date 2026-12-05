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
 const adventures=adventureRuntime(adventurePackages,starterHull);
 const domain=d=>{validatePhase(d);adventures.validate(d);validateCharacter(d.captain);assert(d.captain.id===d.opening.captainId,'Captain mismatch');};
 const continuing=continuingReducer(openingReducer(defs,shipDomain),domain);
 return {defs,domain,adventures,reduce:(d,a)=>{if(!a.type.startsWith('adventure.')){const result=continuing(d,a);if(a.type==='travel.engage'){adventures.selectEncounter(result);domain(result);}return result;}domain(d);adventures.reduce(d,a);domain(d);return d;}};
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
export async function loadStoryPackages(fetcher,base){
 const read=async file=>{const r=await fetcher(base+'content/stories/'+file);assert(r.ok,'Story content unavailable: '+file);return r.json();};
 const directory=await read('directory.json');
 assert(directory?.schema===1&&Array.isArray(directory.entries),'Invalid story directory');
 const seen=new Set();
 for(const e of directory.entries){assert(e&&typeof e.id==='string'&&/^[a-z][a-z0-9-]*$/.test(e.id)&&typeof e.version==='string'&&/^\d+\.\d+$/.test(e.version)&&e.file===e.id+'.json'&&!seen.has(e.id),'Invalid story directory entry');seen.add(e.id);}
 assert(seen.has('an-old-favor')&&seen.has('the-missing-technician'),'Required story missing');
 const packages=await Promise.all(directory.entries.map(async e=>{const p=await read(e.file);assert(p.manifest?.id===e.id&&p.manifest.version===e.version,'Unexpected story content');return p;}));
 registry(packages);
 const opening=packages.find(p=>p.manifest.id==='an-old-favor');
 assert(opening.manifest.version==='0.2','Unexpected opening content');
 assert(packages.find(p=>p.manifest.id==='the-missing-technician').manifest.version==='1.0','Unexpected existing adventure content');
 return {opening,adventures:packages.filter(p=>p!==opening)};
}
export async function loadRuntime(){const {opening,adventures}=await loadStoryPackages(fetch,import.meta.env.BASE_URL);return campaignRuntime(opening,adventures);}
