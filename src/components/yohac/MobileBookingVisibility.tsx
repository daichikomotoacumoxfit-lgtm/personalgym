'use client';

import { useEffect, useState, type ReactNode } from 'react';

export function MobileBookingVisibility({ className, heroId, children }: {
  className: string;
  heroId: string;
  children: ReactNode;
}) {
  const [showBooking, setShowBooking] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;

    const inlineBookings = hero.parentElement?.querySelectorAll('a[data-booking]');
    const visibleBookings = new Set<Element>();
    let pastHero = false;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === hero) pastHero = entry.boundingClientRect.bottom <= 0;
        else if (entry.intersectionRatio >= .25) visibleBookings.add(entry.target);
        else visibleBookings.delete(entry.target);
      }
      setShowBooking(pastHero && visibleBookings.size === 0);
    }, { threshold: [0, .25] });

    observer.observe(hero);
    inlineBookings?.forEach(link => observer.observe(link));
    return () => observer.disconnect();
  }, [heroId]);

  return <div className={className} hidden={!showBooking}>{children}</div>;
}
