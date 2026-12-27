# 뭐 먹을래? — 독립 웹앱 (PWA)

> **음식 사진 안내**
> 음식 사진은 메뉴 이해를 돕기 위한 **AI 생성 유사 사진**입니다. 실제 음식점의 메뉴를 촬영한 사진이 아니며, 실제 판매 메뉴·가격·양과 다를 수 있습니다.
> 사진의 생성 방식과 61종 목록은 [`docs/FOOD_PHOTO_CREDITS.md`](docs/FOOD_PHOTO_CREDITS.md)에 정리해 두었습니다.

이 저장소는 **뭐 먹을래?** 를 PC 브라우저와 iOS·Android 휴대폰에서 링크 하나로 바로 열 수 있도록 **독립 웹앱(PWA)** 으로 빌드해 배포하는 곳입니다.

- 배포 주소: <https://sunwoo7448.github.io/what-to-eat-web/>
- 안드로이드 앱 소스 저장소(`sunwoo7448/what-to-eat`)와는 **별개의 저장소**입니다. 이 저장소에는 안드로이드(Capacitor) 프로젝트가 들어 있지 않으며, 안드로이드 앱과 웹앱은 각각 따로 배포됩니다.

## 무엇이 다른가요?

- **샘플 모드 전용:** 카카오 REST API 키를 넣지 않은 빌드입니다. 그래서 앱은 의정부역 주변 샘플 식당 18곳으로 항상 동작하고, 외부 API 호출이나 API 키 관련 오류가 없습니다.
- **PC 발표용 폰 프레임:** 화면 폭이 640px 이상인 PC 브라우저에서는 앱이 화면 가운데의 세로형 폰 프레임(약 400px 폭) 안에 표시되고, 하단 탭바·상세 시트·모달도 모두 프레임 안에 머뭅니다. 휴대폰(640px 미만)에서는 프레임 없이 전체 화면으로 보입니다.
- **PWA 설치:** `manifest.webmanifest`와 서비스 워커가 포함되어 있어, 휴대폰 브라우저에서 “홈 화면에 추가”로 앱처럼 실행할 수 있습니다.
- **GitHub Pages 하위 경로(`/what-to-eat-web/`) 지원:** 모든 음식 사진·아이콘·매니페스트 경로가 `base` 설정을 따릅니다.

## 주요 기능

- **홈 — 가까운 순 리스트:** 도보 시간(67m/분) 기준 가까운 순으로 식당을 보여 주고, 10분 / 20분 / 30분 도보 반경과 카테고리 칩으로 걸러 봅니다.
- **릴스 — 세로 스와이프:** 식당 사진을 세로로 넘겨 보고, 더블탭으로 KEEP(보관함)에 담습니다.
- **밸런스 게임 · 룰렛:** 큰 갈래 → 스타일 VS → 가격대 순으로 후보를 좁힌 뒤 룰렛을 돌려 오늘의 한 곳을 정합니다.
- **가게 상세 시트:** 확인된 정보만 보여 주고, 카카오맵 · 네이버 지도 · 구글 검색으로 이어 줍니다.
- **OS 라이트/다크 자동 연동:** 시스템 설정에 맞춰 라이트·다크 UI가 자동으로 바뀝니다.

## 로컬 실행 · 빌드

Node.js 18 이상(권장 20 LTS 이상)이 필요합니다.

```bash
npm install            # 의존성 설치
npm run dev            # 개발 서버 실행 (Vite)
npm run build          # 타입 검사(tsc -b) + 프로덕션 빌드 (dist/)
npm run preview        # 빌드 결과 미리보기
npm run check:secrets  # 비밀값·금지 파일 자동 점검
```

> 빌드 결과는 GitHub Pages 하위 경로를 기준으로 만들어집니다. 로컬에서 빌드 결과를 확인할 때는 `npm run preview`가 안내하는 주소(`http://localhost:4173/what-to-eat-web/`)를 여세요.

## 폴더 구조

```text
src/
├── data/restaurants.ts   # 샘플 식당 18곳 (의정부역 주변)
├── types/                # Restaurant, Category, FilterState 등 타입
├── hooks/                # 탭 스와이프(슬라이드 페이저) 훅
├── utils/                # 거리·필터·저장(localStorage)·밸런스·외부 링크·음식 사진 매칭·위치 결정
├── components/           # 카드·모달·상세 시트·룰렛·스플래시·음식 사진 컴포넌트
├── pages/                # HomePage · ReelsPage · GamePage
└── App.tsx               # 3페이지 슬라이드 트랙·전역 상태·데스크톱 폰 프레임
public/
├── food/                 # AI 생성 유사 음식 사진 61종 (640×480 JPEG)
├── manifest.webmanifest  # PWA 매니페스트
├── sw.js                 # PWA 서비스 워커(캐시 없이 최신 파일 제공)
└── *.png                 # 앱 아이콘·파비콘
docs/FOOD_PHOTO_CREDITS.md   # 음식 사진 AI 생성 안내·목록
scripts/check-secrets.mjs    # 비밀값·금지 파일 자동 점검
```

## 배포

- `main` 브랜치: 웹앱 소스
- `gh-pages` 브랜치: 빌드 결과(`dist/`, `.nojekyll` 포함) — GitHub Pages가 이 브랜치의 루트에서 배포합니다.

## 제작

변선우
