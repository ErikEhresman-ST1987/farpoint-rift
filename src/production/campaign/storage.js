import {assert,validate,prepare} from './state.js';
export const databaseName='farpoint-rift-campaign';
const request=r=>new Promise((resolve,reject)=>{r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});
export function openCampaign(name=databaseName){
  return new Promise((resolve,reject)=>{
    const r=indexedDB.open(name,1);
    let blocked=false;
    r.onupgradeneeded=()=>r.result.createObjectStore('campaign');
    r.onblocked=()=>{blocked=true;reject(Error('Campaign database blocked'));};
    r.onerror=()=>reject(r.error);
    r.onsuccess=()=>{const db=r.result;if(blocked){db.close();return;}db.onversionchange=()=>db.close();resolve(db);};
  });
}
export const readCampaign=(db,key='current')=>request(db.transaction('campaign').objectStore('campaign').get(key));
function transact(db,fn){
  return new Promise((resolve,reject)=>{
    const t=db.transaction('campaign','readwrite',{durability:'strict'}),s=t.objectStore('campaign');
    let result,error;
    const fail=e=>{error=e;t.abort();};
    t.oncomplete=()=>resolve(result);
    t.onabort=()=>reject(error||t.error||Error('Campaign transaction aborted'));
    const r=s.get('current');
    r.onsuccess=()=>{try{result=fn(s,r.result,t,fail);}catch(e){fail(e);}};
  });
}
export function initializeCampaign(db,initial,domain){
  return transact(db,(s,current)=>{
    if(current!==undefined)return validate(current,domain);
    const n=validate(structuredClone(initial),domain);
    assert(n.revision===0,'New campaign must start at revision zero');
    s.put(n,'current');return n;
  });
}
export function commitAction(db,a,reduce,domain){
  const action=structuredClone(a);
  return transact(db,(s,current)=>{
    const p=prepare(current,action,reduce,domain);
    if(p.status==='committed'){s.put(current,'previous');s.put(p.state,'current');}
    return p;
  });
}
export function recoverCampaign(db,domain){
  return transact(db,(s,current,t,fail)=>{
    let valid=false;
    try{validate(current,domain);valid=true;}catch{}
    assert(!valid,'Current campaign is valid');
    const r=s.get('previous');
    r.onsuccess=()=>{try{s.put(validate(r.result,domain),'current');}catch(e){fail(e);}};
  });
}
