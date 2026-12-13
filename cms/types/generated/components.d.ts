import type { Schema, Struct } from '@strapi/strapi';

export interface ArticleCallout extends Struct.ComponentSchema {
  collectionName: 'components_article_callouts';
  info: {
    description: 'A highlighted box with a heading and short text.';
    displayName: 'Callout box';
    icon: 'information';
  };
  attributes: {
    heading: Schema.Attribute.String;
    text: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ArticleMedia extends Struct.ComponentSchema {
  collectionName: 'components_article_medias';
  info: {
    description: 'An image or video file, or a video link (YouTube, Vimeo), with an optional caption. Use either the file or the link.';
    displayName: 'Image or video';
    icon: 'picture';
  };
  attributes: {
    caption: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'videos'>;
    videoUrl: Schema.Attribute.String;
  };
}

export interface ArticleQuote extends Struct.ComponentSchema {
  collectionName: 'components_article_quotes';
  info: {
    description: 'A pull quote and who said it, e.g. "Jane Smith, Chief Executive Officer".';
    displayName: 'Quote';
    icon: 'quote';
  };
  attributes: {
    attribution: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ArticleText extends Struct.ComponentSchema {
  collectionName: 'components_article_texts';
  info: {
    description: 'Paragraphs, headings, lists and links.';
    displayName: 'Text';
    icon: 'feather';
  };
  attributes: {
    body: Schema.Attribute.Blocks & Schema.Attribute.Required;
  };
}

export interface ElementsAnalyst extends Struct.ComponentSchema {
  collectionName: 'components_elements_analysts';
  info: {
    description: 'A firm covering Vital and its analyst.';
    displayName: 'Analyst';
    icon: 'user';
  };
  attributes: {
    analyst: Schema.Attribute.String;
    firm: Schema.Attribute.String & Schema.Attribute.Required;
    logo: Schema.Attribute.Media<'images'>;
    url: Schema.Attribute.String;
  };
}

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

export interface ElementsChart extends Struct.ComponentSchema {
  collectionName: 'components_elements_charts';
  info: {
    description: 'A donut chart: a title and its segments. The segment percentages should add up to 100.';
    displayName: 'Chart';
    icon: 'chartPie';
  };
  attributes: {
    segments: Schema.Attribute.Component<'elements.chart-segment', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsChartSegment extends Struct.ComponentSchema {
  collectionName: 'components_elements_chart_segments';
  info: {
    description: 'One slice of a donut chart. The percentages in a chart should add up to 100.';
    displayName: 'Chart segment';
    icon: 'chartPie';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    percent: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 100;
          min: 0;
        },
        number
      >;
  };
}

export interface ElementsContactCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_contact_cards';
  info: {
    description: 'A contact block: heading, intro, a person (photo, name and title come from their profile), email and phone.';
    displayName: 'Contact card';
    icon: 'user';
  };
  attributes: {
    email: Schema.Attribute.Email;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    person: Schema.Attribute.Relation<'oneToOne', 'api::person.person'>;
    phone: Schema.Attribute.String;
  };
}

export interface ElementsDetailRow extends Struct.ComponentSchema {
  collectionName: 'components_elements_detail_rows';
  info: {
    description: 'One row of a details table: a label and its value, e.g. "Transit Access" and "Bus and public transit".';
    displayName: 'Detail row';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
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
    icon: 'attachment';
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

export interface ElementsNewsletter extends Struct.ComponentSchema {
  collectionName: 'components_elements_newsletters';
  info: {
    description: 'The "Investor Quarterly Update" sign-up shown above the footer on every page.';
    displayName: 'Newsletter sign-up';
    icon: 'envelop';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    consent: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
    text: Schema.Attribute.Text;
  };
}

export interface ElementsRegionFigures extends Struct.ComponentSchema {
  collectionName: 'components_elements_region_figures';
  info: {
    description: 'Figures for one region card, e.g. Canada: 46 properties, 3.0M sq. ft., $1.1B.';
    displayName: 'Region figures';
    icon: 'globe';
  };
  attributes: {
    assetsUnderManagement: Schema.Attribute.String;
    grossLeasableArea: Schema.Attribute.String;
    properties: Schema.Attribute.String;
    region: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsResultsRow extends Struct.ComponentSchema {
  collectionName: 'components_elements_results_rows';
  info: {
    description: 'One row of the Latest results block: the text shown (e.g. "Quarterly Report") and the document type it links to. Leave the type empty for the webcast row.';
    displayName: 'Results row';
    icon: 'filePdf';
  };
  attributes: {
    isWebcast: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    reportType: Schema.Attribute.Relation<
      'oneToOne',
      'api::report-type.report-type'
    >;
  };
}

export interface ElementsSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_social_links';
  info: {
    description: 'A social media profile link, shown as an icon.';
    displayName: 'Social link';
    icon: 'link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['LinkedIn', 'Facebook', 'Instagram', 'X', 'YouTube']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsStat extends Struct.ComponentSchema {
  collectionName: 'components_elements_stats';
  info: {
    description: 'One headline number and what it measures, e.g. "$5.6B" and "Assets under management".';
    displayName: 'Stat';
    icon: 'chartBubble';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsTable extends Struct.ComponentSchema {
  collectionName: 'components_elements_tables';
  info: {
    description: 'A titled table of label and value rows, e.g. "2025 tax treatment", with an optional download link.';
    displayName: 'Table';
    icon: 'grid';
  };
  attributes: {
    download: Schema.Attribute.Component<'elements.download', false>;
    rows: Schema.Attribute.Component<'elements.detail-row', true>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsAnalysts extends Struct.ComponentSchema {
  collectionName: 'components_sections_analysts';
  info: {
    description: 'Firms and analysts covering Vital, in the order listed.';
    displayName: 'Analyst coverage';
    icon: 'briefcase';
  };
  attributes: {
    analysts: Schema.Attribute.Component<'elements.analyst', true>;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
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

export interface SectionsContactForm extends Struct.ComponentSchema {
  collectionName: 'components_sections_contact_forms';
  info: {
    description: 'The "Get in touch" form, with an image beside it. The form fields are fixed on the website; where messages are sent is set on the website, not here.';
    displayName: 'Contact form';
    icon: 'envelop';
  };
  attributes: {
    buttonLabel: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images'>;
    intro: Schema.Attribute.Text;
    successMessage: Schema.Attribute.Text;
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
    icon: 'attachment';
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

export interface SectionsInvestorEvents extends Struct.ComponentSchema {
  collectionName: 'components_sections_investor_events';
  info: {
    description: 'Events from the Investor Event type. Calendar: the next event and past events. Webcasts: past events that have a webcast link.';
    displayName: 'Investor events';
    icon: 'calendar';
  };
  attributes: {
    count: Schema.Attribute.Integer &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 24;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<6>;
    display: Schema.Attribute.Enumeration<['Calendar', 'Webcasts']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'Calendar'>;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
  };
}

export interface SectionsKeyFigures extends Struct.ComponentSchema {
  collectionName: 'components_sections_key_figures';
  info: {
    description: 'Stats and charts from the Key figures type. Tick what to show; the numbers are edited once, in Key figures.';
    displayName: 'Key figures';
    icon: 'chartBubble';
  };
  attributes: {
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    showAssetMix: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    showAssetsUnderManagement: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    showGrossLeasableArea: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    showPropertyCount: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    showRegionalSpread: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<false>;
    showRegions: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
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

export interface SectionsLatestResults extends Struct.ComponentSchema {
  collectionName: 'components_sections_latest_results';
  info: {
    description: 'Documents from the latest quarter that has any, e.g. "Q3 2026 Results". Each row picks a document type; the site finds the file. A webcast row links the results call from Investor Event.';
    displayName: 'Latest results';
    icon: 'filePdf';
  };
  attributes: {
    heading: Schema.Attribute.String;
    link: Schema.Attribute.Component<'shared.link', false>;
    rows: Schema.Attribute.Component<'elements.results-row', true>;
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

export interface SectionsMap extends Struct.ComponentSchema {
  collectionName: 'components_sections_maps';
  info: {
    description: 'A Google map with one office marked: heading, address and phone. Find the latitude and longitude by right-clicking the spot in Google Maps.';
    displayName: 'Map';
    icon: 'pinMap';
  };
  attributes: {
    address: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    latitude: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 90;
          min: -90;
        },
        number
      >;
    longitude: Schema.Attribute.Decimal &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMax<
        {
          max: 180;
          min: -180;
        },
        number
      >;
    phone: Schema.Attribute.String;
    zoom: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 20;
          min: 1;
        },
        number
      > &
      Schema.Attribute.DefaultTo<15>;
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

export interface SectionsSiteBlock extends Struct.ComponentSchema {
  collectionName: 'components_sections_site_blocks';
  info: {
    description: 'A block shared across pages and edited once, in Global: the Investor Relations contact, or the leasing and tenant support cards.';
    displayName: 'Site-wide block';
    icon: 'stack';
  };
  attributes: {
    block: Schema.Attribute.Enumeration<
      ['Investor Relations contact', 'Leasing and tenant support']
    > &
      Schema.Attribute.Required;
  };
}

export interface SectionsTables extends Struct.ComponentSchema {
  collectionName: 'components_sections_tables';
  info: {
    description: 'Text and tables, e.g. tax information. The first table is shown; the rest are folded under the "more" label. An optional card sits beside them.';
    displayName: 'Tables';
    icon: 'grid';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
    card: Schema.Attribute.Component<'elements.card', false>;
    heading: Schema.Attribute.String;
    moreLabel: Schema.Attribute.String;
    tables: Schema.Attribute.Component<'elements.table', true>;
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

export interface SharedMenuItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_menu_items';
  info: {
    description: 'A main menu item. With sub-links it opens a dropdown, and its pages show a sub-menu bar.';
    displayName: 'Menu item';
    icon: 'bulletList';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    subLinks: Schema.Attribute.Component<'shared.link', true>;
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
      'article.callout': ArticleCallout;
      'article.media': ArticleMedia;
      'article.quote': ArticleQuote;
      'article.text': ArticleText;
      'elements.analyst': ElementsAnalyst;
      'elements.card': ElementsCard;
      'elements.chart': ElementsChart;
      'elements.chart-segment': ElementsChartSegment;
      'elements.contact-card': ElementsContactCard;
      'elements.detail-row': ElementsDetailRow;
      'elements.document-highlight': ElementsDocumentHighlight;
      'elements.download': ElementsDownload;
      'elements.download-group': ElementsDownloadGroup;
      'elements.faq-item': ElementsFaqItem;
      'elements.feature-item': ElementsFeatureItem;
      'elements.newsletter': ElementsNewsletter;
      'elements.region-figures': ElementsRegionFigures;
      'elements.results-row': ElementsResultsRow;
      'elements.social-link': ElementsSocialLink;
      'elements.stat': ElementsStat;
      'elements.table': ElementsTable;
      'sections.analysts': SectionsAnalysts;
      'sections.card-grid': SectionsCardGrid;
      'sections.contact-form': SectionsContactForm;
      'sections.cta': SectionsCta;
      'sections.downloads': SectionsDownloads;
      'sections.faq': SectionsFaq;
      'sections.featured': SectionsFeatured;
      'sections.hero': SectionsHero;
      'sections.investor-events': SectionsInvestorEvents;
      'sections.key-figures': SectionsKeyFigures;
      'sections.latest-news': SectionsLatestNews;
      'sections.latest-results': SectionsLatestResults;
      'sections.logo-wall': SectionsLogoWall;
      'sections.map': SectionsMap;
      'sections.media-list': SectionsMediaList;
      'sections.rich-text': SectionsRichText;
      'sections.site-block': SectionsSiteBlock;
      'sections.tables': SectionsTables;
      'shared.link': SharedLink;
      'shared.menu-item': SharedMenuItem;
      'shared.seo': SharedSeo;
    }
  }
}
