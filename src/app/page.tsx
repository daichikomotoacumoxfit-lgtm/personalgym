import type { Metadata } from 'next';
import { LandingPage } from '@/components/LP';
import { indexableSiteUrl } from '@/lib/indexing';
import { getSiteData } from '@/lib/data';
import { description, socialImage, title } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const origin = await indexableSiteUrl();
  const data = origin ? await getSiteData() : null;
  if (!origin || !data) return { robots: { index: false, follow: false } };

  const url = `${origin}/`;
  const image = { ...socialImage, url: new URL(socialImage.url, origin).href };

  return {
    metadataBase: new URL(origin),
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: 'website', locale: 'ja_JP', url, title, description,
      siteName: data.settings.storeName || data.settings.trainerName,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Page() {
  const data = await getSiteData();
  if (!data) return <main className="unavailable"><p className="eyebrow">BODY CARE & PERSONAL TRAINING</p><h1>ただいま情報を確認しています。</h1><p>時間をおいて、もう一度アクセスしてください。</p></main>;

  const origin = await indexableSiteUrl();
  const url = origin && `${origin}/`;
  const { settings, lp } = data;
  const trainer = settings.trainerName && (lp.hero.visible || lp.trainerProfile.visible)
    ? { '@type': 'Person', name: settings.trainerName, ...(lp.trainerProfile.visible ? { url: `${url}#trainer` } : {}) }
    : undefined;
  const areas = lp.accessAndFAQ.visible ? settings.areas.split('\n').map(area => area.trim()).filter(Boolean) : [];
  const structured = url ? {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${url}#website`, url, name: settings.storeName || title, inLanguage: 'ja' },
      ...(lp.hero.visible ? [{
        '@type': 'Service',
        '@id': `${url}#personal-training`,
        url,
        name: '整体×パーソナルトレーニング',
        description,
        ...(trainer ? { provider: trainer } : {}),
        ...(areas.length > 0 ? { areaServed: areas.map(name => ({ '@type': 'Place', name })) } : {}),
      }] : []),
    ],
  } : null;

  return <>{structured && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, '\\u003c') }} />}<LandingPage data={data}/></>;
}
