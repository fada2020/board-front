import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPosts } from '../api/boardApi'
import type { PostSummary, Page } from '../types'
import PostCard from '../components/PostCard'
import Pagination from '../components/Pagination'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../context/AuthContext'
import './Board.css'

export default function BoardList() {
    const [pageData, setPageData] = useState<Page<PostSummary> | null>(null)
    const [loading, setLoading] = useState(true)
    const [keyword, setKeyword] = useState('')
    const [searchInput, setSearchInput] = useState('')

    const navigate = useNavigate()
    const { user } = useAuth()

    const fetchPosts = async (page = 0, currentKeyword = keyword) => {
        setLoading(true)
        try {
            const data = await getPosts(page, 10, currentKeyword)
            setPageData(data)
        } catch (e) {
            console.error('Failed to load posts', e)
        } finally {
            setLoading(false)
        }
    }

    // 초기 로드 및 검색어/페이지 변경 시 동작
    useEffect(() => {
        fetchPosts(0, keyword)
    }, [keyword])

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        setKeyword(searchInput) // 검색어 상태 업데이트로 다시 API 호출
    }

    const handlePageChange = (newPage: number) => {
        fetchPosts(newPage, keyword)
    }

    return (
        <div className="board-container">
            <div className="board-header">
                <h2>게시판</h2>
                {user && (
                    <button className="btn-primary" onClick={() => navigate('/board/write')}>
                        글쓰기 ✍️
                    </button>
                )}
            </div>

            <form className="search-bar" onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="제목으로 검색..."
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                />
                <button type="submit">검색</button>
            </form>

            {loading ? (
                <LoadingSpinner />
            ) : (
                <div className="post-list">
                    {pageData?.content.length === 0 ? (
                        <div className="empty-state">등록된 게시글이 없습니다.</div>
                    ) : (
                        pageData?.content.map(post => <PostCard key={post.id} post={post} />)
                    )}
                </div>
            )}

            {pageData && (
                <Pagination
                    currentPage={pageData.page.number}
                    totalPages={pageData.page.totalPages}
                    onPageChange={handlePageChange}
                />
            )}
        </div>
    )
}
