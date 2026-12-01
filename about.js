const feedback = document.querySelector('#copyFeedback');
const statusMessage = document.querySelector('[role=status]');
let feedbackTimer;
function confirmAction(message) {
  feedback.querySelector('span').lastChild.textContent = message;
  statusMessage.textContent = message;
  feedback.classList.add('shown');
  clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => {
    feedback.classList.remove('shown');
    statusMessage.textContent = '';
    const copy = document.querySelector('[data-copy]');
    copy.textContent = chinese ? '复制邮箱' : 'Copy email';
    copy.classList.remove('success');
  }, 1150);
}
document.querySelector('#cv').onclick = () => confirmAction(chinese ? '已开始下载简历' : 'CV download started');
for(const button of document.querySelectorAll('[data-copy]')){

 button.onclick=async()=>{
  const status=document.querySelector('[role=status]');
  try{
   try{await navigator.clipboard.writeText(button.dataset.copy)}
   catch{
    const field=document.createElement('textarea');field.value=button.dataset.copy;document.body.append(field);field.select();
    const ok=document.execCommand('copy');field.remove();button.focus({preventScroll:true});if(!ok)throw Error();
   }
   button.textContent=chinese?'邮箱已复制':'Email copied';button.classList.add('success');
   confirmAction(button.textContent);
  }catch{status.textContent=chinese?'无法自动复制，请选择邮箱地址后手动复制。':'Copy unavailable. Select the contact details to copy manually.'}
 };
}

const chapterLinks = [...document.querySelectorAll('#about aside nav a')];
function markChapter() {
  let current = chapterLinks[0];
  for (const link of chapterLinks) {
    if (document.querySelector(link.hash).getBoundingClientRect().top <= innerHeight * .25) current = link;
  }
  for (const link of chapterLinks) {
    if (link === current) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
addEventListener('scroll',markChapter,{passive:true});
addEventListener('resize',markChapter);
markChapter();
