// =============================================
//  인증 API (로그인 / 회원가입 / 토큰 갱신)
// =============================================

import apiClient from './client'
import type { AuthResponse, LoginRequest, RegisterRequest } from '../types'

/** 로그인 요청 → JWT 토큰 응답 */
export const login = (data: LoginRequest) =>
    apiClient.post<AuthResponse>('/auth/login', data).then((res) => res.data)

/** 회원가입 요청 */
export const register = (data: RegisterRequest) =>
    apiClient.post<AuthResponse>('/auth/register', data).then((res) => res.data)

/** 리프레시 토큰으로 액세스 토큰 갱신 */
export const refreshToken = (refreshToken: string) =>
    apiClient
        .post<{ accessToken: string }>('/auth/refresh', { refreshToken })
        .then((res) => res.data)
