import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllPosts } from '../../../lib/posts';
import { getGame, getGames } from '../../../lib/games';
import GamePlatformSelector from '../game-platform-selector';
import GameTime from '../game-time';
import GameSummary from '../game-summary';
import GameScreenshots from '../game-screenshots';
import PostContent from '../../posts/post-content';
import { extractImages } from '../../posts/markdown-utils';
import { withImageSize } from '../../../lib/article-image-size';

export function generateStaticParams() { return getGames().map(game => ({ slug: game.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const game = getGame((await params).slug);
  if (!game) return {};
  const url = `/games/${game.slug}/`;
  const description = game.summary.replace(/\s+/g, ' ').trim().slice(0, 160) || `${game.title}的游戏档案：平台、版本与游玩记录。`;
  const image = game.metadata?.cover || undefined;
  return { title: game.title, description, alternates: { canonical: url }, openGraph: { title: game.title, description, url, images: image ? [image] : undefined } };
}
export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();
  const games = getGames();
  const posts = getAllPosts().filter(post => post.gameSlug === slug);
  return <main className="article-shell"><div className="container game-detail">
    <Link className="back" href="/games/">← 返回游戏档案</Link>
    <header className="article-header"><span className="section-kicker">GAME DOSSIER</span><h1>{game.title}</h1><GameSummary summary={game.summary} />
      {game.summarySource && <p className="game-platform-source">简介参考：<a href={game.summarySource.url} target="_blank" rel="noopener noreferrer">{game.summarySource.label} ↗</a></p>}
      <span className="game-status-pill">{game.status}</span></header>
    {!!game.screenshots?.length && <GameScreenshots title={game.title} images={game.screenshots} />}
    <GameTime game={game} />
    <GamePlatformSelector title={game.title} status={game.status} platforms={game.platforms} manual={game.manual} />
    {!!game.projects?.length && <section id="projects" className="game-projects"><h2>相关 GitHub 项目</h2>{game.projects.map(project => <article key={project.url}><div><strong>{project.name}</strong><small>{project.type}</small></div>{project.description && <p>{project.description}</p>}<nav aria-label={`${project.name}链接`}><a href={project.url} target="_blank" rel="noopener noreferrer">查看源码 ↗</a>{project.releaseUrl && <a href={project.releaseUrl} target="_blank" rel="noopener noreferrer">下载发布版 ↗</a>}</nav></article>)}</section>}
    {game.events.length > 0 && <section className="game-timeline"><h2>游玩与制作时间线</h2><ol>{game.events.map((event, index) => <li key={`${event.date}-${event.title}-${index}`}><time>{event.date || '日期未记录'}</time><strong>{event.title}</strong>{event.note && <div className="game-event-note"><PostContent compact body={event.note} title={`${game.title} · ${event.title}`} headings={[]} images={extractImages(event.note).map(image => withImageSize(image))} games={games} /></div>}</li>)}</ol></section>}
    {posts.length > 0 && <section className="game-related"><h2>相关博客文章</h2><div className="related-grid">{posts.map(post => <Link key={post.slug} className="related-card" href={`/posts/${post.slug}/`}><span>{post.tags.join(' · ')}</span><strong>{post.title}</strong><small>{post.date.slice(0, 10)} · 阅读文章 →</small></Link>)}</div></section>}
  </div></main>;
}
