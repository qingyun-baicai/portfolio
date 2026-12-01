const root=document.documentElement;
const entries=[...document.querySelectorAll('.entry')];
const opening=document.querySelector('.opening');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const hover=matchMedia('(hover:hover) and (pointer:fine)');
let ready=false, pointed=null;
function highlight(){
  const focused=entries.find(a=>a.matches(':focus-visible'));
  entries.forEach(a=>a.classList.toggle('active',ready && a===(focused||pointed)));
}
function render(){
  const p=reduced.matches?1:Math.min(1, Math.max(0,scrollY/Math.max(1,opening.offsetHeight*.65)));
  const eased=p*p*(3-2*p);
  root.style.setProperty('--name',1-eased);
  root.style.setProperty('--art',.45+.55*eased);
  root.style.setProperty('--sign',eased);
  ready=p>=.995;
  highlight();
}
for(const entry of entries){
  entry.addEventListener('pointerenter',e=>{if(hover.matches && e.pointerType!=='touch')pointed=entry;highlight()});
  entry.addEventListener('pointerleave',()=>{if(pointed===entry)pointed=null;highlight()});
  entry.addEventListener('focus',()=>{if(entry.matches(':focus-visible')&&!ready)document.querySelector('#works').scrollIntoView();render()});
  entry.addEventListener('blur',()=>requestAnimationFrame(highlight));
}
addEventListener('scroll',render,{passive:true});
addEventListener('resize',render);
addEventListener('pageshow',render);
reduced.addEventListener('change',render);
render();
