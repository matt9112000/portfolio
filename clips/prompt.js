(()=>{
const root=document.documentElement,box=document.getElementById('spacePrompt'),ok=box.querySelector('button');
if(root.lang==='zh-Hant')box.querySelector('span').textContent='空間不足，請整理你的空間。';
root.classList.add('awaitOK');
const below=[...document.querySelectorAll('.sheet:not(:first-of-type),.end')];
below.forEach(el=>el.inert=true);
function guard(e){
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','PageDown','PageUp','End','Home',' '].includes(e.key)&&!(e.key===' '&&e.target===ok)){e.preventDefault();e.stopImmediatePropagation()}
}
function pin(){if(scrollY)window.scrollTo({top:0,behavior:'instant'})}
addEventListener('keydown',guard,true);addEventListener('scroll',pin);pin();
ok.focus({preventScroll:true});
ok.onclick=()=>{
 removeEventListener('keydown',guard,true);removeEventListener('scroll',pin);
 below.forEach(el=>el.inert=false);root.classList.remove('awaitOK');
 box.style.pointerEvents='none';box.style.opacity='0';box.inert=true;setTimeout(()=>box.remove(),350);
};
})();
