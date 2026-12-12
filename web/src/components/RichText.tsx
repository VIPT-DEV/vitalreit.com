import type { Locale } from '@/lib/i18n';
import type { Block, Blocks, InlineNode, ListItem } from '@/lib/types';
import { Media } from './Media';
import { SmartLink } from './SmartLink';
import styles from './RichText.module.css';

/**
 * Strapi's "blocks" rich text as HTML: paragraphs, headings, lists, quotes, code and images, with bold, italic,
 * underline, strikethrough, inline code and links. Links go through SmartLink, so internal ones get the language prefix.
 * Headings typed as "Heading 1" are shown as h2: the page title is the only h1.
 */
export function RichText({ blocks, lang, className = '' }: { blocks?: Blocks | null; lang: Locale; className?: string }) {
  if (!blocks?.length) return null;
  return <div className={`${styles.richText} ${className}`}>{blocks.map((block, i) => <BlockNode key={i} block={block} lang={lang} />)}</div>;
}

function BlockNode({ block, lang }: { block: Block; lang: Locale }) {
  switch (block.type) {
    case 'paragraph': return <p><Inline nodes={block.children} lang={lang} /></p>;
    case 'quote': return <blockquote><Inline nodes={block.children} lang={lang} /></blockquote>;
    case 'code': return <pre><code><Inline nodes={block.children} lang={lang} /></code></pre>;
    case 'heading': {
      const Tag = `h${Math.min(Math.max(block.level, 2), 6)}` as 'h2';
      return <Tag><Inline nodes={block.children} lang={lang} /></Tag>;
    }
    case 'list': return <List block={block} lang={lang} />;
    case 'image': return <Media media={block.image} lang={lang} className={styles.image} />;
    default: return null;
  }
}

function List({ block, lang }: { block: Extract<Block, { type: 'list' }>; lang: Locale }) {
  const Tag = block.format === 'ordered' ? 'ol' : 'ul';
  return (
    <Tag>
      {block.children.map((item, i) => item.type === 'list'
        ? <li key={i} className={styles.nested}><List block={item} lang={lang} /></li>
        : <li key={i}><Inline nodes={(item as ListItem).children} lang={lang} /></li>)}
    </Tag>
  );
}

function Inline({ nodes, lang }: { nodes: InlineNode[]; lang: Locale }) {
  return nodes.map((node, i) => {
    if (node.type === 'link') {
      const label = node.children.map((c) => (c.type === 'text' ? c.text : '')).join('') || node.url;
      return <SmartLink key={i} lang={lang} link={{ label, url: node.url }}><Inline nodes={node.children} lang={lang} /></SmartLink>;
    }
    let content: React.ReactNode = node.text;
    // Line breaks typed with Shift+Enter arrive as "\n" inside the text.
    if (node.text.includes('\n')) content = node.text.split('\n').flatMap((part, j) => (j ? [<br key={j} />, part] : [part]));
    if (node.code) content = <code>{content}</code>;
    if (node.bold) content = <strong>{content}</strong>;
    if (node.italic) content = <em>{content}</em>;
    if (node.underline) content = <u>{content}</u>;
    if (node.strikethrough) content = <s>{content}</s>;
    return <span key={i}>{content}</span>;
  });
}
