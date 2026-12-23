'use client';

import { useRef, useState } from 'react';
import s from './about.module.css';

const company = 'https://www.linkedin.com/company/averon-healthcare-solutions/';
// Add name and portrait as approved profiles become available.
const team = [
  { role: 'CEO', title: 'Chief Executive Officer', focus: 'Leadership', linkedin: 'https://www.linkedin.com/in/syedhashim-credentialing/', text: 'Connecting the needs of independent practices with the support Averon provides.' },
  { role: 'CTO', title: 'Chief Technology Officer', focus: 'Technology', linkedin: 'https://www.linkedin.com/in/mdshahid1997/', text: 'Guiding the technology behind provider records, enrollment tracking and reminders.' },
  { role: 'Tech Engineer', title: 'Technology & Engineering', focus: 'Engineering', linkedin: 'https://www.linkedin.com/in/mohd-farhan2004/', text: 'Building tools that make it easier to see which files need attention and what comes next.' },
];

function Badge({ person }) {
  const [open, setOpen] = useState(false);
  const drag = useRef(null);
  const moved = useRef(false);
  const holder = useRef(null);

  function start(e) {
    moved.current = false;
    if (e.button !== 0 || !e.isPrimary || e.pointerType === 'touch' ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = e.clientX;
  }

  function move(e) {
    if (drag.current === null || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const dx = e.clientX - drag.current;
    if (Math.abs(dx) < 5 && !moved.current) return;
    moved.current = true;
    holder.current.style.setProperty('--pull', Math.max(-20, Math.min(20, -dx / 6)) + 'deg');
  }

  function release() {
    drag.current = null;
    const el = holder.current;
    const angle = parseFloat(el.style.getPropertyValue('--pull'));
    el.style.removeProperty('--pull');
    if (angle) el.animate([1, -.47, .21, -.08, 0].map(n => ({
      transform: 'rotate(calc(var(--rest) + ' + n * angle + 'deg))',
      easing: 'ease-in-out',
    })), 1050);
  }

  return <li className={s.slot}>
    <div className={s.holder} ref={holder}>
      <span className={s.strap} aria-hidden="true" />
      <div className={s.card} data-open={open}>
        <div className={s.front} aria-hidden={open}>
          <span className={s.emblem} aria-hidden="true" />
          <strong>{person.name || person.role}</strong>
          <span className={s.title}>{person.name ? person.role : person.title}</span>
          <div className={s.base}>
            <span className={s.brand}>Averon</span>
            <span className={s.action} aria-hidden="true">Flip badge ↻</span>
          </div>
        </div>
        <div className={s.back} aria-hidden={!open}>
          {person.portrait && <img src={person.portrait} alt="" className={s.portrait}/>}
          <small className="label">{person.focus}</small>
          <strong>{person.name || person.role}</strong>
          <p>{person.text}</p>
          <a href={person.linkedin || company} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}>
            {person.linkedin ? 'LinkedIn profile' : 'Averon on LinkedIn'} ↗
          </a>
          <span className={s.action} aria-hidden="true">Flip back ↻</span>
        </div>
        <button type="button" className={s.flip} aria-pressed={open}
          aria-label={(open ? 'Flip back' : 'Flip badge') + ' for ' + (person.name || person.role)}
          onPointerDown={start} onPointerMove={move} onLostPointerCapture={release}
          onClick={e => { if (!e.detail || !moved.current) setOpen(value => !value); }} />
      </div>
    </div>
  </li>;
}

export default function Team() {
  const rail = useRef(null);
  const [current, setCurrent] = useState(0);
  function slide(step) {
    rail.current.children[(current + step + team.length) % team.length]
      .scrollIntoView({ block: 'nearest', inline: 'center' });
  }
  return <div className={s.team} id="team">
    <ul ref={rail} className={s.rail} aria-label="Averon leadership" onScroll={e => {
      const el = e.currentTarget;
      const range = el.scrollWidth - el.clientWidth;
      if (range) setCurrent(Math.round(el.scrollLeft / range * (team.length - 1)));
    }}>
      {team.map(person => <Badge key={person.role} person={person}/>)}
    </ul>
    <div className={s.controls}>
      <button onClick={() => slide(-1)} aria-label="Previous badge">‹</button>
      <span aria-live="polite">{current + 1} / {team.length}</span>
      <button onClick={() => slide(1)} aria-label="Next badge">›</button>
    </div>
  </div>;
}
