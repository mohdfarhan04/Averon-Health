import GuideCard from '../components/GuideCard';
import BrandSymbols from '../components/BrandSymbols';
import { Suspense } from 'react';
import { connection } from 'next/server';
import Link from 'next/link';
import { getArticles } from '../data/blog';
import SiteHeader from '../components/SiteHeader';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import PracticeSupport from '../components/PracticeSupport';
import Assessment from '../components/Assessment';
import DemoBooking from '../components/DemoBooking';
import SiteFooter from '../components/SiteFooter';
import { HomeServices, HomeWhoWeHelp, HomeFaq } from '../components/HomeSections';

export const metadata = {
  title: 'Provider Credentialing & Payer Enrollment | Averon Healthcare Solutions',
  alternates: { canonical: '/' },
};

async function LatestGuides() {
  // Only live CMS content needs a request. Bundled guides can be prerendered.
  if (process.env.AVERON_CMS_URL) await connection();
  const guides = await getArticles(3);
  if (!guides?.length) return null;

  return (
    <section id="insights" className="section tint" aria-labelledby="guides-heading">
      <div className="container">
        <div className="head">
          <span className="label">Blog &amp; insights</span>
          <h2 id="guides-heading">Latest guides for your practice</h2>
        </div>
        <div className="content-grid">
          {guides.map(guide => (
            <GuideCard key={guide.slug} article={guide} Heading="h3" />
          ))}
        </div>
        <Link className="link" href="/blog">View all guides <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

export default function HomePage() {
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <BrandSymbols /><SiteHeader home />
    <main id="main-content" className="home-restored">
      <Hero />
      <HomeServices />
      <HowItWorks />
      <PracticeSupport />
      <HomeWhoWeHelp />
      <Suspense fallback={null}><LatestGuides /></Suspense>
      <HomeFaq />
      <DemoBooking />
      <Assessment />
    </main>
    <SiteFooter home />
  </>;
}
