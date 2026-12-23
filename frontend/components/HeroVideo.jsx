'use client';

import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 620px)');
    const connection = navigator.connection;
    let ready = document.readyState === 'complete';
    let visible = false;

    const updatePlayback = () => {
      const constrained = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
      if (ready && visible && !motion.matches && !constrained) {
        if (!video.hasAttribute('src')) {
          video.src = phone.matches ? '/averon-mobile.mp4' : '/averon-clear.mp4';
        }
        // Keep the poster visible if autoplay is blocked.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const onLoad = () => {
      ready = true;
      updatePlayback();
    };
    const selectVideo = () => {
      delete video.dataset.playing;
      video.removeAttribute('src');
      video.load();
      updatePlayback();
    };
    window.addEventListener('load', onLoad);
    connection?.addEventListener('change', updatePlayback);
    phone.addEventListener('change', selectVideo);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    motion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      window.removeEventListener('load', onLoad);
      connection?.removeEventListener('change', updatePlayback);
      phone.removeEventListener('change', selectVideo);
      motion.removeEventListener('change', updatePlayback);
    };
  }, []);

  return (
    <div className="hero-media">
      <video
        onPlaying={event => { event.currentTarget.dataset.playing = 'true'; }}
        onError={event => { delete event.currentTarget.dataset.playing; }}
        ref={ref}
        className="hero-video"
        aria-label="Averon Healthcare overview"
        width="1920"
        height="912"
        preload="none"
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
      />
      <picture>
        <source media="(max-width: 620px)" srcSet="/preview-mobile.webp" />
        <img src="/preview-desktop.webp" alt="" fetchPriority="high" />
      </picture>
    </div>
  );
}
