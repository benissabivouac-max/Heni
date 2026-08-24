gsap.registerPlugin(ScrollTrigger);

// Respect users who prefer reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Make reveals visible and skip complex motion
  document.querySelectorAll('.reveal').forEach((el) => {
    el.style.opacity = '1';
    el.style.transform = 'none';
  });
} else {
  // Generic reveal for simple elements
  gsap.utils.toArray('.reveal').forEach((el, i) => {
    gsap.fromTo(
      el,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
        delay: i * 0.03,
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      }
    );
  });

  // Parallax with subtle horizontal variance for depth
  gsap.utils.toArray('.parallax-item').forEach((el, i) => {
    gsap.to(el, {
      yPercent: -8,
      xPercent: i % 2 === 0 ? 4 : -3.5,
      ease: 'none',
      scrollTrigger: {
        trigger: el.closest('.parallax-wrap') || el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.7,
      },
    });
  });

  // Helper: wrap inline text nodes in mask spans for masked reveals
  function wrapForMask(el) {
    if (!el) return;
    // Don't double-wrap
    if (el.querySelector('.mask-inner')) return;
    const text = el.innerHTML.trim();
    if (!text) return;
    el.innerHTML = `<span class="mask"><span class="mask-inner">${text}</span></span>`;
  }

  // Masked typography reveals for headlines and eyebrow text
  const maskSelectors = ['h1', 'h2', 'h3', '.eyebrow', '.lead'];
  maskSelectors.forEach((sel) => {
    gsap.utils.toArray(sel).forEach((el) => {
      wrapForMask(el);
      const inner = el.querySelector('.mask-inner');
      if (!inner) return;
      gsap.fromTo(
        inner,
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          delay: 0.05,
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        }
      );
    });
  });

  // Micro-interaction: subtle hover elevation for cards and buttons using GSAP for better compositing
  gsap.utils.toArray('.menu-card, .ingredient-card, .gallery__item').forEach((card) => {
    card.addEventListener('pointerenter', () => {
      gsap.to(card, { y: -6, boxShadow: '0 30px 70px rgba(0,0,0,0.45)', duration: 0.35, ease: 'power2.out' });
    });
    card.addEventListener('pointerleave', () => {
      gsap.to(card, { y: 0, boxShadow: '0 18px 40px rgba(0,0,0,0.28)', duration: 0.45, ease: 'power2.out' });
    });
  });

  // Cinematic hero: slow-scale image movement for a premium feel
  gsap.to('.media-frame img', {
    scale: 1.06,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top+=20%',
      scrub: 0.8,
    },
  });

  // Overlay fade (controlled via CSS variable) to add depth during scroll
  gsap.to('.media-frame', {
    '--overlay-opacity': 0.14,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top+=20%',
      scrub: 0.8,
    },
  });

  // Headline tracking (letter-spacing) subtle opening as the hero scrolls
  gsap.to(document.documentElement, {
    '--h1-tracking': '0.02em',
    ease: 'power1.out',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top 60%',
      end: 'top 10%',
      scrub: 0.7,
    },
  });

  // Slight pin of the media-frame for a short cinematic pause
  ScrollTrigger.create({
    trigger: '.hero',
    start: 'top top',
    end: '+=35%',
    pin: '.media-frame',
    pinSpacing: true,
    scrub: 0.6,
  });

  // Horizontal parallax for gallery items to add premium motion
  gsap.utils.toArray('.gallery__item').forEach((el, i) => {
    gsap.to(el, {
      xPercent: i % 2 === 0 ? 7 : -7,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.9,
      },
    });
  });
}

// Smooth in-page navigation (still works when reduced motion is set)
const navLinks = document.querySelectorAll('.main-nav a, .footer__links a');
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = targetId ? document.querySelector(targetId) : null;

    if (!target) return;

    event.preventDefault();
    // If user prefers reduced motion, jump; otherwise smooth scroll
    if (prefersReducedMotion) {
      target.scrollIntoView({ block: 'start' });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
