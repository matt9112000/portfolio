(()=>{
 const scope='body>header:not(#top),main>header,main:has(>.bottom)>section,main>.bottom,.home .row,.home .bar,.home footer,.tools,#projectTools,.end,#profile,#row .cart span,.notes,#power,#action,#credit,#hint';
 const latin=/[A-Za-z0-9]/,han=/[\u3000-\u9fff\uff00-\uffef]/;
 function update(){
  if(!document.documentElement.matches(':lang(zh)'))return;
  for(const root of document.querySelectorAll(scope)){
   for(const el of [root,...root.querySelectorAll('*')]){
    if(el.closest('svg,script,style,ui-latin'))continue;
    const nodes=[...el.childNodes].filter(n=>n.nodeType===3&&latin.test(n.data));
    const mixed=han.test(el.textContent);
    el.toggleAttribute('data-ui-latin',!!nodes.length&&!mixed);
    if(!mixed)continue;
    for(const n of nodes){
     const parts=n.data.split(/([A-Za-z0-9]+(?:[ .,‘’'&/–—:+-]+[A-Za-z0-9]+)*)/);
     n.replaceWith(...parts.map((part,i)=>i%2?Object.assign(document.createElement('ui-latin'),{textContent:part}):part))
    }
   }
  }
 }
 const observer=new MutationObserver(update);
 observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang'],childList:true,characterData:true,subtree:true});
 update()
})();
