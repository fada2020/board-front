// =============================================
//  전역 인증 상태 관리 (AuthContext)
//  - 로그인 상태 유지 및 전역 접근
// =============================================

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { User, LoginRequest } from '../types'
import { login as apiLogin } from '../api/authApi'
import { TOKEN_KEYS } from '../api/client'

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    login: (data: LoginRequest) => Promise<void>
    logout: () => void
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // 앱 초기 실행 시 로컬 스토리지에 토큰이 있다면 
        // 실제로는 백엔드에 /api/auth/me 등을 요청해서 유저 정보를 가져와야 합니다.
        // 여기서는 간단히 토큰 유무로만 초기 상태를 세팅합니다.
        const token = localStorage.getItem(TOKEN_KEYS.ACCESS)
        if (token) {
            // TODO: 실제 서비스에서는 유저 정보를 다시 조회해서 세팅해야 함
            // 임시 유저 데이터 셋팅
            setUser({ id: Number(localStorage.getItem('userId')) || 0, username: '사용자', email: '', role: 'USER' })
        }
        setIsLoading(false)
    }, [])

    const login = async (data: LoginRequest) => {
        const res = await apiLogin(data)
        localStorage.setItem(TOKEN_KEYS.ACCESS, res.accessToken)
        localStorage.setItem(TOKEN_KEYS.REFRESH, res.refreshToken)
        localStorage.setItem('userId', String(res.user.id))
        setUser(res.user)
    }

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

export const useAuth = () => {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
