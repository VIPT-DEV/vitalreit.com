'use client';

import NextLink from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Close, Menu } from './Icons';
import styles from './MobileMenu.module.css';
import headerStyles from './Header.module.css';

type MenuLink = { label: string; href: string; newTab?: boolean };
type Props = {
  items: (MenuLink & { subLinks: MenuLink[] })[];
  search: string;
  words: { open: string; close: string; menu: string; back: string; search: string };
};

/**
 * The menu button and full-screen menu on small screens (0.0 Mobile navigation wireframe).
 * An item with sub-links opens a second panel: "← Back", the item's name (a link to its own page) and its sub-links.
 */
export function MobileMenu({ items, search, words }: Props) {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<number | null>(null);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const lastSub = useRef<number | null>(null);

  const close = () => { setOpen(false); setSub(null); };

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setSub(null); } };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  // Moving between panels: focus "Back" in a sub-panel; on the way back, the item that opened it.
  useEffect(() => {
    if (!open) return;
    if (sub !== null) backRef.current?.focus();
    else if (lastSub.current !== null) listRef.current?.querySelectorAll<HTMLElement>(':scope > li > *')[lastSub.current]?.focus();
    lastSub.current = sub;
  }, [sub, open]);

  const renderLink = (link: MenuLink, className: string, arrow: boolean) => {
    const content = <>{link.label}{arrow && <ArrowRight />}</>;
    return link.newTab
      ? <a href={link.href} className={className} target="_blank" rel="noopener noreferrer" onClick={close}>{content}</a>
      : <NextLink href={link.href} className={className} onClick={close}>{content}</NextLink>;
  };
  const current = sub === null ? null : items[sub];

  return (
    <div className={styles.wrap}>
      <button ref={toggleRef} type="button" className={headerStyles.iconButton}
        aria-expanded={open} aria-controls={id} onClick={() => setOpen(true)}>
        <Menu /><span className="visually-hidden">{words.open}</span>
      </button>
      <div id={id} className={styles.panel} hidden={!open} role="dialog" aria-modal="true" aria-label={words.menu}>
        <div className={styles.top}>
          <button ref={closeRef} type="button" className={headerStyles.iconButton} onClick={close}>
            <Close /><span className="visually-hidden">{words.close}</span>
          </button>
        </div>
        <nav aria-label={words.menu}>
          {current ? (
            <>
              <button ref={backRef} type="button" className={styles.back} onClick={() => setSub(null)}>
                <ArrowLeft />{words.back}
              </button>
              {renderLink(current, styles.subHeading, false)}
              <ul className={styles.list}>
                {current.subLinks.map((link) => <li key={link.href}>{renderLink(link, `${styles.link} ${styles.subLink}`, false)}</li>)}
              </ul>
            </>
          ) : (
            <ul ref={listRef} className={styles.list}>
              {items.map((item, i) => (
                <li key={item.href}>
                  {item.subLinks.length ? (
                    <button type="button" className={styles.link} onClick={() => setSub(i)}>{item.label}<ArrowRight /></button>
                  ) : renderLink(item, styles.link, false)}
                </li>
              ))}
              <li>{renderLink({ label: words.search, href: search }, styles.link, true)}</li>
            </ul>
          )}
        </nav>
      </div>
    </div>
  );
}
