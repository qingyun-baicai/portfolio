const params=new URLSearchParams(location.search);
const image=gallery[Number(params.get('image'))];
const legacyKunming = params.get('id') === 'terminal' && image?.id === 'kunming';
const item = legacyKunming || image?.id === params.get('id') ? image : gallery.find(g => g.id === params.get('id')) || gallery[0];
const title=projectTitle(item);
const [,count,description]=cases[item.id]||[title,0,''];
document.title=title+' — Qingyun Chen';
document.querySelector('h1').textContent=title;
document.querySelector('#intro').textContent=description;
const cover=document.querySelector('#cover');
cover.src=item.src;cover.alt=imageDescription(item);
const boards=document.querySelector('#boards');
if (item.id === 'milk') {
  cover.src = 'assets/gallery/milk-archive-full.jpg';
  cover.alt = chinese ? '浅蓝色背景上重复排列的手绘牛奶包装' : 'Hand-drawn milk packaging repeated on a pale blue ground';
  const date = document.querySelector('#date');
  date.hidden = false;
  date.textContent = chinese ? '壁纸设计 · UAL Art Shop 投稿 · 2026' : 'Wallpaper Design · UAL Art Shop Submission · 2026';
  boards.hidden = true;
}
const chinesePages = { garden:4, 'growing-room':5, pendant:3, courtyard:3, reading:5, threshold:6 };
const localizedBoards = chinese && item.id in chinesePages;
const pages = localizedBoards ? chinesePages[item.id] : count;
const boardPrefix = item.id + (localizedBoards ? '-zh-' : '-');
for(let i=1;i<=pages;i++){
  const img=new Image();img.src='assets/cases/'+boardPrefix+i+'.jpg?v=5';img.loading='lazy';
  img.alt=chinese ? title+'作品集，第 '+i+' 页' : title+' portfolio, page '+i;img.width=2400;img.height=1018;
  const link=document.createElement('a');link.href=img.src;link.append(img);boards.append(link);
}
if (item.id === 'terminal') {
  const date = document.querySelector('#date');
  date.hidden = false;
  date.textContent = 'July–September 2023';
  document.querySelector('#intro').textContent = 'I designed seating for the terminal waiting hall, comparing layouts to see how passengers would move between the rows. I also compiled airport design references for the team and helped prepare bid documents and design statements.';
  boards.classList.add('photo-stream');
  const photos = [
    ['9671.jpg', 'The terminal below snow-covered mountains in daylight', 1080, 516],
    ['2184.png', 'The arrivals drive alongside the glazed terminal façade', 1440, 864],
    ['9670.jpg', 'The main hall beneath continuous bands of daylight', 1080, 850],
    ['9676.jpg', 'Check-in counters below the curved roof', 1080, 720],
    ['2185.png', 'The approach to domestic security reflected in the polished floor', 1440, 864],
    ['2186.png', 'The illuminated terminal and mountains at blue hour', 1440, 864]
  ];
  for (const [file, alt, width, height] of photos) {
    const photo = new Image(width, height);
    photo.alt = alt;
    photo.loading = 'lazy';
    photo.src = 'assets/tianshan/IMG_' + file;
    boards.append(photo);
  }
}
if (item.id === 'kunming') {
  boards.classList.add('kunming-stream');
  boards.innerHTML = `
    <section><h2>Luxury shopfronts</h2>
    <p>The selected design frames the luxury boutiques in international departures with a continuous illuminated fascia.</p>
    <img src="assets/kunming/shopfront.png" alt="Illuminated shopfronts framing the central atrium"></section>
    <section><h2>Passenger washrooms</h2>
    <p>The washroom studies explored layout and lighting alongside tile patterns inspired by Kunming. The team was still comparing finishes at the end of the internship.</p>
    <div class="finish-studies">
      <img loading="lazy" src="assets/kunming/corridor.png" alt="A patterned tile panel at the end of the cubicle corridor">
      <img loading="lazy" src="assets/kunming/landscape.png" alt="Mountain imagery in green tiles beside the washbasins">
      <img loading="lazy" src="assets/kunming/stone.png" alt="Green veined panels behind two cubicles">
      <img loading="lazy" src="assets/kunming/mosaic.png" alt="Figurative mosaic alternatives behind the same cubicles">
    </div></section>`;
}
if (item.id === 'ink') {
  cover.src = 'assets/landscape/round.png';
  boards.classList.add('landscape-series');
  for (const [file, description] of [
    ['village', 'Village roofs beneath misty mountain peaks'],
    ['9494', 'A winding river between wooded slopes'],
    ['9487', 'Mountain village with red foliage and a footbridge'],
    ['9486', 'Lakeside houses below a steep mountain ridge'],
    ['folding', 'Mountain landscape painted across an open bamboo folding fan']
  ]) {
    const picture = new Image();
    picture.src = 'assets/landscape/' + file + (file === 'folding' ? '.png' : '.webp');
    picture.alt = description;
    picture.loading = 'lazy';
    boards.append(picture);
  }
}
const back=document.querySelector('#back');
back.href='index.html#image-'+gallery.indexOf(item);
try{
  const saved=JSON.parse(sessionStorage.getItem('workReturn'));
  if(saved?.url===location.href && Number.isFinite(saved.y)){
    back.href='index.html?position='+saved.y+'#image-'+gallery.indexOf(item);
  }
}catch{}

if (item.id === 'classroom') {
  cover.src = 'assets/jing-an/training.webp';
  cover.alt = 'Training room at Shanghai Jing’an District Library';
  document.querySelector('#intro').textContent = 'During my trial placement, I prepared material studies and interior visualisations for Shanghai Jing’an District Library and Community Centre.';
  boards.classList.add('room-studies');
  boards.innerHTML = `
    <img loading="lazy" src="assets/jing-an/reading-one.webp" alt="Periodicals reading room, first view">
    <img loading="lazy" src="assets/jing-an/reading-two.webp" alt="Periodicals reading room, second view">
    <img loading="lazy" src="assets/jing-an/cafe.webp" alt="Opera culture café interior with exposed services and street-facing windows">`;
}
if (item.id === 'glass') {
  cover.src = 'assets/rebirth/installation.webp';
  cover.alt = 'Sphere of recycled bottle bases suspended above folds of translucent plastic';
  document.querySelector('#intro').textContent = 'As team leader, I helped our group develop a suspended sphere from discarded plastic bottles. We joined the bottle bases to form its shell and placed sand inside, turning the sphere into a giant hourglass. The installation uses the hourglass to connect discarded plastic with the idea of material renewal.';
  boards.classList.add('installation-studies');
  boards.innerHTML = `
    <figure><figcaption>Sand falling onto plastic · Installation recording</figcaption>
    <audio controls preload="metadata" aria-label="Installation recording" src="assets/rebirth/installation.m4a"></audio></figure>
    <img loading="lazy" src="assets/rebirth/room.webp" alt="The full installation seen from across the exhibition space">
    <img loading="lazy" src="assets/rebirth/detail.webp" alt="Detail of the joined bottle bases">
    <img loading="lazy" class="low-angle" src="assets/rebirth/low-angle.jpg" alt="Low-angle view of the suspended sphere above folds of plastic">
    <img loading="lazy" src="assets/rebirth/front-view.jpg" alt="Frontal view of the sphere and plastic-covered exhibition floor">
    <div class="posters"></div>`;
  ['Exhibition poster and team credits','Artist statement','Visitor listening guide'].forEach((label,index)=>{
    const link=document.createElement('a'), poster=new Image();
    link.href=poster.src='assets/rebirth/poster-'+(index+1)+'.webp';
    poster.loading='lazy';poster.alt=label;link.append(poster);boards.querySelector('.posters').append(link);
  });
}

function translatePortfolio(selector, ...values) {
  document.querySelectorAll(selector).forEach((node, i) => {
    if (values[i] !== undefined) node.textContent = values[i];
  });
}

if (chinese) {
  const returnLink = new URL(back.href);
  returnLink.searchParams.set('lang', 'zh');
  back.href = returnLink.href;
  document.title = title + ' · 陈清云';
  if (chineseIntros[item.id]) translatePortfolio('#intro', chineseIntros[item.id]);
  translatePortfolio('#back','返回');
  if (item.id === 'terminal') translatePortfolio('#date','2023年7–9月');
  translatePortfolio('.kunming-stream h2','高端商业店面','旅客卫生间');
  translatePortfolio('.kunming-stream p','入选方案以连续的发光檐板串联国际出发区的高端商业店面。','卫生间方案研究涵盖布局、照明及以昆明为灵感的瓷砖图案。实习结束时，团队仍在比较材料选项。');
  translatePortfolio('.installation-studies figcaption','细沙落在塑料薄膜上的声音 · 装置现场录音');
  boards.setAttribute('aria-label','作品图集');
}
