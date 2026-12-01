import {samples,species,wardrobe,accessories,renderCharacter} from './characters.js';
export function mountGallery(root){
 const section=document.createElement('section');section.className='species-gallery';section.innerHTML='<h2>Production species gallery</h2><p>60 appearance samples, not named campaign inhabitants.</p><button type="button" data-view>Show portraits</button><div data-grid></div><h2>Clothing comparison</h2><label>Character <select data-person></select></label> <label>Outfit <select data-outfit></select></label><label>Accessory <select data-accessory></select></label> <button type="button" data-compare-view>Compare portraits</button><div class="species-pair" data-pair></div>';root.append(section);
 const q=s=>section.querySelector(s);let portrait=false,comparePortrait=false;
 function show(){q('[data-grid]').innerHTML=species.map(s=>'<h3>'+s+'</h3><div class="species-grid">'+samples.filter(p=>p.species===s).map(p=>'<article>'+renderCharacter(p,'gallery-'+p.id,portrait)+'<span>'+p.name+'</span></article>').join('')+'</div>').join('');q('[data-view]').textContent=portrait?'Show full figures':'Show portraits';}
 q('[data-view]').onclick=()=>{portrait=!portrait;show();};
 q('[data-person]').innerHTML=samples.map(p=>'<option value="'+p.id+'">'+p.name+'</option>').join('');
 q('[data-outfit]').innerHTML=wardrobe.map(s=>'<option>'+s+'</option>').join('');
 q('[data-accessory]').innerHTML=accessories.map(s=>'<option>'+s+'</option>').join('');
 function compare(reset=false){const p=samples.find(p=>p.id===q('[data-person]').value);if(reset){q('[data-outfit]').value=p.outfit;q('[data-accessory]').value='none';}q('[data-pair]').innerHTML=renderCharacter(p,'compare-original',comparePortrait)+renderCharacter({...p,outfit:q('[data-outfit]').value,accessory:q('[data-accessory]').value},'compare-changed',comparePortrait);}
 q('[data-person]').onchange=()=>compare(true);q('[data-outfit]').onchange=()=>compare();q('[data-accessory]').onchange=()=>compare();q('[data-compare-view]').onclick=()=>{comparePortrait=!comparePortrait;q('[data-compare-view]').textContent=comparePortrait?'Compare full figures':'Compare portraits';compare();};show();compare(true);
}
