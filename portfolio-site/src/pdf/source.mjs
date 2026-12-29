// 포트폴리오 PDF 에 들어가는 글과 사진의 해시.
// scripts/make-portfolio-pdf.py 가 PDF 를 만들 때 src/data/portfolio-pdf.json 에 적어 두고,
// 빌드할 때 다시 계산해 PDF 를 만든 뒤에 바뀐 것이 있는지 본다(astro.config.mjs).
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';

/** 폴더 안의 파일을 모두 찾는다. 경로는 사이트 폴더 기준이다. */
const filesIn = (folder) =>
  readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `${entry.parentPath}/${entry.name}`.replaceAll('\\', '/'))
    .sort();

export function sourceVersion() {
  const hash = createHash('sha256');

  const texts = [
    ...filesIn('src/pages/projects'),
    ...filesIn('src/data').filter((file) => file.endsWith('.ts')),
    ...filesIn('src/pdf'),
    'src/i18n/headings.ts',
  ];
  // 줄바꿈은 컴퓨터마다 다를 수 있어(CRLF, LF) 한 가지로 맞춘다.
  for (const file of texts) hash.update(file).update(readFileSync(file, 'utf8').replaceAll('\r\n', '\n'));

  // 사진은 이름과 크기만 본다.
  for (const file of filesIn('public/images')) hash.update(`${file} ${statSync(file).size}`);

  return hash.digest('hex').slice(0, 12);
}
