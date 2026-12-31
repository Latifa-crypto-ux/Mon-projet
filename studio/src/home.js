import './base.css';
import './home.css';
import { gsap, revealOnScroll, riseHeading, initCursor, initPageTransitions, reduce } from './smooth.js';

// Short page: no ScrollSmoother needed.
initCursor();
initPageTransitions({ bg: '#0c0a09' });
riseHeading(document.querySelector('.hero h1'), { delay: 0.1 });
if (!reduce) {
  gsap.from('.grid > div', { y: 40, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.3 });
}
revealOnScroll('.reveal');
