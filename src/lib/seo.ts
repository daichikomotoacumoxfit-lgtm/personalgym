export const publicLandingPage = 'https://personalgym-silk.vercel.app';
export const title = '雪が谷大塚・中延・五反田の整体×パーソナルトレーニング｜河本大地';
export const description = '雪が谷大塚・中延・五反田で、デスクワークによる肩こり・腰痛、猫背や巻き肩が気になる方へ。鍼灸師・あん摩マッサージ指圧師の河本大地が、身体の状態に合わせた整体とパーソナルトレーニングを行います。運動初心者も体験トレーニングからご予約いただけます。';
export const socialImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: '河本大地の整体×パーソナルトレーニング「AFTER WORK. YOUR LIFE.」',
};

export function siteUrl() {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || '');
    return url.protocol === 'https:' ? url.origin : undefined;
  } catch {
    return;
  }
}
