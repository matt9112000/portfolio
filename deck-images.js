(() => {
 const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
 const portrait = matchMedia('(max-width:760px) and (orientation:portrait)');
 const timing = {duration: 740, easing: 'cubic-bezier(.22,.61,.30,1)', fill: 'both'};

 // The original slide exports contain several photos in one raster.
 // Bounds are measured in the 205 × 110 slide thumbnail coordinate system.
 const panels = {
  2: [[17,21,75,85],[106,21,195,85]],
  3: [[8,4,89,110],[94,4,205,51],[97,70,158,110]],
  4: [[6,22,90,106],[91,24,141,73],[141,24,196,73]],
  5: [[3,24,57,93],[61,28,101,73],[104,8,141,57],[102,57,193,101],[142,24,193,57]],
  6: [[7,21,97,77],[97,20,131,107],[132,20,196,68],[132,68,196,92],[7,79,56,109]],
  7: [[8,21,97,105],[97,21,198,72]],
  9: [[6,25,108,88],[108,16,203,88]],
  16: [[9,22,59,91],[79,22,189,69]],
  17: [[6,22,92,92],[127,22,187,92]],
  18: [[8,22,103,85],[107,26,200,82]],
  22: [[111,27,149,48],[8,78,43,107],[47,78,95,107]],
  23: [[6,22,101,95],[101,22,193,104]],
  25: [[0,0,66,110],[143,0,205,110]]
 };

 function slideIn(element, bounds, delay = 0) {
  const box = element.getBoundingClientRect();
  const edges = [box.left - bounds.left, bounds.right - box.right,
   box.top - bounds.top, bounds.bottom - box.bottom];
  const offset = Math.min(36, Math.max(18, box.width * .095));
  const translate = [`-${offset}px 0px`, `${offset}px 0px`,
   `0px -${offset}px`, `0px ${offset}px`][edges.indexOf(Math.min(...edges))];
  const animation = element.animate([{opacity: 0, translate}, {}], {...timing, delay});
  animation.pause();
  animation.currentTime = 0;
  return animation;
 }

 function revealPanels(image, boxes) {
  const bounds = image.getBoundingClientRect();
  const layer = document.createElement('span');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none';
  // Build the cutouts in CSS so the base and its photo layers can switch
  // together, without waiting for a separate SVG mask to render.
  const point = (x, y) => `${x / 205 * 100}% ${y / 110 * 100}%`;
  const holes = boxes.flatMap(([x, y, r, b]) =>
   [point(x,y), point(r,y), point(r,b), point(x,b), point(x,y), '0 0']);
  const clipPath = image.style.clipPath;
  image.style.clipPath = `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${holes.join(', ')})`;
  image.after(layer);
  const animations = boxes.map(([x,y,r,b], index) => {
   const photo = document.createElement('span');
   const width = r - x, height = b - y;
   photo.style.cssText = `position:absolute;left:${x/205*100}%;top:${y/110*100}%;width:${width/205*100}%;height:${height/110*100}%;background-repeat:no-repeat;background-size:${205/width*100}% ${110/height*100}%;background-position:${205 === width ? 0 : x/(205-width)*100}% ${110 === height ? 0 : y/(110-height)*100}%`;
   photo.style.backgroundImage = `url("${image.currentSrc || image.src}")`;
   layer.append(photo);
   return slideIn(photo, bounds, Math.min(150, index * 45));
  });
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
   layer.remove();
   image.style.clipPath = clipPath;
  });
  return animations;
 }

 const targets = [...document.querySelectorAll(
  '.sheet:not([data-static-deck]), #top.folio, #guide img, #pass img, #night.folio, #reflection.folio'
 )];
 const prepared = new Map();
 const visible = new Set();
 const entered = new Set();

 function prepare(target) {
  if (target.matches('.portrait-static, #guide img, #pass img, #night.folio, #reflection.folio') && portrait.matches) return [];
  const box = (target.closest('#guide, #pass') || target).getBoundingClientRect();
  const board = target.querySelector('.board');
  const image = board?.querySelector(':scope > img');
  const page = image?.getAttribute('src')?.match(/^motion\/(\d+)\.jpg$/)?.[1];
  const light = document.documentElement.hasAttribute('data-mobile-lightweight') &&
    matchMedia('(pointer:coarse), (max-width:650px)').matches;
  if (panels[page] && !light) return revealPanels(image, panels[page]);

  const media = board?.matches('.stillBoard,.fileBoard,.inventory')
   ? [...board.querySelectorAll('.still, .archivePoster, .leaf:not([aria-hidden="true"]), .webWindow, .artPane')]
   : target.matches('img') ? [target] : image ? [image] : [...target.querySelectorAll('img')];
  return media.filter(item => item.getClientRects().length)
   .map((item, i) => slideIn(item, box, Math.min(120, i * 28)));
 }

 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   const target = entry.target;
   if (entry.intersectionRatio < .001) {
    visible.delete(target);
    // A settled slide can be prepared again once it is fully offscreen.
    if (entered.has(target) && !prepared.has(target)) {
     entered.delete(target);
     prepared.set(target, prepare(target));
    }
    continue;
   }
   visible.add(target);
   if (entry.intersectionRatio < .30 || reducedMotion.matches || entered.has(target) ||
       target.hasAttribute('data-entrance-hold')) continue;
   const animations = prepared.get(target);
   if (!animations?.length) continue;
   entered.add(target);
   animations.forEach(animation => animation.play());
   Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    if (prepared.get(target) !== animations) return;
    prepared.delete(target);
    animations.forEach(animation => animation.cancel());
    if (!visible.has(target)) {
     entered.delete(target);
     prepared.set(target, prepare(target));
    }
   });
  }
 }, {threshold: [.001, .30]});

 function applyMotionPreference() {
  observer.disconnect();
  prepared.forEach(animations => animations.forEach(animation => animation.cancel()));
  prepared.clear();
  visible.clear();
  entered.clear();
  if (reducedMotion.matches) return;
  for (const target of targets) {
   if (!target.getClientRects().length) continue;
   prepared.set(target, prepare(target));
   observer.observe(target);
  }
 }

 for (const target of targets) {
  target.addEventListener('deck:entrance-ready', () => {
   if (reducedMotion.matches) return;
   observer.unobserve(target);
   observer.observe(target);
  });
 }
 applyMotionPreference();
 reducedMotion.addEventListener('change', applyMotionPreference);
 portrait.addEventListener('change', applyMotionPreference);
})();
