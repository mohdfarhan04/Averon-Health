import Link from 'next/link';
import PageShell from '../../components/PageShell';
import ContactBanner from '../../components/ContactBanner';
import { specialties } from '../../data/siteContent';

export const metadata = { alternates: { canonical: '/specialities' }, title: 'Our Specialities | Averon Healthcare Solutions', description: 'Credentialing and provider enrollment across primary care, medical, surgical, behavioral health, allied health and ancillary specialties.' };

export default function SpecialitiesPage() {
  return <PageShell eyebrow="Our specialities" title="Specialized support. Across every specialty." description="From individual practitioners to growing groups, our credentialing and enrollment services are built around the way you deliver care.">
    <section className="section"><div className="container">
      <nav className="category-nav" aria-label="Specialty categories">{specialties.map(group => <a href={`#${group.slug}`} key={group.slug}>{group.title}</a>)}</nav>
      <div className="content-grid specialty-grid">{specialties.map((group, index) => <article className="content-card specialty-card" id={group.slug} key={group.slug}><span className="service-number">0{index + 1}</span><h2>{group.title}</h2><ul>{group.items.map(item => <li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><Link className="link" href="/contact">Discuss your specialty <span aria-hidden="true">↗</span></Link></article>)}</div>
      <div className="inline-callout"><h3>Don't see your specialty?</h3><p>Tell us about your practice and the support you need.</p><Link href="/contact" className="btn btn-ghost">Contact our team <span aria-hidden="true">→</span></Link></div>
    </div></section><ContactBanner />
  </PageShell>;
}
