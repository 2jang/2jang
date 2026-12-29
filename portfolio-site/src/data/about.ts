// 메인 페이지의 소개 글. 포트폴리오 PDF 의 첫 쪽(src/pdf/PdfFront.astro)도 같은 글을 쓴다.
import type { Both, Text } from '../i18n';

export const bio: Both<string[]> = {
  ko: [
    'Java(Spring Boot)와 Python(FastAPI)으로 API 서버를 개발하고 DB를 설계하며, 기존 운영 서버를 넘겨받아 유지보수하거나 직접 배포해 실제 서비스를 운영해 봤습니다.',
    '정보보호 전공을 살려 인증이나 개인정보 보안에 허술한 곳이 없는지 살피고 보완합니다.',
    'React와 JavaScript로 프론트엔드도 직접 해 봐서, 동료가 일하는 흐름을 알고 함께 맞춰 가며 개발합니다.',
    '문제가 생기면 로그로 원인을 찾고, 같은 문제가 다시 생기지 않도록 테스트 코드를 작성합니다.',
    '여러 프로젝트에서 팀장과 백엔드를 맡아 팀원들과 의논하며 서비스를 끝까지 완성했습니다.',
  ],
  en: [
    'I build API servers with Java (Spring Boot) and Python (FastAPI) and design their databases. I have taken over and maintained a server that was already in use, and I have deployed and run live services myself.',
    'I majored in information security, so I check authentication and the handling of personal data for weak spots and fix them.',
    'I have also built frontends with React and JavaScript, so I understand how my teammates work and can fit my work to theirs.',
    'When something breaks, I find the cause in the logs and write tests so that it does not happen again.',
    'In several projects I was both team lead and backend developer, and worked with my teammates until the service was finished.',
  ],
};

/** 기술 스택 아래에 적는 말 */
export const toolNote: Text = {
  ko: 'AI 코딩 도구(Claude Code)를 쓸 때도 구조와 기준은 먼저 정하고, 만들어진 코드는 읽고 테스트한 뒤 반영합니다.',
  en: 'When I use an AI coding tool (Claude Code), I decide the structure and the standards first, and I read and test the code it writes before I use it.',
};
