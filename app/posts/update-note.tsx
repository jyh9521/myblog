import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkBreaks from 'remark-breaks';
import { remarkTextStyles } from './markdown-utils';
import { externalLinkProps } from '../../lib/external-links';

/** Compact notes sit in clickable cards, so links become plain text and large blocks are dropped. */
export default function UpdateNote({ note, compact = false }: { note: string; compact?: boolean }) {
  if (!note.trim()) return null;
  return <div className={compact ? 'note-md note-md-compact' : 'note-md'}><ReactMarkdown
    remarkPlugins={[remarkGfm, remarkBreaks, remarkTextStyles]}
    disallowedElements={compact ? ['img', 'table', 'hr'] : undefined}
    components={{ a: ({ href, children, title }) => compact ? <span>{children}</span> : <a href={href} title={title} {...externalLinkProps(href)}>{children}</a> }}
  >{note}</ReactMarkdown></div>;
}
