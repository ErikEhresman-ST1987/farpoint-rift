import {fixtureState,characterDomain,renderFixture} from './character-verification-fixtures.js';
import {openCampaign,initializeCampaign,readCampaign} from './campaign/storage.js';
import {exportEnvelope,readBackupCandidate} from './campaign/backup.js';
import {serializeBackup} from './campaign/backup-file.js';
export async function verifyGraphics(report){
 const lines=[],eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),name='farpoint-graphics-test-'+crypto.randomUUID();let db,host;
 const check=async(label,fn)=>{try{if(!await fn())throw Error('Assertion failed');lines.push('PASS '+label);}catch(e){lines.push('FAIL '+label+' — '+e.message);}report(lines.join('\n'));};
 const seed=fixtureState();let restored;
 try{
 db=await openCampaign(name);
 await check('60 identities saved to isolated IndexedDB',async()=>eq(await initializeCampaign(db,seed,characterDomain),seed));
 await check('Close and reopen preserves all identities',async()=>{db.close();db=await openCampaign(name);restored=await readCampaign(db);return eq(restored,seed);});
 await check('JSON backup candidate preserves all identities',async()=>{const file=new File([serializeBackup(exportEnvelope(restored,characterDomain))],'graphics-test.json',{type:'application/json'});return eq(await readBackupCandidate(file,characterDomain),seed);});
 await check('Restored full figures and portraits render identically',()=>seed.data.people.every((c,i)=>[true,false].every(p=>renderFixture(c,i,p)===renderFixture(restored.data.people[i],i,p))));
 await check('120 portrait instances insert and lay out',()=>{host=document.createElement('div');host.style.cssText='position:absolute;left:-10000px;top:0;width:800px;display:grid;grid-template-columns:repeat(10,1fr)';document.body.append(host);const start=performance.now();host.innerHTML=Array.from({length:120},(_,i)=>renderFixture(seed.data.people[i%60],i)).join('');host.querySelectorAll('svg').forEach(s=>{s.style.width='80px';s.style.height='100px';});const height=host.getBoundingClientRect().height;lines.push('INFO 120 portrait render/insertion/layout: '+(performance.now()-start).toFixed(1)+' ms (single sample, not frame rate)');const ids=[...host.querySelectorAll('[id]')].map(e=>e.id);return height>0&&host.querySelectorAll('svg').length===120&&new Set(ids).size===ids.length;});
 }finally{host?.remove();db?.close();await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);const timer=setTimeout(()=>reject(Error('Temporary database cleanup timed out')),15000);r.onsuccess=()=>{clearTimeout(timer);resolve();};r.onerror=()=>{clearTimeout(timer);reject(r.error);};});}
 report(lines.join('\n')+'\n\n'+lines.filter(x=>x.startsWith('PASS')).length+'/5 passed. Temporary database removed.');
}
