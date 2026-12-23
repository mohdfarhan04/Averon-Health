'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionSystem() {
  const [reduced, setReduced] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = reduced ? 'paused' : 'active';
    if (reduced) return;

    const targets = [...document.querySelectorAll('.head, .pcard, .aud, .quote-card, .stat, .feature-quote, .faq-grid, .contact, .demo-intro, .demo-calendar, .browser, .footer-top')];
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('motion-visible');
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.08 });
    targets.forEach((target) => {
      // Keep content already on screen visible when hydration completes.
      if (target.getBoundingClientRect().top < window.innerHeight * 0.95) return;
      target.classList.add('motion-reveal');
      const siblings = [...target.parentElement.children];
      target.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(target), 3) * 75}ms`);
      observer.observe(target);
    });

    const loops = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => target.classList.toggle('motion-in-view', isIntersecting));
    });
    document.querySelectorAll('.logo-marquee, .workflow-visual, .ambient-section').forEach((element) => loops.observe(element));
    const onVisibility = () => { root.dataset.pageHidden = String(document.hidden); };
    document.addEventListener('visibilitychange', onVisibility);
    onVisibility();

    let frame = 0;
    const updateScroll = () => {
      frame = 0;
      root.classList.toggle('page-scrolled', window.scrollY > 32);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateScroll); };
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const onPointerMove = (event) => {
      if (!finePointer.matches) return;
      const card = event.target.closest('.pcard');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      card.style.setProperty('--tilt-x', `${(0.5 - y) * 3}deg`);
      card.style.setProperty('--tilt-y', `${(x - 0.5) * 3}deg`);
      card.style.setProperty('--glow-x', `${x * 100}%`);
      card.style.setProperty('--glow-y', `${y * 100}%`);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('pointermove', onPointerMove, { passive: true });
    updateScroll();
    return () => {
      observer.disconnect();
      loops.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('pointermove', onPointerMove);
      targets.forEach((target) => {
        target.classList.remove('motion-reveal', 'motion-visible');
        target.style.removeProperty('--reveal-delay');
      });
    };
  }, [reduced, pathname]);

  return null;
}
