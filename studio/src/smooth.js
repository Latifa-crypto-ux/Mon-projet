// ============ Shared motion engine ============
// GSAP (all plugins are free since v3.13) + ScrollSmoother + SplitText.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Create the smooth-scroll context. Returns the ScrollSmoother instance,
 * or null when reduced-motion is requested or the wrapper is missing.
 * data-speed / data-lag attributes drive parallax (ScrollSmoother "effects").
 */
export function initSmoother() {
  if (reduce) return null;
  const wrapper = document.getElementById('smooth-wrapper');
  const content = document.getElementById('smooth-content');
  if (!wrapper || !content) return null;

  const smoother = ScrollSmoother.create({
    wrapper,
    content,
    smooth: 1.25,
    smoothTouch: 0.1,
    effects: true,
    normalizeScroll: true,
  });

  // anchor links -> smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    a.addEventListener('click', (e) => {
      const t = document.querySelector(id);
      if (t) { e.preventDefault(); smoother.scrollTo(t, true, 'top 0'); }
    });
  });

  return smoother;
}

/** Reveal elements on enter (works with or without the smoother). */
export function revealOnScroll(selector = '.reveal', opts = {}) {
  if (reduce) {
    document.querySelectorAll(selector).forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }
  gsap.utils.toArray(selector).forEach((el) => {
    if (opts.skip && el.closest(opts.skip)) return;
    gsap.to(el, {
      opacity: 1, y: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: opts.start || 'top 88%' },
    });
  });
}

/** Split a heading into lines+words and rise them in. Returns the SplitText (or null). */
export function riseHeading(el, { scroll = false, delay = 0 } = {}) {
  if (!el || reduce) return null;
  const split = new SplitText(el, { type: 'lines,words', linesClass: 'split-line' });
  gsap.set(split.words, { yPercent: 115, opacity: 0 });
  const vars = {
    yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.045, delay,
  };
  if (scroll) vars.scrollTrigger = { trigger: el, start: 'top 85%' };
  gsap.to(split.words, vars);
  return split;
}

/** Infinite marquee drift. */
export function marquee(selector, duration = 26) {
  if (reduce) return;
  gsap.to(selector, { xPercent: -50, repeat: -1, duration, ease: 'none' });
}

function cameFromInternalNav() {
  try { const q = sessionStorage.getItem('nav') === '1'; sessionStorage.removeItem('nav'); return q; }
  catch (e) { return false; }
}

/** Intro preloader: full counter on first load, quick curtain-lift when arriving via internal nav. */
export function runPreloader({ bg = '#070503', fg = '#f3ede3', accent = '#c9a86a', brand = '', brandFont = 'serif' } = {}, onDone = () => {}) {
  if (reduce) { onDone(); return; }
  const quick = cameFromInternalNav();
  const el = document.createElement('div');
  el.className = 'preloader';
  el.style.background = bg;
  el.style.color = fg;
  el.innerHTML = `<div class="pl-inner" style="font-family:${brandFont}">
    <div class="pl-brand">${brand}</div>
    <div class="pl-bar"><span style="background:${accent}"></span></div>
    <div class="pl-num">0</div></div>`;
  document.body.appendChild(el);
  const num = el.querySelector('.pl-num');
  const bar = el.querySelector('.pl-bar span');
  const tl = gsap.timeline({ onComplete: () => { el.remove(); onDone(); } });

  if (quick) {
    // seamless continuation of the exit curtain: brief brand flash, then lift
    bar.style.transform = 'scaleX(1)';
    gsap.set(el.querySelector('.pl-inner'), { opacity: 0, y: 12 });
    tl.to(el.querySelector('.pl-inner'), { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' })
      .to(el, { yPercent: -100, duration: 0.75, ease: 'power4.inOut' }, '+=0.15');
  } else {
    const o = { v: 0 };
    tl.to(o, { v: 100, duration: 1.5, ease: 'power1.inOut',
        onUpdate: () => { num.textContent = Math.round(o.v); bar.style.transform = `scaleX(${o.v / 100})`; } })
      .to(el.querySelector('.pl-inner'), { opacity: 0, y: -20, duration: 0.45, ease: 'power2.in' }, '+=0.15')
      .to(el, { yPercent: -100, duration: 0.8, ease: 'power4.inOut' }, '-=0.1');
  }
}

/** Curtain wipe when navigating to another internal page. */
export function initPageTransitions({ bg = '#070503' } = {}) {
  if (reduce) return;
  const curtain = document.createElement('div');
  curtain.className = 'page-curtain';
  curtain.style.background = bg;
  document.body.appendChild(curtain);
  document.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto') || a.target === '_blank') return;
    a.addEventListener('click', (e) => {
      e.preventDefault();
      try { sessionStorage.setItem('nav', '1'); } catch (err) { /* ignore */ }
      gsap.to(curtain, { yPercent: -100, duration: 0.55, ease: 'power4.inOut',
        onComplete: () => { window.location.href = href; } });
    });
  });
}

/** Light/dark toggle. Sets html[data-theme="alt"], persists per page, injects a round button. */
export function initTheme({ key = 'studio-theme', altIcon = '☾', defaultIcon = '☀' } = {}) {
  const html = document.documentElement;
  let alt = false;
  try { alt = localStorage.getItem(key) === 'alt'; } catch (e) { /* ignore */ }
  const apply = () => { html.setAttribute('data-theme', alt ? 'alt' : 'default'); };
  apply();

  const btn = document.createElement('button');
  btn.className = 'theme-toggle';
  btn.setAttribute('aria-label', 'Changer le thème clair / sombre');
  const paint = () => { btn.textContent = alt ? defaultIcon : altIcon; };
  paint();
  btn.addEventListener('click', () => {
    alt = !alt;
    apply(); paint();
    try { localStorage.setItem(key, alt ? 'alt' : 'default'); } catch (e) { /* ignore */ }
    ScrollTrigger.refresh();
  });
  document.body.appendChild(btn);
}

/** Custom cursor (dot + ring) on fine-pointer devices; white + difference blend works on any bg. */
export function initCursor() {
  if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
  const ring = document.createElement('div'); ring.className = 'cursor-ring';
  const dot = document.createElement('div'); dot.className = 'cursor-dot';
  document.body.append(ring, dot);
  document.body.classList.add('has-cursor');
  gsap.set([ring, dot], { xPercent: -50, yPercent: -50 });
  const xr = gsap.quickTo(ring, 'x', { duration: 0.4, ease: 'power3' });
  const yr = gsap.quickTo(ring, 'y', { duration: 0.4, ease: 'power3' });
  const xd = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' });
  const yd = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { xr(e.clientX); yr(e.clientY); xd(e.clientX); yd(e.clientY); });
  const sel = 'a,button,.card,.prod,input,select,[data-cursor]';
  document.addEventListener('pointerover', (e) => { if (e.target.closest(sel)) ring.classList.add('hover'); });
  document.addEventListener('pointerout', (e) => { if (e.target.closest(sel)) ring.classList.remove('hover'); });
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText };
