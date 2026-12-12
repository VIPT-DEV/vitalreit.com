'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from './Icons';
import styles from './Carousel.module.css';

/**
 * A row of cards that scrolls sideways: by swipe, trackpad, keyboard (Tab moves through the cards)
 * or the previous / next buttons. Without JavaScript it is still a scrollable row.
 */
export function Carousel({ children, label, words }: { children: React.ReactNode; label: string; words: { previous: string; next: string } }) {
  const track = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 2);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { el.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [update]);

  const scroll = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (el && card) el.scrollBy({ left: direction * (card.offsetWidth + 16) });
  };

  return (
    <div>
      <ul ref={track} className={styles.track} aria-label={label}>{children}</ul>
      {!(atStart && atEnd) && (
        <div className={styles.controls}>
          <button type="button" className={styles.button} onClick={() => scroll(-1)} disabled={atStart}>
            <ArrowLeft /><span className="visually-hidden">{words.previous}</span>
          </button>
          <button type="button" className={styles.button} onClick={() => scroll(1)} disabled={atEnd}>
            <ArrowRight /><span className="visually-hidden">{words.next}</span>
          </button>
        </div>
      )}
    </div>
  );
}
