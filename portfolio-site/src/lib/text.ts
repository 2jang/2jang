/**
 * 줄이 바뀔 때 가운뎃점이 다음 줄 맨 앞으로 넘어가지 않게 앞말에 붙인다(U+A0 줄 안 바뀌는 빈칸, U+2060 단어 이음표).
 * '3–5'처럼 줄표로 이은 숫자도 갈라지지 않게 한다.
 */
export const keepDots = (text: string) =>
  text
    .replaceAll(' · ', '\u00a0· ')
    .replaceAll(/(\S)·/g, '$1\u2060·')
    .replaceAll(/(\d)–(?=\d)/g, '$1–\u2060');

/** 완성된 HTML 의 글자에 같은 처리를 한다. 태그와 SVG 그림은 그대로 둔다. */
export const keepDotsInHtml = (html: string) =>
  html.replaceAll(/<svg[\s\S]*?<\/svg>|>[^<]+/g, (part) => (part.startsWith('<') ? part : keepDots(part)));
