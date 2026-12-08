(() => {
 const media = matchMedia('screen');
 const chinese = document.documentElement.lang === 'zh-Hant';
 const copy = (en, zh) => chinese ? zh : en;
 // Regions of the exported artwork, in the 205 × 110 slide coordinate system.
 const regions = {
  2: [[17,21,75,85],[106,21,195,85]],
  3: [[8,4,89,110],[94,4,205,51],[97,70,158,110]],
  4: [[6,22,90,106],[91,24,141,73],[141,24,196,73]],
  5: [[3,24,57,93],[61,28,101,73],[104,8,193,101]],
  6: [[7,21,97,77],[97,20,131,107],[132,20,196,68],[132,68,196,92],[7,79,56,109]],
  7: [[8,21,97,105],[97,21,198,72]],
  9: [[6,25,108,88],[108,16,203,49],[108,51,203,88]],
  16: [[9,22,59,91],[79,22,189,69]],
  17: [[6,22,92,92],[127,22,187,92]],
  18: [[8,22,103,85],[107,26,200,82]],
  22: [[111,27,149,48],[154,28,190,48],[8,78,43,107],[47,78,95,107]],
  23: [[6,22,101,95],[101,22,193,104]],
  25: [[0,0,66,110],[143,0,205,110]]
 };
 const liveBoards = new Set([22,26]);
 const originalGroups = {
  2:[[1],[7,5,10,9,2,6,11,13,8,12,4,3]],
  7:[[1,4],[2,0,3]],9:[[1],[4,3,2],[8,5,6,7]],
  17:[[0,1,3,2,4],[6,5,8,7]],18:[[0,1],[2,3]],
  22:[[0],[1]],23:[[0],[1,2,3]]
 };
 const imageSizes = {
  1: [[1500, 719]],
  2: [null, [1423, 1500], [1285, 1293], [1025, 1025], [1025, 1025], [1025, 1025], [1025, 1025], [1025, 1025], [1285, 1295], [1284, 1284], [1025, 1025], [1025, 1025], [1025, 1025], [1025, 1025]],
  3: [null, [1103, 1500], [1000, 1500], [1041, 1500], [1200, 1500], [1200, 1500], [1500, 1000], [1500, 1000], [1500, 1000], [1000, 1500]],
  4: [null, [440, 438], [448, 439], [522, 438]],
  5: [[1002, 1270], [1495, 1500], [1441, 1500], [1125, 1500], [1250, 1500], [1500, 1498], [1456, 1500], [1298, 1500]],
  6: [null, [1391, 1500], [1500, 1418], [1109, 829], [1477, 894], [1024, 1172], [1500, 816], [844, 1092], [844, 1092]],
  7: [[333, 438], [1500, 1499], [1211, 1500], [1118, 1500], [1200, 1500]],
  9: [null, [711, 438], [1500, 1018], [1500, 993], [1500, 952], [1500, 845], [1500, 845], [1500, 979], [1500, 1072]],
  15: [[1500, 958]],
  16: [[1376, 1098], [1500, 836], [1500, 821]],
  17: [[1500, 958], [1123, 1500], [1488, 1500], [1489, 1500], [1233, 1500], [1382, 1500], [1388, 1500], [1358, 1500], [1352, 1500]],
  18: [[1126, 1500], [1126, 1500], [992, 1122], [1116, 1196]],
  19: [[1500, 1000]],
  20: [[1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 938], [1500, 1126], [1500, 1000], [1500, 938]],
  21: [[1500, 750]],
  22: [[1495, 1500], [960, 961]],
  23: [[1500, 1125], [1500, 1125], [1500, 1125], [1500, 1500]],
  24: [[1500, 1000]],
  25: [[850, 1500], [879, 1500]],
  27: [[1500, 925]],
  28: [[1500, 859], [1500, 859], [1500, 859], [1500, 859], [1500, 859], [1500, 859], [1500, 859], [1500, 1000]],
 };
 const graphicSizes = {"sketch-detail":[1074,1083],"mimii-filter": [665, 770], "mimii-jury": [937, 1137]};
 const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
 function make(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
 }

 function sectionText(board, page, fallback) {
  const nodes = [...board.querySelectorAll('svg text')].filter(node =>
   node.textContent.trim() && node.style.display !== 'none');
  const size = node => Number(node.getAttribute('font-size'));
  const y = node => Number(node.getAttribute('y'));
  const x = node => Number(node.getAttribute('x'));
  const titleSize = Math.max(0,...nodes.filter(node => !(page === 8 && /sketch/i.test(node.textContent))).map(size));
  const titleNodes = nodes.filter(node => size(node) === titleSize && size(node) >= 35);
  titleNodes.sort((a,b) => Math.abs(y(a)-y(b))<2 ? x(a)-x(b) : y(a)-y(b));
  const title = titleNodes.length ? titleNodes.map((node,index) => {
   const previous = titleNodes[index-1];
   const gap = previous && x(node)-x(previous)-Number(previous.getAttribute('textLength'));
   const wordBreak = previous && (Math.abs(y(node)-y(previous)) >= 2 || gap > titleSize*.17)
    && /[a-z0-9]$/i.test(previous.textContent) && /^[a-z0-9]/i.test(node.textContent);
   return (wordBreak ? ' ' : '') + node.textContent;
  }).join('').trim() : fallback;
  const tags = nodes.filter(node => size(node) === 18 && Number(node.getAttribute('font-weight')) >= 700 && y(node) < 135);
  const tag = tags[0];
  const blocks = [];
  for(const node of nodes) {
   if(titleNodes.includes(node)||node===tag)continue;
   const text=node.textContent.trim();
   if(page===18&&/^(實體樣品、背卡插畫與包裝示意|Physical sample, illustrated backing card, and packaging mockup)$/i.test(text))continue;
   if(!text||/^https?:\/\//.test(text))continue;
   const number=/^0[1-9]\s*[/／]/.test(text);
   const kind=number?'caption':Number(node.getAttribute('font-weight'))>=700&&size(node)>=19?'h3':'p';
   const prev=blocks.at(-1);
   const nextLine=prev&&Math.abs(x(node)-prev.x)<45&&y(node)>prev.y&&y(node)-prev.y<38;
   const sameLine=prev&&Math.abs(y(node)-prev.y)<2&&x(node)>prev.x&&x(node)-prev.x<360;
   if(prev?.kind===kind&&!number&&(sameLine||nextLine)){
    const touchesChinese = /[\p{Script=Han}，。；：、）]$/u.test(prev.text) || /^[\p{Script=Han}，。；：、）]/u.test(text);
    const space = chinese && touchesChinese ? '' : ' ';
    prev.text+=space+text;prev.y=y(node);if(!sameLine||page!==2)prev.x=x(node);
   }else blocks.push({kind,text,x:x(node),y:y(node),startY:y(node), ink:node.getAttribute('fill')});
  }
  return {title,tag:tag?.textContent,blocks,ink:titleNodes[0]?.getAttribute('fill'),tagInk:tag?.getAttribute('fill')};
 }

 const original=(page,id)=>`assets/portrait-originals/${page}-${id}.webp`;
 function galleryImage(src,label,eager=false) {
  const item=zoomable(picture(src,label,eager),label);
  window.observePortfolioPhoto?.(item);
  return item;
 }

 function picture(src,label,eager=false){
  const image=make('img','portrait-photo');
  const id=src.match(/portrait-originals\/([^/]+)\.webp$/)?.[1];
  const [page,index]=id?.split('-')||[];
  const size=imageSizes[page]?.[index]||graphicSizes[id];
  if(page==="23")src+="?v=full-bleed";
  if(size) [image.width,image.height]=size;
  if(eager)image.fetchPriority='high';
  image.alt=label;image.decoding='async';image.loading=eager?'eager':'lazy';image.src=src;
  return image;
 }

 function control(label,action) {
  const button=make('button','portrait-action',label);
  button.type='button';button.onclick=action;
  return button;
 }

 function zoomable(photo,label) {
  const button=make('button','portrait-photo-button');
  button.type='button';button.setAttribute('aria-label',label);
  button.append(photo);
  button.onclick=()=>{
   const dialog=make('dialog','portrait-lightbox');
   const close=control('',()=>dialog.close());
   close.classList.add('dismiss');
   close.setAttribute('aria-label',copy('Close','關閉'));
   const enlarged=photo.cloneNode(true);
   enlarged.loading="eager";
   if(photo.dataset.original)enlarged.src=photo.dataset.original;
   dialog.append(enlarged,close);
   dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
   dialog.addEventListener('close',()=>{dialog.remove();button.focus({preventScroll:true})},{once:true});
   document.body.append(dialog);dialog.showModal();
  };
  return button;
 }

 function filmActions(board) {
  return [...board.querySelectorAll('.filmBtn')].map(button=>control(
   button.textContent.trim()||button.getAttribute('aria-label')||copy('Watch film','播放影片'),
   ()=>button.click()
  ));
 }

 function stillViewer(group,grid,row){
  const photos=[...grid.children];
  let expanded=false,index=0;
  grid.id='film-group-'+row;
  grid.classList.add('still-strip');
  const images=photos.map(item=>item.querySelector('img'));
  const prepare=()=>Promise.all(images.map(async img=>{
   img.loading='eager';
   if(img.decode)await img.decode();
   else if(!img.complete)await new Promise((resolve,reject)=>{
    img.addEventListener('load',resolve,{once:true});
    img.addEventListener('error',reject,{once:true});
   });
   if(!img.naturalWidth)throw new Error('Still unavailable');
  }));
  const nearby=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return;
   nearby.disconnect();
   prepare().catch(()=>{});
  },{rootMargin:'500px 0px'});
  nearby.observe(grid);
  let transition,pending=false;
  const toggle=control('',async()=>{
   if(pending)return;
   if(!expanded){
    pending=true;
    toggle.setAttribute('aria-busy','true');
    try{
     for(const img of images)if(img.complete&&!img.naturalWidth)img.src=img.src;
     await prepare();
    }catch{return}
    finally{pending=false;toggle.removeAttribute('aria-busy')}
    if(!grid.isConnected||!grid.clientWidth)return;
    photos.forEach(item=>item.classList.remove('await-photo'));
   }
   if(transition){transition.finish();settle()}
   const width=grid.clientWidth;
   if(!expanded)index=Math.max(0,Math.min(photos.length-1,Math.round(grid.scrollLeft/(width||1))));
   const start=grid.offsetHeight;
   expanded=!expanded;
   update();
   if(reduceMotion.matches||!grid.animate){settle();return}
   grid.classList.remove('still-strip');
   grid.scrollLeft=0;
   const full=width*9/16;
   const timing={duration:620,easing:'cubic-bezier(.22,.75,.24,1)',fill:'both'};
   const bounds=grid.getBoundingClientRect();
   const rects=photos.map(item=>item.getBoundingClientRect());
   const frames=(single,tiled)=>expanded?[single,tiled]:[tiled,single];
   photos.forEach((item,i)=>{
    const r=rects[i];
    item.style.transformOrigin='0 0';
    item.style.zIndex=i===index?'2':'1';
    const dx=bounds.left-r.left,dy=bounds.top-r.top;
    const single={transform:`translate(${dx}px,${dy}px) scale(${width/r.width},${full/r.height})`,opacity:i===index?1:0};
    item.animate(frames(single,{transform:'translate(0px,0px) scale(1,1)',opacity:1}),timing);
   });
   transition=grid.animate([{height:start+'px'},{height:(expanded?bounds.height:full)+'px'}],timing);
   transition.onfinish=settle;
  });
  function settle(){
   if(transition){
    transition.onfinish=null;transition.cancel();transition=null;
    photos.forEach(item=>{
     item.getAnimations().forEach(a=>a.cancel());
     item.style.removeProperty('z-index');item.style.removeProperty('transform-origin');
    });
   }
   grid.classList.toggle('still-strip',!expanded);
   grid.scrollLeft=expanded?0:index*grid.clientWidth;
  }
  toggle.classList.add('still-toggle');
  toggle.setAttribute('aria-controls',grid.id);
  function update(){
   toggle.setAttribute('aria-expanded',String(expanded));
   toggle.setAttribute('aria-label',copy((expanded?'Collapse':'Expand')+' stills 0'+row,(expanded?'收合':'展開')+'劇照 0'+row));
   toggle.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">'+(expanded?
    '<rect x="2" y="5" width="20" height="14" rx="1" stroke="currentColor" fill="none" stroke-width="2"/>':
    '<path fill="currentColor" d="M3 3h5v5H3zM10 3h5v5h-5zM17 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5zM17 10h5v5h-5zM3 17h5v5H3zM10 17h5v5h-5zM17 17h5v5h-5z"/>')+'</svg>';
  }
  update();
  group.classList.add('still-viewer');
  group.prepend(toggle);
  photos.forEach((photo,i)=>photo.addEventListener('click',()=>{index=i}));
 }

 function addStillGallery(page,gallery,blocks) {
  const cambodia=page===20;
  const columns=cambodia?5:4;
  const rows=cambodia?3:2;
  const captions=blocks.filter(block=>block.kind==='caption');
  appendCopy(gallery,blocks.filter(block=>block.kind!=='caption'&&block.startY<400));
  for(let row=0;row<rows;row++){
   const group=make('figure','portrait-figure');
   const grid=make('div','portrait-gallery portrait-contact');
   for(let column=0;column<columns;column++){
    const index=row*columns+column+1;
    const label=copy(`Film still ${index}`,`劇照 ${index}`);
    const photo=galleryImage(original(page,index-1),label);
    if(cambodia&&column>0)photo.classList.remove('await-photo');
    grid.append(photo);
   }
   if(columns%2)grid.lastElementChild.classList.add('still-wide');
   group.append(grid);
   if((cambodia||page===28)&&innerWidth>760){grid.className="jt-visit kh-stills";gallery.classList.add("kh-rows")}else if(cambodia)stillViewer(group,grid,row+1);
   const caption=captions.find(block=>block.text.startsWith('0'+(row+1)));
   const detail=make('figcaption','');
   const lines=[...(caption?[caption]:[]),...(!cambodia&&row===1?blocks.filter(block=>block.kind!=='caption'&&block.startY>=400):[])];
   appendCopy(detail,lines);
   if(lines.length)group.append(detail);
   gallery.append(group);
  }
 }

 function appendCopy(parent,blocks) {
  if(!blocks.length)return;
  const detail=make('div','portrait-copy');
  for(const {kind,text,ink} of blocks){
   const line=make(kind==='caption'?'p':kind,kind==='caption'?'portrait-caption':kind==='h3'?'deckSubheading':'',text);
   if(ink)line.style.color=ink;
   detail.append(line);
  }
  parent.append(detail);
 }

 function figure(src,label,blocks=[]) {
  const item=make('figure','portrait-figure');
  item.append(galleryImage(src,label));
  const captions=blocks.filter(block=>block.kind==='caption');
  if(captions.length){
   const caption=make('figcaption','portrait-aligned-caption');
   appendCopy(caption,captions);
   item.append(caption);
  }
  appendCopy(item,blocks.filter(block=>block.kind!=='caption'));
  return item;
 }

 function overlay(item,heading,blocks) {
  const layer=make('div','portrait-image-copy');
  if(heading)layer.append(heading);
  appendCopy(layer,blocks);
  item.classList.add('portrait-text-over-image');
  item.append(layer);
 }

 function justifiedRows(group,counts) {
  const items=[...group.querySelectorAll(':scope > figure')];
  group.className='portrait-justified';
  for(const count of counts){
   const row=make('div','portrait-photo-row');
   for(const item of items.splice(0,count)){
    const image=item.querySelector('img');
    item.style.flexGrow=image.getAttribute('width')/image.getAttribute('height');
    row.append(item);
   }
   group.append(row);
  }
 }

 function pictureGroup(page,ids,label) {
  if(ids.length===1)return figure(original(page,ids[0]),label);
  const group=make('div',page===2?'portrait-wardrobe-grid':'portrait-pair portrait-picture-set');
  for(const id of ids){
   const src=original(page,id);
   const item=figure(src,label);
   if(page===2){
    const thumbnail=item.querySelector('img');
    thumbnail.dataset.original=src;
    thumbnail.src=src.replace('.webp','-grid.webp');
   }
   group.append(item);
  }
  if([16,17,18,23].includes(page)&&ids.length>2)
   justifiedRows(group,ids.length===5?[2,3]:ids.length===4?[2,2]:[3]);
  if(page===9)justifiedRows(group,ids.length===3?[3]:[2,2]);
  if(page===7&&ids.length===2)group.className='ball-campaign';
  if(page===7&&ids.length===3)group.className='portrait-stickers';
  return group;
 }

 function renderMimii(gallery,title,blocks,heading) {
  const captions=blocks.filter(b=>b.kind==='caption');
  const campaign=blocks.filter(b=>b.kind==='p'&&b.startY>480&&b.startY<565);
  const filter=blocks.filter(b=>b.kind==='p'&&b.startY>=565&&b.startY<700).map(b=>({...b}));
  const winner=[];
  const ending=filter.at(-1);
  const sentences=ending?.text.match(/^(.*[.!?。！？])\s*([^.!?。！？]+[.!?。！？])$/);
  if(sentences){
   ending.text=sentences[1];
   winner.push({...ending,text:sentences[2].trim()});
  }
  const portrait=figure(original(3,1),title,captions.filter(b=>b.text.startsWith('01')));
  portrait.classList.add('mimii-hero');
  const hero=make('div','mimii-art');
  hero.append(portrait.querySelector('button'),heading);
  const intro=blocks.filter(b=>b.kind==='p'&&b.startY>900&&b.x<650);
  if(intro.length)appendCopy(hero,[{...intro[0],text:intro.map(b=>b.text).join(chinese?'':' ')}]);
  portrait.prepend(hero);
  appendCopy(portrait,campaign);
  gallery.append(portrait);
  const mosaic=pictureGroup(3,[4,2,5,6,7,9,8],title);
  if(innerWidth>760){
   mosaic.replaceChildren(...mosaic.querySelectorAll('button'));
   mosaic.className='jt-visit kh-stills mimii-seven';
  }else justifiedRows(mosaic,[3,2,2]);
  const campaignGroup=make("figure","portrait-figure");
  campaignGroup.append(mosaic);
  const campaignCaption=portrait.querySelector("figcaption");
  if(campaignCaption)campaignGroup.append(campaignCaption);
  gallery.append(campaignGroup);


  const track=make('div','portrait-carousel');
  track.tabIndex=0;
  track.setAttribute('role','region');
  track.setAttribute('aria-label',copy('MIMII campaign slides','MIMII 活動輪播'));
  const slides=[
   [innerWidth>760?'assets/mimii-add-yours.png':'assets/portrait-originals/mimii-filter.webp',copy('Find the Perfect Scene for Her','為她找到最合適的場景'),[...captions.filter(b=>b.text.startsWith('02')),...filter]],
   ['assets/portrait-originals/mimii-winner.webp',copy('The Winner Image','獲選作品'),[...captions.filter(b=>b.text.startsWith('03')),...winner]],
   ['assets/portrait-originals/mimii-jury.webp',copy('MIMII jury comment','MIMII 評審評語'),[]]
  ];
  for(const [src,label,lines] of slides)track.append(figure(src,label,lines));
  if(innerWidth>760){
   track.className='jt-visit kh-stills mimii-three';
   gallery.append(track);return;
  }
  const position=make('div','portrait-carousel-position');
  position.setAttribute('aria-hidden','true');
  for(const _ of slides)position.append(make('span',''));
  gallery.append(track,position);
  let index=0,hasInteracted=false;
  const showIndex=()=>{
   if(track.clientWidth)index=Math.round(track.scrollLeft/track.clientWidth);
   [...position.children].forEach((dot,i)=>dot.classList.toggle('active',i===index));
  };
  showIndex();
  track.addEventListener('scroll',showIndex,{passive:true});
  for(const event of ['pointerdown','keydown','wheel'])track.addEventListener(event,()=>{hasInteracted=true},{passive:true});
  setInterval(()=>{
   const {top,bottom,height}=track.getBoundingClientRect();
   const visible=height>0&&Math.min(bottom,innerHeight)-Math.max(0,top)>=height*.3;
   const reading=track.matches(':focus-within')||matchMedia('(hover:hover)').matches&&track.matches(':hover');
   if(visible&&media.matches&&!document.hidden&&!reduceMotion.matches&&!hasInteracted&&!reading){
    track.scrollTo({left:((index+1)%slides.length)*track.clientWidth,behavior:'smooth'});
   }
  },6500);
 }

 function renderCCC(page,gallery,title,blocks) {
  const byCaption=number=>blocks.filter(b=>b.kind==='caption'&&b.text.startsWith(number));
  const photo=(id,number,lines=[])=>figure(original(page,id),title,[...byCaption(number),...lines]);
  const pair=(...items)=>{const row=make('div','portrait-pair');row.append(...items);gallery.append(row);};
  appendCopy(gallery,blocks.filter(b=>b.x<180&&b.startY>180&&b.startY<230));
  if(page===4){
   const text=blocks.filter(b=>b.kind==='p'&&b.startY>700);
   const drawer=photo(1,'01');
   overlay(drawer,null,text.filter(b=>b.x<400));
   gallery.append(drawer);
   pair(photo(2,'02',text.filter(b=>b.x>800&&b.x<1200)),photo(3,'03',text.filter(b=>b.x>1200)));
  }else{
   pair(photo(0,'01'),photo(7,'02'));
   appendCopy(gallery,blocks.filter(b=>b.x>500&&b.x<800&&b.startY>700&&b.kind!=='caption'));
   const triptych=(...items)=>{
    const row=make('div','portrait-triptych');
    row.append(...items);
    gallery.append(row);
   };
   triptych(photo(3,'03'),photo(2,'04'),photo(1,'05'));
   appendCopy(gallery,blocks.filter(b=>b.x>1300&&b.startY>=170&&b.startY<290));
   triptych(photo(4,'06'),photo(5,'07'),photo(6,'08'));
   appendCopy(gallery,blocks.filter(b=>b.x>1300&&b.startY>815&&b.kind!=='caption'));

  }
 }

 function renderMaterials(gallery,title,blocks,board) {
  blocks=blocks.map(b=>({...b,text:b.text.replace(/3D\s*PRINTING/i,'').trim()})).filter(b=>b.text);
  const byNumber=number=>blocks.filter(b=>b.kind==='caption'&&b.text.startsWith(number));
  const text=(min,max)=>blocks.filter(b=>b.kind!=='caption'&&b.x>=min&&b.x<max&&b.startY>580);
  appendCopy(gallery,blocks.filter(b=>b.startY>180&&b.startY<220));
  const prototype=figure(original(6,6),title,[...byNumber('01'),...text(0,520)]);
  prototype.querySelector('button').append(make('span','printing-label','3D PRINTING'));
  gallery.append(prototype);
  const machining=make('div','portrait-pair');
  for(const [index,video] of [...board.querySelectorAll(':scope > video')].entries()){
   const image=original(6,index?7:8);
   const element=make('video','portrait-process');
   element.src=video.getAttribute('src').replace('clips/','clips/process-');
   const loadPoster=new IntersectionObserver(([entry],observer)=>{
    if(!entry.isIntersecting)return;
    observer.disconnect();
    if(!element.currentTime)element.poster=image;
   },{rootMargin:'600px 0px'});
   loadPoster.observe(element);
   element.muted=true;element.playsInline=true;element.controls=true;element.preload='none';
   const item=make('figure','portrait-figure');
   item.append(element);
   appendCopy(item,byNumber(index?'04':'03'));
   machining.append(item);
  }
  if(machining.children.length)gallery.append(machining);
  gallery.append(figure(original(6,4),title,[...byNumber('02'),...text(520,1200)]));
  gallery.append(figure(original(6,3),title,[...byNumber('05'),...text(1200,1921)]));
  const packaging=make('div','portrait-packaging');
  for(const [index,id] of [5,1,2].entries())packaging.append(figure(original(6,id),title,byNumber('0'+(6+index))));
  gallery.append(packaging);
 }

 function renderHonda(gallery,blocks,board) {
  const buttons=[...board.querySelectorAll('.filmBtn')];
  appendCopy(gallery,blocks.filter(b=>b.startY<400));
  const groups=[blocks.filter(b=>b.startY>=400&&b.startY<780),blocks.filter(b=>b.startY>=780)];
  for(const [index,button] of buttons.entries()){
   const label=button.getAttribute('aria-label');
   const item=figure(original(25,index),label);
   item.classList.add('portrait-film');
   const actions=make('div','portrait-actions');
   actions.append(control(button.textContent.trim(),()=>button.click()));
   actions.firstChild.setAttribute('aria-label',label);
   item.append(actions);
   appendCopy(item,groups[index]);
   gallery.append(item);
  }
 }

 function renderInventory(gallery,board,blocks) {
  const site=board.querySelector('.external').href;
  appendCopy(gallery,blocks.filter(b=>b.x<180&&b.startY>180&&b.startY<230));
  const frame=make('iframe','portrait-web');
  frame.title=copy('Insufficient Space official website','空間不足官方網站');
  frame.loading='lazy';frame.src=site;
  const actions=make('div','portrait-actions');
  const links=[site,...['001-ccc','002-squeeze-ball'].map(item=>new URL('shop.html?item='+item,site).href)];
  const labels=[copy('Home','首頁'),copy('Explore CCC','探索 CCC'),copy('Try sticker editor','自訂壓力球外觀')];
  const sections=[
   blocks.filter(b=>b.startY>790&&b.x<600&&b.kind==='p'),
   blocks.filter(b=>b.x>850&&b.startY>=490&&b.startY<620),
   blocks.filter(b=>b.x>850&&b.startY>=845&&b.startY<980)
  ];
  const description=make('div','inventory-slides');
  const indicators=make('div','portrait-carousel-position');
  const art=[[6]];
  for(const [index,ids] of art.entries()){
   const panel=make('section','inventory-slide');
   const images=make('div','inventory-art');
   for(const id of ids)images.append(picture(index===0?'assets/portrait-originals/sketch-detail.webp':original(8,id),labels[index]));
   panel.append(images);
   appendCopy(panel,sections[index].filter(b=>!b.text.includes('insufficientspace.com')).sort((a,b)=>a.startY-b.startY));
   description.append(panel);
   indicators.append(make('span',index===0?'active':''));
  }

  if(chinese){
   const body=description.querySelector('.portrait-copy');
   const title=body.querySelector('h3,.portrait-caption');
   body.replaceChildren(make('p','','我以最早啟發這個品牌的遊戲物品欄為基礎，設計並製作了網站。首頁以一顆旋轉的 disco 球體標示各個設計專案的位置。商店則將每件作品編號排列，也能看到作品照片、物件背後的故事和使用方式。'));
   body.append(title||make('p','portrait-caption','旋轉首頁'));
  }
  description.tabIndex=0;
  description.addEventListener('scroll',()=>{
   const selected=currentSlide();
   explore.textContent=exploreLabels[selected];
   [...indicators.children].forEach((dot,i)=>dot.classList.toggle('active',i===selected));
  },{passive:true});
  function select(index) {
   if(frame.src!==links[index])frame.src=links[index];
  }
  const stage=make('div','portrait-web-stage');
  const cover=make('div','portrait-web-copy');
  const exploreLabels=[copy('Explore live site ↗','探索互動網站 ↗'),copy('Explore CCC ↗','探索 CCC ↗'),copy('Explore Squeeze Ball ↗','探索壓力球 ↗')];
  const currentSlide=()=>Math.max(0,Math.min(2,Math.round(description.scrollLeft/(description.clientWidth||1))));
  const explore=control(exploreLabels[0],()=>setExploring(true));
  const back=control(copy('Back to portfolio','返回作品集'),()=>setExploring(false));
  function setExploring(on){
   if(on)select(currentSlide());
   stage.classList.toggle('exploring',on);
   frame.tabIndex=on?0:-1;
   cover.inert=on;
   actions.hidden=!on;
   (on?back:explore).focus({preventScroll:true});
  }
  cover.append(description,indicators,explore);
  actions.prepend(back);
  const version=make('span','inventory-version',copy('2026 Vibe Coding update','2026 Vibe Coding 更新版'));
  stage.append(frame,cover,version);
  gallery.append(stage,actions);
  actions.hidden=true;frame.tabIndex=-1;select(0);
 }

 function build() {
  if(!media.matches||document.documentElement.classList.contains('portrait-project'))return;
  const sheets=[...document.querySelectorAll('.sheet')];
  for (const [idx,sheet] of sheets.entries()) { const i=idx+(document.getElementById("cccCover")?1:0);
   const board=sheet.querySelector('.board'),image=board?.querySelector(':scope > img');
   if(!image)continue;
   const page=image.matches('.spaceCover')?1:board.matches('.inventory')?8:
    image.matches('.archiveBase')?26:Number(image.getAttribute('src').match(/(\d+)\.jpg/)?.[1]);
   const isLive=liveBoards.has(page);
   const {title,tag,blocks,ink,tagInk}=sectionText(board,page,image.alt);
   const group=make('article','portrait-sheet');
   group.dataset.artboard=page;
   const heading=make('div','portrait-heading');
   if(tag)heading.append(make('small','',tag));
   heading.append(make(i===0?'h1':'h2','',title));
   if(ink)group.style.color=ink;
   if(tagInk&&tag)heading.firstChild.style.color=tagInk;
   group.append(heading);
   const gallery=make('div','portrait-gallery');
   const actions=make('div','portrait-actions');

   if(i===0){
    if(ink&&/^#(?:[0-4][0-9a-f]){3}$/i.test(ink))group.classList.add('portrait-cover-light');
    const id=page===15?'chip-cover':page===19?'cambodia-cover':page+'-0';
    const fallback=page===27&&innerWidth>760?'assets/rasengan-full.webp':page===21&&innerWidth>760?'assets/jt-cover-full.webp':'assets/portrait-originals/'+id+'.webp';
    const backdrop=picture(page===1||innerWidth>760?fallback:'assets/phone-cover-'+id+'.webp','',true);
    if(page!==1)backdrop.addEventListener('error',()=>{backdrop.src=fallback},{once:true});
    group.classList.add('portrait-cover');
    group.prepend(backdrop);
    appendCopy(heading,blocks.filter(b=>b.kind==='p'&&
     !(page===21&&/^INDUSTRIAL CO\., LTD\.?$/i.test(b.text.trim()))));
    if(page===15&&!chinese){
     const intro=[...heading.querySelectorAll('p')].find(p=>p.textContent.startsWith('A character and merchandise for the Taiwan'));
     if(intro){
      const text=intro.textContent, split=text.indexOf('Taiwan');
      intro.replaceChildren(text.slice(0,split),document.createElement('br'),text.slice(split));
      intro.style.setProperty('text-align','left','important');
     }
    }
   }else if(page===3){
    renderMimii(gallery,title,blocks,heading);
   }else if(page===4||page===5){
    renderCCC(page,gallery,title,blocks);
   }else if(page===6){
    renderMaterials(gallery,title,blocks,board);
   }else if(page===8){
    renderInventory(gallery,board,blocks);
   }else if(page===16){
    const caption=(n,display=n)=>blocks.filter(b=>b.kind==='caption'&&b.text.startsWith(n))
     .map(b=>({...b,text:display+b.text.slice(2)}));
    const copyBlocks=blocks.filter(b=>b.kind!=='caption');
    appendCopy(heading,copyBlocks.filter(b=>b.startY<220));
    const suit=figure(original(16,1),title,caption('01'));
    const work=figure(original(16,2),title,caption('02','03'));
    const pair=make('div','character-pair');
    const glyphs=make('figure','portrait-figure character-glyphs');
    const stack=make('div','glyph-stack');
    for(const [name,label] of [['liang','良'],['niang','娘']]){
     const img=picture('assets/portrait-originals/'+name+'.webp',label);
     img.width=390;img.height=360;stack.append(img);
    }
    glyphs.append(stack);
    const legend=make('figcaption','portrait-aligned-caption');
    appendCopy(legend,caption('03','02'));glyphs.append(legend);
    pair.append(suit,glyphs);gallery.append(pair,work);
    const prose=make('div','character-prose');
    appendCopy(prose,copyBlocks.filter(b=>b.startY>650&&b.x>1200));
    appendCopy(prose,copyBlocks.filter(b=>b.startY>650&&b.x>600&&b.x<1200));
    gallery.append(prose);
   }else if(page===17){
    appendCopy(heading,blocks.filter(b=>b.startY<220).map(b=>({...b,kind:'h3'})));
    for(const [index,ids] of originalGroups[17].entries()){
     const group=pictureGroup(page,ids,title);
     for(const [rowIndex,row] of [...group.children].entries()){
      const number='0'+(1+index*2+rowIndex);
      const caption=blocks.find(b=>b.kind==='caption'&&b.text.startsWith(number));
      if(caption)row.after(make('p','portrait-gallery-caption',caption.text));
     }
     gallery.append(group);
     appendCopy(gallery,blocks.filter(b=>b.kind!=='caption'&&b.startY>880&&(b.x>1100)===Boolean(index)));
    }
   }else if(page===23){
    appendCopy(heading,blocks.filter(b=>b.startY<220));
    const caption=n=>blocks.filter(b=>b.kind==='caption'&&b.text.startsWith(n));
    for(const [index,ids] of originalGroups[23].entries()){
     const photos=pictureGroup(23,ids,title);
     const figures=index?[...photos.querySelectorAll('figure')]:[photos];
     figures.forEach((item,i)=>{
      const line=caption(index?['02','03','05'][i]:'01')[0];
      if(line)item.append(make('figcaption','portrait-gallery-caption',line.text.replace(/^05/,'04')));
     });
     gallery.append(photos);
    }
    const swatches=make('figure','jt-palette');
    const bands=make('div','jt-bands');
    const labels=[...board.querySelectorAll('svg text')].filter(el=>/^([0-9A-F]{6}|Pantone)/i.test(el.textContent.trim())).sort((a,b)=>Number(a.getAttribute('y'))-Number(b.getAttribute('y')));
    for(let i=0;i<5;i++){
     const hex=labels[2*i].textContent.trim();
     const band=make('div','jt-band');
     band.style.backgroundColor='#'+hex;
     band.style.color=labels[2*i].getAttribute('fill');
     band.append(make('span','',hex),make('span','',labels[2*i+1].textContent.trim()));
     bands.append(band);
    }
    swatches.append(bands,make('figcaption','portrait-gallery-caption',caption('04')[0].text.replace(/^04/,'05')));
    appendCopy(gallery,blocks.filter(b=>b.x<900&&b.startY>800&&b.kind==='p'));
    gallery.append(swatches);
   }else if(page===25){
    renderHonda(gallery,blocks,board);
   }else if(page===20||page===28){
    addStillGallery(page,gallery,blocks);
   }else if(page===22){
    if(innerWidth>760){const visit=make("div","jt-visit");["Factory floor","Cutting equipment","Gasket samples","Circular opening","Square opening","Round and square profiles"].forEach((en,i)=>{const label=copy(en,["工廠現場","加工設備","墊片樣本","圓形開孔","方形開孔","圓形與方形輪廓"][i]);visit.append(zoomable(picture("assets/jt-visit-"+i+".webp",label,true),label))});const guide=copy('JI TAI logo alignment','冀泰標誌組合規範');visit.append(visit.firstElementChild);visit.prepend(zoomable(picture('assets/jt-lockup-guides.svg?v=104',guide,true),guide));group.append(visit)}
    appendCopy(heading,blocks.filter(b=>b.startY<220));
    const explanation=make('div','jt-portrait-notes');
    for(const [low,high] of [[640,820],[820,1010]]){
     const note=make('div','jt-note');
     appendCopy(note,blocks.filter(b=>b.kind!=='caption'&&b.x>950&&b.startY>=low&&b.startY<high));
     explanation.append(note);
    }
    gallery.append(explanation);
    const reference=make('div','jt-original-characters');
    reference.append(picture('assets/portrait-originals/jitai-reference.webp',copy('Original characters','原字形對照'),true));
    reference.append(make('span','',blocks.find(b=>b.startY>240&&b.startY<280)?.text||copy('Chinese character reference','原字形對照')));
    board.append(reference);
    actions.append(
     control(copy('▶︎ JT Symbol','▶︎ JT 標誌'),()=>board.querySelector('.jt-trigger-symbol').click()),
     control(copy('▶︎ Chinese Wordmark','▶︎ 中文標準字'),()=>board.querySelector('.jt-trigger-wordmark').click())
    );
    const controls=board.querySelectorAll('.jt-trigger');
    for(const [index,button] of [...actions.children].entries()){
     if(matchMedia('(prefers-reduced-motion: reduce)').matches)button.hidden=true;
     button.setAttribute('aria-label',controls[index].getAttribute('aria-label'));
    }
    for(const [index,ids] of originalGroups[22].entries()){
     const label=copy(index?'Production line':'Cut gaskets',index?'生產線':'裁切後的墊片');
     gallery.append(figure('assets/portrait-originals/jitai-'+index+'.webp',label,blocks.filter(b=>b.text.startsWith('0'+(index+4)))));
    }
   }else if(!isLive){
    for(const [index,ids] of (originalGroups[page]||[]).entries()){
     const label=`${title} · ${index+1}`;
     gallery.append(pictureGroup(page,ids,label));
    }
    if(!gallery.children.length)gallery.append(picture(image.getAttribute('src'),image.alt,i===0));
   }
   if(page===26){
    const poster=board.querySelector('.archivePoster');
    const posterCaption=blocks.find(block=>block.kind==='caption'&&block.text.startsWith('01'));
    if(poster){
     const item=make('figure','portrait-figure portrait-archive-poster');
     item.append(zoomable(picture(poster.src,poster.alt),poster.alt));
     if(posterCaption)appendCopy(item,[posterCaption]);
     group.append(item);
    }
    const reader=board.querySelector('.reader');
    const toggle=reader?.querySelector('.switch');
    if(toggle){
     const button=control('',()=>{toggle.click();syncIcon()});
     button.classList.add('archive-toggle');
     button.setAttribute('aria-label',copy('Expand or collapse archive','展開或收合檔案'));
     function syncIcon(){
      const open=board.classList.contains('spread');
      button.setAttribute('aria-expanded',String(open));
      button.title=open?copy('Return to book','收合檔案'):copy('View all pages','展開檔案');
      button.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">'+(open?
       '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/>':
       '<path fill="currentColor" d="M3 3h5v5H3zM10 3h5v5h-5zM17 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5zM17 10h5v5h-5zM3 17h5v5H3zM10 17h5v5h-5zM17 17h5v5h-5z"/>')+'</svg>';
     }
     syncIcon();actions.append(button);
    }
   }
   if(page!==25)actions.append(...filmActions(board));
   if(actions.children.length)(i===0?heading:group).append(actions);
   const content=isLive?make('div','portrait-sheet portrait-follow'):group;
   if(ink)content.style.color=ink;
   if(gallery.children.length)content.append(gallery);

   if(i>0&&![3,4,5,6,8,16,17,20,22,23,25,28].includes(page)){
    const captions=blocks.filter(block=>block.kind==='caption');
    const attached=new Set();
    if(page===26&&group.querySelector('.portrait-archive-poster')){
     captions.forEach(block=>attached.add(block));
    }
    const photos=[...gallery.children];
    if(captions.length&&photos.length){
     const boxes=page===22?regions[22].slice(2):regions[page];
     for(const [index,block] of captions.entries()){
      if(page===22&&/^0[1-3]\s*\//.test(block.text))continue;
      const x=block.x/1920*205,y=block.startY/1030*110;
      const distance=([left,top,right,bottom])=>Math.hypot(
       Math.max(left-x,x-right,0),Math.max(top-y,y-bottom,0)
      );
      const nearest=boxes?.reduce((best,box,i)=>distance(box)<distance(boxes[best])?i:best,0);
      const number=Number(block.text.slice(0,2));
      const figures=gallery.querySelectorAll('figure');
      const order={22:[null,null,null,1,2],7:[1,2,3,4,5],18:[1,2,3,4],23:[1,2,3,null,4]};
      const item=order[page]?.[number-1];
      const photo=page===9&&number===2?photos[1]:item?figures[item-1]:photos[nearest ?? Math.min(index,photos.length-1)];
      const caption=make(photo.matches('figure')?'figcaption':'p','portrait-gallery-caption',block.text);
      if(block.ink)caption.style.color=block.ink;
      if(page===9&&number===2){
       caption.classList.add('audience-caption');
       photo.querySelector('.portrait-photo-row').after(caption);
      }else photo.append(caption);
     }
    }
    const boxes=regions[page];
    if(boxes&&[2,7,9,16,17,18,23].includes(page)){
     const associated=new Map();
     for(const block of blocks.filter(b=>b.kind!=='caption')){
      const x=block.x/1920*205,y=block.startY/1030*110;
      const distance=([left,top,right,bottom])=>Math.hypot(Math.max(left-x,x-right,0),Math.max(top-y,y-bottom,0));
      const index=boxes.reduce((best,box,i)=>distance(box)<distance(boxes[best])?i:best,0);
      const photo=photos[index];
      if(!photo)continue;
      if(!associated.has(photo))associated.set(photo,[]);
      associated.get(photo).push(block);attached.add(block);
     }
     for(const [photo,lines] of associated){
      appendCopy(photo,lines);
     }
    }
    appendCopy(content,blocks.filter(block=>!attached.has(block)&&(!photos.length||block.kind!=='caption')));
   }
   sheet.classList.add(isLive?'portrait-live':'portrait-static');
   if(page===22)sheet.classList.add('portrait-jitai');
   if(page===8)sheet.classList.add('portrait-inventory');
   sheet.prepend(group);
   if(isLive)sheet.append(content);
  }
  const chipIntro=document.querySelector('[data-artboard="15"] .portrait-heading .portrait-copy p:last-child');
  const character=document.querySelector('[data-artboard="16"] > .portrait-heading');
  if(chipIntro&&character){
   const intro=make('div','portrait-copy project-opening');
   chipIntro.style.removeProperty('color');
   intro.append(chipIntro);character.before(intro);
  }
  document.documentElement.classList.add('portrait-project');
  const heading=document.querySelector('.portrait-cover .portrait-heading');
  if(!heading)return;
  const hero=heading.parentElement.querySelector(':scope > .portrait-photo');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let entered=false;
  const skipSpaceIntro=document.documentElement.classList.contains('editorial-entry');
  window.enterPortraitCover=()=>{
   if(skipSpaceIntro)return;
   if(entered||!media.matches)return;
   entered=true;
   if(hero){
    const reveal=()=>{

     if(!hero.isConnected||!media.matches||reduced.matches||!hero.naturalWidth)return;
     hero.animate([{translate:'0 38px',opacity:0},{translate:'0 0',opacity:1}],
      {duration:720,easing:'cubic-bezier(.2,.72,.25,1)'});
    };
    if(hero.complete&&hero.naturalWidth)reveal();
    else hero.addEventListener('load',reveal,{once:true});
   }
   if(!media.matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
   [...heading.children].forEach((line,i)=>{
    line.animate([{opacity:0,transform:'translateY(13px)'},{opacity:1,transform:'translateY(0)'}],
     {duration:540,delay:55+i*75,easing:'cubic-bezier(.22,.72,.28,1)',fill:'backwards'});
   });
  };
  if(window===window.top||!window.frameElement?.matches('#deck')){
   const start=()=>{
    if(document.documentElement.classList.contains('awaitOK'))return;
    watch.disconnect();
    window.enterPortraitCover();
   };
   const watch=new MutationObserver(start);
   watch.observe(document.documentElement,{attributes:true,attributeFilter:['class']});
   start();
  }
 }
 build();
 media.addEventListener('change',build);
})();
