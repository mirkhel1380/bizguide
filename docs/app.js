'use strict';
const root=new URL('.',document.querySelector('script[data-bizguide-app]').src);
const header=document.querySelector('.header');
const menu=document.querySelector('.menu-toggle');
const themeButton=document.querySelector('.theme-toggle');
const themeQuery=matchMedia('(prefers-color-scheme: dark)');
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function write(key,value){try{localStorage.setItem(key,value)}catch{}}
function remove(key){try{localStorage.removeItem(key)}catch{}}
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.setAttribute('aria-label','Switch to '+(theme==='dark'?'light':'dark')+' theme');themeButton.setAttribute('aria-pressed',String(theme==='dark'));}
const storedTheme=read('bizguide-theme');
setTheme(storedTheme==='light'||storedTheme==='dark'?storedTheme:(themeQuery.matches?'dark':'light'));
themeButton.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(next);write('bizguide-theme',next)});
themeQuery.addEventListener('change',e=>{if(!read('bizguide-theme'))setTheme(e.matches?'dark':'light')});
function closeMenu(){header.dataset.open='false';menu.setAttribute('aria-expanded','false');for(const d of header.querySelectorAll('details'))d.open=false}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';header.dataset.open=String(open);menu.setAttribute('aria-expanded',String(open))});
header.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menu.focus()}});
header.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('click',e=>{if(!header.contains(e.target))closeMenu()});
matchMedia('(max-width:1000px)').addEventListener('change',closeMenu);
if(matchMedia('(hover:hover) and (min-width:1001px)').matches){
 for(const item of header.querySelectorAll('details')){let timer;item.addEventListener('mouseenter',()=>{clearTimeout(timer);for(const d of header.querySelectorAll('details'))if(d!==item)d.open=false;item.open=true});item.addEventListener('mouseleave',()=>{timer=setTimeout(()=>{if(!item.contains(document.activeElement))item.open=false},180)});item.addEventListener('focusout',()=>{setTimeout(()=>{if(!item.matches(':hover')&&!item.contains(document.activeElement))item.open=false},0)})}
}
const states=['wyoming','delaware','florida','texas','california','new-york'];
for(const form of document.querySelectorAll('[data-state-finder]'))form.addEventListener('submit',e=>{e.preventDefault();const state=form.elements.state.value;if(state==='other'){location.href=new URL('sources/',root).href;return}if(states.includes(state))location.href=new URL('states/'+state+'/',root).href});
const search=document.querySelector('#article-search'),topic=document.querySelector('#article-topic');
if(search&&topic){const cards=[...document.querySelectorAll('.article-card')],status=document.querySelector('#filter-status');function filter(){const term=search.value.trim().toLowerCase(),selected=topic.value;let total=0;for(const card of cards){const show=card.dataset.search.includes(term)&&(selected==='all'||card.dataset.topic===selected);card.hidden=!show;if(show)total++}status.textContent=total?(total+' article'+(total===1?'':'s')+' shown'):'No matching articles. Try another topic or search.'}search.addEventListener('input',filter);topic.addEventListener('change',filter);filter()}
const tasks=[...document.querySelectorAll('[data-task]')],save=document.querySelector('#save-checklist');
if(tasks.length){const key='bizguide-checklist-v1',status=document.querySelector('#checklist-status');let cached;try{cached=JSON.parse(read(key)||'null')}catch{cached=null}if(cached&&Array.isArray(cached.checked)){save.checked=true;for(const task of tasks)task.checked=cached.checked.includes(task.dataset.task)}
 function update(){const checked=tasks.filter(t=>t.checked);document.querySelector('.check-count').textContent=checked.length+' of '+tasks.length+' planning items selected';document.querySelector('.progress-track>div').style.width=(checked.length/tasks.length*100)+'%';if(save.checked)write(key,JSON.stringify({checked:checked.map(t=>t.dataset.task)}));else remove(key)}
 for(const task of tasks)task.addEventListener('change',update);save.addEventListener('change',()=>{update();status.textContent=save.checked?'Selections saved in this browser only.':'Saved selections removed; current selections stay until you leave.'});
 document.querySelector('#clear-checklist').addEventListener('click',()=>{for(const task of tasks)task.checked=false;save.checked=false;remove(key);update();status.textContent='Selections and any saved checklist have been cleared.'});
 document.querySelector('#print-checklist').addEventListener('click',()=>window.print());
 document.querySelector('#download-checklist').addEventListener('click',()=>{const text=['BIZGUIDE — BUSINESS LAUNCH CHECKLIST','Planning aid only. Confirm requirements with the relevant authority.','',...tasks.map(t=>(t.checked?'[x] ':'[ ] ')+t.nextElementSibling.textContent),'','This checklist does not file documents or establish compliance.','contact@bizguide.website'].join('\n');const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='bizguide-business-checklist.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Checklist download prepared. No information was sent to a server.'});update()
}
const contact=document.querySelector('#contact-draft');
if(contact)contact.addEventListener('submit',e=>{e.preventDefault();const subject=contact.elements.subject.value.trim(),message=contact.elements.message.value.trim();if(!subject||!message)return;document.querySelector('#email-preview').textContent='To: contact@bizguide.website\nSubject: '+subject+'\n\n'+message;document.querySelector('#open-email').href='mailto:contact@bizguide.website?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);document.querySelector('#email-dialog').showModal()});

// A single slow orbit, with icon emphasis determined by the dot's actual position.
const orbit=document.querySelector('[data-hero-orbit]');
if(orbit){
 const dot=orbit.querySelector('[data-orbit-dot]'),cards=[...orbit.querySelectorAll('[data-orbit-card]')],motion=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0,visible=true,active=null;const started=performance.now();
 function paintOrbit(phase){
  const angle=phase*Math.PI*2-Math.PI/2,x=450+215*Math.cos(angle),y=365+210*Math.sin(angle);
  dot.setAttribute('transform',`translate(${x.toFixed(3)} ${y.toFixed(3)})`);
  const box=orbit.getBoundingClientRect(),px=box.left+x/900*box.width,py=box.top+y/650*box.height;
  let next=null,distance=Infinity;
  for(const card of cards){const r=card.getBoundingClientRect();if(px>=r.left-3&&px<=r.right+3&&py>=r.top-3&&py<=r.bottom+3){const delta=(px-r.left-r.width/2)**2+(py-r.top-r.height/2)**2;if(delta<distance){next=card;distance=delta}}}
  if(next!==active){if(active)active.removeAttribute('data-active');if(next)next.dataset.active='true';active=next}
 }
 function animateOrbit(now){paintOrbit(((now-started)%14400)/14400);frame=requestAnimationFrame(animateOrbit)}
 function syncOrbit(){cancelAnimationFrame(frame);frame=0;if(motion.matches){paintOrbit(0)}else if(visible&&!document.hidden){frame=requestAnimationFrame(animateOrbit)}}
 motion.addEventListener('change',syncOrbit);document.addEventListener('visibilitychange',syncOrbit);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;syncOrbit()},{threshold:0}).observe(orbit);
 syncOrbit();
}
