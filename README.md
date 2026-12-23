# 🪶 TSBOARD

<p align="center">
  <img src="https://img.shields.io/badge/지원_종료-2026--12--31-E11D48?style=flat-square" alt="2026년 12월 31일 지원 종료">
  <img src="https://img.shields.io/github/license/sirini/tsboard?style=flat-square&color=5D6D7E" alt="license">
  <img src="https://img.shields.io/github/stars/sirini/tsboard?style=flat-square&color=F4D03F" alt="stars">
</p>

> [!IMPORTANT]
> **TSBOARD는 2026년 12월 31일부로 지원을 종료합니다.** 이후에는 보안 수정을 포함한 업데이트를 제공하지 않습니다.
> 후속 프로젝트인 **[NUBO](https://github.com/sirini/nubo)** 로 옮겨 주세요. 회원, 게시글, 댓글, 첨부파일을 그대로 쓸 수 있습니다.
> 👉 [NUBO로 전환하기](#nubo로-전환하기)

> [!WARNING]
> **TSBOARD 1.3.0 이하는 보안 업데이트가 필요합니다.** 로그인하지 않은 사용자가 비밀글과 회원 전용 게시판의 글을 읽을 수
> 있습니다(KVE-2026-4081). 당장 전환하기 어렵다면 먼저 [1.3.1로 업데이트](#130에서-131로-업데이트)하세요.

TSBOARD는 Vue 3와 [GOAPI](https://github.com/sirini/goapi)로 만든 가벼운 SPA 커뮤니티입니다. 현재 버전 1.3.1은
GOAPI 2.0.2를 사용합니다.

## 왜 NUBO인가요?

NUBO는 TSBOARD를 만든 개발자가 이어서 개발하는 커뮤니티 빌더입니다. 같은 GOAPI를 쓰므로 데이터를 변환할 필요가 없고,
TSBOARD에 없던 기능을 바로 쓸 수 있습니다. 실제 모습은 [nubohub.org](https://nubohub.org)와 사진 커뮤니티
[sensta.me](https://sensta.me)에서 볼 수 있습니다.

| | TSBOARD 1.3 | NUBO 2 |
| --- | --- | --- |
| 지원 | 2026-12-31 종료 | 계속 개발 중 |
| 검색 노출 | 기본 메타데이터만 제공 | 서버에서 완성한 페이지(SSR)를 제공 |
| 디자인 | 고정된 화면 한 가지 | 미니멀·블록·전시실 스킨을 관리자 화면에서 선택 |
| 게시판 화면 | 모든 게시판이 같은 피드 | 게시판, 블로그, 갤러리, 뉴스, 거래별 전용 화면 |
| 반응 | 추천 | 리액션 20종, 댓글 `@멘션`과 "도움됐어요" |
| 회원 활동 | 레벨과 포인트 | 자동 등업, 업적 배지, 포인트 내역 |
| 글쓰기 | Tiptap 편집기 | 표·코드·YouTube 삽입, AI 글쓰기 코치(선택) |
| 운영 | 회원·게시판·신고·메일 관리 | 금지어, 도배 방지, 방문 통계, 보안 기록 추가 |

**달라지는 점도 있습니다.** NUBO는 정적 파일이 아니라 Node.js 프로세스로 화면을 제공하므로 메모리를 더 씁니다. 작은
서버라면 다른 PC에서 빌드한 결과만 올릴 수 있습니다
([안내](https://github.com/sirini/nubo/blob/main/docs/GETTING_STARTED.md#8-저사양-서버를-위한-로컬-빌드-원격-배포)).
TSBOARD 소스를 직접 고쳐 쓰고 있었다면 그 화면은 NUBO 스킨으로 다시 만들어야 합니다.

## NUBO로 전환하기

TSBOARD의 데이터베이스와 업로드 폴더를 그대로 연결합니다. 글(`/board/게시판/번호`)과 프로필(`/user/번호`) 주소가 같아서
기존 링크도 유지되고, 회원은 쓰던 이메일과 비밀번호로 로그인합니다.

필요한 환경은 Ubuntu 22.04 이상(x86-64), Node.js 22.22.3 이상(또는 24.15 이상), MySQL 8 또는 MariaDB 10.6 이상입니다.

**1. 백업합니다.** DB, 업로드 폴더, `.env`를 서버 밖에 복사하세요. 가능하면 복사한 DB로 먼저 시험해 보세요.

**2. NUBO를 새 폴더에 받습니다.** 아래 예시는 TSBOARD가 `/var/www/tsboard`에 있을 때입니다.

```bash
cd /var/www
git clone --branch v2.0.3 https://github.com/sirini/nubo.git
cd nubo
cp /var/www/tsboard/.env .env.goapi
chmod 600 .env.goapi
```

**3. `.env.goapi`에서 다음 값만 바꿉니다.** DB 접속 정보, `DB_TABLE_PREFIX`, `JWT_SECRET_KEY`, `GOAPI_BASE`와 소셜 로그인
설정은 그대로 두세요. `NUBO_UPLOAD_DIR`에는 지금 쓰는 업로드 폴더의 전체 경로를 적습니다.

```dotenv
GOAPI_VERSION=2.0.3
GOAPI_HOST=127.0.0.1
GOAPI_PORT=3006
NUBO_UPLOAD_DIR=/var/www/tsboard/upload
NUBO_TRUSTED_PROXY_CIDRS=127.0.0.1/32,::1/128
```

**4. 웹 설정 파일 `.env`를 만듭니다.** 기존 데이터를 연결할 때는 `./bin/nubo setup`을 쓰지 말고 직접 작성하세요.

```dotenv
NITRO_HOST=127.0.0.1
NITRO_PORT=3000
NUXT_API_BASE_INTERNAL=http://127.0.0.1:3006/goapi
NUXT_PUBLIC_GOAPI_BASE=goapi
NUXT_PUBLIC_VERSION=2.0.3
NUXT_PUBLIC_DOMAIN=https://example.com
NUXT_PUBLIC_TITLE=우리 커뮤니티
NUXT_PUBLIC_ADMIN_ID=admin@example.com
NUBO_TRUSTED_PROXY_CIDRS=127.0.0.1/32,::1/128
```

**5. 기존 GOAPI를 멈추고 DB를 갱신한 뒤 실행합니다.** `install`은 필요한 테이블과 컬럼만 추가하며 기존 글을 지우지 않습니다.

```bash
chmod 600 .env
./bin/nubo download --yes
npm ci
npm run build
pm2 stop tsboard-goapi
NUBO_ENV_FILE=.env.goapi ./bin/goapi install
NUBO_ENV_FILE="$PWD/.env.goapi" pm2 start ./bin/goapi --name nubo-goapi
pm2 start npm --name nubo-web -- start
pm2 save
```

**6. Nginx의 `server` 블록을 바꿉니다.** `root`, `index`, `try_files`를 지우고 다음처럼 연결합니다.

```nginx
client_max_body_size 100M;

location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location /goapi/ {
    proxy_pass http://127.0.0.1:3006;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}

location /upload/ {
    alias /var/www/tsboard/upload/;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Content-Security-Policy "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox" always;
}
```

`sudo nginx -t && sudo systemctl reload nginx`로 적용한 뒤 `https://내주소/ready`가 `"status":"ok"`인지 확인하세요.

**7. 마무리합니다.** 로그인, 글쓰기, 사진 올리기를 확인하고 `/admin/skins`와 `/admin/boards`에서 스킨을 고르세요. 네이버
로그인을 쓰던 회원은 다른 방법으로 한 번 로그인해 프로필 수정에서 네이버 계정을 연결해야 합니다. 업로드 폴더를 계속
사용하므로 `/var/www/tsboard/upload`는 지우지 마세요.

전환하다 막히면 [NUBO 이슈](https://github.com/sirini/nubo/issues)에 남겨 주세요. 비밀번호와 키는 적지 마세요.

## 1.3.0에서 1.3.1로 업데이트

DB, 업로드 폴더, `.env`를 백업한 뒤 진행하세요.

```bash
git pull --ff-only
npm ci
npm run runtime:download
npm run build
```

`.env`를 다음과 같이 고칩니다.

- `GOAPI_VERSION=2.0.2`로 바꿉니다.
- `NUBO_TRUSTED_PROXY_CIDRS=127.0.0.1/32,::1/128`을 추가합니다. 없으면 로그인 횟수 제한이 방문자를 구분하지 못합니다.
- `JWT_SECRET_KEY`가 비어 있으면 GOAPI가 시작되지 않습니다. 짧은 값이라면 긴 무작위 값으로 바꾸세요. 바꾸면 모두 다시
  로그인해야 합니다.
- `SYNC_SECRET_KEY`는 더 이상 쓰지 않으므로 지웁니다.

이어서 DB를 갱신하고 재시작합니다.

```bash
NUBO_ENV_FILE="$PWD/.env" ./bin/goapi install
pm2 restart tsboard-goapi --update-env
npm run contract:check -- https://example.com/goapi
```

Nginx에는 아래 [프로덕션 빌드](#프로덕션-빌드) 예시의 `X-Real-IP`와 `/upload/` 보안 헤더를 추가하세요.

**1.3.1에서 달라진 점**

- GOAPI 2.0.2로 비밀글·회원 전용 글 노출(KVE-2026-4081)과 여러 보안 문제를 고쳤습니다.
- 비밀번호를 바꿀 때 현재 비밀번호를 확인합니다.
- 네이버 로그인은 이메일 대신 네이버 고유 ID로 회원을 찾습니다. 기존 네이버 회원은 프로필 수정에서 한 번 연결해야 합니다.
- 알려진 취약점이 있는 npm 패키지를 업데이트했습니다.
- `/sync` API가 없어졌습니다.

---

아래는 2026년 12월 31일까지 TSBOARD를 계속 운영하는 분을 위한 문서입니다.

## 주요 기능

- Reddit형 홈 피드, 커뮤니티 목록, 게시물 스레드와 중첩 댓글
- 일반 게시판, 갤러리, 블로그, 웹진과 중고거래 데이터 지원
- 글쓰기·수정, Tiptap 3 본문 편집, 이미지 삽입, 첨부파일과 로컬 임시 저장
- HttpOnly 쿠키 로그인, 세션 자동 갱신, 이메일 인증·초대 가입과 OAuth 로그인
- 프로필, 사용자 차단·신고, 알림과 1:1 메시지
- 사용자·게시판·권한·신고·콘텐츠·Resend 단체 메일을 관리하는 대시보드
- 반응형 모바일 UI와 light/dark 테마
- 한국어를 기본으로 제공하며 헤더에서 한국어/영어를 즉시 전환하는 국제화 UI
- 한국어 Pretendard Variable, 영문 Google Sans Flex와 강조용 Oswald를 자체 호스팅

TSBOARD는 의도적으로 다음 기능을 제공하지 않습니다.

- SSR, 서버 컴포넌트, sitemap과 검색엔진 전용 HTML
- 설치·교체 가능한 스킨
- GOAPI와 다른 독자 백엔드 계약

## 실행 구조

| 구성 | 기본값 | 역할 |
| --- | ---: | --- |
| Nginx | `80`, `443` | `dist`와 업로드 파일 제공, `/goapi` 중계 |
| Vite 개발 서버 | `3000` | 개발 중 SPA와 GOAPI 프록시 |
| GOAPI | `127.0.0.1:3003` | DB, 인증, 게시물, 메일과 파일 처리 |
| MySQL/MariaDB | `3306` | 영속 데이터 |

브라우저는 항상 같은 origin의 `/goapi`를 호출합니다. GOAPI 보호 API는 `Authorization` 헤더를 읽으므로
SPA는 로그인 또는 세션 갱신 응답의 액세스 토큰을 메모리에만 보관해 요청에 주입합니다. 새로고침 뒤에는
HttpOnly 갱신 쿠키로 액세스 토큰을 다시 발급받습니다. 인증 토큰은 `localStorage`에 저장하지 않습니다.

## 요구 사항

- Node.js 22.13 이상과 npm
- 공식 런타임 다운로드를 사용할 경우 Ubuntu 22.04 이상 x86-64 Linux
- GOAPI 2.0.2, API contract 1
- MySQL 8 또는 MariaDB
- 운영 환경의 Nginx와 TLS 인증서
- 공식 Ubuntu용 GOAPI를 직접 만들 경우 Docker와 Buildx

GOAPI의 공식 prebuilt 범위는 Ubuntu 22.04 이상 x86-64입니다. CGO와 libvips가 포함되므로 임의의
`go build` 대신 GOAPI 저장소의 고정된 빌드 스크립트를 사용합니다.

## 개발 시작

```bash
git clone https://github.com/sirini/tsboard.git
git clone https://github.com/sirini/goapi.git
cd tsboard
npm ci
cp env.sample .env
```

`.env`의 DB, 관리자와 비밀키 값을 먼저 설정합니다. 실제 운영 DB를 개발 환경에서 사용하지 마세요.

TSBOARD 1.3.1과 계약이 맞는 공식 GOAPI·libvips 런타임을 먼저 검증한 뒤 내려받습니다. 이 명령은
NUBO 2.0.2 Linux amd64 릴리스에 고정되어 있으며 `bin/goapi`, `lib`,
`licenses/sharp-libvips`를 NUBO와 같은 구조로 준비합니다.

```bash
npm run runtime:download -- --dry-run
npm run runtime:download
./bin/goapi install
./bin/goapi
```

다운로더는 [runtime-sources.json](./runtime-sources.json)에 기록된 릴리스 크기와 SHA-256, 내부 manifest와
파일별 checksum, Linux amd64 ELF 형식을 모두 확인합니다. 다운로드 캐시와 설치 영수증은 `.tsboard`에
두며, 영수증 없이 이미 존재하거나 설치 뒤 수정된 런타임은 자동으로 덮어쓰지 않습니다. 이전 개발 구조인
`goapi-runtime`도 삭제하거나 변경하지 않습니다. DB migration, SPA 빌드와 프로세스 재시작은 별도
작업입니다.

공식 바이너리 대신 GOAPI 소스에서 직접 만들 때도 반드시 GOAPI 저장소의
`./scripts/build-ubuntu22.sh`를 사용하고 출력 경로를 각각 `../tsboard/bin/goapi`, `../tsboard/lib`,
`../tsboard/licenses/sharp-libvips`로 지정합니다. 임의의 호스트 `go build` 결과를 공식 런타임으로
사용하지 마세요.

다른 터미널에서 SPA를 시작합니다.

```bash
npm run dev
```

기본 API는 `http://127.0.0.1:3003`입니다. 이미 실행 중인 원격 개발 API를 프록시하려면 프런트 소스를
바꾸지 않고 다음처럼 지정할 수 있습니다.

```bash
TSBOARD_API_TARGET=https://dev.example.com npm run dev
```

## 설정

### 프런트엔드

[tsboard.config.ts](./tsboard.config.ts)는 공개된 빌드 설정입니다.

| 값 | 설명 |
| --- | --- |
| `version` | TSBOARD 버전 |
| `goapiVersion`, `apiContract` | 서버와 일치해야 하는 GOAPI·계약 버전 |
| `apiBase` | 브라우저가 호출할 same-origin API 경로 |
| `siteName`, `tagline`, `domain` | 사이트 표시 정보 |
| `uploadLimit` | 에디터가 업로드 전에 검사하는 합계 크기 |
| `oauth` | 로그인 화면에 표시할 제공자 |

비밀키를 이 파일이나 `VITE_*` 변수에 넣지 마세요. Vite가 브라우저 번들에 포함할 수 있습니다.

### GOAPI

[env.sample](./env.sample)은 GOAPI 2.0.2용 템플릿입니다. 핵심 변경 사항은 다음과 같습니다.

- `GOAPI_DOMAIN`, `GOAPI_BASE`, `GOAPI_HOST`를 사용합니다.
- 메일은 Gmail SMTP가 아니라 Resend를 사용합니다.
- `SIGNUP_MODE`는 `verified_email`, `invite_only`, `disabled` 중 하나입니다.
- 실제 업로드 경로 변수 이름은 GOAPI 계약에 따라 `NUBO_UPLOAD_DIR`입니다.
- `JWT_SECRET_KEY`는 길고 무작위한 값이어야 하며, 비어 있으면 GOAPI가 시작되지 않습니다.
- `NUBO_TRUSTED_PROXY_CIDRS`를 설정해야 로그인 횟수 제한이 방문자를 구분합니다.

`.env`에는 DB 비밀번호와 API 키가 들어갑니다. Git에 추가하거나 웹 공개 경로에서 내려받을 수 있게 두지
마세요.

## 검증

```bash
npm run format:check
npm run lint
npm test
npm run build
```

실행 중인 서버가 정확한 GOAPI 버전과 응답 구조를 제공하는지도 검사할 수 있습니다.

```bash
npm run contract:check -- https://example.com/goapi
```

검사는 `/version`, 제품 정보, 메뉴, 가입 정책, 첫 게시판과 인증되지 않은 세션 응답을 확인합니다. 관리자
대시보드도 필요한 GOAPI 버전 또는 API contract와 다르면 경고합니다.

ESLint는 `src`의 파일을 400줄 이하, 함수는 100줄 이하로 제한합니다. 생성 파일인 `package-lock.json`과
설명 문서는 이 소스 코드 제한의 대상이 아닙니다.

## 프로덕션 빌드

```bash
npm ci
npm run format:check
npm run lint
npm test
npm run build
```

`dist`는 Nginx가 직접 제공하는 정적 SPA입니다. Node.js 웹 프로세스나 `npm run preview`를 운영 서버에서
계속 실행하지 않습니다.

```nginx
server {
    server_name example.com;
    root /var/www/tsboard/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    location /goapi/ {
        proxy_pass http://127.0.0.1:3003/goapi/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    location /upload/ {
        alias /var/lib/tsboard/upload/;
        add_header X-Content-Type-Options "nosniff" always;
        add_header Content-Security-Policy "default-src 'none'; img-src 'self'; media-src 'self'; style-src 'unsafe-inline'; sandbox" always;
    }
}
```

`try_files ... /index.html`은 새로고침한 SPA 경로를 Vue Router에 돌려주기 위해 반드시 필요합니다. 비공개
원본 첨부파일은 공개 alias에 두지 말고 GOAPI의 `/board/original` 단기 전송 경로를 사용해야 합니다.
위 예시를 사용한다면 `NUBO_UPLOAD_DIR=/var/lib/tsboard/upload`도 같은 경로로 설정하세요.

### PM2로 GOAPI 실행

GOAPI 런타임과 업로드, `.env`를 교체 가능한 `dist` 밖에 둡니다.

```bash
cd /var/www/tsboard
NUBO_ENV_FILE=/var/www/tsboard/.env \
  pm2 start ./bin/goapi --name tsboard-goapi --cwd /var/www/tsboard
pm2 save
```

새 GOAPI를 적용하기 전에는 DB와 업로드를 서버 밖에 백업합니다. 런타임을 임시 경로에서 검증하고 재실행
가능한 migration을 먼저 적용한 뒤 프로세스를 전환합니다.

```bash
NUBO_ENV_FILE="$PWD/.env" ./bin/goapi install
pm2 restart tsboard-goapi --update-env
npm run contract:check -- https://example.com/goapi
```

## 안전한 업데이트 순서

```bash
git pull --ff-only
npm ci
npm run runtime:download -- --dry-run
npm run format:check
npm run lint
npm test
npm run build
```

1. 현재 DB, 업로드와 `.env`를 별도 위치에 백업합니다.
2. `npm run runtime:download`로 고정된 후보 GOAPI 런타임을 설치합니다.
3. 후보 바이너리의 `install`을 실행해 재실행 가능한 migration을 적용합니다.
4. PM2의 GOAPI 실행 경로를 후보로 바꾸고 readiness를 확인합니다.
5. `dist`를 교체하고 `contract:check`와 주요 화면을 확인합니다.
6. 실패하면 이전 정적 빌드와 이전 GOAPI 런타임으로 되돌립니다. 적용된 DB migration은 삭제하지 않습니다.

`git pull`, npm 설치, 프런트 빌드와 프로세스 재시작은 서로 다른 실패 지점입니다. 한 줄 명령으로 묶지
않으면 어느 단계에서 멈췄는지 확인하고 안전하게 복구하기 쉽습니다.

## 프로젝트 구조

```text
bin/goapi          # 고정 릴리스에서 검증한 GOAPI 실행 파일(로컬 생성)
lib/               # GOAPI가 사용하는 libvips 라이브러리(로컬 생성)
runtime-sources.json # TSBOARD 버전에 고정된 공식 런타임 출처와 checksum
scripts/           # 계약 검사와 런타임 다운로드·검증 도구
src/
├── api/          # GOAPI contract 1 클라이언트
├── components/   # shadcn-vue 스타일 UI와 기능 컴포넌트
├── i18n/         # 한국어·영어 메시지 카탈로그
├── layouts/      # SPA와 관리자 레이아웃
├── lib/          # API 세션, HTML 정화, 포매팅과 테스트
├── pages/        # 홈, 인증, 게시판, 프로필과 관리자 화면
├── router/       # history-mode Vue Router
├── stores/       # Pinia 인증·홈 상태
├── styles/       # Tailwind 4 색상 토큰과 본문 스타일
└── types/        # GOAPI 응답·요청 타입
```

shadcn-vue는 완성된 런타임 패키지가 아니라 프로젝트가 소유하는 컴포넌트 코드 방식으로 사용합니다.
`src/components/ui`를 수정하면 TSBOARD의 고정 UI가 바뀌며 별도 스킨 레이어는 없습니다.

본문 글꼴은 현재 언어에 따라 Pretendard Variable 또는 Google Sans Flex를 사용합니다. 로고와 작은 대문자
레이블에는 Oswald를 적용하며, 모든 woff2를 `src/assets/fonts`에서 제공해 Google Fonts에 런타임 요청을
보내지 않습니다.

## 보안과 데이터

- API 요청은 `credentials: same-origin`으로 갱신 쿠키를 전송하고 메모리의 액세스 토큰을 Bearer 헤더에 넣습니다.
- 401 응답은 한 번의 공유 refresh 요청으로 병합하며, 실패하면 로그인 화면으로 이동합니다.
- 게시물과 댓글 HTML은 DOMPurify로 정화한 뒤 렌더링합니다.
- 외부 링크에는 `noopener noreferrer`를 적용합니다.
- 업로드 크기는 브라우저에서 먼저 확인하지만 최종 권한과 용량 판정은 GOAPI가 수행합니다.
- 운영 DB, `.env`, Resend/OpenAI/Firebase 자격 증명과 원본 업로드는 저장소에 포함하지 않습니다.

보안 문제는 공개 이슈에 비밀값이나 재현 가능한 공격 데이터를 올리지 말고 저장소 소유자에게 비공개로
전달해 주세요.

## 관련 프로젝트

- [NUBO](https://github.com/sirini/nubo): TSBOARD를 잇는 후속 프로젝트
- [GOAPI](https://github.com/sirini/goapi): TSBOARD와 NUBO가 공유하는 GoFiber 백엔드
- [nubohub.org](https://nubohub.org): NUBO 운영 사이트
- [tsboard.dev](https://tsboard.dev): TSBOARD 운영 사이트

## 라이선스

애플리케이션 코드는 [MIT License](./LICENSE)를 따릅니다. 포함된 글꼴의 라이선스는
`src/assets/fonts/LICENSE-Pretendard.txt`, `OFL-GoogleSansFlex.txt`, `OFL-Oswald.txt`에서 각각 확인할 수
있습니다.
