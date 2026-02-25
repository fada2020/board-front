// =============================================
// 📌 AuthContext.tsx (전역 인증 상태 관리)
//
// React의 Context API를 사용해 로그인 상태를 전역으로 관리합니다.
//
// Context란?
//   React에서 부모 → 자식으로 props를 계속 전달하지 않고도,
//   어떤 컴포넌트에서든 직접 데이터에 접근할 수 있게 해주는 기능입니다.
//   마치 전역 변수처럼 동작하지만 React의 상태 관리 시스템과 통합됩니다.
//
// 제공하는 값:
//   - user: 현재 로그인한 사용자 정보 (null이면 비로그인)
//   - isAuthenticated: 로그인 여부 (boolean)
//   - isLoading: 초기 토큰 확인 중 여부
//   - login(): 로그인 함수
//   - logout(): 로그아웃 함수
//
// 사용 방법:
//   이 Context를 사용하려면 usAuth() 훅을 호출하면 됩니다.
//   예) const { user, login, logout } = useAuth()
// =============================================

import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { User, LoginRequest } from '../types'
import { login as apiLogin } from '../api/authApi'
import { TOKEN_KEYS } from '../api/client'

/** Context에서 제공할 값의 타입 정의 */
interface AuthContextType {
    user: User | null          // 로그인한 사용자 정보 (null = 비로그인)
    isAuthenticated: boolean   // 로그인 여부
    login: (data: LoginRequest) => Promise<void>  // 로그인 함수
    logout: () => void         // 로그아웃 함수
    isLoading: boolean         // 초기 인증 상태 확인 중 여부
}

// 기본값 없이 Context 생성 (AuthProvider 밖에서 사용하면 에러 발생)
const AuthContext = createContext<AuthContextType | undefined>(undefined)

/**
 * AuthProvider: 하위 모든 컴포넌트에 인증 상태를 제공하는 컴포넌트
 * App.tsx에서 최상위를 감싸므로 모든 페이지에서 useAuth()를 사용할 수 있습니다.
 */
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // 앱이 처음 실행될 때 localStorage에 토큰이 있는지 확인
        // 토큰이 있으면 이전에 로그인했던 것으로 간주
        const token = localStorage.getItem(TOKEN_KEYS.ACCESS)
        if (token) {
            // 실제 서비스라면 /api/auth/me 를 호출해 서버에서 유효성 재확인 필요
            // 현재는 간단히 localStorage의 userId로 임시 사용자 정보 세팅
            setUser({ id: Number(localStorage.getItem('userId')) || 0, username: '사용자', email: '', role: 'USER' })
        }
        setIsLoading(false) // 초기 확인 완료
    }, [])

    /**
     * 로그인 처리
     * 1. API 호출 → Access/Refresh Token + 사용자 정보 받음
     * 2. localStorage에 토큰 저장
     * 3. user 상태 업데이트 → 모든 컴포넌트에 즉시 반영
     */
    const login = async (data: LoginRequest) => {
        const res = await apiLogin(data)
        localStorage.setItem(TOKEN_KEYS.ACCESS, res.accessToken)
        localStorage.setItem(TOKEN_KEYS.REFRESH, res.refreshToken)
        localStorage.setItem('userId', String(res.user.id))
        setUser(res.user) // Context의 user 상태 업데이트
    }

    /**
     * 로그아웃 처리
     * localStorage의 모든 인증 정보를 삭제하고 로그인 페이지로 이동
     */
    const logout = () => {
        localStorage.removeItem(TOKEN_KEYS.ACCESS)
        localStorage.removeItem(TOKEN_KEYS.REFRESH)
        localStorage.removeItem('userId')
        setUser(null)
        window.location.href = '/login'
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    )
}

/**
 * useAuth 커스텀 훅
 * AuthContext를 편리하게 사용하기 위한 래퍼 함수입니다.
 * AuthProvider 밖에서 호출하면 명확한 에러를 발생시킵니다.
 *
 * 사용 예시:
 *   const { user, isAuthenticated, login, logout } = useAuth()
 */
export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth는 AuthProvider 내부에서만 사용할 수 있습니다')
    }
    return context
}
