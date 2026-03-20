# Siwatt — 히타이트 역사 카드 학습 앱

## 기술 스택
- Vite + React 18 + TypeScript (SPA)
- React Router v6 (HashRouter, GitHub Pages 호환)
- Tailwind CSS, Zustand (localStorage persist), date-fns
- i18n: react-i18next (한국어/영어)
- 패키지 매니저: pnpm
- 배포: GitHub Pages

## 주요 규칙
- 카드 데이터 작성/검수 시 `docs/references.md`의 출처를 반드시 참고할 것
- 카드 데이터는 `src/data/cards.ko.json` (한국어), `src/data/cards.en.json` (영어) 두 벌 유지
- UI 문자열은 `src/i18n/ko.json`, `src/i18n/en.json`에서 관리
- localStorage 키는 `siwatt-storage` (Zustand persist), `siwatt_start_date`, `siwatt_lang`
- 스토어: `useSiwattStore` (`src/store/useSiwattStore.ts`)
- 총 카드 수: 30장 (TOTAL_CARDS 상수)
