import HeroVideo from './HeroVideo';
import LogoMarquee from './LogoMarquee';
import Link from 'next/link';
import { ecosystem } from '../data/siteContent';

export default function Hero() {
  return (
    <>
      <header className={'hero'}>
        <div className={'container hero-grid'}>
          <div>
            <span className={'label'}>Credentialing and revenue cycle</span>
            <h1>Credentialed in 45&nbsp;days,{' '}<span className="silver">not 6&nbsp;months.</span></h1>
            <p className="lead">Averon runs credentialing, payer enrollment and billing for independent practices and growing groups. One specialist owns your applications, and you can see where each one stands.</p>
            <div className={'cta-row'}>
              <Link href={'#assessment'} className={'btn btn-primary'}>
                Get a free assessment{' '}
                <svg className={'i'}>
                  <use href={'#i-arrow'}></use>
                </svg>
              </Link>
              <Link href={'#how'} className={'btn btn-ghost'}>
                How it works
              </Link>
            </div>
            <p className="hero-meta">HIPAA-compliant · BAA on day one · Month-to-month terms</p>
          </div>
          <HeroVideo />
        </div>
      </header>

      <section className="logos home-ecosystem" id="payers" aria-labelledby="ecosystem-title"><div className="container">
        <h2 id="ecosystem-title">Our Credentialing Ecosystem</h2>
        <p>We handle the complexity of every major payer portal so you don't have to.</p>
        <LogoMarquee>{ecosystem.map((portal, index) => <span className="home-portal" key={portal.name}><svg className="i" aria-hidden="true"><use href={`#${['i-person', 'i-doc', 'i-shield', 'i-check', 'i-doc', 'i-person', 'i-bars'][index]}`} /></svg>{portal.name}</span>)}</LogoMarquee>
      </div></section>
    </>
  );
}
