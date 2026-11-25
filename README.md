# 홍정의 포트폴리오 (Justice Hong — Portfolio)

음성인식(STT)·LLM 기반 의료 서비스를 클라이언트부터 서버·인프라까지 개발하고 운영하는
풀스택 개발자 홍정의의 포트폴리오 사이트입니다.

**Live:** https://justicehong.github.io/web-porfolio/

## 구성

| 섹션 | 내용 |
|---|---|
| Hero | 한 줄 소개와 프로필 요약(코드 창 카드) |
| About | 소개, 소속·직책, 연락처 |
| 요약 카드 | 경력·도메인·담당 범위·배포 플랫폼 |
| Work Experience | 2020년부터의 경력 (현재 ㈜퍼즐에이아이 서버파트 파트장) |
| Projects | 재직 기간 프로젝트 타임라인(간트) + 프로젝트 13건을 역시간순으로 정리 |
| Skills | Backend · Frontend/App · Infra/DB · AI/Voice · Ops 영역별 기술 태그 |
| Education | 교육·병역·전공 |
| Contact | 이메일 · 전화 · GitHub, 상단 "연락하기" 버튼은 창으로 표시 |

병원·고객사 등 외부 기관명은 공개 사이트 특성상 익명으로 표기합니다.

## 파일 구조

| 경로 | 내용 |
|---|---|
| `index.html` | 페이지 전체 (섹션별 주석으로 구분) |
| `assets/css/main.css` | 전체 스타일. 색·글꼴·간격은 파일 맨 위 CSS 변수(`:root`)에서 관리 |
| `assets/js/main.js` | 연락하기 창, 복사 버튼, 모바일 메뉴, 현재 섹션 표시 |
| `images/about.jpg` | About 사진 |

빌드 과정과 외부 라이브러리 없이 HTML / CSS / JavaScript만으로 작성했습니다.

## 디자인

Claude 디자인 문서(DESIGN.md)의 토큰을 따릅니다.

- 크림 캔버스(`#faf9f5`)에 따뜻한 잉크색 글자, 코랄(`#cc785c`)은 주요 버튼에만 사용
- 제목은 세리프(굵기 400), 본문은 산세리프, 코드 창은 JetBrains Mono
- 그림자 대신 면 색으로 구분: 크림 → 크림 카드 → 다크 카드(코드 창·타임라인·재직 안내) → 다크 푸터
- Copernicus / StyreneB는 공개 웹폰트가 아니어서 Source Serif 4 + Noto Serif KR, Inter + Noto Sans KR로 대체

## 수정 방법

- 내용 수정: `index.html`의 각 섹션(`#about`, `#experience`, `#projects`, `#skills`, `#education`, `#contact`)을 직접 편집
- 경력·프로젝트 항목은 `<article class="entry">` 한 덩어리가 항목 하나입니다. 기존 항목을 복사해 내용만 바꾸면 됩니다.
- 프로젝트 타임라인(`.timeline`): 축은 2025.04 ~ 현재(20개월) 기준이며 막대 위치는 `%`로 지정합니다.
  `--start = (시작월 − 2025.04) ÷ 20`, 진행 중이면 `--span = 100% − --start`.
  프로젝트를 추가하면 `.tl-row` 한 줄과 상세 항목(`id="prj-*"`)을 함께 추가하고,
  2026.12 이후에는 축 길이(눈금 간격 15% = 3개월)도 함께 조정해야 합니다.
- 연락처를 바꿀 때는 About, Contact, 연락하기 창(`#contact-dialog`) 세 곳을 함께 수정합니다.
- 로컬 확인: `index.html`을 브라우저로 열거나 `python3 -m http.server 8000` 후 http://localhost:8000 접속

## 배포

GitHub Pages — `main` 브랜치 루트를 그대로 서빙합니다 (Settings › Pages › Deploy from a branch).
`main`에 push하면 1~2분 내 자동 반영됩니다. `.nojekyll`로 Jekyll 빌드를 생략합니다.

## 라이선스

콘텐츠(텍스트·이미지): © 홍정의. 무단 전재를 금합니다.

_Last updated: 2026.11_
