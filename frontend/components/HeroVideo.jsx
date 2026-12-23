'use client';

import { useEffect, useRef } from 'react';

// Run as soon as the HTML arrives, before the React bundle or window.load.
// Native source selection downloads just the matching rendition.
const startHero = `
  (() => {
    const video = document.currentScript.parentElement.querySelector('video');
    const network = navigator.connection;
    if (!video || matchMedia('(prefers-reduced-motion: reduce)').matches ||
        network?.saveData || ['slow-2g', '2g', '3g'].includes(network?.effectiveType)) return;
    video.muted = true;
    const reveal = () => {
      if (!video.paused && video.readyState >= 2) video.dataset.playing = 'true';
    };
    if (video.requestVideoFrameCallback) video.requestVideoFrameCallback(reveal);
    else video.addEventListener('playing', reveal, { once: true });
    video.play().catch(() => {});
  })();
`;

export default function HeroVideo() {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phone = window.matchMedia('(max-width: 620px)');
    const connection = navigator.connection;
    let visible = false;
    let frame;

    const showFrame = () => {
      if (video.readyState >= video.HAVE_CURRENT_DATA && !video.paused) {
        video.dataset.playing = 'true';
      }
    };
    const watchFrame = () => {
      if (video.requestVideoFrameCallback) {
        if (frame !== undefined) video.cancelVideoFrameCallback(frame);
        frame = video.requestVideoFrameCallback(showFrame);
      } else {
        showFrame();
      }
    };
    video.addEventListener('playing', watchFrame);
    if (!video.paused) watchFrame();

    const updatePlayback = () => {
      const constrained = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
      if (visible && !motion.matches && !constrained) {
        // Keep the poster visible if autoplay is blocked.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const selectVideo = () => {
      delete video.dataset.playing;
      video.load();
      updatePlayback();
    };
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
      video.removeEventListener('playing', watchFrame);
      if (frame !== undefined) video.cancelVideoFrameCallback(frame);
      connection?.removeEventListener('change', updatePlayback);
      phone.removeEventListener('change', selectVideo);
      motion.removeEventListener('change', updatePlayback);
    };
  }, []);

  return (
    <div className="hero-media">
      <video
        suppressHydrationWarning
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
      >
        <source media="(max-width: 620px)" src="/averon-mobile.mp4" type="video/mp4" />
        <source src="/averon-clear.mp4" type="video/mp4" />
      </video>
      <picture>
        <source media="(max-width: 620px)" srcSet="/preview-mobile.webp" />
        <img src="/preview-desktop.webp" alt="" fetchPriority="high" />
      </picture>
      <script dangerouslySetInnerHTML={{ __html: startHero }} />
    </div>
  );
}
