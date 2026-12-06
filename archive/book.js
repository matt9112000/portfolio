(()=>{
const board=document.querySelectorAll('.sheet')[2].querySelector('.board');
board.classList.add('fileBoard');
const poster=document.createElement('img');
poster.src='archive/poster.jpg';poster.className='archivePoster';poster.alt='Honda Dream 50 File 001 poster';poster.draggable=false;
board.querySelector('svg').before(poster);
board.querySelectorAll('svg text').forEach(t=>{if(t.textContent==='01 / POSTER')t.classList.add('posterLabel')});
board.querySelectorAll('svg text').forEach(t=>{if(/^0[23] \/ /.test(t.textContent))t.dataset.grid=''});
const root=document.createElement('div');root.className='reader';board.append(root);
const cols=[512.4,788.8,1061.8,1333.1,1601.6,788.7,1061.8,1333.1,1601.6];
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let step=0,spread=false,visible=false,playing=!reduce.matches,timer,turn,serial=0;
const pages=cols.map((x,i)=>{
 const b=document.createElement('button');b.className='leaf';b.setAttribute('aria-label',i?'Photo series page '+i:'File 001 cover');
 b.innerHTML='<img src="archive/'+(i+1)+'.jpg" alt="" draggable="false">';
 for(const [key,v] of Object.entries({gx:x/19.2,gy:(i<5?305.7:638.7)/10.3,sx:i===0?29:x>1500?-18:0,sy:i<5?31:-32,mx:i===0?78:x>1500?-62:x>1300?-4:0,my:i<5?75:-70}))b.style.setProperty('--'+key,v+'%');
 root.append(b);b.onclick=()=>{if(!spread){go(i%2?-1:1);return}
 const on=b.classList.contains('peek');clear();if(!on&&matchMedia('(hover:none)').matches)b.classList.add('peek')};
 return b
});
root.insertAdjacentHTML('beforeend','<div class="toolbar"><button aria-label="Previous spread">←</button><button aria-label="Pause automatic turning">Ⅱ</button><button aria-label="Next spread">→</button><button class="switch">Expand ↗</button></div><div class="status"></div>');
const [prev,pause,next,toggle]=root.querySelectorAll('.toolbar button'),status=root.querySelector('.status');
const mobileCaption=document.createElement('div');
mobileCaption.className='bookCaption';
const seriesTitle=document.createElement('div'),pageRange=document.createElement('div');
mobileCaption.append(seriesTitle,pageRange);root.append(mobileCaption);
function clear(){pages.forEach(p=>p.classList.remove('peek'))}
const cover=document.createElement('video');
cover.muted=true;cover.defaultMuted=true;cover.playsInline=true;cover.preload='metadata';cover.poster='archive/1.jpg';cover.src='archive/cover.mp4';cover.setAttribute('aria-hidden','true');pages[0].append(cover);
const sound=document.createElement('button');
sound.className='coverSound';sound.type='button';
sound.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h4l5-4v14l-5-4H3Z"/><path class="mutedMark" d="m16 10 5 5m0-5-5 5"/><path class="waves" d="M15.5 8.5q3.5 3.5 0 7M18.5 5.5q6.5 6.5 0 13"/></svg>';
root.append(sound);
function soundState(){
 const label=cover.muted?'Unmute cover film':'Mute cover film';
 sound.title=label;sound.setAttribute('aria-label',label);
 sound.classList.toggle('silent',cover.muted);
}
sound.onclick=()=>{
 cover.muted=!cover.muted;soundState();
 if(!cover.muted&&canRun()&&step===0&&!cover.ended)cover.play().catch(()=>{cover.muted=true;soundState();schedule()});
};
cover.addEventListener('volumechange',soundState);soundState();
const canRun=()=>visible&&playing&&!spread&&!document.hidden;
function finishCover(){
 clearTimeout(timer);
 if(canRun()&&step===0)timer=setTimeout(()=>go(1),420)
}
cover.onended=finishCover;
function schedule(){
 clearTimeout(timer);
 if(!canRun()||step!==0)cover.pause();
 if(!canRun())return;
 if(step!==0){timer=setTimeout(()=>go(1),3900);return}
 if(cover.ended){finishCover();return}
 cover.play().catch(()=>{if(canRun()&&step===0&&cover.paused)timer=setTimeout(()=>go(1),3900)});
}
function draw(){
 pages.forEach((b,i)=>{
 const left=i%2===1,shown=spread||(step===0?i===0:i===2*step||i===2*step-1);
 const pos=step===0?'var(--book-cover,50.5%)':left?'var(--book-left,39.5%)':'var(--book-spine,61.5%)';
 b.style.left=pos;b.style.opacity=shown?1:0;b.style.zIndex=shown?4:1;
 b.tabIndex=shown?0:-1;b.setAttribute('aria-hidden',String(!shown));b.style.transform='translateX('+(shown?0:(i*0.16))+'%)';
 });
 sound.hidden=spread||step!==0||!!turn;
 const zh=document.documentElement.lang==='zh-Hant'||new URLSearchParams(location.search).get('lang')==='zh';
 seriesTitle.textContent=step===0?(zh?'02 / FILE 001 封面':'02 / FILE 001 COVER'):(zh?'03 / Dream 50 攝影系列':'03 / Dream 50 Photo Series');
 pageRange.textContent=step===0?'':(2*step)+' — '+(2*step+1);
 status.textContent=step===0?'FILE 001  /  COVER':(2*step)+' — '+(2*step+1);
 toggle.textContent=spread?'Collapse ↙':'Expand ↗';toggle.setAttribute('aria-expanded',spread);
 pause.innerHTML=playing?'Ⅱ':'<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path fill="currentColor" d="M2 1L11 6L2 11Z"/></svg>';pause.setAttribute('aria-label',playing?'Pause automatic turning':'Resume automatic turning');
}
function stopTurn(){
 serial++;turn?.remove();turn=null;
 root.querySelectorAll('.restPage').forEach(el=>el.remove());
 if(root.classList.contains('turning')){
  root.classList.add('settling');root.classList.remove('turning');draw();
  root.getBoundingClientRect();root.classList.remove('settling');
 }
}
function go(dir){
 if(spread||turn)return;
 const before=step;step=(step+dir+5)%5;
 if(step===0){cover.currentTime=0}
 if(before===0)cover.pause();
 if(reduce.matches||Math.abs(before-step)>1){draw();schedule();return}
 const id=++serial,forward=dir>0,index=forward?before*2:step*2;
 const f=turn=document.createElement('div');f.className='turn';f.style.left='var(--book-spine,61.5%)';
 let face=pages[index].firstChild.cloneNode();
 if(before===0&&cover.readyState>=2){
  const still=document.createElement('canvas');still.width=cover.videoWidth;still.height=cover.videoHeight;
  still.getContext('2d').drawImage(cover,0,0);face=still
 }
 f.append(face,pages[index+1].firstChild.cloneNode());root.append(f);
 const start=forward?0:-180,end=forward?-180:0;
 sound.hidden=true;root.classList.add('turning');
 const timing={duration:940,easing:'cubic-bezier(.35,.05,.2,1)',fill:'both'};
 const from=before===0?-50:0,to=step===0?-50:0;
 const leftIndex=Math.min(before,step)*2-1,rightIndex=Math.max(before,step)*2;
 for(const idx of [leftIndex,rightIndex]){
  if(idx<0)continue;
  const rest=pages[idx].firstChild.cloneNode();
  rest.className='restPage';rest.style.left=idx===leftIndex?'var(--book-left,39.5%)':'var(--book-spine,61.5%)';root.insertBefore(rest,f);
  rest.animate([{transform:'translateX('+from+'%)'},{transform:'translateX('+to+'%)'}],timing);
 }
 const a=f.animate([{transform:'translateX('+from+'%) rotateY('+start+'deg)'},{transform:'translateX('+to+'%) rotateY('+end+'deg)'}],timing);
 a.onfinish=()=>{if(id!==serial)return;stopTurn();schedule()};clearTimeout(timer);
}
prev.onclick=()=>go(-1);next.onclick=()=>go(1);pause.onclick=()=>{playing=!playing;draw();schedule()};
toggle.onclick=()=>{stopTurn();clear();spread=!spread;board.classList.toggle('spread',spread);draw();schedule()};
document.addEventListener('keydown',e=>{if(e.key==='Escape')clear();if(!visible||spread||!root.contains(document.activeElement))return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.stopPropagation();e.preventDefault();go(e.key==='ArrowRight'?1:-1)}},true);
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.leaf'))clear()});
document.addEventListener('visibilitychange',schedule);
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>.45;schedule()},{threshold:[0,.45]}).observe(board);
draw();
})();
