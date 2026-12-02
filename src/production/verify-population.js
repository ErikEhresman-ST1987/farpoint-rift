import {initial,add,move,requests,populationDomain,reducePopulation,populationAt} from './population-verification-fixtures.js';
import {planPopulation} from './content/population-domain.js';
import {openCampaign,initializeCampaign,commitAction,readCampaign} from './campaign/storage.js';
import {exportEnvelope,readBackupCandidate} from './campaign/backup.js';
import {serializeBackup} from './campaign/backup-file.js';
export async function verifyPopulation(report){
 const name='farpoint-population-test-'+crypto.randomUUID(),lines=[];let db,s,a,n;
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const check=async(label,fn)=>{try{if(!await fn())throw Error('Assertion failed');lines.push('PASS '+label);}catch(e){lines.push('FAIL '+label+' — '+e.message);}report(lines.join('\n'));};
 try{db=await openCampaign(name);s=await initializeCampaign(db,initial(),populationDomain);a=add(s);
 await check('Atomic population creation and three place assignments',async()=>{const r=await commitAction(db,a,reducePopulation,populationDomain);s=r.state;return r.status==='committed'&&s.data.places.every(p=>populationAt(s.data,p.id).length===1);});
 await check('Close and reopen preserves population',async()=>{db.close();db=await openCampaign(name);return eq(await readCampaign(db),s);});
 await check('Revisit and duplicate action preserve identities',async()=>eq(planPopulation(s.data,requests,()=>{throw Error('Unexpected generation')}),{people:[],assignments:[]})&&(await commitAction(db,a,reducePopulation,populationDomain)).status==='duplicate');
 await check('Reassignment preserves identity and previous snapshot',async()=>{n=(await commitAction(db,move(s),reducePopulation,populationDomain)).state;return eq(n.data.people.map(c=>c.identity),s.data.people.map(c=>c.identity))&&populationAt(n.data,'test:ship').length===2&&eq(await readCampaign(db,'previous'),s);});
 await check('JSON backup preserves population and assignments',async()=>eq(await readBackupCandidate(new Blob([serializeBackup(exportEnvelope(n,populationDomain))]),populationDomain),n));
 }finally{db?.close();await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);const t=setTimeout(()=>reject(Error('Cleanup timeout')),15000);r.onsuccess=()=>{clearTimeout(t);resolve();};r.onerror=()=>{clearTimeout(t);reject(r.error);};});}
 report(lines.join('\n')+'\n\n'+lines.filter(x=>x.startsWith('PASS')).length+'/5 passed. Temporary database removed.');
}
