(()=>{
const root='assets/portrait-originals/';
const covers=[spaceCover(),...['assets/ccc/full126.jpg','assets/cover-10.jpg',root+'24-0.webp',root+'chip-cover.webp',root+'cambodia-cover.webp','assets/jt-cover-full.webp','assets/rasengan-full.webp'].map((src,i)=>{
 const frame=document.createElement('div'),image=new Image();
 frame.className='folio-cover';frame.style.aspectRatio='1040 / '+[693,585,680,664,680,591,575][i];
 image.src=src;image.alt='';frame.append(image);

 return frame;
})];
const area=document.querySelector('.preview');
document.querySelectorAll('.home .row').forEach((row,i)=>{
 const cover=covers[i];cover.classList.add('catalog-art');
 row.querySelector('img').replaceWith(cover.cloneNode(true));
 row.onmouseenter=row.onfocus=()=>{
 document.querySelector('.home .row.active')?.classList.remove('active');
 row.classList.add('active');area.href=row.href;const layout=row.nextElementSibling.content.cloneNode(true);
 const board=layout.querySelector('.board');
 if(i===2||i===4)Array.from(board.querySelectorAll('text')).slice(3).forEach(t=>t.remove());
 board.querySelector('img').replaceWith(cover);
 area.replaceChildren(layout);
 };
 if(!i)row.onmouseenter();
});
})();
