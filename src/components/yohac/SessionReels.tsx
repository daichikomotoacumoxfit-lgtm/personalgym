import { ArrowUpRight } from 'lucide-react';
import { instagramSessionReels, yohacInstagramProfile } from '@/content/yohac-instagram';
import s from './YohacLanding.module.css';

export function SessionReels() {
  if (!instagramSessionReels.length) return null;

  return (
    <section className={s.section} aria-labelledby="yohac-sessions-title">
      <header className={s.intro}>
        <p className={s.kicker}>SESSION</p>
        <h2 id="yohac-sessions-title">実際のセッション風景</h2>
        <p>身体を整え、動かし、鍛える。<br/>実際の指導風景をご覧ください。</p>
      </header>

      <ul className={s.sessionReels} aria-label="Instagramのセッション動画" tabIndex={0}>
        {instagramSessionReels.map((postUrl, index) => {
          const embedUrl = new URL(postUrl);
          embedUrl.pathname = embedUrl.pathname.replace(/\/?$/, '/embed/');
          embedUrl.search = '';
          embedUrl.hash = '';

          return (
            <li className={s.sessionReel} key={postUrl}>
              <iframe
                src={embedUrl.href}
                title={`Instagramのセッション動画 ${index + 1}`}
                loading="lazy"
                allow="autoplay 'none'"
                allowFullScreen
              />
              <a className={s.sessionLink} href={postUrl} target="_blank" rel="noopener noreferrer"
                aria-label={`セッション動画 ${index + 1} の元投稿をInstagramで見る`}>
                Instagramで元投稿を見る <ArrowUpRight size={15} aria-hidden="true"/>
              </a>
            </li>
          );
        })}
      </ul>

      <p className={s.sessionsProfile}>
        <a className={s.sessionLink} href={yohacInstagramProfile} target="_blank" rel="noopener noreferrer">
          Instagramでもっと見る <ArrowUpRight size={17} aria-hidden="true"/>
        </a>
      </p>
    </section>
  );
}
