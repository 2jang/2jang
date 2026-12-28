// 프로젝트 상세 페이지 본문(mdx)의 제목. 다른 구역 제목(Title.astro)처럼 영어를 크게 적고 한국어를 옆에 작게 붙인다.
// 여기에 없는 제목은 mdx 에 적은 그대로 나온다.
const names: Record<string, string> = {
  '프로젝트 소개': 'Overview',
  '주요 기능': 'Key Features',
  구조: 'Architecture',
  '구조와 배포': 'Architecture and Deployment',
  '데이터 모델': 'Data Model',
  배포: 'Deployment',
  '분석 엔진의 처리 순서': 'Analysis Engine Steps',
  '담당 역할': 'My Role',
  '작업 범위': 'Scope of Work',
  회고: 'Retrospective',
  한계: 'Limitations',
};

/** 완성된 본문 HTML 의 제목을 바꾼다. '사례 1 · 제목'은 번호(Case 1)를 제목 위에 따로 적는다. */
export const englishHeadings = (html: string) =>
  html.replaceAll(/(<h[23][^>]*>)(.*?)(?=<\/h[23]>)/g, (_, tag: string, text: string) => {
    const [, number, title] = /^(?:사례|Case) ?(\d*) · (.+)$/.exec(text) ?? [];
    if (title) return `${tag}<span class="case-number" lang="en">Case ${number || 'Study'}</span> ${title}`;
    const english = names[text];
    return english ? `${tag}<span lang="en">${english}</span> <small>${text}</small>` : tag + text;
  });
