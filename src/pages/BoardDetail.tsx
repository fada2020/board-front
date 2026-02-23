import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPost, deletePost } from '../api/boardApi'
import { downloadFile } from '../api/fileApi'
import type { Post } from '../types'
import { useAuth } from '../context/AuthContext'
import CommentSection from '../components/CommentSection'
import LoadingSpinner from '../components/LoadingSpinner'
import Modal from '../components/Modal'
import './Board.css'

export default function BoardDetail() {
    const { id } = useParams<{ id: string }>()
    const navigate = useNavigate()
    const { user } = useAuth()

    const [post, setPost] = useState<Post | null>(null)
    const [loading, setLoading] = useState(true)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        if (!id) return
        const fetchDetail = async () => {
            try {
                const data = await getPost(Number(id))
                setPost(data)
            } catch (e) {
                alert('게시글을 불러오지 못했습니다.')
                navigate('/board')
            } finally {
                setLoading(false)
            }
        }
        fetchDetail()
    }, [id, navigate])

    const handleDelete = async () => {
        if (!id) return
        try {
            await deletePost(Number(id))
            navigate('/board')
        } catch {
            alert('삭제에 실패했습니다.')
        }
    }

    const handleDownload = (fileId: number, name: string) => {
        downloadFile(fileId, name).catch(() => alert('다운로드 실패'))
    }

    if (loading || !post) return <LoadingSpinner />

    const isAuthor = user?.id === post.authorId

    return (
        <div className="board-container detail-container">
            <div className="detail-header">
                <h1>{post.title}</h1>
                <div className="post-info">
                    <span>👑 작성자: {post.authorName}</span>
                    <span>📅 {new Date(post.createdAt).toLocaleString()}</span>
                    <span>👁️ 조회수: {post.viewCount}</span>
                </div>
            </div>

            <div className="detail-content">
                {post.content.split('\\n').map((line, idx) => (
                    <React.Fragment key={idx}>
                        {line}
                        <br />
                    </React.Fragment>
                ))}
            </div>

            {post.attachments && post.attachments.length > 0 && (
                <div className="attachments-list">
                    <h4>📎 첨부파일</h4>
                    {post.attachments.map(att => (
                        <div key={att.id} className="attachment-item">
                            <span>{att.originalName}</span>
                            <button onClick={() => handleDownload(att.id, att.originalName)}>다운로드</button>
                        </div>
                    ))}
                </div>
            )}

            <div className="detail-actions">
                <button className="btn-secondary" onClick={() => navigate('/board')}>목록으로</button>
                {isAuthor && (
                    <div className="author-actions">
                        <button className="btn-primary" onClick={() => navigate(`/board/${id}/edit`)}>수정</button>
                        <button className="btn-danger" onClick={() => setIsModalOpen(true)}>삭제</button>
                    </div>
                )}
            </div>

            <CommentSection postId={Number(id)} />

            <Modal
                isOpen={isModalOpen}
                title="게시글 삭제"
                message="정말 이 게시글을 삭제하시겠습니까? 복구할 수 없습니다."
                onConfirm={handleDelete}
                onCancel={() => setIsModalOpen(false)}
            />
        </div>
    )
}
