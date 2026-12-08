(()=>{

const zh=document.documentElement.lang.startsWith('zh'),q=s=>document.querySelector(s);
const head=q('[data-artboard="15"] .portrait-heading');if(!head)return;
const title=head.querySelector('h1');
const tag=document.createElement('span'),intro=document.createElement('p'),aside=document.createElement('aside');
tag.textContent=zh?'角色與周邊設計':'CHARACTER & MERCHANDISE';
intro.textContent=zh?'台灣半導體研究中心（TSRI）委託我們設計代表中心的角色，並以她為主角發展周邊商品。中心隸屬國家實驗研究院，提供晶片設計、製作與人才培訓等服務。':'The Taiwan Semiconductor Research Institute (TSRI) commissioned our team to design a character to represent the institute and develop merchandise featuring her. Part of Taiwan’s National Institutes of Applied Research, TSRI supports chip design, fabrication, and researcher training.';
intro.append(document.createElement('br'),zh?'我們把晶片「良率」的「良」和媽祖「娘娘」的「娘」連在一起，想像晶片娘娘是每天核對數據、盼望每一批生產都順利的同事。':'Chip Fortuner plays on the sounds of liáng in the Mandarin term for chip yield and niáng in Mazu’s honorific. We imagined her as a colleague who checks the numbers and hopes each production run goes smoothly.');
if(zh){
 const parts=intro.innerHTML.split('<br>');
 intro.className='chip-summary';
 intro.replaceChildren(...parts.map(text=>{const line=document.createElement('span');line.textContent=text.replace('。中心隸屬','。\n中心隸屬');line.style.whiteSpace='pre-line';return line}));
}
aside.innerHTML=zh?'<b>設計範疇</b><br>角色設定、周邊商品企劃<br><br><b>Clients</b><br>台灣半導體研究中心<br><br><b>我的分工</b><br>共同發展角色定位與故事、周邊商品發想':'<b>Scope</b><br>Character development and merchandise concepts<br><br><b>Clients</b><br>Taiwan Semiconductor Research Institute<br><br><b>Credits</b><br>Co-developed the character and story. Contributed merchandise concepts.';
if(innerWidth<=760){
 const copy=head.querySelector('.portrait-copy')||head;
 copy.querySelectorAll('p').forEach(p=>p.remove());
 copy.append(intro);q('.project-opening')?.remove();return;
}
head.replaceChildren(title,tag,intro,aside);
q('.project-opening')?.remove();
['CHARACTER DESIGN','MERCHANDISE','PACKAGING'].forEach((name,i)=>{
const h=q('[data-artboard="'+(16+i)+'"] .portrait-heading');if(!h)return;
const small=h.querySelector('small')||document.createElement('small');small.textContent='0'+(i+1)+'　/　'+name;h.prepend(small);
});
document.querySelectorAll('.portrait-caption,.portrait-gallery-caption').forEach(c=>{if(!c.children.length)c.textContent=c.textContent.replace(/^0\d\s*\/\s*/,'')});
})();
