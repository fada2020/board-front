// =============================================
//  axios 클라이언트 설정
//  - JWT 자동 헤더 삽입
//  - 401 응답 시 토큰 갱신 후 재요청
//  - 갱신 실패 시 로그아웃 처리
// =============================================

import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'

/** localStorage 키 상수 */
export const TOKEN_KEYS = {
    ACCESS: 'accessToken',
    REFRESH: 'refreshToken',
} as const

/** axios 인스턴스 생성 (baseURL은 Vite 프록시가 /api → localhost:8080 으로 전달) */
const apiClient = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
})

// -----------------------------------------------
// 요청 인터셉터: accessToken을 Authorization 헤더에 자동 삽입
// -----------------------------------------------
apiClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem(TOKEN_KEYS.ACCESS)
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => Promise.reject(error),
)

// -----------------------------------------------
// 응답 인터셉터: 401 에러 시 refreshToken으로 accessToken 갱신
// -----------------------------------------------
apiClient.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean }

        // 401이고 재시도 아직 안 했을 때만 갱신 시도
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true

            const refreshToken = localStorage.getItem(TOKEN_KEYS.REFRESH)
            if (refreshToken) {
                try {
                    // 토큰 갱신 요청 (인터셉터 없이 직접 호출)
                    const res = await axios.post('/api/auth/refresh', { refreshToken })
                    const newAccessToken = res.data.accessToken

                    // 새 토큰 저장 및 헤더 갱신 후 원래 요청 재시도
                    localStorage.setItem(TOKEN_KEYS.ACCESS, newAccessToken)
                    originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
                    return apiClient(originalRequest)
                } catch {
                    // 갱신 실패: 토큰 삭제 후 로그인 페이지로 이동
                    localStorage.removeItem(TOKEN_KEYS.ACCESS)
                    localStorage.removeItem(TOKEN_KEYS.REFRESH)
                    window.location.href = '/login'
                }
            } else {
                // refreshToken 없으면 바로 로그인 페이지로
                window.location.href = '/login'
            }
        }

        return Promise.reject(error)
    },
)

export default apiClient
