// @ts-check
import { readFile, rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';

import { sourceVersion } from './src/pdf/source.mjs';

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

// 포트폴리오 PDF(public/portfolio.pdf). 바탕이 되는 A4 페이지는 scripts/make-portfolio-pdf.py 가 빌드할 때만 넣는다.
// 평소 빌드에는 넣지 않고, PDF 를 만든 뒤에 바뀐 것이 있으면 알려 준다.
const makingPdf = Boolean(process.env.PORTFOLIO_PDF);
/** @type {import('astro').AstroIntegration} */
const portfolioPdf = {
  name: 'portfolio-pdf',
  hooks: {
    'astro:config:setup': ({ injectRoute }) => {
      if (makingPdf) injectRoute({ pattern: '/portfolio-pdf', entrypoint: './src/pdf/page.astro' });
    },
    'astro:build:done': async ({ logger }) => {
      if (makingPdf) return;
      const made = JSON.parse(await readFile(new URL('src/data/portfolio-pdf.json', import.meta.url), 'utf8'));
      if (made.source !== sourceVersion()) {
        logger.warn('포트폴리오 PDF 를 만든 뒤에 글이나 사진, 배치가 바뀌었습니다. npm run pdf 로 다시 만드세요.');
      }
    },
  },
};

// https://astro.build/config
export default defineConfig({
  // 배포 주소. 링크 미리보기(og:url, og:image)와 대표 주소(canonical)에 쓴다.
  site: 'https://2jang.dev',
  // 한국어는 / 에, 영어는 /en/ 에 둔다. 글을 고르는 방법은 src/i18n/index.ts 에 있다.
  i18n: { locales: ['ko', 'en'], defaultLocale: 'ko' },
  integrations: [mdx(), englishNotFound, portfolioPdf],
});
