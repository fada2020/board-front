import React from 'react'
import { Link } from 'react-router-dom'
import { PostSummary } from '../types'

interface PostCardProps {
    post: PostSummary
}

export default function PostCard({ post }: PostCardProps) {
    const dateStr = new Date(post.createdAt).toLocaleDateString()

    return (
        <div className="post-card">
            <Link to={`/board/${post.id}`} className="post-link">
                <h3 className="post-title">
                    {post.title}
                    {post.hasAttachment && <span className="attachment-icon">📎</span>}
                </h3>
                <div className="post-meta">
                    <span>👑 {post.authorName}</span>
                    <span>📅 {dateStr}</span>
                    <span>👁️ {post.viewCount}</span>
                    <span>💬 {post.commentCount}</span>
                </div>
            </Link>

            <style>{`
        .post-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          padding: 1.5rem;
          margin-bottom: 1rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .post-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
          background: rgba(255, 255, 255, 0.08);
        }
        .post-link {
          text-decoration: none;
          color: white;
          display: block;
        }
        .post-title {
          margin: 0 0 1rem 0;
          font-size: 1.25rem;
          color: #fff;
        }
        .attachment-icon {
          margin-left: 0.5rem;
          font-size: 1rem;
        }
        .post-meta {
          display: flex;
          gap: 1.5rem;
          font-size: 0.85rem;
          color: #a0aec0;
        }
      `}</style>
        </div>
    )
}
