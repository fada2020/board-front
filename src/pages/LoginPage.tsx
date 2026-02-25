import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errorMsg, setErrorMsg] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    // 세션 만료로 리디렉트된 경우 감지
    const isExpired = new URLSearchParams(window.location.search).get('expired') === 'true'

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setErrorMsg('')
        try {
            await login({ email, password })
            navigate('/board') // 로그인 성공 시 게시판으로 이동
        } catch (err: any) {
            setErrorMsg('이메일 또는 비밀번호가 올바르지 않습니다.')
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>로그인</h2>
                <p className="auth-subtitle">멋진 게시판에 다시 오신 것을 환영합니다! 🎉</p>

                {isExpired && (
                    <div className="auth-error" style={{ background: 'rgba(255,165,0,0.15)', borderColor: '#e67e22', color: '#e67e22' }}>
                        ⏰ 세션이 만료되었습니다. 다시 로그인해주세요.
                    </div>
                )}
                {errorMsg && <div className="auth-error">{errorMsg}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>이메일</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="example@email.com"
                        />
                    </div>
                    <div className="form-group">
                        <label>비밀번호</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                        />
                    </div>
                    <button type="submit" className="auth-submit">로그인하기</button>
                </form>

                <div className="auth-footer">
                    계정이 없으신가요? <Link to="/register">회원가입</Link>
                </div>
            </div>
        </div>
    )
}
