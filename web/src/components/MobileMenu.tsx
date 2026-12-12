'use client';

import NextLink from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Close, Menu } from './Icons';
import styles from './MobileMenu.module.css';
import headerStyles from './Header.module.css';

type Props = {
  links: { label: string; href: string }[];
  words: { open: string; close: string; menu: string };
};

/** The menu button and full-screen menu on small screens (0.0 Mobile navigation wireframe). Sub-menus come in a later phase. */
export function MobileMenu({ links, words }: Props) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <div className={styles.wrap}>
      <button ref={toggleRef} type="button" className={headerStyles.iconButton}
        aria-expanded={open} aria-controls={id} onClick={() => setOpen(true)}>
        <Menu /><span className="visually-hidden">{words.open}</span>
      </button>
      <div id={id} className={styles.panel} hidden={!open} role="dialog" aria-modal="true" aria-label={words.menu}>
        <div className={styles.top}>
          <button ref={closeRef} type="button" className={headerStyles.iconButton} onClick={() => setOpen(false)}>
            <Close /><span className="visually-hidden">{words.close}</span>
          </button>
        </div>
        <nav aria-label={words.menu}>
          <ul className={styles.list}>
            {links.map((link) => (
              <li key={link.href}>
                <NextLink href={link.href} className={styles.link} onClick={() => setOpen(false)}>
                  {link.label}<ArrowRight />
                </NextLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
