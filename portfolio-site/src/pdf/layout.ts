// 포트폴리오 PDF(A4)의 쪽 배치. 글과 그림은 사이트의 것을 그대로 쓰고, 여기서는 어디에 놓을지만 정한다.
// 구조 그림의 크기는 pdf.css 의 맨 아래에 있다. 고쳤으면 npm run pdf 로 PDF 를 다시 만든다. 쪽이 넘치면 알려 준다.

/**
 * 쪽에 놓는 것.
 * - head: 제목, 요약, 사용 기술, 핵심 정보, 링크
 * - overview, role, features: 본문의 프로젝트 소개, 담당 역할(작업 범위), 주요 기능
 * - screens: 아래 screens 에서 고른 화면
 * - arch0, arch1 …: 구조 구역의 그림과 설명. 숫자는 본문에 나오는 순서다.
 *   뒤에 + 를 붙이면 그림을 쪽 너비로 키우고 설명을 아래에 놓는다. 붙이지 않으면 설명이 그림 옆에 온다.
 * - cases: 사례 전부
 * - closing: 회고(한계)
 */
export type Part =
  | 'head'
  | 'overview'
  | 'role'
  | 'features'
  | 'screens'
  | `arch${number}`
  | `arch${number}+`
  | 'cases'
  | 'closing';

/** 프로젝트마다 놓는 순서. 안쪽 배열 하나가 한 쪽이다. */
export const sheets: Record<string, Part[][]> = {
  donggurami: [
    ['head', 'overview', 'role', 'screens'],
    ['features', 'arch0', 'arch1+', 'arch2'],
    ['cases', 'closing'],
  ],
  'hwaseong-dashboard': [
    ['head', 'overview', 'role', 'screens'],
    ['features', 'arch0+', 'cases', 'closing'],
  ],
  'privacy-lens': [
    ['head', 'overview', 'role', 'screens'],
    ['features', 'arch0', 'arch1'],
    ['cases', 'closing'],
  ],
  washcall: [
    ['head', 'overview', 'role'],
    ['screens', 'features', 'arch0+'],
    ['arch1+', 'cases'],
  ],
  timetable: [
    ['head', 'overview', 'role', 'screens', 'features'],
    ['arch0', 'arch1', 'cases', 'closing'],
  ],
  'suwon-ai': [
    ['head', 'overview', 'role', 'screens', 'features'],
    ['arch0+', 'arch1', 'cases'],
  ],
  easygym: [
    ['head', 'overview', 'role', 'screens', 'features'],
    ['arch0', 'arch1', 'cases', 'closing'],
  ],
  'deepfake-voice': [
    ['head', 'overview', 'role', 'features'],
    ['screens', 'arch0+', 'cases', 'closing'],
  ],
};

/** 프로젝트마다 PDF 에 넣는 화면. shots.ts 의 첫 번째 묶음에서 제목으로 고른다. */
export const screens: Record<string, string[]> = {
  donggurami: ['동아리 목록', '동아리 소개', '모집 글', '지원하기', '로그인', '학교 메일 인증', '기존 동아리원 가입'],
  'hwaseong-dashboard': ['대시보드 첫 화면', '버스 부족도 지도', '수요·공급 4분면', 'AI 검토 보고서'],
  'privacy-lens': ['위험 확인', '가림 결과', '신분증이 찍힌 사진', '모니터와 서류가 찍힌 사진'],
  washcall: ['실시간 현황', '코스 선택', '완료 알림 등록', '알림 받기', '빈자리 알림', '시간대별 혼잡도', '설치 안내(iOS)'],
  timetable: ['조건 설정', '추천 결과 비교', '추천 시간표', '졸업요건 현황'],
  'suwon-ai': ['졸업요건 체크', '경로 표시', '딸깍 배틀', '챗봇'],
  easygym: ['지역 검색', '회원권 구매', '결제창', '환불 완료'],
  'deepfake-voice': ['판정 결과', '구간별 분석', '모델 6종 비교', '실시간 감시'],
};
