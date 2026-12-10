export const publicLandingPage = 'https://personalgym-silk.vercel.app';
import { areaLabel, yen, yohac } from '@/content/yohac';

export const title = `${areaLabel}の整体×パーソナルトレーニング｜${yohac.name}`;
const offer = yohac.monitor.active ? '、モニター協力者限定無料' : '';
export const description = `${yohac.areas[0]}を中心に${yohac.areas[1]}でも対応する、デスクワーカーのための整体×パーソナルトレーニング。肩こり・腰痛・運動不足に悩む方を国家資格者がマンツーマンでサポート。運動初心者歓迎。初回${yohac.trial.duration}分体験${yen(yohac.trial.price)}${offer}。`;
export const socialImage = {
  url: '/opengraph-image.png',
  width: 1200,
  height: 630,
  alt: 'Conditioning Lab YOHACの整体×パーソナルトレーニング',
};

export function siteUrl() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || '');
    return url.protocol === 'https:' ? url.origin : undefined;
  } catch {
    return;
  }
}
