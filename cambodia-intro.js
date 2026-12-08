(()=>{
 const cover=document.querySelector('[data-artboard="19"] .portrait-heading p');
 const copy=document.querySelector('[data-artboard="20"] .portrait-gallery > .portrait-copy');
 if(!cover||!copy)return;
 const text=Array.from(copy.querySelectorAll('p:not(.portrait-caption)'),p=>p.textContent.trim()).join(document.documentElement.lang.startsWith('zh')?'':' ');
 if(!text)return;
 cover.append(document.createElement('br'),text);
 copy.remove();
})();
