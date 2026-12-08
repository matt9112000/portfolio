(()=>{
const topbar=document.querySelector('nav.tools,#projectTools,nav:has(#back)'),foot=document.querySelector('.end,footer:has(#next)');
if(!topbar||!foot)return;
const zh=new URLSearchParams(location.search).get('lang')==='zh',lang=zh?'?lang=zh':'?lang=en';
const next=foot.querySelector('a:last-of-type'),title=next.textContent.replace(/^(Next|下一個專案|下一個專案作品)\s*·\s*/i,'').replace(/[→↗]/g,'').trim();
const url=new URL(location.href);url.searchParams.set('lang',zh?'en':'zh');
const link=(text,href)=>{const a=document.createElement('a');a.textContent=text;a.href=href;return a};
const bar=document.createElement('nav'),end=document.createElement('footer');
bar.className='folio-bar';end.className='folio-end';
const projects=()=>link(zh?'作品目錄':'Projects','projects.html'+lang);
const full=document.createElement('button');full.type='button';full.textContent='⛶';full.setAttribute('aria-label',zh?'全螢幕':'Full screen');
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
bar.append(projects(),link(zh?'EN':'中文',url.href),full);
const up=link(zh?'↑ 回頂端':'↑ TOP','#top');up.onclick=e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})};
end.append(projects(),up,link((zh?'下一個專案 · ':'NEXT · ')+title+' →',next.pathname.split('/').pop()+lang));
if(next.pathname.endsWith('/dream-50.html')){
 const item=end.lastElementChild,phone=matchMedia('(max-width:760px)'),original=item.textContent;
 function wrapHonda(){
  item.textContent=original;
  if(phone.matches)item.replaceChildren(zh?'下一個專案':'NEXT',document.createElement('br'),title+' →');
 }
 wrapHonda();phone.addEventListener('change',wrapHonda);
}
topbar.classList.add('folio-old');foot.classList.add('folio-old');topbar.before(bar);foot.after(end);
})();
window.addEventListener('DOMContentLoaded',()=>{
 const years={'insufficient-space':'2025–26',ccc:'2025–26',motivation:'2024','dream-50':'2025','chip-fortuner':'2025–26',cambodia:'2023','ji-tai':'2024',rasengan:'2021'};
 const key=location.pathname.split('/').pop().replace('.html','');
 const scope=document.querySelector('.portrait-cover aside,header aside,.projectScope');
 if(!scope||!years[key])return;
 if(key==='motivation')scope.innerHTML=scope.innerHTML.replace(/(<br>){2}2024\s*$/,'');
 const year=document.createElement('span');
 year.className='folio-year';year.textContent=years[key];const second=scope.querySelectorAll('b')[1];
 if(second){
 let node=second.previousSibling;
 while(node&&node.nodeName==='BR')node=node.previousSibling;
 node.after(year);
 }else scope.append(year);

 const materials={
  ccc:['本體｜鋁合金\n吊飾｜3D 列印尼龍\n包裝｜EVA 泡棉','Body · Aluminum alloy\nCharm · 3D-printed nylon\nPackaging · EVA foam'],
  rasengan:['成品｜冷光線、馬達、電池、半透明塑膠球\n僅供測試｜LED 燈、磁浮模具','Final piece · Electroluminescent wire, motor, battery, translucent plastic sphere\nPrototype only · LED lights, magnetic levitation mold']
 }[key];
 if(materials){
  const zh=document.documentElement.lang.startsWith('zh');
  const label=document.createElement('b');
  label.textContent=zh?'材質':'Materials';
  label.style.display='block';
  const value=document.createElement('span');
  value.style.cssText='display:block;white-space:pre-line';
  value.textContent=materials[zh?0:1];
  year.after(label,value);
 }
 const phone=matchMedia('(max-width:760px)');
 const original=[...scope.childNodes];
 function arrangeInfo(){
  scope.replaceChildren(...original);
  if(!phone.matches)return;
  let unit;
  for(const node of original){
   if(node===year||node.nodeName==='BR')continue;
   if(node.nodeName==='B'||!unit){
    unit=document.createElement('span');unit.className='info-unit';scope.insertBefore(unit,node);
   }
   unit.append(node);
  }
 }
 arrangeInfo();phone.addEventListener('change',arrangeInfo);
});
