(() => {
 const sheet = document.querySelector('.jt-story');
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const triggers = [...sheet.querySelectorAll('.jt-trigger')];
 let active, hoverTimer;

 if (document.documentElement.lang === 'zh-Hant') {
  triggers[0].setAttribute('aria-label', '播放 JT 標誌製圖動畫');
  triggers[1].setAttribute('aria-label', '播放中文標準字動畫');
 }

 function stop() {
  clearTimeout(hoverTimer);
  if (active) sheet.classList.remove(active);
  active = undefined;
 }

 // Even-odd cutouts let the conveyor remain visible through the actual holes.
 function circle(x, y, radius) {
  return `M${x - radius} ${y}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;
 }

 function square(x, y, size) {
  return `M${x} ${y}h${size}v${size}h${-size}Z`;
 }

 function drillGaskets() {
  for (const piece of sheet.querySelectorAll('[data-ring]')) {
   const [x, y, radius] = piece.dataset.ring.split(' ').map(Number);
   const pairs = 1 + Math.floor(Math.random() * 4);
   const pitch = radius * .78;
   const hole = radius * .115;
   const holes = [];
   for (let index = 0; index < pairs; index++) {
    const angle = Math.PI * ((index + .5) / pairs - .5);
    const dx = pitch * Math.cos(angle), dy = pitch * Math.sin(angle);
    holes.push(circle(x - dx, y + dy, hole), circle(x + dx, y + dy, hole));
   }
   piece.setAttribute('d', [circle(x, y, radius), circle(x, y, radius * .56), ...holes].join(' '));
  }
  for (const piece of sheet.querySelectorAll('[data-square]')) {
   const [x, y, size] = piece.dataset.square.split(' ').map(Number);
   const inset = size * .17;
   const corners = [inset, size - inset];
   const holes = corners.flatMap(dx => corners.map(dy => circle(x + dx, y + dy, size * .077)));
   piece.setAttribute('d', [square(x, y, size), square(x + size * .28, y + size * .28, size * .44), ...holes].join(' '));
  }
 }

 function play(trigger) {
  const animation = trigger.dataset.jtAnimation;
  if (reduced.matches || active === animation) return;
  stop();
  sheet.classList.remove('jt-wordmark-settled');
  active = animation;
  if (animation === 'jt-wordmark-playing') drillGaskets();
  sheet.classList.add(animation);
 }

 for (const trigger of triggers) {
  trigger.addEventListener('pointerenter', event => {
   if (event.pointerType !== 'mouse') return;
   clearTimeout(hoverTimer);
   hoverTimer = setTimeout(() => play(trigger), 140);
  });
  trigger.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
  trigger.addEventListener('click', () => play(trigger));
 }

 const measures = sheet.querySelector('.jt-measures');
 const wordmarkDimensions = sheet.querySelector('.jt-wordmark-x');
 sheet.addEventListener('animationend', event => {
  if (event.animationName !== 'jt-show') return;
  if (event.target === wordmarkDimensions && active === 'jt-wordmark-playing') {
   sheet.classList.add('jt-wordmark-settled');
   stop();
  } else if (event.target === measures && active === 'jt-presenting') {
   stop();
  }
 });

 new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) stop();
 }).observe(sheet);
 reduced.addEventListener('change', () => {
  stop();
  sheet.classList.remove('jt-wordmark-settled');
 });
})();
