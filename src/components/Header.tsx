import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Header.css'

export default function Header() {
    const { user, isAuthenticated, logout } = useAuth()
    const navigate = useNavigate()

    return (
        <header className="app-header">
            <div className="header-container">
                <Link to="/board" className="logo">
                    ✨ Colorful Board
                </Link>
                <nav className="header-nav">
                    {isAuthenticated ? (
                        <>
                            <span className="welcome-msg">환영합니다, {user?.username}님!</span>
                            <button className="btn-logout" onClick={logout}>로그아웃</button>
                        </>
                    ) : (
                        <>
                            <button className="btn-login" onClick={() => navigate('/login')}>로그인</button>
                            <button className="btn-register" onClick={() => navigate('/register')}>회원가입</button>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}
