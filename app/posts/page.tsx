import ArchiveSearch from './archive-search';
import { getAllPosts } from '../../lib/posts';
import UpdateNote from './update-note';
import { RandomPostButton } from '../site-enhancements';

export const metadata = { title: '文章', description: '全部文章：游戏汉化补丁、工具与开发记录。', alternates: { canonical: '/posts/' } };

export default function PostsPage() {
  const posts = getAllPosts();
  // Rendered here so the Markdown parser stays out of the client bundle.
  const notes = Object.fromEntries(posts.filter(post => post.updateNote.trim()).map(post => [post.slug, <UpdateNote key={post.slug} note={post.updateNote} compact />]));
  return <main className="article-shell archive-shell">
    <div className="container archive-page">
      <div className="section-title"><div><span className="section-kicker">EXPLORE</span><h1>文章</h1></div><div className="archive-title-actions"><RandomPostButton items={posts.map(post => `/posts/${post.slug}/`)} /><span className="article-count">共 {posts.length} 篇</span></div></div>
      <ArchiveSearch posts={posts} notes={notes} />
    </div>
  </main>;
}
