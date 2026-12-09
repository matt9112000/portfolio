(()=>{

const head=document.querySelector('.portrait-cover .portrait-heading');
if(!head)return;
const zh=document.documentElement.lang.startsWith('zh'),pick=(a,b)=>zh?a:b;
const [scope,label,value]={
1:[pick("品牌識別、選品、互動與快閃展覽","Brand identity, curation, interaction and pop-up exhibitions")],
19:[pick('紀錄片攝影與剪輯','Documentary cinematography and editing'),pick('我的分工','Credits'),pick('共同攝影、共同剪輯','Co-cinematography and co-editing')],
21:[pick('標誌、中文標準字與品牌應用','Symbol, Chinese lettering and brand applications'),'Clients',pick('冀泰工業','JI TAI Industrial Co., Ltd.')],
27:[pick('手持裝置與影片','Handheld Device and Film')]
}[head.closest('[data-artboard]').dataset.artboard];
const el=(name,text)=>{const n=document.createElement(name);n.textContent=text;return n};
const aside=el('aside','');
aside.append(el('b',pick('設計範疇','Scope')),scope);
if(label)aside.append(el('b',label),value);
head.replaceChildren(head.querySelector('h1'),el('span',head.querySelector('small')?.textContent||head.querySelector('p')?.textContent||scope),el('p',Array.from(head.querySelectorAll('p'),p=>p.textContent).slice(head.querySelector('small')||head.querySelectorAll('p').length<2?0:1).join(' ')),aside);
if(head.closest("[data-artboard]").dataset.artboard==="21")head.querySelector("p").textContent=pick("冀泰工業專門製造非石棉墊片，依客戶需求加工，並供應國內外多種品牌的墊片材料。走訪冀泰工廠時，我發現需求量最大的兩種墊片形狀是圓形與方形。從孔洞到外緣，反覆出現的圓弧與直角，成了 JT 標誌的起點。","JI TAI manufactures custom non-asbestos gaskets and supplies gasket materials from Taiwanese and international brands. On a visit to the factory, I learned that round and square gaskets were in highest demand. The curves and right angles I saw in the cutouts and outer edges became the starting point for the JT mark.");
document.querySelector('.project-opening')?.remove();
document.querySelectorAll('.portrait-sheet:not(.portrait-cover) .portrait-heading').forEach((h,i)=>{
const s=h.querySelector('small')||el('small','');
s.textContent=String(i+1).padStart(2,'0')+'　/　'+(s.textContent||({20:'Film sequence',22:'Symbol and wordmark',23:'Color and applications',28:'Origin and process'}[h.closest('[data-artboard]').dataset.artboard]||'Film')).toUpperCase();
h.prepend(s);
});
document.querySelectorAll('.portrait-caption,.portrait-gallery-caption,figcaption').forEach(c=>{if(!c.children.length)c.textContent=c.textContent.replace(/^0\d\s*\/\s*/,'')});
})();
(()=>{
 const section=document.querySelector('[data-artboard="23"]');
 if(section){
 const gallery=section.querySelector('.portrait-gallery'),box2=document.createElement('div');
 box2.className='jt-visit jt-use';
 const frames=Array.from(gallery.querySelectorAll('.portrait-figure'));
 const shirt=frames[3],photo=shirt.querySelector("img"),caption=document.documentElement.lang.startsWith("zh")?"T-SHIRT 模擬圖":"T-SHIRT MOCKUP";
 photo.src="assets/jt-shirt4.webp";photo.alt=caption;photo.dataset.original=photo.src;photo.loading="eager";shirt.querySelector("button").setAttribute("aria-label",caption);shirt.querySelector(".portrait-gallery-caption").textContent=caption;
 frames.push(section.querySelector('.jt-palette'));
 box2.append(...frames);
 gallery.before(box2);
 gallery.querySelector('.portrait-justified')?.remove();
 if(!gallery.children.length)gallery.remove();
 }
 document.querySelectorAll('[data-artboard="9"] .portrait-gallery>.portrait-justified').forEach(group=>{
 const box=document.createElement('div');
 box.className='jt-visit kh-stills';
 box.append(...group.querySelectorAll('button'));
 const caption=group.querySelector('.portrait-gallery-caption');
 group.className='exhibit-row';
 group.replaceChildren(box,...(caption?[caption]:[]));
 });
 const wardrobe=document.querySelector('[data-artboard="2"] .portrait-wardrobe-grid');
 if(wardrobe){
 const box=document.createElement('div');
 box.className='jt-visit kh-stills origin-slider';
 box.append(...wardrobe.querySelectorAll('button'));
 wardrobe.querySelectorAll('figure').forEach(f=>f.remove());
 wardrobe.className='origin-items';
 wardrobe.prepend(box);
 wardrobe.parentElement.classList.add('origin-pair');
 }
 for(const box of document.querySelectorAll('.jt-visit')){
 const phoneOnly=box.matches('.mimii-three'),phone=matchMedia('(max-width:760px)');
 const slides=Array.from(box.children),nav=document.createElement('div');
 nav.className='photo-dots';
 let index=0,start=null,drag=false,visible=false;
 const dots=slides.map((slide,i)=>{
 const b=document.createElement('button');b.type='button';
 b.setAttribute('aria-label',document.documentElement.lang.startsWith('zh')?'第 '+(i+1)+' 張':'Photo '+(i+1));
 b.onclick=()=>show(i);nav.append(b);return b});
 box.append(nav);
 if(phoneOnly)phone.addEventListener('change',()=>show(index));
 let displayed=-1, request=0, finishFade;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function prepare(slide){
  return Promise.all([...slide.querySelectorAll('img')].map(img=>{
   img.loading='eager';
   return img.decode().then(()=>img.naturalWidth>0,()=>false);
  }));
 }
 async function show(n){
  const token=++request;
  if(phoneOnly&&!phone.matches){
   finishFade?.();nav.hidden=true;slides.forEach(s=>s.hidden=false);displayed=-1;return;
  }
  nav.hidden=false;
  index=(n+slides.length)%slides.length;
  if(displayed===index)return;
  const next=slides[index],old=slides[displayed];
  if(old){
   const ready=await prepare(next);
   if(token!==request)return;
   if(!ready.every(Boolean)){index=displayed;return}
  }
  finishFade?.();
  const fade=old&&!reduced.matches&&old.offsetWidth>0;
  const prior=fade?old.style.cssText:'';
  if(fade){
   old.inert=true;
   old.style.cssText+=';position:absolute!important;top:0!important;left:0!important;margin:0!important;pointer-events:none!important;z-index:5!important;';
  }
  displayed=index;
  slides.forEach((s,i)=>{
   s.hidden=i!==index&&!(fade&&s===old);
   dots[i].setAttribute('aria-current',String(i===index));
  });
  if(fade){
   const animation=old.animate([{opacity:1},{opacity:0}],{duration:320,easing:'ease-in-out'});
   finishFade=()=>{
    animation.onfinish=animation.oncancel=null;
    animation.cancel();
    old.hidden=true;
    old.inert=false;
    old.style.cssText=prior;
    finishFade=null;
   };
   animation.onfinish=animation.oncancel=finishFade;
  }
 }
 box.querySelectorAll('img').forEach(i=>i.draggable=false);
 box.addEventListener('pointerdown',e=>{drag=false;start=e.target.closest('.photo-dots')?null:[e.clientX,e.clientY]});
 box.addEventListener('pointercancel',()=>start=null);
 box.addEventListener('pointerup',e=>{
 if(!start||nav.hidden)return;
 const dx=e.clientX-start[0],dy=e.clientY-start[1];start=null;
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)){drag=true;show(index+(dx<0?1:-1))}
 });
 box.addEventListener('click',e=>{if(drag){drag=false;e.preventDefault();e.stopPropagation()}},true);
 box.addEventListener('keydown',e=>{if(!nav.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1));dots[index].focus({preventScroll:true})}});
 new IntersectionObserver(([entry])=>{
  if(entry.isIntersecting)prepare(slides[index]);
  if(entry.isIntersecting&&!nav.hidden)prepare(slides[(index+1)%slides.length]);
 },{rootMargin:"700px 0px"}).observe(box);
 new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(box);
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
 if(visible&&!document.hidden&&!start&&!box.matches(':hover,:focus-within')&&!document.querySelector('dialog[open],#spacePrompt:not([hidden]):not([inert])'))show(index+1)
 },5000);
 show(0)}
})();
const jtVisit=document.querySelector(".jt-visit:not(.kh-stills)");
if(jtVisit){
 const label=document.createElement('small');
 label.textContent='LOGO TYPE';
 label.style.cssText='display:block;grid-column:1/-1;margin:12px 0 8px;font:12px/1.9 Galyon,Arial;letter-spacing:.08em;color:#111';
 const tag=document.createElement('span');
 tag.textContent='AI-assisted animation';
 tag.style.cssText='display:inline-block;margin-left:10px;padding:2px 8px;border:1px solid currentColor;border-radius:99px;font:500 11px/1.3 Arial,sans-serif;letter-spacing:0;text-transform:none;vertical-align:middle';
 tag.style.cssText+=';grid-area:1 / 1;justify-self:start;margin:0 0 8px';
 const notes=document.querySelector('.jt-portrait-notes');
 if(notes){tag.style.gridArea='auto / 1 / auto / -1';tag.style.width='fit-content';notes.before(tag);}
 jtVisit.after(label);
}
document.querySelectorAll('.mimii-three img[src*="mimii-winner"],.mimii-three img[src*="mimii-jury"]').forEach(img=>{
 const render=()=>{
 const c=document.createElement('canvas'),w=c.width=img.naturalWidth,h=c.height=img.naturalHeight,ctx=c.getContext('2d');
 ctx.drawImage(img,0,0);
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data;
 for(let i=0;i<d.length;i+=4){
 const r=d[i],g=d[i+1],b=d[i+2];
 if(g>b+12&&Math.abs(r-g)<Math.max(12,g*.2)){
 const v=Math.min(255,Math.round(g*255/238));d[i]=d[i+1]=d[i+2]=v;
 }
 }
 ctx.putImageData(pixels,0,0);
 if(img.src.includes("mimii-winner"))ctx.clearRect(704,390,w-704,50);
 else ctx.clearRect(0,590,30,60);
 img.src=c.toDataURL();img.dataset.original=img.src;
 };
 img.loading='eager';
 if(img.complete&&img.naturalWidth)render();else img.addEventListener('load',render,{once:true});
});
{
 const hero=document.querySelector('.mimii-hero');
 if(hero){
 const text=document.createElement('div');
 text.className='mimii-intro';
 text.append(hero.querySelector('.portrait-heading'),...hero.querySelectorAll('.portrait-copy'));
 hero.className='mimii-opening';
 hero.replaceChildren(text,hero.querySelector('button'));
 }
}
{
 const opening=document.querySelector('.mimii-opening');
 if(opening){
 const campaign=document.querySelector('.mimii-seven').parentElement;
 const pair=document.createElement('div');
 pair.className='mimii-pair';
 opening.after(pair);
 pair.append(opening.querySelector('button'),campaign);
 const caption=campaign.querySelector('figcaption'); if(caption){
 pair.append(caption);
 // Center on the fixed gutter between the 42fr and 58fr columns.
 pair.style.setProperty('--join','calc(42% + 1.28px)');
 }
 }
}
{
 const originalCover=document.querySelector('.portrait-cover[data-artboard="1"]>img.portrait-photo');
 if(originalCover){
 originalCover.replaceWith(spaceCover());
 }
}

(()=>{
 const lead=document.querySelector('[data-artboard="1"] .portrait-heading p');
 if(!lead)return;
 const origin=document.createElement('span');
 origin.style.cssText='display:block;margin-top:.5em';
 origin.textContent=document.documentElement.lang.startsWith('zh')?'「空間不足」取自我玩遊戲時常看到的提示。背包一滿，想撿起新道具，就得先整理物品欄。有一天，面對塞滿二手衣的袋子，我發現自己也在做同樣的選擇。從背包到衣櫃，能裝下的東西總是有限。要為新東西騰出空間，我們會留下什麼？':'Insufficient Space takes its name from a familiar message in video games. When my inventory was full, I had to make room before I could pick up another item. Faced with a bag overflowing with secondhand clothes, I recognized the same dilemma. A backpack or a closet can only hold so much. When we need to make room, what do we keep?';
 lead.append(origin);
})();

for(const box of document.querySelectorAll('.jt-visit:not(.mimii-seven):not(.mimii-three)')){
 const caption=box.nextElementSibling, dots=box.querySelector('.photo-dots');
 if(!dots||!caption?.matches('figcaption,.portrait-gallery-caption'))continue;
 box.classList.add('captioned-slider');
 caption.classList.add('slider-label');
 const layout=()=>{
  const width=box.clientWidth;
  if(!width)return;
  const range=document.createRange();range.selectNodeContents(caption);
  const fits=caption.offsetHeight<=23 && range.getBoundingClientRect().width+10<(width-dots.offsetWidth)/2;
  box.style.setProperty('--dot-gap',fits?'0px':(caption.offsetHeight+6)+'px');
  caption.style.setProperty('--after-label',fits?'9px':'30px');
 };
 const ro=new ResizeObserver(layout);ro.observe(box);ro.observe(caption);ro.observe(dots);
 document.fonts.ready.then(layout);
}

{
 const gallery=document.querySelector('[data-artboard="28"] .kh-rows');
 const opening=document.querySelector('[data-artboard="27"] .portrait-heading>p');
 const story=gallery?.querySelector(':scope>.portrait-copy');
 const memory=gallery?.querySelector('figure:last-of-type>.portrait-copy');
 if(opening&&story&&memory){
  opening.append(document.createElement('br'),...Array.from(story.querySelectorAll('p')).flatMap((p,i)=>[...(i?[document.createElement('br')]:[]),...p.childNodes]));
  story.replaceWith(memory);
 }
}

{
 const slider=document.querySelector('.origin-slider');
 if(slider){
  const tag=document.createElement('span');
  tag.className='wardrobe-credit';tag.textContent='AI-assisted';slider.append(tag);
  const pair=slider.closest('.origin-pair'),right=slider.nextElementSibling;
  const sync=()=>{
   const left=pair.querySelector('figure>.portrait-copy'),target=right.nextElementSibling;
   if(!left||!target||innerWidth<=760)return;
   const y=el=>{let top=0;for(;el;el=el.offsetParent)top+=el.offsetTop;return top};
   const delta=y(target)-y(left);
   if(delta)pair.style.setProperty('--caption-gap',Math.max(0,parseFloat(getComputedStyle(left.previousElementSibling).marginBottom)+delta)+'px');
  };
  const observer=new ResizeObserver(sync);
  observer.observe(slider.parentElement);observer.observe(right);sync();
 }
}

{
 const winner=document.querySelector('.mimii-three>figure:nth-child(2)');
 if(winner){
  const button=winner.querySelector('button'),img=button.querySelector('img'),caption=winner.querySelector('figcaption');
  const alignWinner=()=>{
   if(!img.naturalWidth||!img.offsetHeight)return;
   const width=Math.min(img.clientWidth,img.clientHeight*img.naturalWidth/img.naturalHeight);
   const inset=(button.clientWidth-width)/2+width*141/724;
   button.style.setProperty('translate',((winner.clientWidth-caption.offsetWidth)/2-inset)+'px 0','important');
  };
  const observer=new ResizeObserver(alignWinner);
  [winner,img,caption].forEach(node=>observer.observe(node));
  img.addEventListener('load',alignWinner);alignWinner();
 }
}
