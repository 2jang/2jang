// 한국어와 영어. 영어 페이지는 주소가 /en/ 으로 시작한다(astro.config.mjs 의 i18n).
// 언어마다 다른 글은 { ko: '…', en: '…' } 로 나란히 적고, 화면에 쓰는 컴포넌트가 inLang() 으로 한쪽을 고른다.

export type Lang = 'ko' | 'en';

/** 두 언어에서 같은 값이면 하나만, 다르면 { ko, en } 으로 적는다. */
export type Both<Value> = Value | { ko: Value; en: Value };
export type Text = Both<string>;

/** 한 언어를 고른 뒤의 모양. 안쪽에 있는 { ko, en } 도 모두 풀린다. */
export type InLang<Value> = Value extends { ko: infer Chosen; en: unknown }
  ? Chosen
  : Value extends (...args: never[]) => unknown
    ? Value
    : Value extends object
      ? { [Key in keyof Value]: InLang<Value[Key]> }
      : Value;

export function inLang<Value>(value: Value, lang: Lang): InLang<Value>;
export function inLang(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((item) => inLang(item, lang));
  if (typeof value !== 'object' || value === null) return value;
  if ('ko' in value && 'en' in value) return value[lang];
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, inLang(item, lang)]));
}

/** 지금 만드는 페이지의 언어. 컴포넌트에서 langOf(Astro) 로 쓴다. */
export const langOf = (astro: { currentLocale?: string }): Lang => (astro.currentLocale === 'en' ? 'en' : 'ko');

/** 그 언어로 된 페이지의 주소. path 는 사이트 루트 기준이다. 예: 'projects/washcall/' */
export const pageUrl = (lang: Lang, path = '') => `${import.meta.env.BASE_URL}${lang === 'en' ? 'en/' : ''}${path}`;
