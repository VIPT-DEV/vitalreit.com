import type { Schema, Struct } from '@strapi/strapi';

export interface ElementsCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_cards';
  info: {
    description: 'A title, short text and an optional link.';
    displayName: 'Card';
    icon: 'apps';
  };
  attributes: {
    link: Schema.Attribute.Component<'shared.link', false>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsDocumentHighlight extends Struct.ComponentSchema {
  collectionName: 'components_elements_document_highlights';
  info: {
    description: 'One featured document, e.g. the latest sustainability report, with optional other language editions.';
    displayName: 'Highlighted document';
    icon: 'file';
  };
  attributes: {
    file: Schema.Attribute.Media<'files'>;
    otherEditions: Schema.Attribute.Component<'elements.download', true>;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ElementsDownload extends Struct.ComponentSchema {
  collectionName: 'components_elements_downloads';
  info: {
    description: 'A downloadable file, or a URL if the document lives elsewhere.';
    displayName: 'Download';
    icon: 'download';
  };
  attributes: {
    file: Schema.Attribute.Media<'files' | 'images'>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface ElementsDownloadGroup extends Struct.ComponentSchema {
  collectionName: 'components_elements_download_groups';
  info: {
    description: 'A titled list of downloads.';
    displayName: 'Download group';
    icon: 'folder';
  };
  attributes: {
    items: Schema.Attribute.Component<'elements.download', true>;
    title: Schema.Attribute.String;
  };
}

export interface ElementsFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_faq_items';
  info: {
    description: 'A question and its answer.';
    displayName: 'FAQ item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Blocks & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsFeatureItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_feature_items';
  info: {
    description: 'An image with a title, subtitle, text and link. Pick a property to fill in anything left blank from that property.';
    displayName: 'Feature item';
    icon: 'star';
  };
  attributes: {
    image: Schema.Attribute.Media<'images'>;
    link: Schema.Attribute.Component<'shared.link', false>;
    property: Schema.Attribute.Relation<'oneToOne', 'api::property.property'>;
    subtitle: Schema.Attribute.String;
    text: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SectionsCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_grids';
  info: {
    description: 'Cards with a heading. Layout: Cards (boxes in a row), Columns beside heading, or List (stacked rows).';
    displayName: 'Card grid';
    icon: 'apps';
  };
  attributes: {
    cards: Schema.Attribute.Component<'elements.card', true>;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    layout: Schema.Attribute.Enumeration<
      ['Cards', 'Columns beside heading', 'List']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Cards'>;
    link: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface SectionsCta extends Struct.ComponentSchema {
  collectionName: 'components_sections_ctas';
  info: {
    description: 'A heading, short text and a button. Boxed puts it on a shaded panel.';
    displayName: 'Call to action';
    icon: 'cursor';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    link: Schema.Attribute.Component<'shared.link', false>;
    style: Schema.Attribute.Enumeration<['Plain', 'Boxed']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Plain'>;
    text: Schema.Attribute.Text;
  };
}

export interface SectionsDownloads extends Struct.ComponentSchema {
  collectionName: 'components_sections_downloads';
  info: {
    description: 'Document downloads: an optional highlighted document and titled groups of files.';
    displayName: 'Downloads';
    icon: 'download';
  };
  attributes: {
    groups: Schema.Attribute.Component<'elements.download-group', true>;
    heading: Schema.Attribute.String;
    highlight: Schema.Attribute.Component<'elements.document-highlight', false>;
    intro: Schema.Attribute.Text;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    description: 'Frequently asked questions, shown as an accordion.';
    displayName: 'FAQ';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'elements.faq-item', true>;
  };
}

export interface SectionsFeatured extends Struct.ComponentSchema {
  collectionName: 'components_sections_featureds';
  info: {
    description: 'Featured properties, projects or stories. Source "Properties in development" lists every property whose stage is not Completed, and ignores the items below.';
    displayName: 'Featured items';
    icon: 'star';
  };
  attributes: {
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'elements.feature-item', true>;
    layout: Schema.Attribute.Enumeration<['Rows', 'Carousel']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Rows'>;
    link: Schema.Attribute.Component<'shared.link', false>;
    source: Schema.Attribute.Enumeration<
      ['Chosen items', 'Properties in development']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Chosen items'>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heros';
  info: {
    description: 'The top of a page: heading, intro, image, a link and optional quick-link cards.';
    displayName: 'Hero';
    icon: 'picture';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    intro: Schema.Attribute.Text;
    link: Schema.Attribute.Component<'shared.link', false>;
    quickLinks: Schema.Attribute.Component<'elements.card', true>;
  };
}

export interface SectionsLatestNews extends Struct.ComponentSchema {
  collectionName: 'components_sections_latest_news';
  info: {
    description: 'The most recent news items, newest first.';
    displayName: 'Latest news';
    icon: 'bell';
  };
  attributes: {
    count: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 12;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<5>;
    heading: Schema.Attribute.String;
    link: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface SectionsLogoWall extends Struct.ComponentSchema {
  collectionName: 'components_sections_logo_walls';
  info: {
    description: 'Logos of chosen Healthcare Partners, in the order picked.';
    displayName: 'Logo wall';
    icon: 'grid';
  };
  attributes: {
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    partners: Schema.Attribute.Relation<'oneToMany', 'api::partner.partner'>;
  };
}

export interface SectionsMediaList extends Struct.ComponentSchema {
  collectionName: 'components_sections_media_lists';
  info: {
    description: 'A heading and a list of items beside one image.';
    displayName: 'List with image';
    icon: 'layout';
  };
  attributes: {
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'elements.card', true>;
    link: Schema.Attribute.Component<'shared.link', false>;
  };
}

export interface SectionsRichText extends Struct.ComponentSchema {
  collectionName: 'components_sections_rich_texts';
  info: {
    description: 'Free-form text with headings, lists and links.';
    displayName: 'Rich text';
    icon: 'feather';
  };
  attributes: {
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    description: 'A menu link: the text shown, where it goes (/path or https://...), and whether it opens in a new tab.';
    displayName: 'Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Search and social sharing settings. Empty fields fall back to the page title and the Global default SEO.';
    displayName: 'SEO';
    icon: 'search';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'elements.card': ElementsCard;
      'elements.document-highlight': ElementsDocumentHighlight;
      'elements.download': ElementsDownload;
      'elements.download-group': ElementsDownloadGroup;
      'elements.faq-item': ElementsFaqItem;
      'elements.feature-item': ElementsFeatureItem;
      'sections.card-grid': SectionsCardGrid;
      'sections.cta': SectionsCta;
      'sections.downloads': SectionsDownloads;
      'sections.faq': SectionsFaq;
      'sections.featured': SectionsFeatured;
      'sections.hero': SectionsHero;
      'sections.latest-news': SectionsLatestNews;
      'sections.logo-wall': SectionsLogoWall;
      'sections.media-list': SectionsMediaList;
      'sections.rich-text': SectionsRichText;
      'shared.link': SharedLink;
      'shared.seo': SharedSeo;
    }
  }
}
