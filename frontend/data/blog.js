import { cache } from 'react';
import { articles } from './articles';
import { services } from './siteContent';

const cms = process.env.AVERON_CMS_URL;

async function publishedPosts(page, slug, limit = 30) {
  const url = new URL('/api/posts', cms);
  url.searchParams.set('where[_status][equals]', 'published');
  if (slug) url.searchParams.set('where[slug][equals]', slug);
  url.searchParams.set('sort', '-createdAt');
  url.searchParams.set('page', String(page));
  url.searchParams.set('limit', slug ? '1' : String(limit));
  url.searchParams.set('depth', '0');
  if (!slug) {
    for (const field of ['slug', 'title', 'category', 'excerpt']) {
      url.searchParams.set('select[' + field + ']', 'true');
    }
  }
  const response = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(6000) });
  if (!response.ok) throw new Error('Blog service returned ' + response.status);
  const result = await response.json();
  // Older seeded databases can still point at a discontinued service.
  for (const post of result.docs) {
    if (post.slug === 'ongoing-credentialing-support') {
      post.excerpt = post.excerpt?.replace(', compliance guidance and hospital privileging support', ' and compliance guidance');
      post.sections = post.sections?.filter(section => section.title !== 'Coordinate facility privileges');
      if (post.service === 'hospital-privileging') post.service = 'medical-credentialing';
    }
    if (post.service && !services.some(service => service.slug === post.service)) post.service = null;
  }
  return result;
}

// Static guides remain available for installations without a configured CMS.
// Never restore deleted or unpublished posts if a configured CMS is offline.
export async function getArticles(limit) {
  if (!cms) return articles.slice(0, limit);
  const posts = [];
  try {
    let page = 1;
    while (page) {
      const result = await publishedPosts(page, undefined, limit);
      posts.push(...result.docs);
      page = limit ? null : result.nextPage;
    }
    return posts;
  } catch (error) {
    console.error('Blog unavailable', error.message);
    return null;
  }
}

export const getArticle = cache(async slug => {
  if (!cms) return articles.find(article => article.slug === slug);
  const result = await publishedPosts(1, slug);
  return result.docs[0];
});
