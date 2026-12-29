// 상세 페이지의 본문(HTML)을 PDF 에 맞게 다듬는다.

/** 사이트에만 있는 단추나 자리를 가리키는 말과, PDF 에서 대신 쓰는 말 */
const wording = [
  ['아래 기본 그림에는', '그림에는'],
  ['자세히 보기에서', '사이트에서'],
  ['자세히 보기에 ', '사이트에 '],
];

/** PDF 에 넣지 않는 것 */
const leftOut = [
  // 데이터 모델의 보기 단추와 자세한 그림
  /<div class="slider-tabs"[\s\S]*?<\/div>/g,
  /<div data-schema-panel="full"[\s\S]*?<\/figure>\s*<\/div>/g,
  /<script[\s\S]*?<\/script>/g,
  // 눌러서 크게 보는 그림의 이름
  /(?<=<\/a>\s*)<figcaption>[\s\S]*?<\/figcaption>/g,
  // 구조 표의 '구성 | 내용' 줄. PDF 에서는 표를 목록처럼 놓는다.
  /<thead>\s*<tr>\s*<th>구성<\/th>[\s\S]*?<\/thead>/g,
];

/** 줄이 바뀔 때 갈라지면 안 되는 곳: 가운뎃점과 앞말, 닫는 괄호와 뒤에 붙은 조사 */
const unbroken = /[^\s<>·]+·|[^\s<>()·]*\)[가-힣]+/g;

/**
 * 본문의 글자를 고친다. 태그와 SVG 그림은 그대로 둔다.
 * 사이트는 보이지 않는 글자(U+2060)로 가운뎃점을 앞말에 붙인다(lib/text.ts). 이 글자가 들어가면 PDF 에서
 * '병합·운영' 같은 말을 찾을 수 없어서, PDF 에서는 빼고 nowrap(.nb)으로 묶는다.
 */
export function forPrint(html: string): string {
  let text = html.replaceAll('\u2060', '');
  for (const pattern of leftOut) text = text.replaceAll(pattern, '');
  for (const [from, to] of wording) text = text.replaceAll(from, to);
  return text.replaceAll(/<svg[\s\S]*?<\/svg>|>[^<]+/g, (part) =>
    part.startsWith('<')
      ? part
      : part.replaceAll(' · ', '\u00a0· ').replaceAll(unbroken, (word) => `<span class="nb">${word}</span>`),
  );
}

/** HTML 이 아닌 글(요약, 핵심 정보)에 같은 처리를 한다. */
export const textForPrint = (text: string) =>
  forPrint(`<span>${text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')}</span>`);
