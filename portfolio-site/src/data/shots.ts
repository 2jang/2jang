// 프로젝트별 화면 캡처 목록. 슬라이더(Slider.astro)와 사진 가져오기 스크립트(scripts/import-images.mjs)가 함께 쓴다.
// file 은 원본 사진 폴더 기준 경로(확장자 없음)다. 원본 파일 이름이 한글이면 id 로 영문 이름을 정한다.
import type { Text } from '../i18n';

export type Device = 'pc' | 'mobile';

export interface Shot {
  file: string;
  /** 사이트에 저장할 파일 이름. 없으면 원본 파일 이름을 쓴다. */
  id?: string;
  /** 슬라이더에서 사진 아래에 보이는 짧은 제목 */
  title: Text;
  /** 사진을 눌러 크게 봤을 때 아래에 보이는 설명 */
  desc: Text;
}

export interface ShotTab {
  label: Text;
  device: Device;
  shots: Shot[];
}

export interface ExtraImage {
  file: string;
  id: string;
  device: Device;
}

export interface ShotSet {
  tabs: ShotTab[];
  /** 슬라이더 밖에서 따로 쓰는 그림(프로젝트 소개 그림) */
  extras?: ExtraImage[];
  /** 슬라이더 아래에 적는 촬영 조건 */
  note?: Text;
}

function baseName(file: string): string {
  return file.slice(file.lastIndexOf('/') + 1);
}

/** public/images 기준 경로. 예: 'washcall/mobile/04-realtime-status.webp' */
export function shotPath(key: string, device: Device, shot: Pick<Shot, 'file' | 'id'>): string {
  return `${key}/${device}/${shot.id ?? baseName(shot.file)}.webp`;
}

export function extraPath(key: string, extra: ExtraImage): string {
  return `${key}/${extra.id}.webp`;
}

const HW = 'hwaseong-dashboard';
const USW = 'USW-Circle-Link-Server';
const PL = 'privacy-lens';
const WCW = 'WashCall-Web';
const WCS = 'WashCall-Server';
const DF = 'DeepFake-Voice';
const EG = 'easyGym';
const TT = 'timetable-backend';
const SW = 'sw-hackathon-react';

export const shotSets: Record<string, ShotSet> = {
  'hwaseong-dashboard': {
    note: {
      ko: '2026년 11월에 촬영한 화면입니다. 지표는 2026년 8월 25일에 만든 데이터 기준입니다.',
      en: 'Captured in November 2026. The metrics are based on data generated on August 25, 2026.',
    },
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${HW}/pc/01-dashboard`,
            title: { ko: '대시보드 첫 화면', en: 'Dashboard home' },
            desc: {
              ko: '시간대별 핵심 지표와 격자 지도, 노선 조정 우선순위 Top 10을 한 화면에서 봅니다.',
              en: 'Key metrics by time of day, the grid map and the top 10 priorities for route changes, all on one screen.',
            },
          },
          {
            file: `${HW}/pc/05-map-layer-shortage`,
            title: { ko: '버스 부족도 지도', en: 'Bus shortage map' },
            desc: {
              ko: '화성시를 1km 격자 786칸으로 나누고 버스가 부족한 정도를 색으로 표시합니다. 붉을수록 부족한 곳입니다.',
              en: 'Hwaseong is divided into 786 one-kilometer cells, colored by how short of buses each one is. The redder the cell, the bigger the shortage.',
            },
          },
          {
            file: `${HW}/pc/06-map-layer-demand`,
            title: { ko: '수요 레이어', en: 'Demand layer' },
            desc: {
              ko: '지도 레이어를 부족도, 수요, 공급, 유동인구 중에서 바꿔 볼 수 있습니다.',
              en: 'The map can show shortage, demand, supply or foot traffic.',
            },
          },
          {
            file: `${HW}/pc/09-cell-zoom-kakao`,
            title: { ko: '격자 확대', en: 'Zooming into a cell' },
            desc: {
              ko: '격자를 누르면 확대되면서 카카오 지도 배경이 함께 표시됩니다.',
              en: 'Selecting a cell zooms in and shows the Kakao map behind it.',
            },
          },
          {
            file: `${HW}/pc/11-map-all-routes`,
            title: { ko: '노선과 정류장', en: 'Routes and stops' },
            desc: {
              ko: '버스 노선과 정류장을 지도 위에 함께 표시합니다.',
              en: 'Bus routes and stops drawn on the map.',
            },
          },
          {
            file: `${HW}/pc/14-demand-supply-quadrant`,
            title: { ko: '수요·공급 4분면', en: 'Supply and demand quadrants' },
            desc: {
              ko: '격자를 수요와 공급 기준으로 네 구역에 나눠 보여 줍니다.',
              en: 'Cells sorted into four groups by demand and supply.',
            },
          },
          {
            file: `${HW}/pc/15-stop-profile`,
            title: { ko: '정류장 시간대별 승하차', en: 'Boardings by hour' },
            desc: {
              ko: '선택한 격자에서 가장 가까운 정류장의 시간대별 승차·하차 인원입니다.',
              en: 'How many people get on and off each hour at the stop nearest to the selected cell.',
            },
          },
          {
            file: `${HW}/pc/22-assistant-panel`,
            title: { ko: 'AI 도우미', en: 'AI assistant' },
            desc: {
              ko: '지표와 사용법을 묻거나 "심야로 바꿔 줘"처럼 채팅으로 화면을 조작합니다. 실시간 답변 스트리밍(SSE)과 채팅 명령으로 화면 설정을 바꾸는 기능을 맡았습니다.',
              en: 'Ask about the metrics or how to use the dashboard, or control it by chat, for example "switch to late night". I built the streaming answers (SSE) and the chat commands that change the screen settings.',
            },
          },
          {
            file: `${HW}/pc/24-simulation`,
            title: { ko: '정책 시뮬레이션', en: 'Policy simulation' },
            desc: {
              ko: '정류장 신설, 똑버스, 노선 증편 중 하나를 골라 지도에 직접 놓아 봅니다.',
              en: 'Pick a new stop, an on-demand bus (Ttokbus) or extra service on a route, and place it on the map.',
            },
          },
          {
            file: `${HW}/pc/26-manual-placement-kpi`,
            title: { ko: '배치 후 지표 변화', en: 'Metrics after placement' },
            desc: {
              ko: '대책을 놓으면 줄어드는 사각지대 수와 예상 이용객, 사업비를 바로 계산해 보여 줍니다.',
              en: 'As soon as a measure is placed, it shows how many underserved areas are removed, the expected riders and the cost.',
            },
          },
          {
            file: `${HW}/pc/29-recommendation-map`,
            title: { ko: '추천 배치안', en: 'Suggested placements' },
            desc: {
              ko: '정한 예산 안에서 효과가 큰 지점을 골라 지도에 추천해 줍니다.',
              en: 'Suggests the most effective spots on the map within a set budget.',
            },
          },
          {
            file: `${HW}/pc/34-scenario-compare`,
            title: { ko: '시나리오 비교', en: 'Comparing scenarios' },
            desc: {
              ko: '저장한 배치안 두 개를 사업비와 줄어든 사각지대 수로 비교합니다.',
              en: 'Compares two saved plans by cost and by the number of underserved areas they remove.',
            },
          },
          {
            file: `${HW}/pc/43-report-draft`,
            title: { ko: 'AI 검토 보고서', en: 'AI review report' },
            desc: {
              ko: '현재 분석과 시나리오로 공문 서식의 보고서 초안을 만듭니다. 원본과 다른 수치는 경고로 표시합니다.',
              en: 'Drafts a report in the official document format from the current analysis and scenario. Numbers that differ from the source data are flagged.',
            },
          },
          {
            file: `${HW}/pc/47-admin`,
            title: { ko: '관리자 콘솔', en: 'Admin console' },
            desc: {
              ko: '가중치와 판정 기준값을 조정하고 CSV 데이터를 다시 계산하는 화면입니다. 화면과 API를 모두 개발했습니다.',
              en: 'For adjusting weights and thresholds and recalculating CSV data. I built both the screen and the API.',
            },
          },
          {
            file: `${HW}/pc/50-admin-confirm`,
            title: { ko: '적용 전 확인', en: 'Confirming a change' },
            desc: {
              ko: '값을 바꾸기 전에 이전 값과 새 값을 확인하고, 바꾼 내용은 이력으로 남깁니다.',
              en: 'Shows the old and new values before a change is applied, and keeps a history of changes.',
            },
          },
          {
            file: `${HW}/pc/46-archive-mode`,
            title: { ko: '오프라인 조회 모드', en: 'Offline mode' },
            desc: {
              ko: '서버가 꺼져 있어도 미리 저장해 둔 데이터로 화면을 둘러볼 수 있는 모드입니다. 대회가 끝난 뒤 팀원이 추가했습니다.',
              en: 'Lets you browse with saved data even when the server is down. A teammate added it after the competition.',
            },
          },
        ],
      },
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${HW}/mobile/01-dashboard`,
            title: { ko: '대시보드 첫 화면', en: 'Dashboard home' },
            desc: { ko: '휴대폰 폭에서 본 대시보드 첫 화면입니다.', en: 'The dashboard home at phone width.' },
          },
          {
            file: `${HW}/mobile/05-map-layer-shortage`,
            title: { ko: '버스 부족도 지도', en: 'Bus shortage map' },
            desc: { ko: '격자 지도를 휴대폰 폭에 맞춰 보여 줍니다.', en: 'The grid map fitted to phone width.' },
          },
          {
            file: `${HW}/mobile/09-cell-zoom-kakao`,
            title: { ko: '격자 확대', en: 'Zooming into a cell' },
            desc: {
              ko: '격자를 확대하면 카카오 지도 배경이 겹쳐 보입니다.',
              en: 'Zooming into a cell shows the Kakao map behind it.',
            },
          },
          {
            file: `${HW}/mobile/22-assistant-panel`,
            title: { ko: 'AI 도우미', en: 'AI assistant' },
            desc: { ko: '휴대폰에서 연 AI 도우미 패널입니다.', en: 'The AI assistant panel on a phone.' },
          },
          {
            file: `${HW}/mobile/24-simulation`,
            title: { ko: '정책 시뮬레이션', en: 'Policy simulation' },
            desc: { ko: '휴대폰에서 본 시뮬레이션 화면입니다.', en: 'The simulation screen on a phone.' },
          },
          {
            file: `${HW}/mobile/47-admin`,
            title: { ko: '관리자 콘솔', en: 'Admin console' },
            desc: { ko: '휴대폰에서 본 관리자 콘솔입니다.', en: 'The admin console on a phone.' },
          },
        ],
      },
    ],
  },

  donggurami: {
    note: {
      ko: '실제 운영 사이트에서 촬영한 화면이며(이름·연락처 마스킹 처리), 프론트엔드는 팀원이 개발했습니다.',
      en: 'Captured on the live site, with names and contact details masked. Teammates built the frontend.',
    },
    tabs: [
      {
        label: { ko: '학생용 화면', en: 'Student app' },
        device: 'mobile',
        shots: [
          {
            file: `${USW}/mobile/app-01_메인_동아리목록_1`,
            id: 'app-01-list',
            title: { ko: '동아리 목록', en: 'Club list' },
            desc: { ko: '분과별로 중앙동아리를 보여 줍니다.', en: 'Official clubs, grouped by field.' },
          },
          {
            file: `${USW}/mobile/app-02_메인_모집중탭`,
            id: 'app-02-recruiting',
            title: { ko: '모집 중', en: 'Now recruiting' },
            desc: { ko: '지금 모집 중인 동아리만 모아 봅니다.', en: 'Shows only the clubs that are recruiting now.' },
          },
          {
            file: `${USW}/mobile/app-03_메인_관심카테고리필터`,
            id: 'app-03-filter',
            title: { ko: '관심 카테고리', en: 'Interests' },
            desc: {
              ko: '관심 카테고리를 최대 3개 골라 맞는 동아리를 찾습니다.',
              en: 'Pick up to three interests to find matching clubs.',
            },
          },
          {
            file: `${USW}/mobile/app-05_동아리상세_소개글_1`,
            id: 'app-05-intro',
            title: { ko: '동아리 소개', en: 'About a club' },
            desc: {
              ko: '소개 글과 활동 사진, 회장 이름을 봅니다. 회장 이름은 가렸습니다.',
              en: "The club's introduction, activity photos and president. The president's name is masked here.",
            },
          },
          {
            file: `${USW}/mobile/app-06_동아리상세_모집글`,
            id: 'app-06-recruit',
            title: { ko: '모집 글', en: 'Recruitment post' },
            desc: { ko: '동아리가 올린 모집 글을 봅니다.', en: 'The recruitment post written by the club.' },
          },
          {
            file: `${USW}/mobile/app-07_동아리상세_지원하기_로그인안내`,
            id: 'app-07-apply',
            title: { ko: '지원하기', en: 'Applying' },
            desc: {
              ko: '로그인하지 않고 지원하기를 누르면 로그인 안내가 나옵니다.',
              en: 'Applying without signing in brings up a sign-in prompt.',
            },
          },
          {
            file: `${USW}/mobile/app-08_공지사항_목록`,
            id: 'app-08-notices',
            title: { ko: '공지사항', en: 'Notices' },
            desc: { ko: '동아리연합회가 올린 공지 목록입니다.', en: 'Notices posted by the club union.' },
          },
          {
            file: `${USW}/mobile/app-10_로그인`,
            id: 'app-10-login',
            title: { ko: '로그인', en: 'Sign-in' },
            desc: {
              ko: '학생 로그인 화면입니다. 로그인 시도는 5분에 5회로 제한합니다.',
              en: 'Sign-in for students. Attempts are limited to five in five minutes.',
            },
          },
          {
            file: `${USW}/mobile/app-15_신규회원가입_이메일인증`,
            id: 'app-15-email',
            title: { ko: '학교 메일 인증', en: 'University email check' },
            desc: {
              ko: '신규 가입은 학교 포털 메일로 인증합니다.',
              en: 'New accounts are verified through a university email address.',
            },
          },
          {
            file: `${USW}/mobile/app-16_기존회원가입_소속동아리선택`,
            id: 'app-16-existing',
            title: { ko: '기존 동아리원 가입', en: 'Sign-up for current members' },
            desc: {
              ko: '이미 동아리에 속한 학생은 소속 동아리를 골라 가입을 요청하고, 회장이 승인합니다.',
              en: 'Students who already belong to a club select it and ask to join, and the president approves.',
            },
          },
        ],
      },
      {
        label: { ko: '회장·연합회용 관리 웹', en: 'Club admin site' },
        device: 'pc',
        shots: [
          {
            file: `${USW}/pc/admin-01_랜딩_1_히어로`,
            id: 'admin-01-landing',
            title: { ko: '관리 웹 첫 화면', en: 'Admin site home' },
            desc: {
              ko: '동아리 회장과 동아리연합회가 쓰는 관리 웹의 첫 화면입니다.',
              en: 'The home page of the admin site for club presidents and the club union.',
            },
          },
          {
            file: `${USW}/pc/admin-01_랜딩_2_기능소개`,
            id: 'admin-01-features',
            title: { ko: '기능 안내', en: 'Feature guide' },
            desc: {
              ko: '회장·연합회 관리 웹의 주요 기능을 안내하는 화면입니다.',
              en: 'Introduces the main features of the admin site.',
            },
          },
          {
            file: `${USW}/pc/admin-02_로그인`,
            id: 'admin-02-login',
            title: { ko: '회장·연합회 로그인', en: 'Admin sign-in' },
            desc: {
              ko: '동아리 회장과 동아리연합회 계정으로 로그인합니다.',
              en: 'Sign-in for club president and club union accounts.',
            },
          },
          {
            file: `${USW}/pc/admin-03_데모대시보드`,
            id: 'admin-03-dashboard',
            title: { ko: '회장 대시보드', en: 'President dashboard' },
            desc: {
              ko: '동아리 소개와 부원 명단을 관리하는 화면입니다. 데모용 가상 데이터라 실제 개인정보는 들어 있지 않습니다.',
              en: 'For managing the club introduction and member list. It uses made-up demo data, so no real personal data is shown.',
            },
          },
        ],
      },
    ],
  },

  'privacy-lens': {
    note: {
      ko: '사진 속 문서와 개인정보는 모두 가상 데이터입니다.',
      en: 'All documents and personal data in the photos are made up.',
    },
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${PL}/pc/01-home`,
            title: { ko: '첫 화면', en: 'Home' },
            desc: {
              ko: '사진을 올리거나 찍어서 검사를 시작합니다. 가상 샘플 사진 3장으로 바로 써 볼 수 있습니다.',
              en: 'Upload or take a photo to start. Three made-up sample photos let you try it right away.',
            },
          },
          {
            file: `${PL}/pc/03-targets`,
            title: { ko: '탐지 항목', en: 'What it looks for' },
            desc: {
              ko: '이름, 연락처, 주소, 주민등록번호, 카드번호, 운송장번호 등 찾는 항목을 안내합니다.',
              en: 'Lists what it finds: names, phone numbers, addresses, resident registration numbers, card numbers, tracking numbers and more.',
            },
          },
          {
            file: `${PL}/pc/08-scanning`,
            title: { ko: '분석 진행 표시', en: 'Analysis progress' },
            desc: {
              ko: '현재 진행 중인 분석 단계를 실시간(SSE)으로 보여 줍니다. 대기열과 진행 상태 전달 기능을 맡았습니다.',
              en: 'Shows the current analysis step live (SSE). I built the queue and the progress updates.',
            },
          },
          {
            file: `${PL}/pc/09-review-parcel`,
            title: { ko: '위험 확인', en: 'Reviewing risks' },
            desc: {
              ko: '찾은 위치를 사진 위에 번호로 표시하고, 항목마다 판정과 근거를 보여 줍니다.',
              en: 'Marks each finding with a number on the photo and shows the verdict and the reason for it.',
            },
          },
          {
            file: `${PL}/pc/10-protected-parcel`,
            title: { ko: '가림 결과', en: 'Masked result' },
            desc: {
              ko: '선택한 영역을 블러 처리하거나 검은색으로 마스킹합니다.',
              en: 'Blurs the selected areas or covers them in black.',
            },
          },
          {
            file: `${PL}/pc/11-compare-parcel`,
            title: { ko: '원본과 비교', en: 'Compared with the original' },
            desc: {
              ko: '가리기 전과 후를 슬라이더로 비교합니다.',
              en: 'A slider compares the photo before and after masking.',
            },
          },
          {
            file: `${PL}/pc/12-edit-mode`,
            title: { ko: '영역 직접 수정', en: 'Editing areas' },
            desc: {
              ko: '놓친 곳을 직접 추가하거나 영역을 옮기고 지웁니다.',
              en: 'Add areas that were missed, or move and delete them.',
            },
          },
          {
            file: `${PL}/pc/16-saved`,
            title: { ko: '저장', en: 'Saving' },
            desc: {
              ko: '메타데이터를 지운 사진을 내려받거나 공유합니다.',
              en: 'Download or share the photo with its metadata removed.',
            },
          },
          {
            file: `${PL}/pc/17-review-student`,
            title: { ko: '신분증이 찍힌 사진', en: 'Photo with an ID card' },
            desc: {
              ko: '카페 사진 구석에 찍힌 신분증에서 개인정보를 찾은 화면입니다.',
              en: 'Personal data found on an ID card in the corner of a café photo.',
            },
          },
          {
            file: `${PL}/pc/19-review-mixed`,
            title: { ko: '모니터와 서류가 찍힌 사진', en: 'Photo with a monitor and papers' },
            desc: {
              ko: '모니터 화면과 책상 위 서류에서 여러 항목을 함께 찾은 화면입니다.',
              en: 'Several items found at once on a monitor and on papers on the desk.',
            },
          },
          {
            file: `${PL}/pc/05-judge-model`,
            title: { ko: '판단 모델 선택', en: 'Choosing a judge model' },
            desc: {
              ko: '기본 로컬 규칙 외에 외부 AI 판정 모델을 골라 결과를 비교할 수 있습니다. 판정 모델 연동을 맡았습니다.',
              en: 'Besides the built-in rules, you can choose an external AI model to judge the findings and compare the results. I integrated these models.',
            },
          },
          {
            file: `${PL}/pc/07-engine-list`,
            title: { ko: '분석 엔진 관리', en: 'Managing analysis engines' },
            desc: {
              ko: '게이트웨이에 연결된 분석 엔진을 추가·제거하거나 우선순위를 바꿉니다. 게이트웨이와 관리 기능을 개발했습니다.',
              en: 'Add or remove the analysis engines connected to the gateway, or change their priority. I built the gateway and this management feature.',
            },
          },
          {
            file: `${PL}/pc/14-raw-ocr`,
            title: { ko: 'OCR 원문 보기', en: 'Raw OCR text' },
            desc: {
              ko: '개발 도구에서 OCR이 읽은 글자와 위치를 확인합니다.',
              en: 'A developer tool that shows the text the OCR read and where it was.',
            },
          },
          {
            file: `${PL}/pc/21-review-dark`,
            title: { ko: '다크 모드', en: 'Dark mode' },
            desc: { ko: '다크 모드에서 본 위험 확인 화면입니다.', en: 'Reviewing risks in dark mode.' },
          },
        ],
      },
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${PL}/mobile/01-home`,
            title: { ko: '첫 화면', en: 'Home' },
            desc: {
              ko: '휴대폰에서는 카메라로 바로 찍어 검사할 수 있습니다.',
              en: 'On a phone, you can take a photo and check it right away.',
            },
          },
          {
            file: `${PL}/mobile/08-scanning`,
            title: { ko: '분석 진행 표시', en: 'Analysis progress' },
            desc: {
              ko: '현재 처리 중인 분석 단계를 실시간으로 보여 줍니다.',
              en: 'Shows the current analysis step live.',
            },
          },
          {
            file: `${PL}/mobile/09-review-parcel`,
            title: { ko: '위험 확인', en: 'Reviewing risks' },
            desc: {
              ko: '찾은 위치를 사진 위에 번호로 표시합니다.',
              en: 'Marks each finding with a number on the photo.',
            },
          },
          {
            file: `${PL}/mobile/10-protected-parcel`,
            title: { ko: '가림 결과', en: 'Masked result' },
            desc: { ko: '고른 영역을 가린 결과입니다.', en: 'The photo with the chosen areas hidden.' },
          },
          {
            file: `${PL}/mobile/11-compare-parcel`,
            title: { ko: '원본과 비교', en: 'Compared with the original' },
            desc: {
              ko: '가리기 전과 후를 슬라이더로 비교합니다.',
              en: 'A slider compares the photo before and after masking.',
            },
          },
          {
            file: `${PL}/mobile/17-review-student`,
            title: { ko: '신분증이 찍힌 사진', en: 'Photo with an ID card' },
            desc: {
              ko: '카페 사진 구석에 찍힌 신분증에서 개인정보를 찾은 화면입니다.',
              en: 'Personal data found on an ID card in the corner of a café photo.',
            },
          },
          {
            file: `${PL}/mobile/16-saved`,
            title: { ko: '저장', en: 'Saving' },
            desc: { ko: '가린 사진을 내려받거나 공유합니다.', en: 'Download or share the masked photo.' },
          },
        ],
      },
    ],
  },

  washcall: {
    note: {
      ko: '서버 없이 예시 데이터로 동작하는 데모 모드에서 촬영한 화면이며, 혼잡도 그래프만 시범 운영 때 쌓인 실제 데이터입니다. 프론트엔드 디자인과 기본 화면은 팀원이 개발했습니다.',
      en: 'Captured in demo mode, which runs on sample data without a server. Only the congestion chart uses real data from the pilot. Teammates designed the frontend and built its basic screens.',
    },
    extras: [{ file: `${WCW}/pc/00-overview`, id: 'overview', device: 'pc' }],
    tabs: [
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${WCW}/mobile/04-realtime-status`,
            title: { ko: '실시간 현황', en: 'Live status' },
            desc: {
              ko: '세탁기별 상태와 총 예상 시간, 진행 시간을 보여 줍니다. 위쪽에는 한산한 시간을 알려 주는 AI 추천 문구가 나옵니다.',
              en: 'Shows the status, estimated total time and elapsed time of each machine. An AI tip at the top suggests quiet hours.',
            },
          },
          {
            file: `${WCW}/mobile/05-course-select`,
            title: { ko: '코스 선택', en: 'Choosing a cycle' },
            desc: {
              ko: '빈 세탁기에서 세탁 시작을 누르고 표준·강력 코스를 고릅니다.',
              en: 'Press start on a free machine and choose the standard or heavy cycle.',
            },
          },
          {
            file: `${WCW}/mobile/06-course-started-alert-on`,
            title: { ko: '완료 알림 등록', en: 'Alert when done' },
            desc: {
              ko: '코스를 고르면 완료 알림이 함께 등록되고, 카드가 "세탁 중"으로 바뀝니다.',
              en: 'Choosing a cycle also sets an alert for when it finishes, and the card changes to "washing".',
            },
          },
          {
            file: `${WCW}/mobile/07-notify-me-during-wash`,
            title: { ko: '알림 받기', en: 'Getting notified' },
            desc: {
              ko: '이미 사용 중인 세탁기에도 완료 알림을 신청할 수 있습니다.',
              en: 'You can also ask for an alert on a machine that is already running.',
            },
          },
          {
            file: `${WCW}/mobile/08-vacancy-alert-on`,
            title: { ko: '빈자리 알림', en: 'Vacancy alert' },
            desc: {
              ko: '모든 세탁기가 사용 중일 때 켜 두면 하나라도 끝났을 때 알려 줍니다.',
              en: 'Turn it on when every machine is busy, and you are notified as soon as one is done.',
            },
          },
          {
            file: `${WCW}/mobile/09-congestion-chart`,
            title: { ko: '시간대별 혼잡도', en: 'Congestion by hour' },
            desc: {
              ko: '요일을 골라 시간대별 평균 사용 대수를 봅니다.',
              en: 'Pick a day to see the average number of machines in use each hour.',
            },
          },
          {
            file: `${WCW}/mobile/13-pwa-install-ios`,
            title: { ko: '설치 안내(iOS)', en: 'Install guide (iOS)' },
            desc: {
              ko: 'iOS에서는 홈 화면에 앱으로 추가(PWA)해야 푸시 알림을 받을 수 있어 설치 순서를 안내합니다. 직접 구현한 화면입니다.',
              en: 'iOS delivers push notifications only to apps added to the home screen (PWA), so this page walks through the steps. I built this screen.',
            },
          },
          {
            file: `${WCW}/mobile/13-pwa-install-android`,
            title: { ko: '설치 안내(Android)', en: 'Install guide (Android)' },
            desc: { ko: 'Android에서는 앱 설치 버튼을 보여 줍니다.', en: 'On Android it shows an install button.' },
          },
          {
            file: `${WCW}/mobile/14-mock-mode-fallback`,
            title: { ko: '오프라인 데모 모드', en: 'Offline demo mode' },
            desc: {
              ko: '서버에 연결되지 않을 때도 화면을 둘러볼 수 있도록 예시 데이터를 보여 주는 모드입니다.',
              en: 'Shows sample data so you can look around even when the server cannot be reached.',
            },
          },
          {
            file: `${WCW}/mobile/10-survey`,
            title: { ko: '사용성 설문', en: 'Usability survey' },
            desc: { ko: '서비스 사용성 설문 화면입니다.', en: 'A survey on how easy the service is to use.' },
          },
          {
            file: `${WCW}/mobile/11-dark-mode-status`,
            title: { ko: '다크 모드', en: 'Dark mode' },
            desc: { ko: '다크 모드에서 본 실시간 현황 화면입니다.', en: 'Live status in dark mode.' },
          },
        ],
      },
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${WCW}/pc/04-realtime-status`,
            title: { ko: '실시간 현황', en: 'Live status' },
            desc: { ko: 'PC에서 본 실시간 현황입니다.', en: 'Live status on a desktop.' },
          },
          {
            file: `${WCW}/pc/05-course-select`,
            title: { ko: '코스 선택', en: 'Choosing a cycle' },
            desc: { ko: '세탁 시작을 누르면 코스 선택 창이 열립니다.', en: 'Pressing start opens the cycle picker.' },
          },
          {
            file: `${WCW}/pc/09-congestion-chart`,
            title: { ko: '시간대별 혼잡도', en: 'Congestion by hour' },
            desc: {
              ko: '요일별 9~21시 평균 사용 대수 그래프입니다.',
              en: 'The average number of machines in use from 9 a.m. to 9 p.m. on each day of the week.',
            },
          },
          {
            file: `${WCW}/pc/13-pwa-install-desktop`,
            title: { ko: '설치 안내(PC)', en: 'Install guide (desktop)' },
            desc: { ko: 'PC 브라우저용 설치 안내입니다.', en: 'The install guide for desktop browsers.' },
          },
        ],
      },
      {
        label: { ko: '서버 API 문서', en: 'API docs' },
        device: 'pc',
        shots: [
          {
            file: `${WCS}/pc/02-scalar-api-list`,
            title: { ko: 'API 목록', en: 'API list' },
            desc: {
              ko: '데모 서버의 OpenAPI 문서 화면입니다. 센서용 API와 학생·관리자용 API로 나뉩니다.',
              en: "The demo server's OpenAPI docs, split into sensor APIs and student and admin APIs.",
            },
          },
          {
            file: `${WCS}/pc/03-scalar-update-detail`,
            title: { ko: '센서 상태 수신 API', en: 'Sensor update API' },
            desc: {
              ko: '센서가 세탁기 상태를 보내는 POST /update의 요청 형식입니다.',
              en: 'The request format of POST /update, which sensors use to send the status of a machine.',
            },
          },
          {
            file: `${WCS}/pc/04-scalar-load-detail`,
            title: { ko: '메인 화면 API', en: 'Main screen API' },
            desc: {
              ko: '메인 화면에서 호출하는 POST /load의 응답 형식입니다. 로그인한 사용자만 호출할 수 있습니다.',
              en: 'The response format of POST /load, called by the main screen. Only signed-in users can call it.',
            },
          },
        ],
      },
    ],
  },

  'deepfake-voice': {
    note: {
      ko: '로컬에서 실행해 평가용 음성 파일로 촬영한 화면입니다. 화면에 보이는 EER 수치는 데이터 분할을 고치기 전 값이라 최종 성능이 아닙니다.',
      en: 'Captured locally with evaluation audio files. The EER values on screen date from before the data split was fixed, so they are not the final performance.',
    },
    extras: [{ file: `${DF}/pc/00-overview`, id: 'overview', device: 'pc' }],
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${DF}/pc/01-home`,
            title: { ko: '첫 화면', en: 'Home' },
            desc: {
              ko: '마이크 녹음, 파일 업로드, 실시간 감시 탭과 모델 선택이 있습니다.',
              en: 'Tabs for microphone recording, file upload and live monitoring, plus a model picker.',
            },
          },
          {
            file: `${DF}/pc/03-upload-dropzone`,
            title: { ko: '파일 업로드', en: 'File upload' },
            desc: {
              ko: 'WAV, MP3, FLAC 등 음성 파일을 올립니다.',
              en: 'Upload audio files such as WAV, MP3 and FLAC.',
            },
          },
          {
            file: `${DF}/pc/04-result-fake`,
            title: { ko: '판정 결과', en: 'Result' },
            desc: {
              ko: '음성 복제로 만든 평가용 파일을 올린 결과입니다. 딥페이크 의심 여부와 확률, 구간별 결과, 스펙트로그램을 보여 줍니다.',
              en: 'The result for an evaluation file made with voice cloning. It shows whether a deepfake is suspected, the probability, results by segment and a spectrogram.',
            },
          },
          {
            file: `${DF}/pc/05-segment-uncertain-verdict`,
            title: { ko: '판별 불확실', en: 'Uncertain' },
            desc: {
              ko: '확률이 0.4~0.6이면 단정하지 않고 "판별 불확실"로 표시합니다.',
              en: 'When the probability is between 0.4 and 0.6, it says "uncertain" instead of giving a verdict.',
            },
          },
          {
            file: `${DF}/pc/06-segment-timeline`,
            title: { ko: '구간별 분석', en: 'Analysis by segment' },
            desc: {
              ko: '4초 구간마다 판정해 의심 구간을 색으로 표시합니다. 실제 음성 뒤에 합성 음성을 이어 붙인 파일이라 12초 지점부터 붉게 바뀝니다.',
              en: 'Each four-second segment is judged, and suspicious ones are colored. In this file, synthetic speech follows a real recording, so it turns red from the 12-second mark.',
            },
          },
          {
            file: `${DF}/pc/07-model-compare`,
            title: { ko: '모델 6종 비교', en: 'Comparing six models' },
            desc: {
              ko: '같은 음성을 모델 6종으로 동시에 판정해 확률과 추론 시간을 비교합니다.',
              en: 'Six models judge the same audio at once, so you can compare probabilities and inference times.',
            },
          },
          {
            file: `${DF}/pc/08-quality-warning`,
            title: { ko: '입력 품질 경고', en: 'Input quality warning' },
            desc: {
              ko: '소리가 찢어지거나 거의 무음이면 경고를 표시합니다.',
              en: 'Warns when the audio is clipped or almost silent.',
            },
          },
          {
            file: `${DF}/pc/09-history`,
            title: { ko: '분석 기록', en: 'History' },
            desc: {
              ko: '이번 접속에서 판정한 결과를 목록으로 보여 줍니다.',
              en: 'Lists the results from the current session.',
            },
          },
          {
            file: `${DF}/pc/12-stream-detect-fake`,
            title: { ko: '실시간 감시', en: 'Live monitoring' },
            desc: {
              ko: '말하는 동안 0.5초마다 판정해 그래프로 그립니다. 가상 마이크에 음성 파일을 넣어 재현한 시연 화면입니다.',
              en: 'Judges your voice every 0.5 seconds while you speak and draws a graph. This demonstration was recreated by feeding an audio file into a virtual microphone.',
            },
          },
          {
            file: `${DF}/pc/13-stream-summary`,
            title: { ko: '감시 요약', en: 'Monitoring summary' },
            desc: {
              ko: '감시가 끝나면 결과를 요약해 보여 줍니다.',
              en: 'Summarizes the results when monitoring ends.',
            },
          },
          {
            file: `${DF}/pc/14-scalar-api-docs`,
            title: { ko: 'API 문서', en: 'API docs' },
            desc: { ko: '데모 서버의 OpenAPI 문서 화면입니다.', en: "The demo server's OpenAPI docs." },
          },
        ],
      },
    ],
  },

  easygym: {
    note: {
      ko: '로컬 환경에서 가상 회원 데이터로 촬영한 화면이며, 현재는 개인 홈서버에 다시 배포해 운영 중입니다. 결제·환불, 지역 검색, 챗봇, 캡차 검증을 제가 맡았고 나머지 화면은 팀원이 개발했습니다.',
      en: 'Captured locally with made-up member data. The service now runs on my home server. I built payments and refunds, location search, the chatbot and the CAPTCHA check, and teammates built the other screens.',
    },
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${EG}/pc/01_메인`,
            id: '01-main',
            title: { ko: '메인', en: 'Main page' },
            desc: { ko: '서비스 첫 화면입니다.', en: 'The home page of the service.' },
          },
          {
            file: `${EG}/pc/03_메인_인기시설`,
            id: '03-popular',
            title: { ko: '분류별 인기순위', en: 'Top gyms by type' },
            desc: {
              ko: '헬스·필라테스·복싱별로 후기 별점이 높은 시설을 보여 줍니다.',
              en: 'Shows the best-rated places for fitness, Pilates and boxing.',
            },
          },
          {
            file: `${EG}/pc/05_시설목록_헬스`,
            id: '05-list',
            title: { ko: '시설 목록', en: 'Gym list' },
            desc: {
              ko: '사진, 주소, 가격, 무료 서비스를 비교합니다. 촬영 당시 카카오맵 API 키가 만료돼 오른쪽 지도 영역은 비어 있습니다.',
              en: 'Compare photos, addresses, prices and free extras. The map area on the right is empty because the Kakao Maps API key had expired when this was captured.',
            },
          },
          {
            file: `${EG}/pc/08_지역검색_결과`,
            id: '08-search',
            title: { ko: '지역 검색', en: 'Location search' },
            desc: {
              ko: '주소와 상호로 시설을 찾습니다. 직접 만든 기능입니다.',
              en: 'Find gyms by address or name. I built this feature.',
            },
          },
          {
            file: `${EG}/pc/09_시설상세`,
            id: '09-detail',
            title: { ko: '시설 상세', en: 'Gym details' },
            desc: { ko: '사진, 가격, 편의시설, 후기를 봅니다.', en: 'Photos, prices, amenities and reviews.' },
          },
          {
            file: `${EG}/pc/13_결제_회원권구매`,
            id: '13-pay-form',
            title: { ko: '회원권 구매', en: 'Buying a membership' },
            desc: {
              ko: '개월 수를 고르면 할인이 적용되고 포인트를 쓸 수 있습니다. 결제 기능은 화면부터 DB까지 직접 만들었습니다.',
              en: 'Choosing the number of months applies a discount, and points can be used. I built payments from the screen down to the DB.',
            },
          },
          {
            file: `${EG}/pc/14_결제_토스결제창`,
            id: '14-pay-toss',
            title: { ko: '결제창', en: 'Payment window' },
            desc: {
              ko: '토스페이먼츠 테스트 결제창입니다. 실제 결제는 되지 않습니다.',
              en: 'The Toss Payments test window. No real payment is made.',
            },
          },
          {
            file: `${EG}/pc/15_결제_완료`,
            id: '15-pay-done',
            title: { ko: '구매 완료', en: 'Purchase complete' },
            desc: { ko: '결제가 끝나면 구매 내용을 보여 줍니다.', en: 'Shows the purchase details after payment.' },
          },
          {
            file: `${EG}/pc/16_결제_환불신청`,
            id: '16-refund-form',
            title: { ko: '환불 신청', en: 'Refund request' },
            desc: {
              ko: '결제 후 7일 이내에는 전액, 8~15일 이내에는 경과 일수 기준으로 부분 환불할 수 있습니다.',
              en: 'Full refund within 7 days of payment, and a partial refund based on the days elapsed from day 8 to 15.',
            },
          },
          {
            file: `${EG}/pc/17_결제_환불완료`,
            id: '17-refund-done',
            title: { ko: '환불 완료', en: 'Refund complete' },
            desc: { ko: '환불이 끝난 화면입니다.', en: 'The screen after a refund.' },
          },
          {
            file: `${EG}/pc/18_마이페이지_이용중인상품`,
            id: '18-mypage',
            title: { ko: '마이페이지', en: 'My Page' },
            desc: {
              ko: '이용 중인 회원권과 찜, 구매 내역, 후기를 관리합니다.',
              en: 'Manage current memberships, saved gyms, purchases and reviews.',
            },
          },
          {
            file: `${EG}/pc/04_챗봇`,
            id: '04-chatbot',
            title: { ko: '챗봇', en: 'Chatbot' },
            desc: {
              ko: '등록된 시설 정보를 실시간 스트리밍(SSE)으로 안내하는 챗봇입니다. 팀 프로젝트가 끝난 뒤 직접 추가했습니다.',
              en: 'Answers questions about registered gyms with live streaming (SSE). I added it after the team project ended.',
            },
          },
          {
            file: `${EG}/pc/29_일반회원_로그인`,
            id: '29-login',
            title: { ko: '로그인과 봇 방지', en: 'Sign-in and bot protection' },
            desc: {
              ko: '로그인과 사업자·관리자 가입 화면에 캡차를 넣고 서버에서 검증합니다.',
              en: 'Sign-in and the sign-up pages for owners and admins have a CAPTCHA, which the server verifies.',
            },
          },
          {
            file: `${EG}/pc/23_자유게시판_목록`,
            id: '23-board',
            title: { ko: '자유게시판', en: 'Community board' },
            desc: { ko: '회원이 글을 쓰고 댓글을 다는 게시판입니다.', en: 'Members write posts and comments here.' },
          },
          {
            file: `${EG}/pc/36_사업자_업체등록`,
            id: '36-operator',
            title: { ko: '사업자 시설 등록', en: 'Registering a gym' },
            desc: {
              ko: '사업자가 시설 정보와 가격, 사진을 등록합니다.',
              en: "Owners register their gym's information, prices and photos.",
            },
          },
          {
            file: `${EG}/pc/39_관리자_회원목록`,
            id: '39-admin',
            title: { ko: '관리자 화면', en: 'Admin page' },
            desc: {
              ko: '회원, 사업자, 업체, 신고, 공지를 관리합니다. 연락처는 가상 값입니다.',
              en: 'For managing members, owners, gyms, reports and notices. The contact details are made up.',
            },
          },
        ],
      },
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${EG}/mobile/01_메인`,
            id: '01-main',
            title: { ko: '메인', en: 'Main page' },
            desc: { ko: '휴대폰에서 본 첫 화면입니다.', en: 'The home page on a phone.' },
          },
          {
            file: `${EG}/mobile/13_결제_회원권구매`,
            id: '13-pay-form',
            title: { ko: '회원권 구매', en: 'Buying a membership' },
            desc: { ko: '휴대폰에서 본 회원권 구매 화면입니다.', en: 'Buying a membership on a phone.' },
          },
          {
            file: `${EG}/mobile/14_결제_토스결제창`,
            id: '14-pay-toss',
            title: { ko: '결제창', en: 'Payment window' },
            desc: { ko: '토스페이먼츠 테스트 결제창입니다.', en: 'The Toss Payments test window.' },
          },
          {
            file: `${EG}/mobile/15_결제_완료`,
            id: '15-pay-done',
            title: { ko: '구매 완료', en: 'Purchase complete' },
            desc: { ko: '결제가 끝난 화면입니다.', en: 'The screen after payment.' },
          },
        ],
      },
    ],
  },

  timetable: {
    note: {
      ko: '로컬에서 데모 데이터로 실행해 촬영한 화면이며, 실제 학생이 아닌 가상 계정입니다. 프론트엔드 화면 대부분은 팀원이 개발했습니다.',
      en: 'Captured locally with demo data and a made-up account, not a real student. Teammates built most of the frontend.',
    },
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${TT}/pc/03-home-dashboard`,
            title: { ko: '홈', en: 'Home' },
            desc: {
              ko: '이번 주 대표 시간표와 학사일정, D-day를 보여 줍니다.',
              en: "This week's main timetable, the academic calendar and countdowns.",
            },
          },
          {
            file: `${TT}/pc/06b-plan-conditions`,
            title: { ko: '조건 설정', en: 'Setting preferences' },
            desc: {
              ko: '수업 시작 시간, 공강 요일, 연강·공강 선호, 목표 학점을 고릅니다.',
              en: 'Choose the earliest class time, days off, whether you prefer back-to-back classes or gaps, and target credits.',
            },
          },
          {
            file: `${TT}/pc/07a-result-summary`,
            title: { ko: '추천 결과 비교', en: 'Comparing suggestions' },
            desc: {
              ko: '서버가 만든 시간표 3안을 추천도, 공강, 학점, 이동거리로 비교합니다.',
              en: 'Compares three timetables built by the server by score, gaps, credits and walking distance.',
            },
          },
          {
            file: `${TT}/pc/07b-result-timetable`,
            title: { ko: '추천 시간표', en: 'Suggested timetable' },
            desc: {
              ko: '고른 안의 주간 시간표와 학점 구성입니다.',
              en: 'The weekly timetable and credit breakdown of the chosen option.',
            },
          },
          {
            file: `${TT}/pc/07c-result-walk-empty-rooms`,
            title: { ko: '이동 동선과 빈 강의실', en: 'Walking routes and empty rooms' },
            desc: {
              ko: '연강 건물 사이 도보 이동 시간과 공강 시간에 가까운 빈 강의실을 보여 줍니다. 건물 좌표와 도보 경로 조회 API를 개발했습니다.',
              en: 'Shows walking times between back-to-back classes and nearby empty classrooms during gaps. I built the API for building coordinates and walking routes.',
            },
          },
          {
            file: `${TT}/pc/08-result-compare`,
            title: { ko: '3안 나란히 보기', en: 'Three side by side' },
            desc: { ko: '시간표 3안을 나란히 놓고 비교합니다.', en: 'Compares three timetables side by side.' },
          },
          {
            file: `${TT}/pc/09a-my-timetables`,
            title: { ko: '내 시간표', en: 'My timetables' },
            desc: {
              ko: '마음에 드는 안을 저장하고 대표 시간표로 정합니다.',
              en: 'Save the options you like and set one as your main timetable.',
            },
          },
          {
            file: `${TT}/pc/10a-graduation-summary`,
            title: { ko: '졸업요건 현황', en: 'Graduation progress' },
            desc: {
              ko: '영역별 이수 학점과 부족한 학점을 보여 줍니다.',
              en: 'Credits earned and still needed in each area.',
            },
          },
          {
            file: `${TT}/pc/10c-graduation-required-checklist`,
            title: { ko: '필수과목 체크', en: 'Required courses' },
            desc: {
              ko: '학년·학기별 필수과목 이수 여부를 체크합니다.',
              en: 'A checklist of required courses by year and semester.',
            },
          },
          {
            file: `${TT}/pc/12-calendar-dday`,
            title: { ko: '학사일정과 D-day', en: 'Academic calendar' },
            desc: {
              ko: '학사일정과 개인 D-day를 함께 봅니다.',
              en: 'University dates and personal countdowns in one place.',
            },
          },
          {
            file: `${TT}/pc/16a-scalar-api-list`,
            title: { ko: 'API 문서', en: 'API docs' },
            desc: { ko: '데모 서버의 OpenAPI 문서 화면입니다.', en: "The demo server's OpenAPI docs." },
          },
          {
            file: `${TT}/pc/16b-scalar-recommend-request`,
            title: { ko: '추천 API', en: 'Recommendation API' },
            desc: {
              ko: '시간표 추천 API(POST /timetables/recommend)의 요청 형식입니다.',
              en: 'The request format of the recommendation API (POST /timetables/recommend).',
            },
          },
        ],
      },
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${TT}/mobile/03-home-dashboard`,
            title: { ko: '홈', en: 'Home' },
            desc: { ko: '휴대폰에서 본 홈 화면입니다.', en: 'The home screen on a phone.' },
          },
          {
            file: `${TT}/mobile/06b-plan-conditions`,
            title: { ko: '조건 설정', en: 'Setting preferences' },
            desc: { ko: '휴대폰에서 본 조건 설정 화면입니다.', en: 'Setting preferences on a phone.' },
          },
          {
            file: `${TT}/mobile/07a-result-summary`,
            title: { ko: '추천 결과 비교', en: 'Comparing suggestions' },
            desc: { ko: '시간표 3안을 비교하는 화면입니다.', en: 'Comparing three timetables.' },
          },
          {
            file: `${TT}/mobile/07b-result-timetable`,
            title: { ko: '추천 시간표', en: 'Suggested timetable' },
            desc: { ko: '고른 안의 주간 시간표입니다.', en: 'The weekly timetable of the chosen option.' },
          },
          {
            file: `${TT}/mobile/10a-graduation-summary`,
            title: { ko: '졸업요건 현황', en: 'Graduation progress' },
            desc: {
              ko: '영역별 이수 학점과 부족한 학점을 보여 줍니다.',
              en: 'Credits earned and still needed in each area.',
            },
          },
        ],
      },
    ],
  },

  'suwon-ai': {
    note: {
      ko: '로컬 환경에서 실행해 촬영한 화면이며, 현재는 개인 홈서버에 배포해 운영 중입니다.',
      en: 'Captured locally. The site now runs on my home server.',
    },
    tabs: [
      {
        label: { ko: 'PC', en: 'Desktop' },
        device: 'pc',
        shots: [
          {
            file: `${SW}/pc/01-home`,
            title: { ko: '홈', en: 'Home' },
            desc: {
              ko: '수원대학교 지능형SW융합대학 소개 사이트의 첫 화면입니다.',
              en: "The home page of the site for the University of Suwon's College of Intelligent Software Convergence.",
            },
          },
          {
            file: `${SW}/pc/03-nav-menu`,
            title: { ko: '전체 메뉴', en: 'Full menu' },
            desc: {
              ko: '학부 3개, 학과 5개, 편의 기능 3개로 이동합니다.',
              en: 'Links to three divisions, five departments and three tools.',
            },
          },
          {
            file: `${SW}/pc/10-dept-computer-sw`,
            title: { ko: '학과 소개', en: 'Department page' },
            desc: {
              ko: '학과 소개와 주요 전공 교과목을 보여 줍니다.',
              en: 'Introduces the department and its main courses.',
            },
          },
          {
            file: `${SW}/pc/21-graduate-checklist`,
            title: { ko: '졸업요건 체크', en: 'Graduation checklist' },
            desc: {
              ko: '학과를 고르고 졸업요건을 체크합니다.',
              en: 'Choose a department and check off its graduation requirements.',
            },
          },
          {
            file: `${SW}/pc/22-graduate-result-fail`,
            title: { ko: '졸업요건 결과', en: 'Graduation result' },
            desc: { ko: '충족한 비율과 남은 비율을 보여 줍니다.', en: 'Shows how much is done and how much is left.' },
          },
          {
            file: `${SW}/pc/25-pathfinder-map`,
            title: { ko: '캠퍼스 길찾기', en: 'Campus route finder' },
            desc: {
              ko: '캠퍼스 지도에서 출발 건물과 도착 건물을 차례로 누릅니다.',
              en: 'Select the starting building and then the destination on the campus map.',
            },
          },
          {
            file: `${SW}/pc/27-pathfinder-route`,
            title: { ko: '경로 표시', en: 'Route' },
            desc: {
              ko: '고른 두 건물 사이에 화살표로 경로를 표시합니다.',
              en: 'Arrows show the route between the two buildings.',
            },
          },
          {
            file: `${SW}/pc/28-pathfinder-result`,
            title: { ko: '소요 시간', en: 'Walking time' },
            desc: {
              ko: '예상 도보 시간은 서버에서 받고, 직선거리는 지도 축척으로 계산합니다.',
              en: 'The estimated walking time comes from the server, and the straight-line distance is calculated from the map scale.',
            },
          },
          {
            file: `${SW}/pc/30-clickbattle-scoreboard`,
            title: { ko: '딸깍 배틀', en: 'Click Battle' },
            desc: {
              ko: '학부 대항 실시간 클릭 게임입니다. 버튼을 누르면 접속한 모든 사람의 화면에 점수가 바로 반영됩니다.',
              en: "A live click game between divisions. Every click updates the score on every visitor's screen right away.",
            },
          },
          {
            file: `${SW}/pc/31-clickbattle-click-rank`,
            title: { ko: '순위 변동', en: 'Ranking changes' },
            desc: {
              ko: '점수에 따라 카드 순서와 왕관이 바뀝니다.',
              en: 'The order of the cards and the crown change with the score.',
            },
          },
          {
            file: `${SW}/pc/32-clickbattle-fever`,
            title: { ko: '피버 타임', en: 'Fever time' },
            desc: {
              ko: '피버 게이지가 차면 10초 동안 클릭이 2배로 반영됩니다.',
              en: 'When the fever gauge is full, clicks count double for 10 seconds.',
            },
          },
          {
            file: `${SW}/pc/34-chatbot-open`,
            title: { ko: '챗봇', en: 'Chatbot' },
            desc: {
              ko: '모든 페이지 오른쪽 아래에서 챗봇 창을 엽니다.',
              en: 'The chat window opens from the bottom right of every page.',
            },
          },
        ],
      },
      {
        label: { ko: '모바일', en: 'Mobile' },
        device: 'mobile',
        shots: [
          {
            file: `${SW}/mobile/01-home`,
            title: { ko: '홈', en: 'Home' },
            desc: { ko: '휴대폰에서 본 첫 화면입니다.', en: 'The home page on a phone.' },
          },
          {
            file: `${SW}/mobile/21-graduate-checklist`,
            title: { ko: '졸업요건 체크', en: 'Graduation checklist' },
            desc: { ko: '휴대폰에서 본 졸업요건 체크 화면입니다.', en: 'The graduation checklist on a phone.' },
          },
          {
            file: `${SW}/mobile/25-pathfinder-map`,
            title: { ko: '캠퍼스 길찾기', en: 'Campus route finder' },
            desc: {
              ko: '휴대폰에서도 지도에서 건물을 눌러 고릅니다.',
              en: 'On a phone, too, you tap buildings on the map.',
            },
          },
          {
            file: `${SW}/mobile/27-pathfinder-route`,
            title: { ko: '경로 표시', en: 'Route' },
            desc: { ko: '고른 두 건물 사이의 경로입니다.', en: 'The route between the two chosen buildings.' },
          },
          {
            file: `${SW}/mobile/30-clickbattle-scoreboard`,
            title: { ko: '딸깍 배틀', en: 'Click Battle' },
            desc: { ko: '휴대폰에서 본 점수판입니다.', en: 'The scoreboard on a phone.' },
          },
          {
            file: `${SW}/mobile/32-clickbattle-fever`,
            title: { ko: '피버 타임', en: 'Fever time' },
            desc: { ko: '피버 게이지가 찬 화면입니다.', en: 'The screen when the fever gauge is full.' },
          },
        ],
      },
    ],
  },
};
