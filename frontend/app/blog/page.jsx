import GuideCard from '../../components/GuideCard';
import Link from 'next/link';
import PageShell from '../../components/PageShell';
import ContactBanner from '../../components/ContactBanner';
import { getArticles } from '../../data/blog';

export const dynamic = 'force-dynamic';

export const metadata = { alternates: { canonical: '/blog' }, title: 'Blog & Insights | Averon Healthcare Solutions', description: 'Explore Averon’s credentialing, provider enrollment, contracting and practice operations services through focused guides.' };

export default async function BlogPage() {
  const articles = await getArticles();
  return <PageShell eyebrow="Blog & insights" title="A clearer view of your provider journey." description="Explore guides to our credentialing, enrollment, and contracting services, organized around the questions that matter to your practice.">
    <section className="section"><div className="container">{!articles ? <p>Our guides are temporarily unavailable. Please try again shortly.</p> : !articles.length ? <p>New guides are coming soon.</p> : <div className="content-grid blog-grid">{articles.map(article => <GuideCard key={article.slug} article={article} />)}</div>}<div className="inline-callout"><h3>Looking for a quick answer?</h3><p>Our resource page covers services, enrollment, renewals and getting started.</p><Link href="/resources" className="btn btn-ghost">Read the FAQs <span aria-hidden="true">→</span></Link></div></div></section><ContactBanner />
  </PageShell>;
}
