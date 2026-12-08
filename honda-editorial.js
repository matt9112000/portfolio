(()=>{
const q=s=>document.querySelector(s),zh=document.documentElement.lang.startsWith('zh');
const head=q('[data-artboard="24"] .portrait-heading');
if(!head)return;
const [tag,intro]=head.querySelectorAll('p');
const scope=document.createElement('aside');
scope.innerHTML=zh?'<b>設計範疇</b><br>影像企劃、攝影、編輯設計<br><br><b>Clients</b><br>INSERT GARAGE':'<b>Scope</b><br>Film, photography and editorial design<br><br><b>Clients</b><br>INSERT GARAGE';
head.append(scope);
head.append(tag,intro);
tag.className='hondaTag';intro.className='hondaIntro';
intro.innerHTML=zh?'在台灣，很多人第一次見到 Honda Dream 50，是在雜誌或廣告裡。這款經典機車從未在台灣量產，車迷很少有機會親眼見到它。<br><br>INSERT GARAGE 是一家推廣日本老車文化的台灣中古機車行。當他們計畫從日本引進 Dream 50，我想到車名裡的「Dream」。如果有一天，那輛你在雜誌上看過無數次的車，真的在台灣街頭從你身旁駛過，會是什麼感覺？我把這一刻叫作「夢想成真」。':'Many riders in Taiwan first saw the Honda Dream 50 in a magazine or an ad. Honda never mass-produced the bike in Taiwan, so few had the chance to see one in person.<br><br>INSERT GARAGE is a used motorcycle dealership in Taiwan that celebrates vintage Japanese bikes. When they planned to import the Dream 50 from Japan, its name gave me an idea. Imagine the bike you’d seen a hundred times on the same magazine page riding past you on a street in Taiwan. I called that moment “When the Dream Comes True.”';
for(const [i,id] of [25,26].entries()){
 const h=q('[data-artboard="'+id+'"] .portrait-heading');
 const t=h.querySelector('small')||h.insertBefore(document.createElement('small'),h.firstChild);
 t.textContent=['01　/　SHORT FILMS','02　/　EDITORIAL DESIGN'][i];
}
const lead=q('[data-artboard="25"] .portrait-gallery > .portrait-copy p:not(.portrait-caption)');
if(lead)lead.textContent=zh?'INSERT GARAGE 把 Dream 50 引進台灣時，我用兩種熟悉的螢幕畫面介紹這輛車。':'When INSERT GARAGE brought the Dream 50 to Taiwan, I introduced it through two familiar screens.';
const notes=q('.portrait-follow .portrait-copy');
if(notes)q('[data-artboard="26"] .portrait-heading').append(notes);
document.querySelectorAll('.portrait-sheet .portrait-caption').forEach(c=>c.textContent=c.textContent.replace(/^0\d\s*\/\s*/,''));
})();
(()=>{

const zh=document.documentElement.lang.startsWith('zh');
const texts=zh?[
'在與 Dream 50 同年代的電視上播放仿廣告剪輯，再切到台灣亮相的實車，呼應車名中「夢想成真」的意象。',
'以 INSERT GARAGE 為遊戲名稱，把車行化為虛擬車庫，讓 Dream 50 的 3D 掃描模型與規格出現在選車畫面。'
]:[
'A TV from the Dream 50’s era plays footage edited to resemble a commercial. A cut to the real bike in Taiwan brings the “Dream” in its name to life.',
'INSERT GARAGE becomes the title of a racing game. Its virtual garage presents a 3D scan of the Dream 50 and its specs on the bike selection screen.'
];
document.querySelectorAll('.portrait-film').forEach((f,i)=>{const p=f.querySelector('p:not(.portrait-caption)');if(p&&texts[i])p.textContent=texts[i]});
})();

(()=>{

 document.querySelectorAll('.portrait-film').forEach(film=>{
  const caption=film.querySelector('.portrait-copy .portrait-caption');
  const actions=film.querySelector('.portrait-actions');
  if(!caption||!actions)return;
  actions.before(caption);
 });
})();

(() => {
  let closeActive;
  const originals = document.querySelectorAll('.filmBtn[data-film]');
  document.querySelectorAll('.portrait-film').forEach((frame, i) => {
    const photo = frame.querySelector('.portrait-photo-button');
    const watch = frame.querySelector('.portrait-actions button');
    const film = originals[i]?.dataset.film;
    if (!photo || !watch || !film) return;
    frame.style.position = 'relative';
    const label = watch.getAttribute('aria-label');
    const title = watch.textContent;
    watch.onclick = () => {
      const current = frame.querySelector('video');
      closeActive?.();
      if (current) return;
      const player = document.createElement('video');
      player.controls = player.playsInline = true;
      player.src = 'films/' + film + '.mp4';
      player.style.cssText = 'position:absolute;grid-area:1/1/2/-1;inset:0;width:100%;height:100%;object-fit:contain;background:black;z-index:3';
      player.setAttribute('aria-label', label);
      photo.style.visibility = 'hidden';
      frame.append(player);
      watch.textContent = document.documentElement.lang.startsWith('zh') ? '關閉短片' : 'Close Film';
      watch.setAttribute('aria-label', watch.textContent);
      closeActive = () => {
        player.pause();
        player.remove();
        photo.style.visibility = '';
        watch.textContent = title;
        watch.setAttribute('aria-label', label);
        closeActive = null;
      };
      player.onended = closeActive;
      player.play().catch(() => { /* Native controls remain available. */ });
    };
  });
})();
