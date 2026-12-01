const workSection=document.querySelector('#work');
const workGrid=document.querySelector('#grid');
const workIndex=document.querySelector('#index');
const directoryToggle = document.querySelector('#directory-toggle');
directoryToggle.onclick = () => {
  const open = directoryToggle.getAttribute('aria-expanded') === 'true';
  directoryToggle.setAttribute('aria-expanded', String(!open));
};
workIndex.addEventListener('click', event => {
  if (event.target.closest('a')) directoryToggle.setAttribute('aria-expanded', 'false');
});
const ids=workOrder.map(index => gallery[index].id);
let activeItem = null;
function highlight(item){
  if(activeItem === item) return;
  activeItem = item;
  for(const entry of workSection.querySelectorAll('[data-project]')){
    const selected = item && entry.dataset.project === item.dataset.project;
    entry.classList.toggle('current', Boolean(selected));
    entry.classList.toggle('muted', Boolean(item && !selected));
  }
}
function bindHighlight(el,id){
  el.dataset.project=id;
  el.onpointerenter = event => {if(event.pointerType === 'mouse') highlight(el)};
  el.onpointerleave = () => highlight(workSection.querySelector('[data-project]:focus-visible'));
  el.onfocus = () => highlight(el);
  el.onblur = () => {if(activeItem === el) highlight(null)};
}
for(const id of ids){
  const title=projectTitle(gallery.find(item=>item.id===id));
  const link=document.createElement('a');
  link.textContent=title;
  link.href='#image-'+gallery.findIndex(g=>g.id===id);
  workIndex.append(link);
  bindHighlight(link,id);
  for(const item of gallery.filter(g=>g.id===id)){
    const index=gallery.indexOf(item);
    const card=document.createElement('a'),img=new Image(),caption=document.createElement('span');
    card.href=localizedProjectUrl(id,index);
    card.id='image-'+index;
    card.style.setProperty('--ratio',item.width/item.height);
    img.width=item.width;img.height=item.height;img.alt=imageDescription(item);img.src=item.src;
    caption.textContent=title;
    card.append(img,caption);workGrid.append(card);bindHighlight(card,id);
    card.onclick=()=>{try{sessionStorage.setItem('workReturn',JSON.stringify({url:card.href,target:'index.html#'+card.id,y:scrollY}));}catch{}};
  }
}
// Pair adjacent covers by their natural widths at a common height.
const mobileCards = [...workGrid.children];
const bird = mobileCards.find(card => card.dataset.project === 'garden');
const rebirth = mobileCards.find(card => card.dataset.project === 'glass');
if (bird && rebirth) {
  mobileCards.splice(mobileCards.indexOf(bird), 1);
  mobileCards.splice(mobileCards.indexOf(rebirth), 0, bird);
}
for (let i = 0; i < mobileCards.length; i += 2) {
  const pair = mobileCards.slice(i, i + 2);
  const ratios = pair.map(card => Number(card.style.getPropertyValue('--ratio')));
  const total = ratios.reduce((sum, ratio) => sum + ratio, 0);
  pair.forEach((card, j) => {
    card.style.setProperty('--mobile-order', i + j);
    card.style.setProperty('--row-share', ratios[j] / total);
  });
}
function updateWorkLanguage() {
  for (const link of workIndex.children) {
    link.textContent = projectTitle(gallery.find(item => item.id === link.dataset.project));
  }
  for (const card of workGrid.children) {
    const index = Number(card.id.slice(6));
    card.lastElementChild.textContent = projectTitle(gallery[index]);
    card.href = localizedProjectUrl(card.dataset.project, index);
  }
}
function restoreWork(){
  const anchor=document.getElementById(location.hash.slice(1));
  if(!anchor)return;
  const y=new URLSearchParams(location.search).get('position');
  if(anchor.parentElement===workGrid && y!==null && Number.isFinite(Number(y))){
    scrollTo({top:Number(y),behavior:'instant'});
    anchor.focus({preventScroll:true});
  }else anchor.scrollIntoView({behavior:'instant',block:'start'});
}
if(location.hash)requestAnimationFrame(restoreWork);

// Move the signature with the advancing Work surface.
function updateSectionTone(){
  const progress=Math.min(1,Math.max(0,scrollY/space.clientHeight));
  space.style.setProperty('--title-lift',(-progress*1.15*space.querySelector('h1').offsetHeight)+'px');
}
addEventListener('scroll',updateSectionTone,{passive:true});
addEventListener('resize',updateSectionTone);
updateSectionTone();
if(location.search && location.hash){
  window.addEventListener('load',()=>requestAnimationFrame(restoreWork),{once:true});
}
