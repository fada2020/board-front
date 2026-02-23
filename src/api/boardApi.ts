// =============================================
//  게시글 API (목록 조회 / 상세 / 작성 / 수정 / 삭제)
// =============================================

import apiClient from './client'
import type { Page, Post, PostRequest, PostSummary } from '../types'

/** 게시글 목록 조회 (페이지네이션 + 키워드 검색) */
export const getPosts = (page = 0, size = 10, keyword = '') =>
    apiClient
        .get<Page<PostSummary>>('/posts', { params: { page, size, keyword } })
        .then((res) => res.data)

/** 게시글 상세 조회 (조회수 자동 증가) */
export const getPost = (id: number) =>
    apiClient.get<Post>(`/posts/${id}`).then((res) => res.data)

/** 게시글 작성 */
export const createPost = (data: PostRequest) =>
    apiClient.post<Post>('/posts', data).then((res) => res.data)

/** 게시글 수정 */
export const updatePost = (id: number, data: PostRequest) =>
    apiClient.put<Post>(`/posts/${id}`, data).then((res) => res.data)

/** 게시글 삭제 */
export const deletePost = (id: number) =>
    apiClient.delete(`/posts/${id}`).then((res) => res.data)
