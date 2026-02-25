// =============================================
//  공통 TypeScript 타입 정의
//  백엔드 API 응답 형태에 맞춰 정의합니다.
// =============================================

/** 로그인한 사용자 정보 */
export interface User {
    id: number
    username: string
    email: string
    role: string
}

/** JWT 로그인 응답 */
export interface AuthResponse {
    accessToken: string
    refreshToken: string
    user: User
}

/** 로그인 요청 */
export interface LoginRequest {
    email: string
    password: string
}

/** 회원가입 요청 */
export interface RegisterRequest {
    username: string
    email: string
    password: string
}

/** 첨부파일 */
export interface Attachment {
    id: number
    originalName: string
    fileSize: number
    contentType: string
    createdAt: string
}

/** 게시글 목록 아이템 */
export interface PostSummary {
    id: number
    title: string
    authorName: string
    viewCount: number
    commentCount: number
    hasAttachment: boolean
    createdAt: string
    updatedAt: string
}

/** 게시글 상세 */
export interface Post {
    id: number
    title: string
    content: string
    authorName: string
    authorId: number
    viewCount: number
    commentCount: number
    attachments: Attachment[]
    createdAt: string
    updatedAt: string
}

/** 게시글 작성/수정 요청 */
export interface PostRequest {
    title: string
    content: string
}

/** 댓글 */
export interface Comment {
    id: number
    content: string
    authorName: string
    authorId: number
    createdAt: string
    updatedAt: string
}

/** 댓글 작성 요청 */
export interface CommentRequest {
    content: string
}

/** 페이지 응답 (Spring Boot @EnableSpringDataWebSupport VIA_DTO 형태) */
export interface Page<T> {
    content: T[]
    page: {
        size: number
        number: number       // 현재 페이지 (0-indexed)
        totalElements: number
        totalPages: number
    }
}

/** API 에러 응답 */
export interface ApiError {
    timestamp: string
    status: number
    error: string
    message: string
    path: string
}
