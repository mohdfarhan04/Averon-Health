import Link from 'next/link';
import PageShell from '../../components/PageShell';
import Faq from '../../components/Faq';
import ContactBanner from '../../components/ContactBanner';

export const metadata = { alternates: { canonical: '/resources' }, title: 'Resources & FAQs | Averon Healthcare Solutions', description: 'Find answers about credentialing, provider enrollment, re-credentialing and working with Averon.' };

export default function ResourcesPage() {
  return <PageShell eyebrow="Resources" title="The information you need. In one place." description="Find answers to common questions and explore the services and specialties we support."><Faq /><section className="section tint"><div className="container content-grid">{[['Blog & insights', 'Explore focused guides to our credentialing and contracting services.', '/blog'], ['Payers & portals', 'Discover our credentialing ecosystem and enrollment support.', '/payers'], ['Our specialities', 'Find your specialty across six groups of providers.', '/specialities']].map(([title, text, href]) => <article className="content-card" key={href}><h3>{title}</h3><p>{text}</p><Link className="link" href={href}>Explore <span aria-hidden="true">↗</span></Link></article>)}</div></section><ContactBanner /></PageShell>;
}
