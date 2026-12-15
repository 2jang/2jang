// 구조도 좌표. 폭 760 기준이고, 박스는 이름 한 줄과 설명 줄(16 간격)로 이뤄진다.

export interface DiagramBox {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  lines?: string[];
  /** 절반 이상 만들었거나 핵심 부분을 만든 곳이면 강조한다. 그 밖에 일부만 만든 곳은 그림 설명에 적는다. */
  main?: boolean;
}

export interface DiagramContainer {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
}

export interface DiagramDiamond {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  lines: string[];
  /** 박스의 main 과 같다. */
  main?: boolean;
}

export interface DiagramLabel {
  x: number;
  y: number;
  text: string;
  anchor?: 'start' | 'middle' | 'end';
  bold?: boolean;
}

export interface DiagramData {
  id: string;
  label: string;
  viewBox: string;
  containers?: DiagramContainer[];
  boxes: DiagramBox[];
  diamonds?: DiagramDiamond[];
  arrows?: string[];
  lines?: string[];
  labels?: DiagramLabel[];
}

export const hwaseongArch: DiagramData = {
  id: 'hwaseong-arch',
  label: '화성시 교통 대시보드 시스템 구조',
  viewBox: '0 48 760 378',
  containers: [{ x: 184, y: 150, w: 376, h: 104, name: 'AWS EC2 · Docker Compose' }],
  boxes: [
    { x: 24, y: 60, w: 130, h: 56, name: '공공데이터', lines: ['교통카드 · 정류장'] },
    {
      x: 178,
      y: 52,
      w: 160,
      h: 72,
      name: '오프라인 파이프라인',
      lines: ['지표 계산 · 시뮬레이션', '수집 · 격자 조인은 팀원'],
      main: true,
    },
    { x: 362, y: 60, w: 144, h: 56, name: '결과 JSON', lines: ['지표 파일 20개'], main: true },
    { x: 24, y: 182, w: 120, h: 56, name: '브라우저', lines: ['교통 담당자'] },
    { x: 200, y: 182, w: 100, h: 56, name: 'Caddy', lines: ['HTTPS 처리'] },
    {
      x: 324,
      y: 182,
      w: 220,
      h: 56,
      name: 'FastAPI 서버',
      lines: ['조회 · 시뮬레이션 · AI · 관리자'],
      main: true,
    },
    { x: 600, y: 182, w: 136, h: 56, name: '외부 AI API', lines: ['4종 · 장애 시 대체 호출'] },
    { x: 24, y: 278, w: 150, h: 56, name: 'Cloudflare Pages', lines: ['정적 프론트엔드'] },
    { x: 24, y: 374, w: 124, h: 40, name: 'main에 push' },
    { x: 171, y: 374, w: 124, h: 40, name: '테스트 통과', main: true },
    { x: 318, y: 374, w: 124, h: 40, name: 'SSH 배포' },
    { x: 465, y: 374, w: 124, h: 40, name: '헬스체크 대기', main: true },
    { x: 612, y: 374, w: 124, h: 40, name: '외부 접속 확인', main: true },
  ],
  arrows: [
    'M154 88H178',
    'M338 88H362',
    'M434 116V182',
    'M144 210H200',
    'M300 210H324',
    'M544 210H600',
    'M84 238V278',
    'M148 394H171',
    'M295 394H318',
    'M442 394H465',
    'M589 394H612',
    'M380 374V254',
  ],
  labels: [
    { x: 444, y: 138, text: '시작 시 핵심 지표(12개) 메모리 로드' },
    { x: 94, y: 262, text: '페이지 로드' },
    { x: 390, y: 318, text: 'docker compose up --build' },
    { x: 24, y: 362, text: '배포 파이프라인 · GitHub Actions', bold: true },
  ],
};

export const dongguramiArch: DiagramData = {
  id: 'donggurami-arch',
  label: '동구라미 서버 구조',
  viewBox: '0 48 760 320',
  containers: [{ x: 162, y: 60, w: 402, h: 194, name: 'AWS Lightsail · 웹 인스턴스' }],
  boxes: [
    { x: 24, y: 94, w: 122, h: 72, name: '클라이언트', lines: ['학생 앱 · 웹', '회장 · 동연회 웹'] },
    { x: 176, y: 102, w: 92, h: 56, name: 'Nginx', lines: ['리버스 프록시'] },
    {
      x: 290,
      y: 94,
      w: 258,
      h: 72,
      name: 'Spring Boot 3 서버',
      lines: ['Security · CORS · JWT 필터', '요청 제한(AOP) → 서비스 → JPA'],
    },
    { x: 176, y: 188, w: 192, h: 52, name: 'Redis', lines: ['리프레시 토큰 · 요청 제한'] },
    { x: 596, y: 94, w: 140, h: 72, name: 'MySQL 8', lines: ['별도 Lightsail DB', '회원 · 동아리 · 지원서'] },
    { x: 24, y: 300, w: 160, h: 56, name: 'FCM', lines: ['합격 여부 푸시 알림'] },
    { x: 208, y: 300, w: 160, h: 56, name: 'Naver SMTP', lines: ['학교 메일 인증'] },
    { x: 392, y: 300, w: 160, h: 56, name: 'AWS S3', lines: ['사진 업로드'] },
    { x: 576, y: 300, w: 160, h: 56, name: 'Pinpoint', lines: ['APM'] },
  ],
  lines: ['M456 166V278', 'M104 278H656'],
  arrows: [
    'M146 130H176',
    'M268 130H290',
    'M548 130H596',
    'M330 166V188',
    'M104 278V300',
    'M288 278V300',
    'M472 278V300',
    'M656 278V300',
  ],
  labels: [{ x: 466, y: 270, text: '외부 서비스' }],
};

export const dongguramiDeploy: DiagramData = {
  id: 'donggurami-deploy',
  label: '동구라미 블루/그린 배포 흐름',
  viewBox: '0 60 760 240',
  boxes: [
    { x: 24, y: 88, w: 124, h: 56, name: 'PR 머지', lines: ['main 브랜치'], main: true },
    { x: 168, y: 88, w: 116, h: 56, name: '빌드 · 전송', lines: ['GitHub Actions'] },
    { x: 304, y: 88, w: 144, h: 56, name: '새 WAS 기동', lines: ['미사용 포트에서 실행'] },
    { x: 608, y: 88, w: 128, h: 56, name: '트래픽 전환', lines: ['이전 버전 종료'] },
    { x: 444, y: 208, w: 168, h: 56, name: '자동 재시작 복구', lines: ['전체 종료 후 재시작'], main: true },
  ],
  diamonds: [{ cx: 528, cy: 116, rx: 60, ry: 40, lines: ['헬스체크', '통과?'] }],
  arrows: [
    'M148 116H168',
    'M284 116H304',
    'M448 116H468',
    'M588 116H608',
    'M528 156V208',
    'M612 236H672V144',
  ],
  labels: [
    { x: 604, y: 104, anchor: 'end', text: '성공' },
    { x: 538, y: 186, text: '실패' },
    { x: 662, y: 196, anchor: 'end', text: '재검사 통과' },
    { x: 528, y: 284, anchor: 'middle', text: '복구 중에는 서비스 중단 발생' },
  ],
};

export const privacyLensArch: DiagramData = {
  id: 'privacy-lens-arch',
  label: 'Privacy Lens 시스템 구조',
  viewBox: '0 48 760 456',
  containers: [
    { x: 24, y: 148, w: 712, h: 202, name: '게이트웨이 · 홈서버(미니PC)' },
    { x: 24, y: 390, w: 712, h: 102, name: '분석 엔진 · 서버 한 대에 하나 (사진 분석 · 영역 가림)' },
  ],
  boxes: [
    { x: 24, y: 60, w: 160, h: 56, name: '브라우저', lines: ['사진 업로드 · 진행 표시'] },
    { x: 290, y: 60, w: 180, h: 56, name: 'Cloudflare Tunnel', lines: ['개인 도메인 · HTTPS'], main: true },
    {
      x: 40,
      y: 180,
      w: 204,
      h: 68,
      name: '화면 제공 · 엔진 관리',
      lines: ['빌드한 화면을 함께 제공', '관리 키로 엔진 추가 · 제거'],
      main: true,
    },
    {
      x: 278,
      y: 180,
      w: 204,
      h: 68,
      name: '요청 검사 · 중복 확인',
      lines: ['사진 크기 · 요청 ID 형식 검사', '같은 요청은 기존 결과 반환'],
      main: true,
    },
    {
      x: 516,
      y: 180,
      w: 204,
      h: 68,
      name: '작업 대기열',
      lines: ['앞에 몇 건인지 안내', '가득 차면 503 응답'],
      main: true,
    },
    {
      x: 40,
      y: 268,
      w: 204,
      h: 68,
      name: '진행 중계 (SSE)',
      lines: ['배정 전: 대기 건수 · 예상 시간', '배정 후: 담당 엔진의 진행'],
      main: true,
    },
    {
      x: 278,
      y: 268,
      w: 204,
      h: 68,
      name: '엔진 상태 확인',
      lines: ['5초마다 확인', '연결 거부 즉시 · 지연 2회에 제외'],
      main: true,
    },
    {
      x: 516,
      y: 268,
      w: 204,
      h: 68,
      name: '엔진 배정',
      lines: ['빈 엔진에 1건씩 · 담당 엔진 고정', '처리 전 연결 실패만 재시도'],
      main: true,
    },
    { x: 40, y: 422, w: 204, h: 56, name: '엔진 1', lines: ['홈서버(미니PC)'], main: true },
    { x: 278, y: 422, w: 204, h: 56, name: '엔진 2', lines: ['개인 PC'], main: true },
    { x: 516, y: 422, w: 204, h: 56, name: '엔진 N', lines: ['서버를 추가해 확장'], main: true },
  ],
  arrows: [
    'M184 78H290',
    'M290 98H184',
    'M380 116V180',
    'M482 214H516',
    'M618 248V268',
    'M142 390V336',
    'M380 336V390',
    'M618 336V390',
  ],
  labels: [
    { x: 237, y: 72, anchor: 'middle', text: '요청' },
    { x: 237, y: 112, anchor: 'middle', text: '결과 · 진행 SSE' },
    { x: 736, y: 82, anchor: 'end', text: '사진과 OCR 원문은 저장하지 않음' },
    { x: 736, y: 98, anchor: 'end', text: '대기열 · 엔진 목록은 메모리에 보관' },
    { x: 150, y: 374, text: '진행 상황 (SSE)' },
    { x: 388, y: 374, text: '상태 확인' },
    { x: 626, y: 374, text: '분석 요청' },
  ],
};

export const privacyLensEngine: DiagramData = {
  id: 'privacy-lens-engine',
  label: 'Privacy Lens 분석 엔진의 처리 순서',
  viewBox: '0 48 760 348',
  boxes: [
    { x: 24, y: 92, w: 156, h: 68, name: '토큰 검사', lines: ['토큰을 설정하면', '게이트웨이 요청만 허용'], main: true },
    {
      x: 209,
      y: 92,
      w: 156,
      h: 68,
      name: '중복 요청 확인',
      lines: ['요청 ID와 사진이 같으면', '첫 결과를 기다려 반환'],
      main: true,
    },
    { x: 394, y: 92, w: 156, h: 68, name: '차례 대기', lines: ['엔진 하나는', '한 번에 1건만 처리'], main: true },
    {
      x: 580,
      y: 92,
      w: 156,
      h: 68,
      name: '가림',
      lines: ['고른 영역을 흐리게 · 검게', '메타데이터 제거'],
      main: true,
    },
    {
      x: 24,
      y: 212,
      w: 130,
      h: 68,
      name: 'OCR',
      lines: ['PaddleOCR 추론', '전용 스레드 고정'],
      main: true,
    },
    {
      x: 169,
      y: 212,
      w: 130,
      h: 68,
      name: '문서 · 물건 검출',
      lines: ['작은 문서 확대 재인식', 'YOLO 모델은 팀원'],
    },
    {
      x: 314,
      y: 212,
      w: 130,
      h: 68,
      name: '텍스트 판정',
      lines: ['정규식 · 체크섬', '주변 문구 문맥 판정'],
      main: true,
    },
    {
      x: 460,
      y: 212,
      w: 130,
      h: 68,
      name: '비텍스트 검출',
      lines: ['QR · 위치정보 검사', '증명사진 · 번호판'],
    },
    {
      x: 606,
      y: 212,
      w: 130,
      h: 68,
      name: '결과 반환',
      lines: ['위치 · 심각도 · 근거', 'JSON 응답'],
      main: true,
    },
    {
      x: 24,
      y: 316,
      w: 275,
      h: 68,
      name: '진행 · 시간 추정',
      lines: ['단계별 처리 시간으로 남은 시간 추정', '단계 시작마다 다시 계산해 SSE 전달'],
      main: true,
    },
    {
      x: 314,
      y: 316,
      w: 216,
      h: 68,
      name: 'LLM · Decision 판단',
      lines: ['판단 모델을 고르면 규칙 대신 판정', 'Decision 카드 결합은 규칙 사용'],
      main: true,
    },
    { x: 556, y: 316, w: 180, h: 68, name: '판단 모델 API', lines: ['연동 LLM 6종', 'Gemini Decision'] },
  ],
  arrows: [
    'M180 126H209',
    'M365 126H394',
    'M550 126H580',
    'M472 160V186H89V212',
    'M154 246H169',
    'M299 246H314',
    'M444 246H460',
    'M590 246H606',
    'M89 280V316',
    'M234 280V316',
    'M379 280V316',
    'M530 350H556',
  ],
  labels: [
    { x: 24, y: 80, text: '분석 · 가림 요청', bold: true },
    { x: 580, y: 80, text: '가림 요청 분기', bold: true },
    { x: 280, y: 180, anchor: 'middle', text: '분석 요청 분기' },
  ],
};

export const easygymArch: DiagramData = {
  id: 'easygym-arch',
  label: 'easyGym 시스템 구조',
  viewBox: '0 48 760 372',
  containers: [{ x: 176, y: 60, w: 408, h: 156, name: '라즈베리파이 · 홈서버 Docker — Spring Boot 3 (JSP)' }],
  boxes: [
    { x: 24, y: 104, w: 120, h: 56, name: '브라우저', lines: ['JSP 화면'] },
    { x: 192, y: 92, w: 184, h: 52, name: '결제 · 환불', lines: ['화면 → 서비스 → 매퍼'], main: true },
    { x: 392, y: 92, w: 176, h: 52, name: '챗봇', lines: ['LLM 응답을 SSE로 전달'], main: true },
    { x: 192, y: 152, w: 184, h: 52, name: '로그인 봇 방지', lines: ['캡차 서버 검증'], main: true },
    { x: 392, y: 152, w: 176, h: 52, name: '회원 · 게시판 · 시설', lines: ['팀원 작업 (지역 검색은 담당)'] },
    { x: 616, y: 104, w: 120, h: 56, name: 'MySQL', lines: ['MyBatis 매퍼'] },
    { x: 24, y: 268, w: 160, h: 56, name: '토스페이먼츠', lines: ['결제창 SDK (테스트)'] },
    { x: 208, y: 268, w: 160, h: 56, name: '카카오맵', lines: ['지도 JS SDK'] },
    { x: 392, y: 268, w: 160, h: 56, name: 'Cloudflare Turnstile', lines: ['캡차 검증 API'] },
    { x: 576, y: 268, w: 160, h: 56, name: 'OpenRouter · 메일', lines: ['챗봇 LLM · 가입 인증 SMTP'] },
    { x: 24, y: 368, w: 150, h: 40, name: 'main에 push' },
    { x: 200, y: 368, w: 200, h: 40, name: '빌드 (JDK 17 · Gradle)', main: true },
    { x: 426, y: 368, w: 190, h: 40, name: 'Release에 JAR 등록', main: true },
  ],
  lines: ['M84 160V244', 'M84 244H288', 'M472 216V244', 'M472 244H656'],
  arrows: [
    'M144 132H176',
    'M584 132H616',
    'M104 244V268',
    'M288 244V268',
    'M472 244V268',
    'M656 244V268',
    'M174 388H200',
    'M400 388H426',
  ],
  labels: [
    { x: 94, y: 236, text: '브라우저 SDK' },
    { x: 482, y: 236, text: '서버 외부 연동' },
    { x: 24, y: 356, text: '초기 빌드 자동화 · GitHub Actions (현재는 Docker WAR 배포)', bold: true },
  ],
};

export const timetableArch: DiagramData = {
  id: 'timetable-arch',
  label: '수원대 스마트 시간표 시스템 구조',
  viewBox: '0 48 760 352',
  containers: [{ x: 358, y: 60, w: 378, h: 96, name: '학교 팀 서버 (대회 당시)' }],
  boxes: [
    { x: 24, y: 72, w: 150, h: 72, name: '브라우저', lines: ['HTML 한 장', 'GitHub Pages · 팀원 작업'] },
    { x: 206, y: 80, w: 120, h: 56, name: 'cloudflared', lines: ['터널로 공개'], main: true },
    { x: 374, y: 92, w: 190, h: 52, name: 'FastAPI 서버', lines: ['라우터 → 서비스 → SQLAlchemy'] },
    { x: 588, y: 92, w: 132, h: 52, name: 'MySQL · MariaDB', lines: ['강좌 스키마 재설계'], main: true },
    { x: 24, y: 204, w: 190, h: 56, name: 'JSON 시드', lines: ['강좌 · 건물 · 강의실 · 졸업요건'], main: true },
    { x: 250, y: 204, w: 170, h: 56, name: '시드 스크립트', lines: ['851과목 · 1,617분반 적재'], main: true },
    { x: 566, y: 204, w: 170, h: 56, name: 'Alembic 마이그레이션', lines: ['스키마 버전 관리'], main: true },
    { x: 24, y: 328, w: 128, h: 40, name: 'DB · 계정 준비', main: true },
    { x: 170, y: 328, w: 128, h: 40, name: '마이그레이션', main: true },
    { x: 316, y: 328, w: 128, h: 40, name: '시드 적재', main: true },
    { x: 462, y: 328, w: 128, h: 40, name: '서버 실행 · 확인', main: true },
    { x: 608, y: 328, w: 128, h: 40, name: '터널 실행', main: true },
  ],
  arrows: [
    'M174 108H206',
    'M326 108H358',
    'M564 118H588',
    'M214 232H250',
    'M335 204V178H624V144',
    'M690 204V144',
    'M152 348H170',
    'M298 348H316',
    'M444 348H462',
    'M590 348H608',
  ],
  labels: [
    { x: 24, y: 316, text: '팀 서버 배포 스크립트', bold: true },
    { x: 380, y: 386, anchor: 'middle', text: '강좌가 비어 있을 때만' },
    { x: 526, y: 386, anchor: 'middle', text: '/docs 응답 확인' },
    { x: 672, y: 386, anchor: 'middle', text: '바뀐 주소를 파일에 기록' },
  ],
};

export const suwonArch: DiagramData = {
  id: 'suwon-ai-arch',
  label: '지능형SW융합대학 소개 웹사이트 구조',
  viewBox: '0 48 760 324',
  containers: [
    { x: 24, y: 60, w: 300, h: 276, name: '브라우저 · React SPA' },
    { x: 436, y: 60, w: 300, h: 216, name: 'Spring Boot 서버 · 팀원 작업' },
  ],
  boxes: [
    { x: 40, y: 92, w: 268, h: 52, name: '캠퍼스 길찾기', lines: ['지도에서 건물 두 곳 선택'], main: true },
    { x: 40, y: 152, w: 268, h: 52, name: '딸깍 배틀', lines: ['학부 대항 실시간 클릭 게임'], main: true },
    { x: 40, y: 212, w: 268, h: 52, name: '챗봇', lines: ['화면 · 서버 연결 · 재시도'], main: true },
    { x: 40, y: 272, w: 268, h: 52, name: '졸업요건 확인', lines: ['학과별 체크리스트'], main: true },
    { x: 452, y: 92, w: 268, h: 52, name: '도보 시간 조회', lines: ['건물 쌍별 시간 표'] },
    { x: 452, y: 152, w: 268, h: 52, name: '클릭 집계 · 실시간 전파', lines: ['점수를 올리고 모두에게 전송'] },
    { x: 452, y: 212, w: 268, h: 52, name: 'LLM 연결', lines: ['OpenRouter · SSE 스트리밍'], main: true },
    { x: 516, y: 304, w: 140, h: 56, name: 'OpenRouter', lines: ['LLM'] },
  ],
  arrows: ['M308 118H452', 'M308 170H452', 'M452 186H308', 'M308 230H452', 'M452 246H308', 'M586 276V304'],
  labels: [
    { x: 380, y: 110, anchor: 'middle', text: 'REST' },
    { x: 380, y: 162, anchor: 'middle', text: '클릭 (STOMP)' },
    { x: 380, y: 202, anchor: 'middle', text: '점수 실시간 전달' },
    { x: 380, y: 222, anchor: 'middle', text: '질문 (POST)' },
    { x: 380, y: 262, anchor: 'middle', text: '답변 스트리밍 (SSE)' },
  ],
};

export const washcallArch: DiagramData = {
  id: 'washcall-arch',
  label: 'WashCall 시스템 구조',
  viewBox: '0 48 760 392',
  containers: [
    { x: 24, y: 180, w: 160, h: 216, name: '웹 (PWA) · GitHub Pages' },
    { x: 256, y: 60, w: 280, h: 336, name: 'FastAPI 서버' },
  ],
  boxes: [
    { x: 24, y: 82, w: 160, h: 72, name: '세탁기 + 진동 센서', lines: ['팀원 펌웨어', '상태가 바뀌면 서버로 전송'] },
    { x: 36, y: 212, w: 136, h: 72, name: '화면', lines: ['세탁기 카드 갱신', '팀원 작업'] },
    { x: 36, y: 300, w: 136, h: 72, name: '서비스 워커', lines: ['백그라운드에서', '알림 표시'], main: true },
    { x: 272, y: 92, w: 248, h: 52, name: '센서 수신 API', lines: ['상태 전환 처리 · 혼잡도 집계'] },
    { x: 272, y: 152, w: 248, h: 52, name: '사용자 API', lines: ['첫 화면 · 알림 신청 · 통계'], main: true },
    { x: 272, y: 212, w: 248, h: 52, name: 'WebSocket 관리자', lines: ['상태 전송 · 남은 시간 전송'], main: true },
    { x: 272, y: 272, w: 248, h: 52, name: 'AI 추천 · 날씨 갱신', lines: ['상태가 바뀔 때 미리 받아 저장'], main: true },
    { x: 272, y: 332, w: 248, h: 52, name: '푸시 알림', lines: ['받을 사람 선정 · 실패 시 재전송'], main: true },
    { x: 608, y: 122, w: 128, h: 72, name: 'MySQL', lines: ['기기 상태 · 구독', '혼잡도 · 캐시'] },
    { x: 608, y: 270, w: 128, h: 56, name: '기상청 · LLM', lines: ['예보 · 추천 문구'] },
    { x: 608, y: 330, w: 128, h: 56, name: 'FCM', lines: ['Firebase 푸시'] },
  ],
  arrows: [
    'M184 118H256',
    'M184 226H220V178H256',
    'M256 246H184',
    'M536 158H608',
    'M536 298H608',
    'M536 358H608',
    'M672 386V414H104V396',
  ],
  labels: [
    { x: 220, y: 110, anchor: 'middle', text: '/update' },
    { x: 220, y: 170, anchor: 'middle', text: 'REST' },
    { x: 220, y: 262, anchor: 'middle', text: 'WebSocket' },
    { x: 572, y: 290, anchor: 'middle', text: '외부 호출' },
    { x: 388, y: 430, anchor: 'middle', text: '푸시 전달' },
  ],
};

export const deepfakeArch: DiagramData = {
  id: 'deepfake-voice-arch',
  label: 'DeepFake-Voice 구조. 연구 파이프라인과 웹 데모',
  viewBox: '0 48 760 324',
  boxes: [
    { x: 24, y: 74, w: 128, h: 72, name: '수집', lines: ['공개 데이터셋 5종', '다운로드 스크립트'] },
    { x: 170, y: 74, w: 128, h: 72, name: '전처리', lines: ['16kHz 변환', '품질 검사'] },
    { x: 316, y: 74, w: 128, h: 72, name: '분할', lines: ['학습 조합 4개', '평가셋 3개'] },
    { x: 462, y: 74, w: 128, h: 72, name: '학습', lines: ['모델 4종', '조합 · 증강 · 입력 길이'] },
    { x: 608, y: 74, w: 128, h: 72, name: '평가 · 분석', lines: ['지표 11종', '표 · 그래프 생성'] },
    { x: 262, y: 176, w: 236, h: 56, name: '분할 검증', lines: ['학습 · 검증 데이터 중복 검사'], main: true },
    { x: 608, y: 176, w: 128, h: 56, name: '모델 체크포인트', lines: ['*_best.pt'] },
    { x: 24, y: 280, w: 180, h: 72, name: '브라우저', lines: ['파일 올리기 · 마이크 녹음', '실시간 감시'] },
    { x: 290, y: 280, w: 180, h: 72, name: 'FastAPI 서버', lines: ['디코딩 · 16kHz 변환', '동시 분석 4건으로 제한'] },
    { x: 556, y: 280, w: 180, h: 72, name: '추론 엔진', lines: ['모델 지연 로딩', '4초 구간 · 50% 겹침'] },
  ],
  arrows: [
    'M152 110H170',
    'M298 110H316',
    'M444 110H462',
    'M590 110H608',
    'M380 146V176',
    'M526 146V204H608',
    'M204 306H290',
    'M290 326H204',
    'M470 316H556',
    'M672 232V280',
  ],
  labels: [
    { x: 24, y: 64, text: '연구 파이프라인 · Python 스크립트', bold: true },
    { x: 24, y: 270, text: '웹 데모 · FastAPI (홈서버 Docker 배포)', bold: true },
    { x: 247, y: 298, anchor: 'middle', text: 'REST · WS' },
    { x: 247, y: 342, anchor: 'middle', text: '판정 · 점수' },
    { x: 682, y: 260, text: '불러오기' },
  ],
};
