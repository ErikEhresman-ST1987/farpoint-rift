import {openCampaign,readCampaign,initializeCampaign,commitAction,recoverCampaign} from './campaign/storage.js';
import {validateDirectory,validateDefinitions} from './content/contracts.js';
export async function verify(report){
 const results=[];const check=async(name,fn)=>{try{if(!await fn())throw Error('Assertion failed');results.push('PASS '+name);}catch(e){results.push('FAIL '+name+' — '+e.message);}report(results.join('\n'));};
 const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const rejects=async p=>{try{await p;return false;}catch{return true;}};
 const name='farpoint-p01a4-test-'+crypto.randomUUID();
 const domain=d=>{if(!Number.isSafeInteger(d.credits)||d.credits<0)throw Error('Invalid credits');};
 const seed={schema:1,id:'test-only',revision:0,receipts:[],data:{credits:10}};
 const reduce=(d,a)=>({...d,credits:d.credits-a.amount});
 const action={id:'a',revision:0,type:'spend',amount:2};
 let db;
 try{
 await check('Published content files load and validate',async()=>{const load=async p=>{const r=await fetch(import.meta.env.BASE_URL+'content/'+p);if(!r.ok)throw Error('Content unavailable');return r.json();};const d=await load('directory.json'),s=await load('shared/definitions.json');return validateDirectory(d)&&s.schema===1&&validateDefinitions(s.definitions,'shared').size===s.definitions.length;});
 db=await openCampaign(name);
 await check('New database has no campaign',async()=>await readCampaign(db)===undefined);
 await check('Explicit initialization',async()=>eq(await initializeCampaign(db,seed,domain),seed));
 await check('Atomic current and previous checkpoint',async()=>{await commitAction(db,action,reduce,domain);return (await readCampaign(db)).data.credits===8&&eq(await readCampaign(db,'previous'),seed);});
 await check('Duplicate action unchanged',async()=> (await commitAction(db,action,reduce,domain)).status==='duplicate'&&(await readCampaign(db)).data.credits===8);
 await check('Invalid action preserves both snapshots',async()=>{const c=await readCampaign(db),p=await readCampaign(db,'previous');return await rejects(commitAction(db,{...action,id:'b',revision:1,amount:99},reduce,domain))&&eq(c,await readCampaign(db))&&eq(p,await readCampaign(db,'previous'));});
 await check('Concurrent stale action rejected',async()=>{const r=await Promise.allSettled(['b','c'].map(id=>commitAction(db,{...action,id,revision:1},reduce,domain)));return r.filter(x=>x.status==='fulfilled').length===1&&(await readCampaign(db)).data.credits===6;});
 await check('Close and reopen',async()=>{const c=await readCampaign(db);db.close();db=await openCampaign(name);return eq(c,await readCampaign(db));});
 await check('Initialization cannot overwrite',async()=> (await initializeCampaign(db,seed,domain)).revision===2);
 await check('Valid campaign cannot be recovered over',()=>rejects(recoverCampaign(db,domain)));
 await check('Recovery restores previous valid checkpoint',async()=>{const p=await readCampaign(db,'previous');await new Promise((resolve,reject)=>{const t=db.transaction('campaign','readwrite');t.oncomplete=resolve;t.onabort=()=>reject(t.error);t.objectStore('campaign').put({bad:true},'current');});await recoverCampaign(db,domain);return eq(p,await readCampaign(db));});
 }finally{db?.close();await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);r.onsuccess=resolve;r.onerror=()=>reject(r.error);const timeout=setTimeout(()=>reject(Error('Test cleanup did not complete within 15 seconds')),15000);r.onsuccess=()=>{clearTimeout(timeout);resolve();};r.onerror=()=>{clearTimeout(timeout);reject(r.error);};r.onblocked=()=>report(results.join('\n')+'\nWaiting for temporary database connections to close…');});}
 report(results.join('\n')+'\n\n'+results.filter(x=>x.startsWith('PASS')).length+'/'+results.length+' passed. Temporary database removed.');
}
