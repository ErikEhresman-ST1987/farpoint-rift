import {assert} from '../campaign/state.js';
import {validateInventory,reconfigure,equipmentRoles} from './equipment.js';
import {renderShip} from '../spacecraft-graphics.js';
export function spacecraftDomain(defs){return d=>{validateInventory(d,defs);for(const s of d.ships){assert(s.visual&&typeof s.visual==='object','Missing ship appearance');renderShip(s.visual,'validate');}};}
export function spacecraftReducer(defs,authorize){const validate=spacecraftDomain(defs);return (d,a)=>{validate(d);if(a.type==='ship.reconfigure')d=reconfigure(d,a.payload,defs,authorize);else if(a.type==='ship.paint'){const p=a.payload,s=d.ships.find(x=>x.id===p.shipId);assert(s&&s.ownerId===p.ownerId&&['active','stored'].includes(s.status)&&authorize(p,d)===true,'Paint not authorized');s.visual={...s.visual,finish:p.finish,palette:p.palette};}else throw Error('Unknown spacecraft action');validate(d);return d;};}
export function effectiveAppearance(s,defs){const roles=equipmentRoles(s,defs);return {...s.visual,utility:roles.has('medical')?'rescue':roles.has('laboratory')?'lab':roles.has('survey')?'sensor':s.visual.utility};}
