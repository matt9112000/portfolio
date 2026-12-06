(() => {
  const full = document.querySelector('nav.tools button[aria-label="Full screen"], #projectTools button[aria-label="Full screen"]');
  if (full) {
    const standalone = matchMedia('(display-mode: standalone), (display-mode: fullscreen)');
    const portrait = matchMedia('(max-width:760px) and (orientation:portrait)');
    let denied = false;
    function update() {
      const active = document.fullscreenElement === document.documentElement;
      full.hidden = !active && (denied || !document.fullscreenEnabled ||
        typeof document.documentElement.requestFullscreen !== 'function' ||
        typeof document.exitFullscreen !== 'function' ||
        (portrait.matches && (standalone.matches || navigator.standalone === true)));
      full.setAttribute('aria-pressed', String(active));
    }
    full.onclick = async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch {
        denied = !document.fullscreenElement;
      }
      update();
    };
    document.addEventListener('fullscreenchange', update);
    standalone.addEventListener('change', update);
    portrait.addEventListener('change', () => { denied = false; update(); });
    update();
  }

  if (window === parent) return;
  const cover = document.querySelector('.portrait-cover > img') || document.querySelector('header#top img, .sheet .board img');
  const decoded = cover?.decode().catch(() => {});
  Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 1200))])
    .then(() => parent.postMessage({type:'portfolio:deck-ready',url:location.href}, location.origin));
})();
