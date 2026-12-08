(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver)return;
const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return;
 io.unobserve(target);
 const img=target.querySelector('img');
 const reveal=()=>{if(target.getBoundingClientRect().bottom>0)target.animate([{translate:'0 22px',opacity:.08},{translate:'0 0',opacity:1}],{duration:570,easing:'cubic-bezier(.22,1,.36,1)'})};
 if(img&&!img.complete)img.addEventListener('load',reveal,{once:true});else reveal();
}));
document.querySelectorAll('figure:has(button[data-src]),.sheet,.folio').forEach(el=>{
 if(el.matches('figure')||matchMedia('(min-width:761px) and (orientation:landscape)').matches)io.observe(el);
});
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
