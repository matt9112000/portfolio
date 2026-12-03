(()=>{
const css=document.createElement('style');
css.textContent='.stillBoard .foldKey,.fileBoard .reader .toolbar{top:13%;right:4.3%}.stillBoard .foldKey,.fileBoard .reader .toolbar .switch{font:700 clamp(10px,1cqw,18px)/1 Galyon,Arial,sans-serif;padding:0 1em;min-height:max(22px,2.3cqw)}';
document.head.append(css);
const maps={
2:[[35,45,109,115],...Array.from({length:12},(_,i)=>[212+i%4*43,45+Math.floor(i/4)*39,35,36])],
3:[[187,11,67,82],[258,11,30,45],[289,11,36,45],[326,11,65,45],[258,58,53,35],[312,58,25,35],[338,58,53,35]],
5:[[124,59,68,80],[210,20,63,85],[280,61,42,44],[325,61,44,44],[210,118,63,76],[280,118,43,44],[327,118,43,44]],
6:[[17,159,87,53],[195,44,61,78],[195,132,61,78],[263,44,117,88],[263,138,31,36],[302,138,32,36],[342,138,38,36]],
7:[[119,126,66,83],[190,49,67,82],[260,49,62,82],[326,49,61,82]],
8:[[212,42,115,58],[327,42,58,29],[327,71,58,29],[213,131,86,44],[299,131,86,44]],
9:[[215,35,117,74],[333,35,54,36],[333,72,54,37],[215,120,63,45],[279,120,40,22],[279,142,40,23],[320,120,67,45]],
17:[[18,49,104,67],[124,49,51,67],[18,122,54,54],[74,122,54,54],[130,122,45,54],[249,49,56,60],[308,49,56,60],[249,115,56,60],[308,115,56,60]],
18:[[19,49,83,110],[114,49,83,110],[216,58,72,82],[310,60,67,77]],
22:[[16,153,66,54],[92,153,93,54]]};
const items=[];
function add(el,rects,w,h,page,index=0){if(!el)return;
const sources=rects.map((_,i)=>{const image=new Image();image.decoding='async';image.dataset.path='details/'+page+'-'+(index+i)+'.jpg';return image});
const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){sources.forEach(im=>im.src=im.dataset.path);io.disconnect()}},{rootMargin:'300px'});io.observe(el);
items.push({el,rects,w,h,sources})}
for(const el of document.querySelectorAll('.board>img')){
 const n=el.closest('.inventory')?8:Number(el.getAttribute('src').match(/(\d+)\.jpg/)?.[1]);
 if(maps[n])add(el,maps[n],400,215,n);
}
add(document.querySelector('#night .widePage'),[[155,65,91,65],[155,136,91,42],[390,65,91,64],[390,135,91,42]],500,281,13);
add(document.querySelector('#reflection .widePage'),[[291,49,100,150],[329,20,55,36],[371,36,61,49],[432,27,42,61],[391,85,91,61],[311,164,65,50],[366,136,108,72]],500,281,14);
add(document.querySelector('img[alt^="Thirty different"]'),Array.from({length:30},(_,i)=>[i%6*45.7,Math.floor(i/6)*61,41,54]),270,300,12);
for(const el of document.querySelectorAll('img[alt^="An upward"],img[alt^="Players holding"],.archivePoster'))add(el,[[0,0,1,1]],1,1,el.matches('.archivePoster')?26:12,el.matches('.archivePoster')?0:el.closest('#entryFrame')?31:30);
const canvas=document.createElement('canvas');canvas.style.cssText='position:fixed;pointer-events:none;z-index:100;opacity:0;transition:opacity .16s,transform .23s cubic-bezier(.22,.75,.24,1)';document.body.append(canvas);
let current,frame;
function hide(){if(!current)return;current=null;cancelAnimationFrame(frame);canvas.style.opacity=0;canvas.style.transform='none'}
function hover(e){
 if(e.pointerType!=='mouse'||e.target.closest('button,a,iframe,.viewer,.explore,.recap,.gameClip,.zoom'))return hide();
 for(const {el,rects,w,h,sources} of items){
 const r=el.getBoundingClientRect();if(!r.width||!r.height||e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)continue;
 const X=(e.clientX-r.left)*w/r.width,Y=(e.clientY-r.top)*h/r.height;
 const hit=rects.slice().reverse().find(([x,y,a,d])=>X>=x&&X<x+a&&Y>=y&&Y<y+d);if(!hit)continue;
 const src=sources[rects.indexOf(hit)];if(!src.src)src.src=src.dataset.path;
 if(hit===current)return;hide();current=hit;
 const [x,y,a,d]=hit,l=r.left+x*r.width/w,t=r.top+y*r.height/h,W=a*r.width/w,H=d*r.height/h;
 const scale=Math.min(1.34,(innerWidth-8)/W,(innerHeight-8)/H);
 if(scale<=1)return hide();
 const dx=Math.max(4-l,Math.min((1-scale)*W/2,innerWidth-4-l-W*scale)),dy=Math.max(4-t,Math.min((1-scale)*H/2,innerHeight-4-t-H*scale));
 canvas.width=Math.ceil(W*2.68);canvas.height=Math.ceil(H*2.68);canvas.dataset.source=src.dataset.path;
 Object.assign(canvas.style,{transition:'none',left:l+'px',top:t+'px',width:W+'px',height:H+'px',transformOrigin:'0 0',transform:'none',opacity:0,boxShadow:'0 6px 24px #0005'});
 const ctx=canvas.getContext('2d');
 function paint(){if(current!==hit)return;
 if(!src.naturalWidth){src.onload=paint;return}
 ctx.clearRect(0,0,canvas.width,canvas.height);
 const z=Math.max(canvas.width/src.naturalWidth,canvas.height/src.naturalHeight),iw=src.naturalWidth*z,ih=src.naturalHeight*z;
 ctx.imageSmoothingQuality='high';ctx.drawImage(src,(canvas.width-iw)/2,(canvas.height-ih)/2,iw,ih);
 }
 paint();void canvas.offsetWidth;canvas.style.transition=matchMedia('(prefers-reduced-motion:reduce)').matches?'none':'opacity .15s,transform .23s cubic-bezier(.22,.75,.24,1)';canvas.style.opacity=1;canvas.style.transform='translate('+dx+'px,'+dy+'px) scale('+scale+')';return;
 }hide()
}
document.addEventListener('pointermove',hover);document.addEventListener('pointerdown',hide,true);document.addEventListener('scroll',hide,true);window.addEventListener('resize',hide);window.addEventListener('blur',hide);document.documentElement.addEventListener('pointerleave',hide);
})();
