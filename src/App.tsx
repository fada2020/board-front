import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './components/Header'

// Pages
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import BoardList from './pages/BoardList'
import BoardDetail from './pages/BoardDetail'
import BoardWrite from './pages/BoardWrite'

// PrivateRoute (인증 필요 페이지 보호)
function PrivateRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()
  if (isLoading) return <div>Loading...</div>
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Header />
        <main style={{ minHeight: 'calc(100vh - 80px)' }}>
          <Routes>
            {/* 기본 접속 시 /board 로 리다이렉트 */}
            <Route path="/" element={<Navigate to="/board" />} />

            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/board" element={<BoardList />} />
            <Route path="/board/:id" element={<BoardDetail />} />

            {/* 로그인 필요한 보호된 라우트 */}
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
