'use client';
// components/motion/ScrollExperience.tsx — smooth scrolling and every scroll-driven
// animation on the landing page. Sections only carry data-* hooks; the motion lives here.
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ScrollExperience() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    // smooth scroll, kept in step with ScrollTrigger
    // lerp: how much of the remaining distance is covered each frame; higher feels tighter
    const lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // in-page links glide instead of jumping
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -20 });
    };
    document.addEventListener('click', onClick);

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // ---- hero: pin the scene and pull its layers apart (every screen size)
      mm.add({ wide: '(min-width: 1024px)', narrow: '(max-width: 1023.98px)' }, (c) => {
        const wide = Boolean(c.conditions?.wide);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: wide ? '+=110%' : '+=90%', scrub: true, pin: true, anticipatePin: 1 },
        });
        tl.to('[data-layer="sky"]', { yPercent: -4, ease: 'none' }, 0)
          .to('[data-layer="hills"]', { yPercent: wide ? -9 : -6, ease: 'none' }, 0)
          .to('[data-layer="word"]', wide ? { yPercent: -22, scale: 1.05, ease: 'none' } : { y: -180, scale: 1.08, ease: 'none' }, 0)
          .to('[data-layer="house"]', { scale: wide ? 1.08 : 1.12, yPercent: 2, ease: 'none' }, 0)
          .to('[data-hero-copy]', { opacity: 0, y: -30, ease: 'none' }, 0)
          .to('[data-float]', { y: (i) => [-160, -240, -120][i] ?? -160, opacity: 0, ease: 'none', stagger: 0.04 }, 0);
      });

      // ---- intro: the sentence lights up word by word
      gsap.fromTo(
        '[data-word]',
        { opacity: 0.14 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.05,
          scrollTrigger: { trigger: '[data-intro]', start: 'top 75%', end: 'center 40%', scrub: true },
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
            scrollTrigger: { trigger: row, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });

      // ---- services: pin and travel sideways (every screen size)
      mm.add('all', () => {
        const track = document.querySelector<HTMLElement>('[data-hscroll-track]');
        if (!track) return;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-hscroll]',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.to('[data-hscroll-progress]', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-hscroll]', start: 'top top', end: () => `+=${distance()}`, scrub: true },
        });
      });

      // ---- wilayas: each card shrinks back as the next slides over it (every screen size)
      mm.add('all', () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
        cards.forEach((card, i) => {
          const next = cards[i + 1];
          if (!next) return;
          const trigger = { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true };
          gsap.to(card, { scale: 0.93, ease: 'none', scrollTrigger: trigger });
          gsap.to(card.querySelector('[data-stack-shade]'), { opacity: 0.45, ease: 'none', scrollTrigger: trigger });
        });
      });

      // ---- process: the line draws, steps light up as it reaches them
      gsap.to('[data-process-line]', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: true },
      });
      gsap.to('[data-process-vline]', {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: true },
      });
      gsap.from('[data-step]', {
        opacity: 0.25,
        y: 30,
        stagger: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 70%', scrub: true },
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
          { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }
        );
      });
    });

    return () => {
      ctx.revert();
      mm.revert();
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
