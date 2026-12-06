// Only balance two-line copy with a short last line. Keep full column widths.
(()=>{
 const media=matchMedia('(max-width:760px) and (orientation:portrait)');
 const scope=':is(.portrait-sheet,.mobilePage,#guide,#pass .passInner)';
 let frame;
 function schedule(){
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>{
   document.querySelectorAll('.folio-balance').forEach(n=>n.classList.remove('folio-balance'));
   if(!media.matches)return;
   const range=document.createRange(), short=[];
   document.querySelectorAll(scope+' :is(h1,h2,h3,p,small,figcaption)').forEach(n=>{
    if(!n.clientWidth||n.querySelector('br,p,h3,button,img,svg'))return;
    range.selectNodeContents(n);
    const lines=[];
    for(const r of range.getClientRects()){
     if(!r.width)continue;
     const y=r.top+r.height/2;
     let line=lines.find(l=>Math.abs(l.y-y)<r.height*.45);
     if(!line)lines.push(line={y,left:r.left,right:r.right});
     line.left=Math.min(line.left,r.left);
     line.right=Math.max(line.right,r.right);
     if(lines.length>2)break;
    }
    if(lines.length===2&&lines[1].right-lines[1].left<n.getBoundingClientRect().width*.5)short.push(n);
   });
   short.forEach(n=>n.classList.add('folio-balance'));
  });
 }
 let width=innerWidth;
 addEventListener('resize',()=>{if(width!==innerWidth){width=innerWidth;schedule()}});
 media.addEventListener('change',schedule);
 new MutationObserver(records=>{if(media.matches&&records.some(({target,addedNodes})=>target.parentElement?.closest(scope)||target.closest?.(scope)||[...addedNodes].some(n=>n.matches?.(scope)||n.querySelector?.(scope))))schedule()}).observe(document.body,{childList:true,subtree:true,characterData:true});
 document.fonts.ready.then(schedule);
 schedule();
})();

// Retain the original playback target and its accessible description.
(()=>{
 const mobile=matchMedia('(max-width:760px) and (orientation:portrait)');
 const selector='.mobileGame .watchGame,#phoneScenes #playReel,.portrait-actions .portrait-action';
 function sync(){
  document.querySelectorAll(selector).forEach(button=>{
   if(button.matches('.portrait-action')&&!button.closest('.portrait-film,[data-artboard="20"],[data-artboard="28"]'))return;
   if(!button.dataset.filmLabel){
    button.dataset.filmLabel=button.textContent.trim();
    if(!button.hasAttribute('aria-label'))button.setAttribute('aria-label',button.dataset.filmLabel);
   }
   button.classList.toggle('folio-watch',mobile.matches);
   const title=mobile.matches?(document.documentElement.lang.startsWith('zh')?'播放短片':'Watch film'):button.dataset.filmLabel;
   if(button.textContent!==title)button.textContent=title;
  });
 }
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.matches?.(selector)||n.querySelector?.(selector))))sync()}).observe(document.body,{subtree:true,childList:true});
 mobile.addEventListener('change',sync);
 sync();
})();
