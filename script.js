// Decode the visible images, CSS textures and fonts before revealing the stage.
(async () => {
  if (!document.documentElement.classList.contains('is-loading')) return;
  const main = document.querySelector('.landing');
  main.inert = true;
  main.setAttribute('aria-busy', 'true');
  try {
    const backgrounds = new Set();
    for (const element of [main, ...main.querySelectorAll('*')]) {
      for (const pseudo of [null, '::before', '::after']) {
        const background = getComputedStyle(element, pseudo).backgroundImage;
        for (const match of background.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
          if (!match[1].startsWith('data:')) backgrounds.add(match[1]);
        }
      }
    }
    const textures = [...backgrounds].map(source => {
      const image = new Image();
      image.src = source;
      return image.decode();
    });
    const fonts = document.fonts ? [
      document.fonts.load('800 48px "Barlow Condensed"'),
      document.fonts.load('700 16px Barlow'),
      document.fonts.ready
    ] : [];
    await Promise.allSettled([
      ...[...main.querySelectorAll('img')].map(image => image.decode()),
      ...textures,
      ...fonts
    ]);
    // Allow layout to settle before the first visible frame.
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  } finally {
    window.finishHomeLoading();
  }
})();

const listenButton = document.querySelector('.paper-button');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let leaving = false;
const exitAnimations = [];

listenButton?.addEventListener('click', async event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || reducedMotion.matches) return;
  event.preventDefault();
  if (leaving) return;
  leaving = true;
  const destination = listenButton.href;
  // Each paper layer leaves in its own direction, keeping the original transforms.
  const layers = [
    ['.release-actions', 0, 30, 0, 0],
    ['.release-label', 0, -25, -3, 45],
    ['.release-copy h2', -65, 20, -5, 100],
    ['.mascot', 90, 55, 12, 160],
    ['.wordmark', 0, -100, -6, 240],
    ['.photo-left', -180, 30, -15, 300],
    ['.photo-right', 180, -30, 15, 350],
    ['.page-edge', 0, 30, 0, 390]
  ];
  try {
    for (const [selector, x, y, angle, delay] of layers) {
      const element = document.querySelector(selector);
      if (!element) continue;
      const original = getComputedStyle(element).transform;
      const base = original === 'none' ? '' : original;
      exitAnimations.push(element.animate([
        {opacity: 1, transform: original},
        {opacity: 0, transform: `${base} translate(${x}px, ${y}px) rotate(${angle}deg) scale(.94)`}
      ], {duration: 440, delay, easing: 'cubic-bezier(.55,0,.8,.35)', fill: 'forwards'}));
    }
    await Promise.all(exitAnimations.map(animation => animation.finished));
    try { sessionStorage.setItem('cinemonos-enter-release', new URL(destination).pathname); } catch {}
  } catch {
    // Navigation still works if animations are unavailable or interrupted.
  }
  window.location.assign(destination);
});

window.addEventListener('pageshow', () => {
  exitAnimations.forEach(animation => animation.cancel());
  exitAnimations.length = 0;
  leaving = false;
});
