export default function robots() {
  const site = new URL(process.env.SITE_URL || 'https://www.averonhcs.com');
  return process.env.SITE_INDEXABLE === 'true'
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', site).href }
    : { rules: { userAgent: '*', disallow: '/' } };
}
