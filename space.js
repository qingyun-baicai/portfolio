const space=document.querySelector('#space'), orbit=document.querySelector('#orbit');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const dialog=document.querySelector('#preview'),large=document.querySelector('#large');
const disciplines = {
  milk:['Wallpaper Design','壁纸设计'],
  pendant:['Product Design','产品设计'], glass:['Installation Design','装置设计'],
  threshold:['Spatial Investigation','空间研究'], garden:['Landscape Design · Spatial Investigation','景观设计 · 空间研究'],
  terminal:['Architectural Design','建筑设计'], kunming:['Architectural Design','建筑设计'],
  classroom:['Interior Design','室内设计'], courtyard:['Product Design · Installation Design','产品设计 · 装置设计'],
  'growing-room':['Adaptive Reuse · Architectural Design','建筑再利用 · 建筑设计'], reading:['Architectural Design','建筑设计']
};
const tiles=gallery.map((item,index)=>{
  const button=document.createElement('button'), img=new Image();
  button.className='tile';button.setAttribute('aria-label',imageDescription(item));img.src=item.src;img.alt='';img.draggable=false;
  button.append(img);orbit.append(button);
  button.onclick=event=>{
    if(dragged)return;

    targetYaw=yaw; targetPitch=pitch;
    selected=button;
    const big=large.firstElementChild;
    big.width=img.naturalWidth; big.height=img.naturalHeight;
    big.src=item.src; big.alt=imageDescription(item);
    large.href=localizedProjectUrl(item.id,index);
    document.querySelector('#enter').href=large.href;
    const backTarget = 'index.html#image-' + index;
    for (const entry of [large, document.querySelector('#enter')]) {
      entry.onclick = () => { try { sessionStorage.setItem('workReturn', JSON.stringify({url:entry.href,target:backTarget})); } catch {} };
    }
    dialog.querySelector('#preview-caption strong').textContent = projectTitle(item);
    dialog.querySelector('#preview-caption small').textContent = disciplines[item.id]?.[chinese ? 1 : 0] || '';
    dialog.showModal();
    button.classList.add('preview-source');
    animatePreview(false);
    if(event.detail && matchMedia("(pointer:fine)").matches) updatePointer(event);
  };
  return button;
});
let selected, flight;
function animatePreview(closing){
  flight?.cancel();
  if(reduced.matches)return;
  const big=large.firstElementChild;
  const origin=selected.firstElementChild.getBoundingClientRect(), dest=big.getBoundingClientRect();
  if(!dest.width || !origin.width)return;
  const dx=origin.x+origin.width/2-dest.x-dest.width/2;
  const dy=origin.y+origin.height/2-dest.y-dest.height/2;
  const small={transform:'translate('+dx+'px,'+dy+'px) scale('+origin.width/dest.width+')'};
  flight=big.animate(closing?[{transform:'none'},small]:[small,{transform:'none'}],
    {duration:closing?400:480,easing:'cubic-bezier(.2,.7,.2,1)',fill:'both'});
  return flight;
}
function closePreview(){
  if(dialog.classList.contains('closing'))return;
  dialog.classList.add('closing');
  const animation=animatePreview(true);
  if(animation)animation.onfinish=()=>dialog.close();
  else dialog.close();
}
document.querySelector('#closePreview').onclick=closePreview;
dialog.oncancel=e=>{e.preventDefault();closePreview()};
dialog.onclick=e=>{if(e.target===dialog)closePreview()};
dialog.onclose=()=>{
  flight?.cancel();
  selected?.classList.remove('preview-source');
  dialog.classList.remove('closing');
};

let yaw=.4,pitch=.2,targetYaw=yaw,targetPitch=pitch,drag=null,dragged=false;
let lastWheel=-Infinity;
const view=document.querySelector('#view'),edge=document.querySelector('#workEdge');
const pointer=document.querySelector('#pointer');
function updatePointer(e){
  const rect=large.getBoundingClientRect();
  const inside=e.clientX>=rect.left && e.clientX<rect.right && e.clientY>=rect.top && e.clientY<rect.bottom;
  pointer.textContent=inside || e.target.id==='enter' ? (chinese?'查看':'View') : (chinese?'返回':'Back');
  pointer.style.left=Math.min(innerWidth-45,e.clientX+14)+'px';
  pointer.style.top=Math.min(innerHeight-25,e.clientY+14)+'px';
  pointer.classList.toggle("outside",!(inside || e.target.id==='enter'));
  pointer.hidden=false;
}
dialog.addEventListener("pointermove",e=>{if(e.pointerType==="mouse")updatePointer(e)});
dialog.onpointerleave=()=>pointer.hidden=true;
dialog.addEventListener('close',()=>{pointer.hidden=true});
pointer.hidden=true;
view.onclick=e=>{
  e.preventDefault();
  const work=document.querySelector('#work');
  work.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
  work.querySelector('h2').focus({preventScroll:true});
};
space.onpointerdown=e=>{if(e.target.closest('#workEdge') || (e.pointerType==='touch' && !e.target.closest('#orbit')))return;drag=[e.clientX,e.clientY];dragged=false};
space.onpointermove=e=>{
  if(!drag)return;
  const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
  if(!dragged&&Math.hypot(dx,dy)<4)return;
  dragged=true;space.setPointerCapture(e.pointerId);targetYaw+=dx*.0064;targetPitch-=dy*.0064;drag=[e.clientX,e.clientY];
};
for(const event of ['pointerup','pointercancel'])window.addEventListener(event,()=>{drag=null;setTimeout(()=>dragged=false,0)});
space.addEventListener('wheel',e=>{
  if(dialog.open || e.ctrlKey || scrollY>1 || e.target.closest('#workEdge'))return;
  e.preventDefault();
  lastWheel=performance.now();
  const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;
  targetYaw+=e.deltaX*unit*.0032;
  targetPitch-=e.deltaY*unit*.0032;
},{passive:false});
const clamp=x=>Math.max(0,Math.min(1,x)), start=performance.now();
const entryParams = new URLSearchParams(location.search);
const languageSwitch = entryParams.get('switch') === 'language';
const navType = performance.getEntriesByType('navigation')[0]?.type;
let skipOpening = languageSwitch || Boolean(location.hash) || navType === 'back_forward';
if (navType === 'reload' || performance.navigation?.type === 1) {
  skipOpening = false;
  history.scrollRestoration = 'manual';
  const home = new URL(location.href);
  home.hash = '';
  home.searchParams.delete('position');
  history.replaceState(history.state, '', home);
  scrollTo({ top: 0, behavior: 'instant' });
}
space.classList.toggle('skip-opening', skipOpening);
if (languageSwitch) {
  entryParams.delete('switch');
  history.replaceState(history.state, '', location.pathname + '?' + entryParams + location.hash);
}

const wash = document.createElement('div');
wash.className = 'language-wash';
wash.setAttribute('aria-hidden', 'true');
document.body.append(wash);
let languageAnimation;
function syncLanguage() {
  applyHomeLanguage(new URLSearchParams(location.search).get('lang') === 'zh');
  updateWorkLanguage();
}
for (const link of document.querySelectorAll('#language a')) {
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (link.hasAttribute('aria-current') || languageAnimation) return;
    const commit = () => {
      const url = new URL(location.href);
      url.searchParams.set('lang', link.lang === 'en' ? 'en' : 'zh');
      history.pushState(null, '', url);
      syncLanguage();
    };
    if (reduced.matches) return commit();
    const duration = 960;
    const animation = wash.animate([
      {transform:'translateY(-100%)'},
      {transform:'translateY(100vh)'}
    ], {duration, easing:'linear'});
    languageAnimation = animation;
    let committed = false;
    function advance() {
      if (languageAnimation !== animation) return;
      if (!committed && Number(animation.currentTime) >= duration * .55) {
        commit();
        committed = true;
      }
      if (animation.playState === 'finished') languageAnimation = null;
      else requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);
  });
}
addEventListener('popstate', () => {
  languageAnimation?.cancel();
  languageAnimation = null;
  syncLanguage();
});

let previous=start;
orbit.inert=true;
const opening=gallery.map((g,i)=>g.width>g.height?i:-1).filter(i=>i>=0);
function draw(now){
 const t=reduced.matches || skipOpening ? 6000 : now-start, dt=Math.min(50,now-previous);previous=now;
 const radius=.88*Math.min(innerWidth*.33,space.clientHeight*.29);
 const thumbnailScale=.95;
 const widthLimit=thumbnailScale*.95*Math.max(66.3,Math.min(127.5,innerWidth*.07225));
 const openingWidth=widthLimit*.62;
 const heightLimit=thumbnailScale*.95*Math.max(63.75,Math.min(102,innerHeight*.0935));
 const progress=clamp((t-3450)/1100),spread=progress*progress*(3-2*progress);
 if(!dialog.open&&t>4550){
   const steady=!drag && !dragged && (orbit.querySelector('.tile:focus-visible') ||
     (matchMedia('(hover:hover)').matches && orbit.querySelector('.tile:hover')));
   if(!reduced.matches && !drag && !steady && now-lastWheel>180)targetYaw+=dt*.000085;
   const follow=reduced.matches?1:1-Math.exp(-dt/110);
   if(!steady || drag || now-lastWheel<=180){
     yaw+=(targetYaw-yaw)*follow;pitch+=(targetPitch-pitch)*follow;
   }else{targetYaw=yaw;targetPitch=pitch}
 }
 tiles.forEach((tile,i)=>{
   const latitude=1-2*(i+.5)/tiles.length, ring=Math.sqrt(1-latitude*latitude);
   const theta=i*2.399963+yaw, depth=ring*Math.sin(theta);
   const z=depth*Math.cos(pitch)+latitude*Math.sin(pitch);
   const projection=2.4/(2.4-z);
   const slot=opening.indexOf(i);
   const turn=clamp((t-1750-i*14)/1420);
   const a=-Math.PI/2-slot*2*Math.PI/opening.length-turn*3.4;
   const ratio=gallery[i].width/gallery[i].height;
   const finalWidth=Math.min(widthLimit,heightLimit*ratio) * (gallery[i].id === 'milk' ? .78 : 1);
   tile.style.width=(openingWidth+(finalWidth-openingWidth)*spread)+'px';
   tile.style.height=(openingWidth*9/16+(finalWidth/ratio-openingWidth*9/16)*spread)+'px';
   const r=radius*(1-turn*turn)*(1-spread);
   const x=r*Math.cos(a)+spread*radius*ring*Math.cos(theta)*projection;
   const y=r*Math.sin(a)+spread*radius*(latitude*Math.cos(pitch)-depth*Math.sin(pitch))*projection;
   tile.style.transform='translate(-50%,-50%) translate3d('+x+'px,'+y+'px,0) scale('+(1+spread*(projection-1))+')';
   tile.style.zIndex=spread?Math.round(110+z*100):i+1;
   tile.style.opacity=slot<0?spread:clamp((t-620-slot*115)/210);
 });
 document.querySelector('#count').textContent=Math.round(100*clamp(t/2950));
 document.querySelector('#initial').style.opacity=1-clamp((t-2770)/180);
 document.querySelector('#count').style.opacity=1-clamp((t-3450)/250);
 if(t>=3450)space.classList.add("revealing");
 if(t>=3700 && edge.inert){edge.inert=false;space.classList.add('spreading')}
 if(t>=4550){space.classList.add('ready');orbit.inert=false}
 requestAnimationFrame(draw);
}
requestAnimationFrame(draw);

const signature = space.querySelector('h1 a');
signature.addEventListener('click', event => { if (dragged) event.preventDefault(); });
signature.addEventListener('pointermove', event => {
  signature.style.setProperty('--hint-x', (event.clientX + 14) + 'px');
  signature.style.setProperty('--hint-y', (event.clientY + 14) + 'px');
});
