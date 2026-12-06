(()=>{
 const source=document.querySelector('#pass .story figure:first-child img');
 const sample=document.querySelector('#pass .story figure:nth-child(2) img');
 const box=document.createElement('div'),stage=document.createElement('div'),toggle=document.createElement('button');
 box.className='wall-gallery'; stage.id='wall-tiles'; toggle.type='button';
 toggle.setAttribute('aria-controls',stage.id);
 const viewport=document.createElement('div');viewport.className='wall-viewport';viewport.append(stage);box.append(viewport,toggle); source.after(box);
 const chosen=14;
 // The original artwork has 6 × 5 tiles of 123 × 164 with 16 × 22 gutters.
 for(let i=0;i<30;i++){
  const tile=document.createElement('span'),x=1+i%6*139,y=2+Math.floor(i/6)*186;
  tile.style.cssText='left:'+100*x/822+'%;top:'+100*y/914+'%;background-position:'+100*x/699+'% '+100*y/750+'%';
  if(i===chosen)tile.className='featured';
  stage.append(tile);
 }
 stage.setAttribute('role','img');
 function size(){
  const w=sample.offsetWidth,h=sample.offsetHeight;
  if(!w||!h)return;
  const grid=Math.min(source.parentElement.clientWidth,h*822/914);
  box.style.setProperty('--single-w',w+'px');
  box.style.setProperty('--single-h',h+'px');
  box.style.setProperty('--grid-w',grid+'px');
  box.style.setProperty('--grid-h',grid*914/822+'px');
  box.style.setProperty('--zoom',h*822/(grid*164));
 }
 new ResizeObserver(size).observe(sample);
 new ResizeObserver(()=>requestAnimationFrame(size)).observe(source.parentElement);
 function render(open){
  box.classList.toggle('expanded',open);
  const zh=document.documentElement.lang.startsWith('zh');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',zh?(open?'收合桌布':'展開三十張桌布'):(open?'Collapse wallpapers':'Expand 30 wallpapers'));
  stage.setAttribute('aria-label',zh?(open?'三十張桌布變化':'桌布示例'):(open?source.alt:'Wallpaper example'));
  toggle.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">'+(open?'<rect x="5" y="2" width="14" height="20" rx="1" stroke="currentColor" fill="none" stroke-width="2"/>':'<path fill="currentColor" d="M3 3h5v5H3zM10 3h5v5h-5zM17 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5zM17 10h5v5h-5zM3 17h5v5H3zM10 17h5v5h-5zM17 17h5v5h-5z"/>')+'</svg>';
 }
 let stop; toggle.onclick=()=>{clearTimeout(stop);box.classList.add('moving');render(!box.classList.contains('expanded'));stop=setTimeout(()=>box.classList.remove('moving'),650);};
 size();render(false);
})();
