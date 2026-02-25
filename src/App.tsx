import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './components/Header'

// 각 URL 경로에 해당하는 페이지 컴포넌트들
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BoardList from './pages/BoardList'
import BoardDetail from './pages/BoardDetail'
import BoardWrite from './pages/BoardWrite'

// -----------------------------------------------
// PrivateRoute: 로그인하지 않은 사용자의 접근을 차단하는 보호 컴포넌트
//
// 사용 방법:
//   <PrivateRoute><BoardWrite /></PrivateRoute>
//   위처럼 감싸면, 로그인한 사용자만 BoardWrite에 접근할 수 있습니다.
//   미로그인 사용자는 /login 페이지로 자동 이동됩니다.
// -----------------------------------------------
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  // 앱 최초 로딩 시 localStorage의 토큰을 확인하는 동안 잠시 대기
  if (isLoading) return <div>Loading...</div>

  // 로그인 상태면 자식 컴포넌트 렌더링, 아니면 로그인 페이지로 이동
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

export default function App() {
  return (
    // 1. AuthProvider: 하위 모든 컴포넌트에서 useAuth()로 로그인 상태 접근 가능
    <AuthProvider>
      {/* 2. BrowserRouter: URL 경로에 따라 다른 페이지를 보여줌 */}
      <BrowserRouter>
        {/* 모든 페이지 상단에 공통으로 표시되는 헤더 (로그인/로그아웃 버튼 포함) */}
        <Header />
        <main style={{ minHeight: 'calc(100vh - 80px)' }}>
          {/* Routes: 현재 URL과 일치하는 Route 하나만 렌더링 */}
          <Routes>
            {/* "/" 접속 시 "/board"로 자동 이동 */}
            <Route path="/" element={<Navigate to="/board" />} />

            {/* 누구나 접근 가능한 페이지들 */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* 게시판 (비로그인도 읽기 가능) */}
            <Route path="/board" element={<BoardList />} />
            <Route path="/board/:id" element={<BoardDetail />} />

            {/* 로그인해야만 접근 가능한 페이지 (PrivateRoute로 보호) */}
            <Route
              path="/board/write"
              element={
                <PrivateRoute>
                  <BoardWrite />
                </PrivateRoute>
              }
            />
            <Route
              path="/board/:id/edit"
              element={
                <PrivateRoute>
                  <BoardWrite />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  )
}
