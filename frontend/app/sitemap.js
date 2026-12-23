import { getArticles } from '../data/blog';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const site = new URL(process.env.SITE_URL || 'https://www.averonhcs.com');
  const guides = await getArticles();
  const paths = ['/', '/about', '/services', '/specialities', '/payers', '/resources', '/blog', '/contact'];
  for (const guide of guides || []) paths.push('/blog/' + guide.slug);
  return paths.map(path => ({ url: new URL(path, site).href }));
}
