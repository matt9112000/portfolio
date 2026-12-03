(()=>{
const media=matchMedia('(max-width:760px) and (orientation:portrait)'),zh=document.documentElement.lang.startsWith('zh');
const pages=[...document.querySelectorAll('.sheet')].map(sheet=>{
 const board=sheet.querySelector('.board'),src=board.querySelector('img').getAttribute('src');
 const id=src.includes('intro')?1:src.includes('archive')?26:parseInt(src.split('/')[1]);
 const lines=[...board.querySelectorAll('svg text')].map(n=>n.dataset.portraitCopy??(n.style.display==='none'?'':n.textContent.trim()));
 return {sheet,board,src,id,lines};
});
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(!e.isIntersecting)return;
 const el=e.target;reveal.unobserve(el);
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 if(el.matches('h1,h2,h3')){
 const bits=Array.from(el.textContent);el.setAttribute('aria-label',el.textContent);el.textContent='';
 bits.forEach((ch,i)=>{const span=document.createElement('span');span.textContent=ch;span.setAttribute('aria-hidden','true');el.append(span);span.animate([{opacity:0},{opacity:1}],{duration:95,delay:i*Math.min(24,740/bits.length),fill:'backwards'})})
 }else el.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:360,fill:'backwards'})
}),{threshold:.04});
const loops=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting})=>{
 clearTimeout(v.wait);v.active=isIntersecting;v.pause();v.style.opacity=0;
 if(isIntersecting)v.wait=setTimeout(()=>{v.currentTime=0;v.play().catch(()=>{})},2000)
}),{threshold:.25});
function assemble({sheet,board,src,id:n,lines:L}){
 sheet.dataset.page=n;
 const create=(tag,parent,cls='',text='')=>{const a=document.createElement(tag);a.className=cls;a.textContent=text;parent.append(a);return a};
 const top=create('div',sheet,'phone topCopy');sheet.prepend(top);
 const body=create('div',sheet,'phone bodyCopy');
 const join=(a,b=a,sep=zh?'':' ')=>L.slice(a,b+1).filter(Boolean).join(sep).replace(/\s+([.,])/g,'$1');
 const p=(a,b)=>create('p',body,'',join(a,b)),cap=(...ii)=>create('div',body,'legend',ii.map(i=>L[i]).filter(Boolean).join('   ·   ')),h=(i,j)=>create('h3',body,'',join(i,j));
 function heading(k,t,sub){
 create('div',top,'category',L[k]);create('h2',top,'',typeof t==='number'?L[t]:t);if(sub!=null)create('p',top,'subtitle',L[sub])
 }
 function photo(x,y,w,height,clip){
 const wrap=create('div',body,'photo');wrap.style.aspectRatio=w+'/'+height;wrap.style.setProperty('--ratio',w/height);
 const img=create('img',wrap);img.alt='';img.loading='lazy';img.src=src;
 img.style.cssText='width:'+32000/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/height)+'%';
 const detail=({ '2:27:35':0,'6:14:127':0,'6:156:35':1,'6:156:105':2,'7:152:39':1,'22:12:122':0,'22:73:122':1 })[[n,x,y].join(':')];
 if(detail!=null){img.src='details/'+n+'-'+detail+'.jpg';img.style.cssText='inset:0;width:100%;height:100%;object-fit:cover'}
 if(clip){const v=create('video',wrap);v.muted=v.defaultMuted=v.playsInline=true;v.preload='none';v.src='clips/'+clip+'.mp4';v.onplaying=()=>v.style.opacity=1;v.onended=()=>{v.style.opacity=0;if(v.active)v.wait=setTimeout(()=>{v.currentTime=0;v.play().catch(()=>{})},2000)};loops.observe(v)}
 return wrap
 }
 function pair(...args){const row=create('div',body,'pair');args.forEach(a=>row.append(photo(...a)))}
 function interactive(){sheet.classList.add('phoneInteractive')}
 if([1,15,19,21,24,27].includes(n)){
 sheet.classList.add('phoneCover');
 const img=create('img',top,'hero');img.src=n===15?'assets/cover-15.jpg':src;img.alt='';
 create('div',top,'category',L[0]);create('h1',top,'',L[1]);if(n===21)create('div',top,'company',L[3]);create('p',top,'subtitle',L[2]);if(n===15)p(3,7)
 }else switch(n){
 case 2:heading(15,16);photo(27,35,89,94);cap(13);p(0,5);photo(168,35,134,94);cap(14);p(6,12);break;
 case 3:heading(15,join(16,19,''));photo(14,8,121,163);p(3,7);photo(149,8,164,67);cap(12);p(0,2);photo(148,97,165,74);cap(13,14);p(8,11);break;
 case 4:heading(18,19,0);photo(14,38,124,124);cap(3);p(4,7);photo(145,42,70,69);cap(1);p(8,12);photo(224,40,84,72);cap(2);p(13,17);break;
 case 5:heading(27,28,0);photo(5,37,154,109);cap(5,6);h(1,2);p(13,16);photo(167,15,129,70);cap(7,29,30);h(3);p(17,20);photo(167,94,130,62);cap(8,31,32);h(4);p(21,26);break;
 case 6:heading(6,5,0);photo(13,35,137,75);cap(20);h(7);p(8,10);photo(14,127,69,43);cap(3);pair([156,35,49,63,'6570'],[156,105,49,63,'6578']);cap(21,2);h(1);p(11,16);photo(209,35,96,105);cap(22,23,24,25);h(4);p(17,19);break;
 case 7:heading(14,'SQUEEZE BALL — GIVE IT A SQUEEZE',0);photo(13,38,136,130);cap(2,19);p(6,9);pair([152,39,54,66,'ball'],[208,39,102,66]);cap(3,4,5);h(1);p(10,13);break;
 case 8:interactive();heading(26,join(27,35,''),0);create('div',body,'legend',L[2]+' '+join(3,4));p(14,19);
 for(const [idx,y,hh,c,title,a] of [[0,33,48,25,24,20],[1,104,36,7,1,22]]){
 photo(169,y,140,hh);cap(c);h(title);p(a,a+1);
 const button=create('button',body,'launch',idx?(zh?'試用貼紙編輯器':'Try sticker editor'):(zh?'探索 CCC':'Explore CCC'));
 button.onclick=()=>{const link=[...board.querySelectorAll('.productLink')].find(b=>parseFloat(b.style.top)===(idx?83.35:48.6));link?.click();board.scrollIntoView({block:'center'})}
 }break;
 case 9:heading(7,8,0);photo(13,42,150,93);cap(1);p(4,6);photo(172,28,138,60);cap(2);photo(172,95,138,38);cap(3);break;
 case 16:heading(0,1,2);photo(12,32,84,110);cap(3);photo(108,142,60,26);cap(5);h(6);p(7,11);photo(118,35,176,65);cap(4);h(12);p(13,18);h(19);p(20,22);break;
 case 17:heading(0,1,2);photo(14,39,126,102);cap(13,14);h(9);p(10,12);photo(199,39,92,102);cap(3,4);h(5);p(6,8);break;
 case 18:heading(0,1,2);photo(15,38,143,90);cap(3,4);p(7,12);photo(169,42,137,74);cap(5,6);h(13);p(14,17);break;
 case 20:case 28:interactive();heading(0,1);p(2,n===20?4:3);cap(n===20?5:4);if(n===20){cap(6);cap(7)}else{p(5,7);cap(8)}break;
 case 22:heading(0,1,2);photo(171,39,65,39);cap(3);photo(12,33,139,75);cap(4);h(9);p(10,12);photo(12,122,54,45);cap(5);photo(239,24,73,52);cap(6,7);h(13);p(14,17);photo(73,122,76,45);cap(8);break;
 case 23:heading(0,1,2);photo(13,40,144,86);cap(3);p(18,20);photo(161,40,146,47);cap(4,5);photo(161,99,71,62);cap(16);for(let i=6;i<16;i+=2)create('div',body,'swatch',join(i,i+1,'   /   '));photo(236,99,71,62);cap(17);break;
 case 25:heading(19,13);p(14,18);for(const [i,x,name] of [[0,2,'tv'],[7,220,'garage']]){
 cap(i);h(i+1);const frame=photo(x,0,99,171);frame.classList.add('movie');
 const btn=create('button',frame,'launch',zh?'播放短片':'Watch film');
 const video=create('video',frame);video.controls=true;video.playsInline=true;video.preload='none';video.src='films/'+name+'.mp4';video.hidden=true;
 const close=create('button',frame,'closeMovie','×');close.hidden=true;close.setAttribute('aria-label',zh?'關閉影片':'Close film');
 btn.onclick=()=>{btn.hidden=true;video.hidden=close.hidden=false;video.play().catch(()=>{})};
 close.onclick=video.onended=()=>{video.pause();video.hidden=close.hidden=true;btn.hidden=false};
 new IntersectionObserver(([e])=>{if(!e.isIntersecting&&!video.matches(':fullscreen')&&!video.webkitDisplayingFullscreen)video.pause()}).observe(frame);
 p(i+2,i?12:6)
 }break;
 case 26:interactive();heading(0,1);cap(6,5,7);p(2,4);break;
 }
 for(const node of sheet.querySelectorAll('.phone h1,.phone h2,.phone h3,.phone p,.phone .legend'))reveal.observe(node)
}
function init(){if(!media.matches)return;for(const page of pages)if(!page.sheet.dataset.page)assemble(page)}
addEventListener('DOMContentLoaded',init);media.addEventListener('change',init)
})();
