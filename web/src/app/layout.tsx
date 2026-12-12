import { Inter } from 'next/font/google';
import { DEFAULT_LOCALE } from '@/lib/i18n';
import '@/styles/tokens.css';
import '@/styles/globals.css';

/** The site font, served from the site itself (no request to Google from visitors). Change it here for a new brand font. */
const font = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

/**
 * The root layout: only <html> and <body>. The header, footer and page metadata come from app/[lang]/layout.tsx.
 * It sits outside app/[lang] so that the 404 pages render normally (see the Phase 4a PR).
 * The language is fixed to the default for now; see src/lib/i18n.ts for switching French on.
 */
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={DEFAULT_LOCALE} className={font.variable}>
      <body>{children}</body>
    </html>
  );
}
