import s from './about.module.css';

function Tick({ x, y }) {
  return <g transform={`translate(${x} ${y})`}>
    <circle r="23" fill="#1a56db"/>
    <path className={s.tick} d="M-10 0l7 7L11 -8" stroke="white" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </g>;
}

function File() {
  return <>
    <path fill="#10366e" d="M65 158V49Q65 40 76 40H125L143 57H242Q252 57 252 68V158Z"/>
    <g className={s.paper}>
      <rect x="91" y="29" width="140" height="129" rx="9" fill="white"/>
      <circle cx="118" cy="55" r="12" fill="#89b4fa"/>
      <path d="M142 55H205M108 82H205M108 99H181" stroke="#b5cff5" strokeWidth="7" strokeLinecap="round"/>
    </g>
    <path fill="#2864df" d="M65 151L52 104Q49 94 62 94H252L267 151Q270 164 257 164H82Q69 164 65 151"/>
    <path stroke="#fff" d="M85 117H123" strokeWidth="6" strokeLinecap="round"/>
    <Tick x={240} y={85}/>
  </>;
}

function Reply() {
  return <>
    <path d="M20 119Q37 25 147 63T302 58" stroke="#8aaee6" strokeWidth="2" strokeDasharray="5 6" fill="none"/>
    <path fill="#123975" d="M78 77L152 26Q160 21 168 26L242 77V161H78Z"/>
    <g className={s.paper}>
      <rect x="98" y="40" width="124" height="100" rx="8" fill="white"/>
      <path d="M120 65H180M120 82H195" stroke="#94bbf5" strokeWidth="7" strokeLinecap="round"/>
    </g>
    <path fill="#5286eb" d="M78 76L160 124 242 76V154Q242 164 232 164H88Q78 164 78 154Z"/>
    <path fill="#245ad0" d="M80 161L151 110Q160 103 169 110L240 161Q237 164 231 164H89Q83 164 80 161"/>
    <Tick x={224} y={53}/>
  </>;
}

function Calendar() {
  return <>
    <rect x="77" y="36" width="166" height="128" rx="13" fill="white"/>
    <path fill="#163b77" d="M77 72V48Q77 36 89 36H231Q243 36 243 48V72Z"/>
    <path d="M115 25V48M204 25V48" stroke="#6194ec" strokeWidth="9" strokeLinecap="round"/>
    <g className={s.paper}>{Array.from({ length: 15 }, (_, i) =>
      <rect key={i} x={97 + i % 5 * 28} y={85 + Math.floor(i / 5) * 23} width="15" height="13" rx="3" fill="#bed6fb"/>
    )}</g>
    <Tick x={189} y={116}/>
  </>;
}

const scenes = [[File, 'Provider file assembled'], [Reply, 'Payer response received'], [Calendar, 'Renewal scheduled']];

export default function Inside() {
  return <section>
    <span className="label">Behind the scenes</span>
    <h2>Inside Averon</h2>
    <div className={s.scenes}>
      {scenes.map(([Scene, caption]) => <figure key={caption}>
        <svg viewBox="0 0 320 200" aria-hidden="true"><Scene/></svg>
        <figcaption>{caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}

