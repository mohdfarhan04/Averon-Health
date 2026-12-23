import Link from 'next/link';
import { services } from '../data/siteContent';

export default function Services({ detailed = false }) {
  return <section className="section services-section" id="services"><div className="container">
    <div className="head center"><span className="label">What we offer</span><h2>Full-spectrum credentialing &amp; contracting</h2><p>Comprehensive solutions tailored to your specialty and practice size, delivered by specialists with deep domain expertise.</p></div>
    <div className="content-grid service-grid">{services.map((service, index) => <article className="pcard service-card" id={service.slug} key={service.slug}>
      <div className="service-heading"><span className="service-number">0{index + 1}</span><svg className="i" aria-hidden="true"><use href={`#${service.icon}`} /></svg></div>
      <h3><Link href={`/services#${service.slug}`}>{service.title}</Link></h3><p>{detailed ? service.description : service.summary}</p>
      <Link className="link" href={detailed ? '/contact' : `/services#${service.slug}`}>{detailed ? 'Discuss your needs' : 'Explore service'} <span aria-hidden="true">↗</span></Link>
    </article>)}</div>
    {!detailed && <div className="section-actions"><Link className="btn btn-ghost" href="/services">Explore all services <span aria-hidden="true">→</span></Link></div>}
  </div></section>;
}
