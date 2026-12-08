(()=>{
const host=document.querySelector('#phoneScenes'),grid=document.createElement('div');
grid.className='courtGallery';
host.querySelectorAll(':scope>img,.recap-photo,.yearPair').forEach(e=>e.remove());
document.querySelectorAll('#reflection .mobilePage>.yearPair').forEach(e=>e.remove());
for(const k of ['court-shoe',1,0,4,2019,2,5,3,6,2024]){
 const year=k>2000,src=(year||typeof k==='string'?'assets/motivation/'+k:'details/14-'+k)+'.jpg';
 const label=year?k+' · '+(k===2019?(recapZh?'心靈自白':'Confession'):(recapZh?'畢業展':'Degree Show')):typeof k==='string'?(recapZh?'球鞋與球場':'On the court'):(recapZh?'活動回顧 ':'Event photo ')+(k+1);
 const b=document.createElement('button'),img=new Image();img.alt=label;img.src=src;b.type='button';b.append(img);if(year)b.append(label);b.onclick=()=>openNightPhoto(b,label,src);grid.append(b)
}
host.append(grid);
})();
