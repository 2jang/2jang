// @ts-check
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

// Cloudflare Pages 는 없는 주소로 들어오면 그 주소에서 가장 가까운 폴더의 404.html 을 보여 준다.
// 영어 404 페이지는 en/404/index.html 로 만들어지므로 en/404.html 로 옮긴다.
/** @type {import('astro').AstroIntegration} */
const englishNotFound = {
  name: 'english-not-found',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rmdir(new URL('en/404/', dir));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // 배포 주소. 링크 미리보기(og:url, og:image)와 대표 주소(canonical)에 쓴다.
  site: 'https://2jang.dev',
  // 한국어는 / 에, 영어는 /en/ 에 둔다. 글을 고르는 방법은 src/i18n/index.ts 에 있다.
  i18n: { locales: ['ko', 'en'], defaultLocale: 'ko' },
  integrations: [mdx(), englishNotFound],
});
