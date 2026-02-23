# 🎉 Colorful Board (React + Spring Boot)

본 프로젝트는 Vite 기반의 최신 React 생태계와 안정적인 Spring Boot 백엔드 서버를 연동하여 만든 **모던 풀스택 게시판 애플리케이션**입니다.

---

## 💡 기획 의도 및 배경

최근 웹 트렌드는 단순히 정보를 주고받는 것을 넘어, 유저에게 아름답고 직관적인 UI/UX(유저 경험)를 제공하는 것입니다. 
이 프로젝트는 다음과 같은 핵심 기획 의도를 가지고 설계되었습니다:

1. **글라스모피즘(Glassmorphism)과 그라디언트를 활용한 미적 통일성**
   - 칙칙하고 정적인 게시판에서 벗어나, 반투명한 뒤 배경과 비비디한 그라데이션 포인트 컬러(보라, 분홍, 청록)를 사용하여 트렌디하고 생동감 있는 인터페이스를 제공합니다.
2. **현대적인 JWT 기반 인증**
   - 백엔드에 안전하게 API 요청을 보내기 위해 HTTP 인터셉터를 사용하여 `Authorization` 헤더를 자동 삽입합니다.
   - 보안 강화를 위한 토큰 자동 갱신(Refresh Token) 메커니즘을 내장하였습니다.
3. **사용자 편의성을 고려한 필수 부가 기능**
   - 검색, 게시글 페이징, 첨부파일 다운로드, 댓글 등 실무에서 요구되는 게시판의 코어 기능을 충실히 구현했습니다.
4. **유연한 CORS 해결**
   - 프론트엔드 레벨(Vite Proxy)에서 `/api` 경로를 Spring Boot 타겟(`localhost:8080`)으로 프록싱함으로써 골치 아픈 CORS 에러를 원천 차단했습니다.

---

## 🛠️ 기술 스택 (Tech Stack)

### Frontend
- **Framework**: `React 19` + `Vite` + `TypeScript`
- **Routing**: `react-router-dom` (SPA 구현)
- **HTTP Client**: `axios` (JWT 인터셉터 포함)
- **Styling**: `Vanilla CSS` (CSS 변수, Flex/Grid, Glassmorphism 패러다임 적용)

### Backend (제공된 환경)
- **Framework**: `Spring Boot` (Port: 8080)
- **API Architecture**: `RESTful API`
- **Auth**: `JWT (JSON Web Token)` 기반 로그인

---

## 📂 주요 폴더 구조 및 역할

```text
src/
 ├── api/           # 서버 요청 담당 레이어
 │   ├── client.ts    - axios 생성 (baseUrl 설정) 및 JWT 자동 갱신 인터셉터 담당
 │   ├── authApi.ts   - 로그인, 회원가입 관련 API 
 │   ├── boardApi.ts  - 게시판 CRUD 및 페이징 검색 데이터 조회
 │   ├── commentApi.ts- 댓글 작성 및 조회
 │   └── fileApi.ts   - 파일 업로드 기능 및 Blob 다운로드 트리거 역할
 │
 ├── components/    # 페이지 간 재사용되는 컴포넌트 묶음
 │    ├── Header.tsx        - 네비게이션 및 로그인 여부 확인
 │    ├── PostCard.tsx      - 목록 내 게시물 아이템 표시 모듈
 │    ├── CommentSection.tsx- 특정 게시물의 댓글 목록 ও 입력 폼
 │    ├── Modal.tsx         - 공통 알림/확인 모달 창
 │    └── ...               - 페이지네이션 및 스피너
 │
 ├── context/
 │   └── AuthContext.tsx  # 로그인 User 상태 및 토큰 전역 관리 (Context API)
 │
 ├── pages/         # 실질적으로 라우팅되는 화면 뷰 레이어
 │   ├── Login/Register - 인증 관련 화면
 │   ├── BoardList      - 그리드 및 리스트를 포함한 게시판 목록 (검색 지원)
 │   ├── BoardDetail    - 상세보기, 첨부파일 렌더링
 │   └── BoardWrite     - 신규 작성 혹은 수정 화면
 │
 ├── types/
 │   └── index.ts     # 백엔드 API 명세와 일치하는 DTO 인터페이스 총괄 파일
 │
 ├── App.tsx          # react-router 경로 설정 및 Private Route 보호 구성
 └── index.css        # 전역 디자인 시스템 변수 지정 (폰트 설정)
```

---

## 🚀 실행 및 설치 방법

### 1. 프론트엔드 환경 설정
터미널에서 아래 명령을 실행하여 프로젝트를 세팅합니다.

```bash
# 1. 패키지 설치
npm install

# 2. 로컬 개발 서버 실행
npm run dev
```

### 2. 백엔드 실행 (전제 조건)
- Spring Boot 애플리케이션이 `http://localhost:8080` 포트로 띄워져 있어야 합니다.

### 3. 접속
브라우저에서 `http://localhost:5173` 으로 접속합니다. 
(접속 시 자동으로 로그인 페이지 또는 대시보드 화면으로 안내됩니다)

---

## 📝 상세 기능 및 한글 주석 지원

모든 코드베이스(`src` 하위의 `.ts(x)`)에는 유지보수 목적으로 상세한 한글 주석이 추가되어 있습니다.
- **인터셉터 로직 (`client.ts`)**: 401 에러를 만났을 때 로컬 스토리지에 있는 refreshToken을 꺼내 새 토큰을 요청하는 과정이 주석 처리됨.
- **라우트 가드 (`App.tsx`)**: PrivateRoute를 사용하여 인증되지 않은 사용자를 리다이렉트시키는 흐름 명시.
- **컴포넌트 설계 (`Pagination`, `FileUpload`)**: 직관적으로 사용 가능하도록 Props 설명을 명확하게 기입했습니다.
