(()=>{
 document.documentElement.classList.add('editorial-entry');
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver)return;
 document.addEventListener('DOMContentLoaded',()=>{
 const io=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
 if(!isIntersecting)continue;
 io.unobserve(target);
 if(target.getBoundingClientRect().bottom<=0)continue;
 const anim=target.animate([{translate:'0 22px',opacity:.08},{translate:'0 0',opacity:1}],{duration:570,delay:target.matches('p')?65:0,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
 anim.id='chapter-slide';
 }
 });
 const roots=document.querySelectorAll('.portrait-sheet:not(.portrait-cover),main section:not(#play)');
 for(const root of roots){
 if(root.closest('#play,header,.portrait-cover'))continue;
 for(const el of root.querySelectorAll('small,h2,h3,p,figure,img,video')){
 if(el.closest('dialog,.slideImage,.board,#play,.portrait-cover,figcaption,nav,.portrait-caption,.portrait-gallery-caption')||el.matches('img,video,p')&&el.closest('figure'))continue;
 if(el.getClientRects().length&&el.getBoundingClientRect().top>=innerHeight)io.observe(el);
 else if(el.getClientRects().length&&scrollY===0)io.observe(el);
 }
 }
 },{once:true});
})();
(()=>{
 function compact(){
 document.querySelectorAll(':is(.portrait-copy,.mobilePage,.guideInner,.passInner,.story,.intro,.project-opening) p:not(.portrait-caption)+p:not(.portrait-caption)').forEach(p=>{
 const s=getComputedStyle(p.parentElement);
 p.style.setProperty('--paragraph-gap',/grid|flex/.test(s.display)?s.rowGap.replace('normal','0px'):'0px');
 });
 }
 compact();
 addEventListener('load',compact);
 addEventListener('resize',compact);
 new MutationObserver(compact).observe(document.body,{childList:true,subtree:true});
})();
