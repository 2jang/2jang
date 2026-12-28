// 구조도 좌표. 폭 760 기준이고, 박스는 이름 한 줄과 설명 줄(16 간격)로 이뤄진다.
// 좌표는 두 언어가 함께 쓴다. 영어가 박스보다 길면 줄인다.
import type { Both, Text } from '../i18n';

export interface DiagramBox {
  x: number;
  y: number;
  w: number;
  h: number;
  name: Text;
  lines?: Both<string[]>;
  main?: boolean;
}

export interface DiagramContainer {
  x: number;
  y: number;
  w: number;
  h: number;
  name: Text;
}

export interface DiagramDiamond {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  lines: Both<string[]>;
  main?: boolean;
}

export interface DiagramLabel {
  x: number;
  y: number;
  text: Text;
  anchor?: 'start' | 'middle' | 'end';
  bold?: boolean;
}

export interface DiagramData {
  id: string;
  label: Text;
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
  label: { ko: '화성시 교통 대시보드 시스템 구조', en: 'Hwaseong Transit Dashboard system architecture' },
  viewBox: '0 48 760 378',
  containers: [{ x: 184, y: 150, w: 376, h: 104, name: 'AWS EC2 · Docker Compose' }],
  boxes: [
    {
      x: 24,
      y: 60,
      w: 130,
      h: 56,
      name: { ko: '공공데이터', en: 'Public data' },
      lines: { ko: ['교통카드 · 정류장'], en: ['Transit cards · stops'] },
    },
    {
      x: 178,
      y: 52,
      w: 160,
      h: 72,
      name: { ko: '오프라인 파이프라인', en: 'Offline pipeline' },
      lines: {
        ko: ['수집 · 격자 공간조인', '지표 계산 · 시뮬레이션'],
        en: ['Collect · join to grid', 'Metrics · simulation'],
      },
    },
    {
      x: 362,
      y: 60,
      w: 144,
      h: 56,
      name: { ko: '결과 JSON', en: 'Result JSON' },
      lines: { ko: ['지표 파일 20개'], en: ['20 metric files'] },
    },
    {
      x: 24,
      y: 182,
      w: 120,
      h: 56,
      name: { ko: '브라우저', en: 'Browser' },
      lines: { ko: ['교통 담당자'], en: ['Transit staff'] },
    },
    { x: 200, y: 182, w: 100, h: 56, name: 'Caddy', lines: { ko: ['HTTPS 처리'], en: ['HTTPS'] } },
    {
      x: 324,
      y: 182,
      w: 220,
      h: 56,
      name: { ko: 'FastAPI 서버', en: 'FastAPI server' },
      lines: { ko: ['조회 · 시뮬레이션 · AI · 관리자'], en: ['Queries · simulation · AI · admin'] },
    },
    {
      x: 600,
      y: 182,
      w: 136,
      h: 56,
      name: { ko: '외부 AI API', en: 'External AI API' },
      lines: { ko: ['4종 · 장애 시 대체 호출'], en: ['Four, with fallback'] },
    },
    {
      x: 24,
      y: 278,
      w: 150,
      h: 56,
      name: 'Cloudflare Pages',
      lines: { ko: ['정적 프론트엔드'], en: ['Static frontend'] },
    },
    { x: 24, y: 374, w: 124, h: 40, name: { ko: 'main에 push', en: 'Push to main' } },
    { x: 171, y: 374, w: 124, h: 40, name: { ko: '테스트 통과', en: 'Tests pass' } },
    { x: 318, y: 374, w: 124, h: 40, name: { ko: 'SSH 배포', en: 'SSH deploy' } },
    { x: 465, y: 374, w: 124, h: 40, name: { ko: '헬스체크 대기', en: 'Health check' } },
    { x: 612, y: 374, w: 124, h: 40, name: { ko: '외부 접속 확인', en: 'External check' } },
  ],
  arrows: [
    'M154 88H178',
    'M338 88H362',
    'M434 116V182',
    'M144 210H200',
    'M300 210H324',
    'M544 210H600',
    'M84 278V238',
    'M148 394H171',
    'M295 394H318',
    'M442 394H465',
    'M589 394H612',
    'M380 374V254',
  ],
  labels: [
    { x: 444, y: 138, text: { ko: '시작 시 지표 데이터 메모리 로드', en: 'Loads metrics into memory at startup' } },
    { x: 172, y: 202, anchor: 'middle', text: 'API · SSE' },
    { x: 94, y: 262, text: { ko: '정적 화면 제공', en: 'Static pages' } },
    { x: 390, y: 318, text: 'docker compose up --build' },
    {
      x: 24,
      y: 362,
      text: { ko: '배포 파이프라인 · GitHub Actions', en: 'Deployment pipeline · GitHub Actions' },
      bold: true,
    },
  ],
};

export const dongguramiArch: DiagramData = {
  id: 'donggurami-arch',
  label: { ko: '동구라미 서버 구조', en: 'Donggurami server architecture' },
  viewBox: '0 48 760 320',
  containers: [
    { x: 162, y: 60, w: 406, h: 194, name: { ko: 'AWS Lightsail · 웹 인스턴스', en: 'AWS Lightsail · web instance' } },
  ],
  boxes: [
    {
      x: 24,
      y: 94,
      w: 122,
      h: 72,
      name: { ko: '클라이언트', en: 'Clients' },
      lines: { ko: ['학생 앱 · 웹', '회장 · 동연회 웹'], en: ['Student app · web', 'Club admin site'] },
    },
    { x: 176, y: 102, w: 92, h: 56, name: 'Nginx', lines: { ko: ['리버스 프록시'], en: ['Reverse proxy'] } },
    {
      x: 288,
      y: 94,
      w: 266,
      h: 72,
      name: { ko: 'Spring Boot 3 서버', en: 'Spring Boot 3 server' },
      lines: {
        ko: ['CORS · JWT 필터 · Security 인가', '컨트롤러 → 서비스 → JPA (요청 제한 AOP)'],
        en: ['CORS · JWT filter · Security', 'Controller → service → JPA (rate limit AOP)'],
      },
    },
    {
      x: 176,
      y: 188,
      w: 192,
      h: 52,
      name: 'Redis',
      lines: { ko: ['리프레시 토큰 · 요청 제한'], en: ['Refresh tokens · rate limits'] },
    },
    {
      x: 596,
      y: 94,
      w: 140,
      h: 72,
      name: 'MySQL 8',
      lines: {
        ko: ['별도 Lightsail DB', '회원 · 동아리 · 지원서'],
        en: ['Separate Lightsail DB', 'Users · clubs · forms'],
      },
    },
    { x: 24, y: 300, w: 160, h: 56, name: 'FCM', lines: { ko: ['합격 여부 푸시 알림'], en: ['Result notifications'] } },
    {
      x: 208,
      y: 300,
      w: 160,
      h: 56,
      name: 'Naver SMTP',
      lines: { ko: ['학교 메일 인증'], en: ['University email check'] },
    },
    {
      x: 392,
      y: 300,
      w: 160,
      h: 56,
      name: 'AWS S3',
      lines: { ko: ['Presigned URL 발급 · 삭제'], en: ['Presigned URLs · delete'] },
    },
    {
      x: 576,
      y: 300,
      w: 160,
      h: 56,
      name: 'Pinpoint',
      lines: { ko: ['성능 모니터링 (APM)'], en: ['Performance (APM)'] },
    },
  ],
  lines: ['M456 166V278', 'M104 278H656'],
  arrows: [
    'M146 130H176',
    'M268 130H288',
    'M554 130H596',
    'M330 166V188',
    'M104 278V300',
    'M288 278V300',
    'M472 278V300',
    'M656 278V300',
  ],
  labels: [{ x: 466, y: 270, text: { ko: '외부 서비스', en: 'External services' } }],
};

export const dongguramiDeploy: DiagramData = {
  id: 'donggurami-deploy',
  label: { ko: '동구라미 블루/그린 배포 흐름', en: 'Donggurami blue/green deployment flow' },
  viewBox: '0 60 760 240',
  boxes: [
    {
      x: 24,
      y: 88,
      w: 124,
      h: 56,
      name: { ko: 'PR 머지', en: 'Merge PR' },
      lines: { ko: ['main 브랜치'], en: ['main branch'] },
    },
    { x: 168, y: 88, w: 116, h: 56, name: { ko: '빌드 · 전송', en: 'Build · upload' }, lines: ['GitHub Actions'] },
    {
      x: 304,
      y: 88,
      w: 144,
      h: 56,
      name: { ko: '새 WAS 기동', en: 'Start new server' },
      lines: { ko: ['미사용 포트에서 실행'], en: ['On the unused port'] },
    },
    {
      x: 604,
      y: 88,
      w: 136,
      h: 56,
      name: { ko: '트래픽 전환', en: 'Switch traffic' },
      lines: { ko: ['Nginx 전환 · 구 버전 종료'], en: ['Stop the old version'] },
    },
    {
      x: 444,
      y: 208,
      w: 168,
      h: 56,
      name: { ko: '자동 재시작 복구', en: 'Automatic recovery' },
      lines: { ko: ['전체 종료 후 재시작'], en: ['Stop all, then restart'] },
    },
  ],
  diamonds: [{ cx: 528, cy: 116, rx: 60, ry: 40, lines: { ko: ['헬스체크', '통과?'], en: ['Health', 'check OK?'] } }],
  arrows: ['M148 116H168', 'M284 116H304', 'M448 116H468', 'M588 116H604', 'M528 156V208', 'M612 236H672V144'],
  labels: [
    { x: 600, y: 104, anchor: 'end', text: { ko: '성공', en: 'Yes' } },
    { x: 538, y: 186, text: { ko: '실패', en: 'No' } },
    { x: 662, y: 196, anchor: 'end', text: { ko: '재검사 통과', en: 'Passes again' } },
    {
      x: 528,
      y: 284,
      anchor: 'middle',
      text: { ko: '복구 중에는 서비스 중단 발생', en: 'The service is down during recovery' },
    },
  ],
};

export const privacyLensArch: DiagramData = {
  id: 'privacy-lens-arch',
  label: { ko: 'Privacy Lens 시스템 구조', en: 'Privacy Lens system architecture' },
  viewBox: '0 48 760 456',
  containers: [
    {
      x: 24,
      y: 148,
      w: 712,
      h: 202,
      name: { ko: '게이트웨이 · 홈서버(미니PC)', en: 'Gateway · home server (mini PC)' },
    },
    {
      x: 24,
      y: 390,
      w: 712,
      h: 102,
      name: {
        ko: '분석 엔진 · 서버 한 대에 하나 (사진 분석 · 영역 가림)',
        en: 'Analysis engines · one per machine (photo analysis and masking)',
      },
    },
  ],
  boxes: [
    {
      x: 24,
      y: 60,
      w: 160,
      h: 56,
      name: { ko: '브라우저', en: 'Browser' },
      lines: { ko: ['사진 업로드 · 진행 표시'], en: ['Photo upload · progress'] },
    },
    {
      x: 290,
      y: 60,
      w: 180,
      h: 56,
      name: 'Cloudflare Tunnel',
      lines: { ko: ['개인 도메인 · HTTPS'], en: ['Own domain · HTTPS'] },
    },
    {
      x: 40,
      y: 180,
      w: 204,
      h: 68,
      name: { ko: '화면 제공 · 엔진 관리', en: 'Web pages · engine admin' },
      lines: {
        ko: ['빌드한 화면을 함께 제공', '관리 키로 엔진 추가 · 제거'],
        en: ['Serves the built frontend', 'Add or remove engines by key'],
      },
    },
    {
      x: 278,
      y: 180,
      w: 204,
      h: 68,
      name: { ko: '요청 검사 · 중복 확인', en: 'Request checks' },
      lines: {
        ko: ['사진 크기 · 요청 ID 형식 검사', '같은 요청은 기존 결과 반환'],
        en: ['Photo size · request ID format', 'Repeats get the first result'],
      },
    },
    {
      x: 516,
      y: 180,
      w: 204,
      h: 68,
      name: { ko: '작업 대기열', en: 'Job queue' },
      lines: {
        ko: ['앞에 몇 건인지 안내', '가득 차면 503 응답'],
        en: ['Shows how many are ahead', 'Returns 503 when full'],
      },
    },
    {
      x: 40,
      y: 268,
      w: 204,
      h: 68,
      name: { ko: '진행 중계 (SSE)', en: 'Progress relay (SSE)' },
      lines: {
        ko: ['배정 전: 앞선 대기 건수 안내', '배정 후: 담당 엔진의 진행 단계'],
        en: ['Waiting: jobs ahead', 'Assigned: step of the engine'],
      },
    },
    {
      x: 278,
      y: 268,
      w: 204,
      h: 68,
      name: { ko: '엔진 상태 확인', en: 'Engine health check' },
      lines: {
        ko: ['5초마다 확인', '연결 거부 즉시 · 지연 2회에 제외'],
        en: ['Every 5 seconds', 'Out if refused, or slow twice'],
      },
    },
    {
      x: 516,
      y: 268,
      w: 204,
      h: 68,
      name: { ko: '엔진 배정', en: 'Engine assignment' },
      lines: {
        ko: ['빈 엔진에 1건씩 · 담당 엔진 고정', '처리 전 연결 실패만 재시도'],
        en: ['One job per free engine', 'Retries only failed connections'],
      },
    },
    {
      x: 40,
      y: 422,
      w: 204,
      h: 56,
      name: { ko: '엔진 1', en: 'Engine 1' },
      lines: { ko: ['홈서버(미니PC)'], en: ['Home server (mini PC)'] },
    },
    {
      x: 278,
      y: 422,
      w: 204,
      h: 56,
      name: { ko: '엔진 2', en: 'Engine 2' },
      lines: { ko: ['개인 PC'], en: ['Personal PC'] },
    },
    {
      x: 516,
      y: 422,
      w: 204,
      h: 56,
      name: { ko: '엔진 N', en: 'Engine N' },
      lines: { ko: ['서버를 추가해 확장'], en: ['Add machines to scale'] },
    },
  ],
  arrows: [
    'M184 78H290',
    'M290 98H184',
    'M310 116V126H256V214H244',
    'M372 116V180',
    'M436 148V116',
    'M482 214H516',
    'M516 234H499V258H142V268',
    'M618 248V268',
    'M142 390V336',
    'M380 336V390',
    'M618 336V390',
  ],
  labels: [
    { x: 237, y: 69, anchor: 'middle', text: { ko: '요청', en: 'Request' } },
    { x: 237, y: 113, anchor: 'middle', text: { ko: '결과 · 진행 SSE', en: 'Result · SSE' } },
    { x: 246, y: 138, anchor: 'end', text: { ko: '화면 · 엔진 관리', en: 'Pages · admin' } },
    { x: 444, y: 136, text: { ko: '응답 · SSE', en: 'Response · SSE' } },
    {
      x: 736,
      y: 78,
      anchor: 'end',
      text: { ko: '사진과 OCR 원문은 저장하지 않음', en: 'Photos and OCR text are never stored' },
    },
    {
      x: 736,
      y: 98,
      anchor: 'end',
      text: { ko: '대기열 · 엔진 목록은 메모리에 보관', en: 'Queue and engine list stay in memory' },
    },
    { x: 150, y: 374, text: { ko: '진행 상황 (SSE)', en: 'Progress (SSE)' } },
    { x: 388, y: 374, text: { ko: '상태 확인', en: 'Health check' } },
    { x: 626, y: 374, text: { ko: '분석 · 가림 요청', en: 'Analyze · mask' } },
  ],
};

export const privacyLensEngine: DiagramData = {
  id: 'privacy-lens-engine',
  label: { ko: 'Privacy Lens 분석 엔진의 처리 순서', en: 'How a Privacy Lens analysis engine works' },
  viewBox: '0 48 760 368',
  containers: [{ x: 16, y: 200, w: 728, h: 108, name: { ko: '분석 파이프라인', en: 'Analysis pipeline' } }],
  boxes: [
    {
      x: 24,
      y: 92,
      w: 156,
      h: 68,
      name: { ko: '토큰 검사', en: 'Token check' },
      lines: {
        ko: ['토큰을 설정하면', '게이트웨이 요청만 허용'],
        en: ['If a token is set, only', 'the gateway may call'],
      },
    },
    {
      x: 209,
      y: 92,
      w: 156,
      h: 68,
      name: { ko: '중복 요청 확인', en: 'Duplicate check' },
      lines: {
        ko: ['요청 ID와 사진이 같으면', '첫 결과를 기다려 반환'],
        en: ['Same ID and photo:', 'waits for the first result'],
      },
    },
    {
      x: 394,
      y: 92,
      w: 156,
      h: 68,
      name: { ko: '차례 대기', en: 'Wait in line' },
      lines: { ko: ['엔진 하나는', '한 번에 1건만 처리'], en: ['Each engine handles', 'one job at a time'] },
    },
    {
      x: 580,
      y: 92,
      w: 156,
      h: 68,
      name: { ko: '가림', en: 'Masking' },
      lines: {
        ko: ['주변색 덮기 후 블러 · 단색', '메타데이터 제거'],
        en: ['Fill, then blur or black', 'Removes metadata'],
      },
    },
    {
      x: 24,
      y: 230,
      w: 130,
      h: 68,
      name: 'OCR',
      lines: { ko: ['PaddleOCR 추론', '전용 스레드 고정'], en: ['PaddleOCR inference', 'On its own thread'] },
    },
    {
      x: 169,
      y: 230,
      w: 130,
      h: 68,
      name: { ko: '문서 · 물건 검출', en: 'Object detection' },
      lines: {
        ko: ['YOLO 문서 · 물건 검출', '작은 문서 확대 재인식'],
        en: ['YOLO finds papers', 'Rereads small ones'],
      },
    },
    {
      x: 314,
      y: 230,
      w: 130,
      h: 68,
      name: { ko: '텍스트 판정', en: 'Text judgment' },
      lines: {
        ko: ['기본: 정규식 · 문맥 판정', '선택: 외부 판단 모델'],
        en: ['Default: local rules', 'Option: external AI'],
      },
    },
    {
      x: 460,
      y: 230,
      w: 130,
      h: 68,
      name: { ko: '비텍스트 검출', en: 'Other detection' },
      lines: { ko: ['QR · 위치정보 검사', '증명사진 · 번호판'], en: ['QR codes · location', 'ID photos · plates'] },
    },
    {
      x: 606,
      y: 230,
      w: 130,
      h: 68,
      name: { ko: '결과 반환', en: 'Result' },
      lines: { ko: ['위치 · 심각도 · 근거', 'JSON 응답'], en: ['Area · risk · reason', 'JSON response'] },
    },
    {
      x: 24,
      y: 334,
      w: 275,
      h: 68,
      name: { ko: '진행 상태 전달 (SSE)', en: 'Progress updates (SSE)' },
      lines: {
        ko: ['현재 처리 중인 분석 단계와', '대기 순번을 실시간 전달'],
        en: ['Sends the current analysis step', 'and the place in the queue live'],
      },
    },
    {
      x: 314,
      y: 334,
      w: 216,
      h: 68,
      name: { ko: '외부 판단 모델 연동', en: 'External judge models' },
      lines: {
        ko: ['선택 시 로컬 규칙 대신 판정', '근거 문구 서버 재확인'],
        en: ['Replace the local rules', 'Server rechecks quoted text'],
      },
    },
    {
      x: 556,
      y: 334,
      w: 180,
      h: 68,
      name: { ko: '판단 모델 API', en: 'Judge model API' },
      lines: { ko: ['연동 LLM 6종', 'Gemini Decision'], en: ['Six LLMs', 'Gemini Decision'] },
    },
  ],
  arrows: [
    'M180 126H209',
    'M365 126H394',
    'M550 126H580',
    'M472 160V188H136V230',
    'M154 264H169',
    'M299 264H314',
    'M444 264H460',
    'M590 264H606',
    'M162 308V334',
    'M370 298V334',
    'M390 334V298',
    'M530 360H556',
    'M556 376H530',
  ],
  labels: [
    { x: 24, y: 80, text: { ko: '분석 · 가림 요청', en: 'Analyze · mask' }, bold: true },
    { x: 580, y: 80, text: { ko: '가림 요청 분기', en: 'Mask requests' }, bold: true },
    { x: 304, y: 180, anchor: 'middle', text: { ko: '분석 요청 분기', en: 'Analysis requests' } },
  ],
};

export const easygymArch: DiagramData = {
  id: 'easygym-arch',
  label: { ko: 'easyGym 시스템 구조', en: 'easyGym system architecture' },
  viewBox: '0 48 760 372',
  containers: [
    {
      x: 176,
      y: 60,
      w: 408,
      h: 156,
      name: {
        ko: '라즈베리파이 · 홈서버 Docker — Spring Boot 3 (JSP)',
        en: 'Raspberry Pi · home server Docker — Spring Boot 3 (JSP)',
      },
    },
  ],
  boxes: [
    {
      x: 24,
      y: 104,
      w: 120,
      h: 56,
      name: { ko: '브라우저', en: 'Browser' },
      lines: { ko: ['JSP 화면'], en: ['JSP pages'] },
    },
    {
      x: 192,
      y: 92,
      w: 184,
      h: 52,
      name: { ko: '결제 · 환불 · 검색', en: 'Payments · search' },
      lines: { ko: ['컨트롤러 → 서비스 → 매퍼'], en: ['Controller → service → mapper'] },
    },
    {
      x: 392,
      y: 92,
      w: 176,
      h: 52,
      name: { ko: '챗봇', en: 'Chatbot' },
      lines: { ko: ['LLM 응답을 SSE로 전달'], en: ['Streams LLM replies (SSE)'] },
    },
    {
      x: 192,
      y: 152,
      w: 184,
      h: 52,
      name: { ko: '로그인 · 가입 봇 방지', en: 'Bot protection' },
      lines: { ko: ['Turnstile 서버 검증'], en: ['Turnstile, server side'] },
    },
    {
      x: 392,
      y: 152,
      w: 176,
      h: 52,
      name: { ko: '회원 · 시설 · 커뮤니티', en: 'Members · gyms · board' },
      lines: { ko: ['가입 · 상세 · 게시판 · 관리자'], en: ['Sign-up · details · admin'] },
    },
    { x: 616, y: 104, w: 120, h: 56, name: 'MySQL', lines: { ko: ['MyBatis 매퍼'], en: ['MyBatis mappers'] } },
    {
      x: 24,
      y: 268,
      w: 160,
      h: 56,
      name: { ko: '토스페이먼츠', en: 'Toss Payments' },
      lines: { ko: ['결제창 SDK (테스트)'], en: ['Payment SDK (test)'] },
    },
    {
      x: 208,
      y: 268,
      w: 160,
      h: 56,
      name: { ko: '카카오맵', en: 'Kakao Maps' },
      lines: { ko: ['지도 JS SDK'], en: ['Map JS SDK'] },
    },
    {
      x: 392,
      y: 268,
      w: 160,
      h: 56,
      name: 'Cloudflare Turnstile',
      lines: { ko: ['위젯 · 서버 검증 API'], en: ['Widget · verify API'] },
    },
    {
      x: 576,
      y: 268,
      w: 160,
      h: 56,
      name: { ko: 'OpenRouter · 메일', en: 'OpenRouter · email' },
      lines: { ko: ['챗봇 LLM · 가입 인증 SMTP'], en: ['Chatbot LLM · SMTP'] },
    },
    { x: 24, y: 368, w: 150, h: 40, name: { ko: 'main에 push', en: 'Push to main' } },
    { x: 200, y: 368, w: 200, h: 40, name: { ko: '빌드 (JDK 17 · Gradle)', en: 'Build (JDK 17 · Gradle)' } },
    { x: 426, y: 368, w: 190, h: 40, name: { ko: 'Release에 JAR 등록', en: 'JAR added to Release' } },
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
    { x: 94, y: 236, text: { ko: '브라우저 SDK', en: 'Browser SDKs' } },
    { x: 482, y: 236, text: { ko: '서버 외부 연동', en: 'Called by the server' } },
    {
      x: 24,
      y: 356,
      text: {
        ko: '초기 빌드 자동화 · GitHub Actions (현재는 Docker WAR 배포)',
        en: 'First build automation · GitHub Actions (now a WAR in Docker)',
      },
      bold: true,
    },
  ],
};

export const timetableArch: DiagramData = {
  id: 'timetable-arch',
  label: { ko: '수원대 스마트 시간표 시스템 구조', en: 'Suwon Smart Timetable system architecture' },
  viewBox: '0 48 760 360',
  containers: [
    {
      x: 358,
      y: 60,
      w: 378,
      h: 96,
      name: { ko: '학교 팀 서버 (대회 당시 · 현재 홈서버 Docker)', en: 'Campus team server (now Docker at home)' },
    },
  ],
  boxes: [
    {
      x: 24,
      y: 72,
      w: 154,
      h: 72,
      name: { ko: '브라우저', en: 'Browser' },
      lines: {
        ko: ['단일 HTML · 브라우저 OCR', 'GitHub · CF Pages'],
        en: ['One HTML file · OCR', 'GitHub · CF Pages'],
      },
    },
    {
      x: 204,
      y: 80,
      w: 130,
      h: 56,
      name: 'Cloudflare Tunnel',
      lines: { ko: ['HTTPS 터널 공개'], en: ['Public over HTTPS'] },
    },
    { x: 374, y: 92, w: 196, h: 52, name: 'FastAPI · cloudflared', lines: ['REST API · SQLAlchemy'] },
    {
      x: 592,
      y: 92,
      w: 128,
      h: 52,
      name: 'MariaDB · MySQL',
      lines: { ko: ['강좌 스키마 재설계'], en: ['New course schema'] },
    },
    {
      x: 24,
      y: 212,
      w: 196,
      h: 56,
      name: { ko: 'JSON 시드', en: 'JSON seed data' },
      lines: { ko: ['강좌 · 건물 · 도보 · 졸업요건 · 학과'], en: ['Courses · buildings · rules'] },
    },
    {
      x: 252,
      y: 212,
      w: 170,
      h: 56,
      name: { ko: '시드 스크립트', en: 'Seed script' },
      lines: { ko: ['개설강좌 · 분반 적재'], en: ['Loads course sections'] },
    },
    {
      x: 566,
      y: 212,
      w: 170,
      h: 56,
      name: { ko: 'Alembic 마이그레이션', en: 'Alembic migrations' },
      lines: { ko: ['스키마 버전 관리'], en: ['Schema versions'] },
    },
    { x: 24, y: 336, w: 128, h: 40, name: { ko: 'DB · 계정 준비', en: 'DB · account' } },
    { x: 170, y: 336, w: 128, h: 40, name: { ko: '마이그레이션', en: 'Migrate' } },
    { x: 316, y: 336, w: 128, h: 40, name: { ko: '시드 적재', en: 'Load seed data' } },
    { x: 462, y: 336, w: 128, h: 40, name: { ko: '서버 실행 · 확인', en: 'Start · check' } },
    { x: 608, y: 336, w: 128, h: 40, name: { ko: '터널 실행', en: 'Open tunnel' } },
  ],
  arrows: [
    'M178 114H204',
    'M334 114H374',
    'M570 118H592',
    'M220 240H252',
    'M184 212V182H450V144',
    'M337 212V196H640V144',
    'M690 212V144',
    'M152 356H170',
    'M298 356H316',
    'M444 356H462',
    'M590 356H608',
  ],
  labels: [
    { x: 180, y: 174, text: { ko: '학과 목록 정적 파일 조회', en: 'Department list, read as a static file' } },
    { x: 24, y: 324, text: { ko: '팀 서버 배포 스크립트', en: 'Team server deployment script' }, bold: true },
    { x: 380, y: 394, anchor: 'middle', text: { ko: '강좌가 비어 있을 때만', en: 'If no courses yet' } },
    { x: 526, y: 394, anchor: 'middle', text: { ko: '/docs 응답 확인', en: 'Checks /docs' } },
    { x: 672, y: 394, anchor: 'middle', text: { ko: '바뀐 주소를 파일에 기록', en: 'Saves the new address' } },
  ],
};

export const suwonArch: DiagramData = {
  id: 'suwon-ai-arch',
  label: { ko: '지능형SW융합대학 소개 웹사이트 구조', en: 'College website architecture' },
  viewBox: '0 48 760 326',
  containers: [
    {
      x: 20,
      y: 60,
      w: 272,
      h: 276,
      name: { ko: '브라우저 · React SPA (CF Pages)', en: 'Browser · React SPA (CF Pages)' },
    },
    {
      x: 460,
      y: 60,
      w: 280,
      h: 216,
      name: { ko: 'Spring Boot 3 서버 (홈서버 Docker)', en: 'Spring Boot 3 (home server Docker)' },
    },
  ],
  boxes: [
    {
      x: 36,
      y: 92,
      w: 240,
      h: 52,
      name: { ko: '캠퍼스 길찾기', en: 'Campus route finder' },
      lines: { ko: ['지도에서 건물 두 곳 선택'], en: ['Pick two buildings on the map'] },
    },
    {
      x: 36,
      y: 152,
      w: 240,
      h: 52,
      name: { ko: '딸깍 배틀', en: 'Click Battle' },
      lines: { ko: ['학부 대항 실시간 클릭 게임'], en: ['Live click game between divisions'] },
    },
    {
      x: 36,
      y: 212,
      w: 240,
      h: 52,
      name: { ko: '챗봇', en: 'Chatbot' },
      lines: { ko: ['화면 · SSE 수신 · 재시도'], en: ['Chat window · SSE · retry'] },
    },
    {
      x: 36,
      y: 272,
      w: 240,
      h: 52,
      name: { ko: '졸업요건 · 학과 안내', en: 'Graduation check · departments' },
      lines: { ko: ['브라우저에서 바로 계산'], en: ['Calculated in the browser'] },
    },
    {
      x: 474,
      y: 92,
      w: 242,
      h: 52,
      name: { ko: '도보 시간 조회', en: 'Walking time lookup' },
      lines: { ko: ['메모리 내 건물 시간표 (25곳)'], en: ['In-memory table of 25 buildings'] },
    },
    {
      x: 474,
      y: 152,
      w: 242,
      h: 52,
      name: { ko: '클릭 집계 · 실시간 전파', en: 'Click counts · live updates' },
      lines: { ko: ['세션별 제한 · DB 점수 바로 증가'], en: ['Limit per session · saved in the DB'] },
    },
    {
      x: 474,
      y: 212,
      w: 242,
      h: 52,
      name: { ko: 'LLM 연결', en: 'LLM connection' },
      lines: { ko: ['OpenRouter · SSE 스트리밍'], en: ['OpenRouter · SSE streaming'] },
    },
    { x: 460, y: 304, w: 132, h: 56, name: 'OpenRouter', lines: { ko: ['외부 LLM API'], en: ['External LLM API'] } },
    {
      x: 608,
      y: 304,
      w: 132,
      h: 56,
      name: 'MySQL',
      lines: { ko: ['클릭 점수 저장 (JPA)'], en: ['Click scores (JPA)'] },
    },
  ],
  arrows: [
    'M276 118H474',
    'M276 170H474',
    'M474 186H276',
    'M276 230H474',
    'M474 246H276',
    'M526 264V304',
    'M716 178H728V290H674V304',
  ],
  labels: [
    { x: 376, y: 110, anchor: 'middle', text: 'REST (GET)' },
    { x: 376, y: 162, anchor: 'middle', text: { ko: '조회(REST) · 클릭(STOMP)', en: 'Load (REST) · click (STOMP)' } },
    { x: 376, y: 201, anchor: 'middle', text: { ko: '점수 실시간 전파 (STOMP)', en: 'Live scores (STOMP)' } },
    { x: 376, y: 223, anchor: 'middle', text: { ko: '질문 (POST)', en: 'Question (POST)' } },
    { x: 376, y: 261, anchor: 'middle', text: { ko: '답변 스트리밍 (SSE)', en: 'Streamed answer (SSE)' } },
  ],
};

export const washcallArch: DiagramData = {
  id: 'washcall-arch',
  label: { ko: 'WashCall 시스템 구조', en: 'WashCall system architecture' },
  viewBox: '0 48 760 392',
  containers: [
    { x: 24, y: 180, w: 160, h: 216, name: { ko: '모바일 웹 (PWA)', en: 'Mobile web (PWA)' } },
    { x: 256, y: 60, w: 280, h: 336, name: { ko: 'FastAPI 서버', en: 'FastAPI server' } },
  ],
  boxes: [
    {
      x: 24,
      y: 82,
      w: 160,
      h: 72,
      name: { ko: '세탁기 + 진동 센서', en: 'Machine + sensor' },
      lines: {
        ko: ['진동 측정 · 상태 판별', '상태가 바뀌면 서버로 전송'],
        en: ['Reads the vibration', 'Sends status changes'],
      },
    },
    {
      x: 36,
      y: 212,
      w: 136,
      h: 72,
      name: { ko: '화면', en: 'Screens' },
      lines: { ko: ['실시간 현황 · 알림 신청', '혼잡도 그래프'], en: ['Live status · alerts', 'Congestion chart'] },
    },
    {
      x: 36,
      y: 300,
      w: 136,
      h: 72,
      name: { ko: '서비스 워커', en: 'Service worker' },
      lines: { ko: ['백그라운드에서', '알림 표시'], en: ['Shows alerts in', 'the background'] },
    },
    {
      x: 272,
      y: 92,
      w: 248,
      h: 52,
      name: { ko: '센서 수신 API', en: 'Sensor API' },
      lines: { ko: ['상태 전환 처리 · 혼잡도 집계'], en: ['Status changes · congestion counts'] },
    },
    {
      x: 272,
      y: 152,
      w: 248,
      h: 52,
      name: { ko: '사용자 API', en: 'User API' },
      lines: { ko: ['첫 화면 · 알림 신청 · 통계'], en: ['Home data · alerts · statistics'] },
    },
    {
      x: 272,
      y: 212,
      w: 248,
      h: 52,
      name: { ko: 'WebSocket 관리자', en: 'WebSocket manager' },
      lines: { ko: ['상태 · 예상/진행 시간 전송'], en: ['Status · estimated/elapsed time'] },
    },
    {
      x: 272,
      y: 272,
      w: 248,
      h: 52,
      name: { ko: 'AI 추천 · 날씨 갱신', en: 'AI tips · weather' },
      lines: { ko: ['상태가 바뀔 때 미리 받아 저장'], en: ['Fetched when a status changes'] },
    },
    {
      x: 272,
      y: 332,
      w: 248,
      h: 52,
      name: { ko: '푸시 알림', en: 'Push notifications' },
      lines: { ko: ['받을 사람 선정 · 실패 시 재전송'], en: ['Picks recipients · retries failures'] },
    },
    {
      x: 608,
      y: 122,
      w: 128,
      h: 72,
      name: 'MySQL',
      lines: { ko: ['기기 상태 · 구독', '혼잡도 · 캐시'], en: ['Status · alerts', 'Congestion · cache'] },
    },
    {
      x: 608,
      y: 270,
      w: 128,
      h: 56,
      name: { ko: '기상청 · LLM', en: 'Weather · LLM' },
      lines: { ko: ['예보 · 추천 문구'], en: ['Forecast · tips'] },
    },
    { x: 608, y: 330, w: 128, h: 56, name: 'FCM', lines: { ko: ['Firebase 푸시'], en: ['Firebase push'] } },
  ],
  arrows: [
    'M184 118H272',
    'M172 226H220V178H272',
    'M272 246H172',
    'M536 158H608',
    'M520 298H608',
    'M520 358H608',
    'M672 386V414H104V372',
  ],
  labels: [
    { x: 222, y: 110, anchor: 'middle', text: '/update' },
    { x: 222, y: 170, anchor: 'middle', text: 'REST' },
    { x: 222, y: 262, anchor: 'middle', text: 'WebSocket' },
    { x: 564, y: 290, anchor: 'middle', text: { ko: '외부 호출', en: 'API calls' } },
    { x: 388, y: 430, anchor: 'middle', text: { ko: '푸시 전달', en: 'Push delivery' } },
  ],
};

export const deepfakeArch: DiagramData = {
  id: 'deepfake-voice-arch',
  label: {
    ko: 'DeepFake-Voice 구조. 연구 파이프라인과 웹 데모',
    en: 'DeepFake-Voice architecture: research pipeline and web demo',
  },
  viewBox: '0 44 760 344',
  containers: [
    {
      x: 266,
      y: 262,
      w: 470,
      h: 112,
      name: { ko: '홈서버 Docker · FastAPI 단일 컨테이너', en: 'Home server Docker · single FastAPI container' },
    },
  ],
  boxes: [
    {
      x: 24,
      y: 74,
      w: 128,
      h: 72,
      name: { ko: '수집', en: 'Collect' },
      lines: { ko: ['공개 데이터셋 5종', '+ MUSAN 잡음'], en: ['Five public datasets', '+ MUSAN noise'] },
    },
    {
      x: 170,
      y: 74,
      w: 128,
      h: 72,
      name: { ko: '전처리', en: 'Preprocess' },
      lines: { ko: ['16kHz 변환', '품질 검사'], en: ['Convert to 16 kHz', 'Quality check'] },
    },
    {
      x: 316,
      y: 74,
      w: 128,
      h: 72,
      name: { ko: '분할', en: 'Split' },
      lines: { ko: ['학습 조합 4개', '평가셋 3개'], en: ['Four training mixes', 'Three test sets'] },
    },
    {
      x: 462,
      y: 74,
      w: 128,
      h: 72,
      name: { ko: '학습', en: 'Train' },
      lines: { ko: ['모델 4종', '조합 · 증강 · 입력 길이'], en: ['Four models', 'Mix · noise · length'] },
    },
    {
      x: 608,
      y: 74,
      w: 128,
      h: 72,
      name: { ko: '평가 · 분석', en: 'Evaluate' },
      lines: { ko: ['EER · AUC 등 지표', '표 · 그래프 생성'], en: ['EER, AUC and more', 'Tables and charts'] },
    },
    {
      x: 262,
      y: 176,
      w: 236,
      h: 56,
      name: { ko: '분할 검증', en: 'Split check' },
      lines: { ko: ['학습 · 검증 · 평가셋 중복 검사'], en: ['Finds overlap between the sets'] },
    },
    { x: 608, y: 176, w: 128, h: 56, name: { ko: '모델 체크포인트', en: 'Checkpoints' }, lines: ['*_best.pt'] },
    {
      x: 24,
      y: 292,
      w: 172,
      h: 68,
      name: { ko: '브라우저', en: 'Browser' },
      lines: {
        ko: ['파일 업로드 · 마이크 녹음', '실시간 스트리밍 감시'],
        en: ['File upload · recording', 'Live monitoring'],
      },
    },
    {
      x: 282,
      y: 292,
      w: 198,
      h: 68,
      name: { ko: 'FastAPI 요청 처리', en: 'FastAPI request handling' },
      lines: {
        ko: ['화면 제공 · 디코딩 · 16kHz 변환', '업로드 동시 분석 4건 제한'],
        en: ['Web pages · decode to 16 kHz', 'Up to four analyses at once'],
      },
    },
    {
      x: 512,
      y: 292,
      w: 208,
      h: 68,
      name: { ko: '추론 모듈', en: 'Inference module' },
      lines: {
        ko: ['모델 로드 · 합성 확률 계산', '업로드 4초 구간 · 실시간 2초 구간'],
        en: ['Loads models · scores audio', 'Uploads 4 s · live 2 s segments'],
      },
    },
  ],
  arrows: [
    'M152 110H170',
    'M298 110H316',
    'M444 110H462',
    'M590 110H608',
    'M380 146V176',
    'M526 146V204H608',
    'M196 316H282',
    'M282 336H196',
    'M480 326H512',
    'M672 232V292',
  ],
  labels: [
    {
      x: 24,
      y: 64,
      text: { ko: '연구 파이프라인 · Python 스크립트', en: 'Research pipeline · Python scripts' },
      bold: true,
    },
    { x: 24, y: 280, text: { ko: '웹 데모', en: 'Web demo' }, bold: true },
    { x: 235, y: 308, anchor: 'middle', text: 'REST · WS' },
    { x: 235, y: 352, anchor: 'middle', text: { ko: '판정 · 점수', en: 'Verdict, score' } },
    { x: 680, y: 251, text: { ko: '불러오기', en: 'Load' } },
  ],
};
