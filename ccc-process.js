const $=q=>document.querySelector(q),zh=new URLSearchParams(location.search).get('lang')==='zh',t=(a,b)=>zh?a:b,lang=t('?lang=zh','');
document.documentElement.lang=t('zh-Hant','en');$('#back').href='projects.html'+lang;$('#back').textContent=t('↖ 作品目錄','↖ ALL PROJECTS');$('#next').href='motivation.html'+lang;
const toggle=$('#language');toggle.textContent=t('ENGLISH','繁體中文');toggle.href=t('?lang=en','?lang=zh');
toggle.onclick=()=>{const active=[...document.querySelectorAll('header,section')].filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop();toggle.hash=initialChapter||active?.id||'top'};
function photo(id,label='',hero=false){
 const src=/^[56]-/.test(id)?'assets/portrait-originals/'+id+'.webp':'assets/ccc/'+id+'.jpg';
 const thumb=hero||id==='ccc'?src:id==='5239'?src:/^(bridge-|ccc|1$|3$|31|52)/.test(id)?'assets/ccc/thumb/'+id+'.jpg':src;
 return '<figure><button data-src="'+src+'"><img '+(hero?'fetchpriority="high"':'loading="lazy"')+' src="'+thumb+'" alt="'+(label||t('CCC 實拍','CCC photograph'))+'"></button>'+(label?'<figcaption>'+label+'</figcaption>':'')+'</figure>'
}
const grid=(ids,labels=[],cls='')=>'<div class="grid '+cls+'" style="--n:'+ids.length+'">'+ids.map((id,i)=>photo(id,labels[i])).join('')+'</div>';
let n=0;
const section=(id,tag,title,text,media)=>'<section id="'+id+'"><small>0'+(++n)+'　/　'+tag+'</small><h2>'+title+'</h2><p>'+text+'</p>'+media+'</section>';
const more=(ids,cls)=>'<button class="more" aria-expanded="false">'+t('更多照片 ＋','More photographs ＋')+'</button>'+grid(ids,[],cls+' extra').replace('<div ','<div hidden ');
const videos=['6570','6578'].map((v,i)=>'<figure><video controls muted playsinline preload="none" poster="assets/portrait-originals/6-'+(8-i)+'.webp" src="clips/process-'+v+'.mp4"></video><figcaption>'+[t('金屬本體鑽孔','Drilling the body'),t('砂帶研磨','Belt sanding')][i]+'</figcaption></figure>').join('');
$('main').innerHTML='<header id="top"><h1>CCC　Cartridge Carry Container</h1><span class="product-tag">'+t('Insufficient Space 的首款產品','First product by Insufficient Space')+'</span><div class="intro"><p>'+t('抽屜裡的 Game Boy Advance 卡帶，能不能成為每天戴出門的配件？<br>我把收藏多年的卡帶放進一個可以掛在腰間的容器。朝外的一面展示遊戲貼紙，打開上蓋，裡面還能收納耳機和鑰匙。','Could the Game Boy Advance cartridges in my drawer become something I wear every day?<br>I designed a container that clips to a belt loop. The game label faces out, while the space under the lid holds everyday objects like earphones and keys.')+'</p><aside><b>'+t('設計範疇','Scope')+'</b><br>'+t('產品設計、原型製作、包裝設計','Product design, prototyping, packaging')+'</aside></div>'+photo('full126','',true)+'</header>'+
section('origin','ORIGIN',t('從收藏到佩戴','From the drawer to the belt loop'),t('卡帶的貼紙、顏色和外殼各不相同。對玩過這些遊戲的人來說，每一張也都有自己的回憶。我想保留這些差異，讓佩戴的人自己選擇今天要展示哪一款遊戲。','Each cartridge has a distinct label, color and shell. Each also holds a different memory for the person who played it. I wanted the wearer to choose which game to show each day.'),grid(['full124','full155'],t(['抽屜裡的卡帶','卡帶收藏'],['Cartridges in storage','The collection']))+photo('ccc',t('卡帶展示面','Cartridge display side'))) +
section('object','OBJECT',t('從螢幕到卡槽','From screen to cartridge slot'),t('我保留掀蓋式掌機的結構，把原本螢幕的位置改成卡槽。吊飾上的三種接頭取自充電插頭、USB-A 和音源插頭，插進外殼就能扣住上蓋。','I kept the clamshell console’s hinge and replaced its screen with a cartridge slot. Three charms based on a charging plug, USB-A and an audio jack double as fasteners for the lid.'),grid(['model-front','5-7'],t(['CCC','背面卡帶展示'],['CCC','Cartridge display']))+grid(['5-3','5-2','5-1'],t(['內部卡槽','側面對照','正面對照'],['Inner slot','Side view','Front view']))+grid(['5-4','5-5','5-6'],t(['固定上蓋的吊飾','線材扣件','接頭細節'],['Lid fastener','Cable fastening','Plug detail'])))+
section('prototypes','PROTOTYPING',t('從 3D 列印到鋁合金','From 3D printing to aluminum'),t('我試著用打磨和噴漆重現早期 Game Boy 的金屬表面。處理後仍看得見層紋，每件成色也不同。考量長期使用後可能脆化，我決定改用鋁合金。','I sanded and painted the prints to recreate the metallic finish of early Game Boys. Layer lines remained visible and the finish varied. Concerned that the prints might become brittle with use, I switched to aluminum alloy.'),grid(['0430','0792','1767','1769'],t(['第一次 3D 列印','第二版，打磨後','打磨與噴漆後的層紋','原型正面'],['First print','Second prototype after sanding','Layer lines after finishing','Front view']),'print')+photo('6-6',t('五代 CCC 原型','Five generations of CCC'))) +
section('fabrication','FABRICATION',t('重新思考組裝方式','Rethinking assembly'),t('改用金屬後，我把模型拆成數個部件，逐一確認外殼在哪裡分開、各部件如何加工，以及最後如何重新組裝。','Working in metal meant dividing the shell into parts, deciding how to machine each one and finding a way to assemble them again.'),photo('6-4',t('加工零件','Machined parts'))+'<div class="grid" style="--n:2">'+videos+'</div>')+
section('packaging','PACKAGING',t('包裝與說明書','Packaging and instructions'),t('我為卡帶和容器各留一個位置，並用圖解說明如何組裝、使用和保養 CCC。','I gave the cartridge and container separate spaces in the packaging and illustrated how to assemble, use and care for CCC.'),grid(['4825','6-5'],t(['外包裝配色測試','印刷面'],['Packaging color tests','Print Side']),'print')+grid(['6-2','5858'],t(['說明書','兩版正面'],['Instructions','Two versions']),'land'))+
section('wear','IN USE',t('佩戴細節','Wearing CCC'),'',grid(['bridge-2','worn-wide','52','bridge-5','ccc1','1','bridge-10','31-9'],[],'natural'));
const dialog=$('dialog');$('dialog button').ariaLabel=t('關閉','Close');dialog.onclick=()=>dialog.close();
document.querySelectorAll('[data-src]').forEach(b=>b.onclick=()=>{dialog.firstChild.src=b.dataset.src;dialog.firstChild.alt=b.firstChild.alt;dialog.showModal()});
document.querySelectorAll('.more').forEach(b=>b.onclick=()=>{const g=b.nextElementSibling;g.hidden=!g.hidden;b.setAttribute('aria-expanded',String(!g.hidden));b.textContent=g.hidden?t('更多照片 ＋','More photographs ＋'):t('收合 −','Show less −')});
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
let initialChapter=location.hash.slice(1);const anchor=document.getElementById(location.hash.slice(1));
if(anchor){
 const observer=new ResizeObserver(()=>anchor.scrollIntoView({behavior:'instant'}));
 document.querySelectorAll("header,section").forEach(el=>observer.observe(el));
 const stop=()=>{initialChapter="";observer.disconnect()};
 for(const event of ['wheel','touchstart','keydown']) window.addEventListener(event,stop,{once:true,passive:true});
}
const lines=new ResizeObserver(entries=>entries.forEach(({target:p})=>{
 p.classList.remove('short');
 const range=document.createRange();range.selectNodeContents(p);
 const rows=[...range.getClientRects()].filter(r=>r.width>0);
 if(rows.length===2&&rows[1].width<=p.clientWidth/2)p.classList.add('short');
}));
document.querySelectorAll('.intro p,section>p').forEach(p=>lines.observe(p));
