function typeLine(line){
 const length=line.textContent.trim().length;
 if(!length||line.style.display==='none')return;
 const size=+line.getAttribute('font-size'),y=+line.getAttribute('y'),x=+line.getAttribute('x');
 const caption=size<=15,subtitle=size>=23;
 let start=caption?300:subtitle?270:470;
 if(y<130||size===18&&y>820&&y<840&&x<90)start=30;
 let row=0,offset=0;
 for(let prev=line.previousElementSibling;prev;prev=prev.previousElementSibling){
  const py=+prev.getAttribute('y'),px=+prev.getAttribute('x');
  if(Math.abs(py-y)<2&&px<x&&x-px<600)offset+=prev.textContent.length;
  if(py<y-3&&y-py<225&&Math.abs(px-x)<30)row++;
 }
 start+=Math.min(row,9)*97+Math.min(140,x*.075)+Math.min(320,offset*9);
 const ns=line.namespaceURI;
 if(!line._reveal){
  const clip=document.createElementNS(ns,'clipPath'),rect=document.createElementNS(ns,'rect');
  clip.id='type-'+(++typeLine.serial);clip.append(rect);
  const width=+line.getAttribute('textLength')||line.getComputedTextLength();
  for(const [key,value] of Object.entries({x:x-3,y:y-size*1.35,width:width+10,height:size*1.85}))rect.setAttribute(key,value);
  rect.style.transformBox='fill-box';rect.style.transformOrigin='left center';
  line.ownerSVGElement.append(clip);
  line._reveal={clip,rect};
 }
 const {clip,rect}=line._reveal;
 if(line._anim)line._anim.cancel();
 line.setAttribute('clip-path','url(#'+clip.id+')');
 const a=line._anim=rect.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{delay:start,duration:Math.min(540,length*(caption?9:subtitle?14:11)),easing:'steps('+length+',end)',fill:'backwards'});
 a.onfinish=()=>{if(line._anim===a)line.removeAttribute('clip-path')};
}
typeLine.serial=0;
(()=>{
const low=matchMedia('(prefers-reduced-motion: reduce)');
function reveal(board){
 if(low.matches)return;
 const list=[...board.querySelectorAll('svg text')].filter(line=>line.textContent.trim()&&line.style.display!=='none').sort((a,b)=>Number(a.getAttribute('x'))-Number(b.getAttribute('x')));
 if(document.documentElement.hasAttribute('data-mobile-lightweight')&&
    matchMedia('(pointer:coarse), (max-width:650px)').matches){
  for(const line of list)line.animate([{opacity:0},{opacity:1}],{duration:320,easing:'ease-out'});
  return;
 }
 const counts={};
 for(const line of list){
  const y=+line.getAttribute('y'),size=+line.getAttribute('font-size');
  line.getAnimations().forEach(a=>a.cancel());
  if(size>=35){
   const row=Math.round(y/4);
   if(!line.children.length){
    const letters=Array.from(line.textContent);line.textContent='';
    for(const char of letters){
     const span=document.createElementNS('http://www.w3.org/2000/svg','tspan');
     span.textContent=char;line.append(span)
    }
   }
   const n=list.filter(l=>+l.getAttribute('font-size')>=35&&Math.round(+l.getAttribute('y')/4)===row).reduce((a,l)=>a+l.textContent.length,0);
   counts[row]??=0;
   for(const span of line.children){
    span.getAnimations().forEach(a=>a.cancel());
    span.animate([{opacity:0},{opacity:1}],{delay:70+counts[row]++*Math.min(32,820/n),duration:45,fill:'backwards'})
   }
  }else{
   typeLine(line);
  }
 }
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.target.hasAttribute('data-entrance-hold'))return;
 if(e.isIntersecting&&e.intersectionRatio>=.11) {
  if(!e.target.dataset.played){e.target.dataset.played='1';reveal(e.target)}
 }else if(!e.isIntersecting)delete e.target.dataset.played
}),{threshold:[0,.11]});
document.querySelectorAll('.sheet,.row,header,footer').forEach(el=>{
 if(el.matches('.sheet')){
  if(el.hasAttribute('data-static-deck'))return;
  observer.observe(el);
  el.addEventListener('deck:entrance-ready',()=>{
   observer.unobserve(el);
   observer.observe(el);
  });
 }
 else if(!low.matches)el.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:390,delay:Math.max(0,[...document.querySelectorAll('.row')].indexOf(el))*55,fill:'backwards'})
});
const preview=document.querySelector('.preview');
if(preview){reveal(preview);new MutationObserver(()=>reveal(preview)).observe(preview,{childList:true})}
})();
document.documentElement.classList.add('animatedDeck');
