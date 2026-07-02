# 프로미스나인 x 개발 포트폴리오 허브 사이트

Linktree를 대체하는 개인 포트폴리오 허브입니다. 방문자에게 프로필/소개 + 프로젝트 카드 그리드를 보여주고,
관리자(본인)는 로그인 후 프로젝트를 추가/수정/삭제할 수 있어요.

- 디자인: **Hub Design System** 시안 기준 (순백 캔버스 · 히어로 스카이블루 워시 · Pretendard + JetBrains Mono)
- 관련 문서: `PRD.md`, `화면정의서.md` (Downloads 폴더)

## 실행 방법

터미널(PowerShell)에서 이 폴더로 이동한 뒤:

```bash
npm install      # 1) 필요한 라이브러리 설치 (처음 1번만)
npm run dev      # 2) 개발 서버 실행 → 표시되는 http://localhost:5173 접속
```

- `npm install` : `package.json`에 적힌 라이브러리(React, Vite 등)를 인터넷에서 받아 `node_modules/`에 설치합니다.
- `npm run dev` : 개발용 서버를 켭니다. 코드를 저장하면 브라우저가 자동으로 새로고침돼요(HMR).
- `npm run build` : 배포용 정적 파일을 `dist/` 폴더로 빌드합니다.
- `npm run preview` : 빌드된 결과를 로컬에서 미리 확인합니다.

## 관리자 사용법

1. 홈 화면 맨 아래 **"관리자"** 링크 클릭 → 로그인 화면
2. 로그인 (데모 계정): 아이디 아무 값 + 비밀번호 `admin`
3. 대시보드에서 프로젝트 추가/수정/삭제, 공개/비공개 토글

> ⚠️ 지금 로그인과 데이터 저장은 **브라우저(localStorage) 기반 데모**입니다.
> 관리자가 편집한 내용은 그 브라우저에만 저장돼요. 실제로 모든 방문자에게 반영되게 하려면
> 백엔드(예: Supabase)를 붙여야 합니다. (아래 "다음 단계" 참고)

## 폴더 구조

```
portfolio-hub/
├── public/
│   ├── fonts/            # Pretendard, JetBrains Mono (셀프호스팅)
│   └── profile.jpg       # 프로필 사진
├── src/
│   ├── main.jsx          # 진입점 (라우터 세팅)
│   ├── App.jsx           # 라우팅 + 전역 Provider
│   ├── styles/           # 디자인 토큰 CSS (색상/타이포/여백/모양/폰트)
│   ├── components/       # 디자인 시스템 컴포넌트 (Button, Card, Badge ...)
│   ├── context/          # 프로젝트 / 토스트 / 인증 상태
│   ├── data/             # 프로필 콘텐츠 + 프로젝트 저장소(localStorage)
│   └── screens/          # Home / Login / Dashboard / Editor 4개 화면
├── vercel.json           # Vercel 배포 시 SPA 라우팅 설정
└── vite.config.js
```

## 배포 (GitHub → Vercel)

1. 이 폴더를 GitHub 저장소에 push
2. Vercel에서 저장소 연동 → 프레임워크 자동 감지(Vite) → 배포
3. `vercel.json` 덕분에 `/admin` 같은 주소를 새로고침해도 정상 동작합니다.

## 다음 단계 (선택)

- **실제 백엔드 연결**: `src/data/projectsStore.js`의 load/persist와 `src/context/AuthContext.jsx`를
  Supabase(DB·Storage·Auth) 호출로 교체하면 화면 코드는 거의 그대로 재사용됩니다.
- **실제 썸네일**: 각 프로젝트에 실제 스크린샷(4:3/1:1)을 업로드.
- **아이콘/로고**: 인스타 공식 글리프, 확정 로고로 교체(현재는 Lucide/placeholder).
