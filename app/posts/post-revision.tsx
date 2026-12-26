import type { ReactNode } from 'react';
import { revision } from '../../lib/post-revision';
export default function PostRevision({ date, updatedAt, note }: { date: string; updatedAt?: string; note?: ReactNode }) {
  const value = revision({ date, updatedAt });
  return <span className="post-revision"><span>发布于 <time dateTime={value.published || undefined}>{value.published || '日期未设置'}</time></span>{value.updated && <span className="updated-at">更新于 <time dateTime={value.updated}>{value.updated}</time></span>}{note && value.updated && <div className="revision-note">本次更新：{note}</div>}</span>;
}
