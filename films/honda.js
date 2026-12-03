(()=>{
const board=document.querySelectorAll('.sheet')[1].querySelector('.board');
let current;
const api=document.createElement('script');
api.src='https://www.youtube.com/iframe_api';
function bindPlayer(){
 if(!current||!window.YT?.Player||current.player)return;
 const active=current;
 active.player=new YT.Player(active.box.querySelector('iframe'),{events:{onStateChange:event=>{
  if(current===active&&event.data===YT.PlayerState.ENDED)close()
 }}});
}
window.onYouTubeIframeAPIReady=bindPlayer;
if(location.protocol!=='file:')document.head.append(api);
function close(){
 if(!current)return;
 const {box,btn}=current;
 current=null;box.classList.add('closing');box.querySelector('iframe').remove();setTimeout(()=>box.remove(),320);
 btn.setAttribute('aria-expanded','false');
}
for(const btn of board.querySelectorAll('.filmBtn')){
 const left=btn.dataset.film==='tv',id=left?'1HF1gUJw5Qs':'dxTO2uQi5s4',name=left?'When the Dream Comes True':'Choosing the Dream 50';
 btn.setAttribute('aria-label','Watch '+name);
 btn.onclick=()=>{
  if(location.protocol==='file:'){
   const hint=document.createElement('div');hint.className='viewer';hint.style.cssText='color:white;text-align:center;background:#000d;cursor:pointer;padding:5%;font-size:clamp(12px,1.5vw,23px)';
   hint.textContent='For embedded playback, open 開啟作品集.command in the Portfolio folder. Click to close.';hint.onclick=()=>hint.remove();board.append(hint);return;
  }
  close();
  const box=document.createElement('div');box.className='viewer closing '+btn.dataset.film;
  box.innerHTML='<div class="surface"><iframe title="'+name+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" style="display:block;border:0;width:100%;height:100%" src="https://www.youtube.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&controls=0&enablejsapi=1&origin='+encodeURIComponent(location.origin)+'"></iframe><button class="dismiss" aria-label="Close film">×</button></div>';
  board.append(box);current={box,btn};bindPlayer();btn.setAttribute('aria-expanded','true');box.getBoundingClientRect();box.classList.remove('closing');
  box.querySelector('button').onclick=()=>{close();btn.focus({preventScroll:true})};
 };
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.fullscreenElement)close()});
new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!document.fullscreenElement)close()}).observe(board)
})();
