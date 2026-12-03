import {registry,narrativeDomain,narrativeReducer,narrativeView} from './content/narrative.js';
import {openCampaign,initializeCampaign,commitAction,readCampaign} from './campaign/storage.js';
import {exportEnvelope,readBackupCandidate} from './campaign/backup.js';
import {serializeBackup} from './campaign/backup-file.js';
import {canonical} from './campaign/state.js';
export function mountNarrativePreview(app){
 const panel=document.createElement('section'),heading=document.createElement('h2'),start=document.createElement('button'),body=document.createElement('div'),report=document.createElement('pre');
 heading.textContent='Ink narrative verification (not campaign)';start.textContent='Start narrative test';report.style.whiteSpace='pre-wrap';panel.append(heading,start,body,report);app.insertBefore(panel,app.children[3]);
 start.onclick=async()=>{
 start.disabled=true;body.replaceChildren();report.textContent='Loading…';
 const name='farpoint-ink-test-'+crypto.randomUUID();let db;
 const lines=[];const check=(label,ok)=>{lines.push((ok?'PASS ':'FAIL ')+label);report.textContent=lines.join('\n');};
 const cleanup=async()=>{db?.close();await new Promise((resolve,reject)=>{const r=indexedDB.deleteDatabase(name);r.onsuccess=resolve;r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('Cleanup blocked'));});start.disabled=false;};
 try{
 const base=new URL(import.meta.env.BASE_URL+'content/stories/',location.origin);
 const load=async file=>{const r=await fetch(new URL(file,base),{cache:'no-store'});if(!r.ok)throw Error('Story download failed');return r.json();};
 const dir=await load('directory.json');
 if(dir.schema!==1||!Array.isArray(dir.entries)||new Set(dir.entries.map(e=>e.id)).size!==dir.entries.length)throw Error('Invalid directory');
 const entry=dir.entries.find(e=>e.id==='verification');
 if(!entry||entry.file!=='verification.json')throw Error('Missing verification package');
 const pkg=await load(entry.file);
 if(pkg.manifest.id!==entry.id||pkg.manifest.version!==entry.version)throw Error('Package mismatch');
 const defs=registry([pkg]),domain=narrativeDomain(defs),reduce=narrativeReducer(defs,a=>a.id.startsWith('test-'),(d,k,o)=>{d.result=o;});
 check('Download and validate Ink package',true);
 db=await openCampaign(name);
 let s=await initializeCampaign(db,{schema:1,id:name,revision:0,receipts:[],data:{stories:{}}},domain);
 const a={id:'test-start',revision:0,type:'story.start',payload:{storyId:'verification'}};
 s=(await commitAction(db,a,reduce,domain)).state;
 const view=narrativeView(s.data,defs,'verification');
 check('Start story and render two choices',view.choices.length===2);
 db.close();db=await openCampaign(name);
 check('Reopen active story',canonical(narrativeView((await readCampaign(db)).data,defs,'verification'))===canonical(view));
 const before=s,previous=await readCampaign(db,'previous');let rejected=false;
 try{await commitAction(db,{id:'test-invalid',revision:s.revision,type:'story.choose',payload:{storyId:'verification',index:99}},reduce,domain);}catch{rejected=true;}
 check('Invalid choice preserves both snapshots',rejected&&canonical(await readCampaign(db))===canonical(before)&&canonical(await readCampaign(db,'previous'))===canonical(previous));
 const text=document.createElement('p');text.textContent=view.lines.join(' ');body.append(text);
 for(const choice of view.choices){const b=document.createElement('button');b.textContent=choice.text;body.append(b);b.onclick=async()=>{
 for(const el of body.querySelectorAll('button'))el.disabled=true;
 try{
 const action={id:'test-choice',revision:s.revision,type:'story.choose',payload:{storyId:'verification',index:choice.index}};
 s=(await commitAction(db,action,reduce,domain)).state;
 const final=narrativeView(s.data,defs,'verification');
 const expected=['helped','declined'][choice.index];
 check('Selected outcome committed with story',final.complete&&final.outcome===expected&&s.data.result===expected);
 check('Duplicate choice does not replay outcome',(await commitAction(db,action,reduce,domain)).status==='duplicate');
 db.close();db=await openCampaign(name);
 check('Reopen completed story',canonical(await readCampaign(db))===canonical(s));
 check('JSON backup candidate',canonical(await readBackupCandidate(new Blob([serializeBackup(exportEnvelope(s,domain))]),domain))===canonical(s));
 body.replaceChildren();const p=document.createElement('p');p.textContent=final.lines.join(' ');body.append(p);
 await cleanup();report.textContent+='\n\n'+lines.filter(x=>x.startsWith('PASS')).length+'/8 passed. Temporary database removed.';
 }catch(e){report.textContent+='\nError: '+e.message;await cleanup();}
 };}
 }catch(e){report.textContent+='\nError: '+e.message;await cleanup();}
 };
}
