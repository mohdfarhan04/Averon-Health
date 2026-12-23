'use client';

import { useState } from 'react';
import { services, specialties, contact } from '../data/siteContent';

export default function Assessment() {
  const [status, setStatus] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = new FormData(event.currentTarget);
    const data = Object.fromEntries(form);
    // The contact service stores practice type alongside the practice name.
    data.practice = [data.practiceName.trim(), data.practiceType].filter(Boolean).join(' / ');
    setStatus('sending');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (response.status === 400) return setStatus('invalid');
      if (response.status === 429) return setStatus('busy');
      const result = await response.json();
      setStatus(response.ok && result.success === true ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  }


  return (
    <>
      <section className={'section tint'} id={'assessment'}>
        <div className={'container contact'}>
          <div>
            <span className={'label'}>Free assessment</span>
            <h2>Get a free credentialing assessment</h2>
            <p className={'lead'}>
              Tell us about your practice. A credentialing specialist reviews
              your credentialing and enrollment needs.
            </p>
            <a className="link" href="#book-a-call">Prefer to talk? Book a call</a>
            <p className={'get-title'}>Start with a conversation about</p>
            <ol className={'get-list'}>
              <li>
                <span className={'n'}>01</span>An audit of your CAQH, NPI and
                PECOS profiles
              </li>
              <li>
                <span className={'n'}>02</span>A payer-by-payer enrollment gap
                report
              </li>
              <li>
                <span className={'n'}>03</span>An estimate of revenue at risk
                from delays
              </li>
              <li>
                <span className={'n'}>04</span>A tailored service plan with no
                obligation
              </li>
            </ol>
            <div className={'contact-info'}>
              <div>
                <small>Email</small>
                <b><a href={`mailto:${contact.email}`}>{contact.email}</a></b>
              </div>
              <div>
                <small>Phone</small>
                <b><a href={contact.phoneHref}>{contact.phone}</a></b>
              </div>
              <div>
                <small>Hours</small>
                <b>{contact.hours}</b>
              </div>
              <div>
                <small>Serving</small>
                <b>Providers across the United States</b>
              </div>
            </div>
          </div>
          <form
            onSubmit={submit}
            className={'form-card'}
            id={'assess-form'}
          >
            <h3>Request your assessment</h3>
            <p>Use business details only. Please leave out patient information.</p>
            {status === 'sent' ? (
              <p role="status">We received your request. Our team will follow up by email.</p>
            ) : <>

            <div className={'form-grid'}>
              <div className={'field'}>
                <label htmlFor={'fn'}>First name</label>
                <input
                  id={'fn'}
                  name="firstName" autoComplete="given-name" maxLength={100} pattern=".*\S.*"
                  placeholder={'Chris'}
                  required
                />
              </div>
              <div className={'field'}>
                <label htmlFor={'ln'}>Last name</label>
                <input id={'ln'} name="lastName" autoComplete="family-name" maxLength={100} placeholder={'Farhan'} />
              </div>
              <div className={'field'}>
                <label htmlFor={'em'}>Work email</label>
                <input
                  id={'em'}
                  name="email" autoComplete="email" maxLength={254}
                  type={'email'}
                  placeholder={'chris@yourpractice.com'}
                  required
                />
              </div>
              <div className={'field'}>
                <label htmlFor={'tel'}>Phone</label>
                <input
                  id={'tel'}
                  name="phone" autoComplete="tel" maxLength={32}
                  type={'tel'}
                  placeholder={'(555) 000-0000'}
                />
              </div>
              <div className={'field'}>
                <label htmlFor={'pt'}>Practice type</label>
                <select id={'pt'} name="practiceType">
                  <option value="">Select type</option>
                  <option>Individual practitioner</option>
                  <option>Group practice</option>
                  <option>Hospital or health system</option>
                  <option>Clinic or outpatient center</option>
                  <option>Behavioral health practice</option>
                  <option>Allied health practice</option>
                  <option>Telehealth practice</option>
                  <option>Other</option>
                </select>
              </div>
              <div className={'field'}>
                <label htmlFor={'ps'}>Practice size</label>
                <select id={'ps'} name="size">
                  <option value="">Select size</option>
                  <option>Solo provider</option>
                  <option>2 to 5 providers</option>
                  <option>6 to 15 providers</option>
                  <option>16 to 50 providers</option>
                  <option>50+ providers</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="practice-name">Practice name</label>
                <input id="practice-name" name="practiceName" list="practice-options"
                  placeholder="Select or enter your practice name" maxLength={160} required pattern=".*\S.*" />
                <datalist id="practice-options">
                  {specialties.flatMap(group => group.items).map(item => (
                    <option key={item} value={item} />
                  ))}
                  <option value="Multispecialty practice" />
                  <option value="Community health center" />
                  <option value="Hospital or health system" />
                  <option value="Telehealth practice" />
                </datalist>
              </div>
              <div className={'field'}>
                <label htmlFor={'sp'}>Specialty</label>
                <select id={'sp'} name="specialty"><option value="">Select specialty</option>{specialties.map(group => <optgroup label={group.title} key={group.slug}>{group.items.map(item => <option key={item}>{item}</option>)}</optgroup>)}<option>Other</option></select>
              </div>
              <div className={'field'}>
                <label htmlFor={'sv'}>Service</label>
                <select id={'sv'} name="service" required><option value="">Select service</option>{services.map(service => <option key={service.slug}>{service.title}</option>)}<option>Monitoring and renewals</option><option>Not sure yet</option></select>
              </div>
              <div className={'field full'}>
                <label htmlFor={'msg'}>Anything we should know?</label>
                <textarea
                  id={'msg'}
                  name="message" maxLength={500}
                  placeholder={
                    'e.g. Onboarding 3 new NPs in Texas next quarter'
                  }
                ></textarea>
              </div>
            </div>
            <button disabled={status === 'sending'} type={'submit'} className={'btn btn-primary'}>
              {status === 'sending' ? 'Sending...' : 'Request assessment'}
              <svg className={'i'}>
                <use href={'#i-arrow'}></use>
              </svg>
            </button>
            {status === 'busy' && <p role="alert">Too many requests. Please try again in a minute.</p>}
            {status === 'invalid' && <p role="alert">Please check your email and phone number. Include at least 10 digits if you provide a phone number.</p>}
            {status === 'error' && <p role="alert">We could not confirm your request. Please retry or email <a href={'mailto:' + contact.email}>{contact.email}</a>.</p>}
            </>}
          </form>
        </div>
      </section>
    </>
  );
}
