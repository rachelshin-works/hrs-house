# Rachel Portfolio Website

포트폴리오 웹사이트 — Sanity CMS + Next.js

## 시작하기

### 1. Sanity 프로젝트 생성

1. [sanity.io/manage](https://www.sanity.io/manage)에서 새 프로젝트 생성
2. `.env.local` 파일 생성:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-08-28
```

3. CORS 설정:
```bash
npx sanity cors add http://localhost:3000 --credentials
```

4. 스키마 배포:
```bash
npx sanity schema deploy
```

### 2. 개발 서버 실행

```bash
# 웹사이트 (localhost:3000)
npm run dev

# Sanity Studio (localhost:3333) — CMS 관리
npm run studio
```

Studio는 `/studio` 경로에서도 접근 가능합니다.

## CMS 구조

### Project (프로젝트)

| 필드 | 타입 | 설명 |
|------|------|------|
| `tag` | string | 단일 문자 식별자 (h, r, s, *) |
| `title` | string | 프로젝트 제목 |
| `subtitle` | string | 제목 뒤 `\|` 로 표시되는 부제 |
| `year` | string | 연도 (예: 2026, 2025-) |
| `categories` | string[] | 카테고리 목록 |
| `order` | number | 인덱스 정렬 순서 |
| `description` | Portable Text | 상세 설명 (행 클릭 시 표시) |
| `url` | url | 외부 링크 |
| `images` | image[] | 이미지 갤러리 (full / half 레이아웃) |

### Site Settings (사이트 설정)

| 필드 | 타입 | 설명 |
|------|------|------|
| `sidebarText` | text | 사이드바 설명 텍스트 |
| `sidebarLink` | url | 사이드바 링크 URL |
| `sidebarLinkLabel` | string | 링크 텍스트 (예: "in here") |

## 폰트

Print Sans (`font/FAIRE-PrintSans-Regular.woff2`) — `public/fonts/`에 복사됨

## 동작

- 홈페이지: 프로젝트 인덱스 테이블 (tag, projects, year, categories)
- 행 클릭: 해당 프로젝트 상세 내용(텍스트, URL, 이미지)이 아래에 펼쳐짐
- 다른 행: 회색으로 dim 처리
- 컬럼 헤더 클릭: 정렬
