// =============================================
// 📌 client.ts (axios 클라이언트 설정)
//
// 이 파일은 백엔드 API와 통신하는 HTTP 클라이언트를 설정합니다.
// axios는 브라우저에서 HTTP 요청을 보내는 JavaScript 라이브러리입니다.
//
// 핵심 기능:
//   1. baseURL 설정: 모든 요청의 기본 URL을 '/api'로 설정
//      → Vite 개발 서버가 '/api' 요청을 'localhost:8080'으로 자동으로 전달합니다 (프록시)
//
//   2. 요청 인터셉터: API 요청 전에 자동으로 JWT 토큰을 헤더에 붙임
//      → localStorage에 저장된 accessToken을 Authorization 헤더에 추가
//
//   3. 응답 인터셉터: 401 에러(인증 실패) 시 자동으로 토큰 갱신 시도
//      → 갱신 성공: 새 토큰으로 원래 요청 재시도
//      → 갱신 실패: 로그아웃 처리 후 /login?expired=true 로 이동
//
// 인터셉터(interceptor)란?
//   요청이 나가거나 응답이 오는 중간에 끼어들어 처리를 추가하는 기능입니다.
//   마치 공항 보안 검색대처럼, 모든 요청/응답이 이 인터셉터를 거쳐갑니다.
// =============================================

import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

/** localStorage에 토큰을 저장/조회할 때 사용하는 키 이름 상수 */
export const TOKEN_KEYS = {
    ACCESS: 'accessToken',   // 단기 토큰 (15분 유효)
    REFRESH: 'refreshToken', // 장기 토큰 (7일 유효, Access Token 재발급용)
} as const

/**
 * axios 인스턴스 생성
 * baseURL을 '/api'로 설정하면 모든 요청이 자동으로 '/api/...' 경로로 전송됩니다.
 * Vite의 proxy 설정이 '/api' → 'http://localhost:8080'으로 변환합니다.
 */
const apiClient = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000, // 10초 이상 응답 없으면 타임아웃 에러
})

// -----------------------------------------------
// 요청 인터셉터: 모든 API 요청 전에 자동으로 JWT를 헤더에 추가
// -----------------------------------------------
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        // localStorage에서 Access Token 읽기
        const token = localStorage.getItem(TOKEN_KEYS.ACCESS)
        if (token) {
            // HTTP 표준 인증 헤더 형식: "Bearer <토큰>"
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error),
)

// -----------------------------------------------
// 응답 인터셉터: 서버에서 401(인증 실패)가 오면 토큰 갱신 시도
// -----------------------------------------------
apiClient.interceptors.response.use(
    (response) => response, // 성공 응답은 그대로 통과
    async (error: AxiosError) => {
        // _retry 플래그: 무한 루프 방지 (토큰 갱신도 실패하면 재시도하지 않음)
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

        // 401이고 첫 번째 시도인 경우에만 토큰 갱신 시도
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH)
            if (refreshToken) {
                try {
                    // Refresh Token으로 새 Access Token 요청
                    // (인터셉터 없는 별도 axios 사용 → 무한 루프 방지)
                    const res = await axios.post('/api/auth/refresh', { refreshToken })
                    const newAccessToken = res.data.accessToken

                    // 새 Access Token을 저장하고 원래 요청 헤더에도 적용
                    localStorage.setItem(TOKEN_KEYS.ACCESS, newAccessToken)
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

                    // 원래 실패했던 요청을 새 토큰으로 재시도
                    return apiClient(originalRequest)
                } catch {
                    // Refresh Token도 만료됨 → 완전히 로그아웃 처리
                    localStorage.removeItem(TOKEN_KEYS.ACCESS)
                    localStorage.removeItem(TOKEN_KEYS.REFRESH)
                    localStorage.removeItem('userId')
                    // 세션 만료 메시지를 보여주기 위해 ?expired=true 파라미터 추가
                    window.location.href = '/login?expired=true'
                    return Promise.reject(error)
                }
            } else {
                // Refresh Token 자체가 없으면 세션 만료
                window.location.href = '/login?expired=true'
                return Promise.reject(error)
            }
        }

        return Promise.reject(error)
    },
)

export default apiClient
