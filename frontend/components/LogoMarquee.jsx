'use client';

import { useState } from 'react';

export default function LogoMarquee({ children }) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="marquee-wrap">
    <div className="logo-marquee" data-paused={paused}>
      <div className="logo-marquee-track">
        <div className="logo-row">{children}</div>
        <div className="logo-row logo-row-copy" aria-hidden="true">{children}</div>
      </div>
    </div>
    <button className="marquee-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'Resume animation' : 'Pause animation'}</button>
    </div>
  );
}
