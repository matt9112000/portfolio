(()=>{
 const media = matchMedia('(max-width: 760px) and (orientation: portrait)');
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const warmImages=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   warmImages.unobserve(target);
   target.loading='eager';
  }
 },{rootMargin:'600px 0px'});
 const reveal=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue;
   reveal.unobserve(target);
   if(!target.classList.contains("await-photo"))continue;
   const img=target.matches('img')?target:target.querySelector('img');
   if(!img){target.classList.remove('await-photo');continue;}
   img.loading='eager';
   const show=()=>{
    target.classList.remove('await-photo');
    if(document.documentElement.classList.contains('editorial-entry')||reduceMotion.matches||!media.matches||!target.isConnected||!target.animate)return;
    const mosaic=target.closest('[data-artboard="3"] .portrait-justified');
    if(mosaic){
     const i=[...mosaic.querySelectorAll('.portrait-photo-button')].indexOf(target);
     const pose=[[-24,24,-5,0],[0,34,3,75],[24,22,5,150],[19,30,4,85],[-16,24,-4,0],[-20,28,-3,0],[21,32,5,90]][i];
     if(pose){
      const [x,y,angle,delay]=pose;
      target.animate([
       {opacity:0,transform:`translate(${x}px,${y}px) rotate(${angle}deg) scale(.93)`},
       {opacity:1,transform:`translateY(-2px) rotate(${-angle*.12}deg) scale(1.006)`,offset:.74},
       {opacity:1,transform:'none'}
      ],{duration:650,delay,easing:'cubic-bezier(.23,.65,.28,1)',fill:'backwards'});
      return;
     }
    }
    const rect=target.getBoundingClientRect();
    const direction=rect.left+rect.width/2-innerWidth/2;
    const offset=Math.abs(direction)>45?`translateX(${Math.sign(direction)*12}px)`:'translateY(10px)';
    target.animate([{opacity:0,transform:offset},{opacity:1,transform:'none'}],
     {duration:460,easing:'cubic-bezier(.22,.72,.28,1)'});
   };
   if(img.decode)img.decode().then(show,show);else show();
  }
 },{rootMargin:'48px 0px',threshold:0});


 window.observePortfolioPhoto=item=>{
  if(reduceMotion.matches)return;
  const img=item.matches('img')?item:item.querySelector('img');
  if(!img)return;
  if(document.documentElement.classList.contains('editorial-entry')){warmImages.observe(img);return}
  item.classList.add('await-photo');
  warmImages.observe(img);
  reveal.observe(item);
 };
 document.querySelectorAll('#pass .story img,#night .mobileGame > img,#guide .guideSteps img,#reflection .mobilePage > img').forEach(window.observePortfolioPhoto);
})();
