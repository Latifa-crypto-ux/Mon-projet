import './base.css';
import './gateaux.css';
import { gsap, ScrollTrigger, initSmoother, revealOnScroll, riseHeading, marquee, reduce } from './smooth.js';

/* ---- images: imported so Vite hashes & bundles them (portable paths) ---- */
import applecake from './assets/gateaux/applecake.webp';
import carrot from './assets/gateaux/carrot.webp';
import cheesecake from './assets/gateaux/cheesecake.webp';
import chocGateau from './assets/gateaux/choc-gateau.webp';
import battenberg from './assets/gateaux/battenberg.webp';
import souffle from './assets/gateaux/souffle.webp';
import brownie from './assets/gateaux/brownie.webp';

const IMG = { applecake, carrot, cheesecake, 'choc-gateau': chocGateau, battenberg, souffle, brownie };
document.querySelectorAll('img[data-img]').forEach((el) => {
  const src = IMG[el.dataset.img];
  if (src) el.src = src;
});

/* ---- parallax hints before smoother ---- */
gsap.utils.toArray('.scene .art').forEach((a) => a.setAttribute('data-speed', '0.9'));
gsap.utils.toArray('.hero-art').forEach((a) => a.setAttribute('data-speed', '0.94'));

const smoother = initSmoother();

/* ---- header solidifies on scroll ---- */
const hdr = document.getElementById('hdr');
ScrollTrigger.create({ start: 'top -60', onUpdate: (self) => hdr.classList.toggle('solid', self.scroll() > 60) });

/* ---- hero headline via SplitText ---- */
riseHeading(document.querySelector('.hero h1'), { delay: 0.15 });
if (!reduce) gsap.to('.hero .reveal', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1, delay: 0.5 });

/* ---- scene headlines rise on scroll ---- */
if (!reduce) {
  gsap.utils.toArray('.scene .big').forEach((h) => riseHeading(h, { scroll: true }));
}

/* ---- reveals ---- */
revealOnScroll('.reveal', { skip: '.hero' });

/* ---- strip marquee ---- */
marquee('.strip .track', 24);

if (!reduce) {
  /* gentle float on photos (y bob; parallax translate handled by smoother on .art wrapper) */
  document.querySelectorAll('[data-float]').forEach((el, i) => {
    gsap.to(el, { y: i % 2 ? -14 : -10, duration: 4 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  });
  /* subtle tilt of scene photos as they pass */
  gsap.utils.toArray('.scene .art .cake').forEach((cake) => {
    gsap.fromTo(cake, { rotate: -2.5 }, { rotate: 2.5, ease: 'none',
      scrollTrigger: { trigger: cake, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  /* collection cards */
  gsap.from('.rail .prod', { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
    scrollTrigger: { trigger: '.rail', start: 'top 85%' } });
}

/* ---- collection rail arrows ---- */
const rail = document.getElementById('rail');
document.querySelectorAll('.rail-nav button').forEach((b) => {
  b.addEventListener('click', () => {
    const card = rail.querySelector('.prod');
    const step = card ? card.getBoundingClientRect().width + 22 : 300;
    rail.scrollBy({ left: step * Number(b.dataset.dir), behavior: 'smooth' });
  });
});

/* ---- newsletter (no backend) ---- */
const nf = document.getElementById('nlForm');
if (nf) nf.addEventListener('submit', (e) => {
  e.preventDefault();
  const ok = document.getElementById('nlOk');
  const val = document.getElementById('nlemail').value.trim();
  ok.textContent = /@/.test(val) ? 'You’re on the list — watch your inbox for the next drop.' : 'Please enter a valid email.';
  if (/@/.test(val)) nf.reset();
});
