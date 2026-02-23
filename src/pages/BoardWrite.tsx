import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { createPost, getPost, updatePost } from '../api/boardApi'
import { uploadFile } from '../api/fileApi'
import FileUpload from '../components/FileUpload'
import './Board.css'

export default function BoardWrite() {
    const { id } = useParams<{ id: string }>()
    const isEditMode = !!id
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [file, setFile] = useState<File | null>(null)
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        if (isEditMode) {
            getPost(Number(id)).then(post => {
                setTitle(post.title)
                setContent(post.content)
            }).catch(() => {
                alert('게시글을 불러올 수 없습니다.')
                navigate('/board')
            })
        }
    }, [id, isEditMode, navigate])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!title.trim() || !content.trim()) return

        setSubmitting(true)
        try {
            let postId = isEditMode ? Number(id) : 0

            if (isEditMode) {
                await updatePost(postId, { title, content })
            } else {
                const newPost = await createPost({ title, content })
                postId = newPost.id
            }

            // 새 파일이 첨부된 경우 업로드 (이전의 파일 삭제 로직 등은 백엔드에서 처리한다고 가정)
            if (file) {
                await uploadFile(postId, file)
            }

            navigate(`/board/${postId}`)
        } catch (e) {
            alert('저장 중 오류가 발생했습니다.')
            setSubmitting(false)
        }
    }

    return (
        <div className="board-container">
            <h2>{isEditMode ? '게시글 수정 ✏️' : '새 게시글 작성 ✍️'}</h2>

            <form onSubmit={handleSubmit} className="write-form">
                <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="제목을 입력하세요"
                    className="write-input"
                    required
                />

                <textarea
                    value={content}
                    onChange={e => setContent(e.target.value)}
                    placeholder="여기에 내용을 작성하세요..."
                    className="write-textarea"
                    required
                    rows={15}
                />

                <FileUpload onFileSelect={setFile} />

                <div className="write-actions">
                    <button type="button" className="btn-secondary" onClick={() => navigate(-1)} disabled={submitting}>
                        취소
                    </button>
                    <button type="submit" className="btn-primary" disabled={submitting}>
                        {submitting ? '저장 중...' : '저장하기'}
                    </button>
                </div>
            </form>
        </div>
    )
}
