'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown } from './Icons';
import styles from './Header.module.css';

/**
 * A main menu item with sub-links (About Us ⌄). Opens on click so it works the same by mouse, keyboard and touch;
 * Escape, a click elsewhere, tabbing away or choosing a link closes it. The links come from the Header as children.
 */
export function NavDropdown({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => !wrapRef.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className={styles.dropdown}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setOpen(false)}>
      <button ref={buttonRef} type="button" className={styles.navLink} aria-expanded={open} aria-controls={id}
        onClick={() => setOpen((o) => !o)}>
        {label}<ChevronDown className={styles.chevron} />
      </button>
      <div id={id} className={styles.panel} hidden={!open}
        onClick={(e) => (e.target as Element).closest('a') && setOpen(false)}>
        {children}
      </div>
    </div>
  );
}
