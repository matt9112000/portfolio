(()=>{
const sheet=document.querySelectorAll('.sheet')[1],board=sheet.querySelector('.board');
for(const btn of board.querySelectorAll('.filmBtn')){
 let part=0;const name=btn.dataset.film,box=document.createElement('div');
 box.className='viewer closing '+name;box.hidden=true;
 box.innerHTML='<div class="surface"><video playsinline controls preload="none" controlslist="noremoteplayback" src="films/'+(name==='cambodia'?'documentary-00':name)+'.mp4"></video><button class="dismiss" type="button" aria-label="Close film">×</button></div>';
 board.append(box);
 const video=box.querySelector('video'),quit=box.querySelector('button');
 let timer,full=false;
 function isFull(){return full||video.webkitDisplayingFullscreen||document.fullscreenElement===video||document.webkitFullscreenElement===video}
 function close(focus=false){
  if(isFull()||box.hidden||box.classList.contains('closing'))return;
  video.pause();box.classList.add('closing');btn.setAttribute('aria-expanded','false');
  timer=setTimeout(()=>{box.hidden=true},330);if(focus)btn.focus({preventScroll:true});
 }
 video.addEventListener('webkitbeginfullscreen',()=>full=true);
 video.addEventListener('webkitendfullscreen',()=>{full=false;if(video.ended)close()});
 document.addEventListener('fullscreenchange',()=>{if(video.ended)close()});
 btn.onclick=()=>{
  clearTimeout(timer);box.hidden=false;box.getBoundingClientRect();box.classList.remove('closing');btn.setAttribute('aria-expanded','true');
  for(const other of board.querySelectorAll('video'))if(other!==video)other.pause();
  if(part){part=0;video.src='films/documentary-00.mp4'}
  video.currentTime=0;video.play().catch(()=>{});quit.focus({preventScroll:true})
 };
 quit.onclick=()=>close(true);box.onclick=e=>{if(e.target===box)close(true)};
 video.onended=()=>{
  if(name!=='cambodia'||part+1>=5||box.hidden||box.classList.contains('closing'))return close();
  video.src='films/documentary-'+String(++part).padStart(2,'0')+'.mp4';
  video.play().catch(()=>{});
 };document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!isFull())close(true)});
 let idle;window.addEventListener('scroll',()=>{clearTimeout(idle);idle=setTimeout(()=>{const r=board.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight)close()},300)},{passive:true});
}
})();
