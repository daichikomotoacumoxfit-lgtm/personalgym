import styles from './JapaneseText.module.css';

// Keep common terms together in browsers that do not support auto-phrase.
const protectedTerms = [
  '週[0-9０-９]+回のマンツーマン指導で', '完全マンツーマン指導', 'マンツーマン指導', 'マンツーマン',
  'パーソナルトレーニング', 'パーソナルジム', 'デスクワーカー', 'デスクワーク',
  'あん摩マッサージ指圧師', 'STORES予約ページ', 'カウンセリング', 'トレーニング', 'コンディショニング',
  'モニター協力条件', '仕事終わり', '身体づくり', '肩こり・腰痛', '肩こり', '腰痛', '頭痛', '整体', '趣味',
  '国家資格', '運動初心者', '運動習慣', '運動不足', 'レンタルジム', '体験予約', '初回体験', '身体のケア', '習慣に。',
];
const terms = new RegExp(`(${protectedTerms.join('|')})`, 'g');

export function JapaneseText({ children }: { children: string }) {
  return children.split(terms).map((part, index) => (
    index % 2 === 0 ? part : <span key={index} className={styles.word}>{part}</span>
  ));
}
