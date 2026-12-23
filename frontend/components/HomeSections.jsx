import Link from 'next/link';
import BrandLogo from './BrandLogo';

function Arrow() {
  return <svg className="i" aria-hidden="true"><use href="#i-arrow" /></svg>;
}

function DotIcon({ pattern }) {
  const patterns = {
    person: ['01110', '01110', '00100', '01110', '11111'],
    doc: ['11110', '11110', '11111', '11111', '11111'],
    bars: ['00001', '00001', '00101', '00101', '10101'],
    clock: ['01110', '11011', '10101', '11011', '01110'],
  };
  return <span data-dots={pattern}><svg viewBox="0 0 30 30" width="30" height="30" aria-hidden="true">{patterns[pattern].flatMap((row, y) => [...row].map((dot, x) => <circle key={`${x}-${y}`} cx={3 + x * 6} cy={3 + y * 6} r={dot === '1' ? 2.1 : 1.3} fill={dot === '1' ? '#1A56DB' : '#C7D2E3'} />))}</svg></span>;
}

function ServiceCard({ title, pattern, description, href, children }) {
  return <Link href={href} className="pcard">
    <div className="pcard-head"><div className="ptitle"><DotIcon pattern={pattern} /><h3>{title}</h3></div><span className="round"><Arrow /></span></div>
    <p>{description}</p>{children}
  </Link>;
}

export function HomeServices() {
  return <section className="section" id="services"><div className="container">
    <div className="head center"><span className="label">Services</span><h2>Everything between a new hire and ready to start</h2><p>We use one provider record for credentialing, payer enrollment, contracting and renewal monitoring.</p></div>
    <div className="platform">
      <ServiceCard title="Credentialing" pattern="person" href="/services#medical-credentialing" description="CAQH, NPI, PECOS and license records, prepared once and reused for every payer.">
        <div className="ui edge"><div className="ui-crumb">Providers &nbsp;›&nbsp; <b>Dr. Priya Raman</b></div><div className="ui-profile"><div className="ui-initials">PR</div><div><span className="ui-name">Dr. Priya Raman, MD</span><small>NPI 1487220196 · Internal medicine</small><div className="ui-flags"><span>CAQH attested</span><span>Board certified</span></div></div></div><div className="ui-tabs"><span>Overview</span><span className="on">Licenses</span><span>Payers</span><span>Documents</span></div>
          {[['TX medical license', 'Exp. 08/2027', 'Verified', 'done'], ['DEA registration', 'Exp. 11/2026', 'Verified', 'done'], ['Malpractice COI', 'Exp. 01/2027', 'Renewing', 'review']].map(([name, date, status, style]) => <div className="ui-row" key={name}><span>{name}</span><small>{date}</small><em className={`st st-${style}`}>{status}</em></div>)}
        </div>
      </ServiceCard>
      <ServiceCard title="Payer enrollment" pattern="doc" href="/services#provider-enrollment" description="Medicare, Medicaid and 60+ commercial plans. We submit, follow up weekly and log every effective date.">
        <div className="ui inset"><div className="ui-top"><h4>Applications</h4><span className="ui-pill on">In review 4</span><span className="ui-pill">Submitted 6</span><span className="ui-pill">Approved 31</span></div><table className="ui-table"><thead><tr><th>Payer</th><th>Provider</th><th>Submitted</th><th>Status</th><th className="num">Days</th></tr></thead><tbody>
          {[['BCBS of Texas', 'Dr. Raman', '01/12/26', 'In review', '32'], ['Cigna', 'Dr. Alvarez', '01/20/26', 'In review', '24'], ['Aetna', 'J. Lee, LCSW', '01/28/26', 'In review', '16'], ['Texas Medicaid', 'E. Park, NP', '02/03/26', 'Submitted', '9'], ['Humana', 'D. Okafor, PT', '02/05/26', 'Submitted', '7']].map(([payer, provider, date, status, days], index) => <tr key={payer} className={index === 4 ? 'fade' : undefined}><td>{payer}</td><td>{provider}</td><td>{date}</td><td>{index === 4 ? status : <em className={`st st-${status === 'In review' ? 'review' : 'sub'}`}>{status}</em>}</td><td className="num">{days}</td></tr>)}
        </tbody></table></div>
      </ServiceCard>
      <ServiceCard title="Payer contracting" pattern="bars" href="/services#payer-contracting" description="We review payer agreements, negotiate fee schedules and track renewal dates for your practice.">
        <div className="ui inset contract-preview">
          <div className="ui-top"><h4>Contracts</h4><span className="ui-pill on">All 5</span><span className="ui-pill">Active 2</span><span className="ui-pill">In review 3</span></div>
          <div className="ui-sum">
            <div><b>5</b><small>Payers</small></div>
            <div><b>3</b><small>Fee reviews</small></div>
            <div><b>Apr 12</b><small>Next renewal</small></div>
          </div>
          <table className="ui-table" aria-label="Example payer agreements">
            <thead><tr><th>Payer</th><th>Status</th><th>Plan</th><th className="num">Renewal</th></tr></thead>
            <tbody>
              {[
                ['Aetna', 'PPO', 'In review', 'Apr 12'],
                ['BCBS', 'HMO', 'In review', 'May 06'],
                ['Cigna', 'PPO', 'In review', 'Jun 18'],
                ['UHC', 'EPO', 'Active', 'Sep 01'],
                ['Humana', 'HMO', 'Active', 'Nov 15'],
              ].map(([payer, plan, status, renewal]) => (
                <tr key={payer}>
                  <td>{payer}</td>
                  <td><em className={status === 'Active' ? 'st st-done' : 'st st-review'}>{status}</em></td>
                  <td>{plan}</td>
                  <td className="num">{renewal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ServiceCard>
      <ServiceCard title="Monitoring" pattern="clock" href="/#assessment" description="Licenses, DEA, board certifications and CAQH attestations, renewed before anything lapses.">
        <div className="ui edge"><div className="ui-top"><h4>Expiring in the next 90 days</h4></div>{[['Mar', '28', 'DEA registration', 'Dr. S. Chen', 'Renewal filed', 'done'], ['Apr', '02', 'CAQH attestation', 'Dr. M. Alvarez', 'In progress', 'review'], ['Apr', '15', 'Medical license', 'E. Park, NP', 'Renewal filed', 'done']].map(([month, day, title, name, status, style]) => <div className="exp" key={title}><div className="date"><small>{month}</small><b>{day}</b></div><div className="exp-body"><b>{title}</b><small>{name}</small></div><em className={`st st-${style}`}>{status}</em></div>)}</div>
      </ServiceCard>
    </div>
    <div className="service-home-actions"><Link href="/services" className="link">Explore all services <Arrow /></Link><Link href="#assessment" className="btn btn-primary btn-sm">Get a free assessment</Link></div>
  </div></section>;
}

export function HomeWhoWeHelp() {
  const groups = [
    { title: 'Medical providers', image: '/medical-providers.webp', description: 'Physicians, NPs and PAs joining a group, opening a practice or adding payers.', items: ['Family medicine', 'Internal medicine', 'Pediatrics', 'Cardiology', 'Neurology', 'General surgery'], link: 'Medical credentialing', href: '/specialities#medical-specialties' },
    { title: 'Behavioral health', image: '/behavioral-health.webp', description: 'Therapists and group practices working through carve-outs and Medicaid panels.', items: ['Psychiatry', 'Psychology', 'LCSW', 'LPC', 'Substance use', 'Group therapy'], link: 'Behavioral health', href: '/specialities#mental-behavioral-health' },
    { title: 'Ancillary and allied', image: '/ancillary-and-allied.webp', description: 'Rehab, imaging and advanced-practice providers with payer-specific enrollment rules.', items: ['Physical therapy', 'Occupational therapy', 'Speech-language', 'Radiology', 'CRNA', 'Podiatry'], link: 'Ancillary services', href: '/specialities#ancillary-other-specialties' },
  ];
  return <section className="section" id="who"><div className="container"><div className="head"><span className="label">Who we help</span><h2>Specialties we credential</h2><p>More than 30 specialties across medical, behavioral health and allied care, from solo clinicians to 200-provider groups.</p></div><div className="audience">{groups.map(group => <article className="aud" key={group.title}><div className="aud-poster">
        <BrandLogo />
        <h3>{group.title}</h3>
        <p>{group.description}</p>
        <img className="aud-img" src={group.image} width="490" height="754" alt="" loading="lazy" />
      </div><ul className="spec">{group.items.map(item => <li key={item}>{item}</li>)}</ul><Link href={group.href} className="link">{group.link} <Arrow /></Link></article>)}</div></div></section>;
}

export function HomeFaq() {
  const questions = [
    ['How long does credentialing take?', 'Most commercial payers approve within 30 to 60 days of a complete submission, and Medicare usually takes 2 to 6 weeks.'],
    ['Do you work with solo providers?', 'Yes. About a third of our clients are solo clinicians. We also work with groups and health systems of 200+ providers.'],
    ['Can you take over applications already in progress?', 'Yes. We review what has been submitted, correct any errors and take over payer follow-up, usually within the first week.'],
    ['What do you need from us to start?', 'A provider roster and access to your CAQH profiles. Everything else (licenses, malpractice, DEA, W-9) goes through one secure checklist.'],
    ['How is pricing structured?', 'Credentialing is a fixed fee per payer application, monitoring is a flat monthly fee per provider, and billing is a percentage of collections. You get a written quote after the assessment.'],
    ['How is our data protected?', 'We are HIPAA-compliant, sign a BAA with every client, and keep documents in an encrypted portal with role-based access.'],
  ];
  return <section className="section" id="faq"><div className="container faq-grid"><div className="aside"><span className="label">FAQ</span><h2 style={{ marginTop: 16 }}>Common questions</h2><p>Anything else? A credentialing specialist can answer it on a short call.</p><Link href="#book-a-call" className="btn btn-ghost">Talk to a specialist</Link></div><div>{questions.map(([question, answer], index) => <details key={question} open={index === 0}><summary>{question}<span className="plus" /></summary><p>{answer}</p></details>)}</div></div></section>;
}
