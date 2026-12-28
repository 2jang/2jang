// 프로젝트 요약 정보. 메인 페이지 카드와 상세 페이지 머리말(링크, 이전·다음 프로젝트)이 함께 쓴다.
// 언어마다 다른 글은 { ko: '…', en: '…' } 로 적는다(src/i18n/index.ts).
import type { IconName } from '../lib/icons';
import type { TechLogoName } from '../lib/tech-logos';
import type { Both, Text } from '../i18n';

export interface RepoLink {
  label: Text;
  url: string;
}

export interface DemoLink {
  url: string;
  /** true 면 "서비스 열기" 링크를 보여 준다. 서비스를 내렸을 때 false 로 바꾸면 숨겨진다. */
  up: boolean;
  note?: Text;
}

/**
 * 카드 표지 그림. 사진 경로는 public/images 기준이다.
 * - browsers: 브라우저 창 두 장
 * - phones: 휴대폰 두 대
 * - browser-phone: 브라우저 창 한 장과 휴대폰 한 대
 * - browser: 브라우저 창 한 장(사진이 한 장뿐일 때)
 */
export type Cover =
  | { kind: 'browsers'; back: string; front: string }
  | { kind: 'phones'; left: string; right: string }
  | { kind: 'browser-phone'; browser: string; phone: string }
  | { kind: 'browser'; image: string };

/** 프로젝트의 색. 값은 global.css 의 [data-tone] 에 있다. */
export type Tone = 'violet' | 'blue' | 'sky' | 'green' | 'lime' | 'amber' | 'orange' | 'rose';

export interface Project {
  key: string;
  title: Text;
  /** 카드 위쪽에 영문 대문자로 적는 분야 */
  domain: string;
  /** 어떤 종류의 서비스인지 한 줄로. 상세 페이지 제목 아래와 메인 페이지의 목록 보기에 쓴다. */
  service: Text;
  /** 무엇을 하는 프로젝트인지. 메인 페이지 카드(격자 보기)에 쓴다. */
  summary: Text;
  period: string;
  role: Text;
  /** 카드에 보여 줄 대표 기술 세 개. 프레임워크, DB, 배포, 테스트, 그 외 순서로 적는다. */
  tech: string[];
  /** 사이트 루트 기준 상세 페이지 경로 */
  path: string;
  /** 수상한 프로젝트일 때. 예: '대상' */
  award?: Text;
  repos?: RepoLink[];
  demo?: DemoLink;
  /** 백엔드 API 문서(Scalar) 주소. 서버의 /docs 다. 서버를 내리면 지운다. */
  apiDocs?: string;
  cover: Cover;
  /** 카드 표지의 바탕과 상세 페이지의 강조색 */
  tone: Tone;
  /** 상세 페이지의 그림을 누를 때마다 차례로 하는 말. 말풍선이 한 줄이 되게 짧게 적는다. */
  phrases: Both<string[]>;
}

export const mainProjects: Project[] = [
  {
    key: 'donggurami',
    title: { ko: '동구라미', en: 'Donggurami' },
    domain: 'CAMPUS PLATFORM',
    service: { ko: '수원대 동아리 모집 플랫폼', en: 'Club recruitment platform for the University of Suwon' },
    summary: {
      ko: '교내 중앙동아리 31개와 학생 508명이 사용한 수원대학교 동아리 모집 웹 서비스입니다.\n1기 팀이 운영하던 Spring Boot 서버를 넘겨받아 웹 전환과 운영 배포를 맡았고, 지원서 중복 제출을 막는 DB 제약과 당일 210명이 참여한 행사 현장 인증 API를 개발했습니다.',
      en: 'A web service for finding and joining clubs at the University of Suwon, used by 31 official clubs and 508 students.\nI took over the Spring Boot server from the first team and was responsible for its move to the web and its production deployments. I also built a DB constraint that blocks duplicate applications and an event check-in API that handled 210 people in one day.',
    },
    period: '2025.05 ~ 2025.12',
    role: { ko: '2기 백엔드 팀장', en: 'Backend lead, second team' },
    tech: ['Spring Boot 3', 'MySQL', 'AWS Lightsail'],
    path: 'projects/donggurami/',
    repos: [
      {
        label: { ko: 'GitHub (백엔드)', en: 'GitHub (Backend)' },
        url: 'https://github.com/2jang/USW-Circle-Link-Server',
      },
    ],
    // 2026-12-01: 학생 화면은 Cloudflare Pages(2jang/USW-Circle-Link-APP), 서버는 홈서버(Cloudflare Tunnel)에 올렸다.
    demo: {
      url: 'https://donggurami.2jang.dev',
      up: true,
      note: {
        ko: '개인정보를 가상 데이터로 바꾸어 홈서버에서 운영하는 데모입니다.',
        en: 'This demo runs on my home server, with all personal data replaced by made-up data.',
      },
    },
    apiDocs: 'https://donggurami-api.2jang.dev/docs',
    cover: {
      kind: 'phones',
      left: 'donggurami/mobile/app-01-list.webp',
      right: 'donggurami/mobile/app-05-intro.webp',
    },
    tone: 'amber',
    phrases: {
      ko: ['어떤 동아리를 찾으세요?', '합격을 축하해요!', '참석 인증 완료!'],
      en: ['Looking for a club?', "Congrats, you're in!", 'Attendance confirmed!'],
    },
  },
  {
    key: 'hwaseong-dashboard',
    title: { ko: '화성시 교통 수요·공급 대시보드', en: 'Hwaseong Transit Dashboard' },
    domain: 'CIVIC TECH',
    service: { ko: '2026 AI화성챌린지 · 교통 분야', en: '2026 AI Hwaseong Challenge · Transportation' },
    summary: {
      ko: '화성시를 1km 격자 786칸으로 나눠 버스가 부족한 지역을 찾고, 정류장 신설·똑버스·노선 증편 효과를 미리 계산해 보는 웹 대시보드입니다.\n시뮬레이션·관리자 API를 개발하고, AI 요청이 몰려도 일반 조회가 멈추지 않도록 비동기 처리와 동시 실행 수 제한, AI 보고서의 숫자 오류 검증을 구현했습니다.',
      en: 'A web dashboard that divides the city of Hwaseong into 786 one-kilometer cells to find areas short on buses, and estimates the effect of new stops, on-demand buses and extra service in advance.\nI built the simulation and admin APIs, kept regular queries running under heavy AI traffic with async calls and a concurrency limit, and added a check that catches wrong numbers in AI-written reports.',
    },
    period: '2026.08',
    role: { ko: '팀장 · 백엔드', en: 'Team lead · Backend' },
    tech: ['FastAPI', 'Docker Compose', 'GitHub Actions'],
    path: 'projects/hwaseong-dashboard/',
    repos: [
      {
        label: { ko: 'GitHub (백엔드)', en: 'GitHub (Backend)' },
        url: 'https://github.com/2jang/hwaseong-dashboard-backend',
      },
      { label: { ko: 'GitHub (프론트)', en: 'GitHub (Frontend)' }, url: 'https://github.com/2jang/hwaseong-dashboard' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 옮겨 다시 열었다.
    demo: {
      url: 'https://hwaseong.2jang.dev',
      up: true,
      note: {
        ko: '대회가 끝난 뒤 개인 홈서버로 옮겨 운영하는 데모입니다. 서버가 꺼져 있을 때는 미리 저장해 둔 응답 데이터로 동작합니다.',
        en: 'I moved this demo to my home server after the competition. If the server is down, it runs on saved responses.',
      },
    },
    apiDocs: 'https://hwaseong-api.2jang.dev/docs',
    cover: {
      kind: 'browsers',
      back: 'hwaseong-dashboard/pc/24-simulation.webp',
      front: 'hwaseong-dashboard/pc/05-map-layer-shortage.webp',
    },
    tone: 'blue',
    phrases: {
      ko: ['여기는 버스가 부족해요!', '정류장을 놓아 볼까요?', '사각지대가 줄었어요!'],
      en: ['More buses needed here!', 'Shall we add a stop?', 'Fewer underserved areas!'],
    },
  },
  {
    key: 'privacy-lens',
    title: 'Privacy Lens',
    domain: 'COMPUTER VISION',
    service: { ko: '사진 속 개인정보 탐지·가림', en: 'Finds and hides personal data in photos' },
    summary: {
      ko: '사진 속 택배 송장이나 신분증 같은 개인정보를 서버에 저장하지 않고 찾아 가려 주는 웹 서비스입니다.\n여러 분석 서버로 요청을 나눠 보내는 게이트웨이·작업 대기열과 개인정보 마스킹 서버를 개발했고, GPU 분석 서버를 연결해 사진 한 장 처리 시간을 3~5초로 줄여 교내 전시회에서 시연했습니다.',
      en: 'A web service that finds personal data in photos, such as shipping labels and ID cards, and hides it without storing anything on the server.\nI built the gateway and job queue that spread requests across several analysis servers, and the server that masks the data. Connecting GPU servers cut the time per photo to 3–5 seconds, and we demonstrated it at a campus exhibition.',
    },
    period: '2026.09 ~ 2026.12',
    role: { ko: '백엔드 · 배포', en: 'Backend · Deployment' },
    tech: ['FastAPI', 'PaddleOCR', 'Docker'],
    path: 'projects/privacy-lens/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/privacy-lens' }],
    // 2026-12-01: 홈서버(Cloudflare Tunnel)에서 다시 열었다.
    demo: { url: 'https://privacy-lens.2jang.dev', up: true },
    apiDocs: 'https://privacy-lens.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'privacy-lens/pc/10-protected-parcel.webp',
      phone: 'privacy-lens/mobile/10-protected-parcel.webp',
    },
    tone: 'violet',
    phrases: {
      ko: ['개인정보를 찾았어요!', '제가 가려 드릴게요!', '위치정보도 지웠어요!'],
      en: ['Found personal data!', "I'll cover it for you!", 'Location data removed!'],
    },
  },
  {
    key: 'washcall',
    title: 'WashCall',
    domain: 'IoT SERVICE',
    service: { ko: '기숙사 세탁실 실시간 알림', en: 'Live alerts for a dormitory laundry room' },
    summary: {
      ko: '기숙사 세탁기에 붙인 진동 센서로 작동 상태와 예상·진행 시간을 실시간(WebSocket)으로 보여 주고, 세탁이 끝나면 휴대폰 푸시 알림(FCM)을 보내는 웹 서비스입니다.\niOS 홈 화면 앱(PWA) 알림을 연동하고, 날씨와 AI 추천을 백그라운드에서 미리 받아 저장하도록 바꿔 조회 지연과 DB 연결 오류를 잡은 뒤 실제 기숙사에서 시범 운영했습니다.',
      en: 'A web service that uses vibration sensors on dormitory washing machines to show their status, estimated time and elapsed time live (WebSocket), and sends a push notification (FCM) when a load is done.\nI added notifications for the iOS home screen app (PWA) and made the server fetch the weather and AI tips in the background and store them in advance. That removed slow page loads and DB connection errors, and we then ran a pilot in a real dormitory.',
    },
    period: '2025.09 ~ 2025.12',
    role: { ko: '팀장 · 백엔드', en: 'Team lead · Backend' },
    tech: ['FastAPI', 'MySQL', 'WebSocket'],
    path: 'projects/washcall/',
    repos: [
      { label: { ko: 'GitHub (백엔드)', en: 'GitHub (Backend)' }, url: 'https://github.com/2jang/WashCall-Server' },
      { label: { ko: 'GitHub (프론트)', en: 'GitHub (Frontend)' }, url: 'https://github.com/2jang/WashCall-Web' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: {
      url: 'https://washcall.2jang.dev',
      up: true,
      note: {
        ko: '개인 홈서버로 옮겨 운영하는 데모입니다. 서버가 꺼져 있으면 예시 데이터로 동작합니다.',
        en: 'This demo now runs on my home server. If the server is down, it runs on sample data.',
      },
    },
    apiDocs: 'https://washcall-api.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'washcall/pc/04-realtime-status.webp',
      phone: 'washcall/mobile/09-congestion-chart.webp',
    },
    tone: 'green',
    phrases: {
      ko: ['세탁이 끝났어요!', '빈 세탁기가 생겼어요!', '지금은 한산한 시간이에요'],
      en: ['Your laundry is done!', 'A washer is free!', "It's quiet right now"],
    },
  },
];

export const subProjects: Project[] = [
  {
    key: 'timetable',
    title: { ko: '수원대 스마트 시간표', en: 'Suwon Smart Timetable' },
    domain: 'SCHEDULING',
    service: { ko: '졸업요건 계산·시간표 자동 추천', en: 'Graduation credits and automatic timetables' },
    summary: {
      ko: '수강한 과목과 원하는 조건을 넣으면 졸업까지 부족한 학점을 계산하고 조건에 맞는 시간표 후보를 짜 주는 수원대 학생용 웹 서비스입니다.\n학교 개설강좌 구조에 맞춰 DB 테이블을 분반 단위로 다시 설계하고, 추천 API의 반복 조회(N+1) 쿼리와 학과 매칭 오류를 개선했습니다.',
      en: 'A web service for University of Suwon students. Enter the courses you have taken and your preferences, and it calculates the credits you still need to graduate and builds timetables that fit.\nI redesigned the DB tables around class sections to match the real course catalog, and fixed N+1 queries and a department matching bug in the recommendation API.',
    },
    period: '2026.05',
    role: { ko: '백엔드', en: 'Backend' },
    tech: ['FastAPI', 'MySQL', 'pytest'],
    path: 'projects/timetable/',
    award: { ko: '우수상', en: 'Excellence Award' },
    repos: [
      { label: { ko: 'GitHub (백엔드)', en: 'GitHub (Backend)' }, url: 'https://github.com/2jang/timetable-backend' },
      { label: { ko: 'GitHub (프론트)', en: 'GitHub (Frontend)' }, url: 'https://github.com/2jang/timetable-frontend' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)에 올렸다.
    demo: { url: 'https://timetable.2jang.dev', up: true },
    apiDocs: 'https://timetable-backend.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'timetable/pc/08-result-compare.webp',
      phone: 'timetable/mobile/07b-result-timetable.webp',
    },
    tone: 'sky',
    phrases: {
      ko: ['시간표가 완성됐어요!', '금요일 공강, 어때요?', '졸업까지 몇 학점 남았나요?'],
      en: ['Your timetable is ready!', 'How about Fridays off?', 'How many credits to go?'],
    },
  },
  {
    key: 'suwon-ai',
    title: { ko: '지능형SW융합대학 소개 웹사이트', en: 'College of Intelligent Software Convergence Website' },
    domain: 'CAMPUS WEB',
    service: { ko: '단과대학 소개와 학생 편의 기능', en: 'College guide and tools for students' },
    summary: {
      ko: '수원대학교 지능형SW융합대학 소개와 함께 졸업요건 확인, 캠퍼스 길찾기, 학부 대항 실시간 클릭 게임, AI 챗봇을 담은 웹사이트입니다.\n해커톤에서 프론트엔드를 맡아 대상을 받은 뒤 직접 배포했고, 이후 Spring Boot 서버도 넘겨받아 챗봇 실시간 스트리밍(SSE)과 클릭 요청 제한을 보완했습니다.',
      en: 'A website for a college of the University of Suwon, with a graduation check, a campus route finder, a live click game between divisions and an AI chatbot.\nI built the frontend at a hackathon, where we won the Grand Prize, and then deployed the site myself. Later I also took over the Spring Boot server and added streaming chatbot answers (SSE) and a limit on click requests.',
    },
    period: '2025.05',
    role: { ko: '프론트엔드 · 서버 보완', en: 'Frontend · Server improvements' },
    tech: ['React', 'Spring Boot 3', 'WebSocket'],
    path: 'projects/suwon-ai/',
    award: { ko: '대상', en: 'Grand Prize' },
    repos: [
      {
        label: { ko: 'GitHub (백엔드)', en: 'GitHub (Backend)' },
        url: 'https://github.com/2jang/sw-hackathon-backend',
      },
      { label: { ko: 'GitHub (프론트)', en: 'GitHub (Frontend)' }, url: 'https://github.com/2jang/sw-hackathon-react' },
    ],
    // 2026-12-01: 화면은 Cloudflare Pages, 서버는 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: { url: 'https://suwonai.2jang.dev', up: true },
    apiDocs: 'https://suwonai-backend.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'suwon-ai/pc/01-home.webp',
      phone: 'suwon-ai/mobile/27-pathfinder-route.webp',
    },
    tone: 'lime',
    phrases: {
      ko: ['무엇이 궁금하세요?', '어느 건물로 가세요?', '피버 타임!'],
      en: ['Got a question?', 'Where are you headed?', 'Fever time!'],
    },
  },
  {
    key: 'easygym',
    title: 'easyGym',
    domain: 'COMMERCE',
    service: { ko: '운동시설 검색·회원권 결제', en: 'Gym search and membership payments' },
    summary: {
      ko: '주변 헬스장·필라테스·복싱장을 찾아 비교하고 회원권을 결제·환불할 수 있는 웹 서비스입니다.\n첫 팀 프로젝트에서 결제·환불과 지역 검색을 맡았고, 과정 수료 후 혼자 Linux 서버에 배포하며 파일·테이블 대소문자 문제를 고치고 실시간 답변 챗봇을 추가했습니다.',
      en: 'A web service for finding and comparing nearby gyms, Pilates studios and boxing gyms, and for buying and refunding memberships.\nIn this first team project I built payments, refunds and location search. After the course I deployed it to a Linux server on my own, fixed file and table names that broke because of letter case, and added a chatbot with streaming answers.',
    },
    period: '2024.07 ~ 2024.08',
    role: { ko: '팀원 · 결제 담당', en: 'Team member · Payments' },
    tech: ['Spring Boot 3', 'MySQL', 'MyBatis'],
    path: 'projects/easygym/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/easyGym' }],
    // 2026-12-01: 홈서버(Cloudflare Tunnel)로 다시 열었다.
    demo: { url: 'https://easygym.2jang.dev', up: true },
    apiDocs: 'https://easygym.2jang.dev/docs',
    cover: {
      kind: 'browser-phone',
      browser: 'easygym/pc/05-list.webp',
      phone: 'easygym/mobile/01-main.webp',
    },
    tone: 'orange',
    phrases: {
      ko: ['가까운 헬스장을 찾았어요!', '회원권 결제 완료!', '오늘도 운동하러 가요!'],
      en: ['Found a gym near you!', 'Membership paid!', 'Time to work out!'],
    },
  },
  {
    key: 'deepfake-voice',
    title: 'DeepFake-Voice',
    domain: 'AUDIO RESEARCH',
    service: { ko: '한국어 딥페이크 음성 탐지', en: 'Korean deepfake voice detection' },
    summary: {
      ko: '실제 사람 목소리와 한국어 AI 합성 음성을 구별하는 딥러닝 모델을 학습시키고 성능을 비교한 프로젝트입니다.\n음성 79.6만 건을 전처리하던 중 검증 데이터의 64.6%가 학습 데이터와 섞여 있던 문제를 찾아 화자와 합성 방식이 겹치지 않게 다시 나누고, FastAPI·WebSocket 웹 데모를 만들었습니다.',
      en: 'A project that trains deep learning models to tell real voices from Korean AI-generated speech and compares their performance.\nWhile preparing 796,000 audio clips, I found that 64.6% of the validation data was also in the training data. I split the data again so that no speaker or synthesis method appears on both sides, and built a web demo with FastAPI and WebSocket.',
    },
    period: '2026.05 ~ 2026.10',
    role: { ko: '단독 개발', en: 'Solo developer' },
    tech: ['Python', 'PyTorch', 'FastAPI'],
    path: 'projects/deepfake-voice/',
    repos: [{ label: 'GitHub', url: 'https://github.com/2jang/DeepFake-Voice' }],
    // 2026-12-24: 웹 데모(deepfake.2jang.dev)는 홈서버에 그대로 열려 있지만 "서비스 열기" 링크는 걸지 않는다. API 문서 링크는 남긴다.
    apiDocs: 'https://deepfake.2jang.dev/docs',
    cover: {
      kind: 'browsers',
      back: 'deepfake-voice/pc/04-result-fake.webp',
      front: 'deepfake-voice/pc/06-segment-timeline.webp',
    },
    tone: 'rose',
    phrases: {
      ko: ['이 목소리, 진짜일까요?', '합성 음성 같아요!', '목소리를 들려주세요'],
      en: ['Is this voice real?', 'This one sounds fake!', 'Let me hear your voice'],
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
  name: Text;
  result: Text;
  role: Text;
  /** 상세 페이지가 있는 프로젝트의 key */
  project: string;
  /** public/images 기준 상장 그림 경로 */
  certificate: string;
  /** 상장 크게 보기 창에 적는 설명 */
  caption: Text;
}

export const awards: Award[] = [
  {
    date: '2025.05',
    name: { ko: '수원대학교 ICT 교내 해커톤', en: 'University of Suwon ICT Hackathon' },
    result: { ko: '대상', en: 'Grand Prize' },
    role: { ko: '프론트엔드', en: 'Frontend' },
    project: 'suwon-ai',
    certificate: 'awards/2025-ict-hackathon-grand.webp',
    caption: {
      ko: '지능형SW융합대학 소개 웹사이트(팀 수워나이) · 2025년 5월 18일 수원대학교 DS&ML 센터장 수여',
      en: 'College of Intelligent Software Convergence Website (team Suwonai) · Awarded on May 18, 2025 by the director of the DS&ML Center, University of Suwon',
    },
  },
  {
    date: '2026.05',
    name: { ko: '수원대학교 바이브코딩 교내 해커톤', en: 'University of Suwon Vibe Coding Hackathon' },
    result: { ko: '우수상', en: 'Excellence Award' },
    role: { ko: '백엔드', en: 'Backend' },
    project: 'timetable',
    certificate: 'awards/2026-vibecoding-hackathon-excellence.webp',
    caption: {
      ko: '수원대 스마트 시간표(팀 Scytale) · 2026년 5월 26일 수원대학교 DS&ML 센터장 수여',
      en: 'Suwon Smart Timetable (team Scytale) · Awarded on May 26, 2026 by the director of the DS&ML Center, University of Suwon',
    },
  },
];

export function findAward(projectKey: string): Award | undefined {
  return awards.find((award) => award.project === projectKey);
}

export interface Skill {
  area: Text;
  icon: IconName;
  items: string[];
}

/** 메인 페이지의 기술 스택 구역. 묶음도, 묶음 안의 기술도 큰 기술부터 적는다. */
export const skills: Skill[] = [
  {
    area: { ko: '백엔드', en: 'Backend' },
    icon: 'server',
    items: ['Java 17', 'Spring Boot 3', 'Python', 'FastAPI', 'MyBatis', 'Spring Data JPA', 'Spring Security'],
  },
  { area: { ko: '데이터', en: 'Data' }, icon: 'database', items: ['MySQL', 'PostgreSQL', 'Redis'] },
  {
    area: { ko: '배포와 운영', en: 'Deployment & Operations' },
    icon: 'box',
    items: ['Docker', 'Docker Compose', 'GitHub Actions', 'AWS (EC2 · Lightsail · S3)', 'Linux', 'Nginx · Caddy'],
  },
  { area: { ko: '프론트엔드', en: 'Frontend' }, icon: 'code', items: ['React', 'JavaScript', 'HTML/CSS'] },
  { area: { ko: '테스트', en: 'Testing' }, icon: 'check-square', items: ['JUnit 5', 'pytest', 'Locust'] },
  {
    area: { ko: '실시간 통신', en: 'Real-time' },
    icon: 'radio',
    items: ['WebSocket', 'SSE', 'Firebase Cloud Messaging'],
  },
];

/** 메인 페이지 첫 화면 아래의 띠에 로고와 함께 보여 주는 대표 기술. 로고 그림은 src/lib/tech-logos.ts 에 있다. */
export const mainTech: { name: string; logo: TechLogoName }[] = [
  { name: 'Java', logo: 'java' },
  { name: 'Spring Boot', logo: 'spring' },
  { name: 'Python', logo: 'python' },
  { name: 'FastAPI', logo: 'fastapi' },
  { name: 'MySQL', logo: 'mysql' },
  { name: 'Docker', logo: 'docker' },
];

export const profile = {
  name: { ko: '조현우', en: 'Hyeonwoo Cho' },
  handle: '2jang',
  role: { ko: '백엔드 개발자', en: 'backend developer' },
  github: 'https://github.com/2jang',
  /** 데모 서버 실시간 가동 상태 페이지 */
  status: 'https://status.2jang.dev',
  /** 연락처 구역에 크게 적고, 메일 링크(mailto:)와 복사 단추에 쓴다. */
  email: 'jakeecc@naver.com',
  /** 머리글 왼쪽 위 이름. 가운데 점은 강조색으로 찍는다. */
  brand: ['2jang', 'dev'],
};
