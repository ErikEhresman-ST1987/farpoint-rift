import {initial,domain,reduce,defs,install,paint,invalid} from './spacecraft-verification-fixtures.js';
import {openCampaign,initializeCampaign,commitAction,readCampaign} from './campaign/storage.js';
import {exportEnvelope,readBackupCandidate} from './campaign/backup.js';
import {serializeBackup} from './campaign/backup-file.js';
import {equipmentCapabilities} from './content/equipment.js';
import {effectiveAppearance} from './content/spacecraft-domain.js';
import {renderShip} from './spacecraft-graphics.js';
export async function verifySpacecraft(report){const name='farpoint-spacecraft-test-'+crypto.randomUUID(),lines=[];let db,s,a,n;const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const check=async(label,fn)=>{try{if(!await fn())throw Error('Assertion failed');lines.push('PASS '+label);}catch(e){lines.push('FAIL '+label+' — '+e.message);}report(lines.join('\n'));};
try{db=await openCampaign(name);s=await initializeCampaign(db,initial(),domain);a=install(s);
await check('Atomic installation and gas capability',async()=>{const r=await commitAction(db,a,reduce,domain);s=r.state;return r.status==='committed'&&s.data.stock.length===1&&equipmentCapabilities(s.data.ships[0],defs).gasHarvesting;});
await check('Equipment-linked survey appearance',()=>effectiveAppearance(s.data.ships[0],defs).utility==='sensor');
await check('Independent hull and accent paint committed',async()=>{n=(await commitAction(db,paint(s),reduce,domain)).state;return n.data.ships[0].visual.finish==='copper'&&n.data.ships[0].visual.palette==='teal'&&eq(await readCampaign(db,'previous'),s);});
await check('Invalid installation leaves saved state unchanged',async()=>{try{await commitAction(db,invalid(n),reduce,domain);return false;}catch{return eq(await readCampaign(db),n)&&eq(await readCampaign(db,'previous'),s);}});
await check('Close and reopen preserves ship and identical rendering',async()=>{const before=renderShip(effectiveAppearance(n.data.ships[0],defs),'check');db.close();db=await openCampaign(name);const reopened=await readCampaign(db);domain(reopened.data);return eq(reopened,n)&&before===renderShip(effectiveAppearance(reopened.data.ships[0],defs),'check');});
await check('Duplicate action and portable JSON preserve state',async()=>{const r=await commitAction(db,a,reduce,domain);return r.status==='duplicate'&&eq(r.state,n)&&eq(await readBackupCandidate(new Blob([serializeBackup(exportEnvelope(n,domain))]),domain),n);});
}finally{db?.close();await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);const t=setTimeout(()=>reject(Error('Cleanup timeout')),15000);r.onsuccess=()=>{clearTimeout(t);resolve();};r.onerror=()=>{clearTimeout(t);reject(r.error);};});}report(lines.join('\n')+'\n\n'+lines.filter(x=>x.startsWith('PASS')).length+'/6 passed. Temporary database removed.');}
