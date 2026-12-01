import type { MetadataRoute } from 'next';
import { indexableSiteUrl } from '@/lib/indexing';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const url = await indexableSiteUrl();
  if (!url) return { rules: { userAgent: '*', disallow: '/' } };

  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${url}/sitemap.xml`,
  };
}
