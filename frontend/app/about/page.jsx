import Link from 'next/link';
import PageShell from '../../components/PageShell';
import { contact } from '../../data/siteContent';
import Team from './Team';
import Inside from './Inside';
import s from './about.module.css';

export const metadata = { alternates: { canonical: '/about' },
  title: 'About Us | Averon Healthcare Solutions',
  description: 'Meet the team behind Averon Healthcare Solutions and explore our work in credentialing, enrollment and billing.',
};

const journey = [
  ['The question', 'When can a new provider start seeing patients in network?'],
  ['The challenge', 'Each payer has its own requirements. A missing document can delay the answer.'],
  ['Averon today', 'We help independent practices and growing groups across the US manage enrollment, billing and renewals.'],
];

const questions = [
  ['Who will handle my file?', 'A credentialing specialist reviews your provider records, requests missing documents and follows up with each payer.'],
  ['How can I check my application status?', 'Ask your specialist which payers have responded, what is still pending and when the next follow-up is due.'],
  ['What should I share before our first call?', 'Your practice name, specialty and the payers you want to join are enough for a first conversation. Please leave patient details and sensitive documents out of the contact form.'],
  ['Who can I reach with a concern?', <>Email <a href={'mailto:' + contact.email}>{contact.email}</a> or call <a href={contact.phoneHref}>{contact.phone}</a>. Our hours are {contact.hours}.</>],
];

export default function AboutPage() {
  return <PageShell intro={
    <header className={s.hero}>
      <div className="container">
        <span className="label">About Averon</span>
        <h1>Meet the people behind Averon</h1>
        <p className="lead">We help US practices manage credentialing, payer enrollment and billing.</p>
      </div>
      <Team />
    </header>
  }>
    <div className={`container ${s.body}`}>
      <section className={s.note}>
        <div><span className="label">A note from the team</span><h2>Why we started Averon</h2></div>
        <div>
          <p>When a clinician joins your practice, you want to welcome them and plan their first appointments. Chasing down a missing form or a payer’s effective date can take hours out of that day.</p>
          <p>We started Averon to take that follow-up off your desk and give you a clear answer about what comes next.</p>
          <em>The Averon team</em>
        </div>
      </section>
      <Inside />
      <section className={s.journey}>
        <div><span className="label">Our journey</span><h2>How we got here</h2></div>
        <ol className={s.timeline}>{journey.map(([title, copy], index) =>
          <li key={title}>
            <div>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3><p>{copy}</p>
            </div>
          </li>
        )}</ol>
      </section>
      <section className={s.faq}>
        <span className="label">Our commitment</span><h2>Questions from practices</h2>
        {questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </div>
    <section className={s.call}>
      <h2>Let’s talk about your practice</h2>
      <Link href="/contact#book-a-call" className="btn">Book a call ↗</Link>
    </section>
  </PageShell>;
}
