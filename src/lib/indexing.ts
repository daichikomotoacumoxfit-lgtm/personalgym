import 'server-only';
import { headers } from 'next/headers';
import { isPreview } from './data';
import { siteUrl } from './seo';

const publicLandingPage = 'https://personalgym-silk.vercel.app';

export async function indexableSiteUrl() {
  if (process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview') return;

  const host = (await headers()).get('host')?.toLowerCase();
  if (host === new URL(publicLandingPage).host) return publicLandingPage;

  const configuredSite = siteUrl();
  if (!isPreview() && configuredSite && host === new URL(configuredSite).host) return configuredSite;
}
