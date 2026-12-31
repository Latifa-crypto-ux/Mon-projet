import './base.css';
import './gateaux.css';
import { gsap, ScrollTrigger, initSmoother, revealOnScroll, riseHeading, marquee, runPreloader, initCursor, initPageTransitions, initTheme, reduce } from './smooth.js';

/* ---- images: imported so Vite hashes & bundles them ---- */
import applecake from './assets/gateaux/applecake.webp';
import carrot from './assets/gateaux/carrot.webp';
import cheesecake from './assets/gateaux/cheesecake.webp';
import chocGateau from './assets/gateaux/choc-gateau.webp';
import battenberg from './assets/gateaux/battenberg.webp';
import souffle from './assets/gateaux/souffle.webp';
import brownie from './assets/gateaux/brownie.webp';

const IMG = { applecake, carrot, cheesecake, 'choc-gateau': chocGateau, battenberg, souffle, brownie };
document.querySelectorAll('img[data-img]').forEach((el) => { const s = IMG[el.dataset.img]; if (s) el.src = s; });

/* hero parallax hint before smoother */
gsap.utils.toArray('.hero-art').forEach((a) => a.setAttribute('data-speed', '0.94'));

const smoother = initSmoother();
initCursor();
initTheme({ key: 'theme-gateaux' });
initPageTransitions({ bg: document.documentElement.getAttribute('data-theme') === 'alt' ? '#15100b' : '#f3ece0' });

/* hero heading hidden until preloader lifts */
gsap.set('.hero h1', { autoAlpha: reduce ? 1 : 0 });

/* header solidifies on scroll */
const hdr = document.getElementById('hdr');
ScrollTrigger.create({ start: 'top -60', onUpdate: (self) => hdr.classList.toggle('solid', self.scroll() > 60) });

revealOnScroll('.reveal', { skip: '.hero' });
marquee('.strip .track', 24);

if (!reduce) {
  gsap.utils.toArray('.scene .big').forEach((h) => riseHeading(h, { scroll: true }));

  /* ---- PINNED editorial scenes: cake holds the screen and transforms ---- */
  gsap.utils.toArray('.scene').forEach((scene) => {
    const cake = scene.querySelector('.cake');
    if (!cake) return;
    gsap.timeline({ scrollTrigger: { trigger: scene, start: 'top top', end: '+=80%', pin: true, scrub: true, anticipatePin: 1 } })
      .fromTo(cake, { scale: 0.86, yPercent: 10, rotate: -3 }, { scale: 1.1, yPercent: -10, rotate: 3, ease: 'none' }, 0);
  });

  document.querySelectorAll('[data-float]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? -14 : -10, duration: 4 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });

  gsap.from('.rail .prod', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: '.rail', start: 'top 85%' } });
}

/* collection rail arrows */
const rail = document.getElementById('rail');
document.querySelectorAll('.rail-nav button').forEach((b) => {
  b.addEventListener('click', () => {
    const card = rail.querySelector('.prod');
    const step = card ? card.getBoundingClientRect().width + 22 : 300;
    rail.scrollBy({ left: step * Number(b.dataset.dir), behavior: 'smooth' });
  });
});

/* newsletter */
const nf = document.getElementById('nlForm');
if (nf) nf.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = document.getElementById('nlOk');
  const val = document.getElementById('nlemail').value.trim();
  ok.textContent = /@/.test(val) ? 'You’re on the list — watch your inbox for the next drop.' : 'Please enter a valid email.';
  if (/@/.test(val)) nf.reset();
});

/* preloader → then play hero */
function startHero() {
  gsap.set('.hero h1', { autoAlpha: 1 });
  riseHeading(document.querySelector('.hero h1'), { delay: 0 });
  if (!reduce) gsap.to('.hero .reveal', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 });
  ScrollTrigger.refresh();
}
runPreloader({ bg: '#f3ece0', fg: '#201a14', accent: '#43291b', brand: 'DOT.', brandFont: "'Fraunces', serif" }, startHero);
