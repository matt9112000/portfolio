(()=>{
 const media = matchMedia('(max-width: 760px) and (orientation: portrait)');
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const warmImages=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   warmImages.unobserve(target);
   target.loading='eager';
  }
 },{rootMargin:'360px 0px'});
 const reveal=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   reveal.unobserve(target);
   if(!target.classList.contains("await-photo"))continue;
   const img=target.matches('img')?target:target.querySelector('img');
   img.loading='eager';
   const show=()=>{
    target.classList.remove('await-photo');
    if(reduceMotion.matches||!media.matches||!target.isConnected||!target.animate)return;
    const rect=target.getBoundingClientRect();
    const direction=rect.left+rect.width/2-innerWidth/2;
    const offset=Math.abs(direction)>45?`translateX(${Math.sign(direction)*12}px)`:'translateY(10px)';
    target.animate([{opacity:0,transform:offset},{opacity:1,transform:'none'}],
     {duration:460,easing:'cubic-bezier(.22,.72,.28,1)'});
   };
   if(img.decode)img.decode().then(show,show);else show();
  }
 },{threshold:0});


 window.observePortfolioPhoto=item=>{
  if(reduceMotion.matches)return;
  item.classList.add('await-photo');
  warmImages.observe(item.matches('img')?item:item.querySelector('img'));
  reveal.observe(item);
 };
 document.querySelectorAll('#pass .story img,#night .mobileGame > img,#guide .guideSteps img,#reflection .mobilePage > img').forEach(window.observePortfolioPhoto);
})();
