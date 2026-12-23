import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '../../../components/PageShell';
import ContactBanner from '../../../components/ContactBanner';
import { getArticle } from '../../../data/blog';


export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  return article ? {
    title: `${article.title} | Averon Insights`,
    description: article.excerpt,
    alternates: { canonical: '/blog/' + encodeURIComponent(article.slug) },
  } : { title: 'Guide not found | Averon' };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();
  return <PageShell eyebrow={article.category} title={article.title} description={article.excerpt}><article className="section"><div className="container article-body prose"><Link className="link" href="/blog">← All insights</Link>{article.sections.map(section => <section key={section.id || section.title}><h2>{section.title}</h2><p style={{ whiteSpace: 'pre-line' }}>{section.text}</p></section>)}{article.service && <Link className="btn btn-ghost" href={`/services#${article.service}`}>Explore the related service <span aria-hidden="true">→</span></Link>}</div></article><ContactBanner /></PageShell>;
}
