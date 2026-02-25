# ⚛️ my-react-app - 게시판 프론트엔드

Spring Boot 백엔드(`kotlin/demo`)와 연동되는 React 게시판 앱입니다.  
TypeScript로 작성되어 타입 안전성을 보장합니다.

---

## 📁 프로젝트 구조 및 각 파일의 역할

```
src/
│
├── main.tsx                    ← React 앱의 시작점 (index.html에 주입)
├── App.tsx                     ← 라우팅 설정 (URL별로 어떤 페이지를 보여줄지)
│
├── api/                        ← 백엔드 API 호출 함수들
│   ├── client.ts               ← axios 클라이언트 설정 (JWT 자동 첨부, 토큰 갱신)
│   ├── authApi.ts              ← 로그인·회원가입·토큰갱신 API 호출
│   ├── boardApi.ts             ← 게시글 CRUD API 호출
│   ├── commentApi.ts           ← 댓글 CRUD API 호출
│   └── fileApi.ts              ← 파일 업로드·다운로드 API 호출
│
├── context/
│   └── AuthContext.tsx         ← 전역 로그인 상태 관리 (useAuth 훅 제공)
│
├── types/
│   └── index.ts                ← TypeScript 타입 정의 (API 응답 형태)
│
├── pages/                      ← 각 URL에 해당하는 페이지 컴포넌트
│   ├── LoginPage.tsx           ← /login 페이지 (세션 만료 메시지 포함)
│   ├── RegisterPage.tsx        ← /register 페이지
│   ├── BoardList.tsx           ← /board 페이지 (목록 + 검색 + 페이지네이션)
│   ├── BoardDetail.tsx         ← /board/:id 페이지 (상세 + 댓글)
│   └── BoardWrite.tsx          ← /board/write & /board/:id/edit 페이지
│
└── components/                 ← 여러 페이지에서 재사용하는 UI 컴포넌트
    ├── Header.tsx              ← 상단 네비게이션 바
    ├── PostCard.tsx            ← 게시글 목록의 개별 카드
    ├── CommentSection.tsx      ← 댓글 목록 + 작성 폼
    ├── Pagination.tsx          ← 페이지 이동 버튼
    └── LoadingSpinner.tsx      ← 로딩 중 표시
```

---

## 🔄 전체 데이터 흐름

```
사용자 액션 (예: 로그인 버튼 클릭)
      │
      ▼
Page 컴포넌트 (LoginPage.tsx)
  - 폼 데이터를 수집하고 API 함수 호출
      │
      ▼
AuthContext.login()
  - authApi.ts의 login() 함수 호출
      │
      ▼
api/authApi.ts → api/client.ts (axios)
  - 자동으로 JWT 헤더 첨부
  - GET /api가 → http://localhost:8080/api 로 전달됨 (Vite 프록시)
      │
      ▼
Spring Boot 서버 응답
  - { accessToken, refreshToken, user }
      │
      ▼
AuthContext 상태 업데이트
  - localStorage에 토큰 저장
  - user 상태가 바뀌면 → 모든 컴포넌트에 즉시 반영
      │
      ▼
App.tsx 라우터 → /board 페이지로 이동
```

---

## 🔑 JWT 토큰 자동 관리 흐름

```
모든 API 요청 전:
  client.ts 요청 인터셉터 → localStorage에서 accessToken 읽어 헤더에 추가

API 응답이 401(인증 실패)이면:
  client.ts 응답 인터셉터 →
    1. localStorage의 refreshToken으로 새 accessToken 요청
    2. 성공: 새 토큰으로 원래 요청 재시도
    3. 실패: localStorage 초기화 → /login?expired=true 로 이동

/login?expired=true 접속 시:
  LoginPage.tsx → "⏰ 세션이 만료되었습니다" 주황색 배너 표시
```

---

## 🗺️ 페이지별 라우팅

| URL | 컴포넌트 | 로그인 필요 | 설명 |
|-----|---------|-----------|------|
| `/` | - | ❌ | `/board`로 자동 이동 |
| `/login` | LoginPage | ❌ | 로그인 페이지 |
| `/register` | RegisterPage | ❌ | 회원가입 페이지 |
| `/board` | BoardList | ❌ | 게시글 목록 |
| `/board/:id` | BoardDetail | ❌ | 게시글 상세 |
| `/board/write` | BoardWrite | ✅ | 게시글 작성 |
| `/board/:id/edit` | BoardWrite | ✅ | 게시글 수정 |

---

## 🛠️ 실행 방법

```bash
# 1. 프로젝트 디렉토리로 이동
cd /Volumes/외장하드/project/my-react-app

# 2. 의존성 설치 (처음 한 번만)
npm install

# 3. 개발 서버 실행
npm run dev

# http://localhost:5173 에서 앱이 열립니다
# (5173 포트가 사용 중이면 5174로 자동 변경)
```

> ⚠️ React 앱을 사용하려면 Spring Boot 서버(8080 포트)도 함께 실행해야 합니다.

---

## ⚙️ 기술 스택

| 기술 | 역할 |
|------|------|
| React 18 | UI 라이브러리 |
| TypeScript | JavaScript에 타입을 추가한 언어 |
| Vite | 빠른 개발 서버 + 빌드 도구 |
| React Router | URL에 따라 다른 페이지 표시 |
| axios | HTTP 요청 라이브러리 |
| CSS (Vanilla) | 스타일링 |

---

## 🔗 Vite 프록시 설정 (vite.config.ts)

```ts
// '/api'로 시작하는 요청을 자동으로 localhost:8080으로 전달
// → CORS 문제 없이 개발 가능
proxy: {
  '/api': {
    target: 'http://localhost:8080',
    changeOrigin: true,
  }
}
```

이 설정 덕분에 React 코드에서 `axios.get('/api/posts')`를 호출하면  
실제로는 `http://localhost:8080/api/posts`로 요청이 전달됩니다.
