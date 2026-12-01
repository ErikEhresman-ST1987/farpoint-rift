import {assert,validate} from './state.js';
import {createBackupEnvelope,parseJsonFile} from './backup-file.js';
export const maxBackupBytes=32*1024*1024;
export function exportEnvelope(state,domain){
  return createBackupEnvelope({appId:'farpoint-rift',data:validate(state,domain)});
}
export async function readBackupCandidate(file,domain){
  const b=await parseJsonFile(file,{maxBytes:maxBackupBytes});
  assert(b?.app==='farpoint-rift' && b.formatVersion===1 && typeof b.createdAt==='string' && Number.isFinite(Date.parse(b.createdAt)),'Invalid backup envelope');
  return validate(b.data,domain);
}
// Deliberately no replacement API until confirmation, compatibility and recovery policy are integrated.
