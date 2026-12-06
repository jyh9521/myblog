import type { MetadataRoute } from 'next';
import { getAllPosts } from '../lib/posts';
import { getGames } from '../lib/games';
import { getChronologies } from '../lib/chronologies';
import { getTopics } from '../lib/topic-data';

export const dynamic = 'force-static';
const origin = 'https://blog.blfy.cc';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', '/posts/', '/topics/', '/games/', '/games/timelines/', '/about/'].map(path => ({ url: `${origin}${path}` }));
  const posts = getAllPosts().filter(post => post.visibility === 'public').map(post => ({ url: `${origin}/posts/${post.slug}/`, lastModified: post.updatedAt || post.date }));
  const games = getGames().map(game => ({ url: `${origin}/games/${game.slug}/`, lastModified: game.updatedAt || undefined }));
  const chronicles = getChronologies().map(item => ({ url: `${origin}/chronicles/${item.id}/` }));
  const topics = getTopics().map(topic => ({ url: `${origin}/topics/${topic.slug}/` }));
  return [...pages, ...posts, ...topics, ...chronicles, ...games];
}
