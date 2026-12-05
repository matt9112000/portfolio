(() => {
 const board = document.querySelectorAll('.sheet')[1].querySelector('.board');
 for (const btn of board.querySelectorAll('.filmBtn')) {
  const name = btn.dataset.film;
  const box = document.createElement('dialog');
  box.className = 'viewer ' + name;
  box.hidden = true;
  box.setAttribute('aria-label', btn.getAttribute('aria-label') || btn.textContent.trim() || 'Film');
  box.innerHTML = '<div class="surface"><video playsinline controls preload="none" controlslist="noremoteplayback"></video><button class="dismiss" type="button" aria-label="Close film">×</button></div>';
  board.append(box);
  const video = box.querySelector('video');
  const quit = box.querySelector('button');
  const source = part => 'films/' + (name === 'cambodia' ? 'documentary-' + String(part).padStart(2,'0') : name) + '.mp4';
  let part = 0;
  let nativeFull = false;

  function isFull() {
   return nativeFull || video.webkitDisplayingFullscreen || document.fullscreenElement === video ||
    document.webkitFullscreenElement === video;
  }

  function close() {
   if (box.open && !isFull()) box.close();
  }

  btn.onclick = () => {
   if (box.open) return;
   box.hidden = false;
   box.showModal();
   btn.setAttribute('aria-expanded', 'true');
   for (const other of board.querySelectorAll('video')) if (other !== video) other.pause();
   if (part || !video.hasAttribute('src')) video.src = source(0);
   else if (video.readyState) video.currentTime = 0;
   part = 0;
   video.play().catch(() => {});
   quit.focus({preventScroll:true});
  };

  quit.onclick = close;
  box.addEventListener('click', event => { if (event.target === box) close(); });
  box.addEventListener('cancel', event => { if (isFull()) event.preventDefault(); });
  box.addEventListener('close', () => {
   video.pause();
   box.hidden = true;
   btn.setAttribute('aria-expanded', 'false');
   btn.focus({preventScroll:true});
  });
  video.addEventListener('webkitbeginfullscreen', () => { nativeFull = true; });
  video.addEventListener('webkitendfullscreen', () => { nativeFull = false; if (video.ended) close(); });
  document.addEventListener('fullscreenchange', () => { if (video.ended) close(); });
  video.onended = () => {
   if (!box.open || name !== 'cambodia' || part >= 4) return close();
   video.src = source(++part);
   video.play().catch(() => {});
  };
 }
})();
