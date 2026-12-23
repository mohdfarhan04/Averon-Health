'use client';

import { useEffect, useRef, useState } from 'react';
import { lanes, timelines } from '../data/enrollmentTimelines';

const weeks = 6;
const daysPerWeek = 5;
const stepDuration = 3400;
const x = step => 100 * (step.day - 0.5) / (weeks * daysPerWeek);
const y = step => 100 * lanes.indexOf(step.type) / (lanes.length - 1);

// Keep the path tangent to each lane as it enters and leaves a milestone.
function trace(steps) {
  return steps.map((step, index) => {
    if (!index) return 'M ' + x(step) + ' ' + y(step);
    const prev = steps[index - 1];
    const bend = (x(step) - x(prev)) * 0.48;
    return ['C', x(prev) + bend, y(prev), x(step) - bend, y(step), x(step), y(step)].join(' ');
  }).join(' ');
}

const shapes = {
  Signal: <path d="M10 1.5 18.5 10 10 18.5 1.5 10Z" />,
  Decision: <rect x="3" y="3" width="14" height="14" rx="1.5" />,
  Task: <circle cx="10" cy="10" r="7.5" />,
  Interaction: <path d="M10 2 18.5 17H1.5Z" />,
};

function Chart({ steps, index, select }) {
  const cursor = x(steps[index]) + '%';
  return (
    <div className="case-chart" style={{ '--cursor': cursor }}>
      <div className="case-weeks" aria-hidden="true">
        {Array.from({ length: weeks }, (_, i) => (
          <span key={i}><span>Week </span>{i + 1}</span>
        ))}
      </div>
      <div className="case-plot" role="group" aria-label="Choose a milestone">
        {lanes.map((type, i) => (
          <div className="case-lane" key={type} style={{ top: 100 * i / (lanes.length - 1) + '%' }}>
            <span>{type}</span>
          </div>
        ))}
        <svg className="case-curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d={trace(steps)} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="case-cursor" aria-hidden="true" />
        {steps.map((step, i) => (
          <button key={step.day} type="button" className="case-point"
            style={{ left: x(step) + '%', top: y(step) + '%' }}
            data-past={i < index} aria-pressed={i === index}
            aria-label={`Step ${i + 1}, ${step.type}, ${step.title}`}
            title={step.title} onClick={() => select(i)}>
            <svg viewBox="0 0 20 20" aria-hidden="true">{shapes[step.type]}</svg>
          </button>
        ))}
      </div>
    </div>
  );
}

function Controls({ playing, toggle, move }) {
  return (
    <div className="case-controls" role="group" aria-label="Timeline playback">
      <button type="button" aria-label="Previous step" onClick={() => move(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" aria-label={playing ? 'Pause' : 'Play'} onClick={toggle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {playing ? <path d="M6 4h4v16H6zM14 4h4v16h-4z" /> : <path d="M6 3l14 9-14 9z" />}
        </svg>
      </button>
      <button type="button" aria-label="Next step" onClick={() => move(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
    </div>
  );
}

export default function PortalPreview() {
  const root = useRef(null);
  const [selected, setSelected] = useState(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const { goal, steps } = timelines[selected];
  const step = steps[index];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPlaying(!motion.matches);
    updateMotion();
    let onScreen = false;
    const updateVisibility = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.intersectionRatio >= 0.25;
      updateVisibility();
    }, { threshold: 0.25 });
    observer.observe(root.current);
    motion.addEventListener('change', updateMotion);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || !playing) return;
    const timer = setInterval(() => setIndex(i => (i + 1) % steps.length), stepDuration);
    return () => clearInterval(timer);
  }, [visible, playing, steps]);

  function selectStep(next) {
    setPlaying(false);
    setIndex((next + steps.length) % steps.length);
  }

  return (
    <div id="portal" ref={root} className="case-timeline">
      <div className="case-options" role="group" aria-label="Enrollment examples">
        {timelines.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={selected === i}
            onClick={() => { setSelected(i); setIndex(0); }}>
            {name}
          </button>
        ))}
      </div>
      <div className="case-body">
        <div className="case-main">
          <div className="case-toolbar">
            <p><span>Goal:</span> {goal}</p>
            <Controls playing={playing} toggle={() => setPlaying(!playing)} move={delta => selectStep(index + delta)} />
          </div>
          <Chart key={selected} steps={steps} index={index} select={selectStep} />
        </div>
        <div className="case-card" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <div className="case-event" key={selected + '-' + index}>
            <div className="case-type"><span>{step.type}</span><strong>{step.time}</strong></div>
            <span className="case-week">Week {Math.ceil(step.day / daysPerWeek)}</span>
            <h3>{step.title}</h3>
            <div className="case-source"><span>Source</span>{step.source}</div>
            <p>{step.note}</p>
          </div>
          <small>Step {index + 1} of {steps.length}</small>
        </div>
      </div>
    </div>
  );
}
