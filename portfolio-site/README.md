# 포트폴리오 사이트

백엔드 개발자 조현우의 포트폴리오입니다. Astro로 만든 정적 사이트입니다. `/resume/<이름>` 만 요청이 올 때 Cloudflare Pages 함수가 만듭니다.

## 실행

```bash
npm install
```

```bash
npm run dev
```

`http://localhost:4321` 에서 확인합니다. 배포용 파일은 `npm run build` 로 `dist/` 에 만듭니다.

## 구조

| 위치 | 내용 |
| --- | --- |
| `src/pages/index.astro` | 메인 페이지 (첫 화면, 소개와 수상, 기술 스택, 대표 프로젝트, 그 밖의 프로젝트) |
| `src/pages/projects/*.mdx` | 프로젝트 상세 페이지 8개. 본문은 Markdown 으로 씁니다. |
| `src/pages/404.astro` | 없는 주소로 들어왔을 때 보여 주는 페이지. 3초 뒤 메인 페이지로 옮깁니다. |
| `src/pages/resume.astro` | 이력서 페이지(`/resume`). 이력서 PDF 를 쪽마다 그림으로 보여 주고, 받는 단추를 둡니다. |
| `src/pages/resume-doc.astro` | 미니 PC 에 둔 문서를 보여 주는 화면(`/resume/<이름>`)의 틀. 함수가 이 틀에 문서 정보를 채웁니다. |
| `functions/resume/[[path]].js` | Cloudflare Pages 함수. `/resume/<이름>` 의 화면을 만들고, PDF 와 쪽 그림을 미니 PC 에서 가져와 전합니다. 문서를 보여 줄 수 없으면 이력서 페이지로 보냅니다. |
| `src/data/projects.ts` | 프로젝트 목록(제목, 분야, 한 줄 소개, 기간, 역할, 대표 기술, 링크, 표지)과 수상, 기술 스택, 머리글 이름, 메일 주소 |
| `src/data/shots.ts` | 프로젝트별 화면 캡처 목록과 사진 설명 |
| `src/data/diagrams.ts` | 구조도의 박스와 화살표 좌표 |
| `src/data/schemas.ts` | DB 구조 그림의 표, 컬럼, 관계 |
| `src/data/resume.json` | 이력서의 Google Drive 주소, PDF 크기, 판 번호, 쪽 크기 |
| `src/components/ProjectCard.astro` | 메인 페이지의 프로젝트 카드 |
| `src/components/ProjectCover.astro` | 카드 표지 그림(브라우저 창, 휴대폰 틀) |
| `src/components/Slider.astro` | 화면 캡처를 옆으로 넘겨 보는 슬라이더. 화살표 단추를 누르거나 마우스로 끌어서 넘깁니다. 상세 페이지 위쪽에 놓입니다. |
| `src/components/Lightbox.astro` | 사진을 누르면 한 장을 크게 보여 주고 아래에 설명을 적는 창. 이력서의 쪽 그림도 이 창으로 크게 봅니다. |
| `src/components/Shot.astro` | 그림 한 장(소개 그림, 동작 흐름 그림) |
| `src/components/Diagram.astro` | 구조도를 SVG 로 그리는 컴포넌트 |
| `src/components/Schema.astro` | DB 표와 관계를 SVG 로 그리는 컴포넌트. 본문에서는 `구조` 아래 `### 데이터 모델` 에 놓습니다. |
| `src/components/Icon.astro`, `src/lib/icons.ts` | 아이콘 |
| `src/components/Todo.astro` | 배포 전에 채워야 하는 값 표시 |
| `src/components/ResumeActions.astro` | 문서를 받는 단추. 이력서 페이지에는 두 개(사이트의 PDF, Google Drive), 미니 PC 의 문서에는 PDF 하나를 둡니다. |
| `src/components/ResumePage.astro` | 문서의 한 쪽(쪽 그림과 크게 보기 링크). 이력서 페이지와 문서 보기 화면의 틀이 함께 씁니다. |
| `src/layouts/` | 공통 레이아웃(`Base.astro`)과 프로젝트 상세 레이아웃(`Project.astro`) |
| `src/styles/global.css` | 색상, 글꼴, 화면 폭별 배치, 인쇄용 스타일 |
| `public/art/` | 첫 화면 그림(`server-stack.webp`)처럼 디자인에 쓰는 그림. 사진 가져오기 스크립트가 건드리지 않습니다. |
| `scripts/import-images.mjs` | 원본 화면 캡처를 사이트용 WebP 로 바꿔 `public/images` 에 넣는 스크립트 |
| `scripts/make-site-images.mjs` | 파비콘(`favicon.ico`)과 링크 미리보기 그림(`og-image.png`)을 만드는 스크립트 |
| `public/resume.pdf`, `public/resume-pages/` | 이력서 PDF 와 쪽 그림(SVG). 스크립트로 넣습니다. |
| `scripts/make-resume-pages.py` | 이력서 PDF 를 사이트에 넣고 쪽 그림을 만드는 스크립트 |
| `public/_headers` | Cloudflare Pages 가 응답에 붙이는 머리글. 이력서 PDF 와 쪽 그림이 검색 결과에 나오지 않게 합니다. |
| `public/_routes.json` | 함수를 거치는 주소. `/resume/` 아래만 함수로 보내고, 이력서 페이지(`/resume/`) 자체는 뺍니다. |

## 디자인

어두운 바탕에 라임색으로 강조합니다. 색과 글꼴은 `src/styles/global.css` 맨 위의 변수에 모여 있습니다.
인쇄하거나 PDF 로 저장할 때는 같은 파일 맨 아래의 인쇄용 규칙이 흰 바탕과 어두운 글씨로 바꿉니다.

머리글 왼쪽 위 이름은 `src/data/projects.ts` 의 `profile.brand`, 소개 구역의 메일 주소는 `profile.email` 에서 바꿉니다.

## 프로젝트 페이지 추가

1. `src/data/projects.ts` 의 `mainProjects` 또는 `subProjects` 에 항목을 추가합니다. `path` 는 `'projects/<이름>/'` 입니다. `cover` 에는 카드 표지에 쓸 사진을 두 장 적습니다(브라우저 창 두 장, 휴대폰 두 대, 브라우저 창과 휴대폰 중에서 고릅니다).
2. `src/pages/projects/<이름>.mdx` 를 만들고 `washcall.mdx` 의 머리말 형식을 따릅니다. 머리말의 `project` 값은 `projects.ts` 의 `key` 와 같아야 합니다.
3. 머리말 `meta` 에서 이름에 '기간'이나 '역할'이 들어간 줄은 제목 오른쪽에, 나머지 줄과 `stack` 은 본문 위의 표에 놓입니다.
4. 본문의 `##` 제목이 왼쪽 목차가 됩니다. 순서는 프로젝트 소개, 주요 기능, 담당 역할, 구조, 사례, 회고입니다.

## 사진

사진은 `public/images` 에 직접 넣지 않고 스크립트로 가져옵니다.

1. `src/data/shots.ts` 에 사진을 추가합니다. `file` 은 원본 사진 폴더 기준 경로(확장자 없음), `title` 은 슬라이더에 보이는 제목, `desc` 는 크게 봤을 때 아래에 보이는 설명입니다. 원본 파일 이름이 한글이면 `id` 로 영문 이름을 정합니다.
2. 아래 명령으로 가져옵니다. `public/images` 를 비우고 `shots.ts` 에 적힌 사진만 다시 만듭니다.

```bash
node scripts/import-images.mjs "<원본 사진 폴더>"
```

3. `shots.ts` 의 key 가 `projects.ts` 의 `key` 와 같으면 그 프로젝트 상세 페이지 위쪽에 슬라이더가 자동으로 놓입니다. 탭이 두 개 이상이면 PC·모바일처럼 탭으로 나뉩니다.
4. 카드 표지(`projects.ts` 의 `cover`)도 이 사진을 씁니다. 표지에 쓴 사진을 `shots.ts` 에서 빼면 표지 경로도 함께 바꿉니다.

## 이력서

`/resume` 에서 이력서를 쪽마다 그림으로 보여 주고, PDF 를 사이트와 Google Drive 에서 받게 합니다.
쪽 그림은 SVG 입니다. 글자를 선으로 옮긴 그림이라 휴대폰에서 확대해도 흐려지지 않습니다.
쪽 그림을 누르면 프로젝트 사진처럼 창이 열려 크게 보입니다. 창 폭에 맞춰 보여 주고, 넘치는 부분은 창 안에서 스크롤합니다. 누른 자리가 창 가운데에 오고, 넘기는 단추는 글을 가리지 않게 닫기 단추 옆에 둡니다.
휴대폰처럼 창이 문서의 실제 크기(100%)보다 좁을 때는 화면 폭에 맞춰 열리고, 문서를 누르면 그 자리가 실제 크기로 커집니다(다시 누르면 돌아옵니다). 두 손가락으로 확대·축소하는 것은 브라우저의 기능을 그대로 씁니다.
이력서를 바꿀 때는 아래 명령에 새 PDF 경로를 적습니다. Python 과 PyMuPDF 가 필요합니다(`pip install pymupdf`).

```bash
python scripts/make-resume-pages.py "<이력서 PDF 경로>"
```

- PDF 를 `public/resume.pdf` 로 복사하고, 쪽 그림을 `public/resume-pages` 에 다시 만들고, PDF 크기와 판 번호, 쪽 크기를 `src/data/resume.json` 에 적습니다.
- 판 번호는 PDF 내용에서 만든 짧은 값입니다. 페이지가 쪽 그림과 PDF 의 주소 끝에 붙입니다(`?v=…`). 쪽 그림과 PDF 는 파일 이름이 늘 같고 브라우저에 4시간 저장되므로, 붙이지 않으면 이력서를 바꾼 뒤에도 전에 본 사람에게 예전 파일이 보입니다.
- Google Drive 의 파일은 따로 바꿉니다. Drive 에서 새 버전으로 올리면 주소가 바뀌지 않습니다. 주소가 바뀌었으면 `src/data/resume.json` 의 `drive` 를 고칩니다.
- 이력서에는 연락처가 들어 있어 검색 결과에 나오지 않게 했습니다. 페이지는 `noindex` 로, PDF 와 쪽 그림은 `public/_headers` 로 막습니다.
- 머리글 메뉴와 바닥글의 "이력서"가 이 페이지로 갑니다.

## 미니 PC 의 문서 보기

미니 PC(홈서버)의 문서 폴더에 `<이름>.pdf` 를 넣으면 `/resume/<이름>` 에서 이력서 페이지와 같은 화면으로 보입니다.
문서는 이 저장소에 들어가지 않고, 사이트를 다시 배포하지 않아도 됩니다. 폴더의 파일을 바꾸면 화면도 바뀌고, 지우면 그 주소는 사이트에 넣어 둔 이력서(`/resume`)로 넘어갑니다.

| 주소 | 내용 |
| --- | --- |
| `/resume/<이름>` | 문서 보기 화면. 쪽 그림을 누르면 크게 보입니다. |
| `/resume/<이름>.pdf` | PDF 파일. "PDF 다운로드" 단추가 이 주소를 받습니다. |
| `/resume/<이름>/page-<쪽>.svg` | 쪽 그림 |

- 요청이 오면 `functions/resume/[[path]].js` 가 미니 PC 의 문서 서비스(`https://files.2jang.dev`)에서 문서 정보(쪽 수, 쪽 크기, 파일 크기)를 받아, 틀(`src/pages/resume-doc.astro`)의 자리 표시(`__DOC_...__`, `__PAGE_...__`)에 채워 내보냅니다. PDF 와 쪽 그림도 같은 서비스에서 가져와 전합니다. 문서 서비스의 코드는 이 저장소에 없습니다.
- 틀은 `/resume-doc/` 로 빌드됩니다. 틀의 조각(`<template data-doc-part>`) 이름이나 자리 표시를 바꾸면 함수도 함께 고칩니다.
- 받는 단추는 "PDF 다운로드" 하나입니다. Google Drive 단추는 사이트에 넣어 둔 이력서(`/resume`)에만 있습니다.
- 검색 결과에 나오지 않게 화면에는 `noindex` 를, 모든 응답에는 `X-Robots-Tag` 를 붙입니다. 문서 목록을 보여 주는 주소는 없습니다. 다만 이름을 아는 사람은 누구나 볼 수 있으므로, 폴더에는 공개해도 되는 문서만 둡니다.
- 문서를 보여 줄 수 없으면 사이트에 넣어 둔 이력서로 보냅니다(302). 없는 이름일 때, 미니 PC 가 꺼져 있거나 연결되지 않을 때, 그 밖의 오류가 났을 때입니다. 화면 주소(`/resume/<이름>`)와 `/resume/` 아래의 다른 주소는 `/resume/` 로, PDF 주소(`/resume/<이름>.pdf`)는 `/resume.pdf` 로 갑니다. 쪽 그림 주소는 보내지 않고 404 나 503 으로 답합니다.
- 보낼 때 응답의 `X-Resume-Fallback` 머리글에 까닭을 적습니다: `missing`(없는 문서), `unavailable`(미니 PC 에 연결되지 않음), `error`(그 밖의 오류). 화면에는 보이지 않으므로, 문서가 안 열릴 때 `curl -I` 로 확인합니다.
- 사이트에 넣어 둔 이력서(`/resume`)는 미니 PC 와 상관없이 열립니다.
- 함수는 Cloudflare Pages 에서만 돕니다. 로컬 개발 서버(`npm run dev`)에서는 `/resume/<이름>` 이 열리지 않으므로, PR 의 미리보기 배포에서 확인합니다.

## 저장소와 서비스 링크

`src/data/projects.ts` 의 `repos` 와 `demo` 가 메인 페이지 카드와 상세 페이지의 링크가 됩니다.
"서비스 열기" 링크는 `demo.up` 이 `true` 일 때 표시됩니다. 서비스를 내렸을 때 `false` 로 바꾸면 숨겨집니다.

## 파비콘과 링크 미리보기 그림

`public/favicon.ico` 와 `public/og-image.png` 는 스크립트로 만든 파일입니다. 파비콘은 `public/favicon.svg`(머리글 왼쪽 위 아이콘)로, 미리보기 그림은 메인 페이지 첫 화면을 찍어서 만듭니다.
첫 화면 문구나 아이콘을 바꿨으면 아래 순서로 다시 만듭니다. 미리보기 그림을 찍을 때 컴퓨터에 설치된 Edge 나 Chrome 을 화면 없이 실행합니다.

```bash
npm run build
```

```bash
node scripts/make-site-images.mjs
```

GitHub 프로필 README 맨 위의 배너(저장소 루트의 `assets/banner.png`)도 같은 스크립트로 만듭니다. 첫 화면의 제목 부분만 찍습니다.

```bash
node scripts/make-site-images.mjs --banner=../assets/banner.png
```

## 배포

배포 주소는 `astro.config.mjs` 의 `site`(`https://2jang.dev`)입니다. 링크 미리보기와 대표 주소(canonical)에 쓰이므로, 주소가 바뀌면 함께 고칩니다.

Cloudflare Pages 설정값입니다.

| 항목 | 값 |
| --- | --- |
| 루트 디렉터리 | 이 폴더(저장소 안의 `portfolio-site`) |
| 빌드 명령 | `npm run build` |
| 빌드 출력 디렉터리 | `dist` |
| Node 버전 | `.node-version` 파일의 버전. 적용되지 않으면 환경 변수 `NODE_VERSION` 에 같은 값을 넣습니다. |

Astro 7 은 Node 22.23.4 이상이 필요합니다. 없는 주소는 `dist/404.html` 이 처리합니다.
`functions` 폴더의 함수는 Cloudflare Pages 가 배포할 때 함께 올립니다. 따로 설정할 것은 없습니다.

## 배포 전 점검

- `src` 에서 `<Todo` 를 검색해 남은 항목이 없어야 합니다.
- 사진에 실제 이름, 학번, 전화번호가 보이지 않아야 합니다.
