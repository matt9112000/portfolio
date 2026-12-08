(()=>{
for(const [page,file,x,y,w,h] of [[6,'6570',940,212,284,367],[6,'6578',940,634,284,367],[7,'ball',916,234,313,388]]){
 const board=document.querySelector('.sheet img[src="motion/'+page+'.jpg"]')?.parentElement;if(!board)continue;
 const v=document.createElement('video');
 v.muted=true;v.defaultMuted=true;v.playsInline=true;v.preload=matchMedia('(max-width:760px) and (orientation:portrait)').matches?'none':'metadata';v.setAttribute('aria-hidden','true');
 v.style.cssText='position:absolute;pointer-events:none;object-fit:cover;opacity:0;transition:opacity .32s;left:'+x/19.2+'%;top:'+y/10.3+'%;width:'+w/19.2+'%;height:'+h/10.3+'%';
 v.src='clips/'+file+'.mp4';board.querySelector('svg').before(v);
 let active=false,timer;
 function reset(){
  clearTimeout(timer);v.style.opacity='0';v.pause();
  if(active&&!document.hidden)timer=setTimeout(()=>{v.currentTime=0;v.play().catch(()=>{v.style.opacity='0'})},2000);
 }
 v.onplaying=()=>{if(active&&!document.hidden)v.style.opacity='1';else v.pause()};
 v.onended=reset;
 document.addEventListener('visibilitychange',reset);
 new IntersectionObserver(([entry])=>{const next=entry.intersectionRatio>=.4;if(next!==active){active=next;reset()}},{threshold:[0,.4]}).observe(v)
}
})();
