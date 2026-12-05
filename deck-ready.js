(() => {
  // iPhone Safari cannot make every document fullscreen. Keep native media fullscreen available.
  if (!document.fullscreenEnabled) {
    document.querySelectorAll('nav.tools button[aria-label="Full screen"], #projectTools button[aria-label="Full screen"]')
      .forEach(button => { button.hidden = true; });
  }

  if (window === parent) return;
  const cover = document.querySelector('header#top img, .sheet .board img');
  const decoded = cover?.decode().catch(() => {});
  Promise.race([decoded, new Promise(resolve => setTimeout(resolve, 280))])
    .then(() => parent.postMessage({type:'portfolio:deck-ready',url:location.href}, location.origin));
})();
