function spaceCover(){
 const collage=document.createElement('div');
 collage.className='space-collage';
 ['3-2','9-1','2-1','sketch-detail','2-10','3-1','2-13','7-1','7-4','worn-wide','9-5'].forEach((src,j)=>{
 const image=new Image();
 image.src=j===9?'assets/ccc/'+src+'.jpg':'assets/portrait-originals/'+src+'.webp';
 image.alt=(document.documentElement.lang.startsWith('zh')?['MIMII 街拍','聯展攤位','黑色提袋','互動網站草圖','像素帽款','MIMII 包款','像素上衣','手握壓力球','撞球桌上的壓力球','佩戴 CCC','展場陳列細節']:['MIMII campaign','Pop-up display','Black tote','Website sketch','Pixel cap','MIMII bags','Pixel shirt','Squeezing the stress ball','Stress ball on a pool table','Wearing CCC','Pop-up display detail'])[j];
 collage.append(image);
 });

// Irregular paper edges, with a thin exposed fibre layer behind each print.
collage.querySelectorAll(':scope>img').forEach((img,index)=>{
 let seed=917+index*331;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const points=[];
 for(let side=0;side<4;side++){
  let drift=0;
  for(let j=0;j<180;j++){
   if(j%6===0)drift=random()*1.5;
   const x=j/180*100,d=(drift+random()*1.7).toFixed(2);
   points.push([x+'% '+d+'px','calc(100% - '+d+'px) '+x+'%',(100-x)+'% calc(100% - '+d+'px)',d+'px '+(100-x)+'%'][side]);
  }
 }
 img.style.clipPath='polygon('+points.join(',')+')';
});
collage.querySelectorAll(':scope>img').forEach((img,n)=>{
 if(n===3)return;
 const print=document.createElement('span');
 print.className='paper-print';
 img.replaceWith(print);
 print.append(img);
 print.style.clipPath=img.style.clipPath;
 img.style.clipPath=img.style.clipPath.replace(/([\d.]+)px/g,(_,v)=>(Number(v)+((Number(v)*137)%2.4)).toFixed(2)+'px');
});
collage.querySelectorAll(':scope>.paper-print').forEach(print=>{
 const paper=document.createElement('span');
 paper.className='paper-face';
 paper.style.clipPath=print.style.clipPath;
 print.style.clipPath='none';
 paper.append(print.firstElementChild);
 print.append(paper);
});
const coverPaper=collage;
if(coverPaper)for(const [x,y,w,a] of [[29,12,12,-34],[60,29,10,22],[84,51,12,-12],[27,60,11,-28],[12,72,10,12],[55,78,9,-9]]){
 const tape=document.createElement('span');
 tape.className='clear-tape';
 tape.style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;transform:rotate('+a+'deg)';
 const length=w*(.76+Math.random()*.54);
 tape.style.width=length+"%";
 tape.style.aspectRatio=String(length/(1.35+Math.random()*2.1));
 tape.style.left=(x+(w-length)/2)+"%";
 coverPaper.append(tape);
}

return collage;
}