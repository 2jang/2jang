// 프로젝트 요약 정보. 메인 페이지 카드와 상세 페이지 머리말(링크, 이전·다음 프로젝트)이 함께 쓴다.
import type { IconName } from '../lib/icons';

export interface RepoLink {
  label: string;
  url: string;
}

export interface DemoLink {
  url: string;
  /** true 면 "서비스 열기" 링크를 보여 준다. 서비스를 내렸을 때 false 로 바꾸면 숨겨진다. */
  up: boolean;
  note?: string;
}

/**
 * 카드 표지 그림. 사진 경로는 public/images 기준이다.
 * - browsers: 기울인 브라우저 창 두 장. tint 를 주면 그 바탕색을 쓴다.
 * - phones: 휴대폰 두 대. tint 를 주면 그 바탕색을 쓴다.
 * - window-phone: 창 한 장과 휴대폰 한 대
 * - browser-phone: 바탕색 위에 브라우저 창 한 장과 휴대폰 한 대
 * - browser: 바탕색 위에 브라우저 창 한 장(사진이 한 장뿐일 때)
 */
export type Cover =
  | { kind: 'browsers'; back: string; front: string; tint?: string }
  | { kind: 'phones'; left: string; right: string; tint?: string }
  | { kind: 'window-phone'; window: string; phone: string }
  | { kind: 'browser-phone'; browser: string; phone: string; tint: string }
  | { kind: 'browser'; image: string; tint: string };

export interface Project {
  key: string;
  title: string;
  /** 카드 위쪽에 영문 대문자로 적는 분야 */
  domain: string;
  /** 상세 페이지 제목 위에 적는 한 줄. 어떤 종류의 서비스인지 */
  service: string;
  /** 무엇을 하는 프로젝트인지. 메인 페이지 카드에 쓴다. */
  summary: string;
  period: string;
  role: string;
  /** 카드에 보여 줄 대표 기술 세 개 */
  tech: string[];
  /** 사이트 루트 기준 상세 페이지 경로 */
  path: string;
  /** 수상한 프로젝트일 때. 예: '대상' */
  award?: string;
  repos?: RepoLink[];
  demo?: DemoLink;
  /** 백엔드 API 문서(Scalar) 주소. 서버의 /docs 다. 서버를 내리면 지운다. */
  apiDocs?: string;
  cover: Cover;
  /** 상세 페이지 사진 칸의 바탕색. 없으면 기본색을 쓴다. */
  heroTint?: string;
}

export const mainProjects: Project[] = [
  {
    key: 'donggurami',
    title: '동구라미',
    domain: 'CAMPUS PLATFORM',
    service: '수원대 동아리 모집 플랫폼',
    summary:
      '중앙동아리 31개와 학생 508명이 이용한 수원대학교 동아리 모집 웹 서비스입니다.\n1기 팀이 운영하던 Spring Boot 서버(API 81개·테이블 22개)를 넘겨받아 웹 전환·중복 지원 방지 DB 제약·배포 자동 복구를 맡았고, 오프라인 행사 당일 210명의 현장 인증을 처리했습니다.',
    period: '2025.05 ~ 2025.12',
    role: '2기 백엔드 팀장',
    tech: ['Spring Boot 3', 'JPA', 'MySQL'],
    path: 'projects/donggurami/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/USW-Circle-Link-Server' }],
    // 2026-12-01: 학생 화면은 Cloudflare Pages(2jang/USW-Circle-Link-APP), 서버는 홈서버(Cloudflare Tunnel)에 올렸다.
    demo: {
      url: 'https://donggurami.2jang.dev',
      up: true,
      note: '개인 홈서버에 개인정보를 가상 값으로 바꾼 데이터를 넣어 운영하는 데모입니다.',
    },
    apiDocs: 'https://donggurami-api.2jang.dev/docs',
    cover: {
      kind: 'phones',
      left: 'donggurami/mobile/app-01-list.webp',
      right: 'donggurami/mobile/app-05-intro.webp',
    },
    heroTint: '#283221',
  },
  {
    key: 'hwaseong-dashboard',
    title: '화성시 교통 수요·공급 대시보드',
    domain: 'CIVIC TECH',
    service: '2026 AI화성챌린지 · 교통 분야',
    summary:
      '화성시를 1km 격자 786칸으로 나눠 버스가 부족한 지역을 찾고 정류장 신설·똑버스·증편 효과를 미리 계산해 보는 지자체 교통 담당자용 대시보드입니다.\n비동기 처리와 동시 실행 제한, AI 보고서 수치 검증, 운영 중 데이터 교체 기능을 개발했습니다.',
    period: '2026.08',
    role: '팀장 · 백엔드',
    tech: ['FastAPI', 'Docker Compose', 'GitHub Actions'],
    path: 'projects/hwaseong-dashboard/',
    repos: [
      { label: 'GitHub (백엔드)', url: 'https://github.com/2jang/hwaseong-dashboard-backend' },
      { label: 'GitHub (프론트엔드)', url: 'https://github.com/2jang/hwaseong-dashboard' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 옮겨 다시 열었다.
    demo: {
      url: 'https://hwaseong.2jang.dev',
      up: true,
      note: '대회 종료 후 개인 홈서버로 옮겨 운영하는 데모입니다. 서버가 꺼져 있을 때는 미리 저장된 응답 데이터로 동작합니다.',
    },
    apiDocs: 'https://hwaseong-api.2jang.dev/docs',
    cover: {
      kind: 'browsers',
      back: 'hwaseong-dashboard/pc/24-simulation.webp',
      front: 'hwaseong-dashboard/pc/05-map-layer-shortage.webp',
    },
    heroTint: '#1e302a',
  },
  {
    key: 'privacy-lens',
    title: 'Privacy Lens',
    domain: 'COMPUTER VISION',
    service: '사진 속 개인정보 탐지·가림',
    summary:
      '사진 속 택배 송장이나 신분증 같은 개인정보를 서버 저장 없이 찾아 비가역 마스킹해 주는 웹 서비스입니다.\n작업 대기열·요청 분산 게이트웨이와 전용 스레드 분석 엔진을 개발했고, GPU와 판단 모델 교체로 처리 시간을 3~5초까지 줄여 교내 전시회에서 시연했습니다.',
    period: '2026.09 ~ 2026.12',
    role: '백엔드 · 배포',
    tech: ['FastAPI', 'PaddleOCR', 'asyncio'],
    path: 'projects/privacy-lens/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/privacy-lens' }],
    // 2026-12-01: 홈서버(Cloudflare Tunnel)에서 다시 열었다.
    demo: { url: 'https://privacy-lens.2jang.dev', up: true },
    apiDocs: 'https://privacy-lens.2jang.dev/docs',
    cover: {
      kind: 'window-phone',
      window: 'privacy-lens/pc/10-protected-parcel.webp',
      phone: 'privacy-lens/mobile/10-protected-parcel.webp',
    },
    heroTint: '#1d292b',
  },
  {
    key: 'washcall',
    title: 'WashCall',
    domain: 'IoT SERVICE',
    service: '기숙사 세탁실 실시간 알림',
    summary:
      '기숙사 세탁기에 부착한 진동 센서로 작동 상태와 예상·진행 시간을 실시간(WebSocket) 전달하고, 완료 시 모바일 웹 푸시(FCM)를 보내는 서비스입니다.\niOS PWA 푸시 연동과 백그라운드 캐시 전환으로 외부 API·DB 병목을 해결해 실제 기숙사에서 시범 운영했습니다.',
    period: '2025.09 ~ 2025.12',
    role: '팀장 · 백엔드',
    tech: ['FastAPI', 'WebSocket', 'FCM'],
    path: 'projects/washcall/',
    repos: [
      { label: 'GitHub (서버)', url: 'https://github.com/2jang/WashCall-Server' },
      { label: 'GitHub (웹)', url: 'https://github.com/2jang/WashCall-Web' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: {
      url: 'https://washcall.2jang.dev',
      up: true,
      note: '개인 홈서버로 옮겨 운영하는 데모입니다. 서버가 꺼져 있으면 예시 데이터로 동작합니다.',
    },
    apiDocs: 'https://washcall-api.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'washcall/pc/04-realtime-status.webp',
      phone: 'washcall/mobile/09-congestion-chart.webp',
      tint: '#b3d9c2',
    },
  },
];

export const subProjects: Project[] = [
  {
    key: 'timetable',
    title: '수원대 스마트 시간표',
    domain: 'SCHEDULING',
    service: '졸업요건 계산·시간표 자동 추천',
    summary:
      '들은 과목과 원하는 조건을 넣으면 졸업까지 부족한 학점을 계산하고 시간표를 최대 3안 짜 주는 수원대 학생용 웹 서비스입니다.\n실제 개설강좌(851과목·1,617분반)에 맞춰 DB 스키마를 재설계하고, 추천 API의 반복 조회(N+1) 쿼리를 868회에서 19회로 줄였습니다.',
    period: '2026.05',
    role: '백엔드',
    tech: ['FastAPI', 'SQLAlchemy', 'MySQL'],
    path: 'projects/timetable/',
    award: '우수상',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/timetable-backend' }],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)에 올렸다.
    demo: { url: 'https://timetable.2jang.dev', up: true },
    apiDocs: 'https://timetable-backend.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'timetable/pc/08-result-compare.webp',
      phone: 'timetable/mobile/07b-result-timetable.webp',
      tint: '#abbce0',
    },
  },
  {
    key: 'suwon-ai',
    title: '지능형SW융합대학 소개 웹사이트',
    domain: 'CAMPUS WEB',
    service: '단과대학 소개와 학생 편의 기능',
    summary:
      '수원대학교 지능형SW융합대학을 소개하고 졸업요건 확인·길찾기·학부 대항 실시간 클릭 게임·AI 챗봇을 제공하는 웹사이트입니다.\n해커톤 대상 수상 후 개인 도메인에 배포했고, 이후 Spring Boot 서버도 넘겨받아 챗봇 SSE 스트리밍과 클릭 요청 제한을 추가했습니다.',
    period: '2025.05',
    role: '프론트엔드 · 서버 보완',
    tech: ['React', 'Spring Boot 3', 'STOMP WebSocket'],
    path: 'projects/suwon-ai/',
    award: '대상',
    repos: [
      { label: 'GitHub (프론트엔드)', url: 'https://github.com/2jang/sw-hackathon-react' },
      { label: 'GitHub (백엔드)', url: 'https://github.com/2jang/sw-hackathon-backend' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: { url: 'https://suwonai.2jang.dev', up: true },
    apiDocs: 'https://suwonai-backend.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'suwon-ai/pc/01-home.webp',
      phone: 'suwon-ai/mobile/27-pathfinder-route.webp',
      tint: '#bdd0a6',
    },
  },
  {
    key: 'easygym',
    title: 'easyGym',
    domain: 'COMMERCE',
    service: '운동시설 검색·회원권 결제',
    summary:
      '헬스장·필라테스·복싱장을 찾아 비교하고 회원권을 결제·환불하는 웹 서비스입니다.\n첫 팀 프로젝트에서 결제·환불과 지역 검색을 맡았고, 종료 후 혼자 Linux 서버에 배포해 대소문자 경로 문제를 고치고 챗봇을 추가했습니다.',
    period: '2024.07 ~ 2024.08',
    role: '팀원 · 결제 담당',
    tech: ['Spring Boot 3', 'MyBatis', 'MySQL'],
    path: 'projects/easygym/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/easyGym' }],
    // 2026-12-01: 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: { url: 'https://easygym.2jang.dev', up: true },
    apiDocs: 'https://easygym.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'easygym/pc/05-list.webp',
      phone: 'easygym/mobile/01-main.webp',
      tint: '#c8b9a8',
    },
  },
  {
    key: 'deepfake-voice',
    title: 'DeepFake-Voice',
    domain: 'AUDIO RESEARCH',
    service: '한국어 딥페이크 음성 탐지',
    summary:
      '한국어 음성이 실제 목소리인지 AI 합성 음성인지 판정하는 모델 학습 프로젝트와 웹 데모입니다.\n고유 음성 79.6만 건을 정제하고 검증셋의 64.6%가 학습셋과 겹치던 데이터 누수를 찾아 그룹 단위로 재분할했으며, FastAPI·WebSocket 웹 데모를 구축했습니다.',
    period: '2026.05 ~ 2026.10',
    role: '단독 개발',
    tech: ['Python', 'PyTorch', 'FastAPI'],
    path: 'projects/deepfake-voice/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/DeepFake-Voice' }],
    // 2026-12-01: 홈서버(Cloudflare Tunnel)에 웹 데모를 올렸다.
    demo: { url: 'https://deepfake.2jang.dev', up: true },
    apiDocs: 'https://deepfake.2jang.dev/docs',
    cover: {
      kind: 'browsers',
      back: 'deepfake-voice/pc/04-result-fake.webp',
      front: 'deepfake-voice/pc/06-segment-timeline.webp',
      tint: '#9e9bc2',
    },
  },
];

export const allProjects: Project[] = [...mainProjects, ...subProjects];

export function findProject(key: string): Project | undefined {
  return allProjects.find((project) => project.key === key);
}

export function isMainProject(key: string): boolean {
  return mainProjects.some((project) => project.key === key);
}

export interface Award {
  /** 'YYYY.MM' */
  date: string;
  name: string;
  result: string;
  role: string;
  /** 상세 페이지가 있는 프로젝트의 key */
  project: string;
}

export const awards: Award[] = [
  {
    date: '2025.05',
    name: '수원대학교 ICT 교내 해커톤',
    result: '대상',
    role: '프론트엔드',
    project: 'suwon-ai',
  },
  {
    date: '2026.05',
    name: '수원대학교 바이브코딩 교내 해커톤',
    result: '우수상',
    role: '백엔드',
    project: 'timetable',
  },
];

export interface Skill {
  area: string;
  icon: IconName;
  items: string[];
}

export const skills: Skill[] = [
  {
    area: '백엔드',
    icon: 'server',
    items: [
      'Java 17',
      'Spring Boot 3',
      'Spring Security',
      'Spring Data JPA',
      'MyBatis',
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'Alembic',
      'asyncio',
    ],
  },
  { area: '데이터', icon: 'database', items: ['MySQL', 'PostgreSQL', 'Redis'] },
  { area: '실시간 통신', icon: 'radio', items: ['WebSocket', 'SSE', 'Firebase Cloud Messaging'] },
  { area: '프론트엔드', icon: 'code', items: ['JavaScript', 'React', 'HTML/CSS'] },
  {
    area: '배포와 운영',
    icon: 'box',
    items: ['Docker', 'Docker Compose', 'GitHub Actions', 'AWS (EC2 · Lightsail · S3)', 'Nginx · Caddy', 'Linux'],
  },
  { area: '테스트', icon: 'check-square', items: ['JUnit 5', 'Mockito', 'Testcontainers', 'pytest', 'Locust'] },
];

export const profile = {
  name: '조현우',
  handle: '2jang',
  role: '백엔드 개발자',
  github: 'https://github.com/2jang',
  /** 소개 구역의 메일 링크(mailto:)에 쓴다. */
  email: 'jakeecc@naver.com',
  /** 머리글 왼쪽 위 이름. 가운데 점은 강조색으로 찍는다. */
  brand: ['2jang', 'dev'],
};
