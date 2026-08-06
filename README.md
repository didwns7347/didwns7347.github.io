# didwns7347.github.io

React 포트폴리오 — Vite로 빌드해 GitHub Pages에 배포합니다.

## 로컬 실행

```bash
npm install
npm run dev
```

## 배포

`master`에 push하면 GitHub Actions가 자동 빌드·배포합니다.

최초 1회 GitHub 저장소에서:

1. **Settings → Pages**
2. Source를 **GitHub Actions**로 선택

사이트: https://didwns7347.github.io

## 내용 수정

- 프로필/스킬: `src/data/profile.ts`
- 프로젝트 이력: `src/data/projects.ts`
- 원본 이력서 메모: `docs/gogo-improved.md`

프로젝트 카드 이미지는 `cover` 필드에 경로를 넣으면 됩니다.  
예: `cover: '/projects/compliance-chatbot/cover.webp'`  
파일이 없으면 그라데이션 플레이스홀더가 표시됩니다.
