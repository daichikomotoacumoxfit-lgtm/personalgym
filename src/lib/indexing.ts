import 'server-only';
import { headers } from 'next/headers';
import { isPreview } from './data';
import { publicLandingPage, siteUrl } from './seo';


export async function indexableSiteUrl() {
  if (process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview') return;

  const host = (await headers()).get('host')?.toLowerCase();
  if (host === new URL(publicLandingPage).host) return publicLandingPage;

  const configuredSite = siteUrl();
  if (!isPreview() && configuredSite && host === new URL(configuredSite).host) return configuredSite;
}
