# zero-iron-j.github.io

전영철의 포트폴리오 사이트입니다. Astro로 만들고 GitHub Pages로 배포합니다.

## 로컬에서 보기

```bash
npm install
npm run dev      # http://localhost:4321
```

## 무엇을 어디서 고치나요

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 이력, 경력, 기술, 자격증, 프로젝트 요약 | `src/data/profile.json` |
| 프로젝트 상세 내용(그림·수식·설명), 실험 기록 | `src/content/projects/<프로젝트 id>.mdx` |
| 색·글꼴·간격 | `src/styles/global.css` 맨 위의 `:root` |
| 강의·발표 이력과 증빙 링크 | `src/data/evidence.json` |
| 홈 화면 구성 | `src/pages/index.astro` |
| 상세 페이지 구성 | `src/pages/projects/[id].astro` |

### 자주 하는 업데이트

- **실험 기록 추가**: 해당 `.mdx` 파일의 `log:`에 한 줄 추가 (오래된 순으로 쓰면 화면엔 최신이 위로)
- **최종 업데이트 날짜**: `profile.json` → `updatedAt`
- **데모 영상**: 영상 파일을 `public/media/`에 넣고 `projects[].media.demoVideo`에 `/media/파일.mp4`
- **소개 문구**: `profile.json` → `profile.summaryLinesKo` (한 줄에 한 문장). `summaryKo`는 검색·공유 미리보기용으로 같은 내용을 한 문단으로 둡니다. 한 줄 문구 `taglineKo`는 모바일에서 쉼표 뒤에서 줄이 바뀝니다.
- **어학 점수**: `profile.json` → `languages`에 `{ "name": "TOEIC", "score": "900", "issuedAt": "2026-01", "issuer": "ETS" }` 형식으로 추가하면 자격증 · 어학 섹션 맨 위에 최신순으로 나옵니다.
- **경력 → 관련 프로젝트 링크**: `profile.json` → `experience[].projectId`에 프로젝트 id (예: `"education-market-intelligence"`)
- **프로젝트 대표 이미지**: `public/projects/<id>.jpg`에 넣고 `projects[].media.thumbnail`에 `"/projects/<id>.jpg"` (가로 4:3, 1200×900px 이상 권장). 비워 두면 자리 표시가 나옵니다. 홈 대표 프로젝트에는 `featured: true`인 것만 `order` 순서로 나옵니다.
- **섹션 간격**: `src/styles/global.css`의 `--block-gap`(섹션 사이), `--block-top`(소개 아래)
- **프로필 사진**: `public/profile.jpg`에 넣고 `profile.image`에 `"/profile.jpg"` (세로 4:5, 800×1000px 이상 권장). 비워 두면 같은 크기의 자리 표시가 나옵니다.
- **사이드바 메뉴**: `src/layouts/Base.astro`의 `nav` 목록 (id는 홈 섹션 id와 같게)
- **공개 이메일, 이력서 PDF**: `profile.links.publicEmail`, `profile.links.cv` (PDF는 `public/`에)

## 화면에 표시하는 규칙

- 값이 `null`이거나 빈 목록이면 그 항목·섹션은 자동으로 숨겨집니다.
- `publicationReviewRequired: true`인 회사 프로젝트·경력의 **정량 수치(metrics, achievements)는 공개 승인 전까지 레포에 넣지 않습니다.** 이 레포는 public이라 JSON 원문도 공개되기 때문입니다. 승인되면 원본 자료에서 해당 값을 추가하고 `publicationApproved: true`로 바꾸세요.
- 내부 검토 메모(`editorialReview`), 만점 기준이 없는 학점처럼 공개 전 확인이 필요한 값도 레포에 넣지 않습니다.
- `technicalNotes`는 `status`가 `planned`가 아니고 `url`이 있을 때만 표시됩니다.
- `editorialReview`는 화면에 나오지 않습니다 (내부 검토 메모).

## 증빙 데이터 원칙

- 비공개 마스터 아카이브(`career-archive`)는 **레포에 넣지 않습니다.** 공개해도 되는 기록과 링크만 `evidence.json`에 골라 담습니다.
- 증빙 등급: `direct`(공식 자료에 실명 확인) / `context`(과정·행사 자체 자료, 개인 역할 증명 아님). 검색 색인만 확인된 자료(lead)는 넣지 않습니다.
- 모든 기록은 ① 경력명 ② 기간 ③ 본인 역할 ④ 정량 성과 ⑤ 공식 증빙 링크 ⑥ 확인 범위(`claim`)를 함께 적습니다.
- 공동 강사진 과정, 약력에만 있는 이력처럼 확인 범위가 제한된 항목은 화면에도 그 범위를 그대로 표시합니다.
- 링크를 다시 확인하면 `checkedAt`을 갱신합니다.

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 자동으로 빌드·배포합니다.
레포 Settings → Pages → Source를 **GitHub Actions**로 설정해야 합니다.
