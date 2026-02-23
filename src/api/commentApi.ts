// =============================================
//  댓글 API (목록 / 작성 / 삭제)
// =============================================

import apiClient from './client'
import type { Comment, CommentRequest } from '../types'

/** 특정 게시글의 댓글 목록 조회 */
export const getComments = (postId: number) =>
    apiClient.get<Comment[]>(`/posts/${postId}/comments`).then((res) => res.data)

/** 댓글 작성 */
export const createComment = (postId: number, data: CommentRequest) =>
    apiClient
        .post<Comment>(`/posts/${postId}/comments`, data)
        .then((res) => res.data)

/** 댓글 삭제 */
export const deleteComment = (commentId: number) =>
    apiClient.delete(`/comments/${commentId}`).then((res) => res.data)
