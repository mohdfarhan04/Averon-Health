import Link from 'next/link';

const covers = new Set([
  'ongoing-credentialing-support',
  'payer-contracting-and-practice-growth',
  'credentialing-and-provider-enrollment',
]);

export default function GuideCard({ article, Heading = 'h2' }) {
  const href = `/blog/${article.slug}`;
  return (
    <article className="guide-preview">
      {covers.has(article.slug) ? (
        <Link href={href} tabIndex={-1} aria-hidden="true">
          <img className="guide-cover" src={`/blog/${article.slug}.webp`}
            width="1080" height="1350" loading="lazy" alt="" />
        </Link>
      ) : <span>{article.category}</span>}
      <Heading><Link href={href}>{article.title}</Link></Heading>
      <p>{article.excerpt}</p>
      <Link className="link" href={href} aria-label={`Read guide — ${article.title}`}>Read guide ↗</Link>
    </article>
  );
}
