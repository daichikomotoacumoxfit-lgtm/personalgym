import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { Analytics } from '../Interactions';
import { JapaneseText } from './JapaneseText';
import { MobileBookingVisibility } from './MobileBookingVisibility';
import { CourseComparison } from './CourseComparison';
import { ReviewCarousel } from './ReviewCarousel';
import { SessionReels } from './SessionReels';
import { customerReviews } from '@/content/customer-reviews';
import { areaLabel, photos, yen, yohac, type YohacPhoto } from '@/content/yohac';
import type { SiteSettings } from '@/types/cms';
import s from './YohacLanding.module.css';
import h from './YohacHero.module.css';
import reviewStyles from './ReviewCarousel.module.css';

const featurePhotos = [photos.consultation, photos.training, photos.care];
const reasonPhotos = [photos.coach, photos.recovery, photos.oneToOne];
const number = (index: number) => String(index + 1).padStart(2, '0');

function Photo({ photo, priority = false, className = '', sizes = '(max-width: 560px) 91vw, 510px', position = photo.position }: {
  photo: YohacPhoto; priority?: boolean; className?: string; sizes?: string; position?: string;
}) {
  return <div className={`${s.photo} ${className}`}>
    <Image src={`/images/yohac/${photo.file}.webp`} alt={photo.alt} fill preload={priority}
      sizes={sizes} style={{ objectPosition: position }} />
  </div>;
}

function Booking({ url, location, className = '', showCondition = false, describedBy }: {
  url: string; location: string; className?: string; showCondition?: boolean; describedBy?: string;
}) {
  return <a className={`${s.booking} ${className}`} href={url} target="_blank" rel="noopener noreferrer"
    data-booking data-location={location} aria-describedby={describedBy}>
    <span className={s.bookingLabel}>
      {showCondition && yohac.monitor.active && <small>モニター協力者限定</small>}
      {yohac.monitor.active ? '無料体験を予約する' : '初回体験を予約する'}
    </span>
    <ArrowRight size={20} aria-hidden="true"/>
  </a>;
}

function BookingPrompt({ url, location }: { url: string; location: string }) {
  return <div className={s.bookingPrompt}>
    <Booking url={url} location={location} showCondition/>
  </div>;
}

function TrialBanner({ children, featured = false }: { children: ReactNode; featured?: boolean }) {
  const { trial, monitor } = yohac;
  const message = <p className={s.bannerMessage}>{children}</p>;
  const terms = yohac.sections.final && <a href="#monitor"><JapaneseText>モニター協力条件</JapaneseText></a>;
  return <aside className={featured ? `${s.banner} ${s.featuredBanner}` : s.banner} aria-label="初回体験のご案内">
    {featured && message}
    <div className={s.bannerTop}>
      <div>
        {!featured && message}
        {monitor.active && <p className={s.monitorTag}>モニター協力者限定</p>}
        {featured && monitor.active && <p className={s.bannerReference}>通常 <strong>{yen(trial.price)}</strong></p>}
        <p className={s.bannerPrice}>
          <span>初回{trial.duration}分体験</span>{' '}
          <strong className={monitor.active ? s.bannerFree : undefined}>{monitor.active ? '無料' : yen(trial.price)}</strong>
        </p>
        {monitor.active && (featured
          ? terms && <p className={s.fine}>{terms}</p>
          : <p className={s.fine}>通常{yen(trial.price)}{terms && <> · {terms}</>}</p>
        )}
      </div>
      <Photo photo={photos.consultation} className={s.bannerPhoto}
        sizes={featured ? '(max-width: 560px) 28vw, 180px' : '(max-width: 520px) 21vw, 115px'}/>
    </div>
  </aside>;
}

function BrandLogo({ className = '' }: { className?: string }) {
  return (
    <div className={`${s.brandLogo} ${className}`} role="img" aria-label={yohac.name}>
      <Image src="/icon.svg" className={s.brandMark} alt="" width={34} height={34} unoptimized/>
      <span className={s.logoName}>YOHAC</span>
      <span className={s.logoDescriptor}>Conditioning Lab</span>
    </div>
  );
}

function Hero({url}: {url: string}) {
  const { qualifications, trial, monitor, sections } = yohac;
  const monitorConditions = '撮影・アンケート・掲載への協力が条件';
  return <section id="yohac-hero" className={h.hero} aria-labelledby="yohac-title">
    <header className={h.header}>
      <BrandLogo className={h.logo}/>
      <p className={h.category}>デスクワーカーのための<br/>身体のケア×パーソナルトレーニング</p>
      <p className={h.area}><MapPin aria-hidden="true"/>{areaLabel}</p>
    </header>
    <div className={h.visual}>
      <div className={h.stage}>
        <Photo photo={photos.guidance} priority className={h.heroPhoto} position="center var(--hero-photo-y, 55.5%)"
          sizes="(min-width: 1440px) 810px, (min-width: 900px) 56vw, (max-width: 560px) 100vw, 560px"/>
        <div className={h.copy}>
          <h1 id="yohac-title">
            <span>デスクワークによる</span>
            <strong>肩こり・腰痛が</strong>
            <span>気になるあなたへ。</span>
          </h1>
          <p>仕事終わりに、好きなことを楽しめる身体へ。</p>
        </div>
      </div>
    </div>
    <div className={h.details}>
      <ul className={h.tags} aria-label="対応するお悩み">
        <li>肩こり・腰痛</li><li>姿勢の悩み</li><li>運動習慣</li>
      </ul>
      <ul className={h.credentials} aria-label="担当者の資格とサービス">
        <li>{qualifications[0]}・{qualifications[1]}<br/>{qualifications[2]}</li>
        <li>身体のケア×<br/>パーソナルトレーニング</li>
      </ul>
      <aside className={h.trial} aria-label="初回体験のご案内">
        <div className={h.trialContent}>
          <Photo photo={photos.care} className={h.trialPhoto} position="center 54%"
            sizes="(max-width: 560px) 51vw, (min-width: 900px) 23vw, 286px"/>
          <div className={h.trialCopy}>
            {monitor.active && <p className={h.monitor}>モニター協力者限定</p>}
            <p className={h.duration}>初回<strong>{trial.duration}</strong>分体験</p>
            {monitor.active && (
              <p className={h.regularTrialPrice}>通常<strong>{yen(trial.price)}</strong></p>
            )}
            <p className={monitor.active ? h.free : h.paid}>{monitor.active ? '無料' : yen(trial.price)}</p>
          </div>
        </div>
        {monitor.active && (
          <p className={h.conditions} id="yohac-hero-monitor">
            {sections.final ? <a href="#monitor">{monitorConditions}（詳細）</a> : monitorConditions}
          </p>
        )}
        <Booking url={url} location="hero" className={h.trialButton}
          describedBy={monitor.active ? 'yohac-hero-monitor' : undefined}/>
      </aside>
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
      {yohac.concerns.map((text, i)=><li key={text}><span>{number(i)}</span><p><JapaneseText>{text}</JapaneseText></p></li>)}
    </ol>
    <div className={s.transition}>
      <p>そのお悩みに…</p>
      <p className={s.band}><JapaneseText>YOHACは整体とトレーニングの</JapaneseText><br/>両面からアプローチします！</p>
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
        ? <h3 className={s.reasonTitle}><span><small>POINT</small>{number(i)}</span><b><JapaneseText>{story.title}</JapaneseText></b></h3>
        : null}
      <Photo photo={images[i]}/>
      {!numbered && <h2><JapaneseText>{story.title}</JapaneseText></h2>}
      <div className={s.prose}>{story.paragraphs.map(p=><p key={p}><JapaneseText>{p}</JapaneseText></p>)}</div>
    </article>)}
  </div>;
}

function Recommendations() {
  return <section className={s.section}>
    <h2 className={s.band}>こんな方におすすめです！</h2>
    <div className={s.recommendations}>
      {yohac.recommendations.map(item=><figure key={item.text}>
        <Photo photo={item.photo}/>
        <figcaption><JapaneseText>{item.text}</JapaneseText></figcaption>
      </figure>)}
    </div>
  </section>;
}

function Reviews({ url }: { url: string }) {
  if (!customerReviews.length && !yohac.caseStudies.length) return null;
  return <section id="reviews" className={`${s.section} ${s.reviews}`} aria-labelledby="yohac-reviews-title">
    <header className={reviewStyles.header}>
      <h2 id="yohac-reviews-title">お客様の声</h2>
      <p>実際にご利用いただいた方の声</p>
    </header>
    {customerReviews.length > 0 && <ReviewCarousel reviews={customerReviews}/>}
    {yohac.caseStudies.map(item=><article key={item.initials + item.quote} className={s.caseStudy}>
      <div className={s.casePhotos}>
        <figure><Photo photo={item.before} sizes="240px"/><figcaption>Before</figcaption></figure>
        <figure><Photo photo={item.after} sizes="240px"/><figcaption>After</figcaption></figure>
      </div>
      <h3>{item.initials}様（{item.ageGroup}）</h3>
      <p><JapaneseText>{item.concern}</JapaneseText></p>
      <blockquote><JapaneseText>{item.quote}</JapaneseText></blockquote>
      <p><JapaneseText>{item.change}</JapaneseText></p>
    </article>)}
    {customerReviews.length > 0 && <p className={`${s.fine} ${s.reviewNote}`}>お客様ご本人の感想です。感じ方には個人差があります。</p>}
    <BookingPrompt url={url} location="after-reviews"/>
  </section>;
}

function TrialDetails() {
  const { trial, monitor } = yohac;
  return <section className={s.section}>
    <article className={s.card}>
      <h2 className={s.cardHeading}><JapaneseText>初回体験トレーニング</JapaneseText></h2>
      <div className={s.cardBody}>
        <p className={s.trialRate}>{trial.duration}分 {monitor.active && '通常'}{yen(trial.price)}</p>
        {monitor.active && <p className={s.trialFree}><span>モニター協力者限定</span>初回体験0円</p>}
        <ul className={s.chips}>{['カウンセリング','身体のチェック','整体×トレーニング'].map(label=><li key={label}>{label}</li>)}</ul>
        <div className={s.prose}>
          <p>まずは試してみたいという方のための体験プランです。</p>
          <p><JapaneseText>運動初心者や身体に不安がある方も、お気軽にご参加ください。</JapaneseText></p>
          <p><JapaneseText>STORES予約ページからお申し込みいただけます。</JapaneseText></p>
        </div>
      </div>
    </article>
  </section>;
}

function Pricing({ url }: { url: string }) {
  return <section className={s.section} id="price">
    <h2 className={s.sectionTitle}>コース・料金</h2>
    <CourseComparison/>
    <div className={s.priceNote}>
      <ul className={s.chips}><li>入会金・月会費なし</li><li>都度払いOK</li><li>回数券の有効期限は{yohac.ticketValidityMonths}ヶ月</li></ul>
      <p><JapaneseText>整体のみのご利用も可能です。</JapaneseText></p>
    </div>
    <BookingPrompt url={url} location="after-pricing"/>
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
        <div><dt>国家資格</dt><dd><JapaneseText>{yohac.qualifications.join('・')}</JapaneseText></dd></div>
        <div><dt>その他の資格</dt><dd>{yohac.otherQualifications.join('・')}</dd></div>
      </dl>
      <div className={s.prose}>{yohac.greeting.map(p=><p key={p}><JapaneseText>{p}</JapaneseText></p>)}</div>
    </article>
  </section>;
}

function Access({url}: {url: string}) {
  return <section className={s.section} id="access">
    <h2 className={s.sectionTitle}>ご利用エリア</h2>
    <article className={s.access}>
      {yohac.facility && <Photo photo={yohac.facility}/>}
      <h3>{yohac.name}</h3>
      <p><JapaneseText>整体×パーソナルトレーニング</JapaneseText></p>
      <dl className={s.areas}>{yohac.areas.map((area,i)=><div key={area}>
        <dt>{i===0?'メインエリア':'サブエリア'}</dt><dd><MapPin size={17} aria-hidden="true"/>{area}</dd>
      </div>)}</dl>
      <p><JapaneseText>各エリアのレンタルジムを利用してサービスを提供しています。</JapaneseText></p>
      <ul className={s.chips}><li>完全予約制</li><li>マンツーマン指導</li></ul>
      <p><JapaneseText>STORES予約ページからご希望の日程をお申し込みください。</JapaneseText><br/>日程調整後、ご予約を確定いたします。</p>
      <Booking url={url} location="access" showCondition/>
    </article>
  </section>;
}

function Flow() {
  return <section className={s.section}>
    <h2 className={s.band}>初回体験の流れ</h2>
    <ol className={s.flow}>{yohac.flow.map((step,i)=><li key={step.title}>
      <span>STEP <b>{number(i)}</b></span>
      <div><h3><JapaneseText>{step.title}</JapaneseText></h3><p><JapaneseText>{step.description}</JapaneseText></p></div>
    </li>)}</ol>
  </section>;
}

function FAQ() {
  return <section className={s.section} id="faq">
    <h2 className={s.sectionTitle}>よくある質問</h2>
    <div className={s.faq}>{yohac.faq.map(({question,answer},i)=><article key={question}>
      <h3><span className={s.questionMark} aria-hidden="true">?</span><span><JapaneseText>{question}</JapaneseText></span></h3>
      <p><JapaneseText>{i===7
        ? `初回体験は${yohac.trial.duration}分${yen(yohac.trial.price)}です。${yohac.monitor.active ? `姿勢・動作の撮影、体験後のアンケート、YOHACのLP・SNSへの掲載にご協力いただけるモニターの方は、無料でご体験いただけます。${yohac.monitor.externalReviewNotice}` : ''}`
        : answer}</JapaneseText></p>
    </article>)}</div>
  </section>;
}

function Final({url}: {url: string}) {
  const { trial, monitor } = yohac;
  return <section className={s.final} id="monitor">
    <div className={s.intro}>
      <p>運動した方がいいのは分かっている。<br/>でも、何をすればいいか分からない。<br/>自分一人では続かない。</p>
      <p>そんな毎日を変えるために<wbr/>まずは一歩を踏み出してみませんか？</p>
      <h2>その場しのぎのケアから<br/><JapaneseText>卒業する身体づくり。</JapaneseText></h2>
      <p><span className={s.phrase}>仕事終わりに、</span><span className={s.phrase}>好きなことを楽しめる身体へ。</span></p>
    </div>
    <div className={s.finalOffer}>
      <p>初回{trial.duration}分体験 <span>{monitor.active && '通常'}{yen(trial.price)}</span></p>
      {monitor.active && <>
        <h3>モニター協力者限定<br/><strong>初回体験無料</strong></h3>
        <div className={s.conditions}>
          <h4>モニター協力条件</h4>
          <ul>{monitor.requirements.map(item=><li key={item}>{item}</li>)}</ul>
          <p className={s.fine}>{monitor.externalReviewNotice}<br/>※顔出しの有無や掲載内容については事前にご相談させていただきます。</p>
        </div>
      </>}
      <ul className={s.chips}><li>入会金・月会費なし</li><li>無理な勧誘なし</li><li>運動初心者歓迎</li></ul>
      <Booking url={url} location="final" showCondition/>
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
      <div className={s.section}>
        <TrialBanner>
          <JapaneseText>カウンセリング・身体のチェックから</JapaneseText><br/>
          <JapaneseText>整体・トレーニングまで体験できます！</JapaneseText>
        </TrialBanner>
      </div>
      {sections.concerns && <Concerns/>}
      {sections.features && <div className={s.section}><Stories/></div>}
      {sections.recommendations && <Recommendations/>}
      <section className={s.section}>
        <TrialBanner featured><JapaneseText>身体のケアから運動まで</JapaneseText><br/><JapaneseText>国家資格者がマンツーマンでサポート！</JapaneseText></TrialBanner>
        {sections.reasons && <>
          <header className={s.intro}>
            <h2>YOHACが選ばれる3つの理由</h2>
            <p><JapaneseText>整体だけでも、筋トレだけでもない。</JapaneseText><br/><JapaneseText>運動の大切さは分かっていても一人では始められない方のための身体づくりをサポートします。</JapaneseText></p>
          </header>
          <Stories numbered/>
          <BookingPrompt url={url} location="reasons"/>
        </>}
      </section>
      <SessionReels/>
      <div className={s.section}><TrialBanner>運動を始めたいけど、なかなか一歩を踏み出せない方へ。まずは{yohac.trial.duration}分の体験から始めてみませんか？</TrialBanner></div>
      {sections.reviews && <Reviews url={url}/>}
      {sections.trial && <TrialDetails/>}
      {sections.pricing && <Pricing url={url}/>}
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
    <MobileBookingVisibility className={s.fixed} heroId="yohac-hero">
      <Booking url={url} location="mobile-fixed" showCondition/>
    </MobileBookingVisibility>
  </div>;
}
