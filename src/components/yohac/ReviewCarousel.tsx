'use client';

import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import type { CustomerReview } from '@/content/customer-reviews';
import { JapaneseText } from './JapaneseText';
import s from './ReviewCarousel.module.css';

function ReviewCard({ review }: { review: CustomerReview }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const start = review.excerpt.indexOf(review.emphasis);
  const end = start + review.emphasis.length;

  return (
    <li className={s.slide}>
      <article className={s.card}>
        <span className={s.quotation} aria-hidden="true">“</span>
        {review.age && <p className={s.age}>{review.age}</p>}
        <blockquote className={s.excerpt}>
          {start === -1 ? <JapaneseText>{review.excerpt}</JapaneseText> : <>
            <JapaneseText>{review.excerpt.slice(0, start)}</JapaneseText>
            <mark><JapaneseText>{review.excerpt.slice(start, end)}</JapaneseText></mark>
            <JapaneseText>{review.excerpt.slice(end)}</JapaneseText>
          </>}
        </blockquote>
        <button className={s.readMore} type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
          続きを読む <ArrowRight size={18} aria-hidden="true"/>
        </button>
      </article>
      <dialog ref={dialog} className={s.dialog} aria-labelledby={titleId}>
        <div className={s.dialogHeader}>
          <h3 id={titleId}><JapaneseText>{review.title}</JapaneseText></h3>
          <form method="dialog">
            <button className={s.close} aria-label="閉じる"><X size={21} aria-hidden="true"/></button>
          </form>
        </div>
        <blockquote className={s.fullQuote}><JapaneseText>{review.quote}</JapaneseText></blockquote>
      </dialog>
    </li>
  );
}

export function ReviewCarousel({ reviews }: { reviews: CustomerReview[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const trackId = useId();
  const last = reviews.length - 1;

  function goTo(index: number) {
    const track = rail.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !first || !slide) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollTo({ left: slide.offsetLeft - first.offsetLeft, behavior: reducedMotion ? 'instant' : 'smooth' });
  }

  function updatePosition(track: HTMLUListElement) {
    const slides = Array.from(track.children) as HTMLElement[];
    const target = track.scrollLeft + slides[0].offsetLeft;
    const nearest = slides.reduce(
      (best, slide, index) => Math.abs(slide.offsetLeft - target) < Math.abs(slides[best].offsetLeft - target) ? index : best, 0,
    );
    setActive(nearest);
  }

  function handleKey(event: KeyboardEvent<HTMLUListElement>) {
    if (event.target !== event.currentTarget) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
  }

  return (
    <div className={s.carousel}>
      <ul ref={rail} className={s.rail} id={trackId} tabIndex={0} aria-label="お客様の口コミ"
        onScroll={event => updatePosition(event.currentTarget)} onKeyDown={handleKey}>
        {reviews.map(review => <ReviewCard key={review.title} review={review}/>)}
      </ul>
      {last > 0 && (
        <div className={s.navigation}>
          <button className={s.arrow} type="button" aria-label="前の口コミ" aria-controls={trackId}
            disabled={active === 0} onClick={() => goTo(active - 1)}>
            <ChevronLeft size={22} aria-hidden="true"/>
          </button>
          <div className={s.progress}>
            <div className={s.dots} role="group" aria-label="口コミの表示位置">
              {reviews.map((review, index) => (
                <button key={review.title} className={s.dot} type="button" aria-label={`口コミ ${index + 1} / ${reviews.length}`}
                  aria-current={index === active ? 'true' : undefined} aria-controls={trackId} onClick={() => goTo(index)}/>
              ))}
            </div>
            <p className={s.hint}>横にスワイプ <ArrowRight size={18} aria-hidden="true"/></p>
          </div>
          <button className={s.arrow} type="button" aria-label="次の口コミ" aria-controls={trackId}
            disabled={active === last} onClick={() => goTo(active + 1)}>
            <ChevronRight size={22} aria-hidden="true"/>
          </button>
        </div>
      )}
    </div>
  );
}
