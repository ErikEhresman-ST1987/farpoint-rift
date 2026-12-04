import {Compiler} from 'inkjs/full';
import './style.css';import './home.css';import './bridge.css';
import {newCampaign,campaignRuntime} from './campaign/new-game.js';
import {openingView,openingChoice} from './campaign/play-opening.js';
import {continuationAction} from './campaign/continuation.js';
import {prepare,validate} from './campaign/state.js';
import {mountFacility} from './facility.js';
import {mountAdventure} from './adventure-interface.js';
const section=document.querySelector('section'),note=document.createElement('p'),storage='farpoint-adventure-preview-p03b2';
const key='interface-fixture',fixture={manifest:{schema:1,id:key,version:'1.0',title:'Interface test',contactLabel:'Test contact (preview only)',location:'avelis:halden-works',room:'engineering',outcomes:['assisted','declined']},compiled:new Compiler('Test contact: Would you help inspect this equipment?\n* [Assist]\n    Test contact: Thank you. The inspection is complete.\n    ** [Finish]\n        Inspection recorded. # outcome:assisted\n        -> END\n* [Decline]\n    Assistance declined. # outcome:declined\n    -> END').Compile().ToJson()};
(async()=>{try{
 const p=await (await fetch(import.meta.env.BASE_URL+'content/stories/an-old-favor.json')).json(),r=campaignRuntime(p,[fixture]);let s;
 const commit=(type,payload)=>{s=prepare(s,{id:'preview-'+s.revision,revision:s.revision,type,payload},r.reduce,r.domain).state;sessionStorage.setItem(storage,JSON.stringify(s));};
 function reset(){s=newCampaign('preview',{name:'Preview Captain',species:'Human',age:35},()=>.1);s=prepare(s,{id:'opening-start',revision:0,type:'story.start',payload:{storyId:'an-old-favor'}},r.reduce,r.domain).state;for(let i=0;i<30;i++){if(openingView(s,r.defs).complete)break;s=prepare(s,openingChoice(s,r.defs,0),r.reduce,r.domain).state;}s=prepare(s,continuationAction(s),r.reduce,r.domain).state;commit('facility.move',{action:'exit'});commit('facility.move',{action:'engineering'});show();}
 function show(){mountFacility(section,s,{note,home:reset,perform:async(type,payload)=>{commit(type,payload);show();},opportunities:r.adventures.opportunities(s.data),openAdventure:o=>{if(!o.resume)commit('adventure.start',{storyId:o.id});conversation();}});const h=section.querySelector('header');const b=document.createElement('button');b.textContent='Reset preview';b.onclick=reset;h.append(b);const label=document.createElement('p');label.textContent='Isolated preview — no production save access';h.prepend(label);}
 function conversation(){mountAdventure(section,s,r.adventures.view(s.data,key),{key,home:show,back:show,choose:async index=>{commit('adventure.choose',{storyId:key,index});conversation();}});}
 const saved=sessionStorage.getItem(storage);if(saved){s=JSON.parse(saved);validate(s,r.domain);show();}else reset();
}catch(e){section.textContent='Preview unavailable: '+e.message;}

})();
