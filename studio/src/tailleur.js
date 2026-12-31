import './base.css';
import './tailleur.css';
import { gsap, ScrollTrigger, initSmoother, revealOnScroll, riseHeading, marquee, runPreloader, initCursor, initPageTransitions, initTheme, reduce } from './smooth.js';

/* ===== REAL SPLINE SCENE =====
   Remplace par TA scène exportée depuis Spline :
   Spline → Export → Spline Viewer → URL prod.spline.design/.../scene.splinecode
   (une scène Community doit d'abord être « remix » puis exportée).
   Laisse "" pour garder uniquement les silhouettes SVG. */
const SPLINE_SCENE_URL = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode';
const VIEWER_SRC = 'https://unpkg.com/@splinetool/viewer@2.0.75/build/spline-viewer.js';

const smoother = initSmoother();
initCursor();
initTheme({ key: 'theme-tailleur' });
initPageTransitions({ bg: document.documentElement.getAttribute('data-theme') === 'alt' ? '#efe7d9' : '#070503' });

/* hero text hidden until the preloader lifts */
gsap.set('#heroTitle', { autoAlpha: reduce ? 1 : 0 });

/* ---- reveals (hero handled separately) ---- */
revealOnScroll('.reveal', { skip: '.hero' });
marquee('.marquee .track', 26);

if (!reduce) {
  /* continuous float on garments */
  document.querySelectorAll('[data-float]').forEach((el, i) => {
    gsap.to(el, { rotation: i % 2 ? 2 : -2, duration: 6 + i, repeat: -1, yoyo: true, ease: 'sine.inOut', transformOrigin: '50% 30%' });
  });

  /* ---- PINNED full-screen garment panels: each piece holds the screen then transforms ---- */
  gsap.utils.toArray('.story .panel').forEach((panel) => {
    const pin = panel.querySelector('.pin');
    const g = panel.querySelector('.garment');
    const spot = panel.querySelector('.spotlight');
    const tl = gsap.timeline({
      scrollTrigger: { trigger: pin, start: 'top top', end: '+=120%', pin: true, scrub: true, anticipatePin: 1 },
    });
    tl.fromTo(g, { scale: 0.78, yPercent: 12, opacity: 0.25 }, { scale: 1.06, yPercent: -8, opacity: 1, ease: 'none' }, 0)
      .fromTo(spot, { opacity: 0 }, { opacity: 1, ease: 'none' }, 0)
      .to(g, { rotationY: 6, ease: 'none' }, 0);
  });

  /* hero fades/parallax out */
  gsap.to('.rack', { yPercent: -18, opacity: 0.25, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero .content', { yPercent: 28, opacity: 0.15, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* collection cards + fabric swatches */
  gsap.from('.coll-grid .card', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.1,
    scrollTrigger: { trigger: '.coll-grid', start: 'top 82%' } });
  gsap.from('.swatch-grid .swatch', { scale: 0.92, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: '.swatch-grid', start: 'top 85%' } });
}

/* ---- real Spline hero (starts loading immediately, behind the preloader) ---- */
(function spline() {
  const smallOrTouch = window.matchMedia('(max-width: 820px)').matches ||
    (navigator.maxTouchPoints > 0 && window.matchMedia('(pointer: coarse)').matches);
  const hero = document.querySelector('.hero');
  const wrap = document.getElementById('splineWrap');
  if (!SPLINE_SCENE_URL || reduce || smallOrTouch || !wrap) return;

  const sc = document.createElement('script'); sc.type = 'module'; sc.src = VIEWER_SRC;
  document.head.appendChild(sc);
  const v = document.createElement('spline-viewer');
  v.setAttribute('url', SPLINE_SCENE_URL);
  v.setAttribute('loading-anim-type', 'spinner-small-light');
  wrap.appendChild(v);

  let done = false;
  const reveal = () => { if (done) return; done = true; wrap.classList.add('on'); hero.classList.add('spline-live'); ScrollTrigger.refresh(); };
  const fail = () => { if (done) return; done = true; wrap.remove(); };
  v.addEventListener('load-complete', reveal);
  v.addEventListener('context-loss', () => { hero.classList.remove('spline-live'); wrap.classList.remove('on'); });
  setTimeout(() => { if (!done) fail(); }, 15000);
})();

/* ---- booking form ---- */
const form = document.getElementById('bookForm');
if (form) form.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = document.getElementById('formOk');
  const name = document.getElementById('name').value.trim();
  ok.textContent = name ? `Thank you, ${name} — we will confirm by email.` : 'Please add your name so we can confirm.';
  if (name) form.reset();
});

/* ---- preloader → then play the hero ---- */
function startHero() {
  gsap.set('#heroTitle', { autoAlpha: 1 });
  riseHeading(document.getElementById('heroTitle'), { delay: 0 });
  if (!reduce) gsap.to('.hero .reveal', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08 });
  ScrollTrigger.refresh();
}
runPreloader({ bg: '#070503', fg: '#f3ede3', accent: '#c9a86a', brand: 'ZEE_DEV', brandFont: "'Cormorant Garamond', serif" }, startHero);
