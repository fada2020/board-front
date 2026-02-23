import React, { useState, useEffect } from 'react'
import { Comment } from '../types'
import { getComments, createComment, deleteComment } from '../api/commentApi'
import { useAuth } from '../context/AuthContext'

interface CommentSectionProps {
    postId: number
}

export default function CommentSection({ postId }: CommentSectionProps) {
    const [comments, setComments] = useState<Comment[]>([])
    const [newComment, setNewComment] = useState('')
    const { user } = useAuth()

    const loadComments = async () => {
        try {
            const data = await getComments(postId)
            setComments(data)
        } catch (e) {
            console.error('댓글을 불러오지 못했습니다.', e)
        }
    }

    useEffect(() => {
        loadComments()
    }, [postId])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!newComment.trim()) return

        try {
            await createComment(postId, { content: newComment })
            setNewComment('')
            loadComments()
        } catch (e) {
            alert('댓글 작성에 실패했습니다.')
        }
    }

    const handleDelete = async (commentId: number) => {
        if (!window.confirm('댓글을 삭제하시겠습니까?')) return
        try {
            await deleteComment(commentId)
            loadComments()
        } catch (e) {
            alert('댓글 삭제에 실패했습니다.')
        }
    }

    return (
        <div className="comment-section">
            <h3>댓글 ({comments.length})</h3>

            <div className="comment-list">
                {comments.map((c) => (
                    <div key={c.id} className="comment-item">
                        <div className="comment-header">
                            <span className="comment-author">{c.authorName}</span>
                            <span className="comment-date">{new Date(c.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="comment-body">{c.content}</div>

                        {user?.id === c.authorId && (
                            <button className="btn-delete-comment" onClick={() => handleDelete(c.id)}>
                                삭제
                            </button>
                        )}
                    </div>
                ))}
            </div>

            {user ? (
                <form className="comment-form" onSubmit={handleSubmit}>
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="댓글을 남겨보세요..."
                        rows={3}
                    />
                    <button type="submit">작성</button>
                </form>
            ) : (
                <div className="login-prompt">
                    댓글을 작성하려면 <a href="/login">로그인</a>이 필요합니다.
                </div>
            )}

            <style>{`
        .comment-section {
          margin-top: 3rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        .comment-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .comment-item {
          background: rgba(255, 255, 255, 0.05);
          padding: 1rem;
          border-radius: 8px;
          position: relative;
        }
        .comment-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
        }
        .comment-author {
          font-weight: bold;
          color: #ff9a9e;
        }
        .comment-date {
          font-size: 0.8rem;
          color: #a0aec0;
        }
        .comment-body {
          color: #e2e8f0;
          line-height: 1.5;
        }
        .btn-delete-comment {
          position: absolute;
          top: 1rem; right: 1rem;
          background: transparent;
          color: #e53e3e;
          border: none;
          cursor: pointer;
          font-size: 0.85rem;
        }
        .btn-delete-comment:hover { text-decoration: underline; }

        .comment-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        .comment-form textarea {
          width: 100%;
          padding: 1rem;
          background: rgba(0, 0, 0, 0.2);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: white;
          resize: vertical;
        }
        .comment-form textarea:focus {
          outline: none;
          border-color: #ff9a9e;
        }
        .comment-form button {
          align-self: flex-end;
          background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
          color: #1a202c;
          font-weight: bold;
          border: none;
          padding: 0.5rem 2rem;
          border-radius: 8px;
          cursor: pointer;
        }
        .login-prompt {
          text-align: center;
          padding: 2rem;
          background: rgba(0,0,0,0.2);
          border-radius: 8px;
        }
        .login-prompt a { color: #ff9a9e; }
      `}</style>
        </div>
    )
}
