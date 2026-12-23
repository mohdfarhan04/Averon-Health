'use client';

import { useEffect, useRef } from 'react';

export default function HeroVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 620px)');
    let visible = false;

    const updatePlayback = () => {
      if (visible && !motion.matches) {
        // Keep the poster visible if autoplay is blocked.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const selectVideo = () => {
      video.poster = phone.matches ? '/averon-mobile.jpg' : '/averon-clear.webp';
      video.src = phone.matches ? '/averon-mobile.mp4' : '/averon-clear.mp4';
      updatePlayback();
    };
    selectVideo();
    phone.addEventListener('change', selectVideo);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    observer.observe(video);
    motion.addEventListener('change', updatePlayback);
    return () => {
      observer.disconnect();
      phone.removeEventListener('change', selectVideo);
      motion.removeEventListener('change', updatePlayback);
    };
  }, []);

  return (
    <video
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
  );
}
