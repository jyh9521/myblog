import { hasLocalAsset, type Post } from './posts';

export type HomeContent = {
  featured: Post | null;
  updates: Post[];
  feed: Post[];
};

function validDate(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? value : '';
}

export type PostSaves = ReadonlyMap<string, number>;

const saveDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' });

/** Latest of the publication date, the recorded update date and the last committed save. */
export function homePostDate(post: Post, saves?: PostSaves): string {
  const saved = saves?.get(post.slug);
  return [validDate(post.date), validDate(post.updatedAt), saved ? saveDay.format(new Date(saved * 1000)) : '']
    .reduce((latest, date) => date > latest ? date : latest);
}

/** Strip Markdown blockquote markers that authors use in front-matter descriptions. */
export function stripQuoteMarkers(value: string): string {
  return value.replace(/^[ \t]*(?:>[ \t]*)+/gm, '').trim();
}

const plainText = (value: string) => stripQuoteMarkers(value).replace(/\s+/g, ' ').trim();

/** One-line description for metadata and feeds; protected articles never expose authored text. */
export function plainDescription(post: Post): string {
  return post.visibility === 'password' ? '这篇文章需要密码访问。' : plainText(post.description);
}

/** Markdown update note for listings; empty when there is nothing readable or the article is protected. */
export function listingNote(post: Post): string {
  return post.visibility !== 'password' && plainText(post.updateNote) ? post.updateNote : '';
}

/** Listing summaries come from authored metadata, never the article body. */
export function updateSummary(post: Post): string {
  if (post.visibility === 'password') return '这篇文章需要密码访问。';
  return plainText(post.updateNote) || plainText(post.description) || '阅读全文，查看完整内容。';
}

/** Most recently saved first: a covered lead article, three recent entries, and a feed of every other article. */
export function buildHomeContent(posts: readonly Post[], saves: PostSaves = new Map()): HomeContent {
  const seen = new Set<string>();
  const listed = posts
    .filter(post => post.visibility === 'public' || post.visibility === 'password')
    .sort((a, b) => homePostDate(b, saves).localeCompare(homePostDate(a, saves))
      || (saves.get(b.slug) || 0) - (saves.get(a.slug) || 0)
      || a.slug.localeCompare(b.slug))
    .filter(post => {
      if (seen.has(post.slug)) return false;
      seen.add(post.slug);
      return true;
    });

  const featured = listed
    .find(post => post.visibility === 'public' && validDate(post.date) && hasLocalAsset(post.cover)) || null;
  const remaining = listed.filter(post => post.slug !== featured?.slug);
  // The feed lists every article except the lead; recent updates are a changelog, not a partition.
  return { featured, updates: remaining.slice(0, 3), feed: remaining };
}
