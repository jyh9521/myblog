import Link from 'next/link';
import type { Metadata } from 'next';
import ProtectedPost from '../protected-post';
import { notFound } from 'next/navigation';
import PostContent from '../post-content';
import { extractHeadings, extractImages } from '../markdown-utils';
import { getAllPosts, getPost, hasLocalAsset } from '../../../lib/posts';
import { getGames } from '../../../lib/games';
import GiscusComments from '../../comments/giscus-comments';
import { withImageSize } from '../../../lib/article-image-size';
import PostRevision from '../post-revision';
import UpdateNote from '../update-note';
import { patchSections } from '../../../lib/post-revision';
import { plainDescription, stripQuoteMarkers } from '../../../lib/home-content';

export function generateStaticParams() {
  return getAllPosts({ includeUnlisted: true }).map(post => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/posts/${post.slug}/`;
  const description = plainDescription(post) || undefined;
  const image = post.visibility === 'public' && hasLocalAsset(post.cover) ? post.cover : undefined;
  return {
    title: post.title, description, alternates: { canonical: url },
    openGraph: { type: 'article', title: post.title, description, url, publishedTime: post.date, modifiedTime: post.updatedAt || undefined, tags: post.tags, images: image ? [image] : undefined },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: post.title, description, images: image ? [image] : undefined },
    robots: post.visibility === 'public' ? { index: true, follow: true } : { index: false, follow: false }
  };
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const chronological = getAllPosts().sort((a, b) => b.date.localeCompare(a.date));
  const index = chronological.findIndex(item => item.slug === slug);
  const previous = chronological[index + 1];
  const next = index > 0 ? chronological[index - 1] : undefined;
  const related = chronological.filter(item => item.slug !== slug && item.tags.some(tag => post.tags.includes(tag)))
    .sort((a, b) => b.tags.filter(tag => post.tags.includes(tag)).length - a.tags.filter(tag => post.tags.includes(tag)).length || b.date.localeCompare(a.date))
    .slice(0, 3);
  const headings = extractHeadings(post.body);
  const patchLinks = post.visibility === 'public' && (post.tags.some(tag=>tag.includes('汉化')) || slug.endsWith('-cn')) ? patchSections(headings) : [];
  const images = extractImages(post.body).map(image => withImageSize(image));
  const games = getGames();
  return <main className="article-shell">
    <div className="container article">
      <Link className="back" href="/posts/">← 返回文章列表</Link>
      <header className="article-header">
        <div className="post-meta"><PostRevision date={post.date} updatedAt={post.updatedAt} /><span className="meta-line" />{post.tags.length ? post.tags.map(tag => <Link className="tag-link" key={tag} href={`/posts/?tag=${encodeURIComponent(tag)}`}>{tag}</Link>) : '博客'}</div>
        <h1>{post.title}</h1>
        {post.description && <p className="intro">{stripQuoteMarkers(post.description)}</p>}
        {post.updateNote.trim() && <div className="update-note"><strong>更新说明</strong><UpdateNote note={post.updateNote} /></div>}
        {post.gameSlug && <Link className="game-reference" href={`/games/${post.gameSlug}/`}>🎮 查看游戏档案与时间线 ↗</Link>}
      </header>
      {patchLinks.length > 0 && <nav className="patch-resources" aria-label="补丁与使用"><strong>补丁与使用</strong><p>下载前，请先核对文中的适用版本与安装说明。</p><div>{patchLinks.map(link=><a key={link.label} href={link.href} title={link.title}>{link.label} <span aria-hidden="true">↓</span></a>)}</div></nav>}
      {post.visibility === 'password' ? <ProtectedPost privateId={post.privateId} title={post.title} games={games} /> : <PostContent readingKey={post.visibility === 'public' ? `/posts/${slug}/` : undefined} coverMotionId={slug} body={post.body} title={post.title} headings={headings} images={images} games={games} cover={hasLocalAsset(post.cover) ? withImageSize({ src: post.cover, alt: post.title, caption: post.title, group: '封面' }) : undefined} audio={post.audio} video={post.video} attachment={post.attachment} />}
      {(previous || next) && <nav className="post-neighbor-nav" aria-label="上一篇和下一篇">
        {previous ? <Link href={`/posts/${previous.slug}/`} className="neighbor-card neighbor-previous"><span>← 上一篇 · 更早</span><strong>{previous.title}</strong></Link> : <span />}
        {next ? <Link href={`/posts/${next.slug}/`} className="neighbor-card neighbor-next"><span>下一篇 · 更新 →</span><strong>{next.title}</strong></Link> : <span />}
      </nav>}
      {related.length > 0 && <section className="related-posts"><div className="section-title"><div><span className="section-kicker">KEEP READING</span><h2>相关文章</h2></div></div>
        <div className="related-grid">{related.map(item => <Link key={item.slug} className="related-card" href={`/posts/${item.slug}/`}><span>{item.tags.find(tag => post.tags.includes(tag)) || '文章'}</span><strong>{item.title}</strong><small>{item.date.slice(0, 10)} · 阅读文章 →</small></Link>)}</div>
      </section>}
      {post.visibility === 'public' && <GiscusComments />}
      <Link className="article-end" href="/">← 查看更多文章</Link>
    </div>
  </main>;
}
