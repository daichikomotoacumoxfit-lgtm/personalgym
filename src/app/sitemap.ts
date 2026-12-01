import type { MetadataRoute } from 'next';
import { indexableSiteUrl } from '@/lib/indexing';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = await indexableSiteUrl();
  return url ? [{ url: `${url}/` }] : [];
}
