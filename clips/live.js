(()=>{
const bg=document.querySelector('img[src="motion/8.jpg"]'),board=bg.parentElement,sheet=board.parentElement;
board.classList.add('inventory');bg.src='clips/home.jpg';
const win=document.createElement('div');win.className='webWindow';bg.after(win);
const iframe=document.createElement('iframe');iframe.title='Insufficient Space — official website';iframe.tabIndex=-1;
const url='https://insufficientspace.com/';
function fit(){
 const w=win.clientWidth,h=win.clientHeight;if(!w||!h)return;
 for(const child of win.querySelectorAll('iframe')){
  const width=child===iframe?Math.max(1100,w):Math.max(920,w),scale=w/width,height=Math.round(h/scale);
  if(child.width!==String(width))child.width=width;
  if(child.height!==String(height))child.height=height;
  child.style.transform='scale('+scale+')';
 }
}
new ResizeObserver(fit).observe(win);
const portrait=matchMedia('(max-width:760px) and (orientation:portrait)');
function load(){if(portrait.matches||iframe.isConnected)return;iframe.onload=()=>iframe.classList.add('ready');iframe.src=url;win.append(iframe);fit()}
new IntersectionObserver(([e])=>{if(e.isIntersecting)load()},{rootMargin:'75% 0px'}).observe(board);
portrait.addEventListener('change',()=>{
 if(portrait.matches)iframe.remove();
 else if(Math.abs(board.getBoundingClientRect().top)<innerHeight*1.75)load();
});
win.insertAdjacentHTML('afterend','<div class="artPane leftSide"></div><div class="artPane rightSide"></div>');
for(const item of board.querySelectorAll('svg text,a,video')){
 const side=item.tagName==='text'?Number(item.getAttribute('x'))<990:parseFloat(item.style.left)<50;
 item.classList.add(side?'leftSide':'rightSide');
}
const toggle=document.createElement('button');toggle.className='webToggle';toggle.textContent='Explore live site ↗';toggle.setAttribute('aria-expanded','false');
const ext=document.createElement('a');ext.className='external';ext.href=url;ext.target='_blank';ext.rel='noopener';ext.textContent='Open in tab ↗';board.append(toggle,ext);
let product=null;
for(const text of board.querySelectorAll('svg text'))if(text.textContent.includes('/shop.html'))text.remove();
for(const link of board.querySelectorAll('a[href*="/shop.html"]')){
 const href=link.href,ccc=href.includes('001-ccc');
 const btn=document.createElement('button');btn.className='productLink rightSide';btn.textContent=ccc?'Explore CCC ↗':'Try sticker editor ↗';
 btn.style.top=ccc?'48.6%':'83.35%';
 btn.onclick=()=>mode(true,href);link.replaceWith(btn);
}
function mode(on,href=url){
 if(product){product.remove();product=null}
 ext.href=href;
 if(on&&href!==url){
  product=document.createElement('iframe');product.className='detailFrame';product.title=href.includes('001-ccc')?'Interactive CCC model':'Virtual sticker editor';product.onload=()=>product?.classList.add('ready');product.src=href;win.append(product);
 }
 board.querySelectorAll('.productLink').forEach(b=>b.inert=on);

 if(on){load();sheet.classList.remove('zoom');if(Math.abs(board.getBoundingClientRect().top+board.offsetHeight/2-innerHeight/2)>innerHeight*.18)sheet.scrollIntoView({block:'center',behavior:'instant'})}
 board.classList.toggle('explore',on);iframe.tabIndex=on&&!product?0:-1;
 board.querySelectorAll('a:not(.external)').forEach(a=>a.inert=on);
 toggle.textContent=on?'← Back to portfolio':'Explore live site ↗';toggle.setAttribute('aria-expanded',on);fit();
}
toggle.onclick=()=>mode(!board.classList.contains('explore'));
function back(){if(board.classList.contains('explore'))mode(false)}
sheet.addEventListener('wheel',back,{passive:true});
sheet.addEventListener('touchmove',back,{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')back()});
new IntersectionObserver(([e])=>{if(e.intersectionRatio<.55)back()},{threshold:.55}).observe(board);
})();
