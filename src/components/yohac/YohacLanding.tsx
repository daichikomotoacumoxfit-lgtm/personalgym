import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, BadgeCheck, BicepsFlexed, ChevronDown, HeartHandshake, MapPin } from 'lucide-react';
import { Analytics } from '../Interactions';
import { SessionReels } from './SessionReels';
import { customerReviews } from '@/content/customer-reviews';
import { areaLabel, photos, yen, yohac, type YohacPhoto } from '@/content/yohac';
import type { SiteSettings } from '@/types/cms';
import s from './YohacLanding.module.css';

const featurePhotos = [photos.consultation, photos.training, photos.care];
const reasonPhotos = [photos.coach, photos.recovery, photos.oneToOne];
const strengthIcons = [BadgeCheck, BicepsFlexed, HeartHandshake];
const number = (index: number) => String(index + 1).padStart(2, '0');

function Photo({ photo, priority = false, className = '', sizes = '(max-width: 560px) 91vw, 510px' }: {
  photo: YohacPhoto; priority?: boolean; className?: string; sizes?: string;
}) {
  return <div className={`${s.photo} ${className}`}>
    <Image src={`/images/yohac/${photo.file}.webp`} alt={photo.alt} fill preload={priority}
      sizes={sizes} style={{ objectPosition: photo.position }} />
  </div>;
}

function Booking({ url, location }: { url: string; location: string }) {
  return <a className={s.booking} href={url} target="_blank" rel="noopener noreferrer"
    data-booking data-location={location}>
    初回体験を予約する <ArrowUpRight size={18} aria-hidden="true"/>
  </a>;
}

function TrialBanner({ url, location, children }: { url: string; location: string; children: ReactNode }) {
  const { trial, monitor } = yohac;
  return <aside className={s.banner} aria-label="初回体験のご案内">
    <div className={s.bannerTop}>
      <div>
        <p className={s.bannerMessage}>{children}</p>
        {monitor.active && <p className={s.monitorTag}>モニター協力者限定</p>}
        <p className={s.bannerPrice}>初回{trial.duration}分体験 <strong>{monitor.active ? '無料' : yen(trial.price)}</strong></p>
        {monitor.active && <p className={s.fine}>通常{yen(trial.price)}{yohac.sections.final && <> · <a href="#monitor">モニター協力条件</a></>}</p>}
      </div>
      <Photo photo={photos.consultation} className={s.bannerPhoto} sizes="(max-width: 520px) 21vw, 115px"/>
    </div>
    <Booking url={url} location={location}/>
  </aside>;
}

function BrandLogo() {
  return (
    <div className={s.brandLogo} role="img" aria-label={yohac.name}>
      <Image src="/icon.svg" className={s.brandMark} alt="" width={34} height={34} unoptimized/>
      <span className={s.logoName}>YOHAC</span>
      <span className={s.logoDescriptor}>Conditioning Lab</span>
    </div>
  );
}

function Hero({url}: {url: string}) {
  const cost = yohac.courses[0];
  return <section className={s.hero} aria-labelledby="yohac-title">
    <header className={s.brand}>
      <BrandLogo/>
      <p className={s.brandService}>デスクワーカーのための<br/>整体×パーソナルトレーニング</p>
      <p className={s.area}>{areaLabel}</p>
    </header>
    <Photo photo={photos.guidance} priority className={s.heroPhoto} sizes="(min-width: 900px) 51vw, (max-width: 560px) 100vw, 560px"/>
    <div className={s.heroBody}>
      <div className={s.heroIntro}>
        <h1 id="yohac-title">デスクワークによる<br/>肩こり・腰痛を楽にする。</h1>
        <p><span className={s.phrase}>仕事終わりに、</span><span className={s.phrase}>好きなことを楽しめる身体へ。</span></p>
      </div>
      <div className={s.heroOffer}>
        <ul className={s.chips}>{['肩こり・腰痛','姿勢改善','運動習慣'].map(tag=><li key={tag}>{tag}</li>)}</ul>
        <p className={s.rate}><span>1回{cost.minutes}分</span><strong>{yen(cost.prices[0])}</strong></p>
      </div>
      <ul className={s.strengths}>
        {['国家資格者が担当','整体×トレーニング','運動初心者歓迎'].map((text,index)=>{
          const Icon = strengthIcons[index];
          return <li key={text}><Icon size={22} aria-hidden="true"/><span>{text}</span></li>;
        })}
      </ul>
      <TrialBanner url={url} location="hero">初回体験のご案内</TrialBanner>
    </div>
  </section>;
}

function Concerns() {
  return <section className={s.section} aria-labelledby="concerns-title">
    <header className={s.intro}>
      <p className={s.kicker}>運動した方がいいのは分かっているけど…</p>
      <h2 id="concerns-title">こんなお悩みありませんか？</h2>
    </header>
    <ol className={s.concerns}>
      {yohac.concerns.map((text, i)=><li key={text}><span>{number(i)}</span><p>{text}</p></li>)}
    </ol>
    <div className={s.transition}>
      <p>そのお悩みに…</p>
      <p className={s.band}>YOHACは整体とトレーニングの<br/>両面からアプローチします！</p>
      <ChevronDown aria-hidden="true"/>
    </div>
  </section>;
}

function Stories({ numbered = false }: { numbered?: boolean }) {
  const stories = numbered ? yohac.reasons : yohac.features;
  const images = numbered ? reasonPhotos : featurePhotos;
  return <div className={s.stories}>
    {stories.map((story, i)=><article key={story.title} className={numbered ? s.reason : s.feature}>
      {numbered
        ? <h3 className={s.reasonTitle}><span><small>POINT</small>{number(i)}</span><b>{story.title}</b></h3>
        : null}
      <Photo photo={images[i]}/>
      {!numbered && <h2>{story.title}</h2>}
      <div className={s.prose}>{story.paragraphs.map(p=><p key={p}>{p}</p>)}</div>
    </article>)}
  </div>;
}

function Recommendations() {
  return <section className={s.section}>
    <h2 className={s.band}>こんな方におすすめです！</h2>
    <div className={s.recommendations}>
      {yohac.recommendations.map(item=><figure key={item.text}>
        <Photo photo={item.photo}/>
        <figcaption>{item.text}</figcaption>
      </figure>)}
    </div>
  </section>;
}

function Reviews() {
  if (!customerReviews.length && !yohac.caseStudies.length) return null;
  return <section id="reviews" className={`${s.section} ${s.reviews}`} aria-labelledby="yohac-reviews-title">
    <header className={s.intro}>
      <h2 id="yohac-reviews-title">お客様の声</h2>
      <p>身体が変わることで、毎日がどう変わるのか。実際にサービスを受けたお客様の声をご紹介します。</p>
    </header>
    {customerReviews.map(review => <article key={review.title} className={s.caseStudy}>
      <h3>{review.title}</h3>
      <blockquote>「{review.quote}」</blockquote>
    </article>)}
    {yohac.caseStudies.map(item=><article key={item.initials + item.quote} className={s.caseStudy}>
      <div className={s.casePhotos}>
        <figure><Photo photo={item.before} sizes="240px"/><figcaption>Before</figcaption></figure>
        <figure><Photo photo={item.after} sizes="240px"/><figcaption>After</figcaption></figure>
      </div>
      <h3>{item.initials}様（{item.ageGroup}）</h3>
      <p>{item.concern}</p><blockquote>{item.quote}</blockquote><p>{item.change}</p>
    </article>)}
    {customerReviews.length > 0 && <p className={`${s.fine} ${s.reviewNote}`}>お客様ご本人の感想です。感じ方には個人差があります。</p>}
  </section>;
}

function TrialDetails({url}: {url: string}) {
  const { trial, monitor } = yohac;
  return <section className={s.section}>
    <article className={s.card}>
      <h2 className={s.cardHeading}>初回体験トレーニング</h2>
      <div className={s.cardBody}>
        <p className={s.trialRate}>{trial.duration}分 {monitor.active && '通常'}{yen(trial.price)}</p>
        {monitor.active && <p className={s.trialFree}><span>モニター協力者限定</span>初回体験0円</p>}
        <ul className={s.chips}>{['カウンセリング','身体のチェック','整体×トレーニング'].map(label=><li key={label}>{label}</li>)}</ul>
        <div className={s.prose}><p>まずは試してみたいという方のための体験プランです。</p><p>運動初心者や身体に不安がある方も、お気軽にご参加ください。</p><p>STORES予約ページからお申し込みいただけます。</p></div>
        <Booking url={url} location="trial"/>
      </div>
    </article>
  </section>;
}

function Pricing() {
  return <section className={`${s.section} ${s.pricing}`} id="price">
    <h2 className={s.sectionTitle}>コース・料金</h2>
    {yohac.courses.map(course=><article className={s.card} key={course.minutes}>
      <h3 className={s.cardHeading}><small>{course.lead}</small>{course.minutes}分コース</h3>
      <div className={s.cardBody}>
        <dl className={s.coursePrices}>
          {course.prices.map((price,i)=>{
            const sessions=[1,4,8][i];
            return <div key={sessions}><dt>{sessions===1?'1回':`${sessions}回券`}</dt>
              <dd>{yen(price)}{sessions>1&&<small>（1回あたり{yen(price/sessions)}）</small>}</dd></div>;
          })}
        </dl>
        <p>{course.description}</p>
      </div>
    </article>)}
    <div className={s.priceNote}>
      <ul className={s.chips}><li>入会金・月会費なし</li><li>都度払いOK</li><li>回数券の有効期限は{yohac.ticketValidityMonths}ヶ月</li></ul>
      <p>整体のみのご利用も可能です。</p>
    </div>
  </section>;
}

function Trainer() {
  return <section id="trainer" className={s.trainer}>
    <div className={s.trainerBackdrop}><Photo photo={photos.coach} className={s.trainerBackground}/></div>
    <h2>代表トレーナー挨拶</h2>
    <article className={s.trainerCard}>
      <Photo photo={photos.portrait} className={s.portrait} sizes="128px"/>
      <h3>{yohac.trainer}</h3>
      <p className={s.trainerBrand}>{yohac.name}</p>
      <dl className={s.credentials}>
        <div><dt>国家資格</dt><dd>{yohac.qualifications.join('・')}</dd></div>
        <div><dt>その他の資格</dt><dd>{yohac.otherQualifications.join('・')}</dd></div>
      </dl>
      <div className={s.prose}>{yohac.greeting.map(p=><p key={p}>{p}</p>)}</div>
    </article>
  </section>;
}

function Access({url}: {url: string}) {
  return <section className={s.section} id="access">
    <h2 className={s.sectionTitle}>ご利用エリア</h2>
    <article className={s.access}>
      {yohac.facility && <Photo photo={yohac.facility}/>}
      <h3>{yohac.name}</h3>
      <p>整体×パーソナルトレーニング</p>
      <dl className={s.areas}>{yohac.areas.map((area,i)=><div key={area}>
        <dt>{i===0?'メインエリア':'サブエリア'}</dt><dd><MapPin size={17} aria-hidden="true"/>{area}</dd>
      </div>)}</dl>
      <p>各エリアのレンタルジムを利用してサービスを提供しています。</p>
      <ul className={s.chips}><li>完全予約制</li><li>マンツーマン指導</li></ul>
      <p>STORES予約ページからご希望の日程をお申し込みください。<br/>日程調整後、ご予約を確定いたします。</p>
      <Booking url={url} location="access"/>
    </article>
  </section>;
}

function Flow() {
  return <section className={s.section}>
    <h2 className={s.band}>初回体験の流れ</h2>
    <ol className={s.flow}>{yohac.flow.map((step,i)=><li key={step.title}>
      <span>STEP <b>{number(i)}</b></span>
      <div><h3>{step.title}</h3><p>{step.description}</p></div>
    </li>)}</ol>
  </section>;
}

function FAQ() {
  return <section className={s.section} id="faq">
    <h2 className={s.sectionTitle}>よくある質問</h2>
    <div className={s.faq}>{yohac.faq.map(({question,answer},i)=><article key={question}>
      <h3><span className={s.questionMark} aria-hidden="true">?</span><span>{question}</span></h3>
      <p>{i===7
        ? `初回体験は${yohac.trial.duration}分${yen(yohac.trial.price)}です。${yohac.monitor.active ? '姿勢・動作の撮影やアンケート、SNS・LPへの掲載などにご協力いただけるモニターの方は、無料でご体験いただけます。' : ''}`
        : answer}</p>
    </article>)}</div>
  </section>;
}

function Final({url}: {url: string}) {
  const { trial, monitor } = yohac;
  return <section className={s.final} id="monitor">
    <div className={s.intro}>
      <p>運動した方がいいのは分かっている。<br/>でも、何をすればいいか分からない。<br/>自分一人では続かない。</p>
      <p>そんな毎日を変えるために<br/>まずは一歩を踏み出してみませんか？</p>
      <h2>その場しのぎのケアから<br/>卒業する身体づくり。</h2>
      <p><span className={s.phrase}>仕事終わりに、</span><span className={s.phrase}>好きなことを楽しめる身体へ。</span></p>
    </div>
    <div className={s.finalOffer}>
      <p>初回{trial.duration}分体験 <span>{monitor.active && '通常'}{yen(trial.price)}</span></p>
      {monitor.active && <>
        <h3>モニター協力者限定<br/><strong>初回体験無料</strong></h3>
        <div className={s.conditions}>
          <h4>モニター協力条件</h4>
          <ul>{monitor.requirements.map(item=><li key={item}>{item}</li>)}</ul>
          <p className={s.fine}>※顔出しの有無や掲載内容については事前にご相談させていただきます。</p>
        </div>
      </>}
      <ul className={s.chips}><li>入会金・月会費なし</li><li>無理な勧誘なし</li><li>運動初心者歓迎</li></ul>
      <Booking url={url} location="final"/>
    </div>
  </section>;
}

export function YohacLanding({settings}: {settings: SiteSettings}) {
  const url = settings.bookingUrl;
  const { sections } = yohac;
  return <div className={s.shell}>
    <Analytics/>
    <a href="#yohac-main" className={s.skip}>本文へスキップ</a>
    <main id="yohac-main" className={s.main}>
      <Hero url={url}/>
      <div className={s.section}><TrialBanner url={url} location="concerns"><span className={s.phrase}>カウンセリング・身体のチェックから</span><br/><span className={s.phrase}>整体・トレーニングまで体験できます！</span></TrialBanner></div>
      {sections.concerns && <Concerns/>}
      {sections.features && <div className={s.section}><Stories/></div>}
      {sections.recommendations && <Recommendations/>}
      <section className={s.section}>
        <TrialBanner url={url} location="reasons">身体のケアから運動まで<br/>国家資格者がマンツーマンでサポート！</TrialBanner>
        {sections.reasons && <>
          <header className={s.intro}>
            <h2>YOHACが選ばれる3つの理由</h2>
            <p>整体だけでも、筋トレだけでもない。<br/>運動の大切さは分かっていても一人では始められない方のための身体づくりをサポートします。</p>
          </header>
          <Stories numbered/>
        </>}
      </section>
      <SessionReels/>
      <div className={s.section}><TrialBanner url={url} location="before-pricing">運動を始めたいけど、なかなか一歩を踏み出せない方へ。まずは{yohac.trial.duration}分の体験から始めてみませんか？</TrialBanner></div>
      {sections.reviews && <Reviews/>}
      {sections.trial && <TrialDetails url={url}/>}
      {sections.pricing && <Pricing/>}
      {sections.trainer && <Trainer/>}
      {sections.access && <Access url={url}/>}
      {sections.flow && <Flow/>}
      {sections.faq && <FAQ/>}
      {sections.final && <Final url={url}/>}
      <footer className={s.footer}>
        <BrandLogo/>
        <p>{areaLabel}エリア</p>
        {settings.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14}/></a>}
        {settings.threadsUrl && <a href={settings.threadsUrl} target="_blank" rel="noopener noreferrer">Threads <ArrowUpRight size={14}/></a>}
        {settings.lineUrl && <a href={settings.lineUrl} target="_blank" rel="noopener noreferrer">LINE <ArrowUpRight size={14}/></a>}
        {settings.privacyPolicy && <Link href="/privacy">プライバシーポリシー</Link>}
        {settings.legalUrl && <a href={settings.legalUrl} target="_blank" rel="noopener noreferrer">法定表記</a>}
      </footer>
    </main>
    <div className={s.fixed}><Booking url={url} location="mobile-fixed"/></div>
  </div>;
}
