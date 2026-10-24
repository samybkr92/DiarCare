'use client';
// components/motion/ScrollExperience.tsx — every scroll-driven animation on the landing page.
// Sections only carry data-* hooks; the motion lives here.
// The page scrolls natively (the browser keeps scrolling smooth even when the page is busy);
// the animations follow with a short catch-up, and only move layers, never resize them,
// so the big drawings are painted once instead of on every frame.
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// seconds an animation takes to catch up with the scroll position
const SCRUB = 0.5;

export function ScrollExperience() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // in-page links glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // ---- hero: pin the scene and pull its layers apart (every screen size)
      mm.add({ wide: '(min-width: 1024px)', narrow: '(max-width: 1023.98px)' }, (c) => {
        const wide = Boolean(c.conditions?.wide);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: wide ? '+=110%' : '+=90%', scrub: SCRUB, pin: true, anticipatePin: 1 },
        });
        tl.to('[data-layer="sky"]', { yPercent: -4, ease: 'none' }, 0)
          .to('[data-layer="hills"]', { yPercent: wide ? -9 : -6, ease: 'none' }, 0)
          .to('[data-layer="word"]', wide ? { yPercent: -24, ease: 'none' } : { y: -170, ease: 'none' }, 0)
          .to('[data-layer="house"]', { yPercent: wide ? 5 : 4, ease: 'none' }, 0)
          .to('[data-hero-copy]', { opacity: 0, y: -30, ease: 'none' }, 0);
      });

      // ---- intro: the sentence lights up word by word
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: '[data-intro]', start: 'top 75%', end: 'center 40%', scrub: SCRUB },
        }
      );

      // ---- giant words sliding in opposite directions
      gsap.utils.toArray<HTMLElement>('[data-marquee]').forEach((row) => {
        const left = row.dataset.marquee === 'left';
        gsap.fromTo(
          row,
          { xPercent: left ? 0 : -33 },
          {
            xPercent: left ? -33 : 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: SCRUB },
          }
        );
      });

      // ---- services: pin and travel sideways (every screen size); on phones and tablets the
      // scroll comes to rest with a card in the middle of the screen
      mm.add({ wide: '(min-width: 1024px)', narrow: '(max-width: 1023.98px)' }, (c) => {
        const track = document.querySelector<HTMLElement>('[data-hscroll-track]');
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const steps = track.children.length - 1;
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hscroll]',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: SCRUB,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            snap: c.conditions?.narrow && steps > 0 ? { snapTo: 1 / steps, inertia: false, duration: { min: 0.2, max: 0.5 }, delay: 0.08, ease: 'power1.inOut' } : undefined,
          },
        });
        gsap.to('[data-hscroll-progress]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hscroll]', start: 'top top', end: () => `+=${distance()}`, scrub: SCRUB },
        });
      });

      // ---- wilayas: each card steps back into the shade as the next slides over it (every screen size)
      mm.add('all', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const trigger = { trigger: next, start: 'top bottom', end: 'top 20%', scrub: SCRUB };
          gsap.to(card, { y: -36, ease: 'none', scrollTrigger: trigger });
          gsap.to(card.querySelector('[data-stack-shade]'), { opacity: 0.55, ease: 'none', scrollTrigger: trigger });
        });
      });

      // ---- process: the line draws, steps light up as it reaches them
      gsap.to('[data-process-line]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: SCRUB },
      });
      gsap.to('[data-process-vline]', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: SCRUB },
      });
      // (only the words fade, not their dark backing, so the line never shows through the text)
      const steps = gsap.utils.toArray<HTMLElement>('[data-step]');
      const stepsTl = gsap.timeline({ scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: SCRUB } });
      steps.forEach((step, i) => {
        stepsTl
          .from(step, { y: 30, duration: 0.5, ease: 'none' }, i * 0.25)
          .from(step.querySelectorAll('[data-step-fade]'), { opacity: 0.25, duration: 0.5, ease: 'none' }, i * 0.25);
      });

      // ---- blocks that rise into place
      ScrollTrigger.batch('[data-rise]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.12 }),
      });

      // ---- slow parallax on illustrations
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: SCRUB } }
        );
      });
    });

    return () => {
      ctx.revert();
      mm.revert();
      document.removeEventListener('click', onClick);
    };
  }, []);

  return null;
}
