import copy from './yohac-copy.json';

type Photo = { file: string; alt: string; position?: string };
type CaseStudy = {
  before: Photo;
  after: Photo;
  initials: string;
  ageGroup: string;
  concern: string;
  quote: string;
  change: string;
};

export const photos = {
  guidance: { file: 'guidance', alt: '河本大地が座ったお客様にトレーニングの動きを説明している様子', position: 'center 56%' },
  training: { file: 'training', alt: '河本大地がスクワットの姿勢を横から確認している様子', position: 'center 39%' },
  consultation: { file: 'consultation', alt: 'トレーナーがお客様と対面でお話を伺う様子', position: 'center 25%' },
  care: { file: 'care', alt: 'お客様の脚の動きを確認する整体の様子', position: 'center 49%' },
  check: { file: 'check', alt: 'お客様の立ち姿勢を確認する様子', position: 'center 9%' },
  portrait: { file: 'portrait', alt: '担当トレーナーの河本大地', position: 'right 27%' },
  oneToOne: { file: 'one-to-one', alt: 'トレーナーがお客様と動作を確認するマンツーマン指導', position: 'center 26%' },
  coach: { file: 'coach', alt: '河本大地がお客様に身体の使い方を説明する様子' },
  movement: { file: 'movement', alt: 'お客様がトレーナーの指導を受けて身体を動かしている様子', position: 'center 44%' },
  recovery: { file: 'recovery', alt: 'ベッドでお客様の身体の状態を確認する様子', position: 'center 36%' },
} satisfies Record<string, Photo>;

export const yohac = {
  ...copy,
  name: 'Conditioning Lab YOHAC',
  trainer: '河本 大地',
  areas: ['大井町', '五反田'],
  qualifications: ['はり師', 'きゅう師', 'あん摩マッサージ指圧師'],
  otherQualifications: ['臨床栄養医学指導士'],
  trial: { duration: 90, price: 9_800 },
  monitor: {
    active: true,
    requirements: ['姿勢・動作のBefore/After撮影', '体験後のアンケート', 'YOHACのLP・SNSへのお客様の声の掲載', 'SNS・LPへの写真や動画の掲載'],
    externalReviewNotice: 'Googleマップなど外部サイトへの口コミ投稿は、無料体験の条件に含まれません。',
  },
  ticketValidityMonths: 6,
  courses: [
    { minutes: 60, prices: [7000, 27000, 52000], lead: '無理なく身体づくりを続けたい方へ', description: '身体の状態に合わせた整体とトレーニングで、日常生活を快適に過ごすための身体づくりをサポートします。' },
    { minutes: 90, prices: [10000, 38000, 74000], lead: '身体のケアも運動もじっくり行いたい方へ', description: '整体による身体のケアからトレーニングまで、時間をかけてじっくり取り組みたい方におすすめです。' },
  ],
  concerns: [
    '夕方になると肩こりがつらく、仕事に集中しづらい',
    '長く座った後、立ち上がるときに腰が痛い',
    '写真に写った自分の猫背や巻き肩が気になる',
    '仕事が終わる頃には疲れ切って、好きなことを楽しむ余裕がない',
    '何から始めればいいか分からず、一人では運動が続かない',
  ],
  recommendations: [
    { photo: photos.check, text: 'デスクワークによる\n肩こり・腰痛にお悩みの方' },
    { photo: photos.oneToOne, text: '運動の必要性を感じているけど\n一人では始められない方' },
    { photo: photos.movement, text: '仕事終わりや休日に\nもっと好きなことを楽しみたい方' },
  ],
  // Add only photographs and testimonials with publication approval.
  caseStudies: [] as CaseStudy[],
  facility: null as Photo | null,
  sections: {
    concerns: true, features: true, recommendations: true, reasons: true, reviews: true,
    trial: true, pricing: true, trainer: true, access: true, flow: true, faq: true, final: true,
  },
};

export type YohacPhoto = Photo;
export const yen = (amount: number) => `${amount.toLocaleString('ja-JP')}円`;
export const areaLabel = yohac.areas.join('・');
