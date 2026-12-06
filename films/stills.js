(function prepareStills(){
const portrait=matchMedia('(max-width:760px) and (orientation:portrait)');
if(portrait.matches){portrait.addEventListener('change',prepareStills,{once:true});return}
const b=document.querySelectorAll('.sheet .board')[1],img=b.querySelector('img'),c=img.src.endsWith('20.jpg');
const xs=c?[30,162.5,295.5,428,561]:[30,196,362,528],ys=c?[92,183.5,275]:[111.5,228],w=c?128.5:162,h=c?76:93;
// The contact sheets have a baked-in frame around each still. Sample inside it.
const inset=c?2.2:2.8;
const cropWidth=w-2*inset,cropHeight=h-2*inset;
const css=document.createElement('style');
css.textContent=`
.stillBoard{background:var(--bg);container-type:inline-size}
.stillBoard>img{opacity:0}
.stillBoard:not(.unfold) svg text.rowLabel{visibility:hidden}
.stillBoard .foldKey{position:absolute;top:5%;right:4.3%;border:1px solid #8889;color:white;background:#101014;border-radius:40px;font:700 clamp(11px,1.12cqw,20px)/1 Galyon,sans-serif;padding:.65em 1em;z-index:3}
.stillBoard .still{position:absolute;padding:0;border:0;box-shadow:0 .4cqw 1.3cqw #0004;transition:transform .58s cubic-bezier(.22,.75,.23,1),box-shadow .3s;transform:var(--pile);background-repeat:no-repeat}
.stillBoard .still::after{content:"";position:absolute;inset:0;border:1.5px solid #000;pointer-events:none}
.stillBoard.unfold .still{transform:none;box-shadow:none}
.stillBoard.unfold .still.big{transform:scale(1.34);z-index:3;box-shadow:0 .5cqw 2cqw #0006;transition-duration:.22s}
@media(prefers-reduced-motion:reduce){.stillBoard .still{transition:none}}
`;document.head.append(css);
const key=document.createElement('button');key.className='foldKey';
const cards=[];let ready=0;
function clear(){cards.forEach(a=>a.classList.remove('big'))}
function set(open){stopCycle();clear();b.classList.toggle('unfold',open);key.textContent=open?'− Collapse':'+ Expand';key.setAttribute('aria-expanded',open);ready=performance.now()+580;cards.forEach((a,i)=>{a.tabIndex=open||i===front?0:-1;a.setAttribute('aria-label',open?'Enlarge still '+(i+1):'Expand film stills')})}
ys.forEach((y,r)=>xs.forEach((x,j)=>{
const i=cards.length,a=document.createElement('button');a.className='still';
const dx=i?Math.sin(i*4.1)*62:0,dy=i?Math.cos(i*2.25)*19:0,angle=i?Math.sin(i*2.54)*13:-3;
a.style.cssText='left:'+x/7.2+'%;top:'+y/3.8625+'%;width:'+w/7.2+'%;height:'+h/3.8625+'%;background-image:url("'+img.src+'");background-size:'+72000/cropWidth+'% '+38625/cropHeight+'%;background-position:'+100*(x+inset)/(720-cropWidth)+'% '+100*(y+inset)/(386.25-cropHeight)+'%;transform-origin:'+(j===0?'left':j===xs.length-1?'right':'center')+' center;';
// Keep the pile centered regardless of the edge used for enlargement.
a.style.transformOrigin='center';
a.style.setProperty('--pile','translate('+100*(360+dx-x-w/2)/w+'%,'+100*(211+dy-y-h/2)/h+'%) rotate('+angle+'deg) scale('+(c?1.91:1.46)+')');
function enlarge(){clear();a.classList.add('big');a.style.transformOrigin=(j===0?'left':j===xs.length-1?'right':'center')+' center'}
a.onpointerenter=e=>{if(e.pointerType==='mouse'&&b.classList.contains('unfold')&&performance.now()>ready)enlarge()};
a.onpointerleave=e=>{if(e.pointerType==='mouse')clear()};
a.onclick=e=>{if(!b.classList.contains('unfold'))set(true);else if(a.classList.contains('big'))clear();else enlarge()};
cards.push(a);b.insertBefore(a,b.querySelector('.still,.filmBtn'))
}));
b.querySelectorAll('svg text').forEach(t=>{if(/^0[123] *\//.test(t.textContent))t.classList.add('rowLabel')});
key.onclick=()=>{cards.forEach(a=>a.style.transformOrigin='center');set(!b.classList.contains('unfold'))};
b.addEventListener('click',e=>{if(!e.target.closest('.still'))clear()});
let visible=false,timer,animations=[],front=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function stopCycle(){clearTimeout(timer);animations.forEach(m=>m.cancel());animations=[]}
function active(){return visible&&!reduce.matches&&!document.hidden&&!b.matches('.unfold')&&!b.querySelector('.viewer:not([hidden])')}
function sync(){stopCycle();if(active())timer=setTimeout(cycle,3200)}

function cycle(){
 if(!active())return;
 const a=cards[front],next=cards[(front+1)%cards.length];
 const base=a.style.getPropertyValue('--pile'),behind=next.style.getPropertyValue('--pile');
 const centered=behind.replace(/^translate[^)]+\) rotate[^)]+\)/,'translate('+
  (50-parseFloat(next.style.left)-w/14.4)*720/w+'%,'+
  (211-parseFloat(next.style.top)*3.8625-h/2)*100/h+'%) rotate(-3deg)').replace(/scale.*$/,'scale('+(c?1.91:1.46)+')');
 const timing={duration:940,fill:'forwards',easing:'cubic-bezier(.38,.04,.18,1)'};
 const lift=a.animate([{transform:base,opacity:1},{transform:'translate(-3cqw,-.8cqw) '+base+' rotate(-2deg)',opacity:.95,offset:.36},{transform:'translate(-14cqw,-3cqw) '+base+' rotate(-6deg)',opacity:0}],timing);
 const rise=next.animate([{transform:behind},{transform:centered}],timing);
 animations=[lift,rise];
 lift.onfinish=()=>{
  b.insertBefore(a,b.querySelector('.still'));a.tabIndex=-1;
  front=(front+1)%cards.length;next.tabIndex=0;
  for(const el of [a,next])el.style.transition='none';
  next.style.setProperty('--pile',centered);
  a.style.setProperty('--pile',a.dataset.rest);
  stopCycle();void b.offsetWidth;
  for(const el of [a,next])el.style.transition='';
  animations=[a.animate([{opacity:0},{opacity:1}],{duration:450,easing:'ease-out'})];
  timer=setTimeout(cycle,3200);
 }
}
cards.forEach(a=>a.dataset.rest=a.style.getPropertyValue('--pile'));
b.append(key);b.classList.add('stillBoard');set(false);
new IntersectionObserver(([e])=>{visible=e.intersectionRatio>.45;sync()},{threshold:[0,.45]}).observe(b);
const observer=new MutationObserver(sync);
observer.observe(b,{attributes:true,attributeFilter:['class']});
observer.observe(b.querySelector('.viewer'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync);
})();
