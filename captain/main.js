import {openCampaign,initializeCampaign,commitAction,readCampaign,recoverCampaign} from '../src/production/campaign/storage.js';
import {validate} from '../src/production/campaign/state.js';
import {chartMarkup} from '../src/production/navigation-chart.js';
import {workshop} from '../graphics-lab/visual.js';
import {readings,configs} from '../graphics-lab/rules.js';
import {sites,initial,domain,reduce,thermal,navigationGuidance} from './domain.js';
const $=id=>document.getElementById(id);let db,s,busy=false,room='bridge',pendingCourse=null,clock=0;
const status=m=>$('status').textContent=m;
function render(){const d=s.data;$('rooms').hidden=false;$('bridge').hidden=room!=='bridge';$('engineering').hidden=room!=='engineering';$('location').textContent=sites.find(x=>x.id===d.ship.location).name+' · '+({dock:'Docked',land:'Landed',free:'In space'}[d.berth]);$('gauges').replaceChildren(...[['Fuel',d.fuel+'%'],['Hull',d.hullHalf/2+'%'],['Credits',d.credits],['Ship time',d.hours+' h']].map(([k,v])=>{let e=document.createElement('div'),n=document.createElement('strong');e.textContent=k;n.textContent=v;e.append(n);return e}));const active=document.activeElement?.dataset.destination;
const target=pendingCourse??d.course;
const select=$('destination');
select.replaceChildren(new Option('Choose destination…',''),...sites.filter(x=>x.id!==d.ship.location).map(x=>new Option(x.name,x.id)));
select.options[0].disabled=true;select.value=target??'';select.disabled=busy;
$('course').textContent='Course: '+(sites.find(x=>x.id===target)?.name??'None')+(pendingCourse?' · Saving…':'');
const cue=navigationGuidance(d);
$('nextAction').textContent=busy?'Saving — please wait…':cue.message;
$('nextAction').classList.toggle('caution',!busy&&cue.caution);
for(const e of document.querySelectorAll('#actions button')){
 const action=e.dataset.action, isNext=!busy&&cue.next===action;
 e.disabled=busy||!cue.allowed[action];
 e.classList.toggle('next-action',isNext);
 e.textContent=cue.labels[action]+(isNext?' · Next':'');
}
drawChart(active);drawThermal();}
async function send(type,operation){if(busy||!s)return;if(type==='plot')pendingCourse=operation;busy=true;render();try{const a={id:crypto.randomUUID(),revision:s.revision,type,...(type==='thermal'?{operation}:{}),...(type==='plot'?{destination:operation}:{})};const p=await commitAction(db,a,reduce,domain);s=p.state;status('Saved · '+type+' complete');}catch(e){status((type==='plot'?'Course not saved · ':'')+e.message+' — reload to refresh saved state.');}finally{pendingCourse=null;busy=false;render()}}
for(const e of document.querySelectorAll('button[data-action]'))e.addEventListener('click',()=>send(e.dataset.action));
$('recover').onclick=async()=>{if(!confirm('Restore the previous valid checkpoint?'))return;try{await recoverCampaign(db,domain);s=validate(await readCampaign(db),domain);$('recover').hidden=true;render();status('Previous checkpoint restored.')}catch(e){status(e.message)}};
async function startup(){try{db=await openCampaign('farpoint-rift-redesign-captain-v1');s=await initializeCampaign(db,initial(),domain);if(thermal(s.data).stable&&!thermal(s.data).done){const p=await commitAction(db,{id:crypto.randomUUID(),revision:s.revision,type:'thermal',operation:{type:'suspend'}},reduce,domain);s=p.state;}render();status('Campaign ready · saved locally');}catch(e){status('Campaign unavailable: '+e.message);if(db)$('recover').hidden=false}}
startup();

function chooseDestination(id){
 if(!s||busy)return;
 if(!sites.some(x=>x.id===id&&x.id!==s.data.ship.location)||id===s.data.course){$('destination').value=s.data.course??'';return;}
 return send('plot',id);
}
function drawChart(active){
 const d=s.data, target=pendingCourse??d.course;
 const nodes=sites.map(x=>({...x,current:x.id===d.ship.location}));
 $('chart').innerHTML=chartMarkup(nodes,target);
 $('selection').textContent=pendingCourse?'Saving selected course…':target?'Course saved · green line marks route.':'Select a destination; gold marks your location.';
 for(const e of $('chart').querySelectorAll('[data-destination]')){
  if(busy)e.setAttribute('aria-disabled','true');
  const choose=()=>{if(e.getAttribute('aria-disabled')!=='true')chooseDestination(e.dataset.destination)};
  e.onclick=choose;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();choose()}};
  if(active===e.dataset.destination)e.focus({preventScroll:true});
 }
}
$('destination').onchange=()=>chooseDestination($('destination').value);
$('bridgeArt').innerHTML='<svg viewBox="0 0 800 190" aria-label="Utility vessel bridge"><defs><linearGradient id="cbmetal" x2="0" y2="1"><stop stop-color="#8396a0"/><stop offset="1" stop-color="#253b49"/></linearGradient></defs><rect width="800" height="190" fill="url(#cbmetal)"/><path d="M65 15H735L775 112H25Z" fill="#091c2a" stroke="#9ab1bd" stroke-width="5"/>'+Array.from({length:48},(_,i)=>'<circle cx="'+(70+i*97%660)+'" cy="'+(22+i*31%80)+'" r="1" fill="#d4e8f2"/>').join('')+'<path d="M0 112L800 112V190H0Z" fill="#344d5b"/><g role="button" tabindex="0" data-room="nav" aria-label="Navigation console"><rect x="40" y="120" width="320" height="60" rx="7" fill="#102c3b" stroke="#8cb8c5"/><text x="200" y="155" fill="#b6e4df" text-anchor="middle" font-size="22">NAVIGATION</text></g><g role="button" tabindex="0" data-room="engineering" aria-label="Engineering bay"><rect x="440" y="120" width="320" height="60" rx="7" fill="#102c3b" stroke="#8cb8c5"/><text x="600" y="155" fill="#b6e4df" text-anchor="middle" font-size="22">ENGINEERING →</text></g></svg>';
$('scene').innerHTML=workshop('captainThermal');
async function changeRoom(next){if(busy||!s)return;if(room==='engineering'&&next!=='engineering'&&!thermal(s.data).done)await send('thermal',{type:'suspend'});room=next;clock=performance.now();render();}
$('goBridge').onclick=()=>changeRoom('bridge');$('goEngineering').onclick=()=>changeRoom('engineering');
for(const e of $('bridgeArt').querySelectorAll('[data-room]')){const go=()=>e.dataset.room==='engineering'?changeRoom('engineering'):$('chart').scrollIntoView({block:'nearest'});e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}}
function drawThermal(){const t=thermal(s.data),v=readings(t),c=configs[t.mode];$('scene').classList.toggle('running',room==='engineering'&&t.online&&!document.hidden);$('scene').querySelector('[data-unit-light]').setAttribute('fill',t.done?'#8fe0b6':t.online?'#e8bc68':'#63727a');$('scene').querySelector('[data-unit-text]').textContent=t.done?'VERIFIED':t.online?'RUNNING':'STANDBY';$('engStatus').textContent=t.message;$('power').textContent=t.online?'Stop unit':'Start unit';$('pv').textContent=t.power;$('cv').textContent=t.cooling;$('powerRange').value=t.power;$('coolingRange').value=t.cooling;$('meters').innerHTML=[['Temperature',v.heat,c.target],['Flow',v.flow,c.flow],['Output',v.output,50]].map(([n,x,y],i)=>'<div><small>'+n+'</small><strong class="'+((i===2?x>=y:Math.abs(x-y)<=c.tolerance)?'good':'warn')+'">'+x+'</strong><small>Target '+(i===2?'≥ '+y:y+' ± '+c.tolerance)+'</small></div>').join('');$('progress').textContent='Spares: '+t.spares+' · Stability: '+t.stable+'/5'+(t.done?' · Ship thermal unit restored and saved':'');for(const e of $('scene').querySelectorAll('[data-component]')){let p=e.dataset.component;e.querySelector('[data-indicator]').setAttribute('fill',t.tested.includes(p)?(t.fault===p?'#ffbf65':'#8fe0b6'):'#8296a2');e.setAttribute('aria-disabled',String(t.done||busy));}for(const e of $('engineering').querySelectorAll('button,input'))e.disabled=t.done||busy;}
const op=a=>{clock=performance.now();return send('thermal',a)};
$('power').onclick=()=>op({type:'toggle'});for(const [id,key] of [['powerRange','power'],['coolingRange','cooling']])$(id).onchange=e=>op({type:'adjust',key,value:+e.target.value});for(const e of document.querySelectorAll('[data-test]'))e.onclick=()=>op({type:'test',part:e.dataset.test});for(const e of document.querySelectorAll('[data-replace]'))e.onclick=()=>op({type:'replace',part:e.dataset.replace});for(const e of $('scene').querySelectorAll('[data-component]')){const go=()=>{if(!busy&&!thermal(s.data).done)op({type:'test',part:e.dataset.component})};e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}}}
setInterval(()=>{if(s&&!busy&&room==='engineering'&&!document.hidden&&thermal(s.data).online&&!thermal(s.data).done&&performance.now()-clock>=1000)op({type:'tick'})},250);
document.addEventListener('visibilitychange',()=>{clock=performance.now();if(s&&!busy&&!thermal(s.data).done)send('thermal',{type:'suspend'})});
