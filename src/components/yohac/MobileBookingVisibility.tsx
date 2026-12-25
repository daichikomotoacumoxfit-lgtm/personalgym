'use client';

import { useEffect, useState, type ReactNode } from 'react';

export function MobileBookingVisibility({ className, heroId, children }: {
  className: string;
  heroId: string;
  children: ReactNode;
}) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(heroId);
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setPastHero(entry.boundingClientRect.bottom <= 0);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [heroId]);

  return <div className={className} hidden={!pastHero}>{children}</div>;
}
