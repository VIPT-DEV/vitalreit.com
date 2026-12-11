/** The parts of Strapi's REST responses the site reads. Field names match cms/src/api and cms/src/components. */

export type Media = { url: string; alternativeText?: string | null; width?: number; height?: number };
export type Link = { label: string; url: string; openInNewTab?: boolean };
export type Card = { title: string; text?: string | null; link?: Link | null };
export type Stat = { value: string; label: string };
export type Chart = { title: string; segments: { label: string; percent: number | string }[] };
export type RegionFigures = { region: string; properties?: string; grossLeasableArea?: string; assetsUnderManagement?: string };
export type Seo = { metaTitle?: string | null; metaDescription?: string | null; noindex?: boolean } | null;

export type Global = {
  siteName: string;
  tagline?: string | null;
  copyright?: string | null;
  headerNav: Link[];
  footerNav: Link[];
  externalLinks: Link[];
  socialLinks: { platform: string; url: string }[];
  newsletter?: { heading?: string; text?: string; buttonLabel?: string; consent?: Blocks } | null;
  supportCards: Card[];
  irContact?: {
    heading?: string; intro?: string; email?: string; phone?: string;
    person?: { name: string; title?: string; photo?: Media | null } | null;
  } | null;
};

export type KeyFigures = {
  assetsUnderManagement?: Stat | null;
  propertyCount?: Stat | null;
  grossLeasableArea?: Stat | null;
  regionalSpread?: Chart | null;
  assetMix?: Chart | null;
  regions: RegionFigures[];
  figuresNote?: string | null;
};

export type PropertySummary = { slug: string; name: string; city: string; country: string; images?: Media[] | null };
export type NewsSummary = { documentId: string; slug: string; title: string; date: string; type: string; topics?: { name: string }[] };

/** Strapi "blocks" rich text (paragraphs with text and link children). */
export type Blocks = { type: string; children: { type: string; text?: string; url?: string; children?: { text: string }[] }[] }[];

export type Section =
  | { __component: 'sections.hero'; id: number; heading: string; intro?: string; image?: Media | null; link?: Link | null; quickLinks: Card[] }
  | { __component: 'sections.key-figures'; id: number; heading?: string; intro?: string; showAssetsUnderManagement: boolean; showPropertyCount: boolean;
      showGrossLeasableArea: boolean; showRegionalSpread: boolean; showAssetMix: boolean; showRegions: boolean }
  | { __component: 'sections.featured'; id: number; heading?: string; intro?: string; link?: Link | null; layout: 'Rows' | 'Carousel';
      source: 'Chosen items' | 'Properties in development';
      items: { id: number; title?: string; subtitle?: string; text?: string; image?: Media | null; link?: Link | null; property?: PropertySummary | null }[] }
  | { __component: 'sections.latest-news'; id: number; heading?: string; link?: Link | null; count: number }
  | { __component: 'sections.site-block'; id: number; block: 'Investor Relations contact' | 'Leasing and tenant support' }
  | { __component: string; id: number };

export type Homepage = { title: string; sections: Section[]; seo?: Seo };
