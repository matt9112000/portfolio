(()=>{
const home=document.querySelector('main.home>header'),zh=new URLSearchParams(location.search).get('lang')==='zh',lang=zh?'?lang=zh':'?lang=en';
const link=(name,url)=>{const a=document.createElement('a');a.textContent=name;a.href=url;return a};
const name=link('LI-TING, CHUANG','index.html'+lang);name.className='site-signature';
document.body.append(name);
if(!home)return;
const directory=location.pathname.includes('projects');
const nav=document.createElement('nav');nav.className='site-pill';
const full=document.createElement('button');full.textContent='⛶';full.setAttribute('aria-label',zh?'全螢幕':'Full screen');
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
nav.append(link(directory?(zh?'自我介紹':'ABOUT'):(zh?'作品目錄':'Projects'),(directory?'index.html':'projects.html')+lang),link(zh?'EN':'中文',zh?'?lang=en':'?lang=zh'),full);
document.body.append(nav);home.hidden=true;
})();
window.addEventListener('load',()=>{
 const label=new URLSearchParams(location.search).get('lang')==='zh'?'作品目錄':'Projects';
 document.querySelectorAll('nav a[href*="projects.html"],footer a[href*="projects.html"],.end a[href*="projects.html"],#projectTools a[href*="projects.html"]').forEach(a=>{if(!a.children.length)a.textContent=label});
});
try{
 const [target,stamp]=JSON.parse(sessionStorage.getItem('cover-entry')||'[]');
 if(target===location.pathname){
 sessionStorage.removeItem('cover-entry');
 if(!document.startViewTransition&&Date.now()-stamp<8000&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
 document.body.animate([{opacity:0},{opacity:1}],{duration:340,easing:'ease-out'});
 }
}catch{}
(()=>{
const desktop=matchMedia('(min-width:761px)');
let current,raf;
function sync(){
 const title=document.querySelector('.home .works,.home header, .portrait-cover .portrait-heading h1,main h1,#top .mobilePage h2');
 const anchor=document.querySelector('.home .works,.home .portrait-stage')||title;
 if(!anchor)return;
 const name=document.querySelector('.site-signature');
 if(!name)return;
 const home=!!document.querySelector('main.home');
 const left=(home?document.querySelector('main.home'):anchor).getBoundingClientRect().left;
 if(left>=0&&left<innerWidth/2)name.style.left=left+'px';
 if(!home&&title&&desktop.matches){
 const group=title.closest('.portrait-heading')||title.closest('.mobilePage')||title.closest('main');
 if(group){
 const old=parseFloat(group.style.getPropertyValue('--head-shift'))||0;
 let y=0;for(let el=title;el;el=el.offsetParent)y+=el.offsetTop;const shift=64-y;
 if(Math.abs(shift)<100&&shift!==old){group.style.setProperty('--head-shift',shift+'px');group.style.translate='0 var(--head-shift)'}
 }
 }
 if(current!==anchor){current=anchor;observer.observe(anchor)}
}
const queue=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(sync)};
const observer=new ResizeObserver(queue);
observer.observe(document.body);window.addEventListener('resize',queue);window.addEventListener('load',queue);document.fonts.ready.then(queue);queue();
desktop.addEventListener('change',()=>{document.querySelectorAll('[style*="--head-shift"]').forEach(g=>{g.style.removeProperty('--head-shift');g.style.removeProperty('translate')});queue()});
})();
(()=>{
 const name=document.querySelector('.site-signature');
 if(!name)return;
 const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
 ctx.canvas.width=ctx.canvas.height=1;
 let dark=false,pending=false;
 function sample(x,y){
 for(const el of document.elementsFromPoint(x,y)){
 if(el===name||name.contains(el))continue;
 const style=getComputedStyle(el);
 if(+style.opacity<.3)continue;
 const media=el.matches('img,video,canvas')?el:null;
 let src=media;
 if(!src&&style.backgroundImage.startsWith('url("')){
 const url=style.backgroundImage.split('"')[1];
 if(!cache.has(url)){const img=new Image();img.onload=schedule;cache.set(url,img);img.src=url}
 src=cache.get(url);
 }
 if(src){
 const r=el.getBoundingClientRect(),w=src.naturalWidth||src.videoWidth||src.width,h=src.naturalHeight||src.videoHeight||src.height;
 const fit=media?style.objectFit:style.backgroundSize;
 let a=r.width,b=r.height;
 if(fit==='cover'||fit==='contain'){const k=(fit==='cover'?Math.max:Math.min)(a/w,b/h);a=w*k;b=h*k}
 const [px,py]=(media?style.objectPosition:style.backgroundPosition).split(' ').map(v=>v.endsWith('%')?parseFloat(v)/100:.5);
 const u=(x-r.left-(r.width-a)*px)/a,v=(y-r.top-(r.height-b)*py)/b;
 if(u>=0&&u<1&&v>=0&&v<1&&w&&h)try{
 ctx.clearRect(0,0,1,1);ctx.drawImage(src,Math.floor(u*w),Math.floor(v*h),1,1,0,0,1,1);
 const [red,g,b2,alpha]=ctx.getImageData(0,0,1,1).data;
 if(alpha>128)return .213*red+.715*g+.072*b2;
 }catch{ctx.canvas.width=1}
 }
 const rgb=style.backgroundColor.match(/[\d.]+/g)?.map(Number);
 if(rgb&&(rgb.length===3||rgb[3]>.6))return .213*rgb[0]+.715*rgb[1]+.072*rgb[2];
 }
 return 255;
 }
 const cache=new Map();
 function update(){
 pending=false;
 const r=name.getBoundingClientRect();if(!r.width)return;
 let sum=0;
 for(let i=0;i<9;i++)sum+=sample(r.left+r.width*(i+.5)/9,r.top+r.height/2+(i%3-1)*4);
 dark=sum/9<(dark?142:122);
 name.style.setProperty('--signature-ink',dark?'#fff':'#000');
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 for(const event of ['scroll','resize','load','pageshow','transitionend','animationend'])window.addEventListener(event,schedule,true);
 schedule();
})();
