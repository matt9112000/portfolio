(()=>{
 if(self!==top||document.getElementById('film-grain'))return;
 const c=document.createElement('canvas');c.width=c.height=256;
 const ctx=c.getContext('2d'),pixels=ctx.createImageData(256,256);
 for(let j=0;j<pixels.data.length;j+=4){
  const v=Math.round((Math.random()+Math.random())*127.5);
  pixels.data.set([v,v,v,255],j)
 }
 ctx.putImageData(pixels,0,0);
 const layer=document.createElement('div');layer.id='film-grain';layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:fixed;inset:0;z-index:2147483646;pointer-events:none;opacity:.048;background-size:235px 235px';
 layer.style.backgroundImage='url('+c.toDataURL()+')';document.body.append(layer);
 if(!matchMedia('(prefers-reduced-motion:reduce), (pointer:coarse)').matches){
  setInterval(()=>{if(!document.hidden)layer.style.backgroundPosition=Math.floor(Math.random()*235)+'px '+Math.floor(Math.random()*235)+'px'},180)
 }
})();
