import './style.css';
import './home.css';
import {release} from './release.js';
const app=document.querySelector('#app');
app.classList.add('game-home');
const section=document.createElement('section');section.className='home-menu';
const title=document.createElement('h1');title.textContent='Farpoint Rift';
const subtitle=document.createElement('p');subtitle.textContent='A frontier adventure';
section.append(title,subtitle);
for(const label of ['New Game','Continue Game','Settings']){
 const b=document.createElement('button');b.textContent=label;b.disabled=true;section.append(b);
}
const note=document.createElement('p');note.textContent='The opening adventure is under development. Game controls will become available as their functionality is completed.';note.className='home-note';section.append(note);
const footer=document.createElement('footer');const version=document.createElement('small');version.textContent=release.increment;
const dev=document.createElement('a');dev.href='./development.html';dev.textContent='Development workspace';footer.append(version,dev);
app.append(section,footer);
