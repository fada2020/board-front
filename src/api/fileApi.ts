// =============================================
//  파일 API (업로드 / 다운로드)
// =============================================

import apiClient from './client'
import type { Attachment } from '../types'

/**
 * 파일 업로드 (multipart/form-data)
 * @param postId - 연결할 게시글 ID
 * @param file   - 업로드할 File 객체
 */
export const uploadFile = (postId: number, file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    return apiClient
        .post<Attachment>(`/posts/${postId}/files`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        })
        .then((res) => res.data)
}

/**
 * 파일 다운로드 (blob 반환)
 * @param fileId       - 파일 ID
 * @param originalName - 저장 파일명
 */
export const downloadFile = async (fileId: number, originalName: string) => {
    const res = await apiClient.get(`/files/${fileId}`, { responseType: 'blob' })
    // 브라우저에서 직접 다운로드 트리거
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', originalName)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
}
