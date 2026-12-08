(()=>{
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let layer,frame;
 function clear(){cancelAnimationFrame(frame);layer?.remove();layer=null}
 window.addEventListener('pageshow',e=>{if(e.persisted){clear();if(!reduced.matches)wipe(.5,.5,true,clear)}});
 function wipe(x,y,reveal,done){
 const canvas=layer=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const step=Math.max(12,Math.round(Math.min(innerWidth,innerHeight)/26));
 const w=canvas.width=Math.ceil(innerWidth/step),h=canvas.height=Math.ceil(innerHeight/step);
 canvas.style.cssText='image-rendering:pixelated;position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;pointer-events:auto';
 document.body.append(canvas);ctx.fillStyle='#fff';
 if(reveal){canvas.dataset.reveal='1';ctx.fillRect(0,0,w,h)}
 const size=1,cells=[];
 for(let i=0;i<w;i+=size)for(let j=0;j<h;j+=size)
 cells.push({i,j,t:Math.hypot((i+size/2)/w-x,(j+size/2)/h-y)+.075*Math.random()});
 cells.sort((a,b)=>a.t-b.t);
 let pos=0;const end=cells[cells.length-1].t,duration=reveal?320:245;let last,elapsed=0;
 function tick(now){
 elapsed+=last===undefined?0:Math.min(42,now-last);last=now;
 const t=Math.min(1,elapsed/duration);
 while(pos<cells.length&&cells[pos].t<=t*end){
 const {i,j}=cells[pos++];if(reveal)ctx.clearRect(i,j,size,size);else ctx.fillRect(i,j,size,size);
 }
 if(t<1)frame=requestAnimationFrame(tick);else done();
 }
 frame=requestAnimationFrame(tick);
 }
 if(reduced.matches)return;
 const routes=new Set(['index','projects','projects-grid','insufficient-space','ccc','motivation','dream-50','chip-fortuner','ji-tai','cambodia','rasengan'].map(n=>new URL(n+'.html',location.href).pathname));
 routes.add(new URL('./',location.href).pathname);
 function target(e){
 const a=e.target.closest('a[href]');
 return a&&a.origin===location.origin&&routes.has(a.pathname)&&(a.pathname!==location.pathname||a.search!==location.search)&&!a.hasAttribute('download')&&(!a.target||a.target==='_self')?a:null;
 }
 const warmed=new Set();
 function warm(e){
 const a=target(e);if(!a||warmed.has(a.href)||navigator.connection?.saveData)return;
 warmed.add(a.href);const hint=document.createElement('link');hint.rel='prefetch';hint.href=a.href;hint.as='document';document.head.append(hint);
 }
 document.addEventListener('pointerover',warm);document.addEventListener('focusin',warm);
 document.addEventListener('click',e=>{
 const a=target(e);if(!a)return;
 if(e.defaultPrevented||e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();if(layer){if(!layer.dataset.reveal)return;clear()}
 const r=a.getBoundingClientRect(),x=(e.detail?e.clientX:r.left+r.width/2)/innerWidth,y=(e.detail?e.clientY:r.top+r.height/2)/innerHeight;
 wipe(x,y,false,()=>{try{sessionStorage.setItem('pixel-entry',JSON.stringify([a.pathname,x,y,Date.now()]))}catch{}
 location.assign(a.href);const outgoing=layer;setTimeout(()=>{if(layer===outgoing)clear()},4000)});
 });
 const nav=performance.getEntriesByType('navigation')[0];
 if(nav?.type==='reload'||nav?.type==='back_forward'){wipe(.5,.5,true,clear);return}
 try{
 const [path,x,y,time]=JSON.parse(sessionStorage.getItem('pixel-entry')||'[]');
 if(path===location.pathname){sessionStorage.removeItem('pixel-entry');if(Date.now()-time<15000)wipe(x,y,true,clear)}
 }catch{}
})();
