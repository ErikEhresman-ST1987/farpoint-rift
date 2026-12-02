import {populationState,planPopulation,reducePopulation,populationDomain,populationAt} from './content/population-domain.js';
export {reducePopulation,populationDomain,populationAt};
export const places=[{id:'test:station',kind:'facility'},{id:'test:settlement',kind:'location'},{id:'test:ship',kind:'ship'}];
export const requests=[{id:'test:mechanic',species:'Human',age:35,placeId:'test:station',occupation:'Mechanic',discipline:'engineering'},{id:'test:pilot',species:'Velari',age:35,placeId:'test:ship',occupation:'Pilot',discipline:'piloting'},{id:'test:merchant',species:'Tavren',age:35,placeId:'test:settlement',occupation:'Merchant',discipline:'commerce'}];
export const initial=()=>populationState('population-test',places);
export const add=(s,rs=requests)=>({id:'add-'+s.revision,type:'population.add',revision:s.revision,payload:planPopulation(s.data,rs)});
export const move=s=>({id:'move-'+s.revision,type:'population.reassign',revision:s.revision,payload:{personId:'test:mechanic',placeId:'test:ship',occupation:'Crew mechanic'}});
