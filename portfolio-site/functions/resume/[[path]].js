// /resume/<이름> : 미니 PC 의 File_Hosting 폴더에 있는 <이름>.pdf 를 이력서 페이지와 같은 화면으로 보여 준다.
// Cloudflare Pages 함수다. 사이트의 다른 페이지는 모두 정적 파일이고, 이 주소들만 요청이 올 때 만든다.
//
//   /resume/<이름>                 문서 보기 화면
//   /resume/<이름>.pdf             PDF 파일
//   /resume/<이름>/page-<쪽>.svg   쪽 그림
//
// 문서 정보, PDF, 쪽 그림은 미니 PC 의 문서 서비스(FILE_HOST)에서 가져온다. 사이트 저장소에는 문서가 들어가지 않는다.
// 화면은 사이트와 함께 빌드된 틀(src/pages/resume-doc.astro → /resume-doc/)의 자리 표시에 값을 채워 만든다.
//
// 문서를 보여 줄 수 없으면(없는 이름, 미니 PC 에 연결되지 않음, 그 밖의 오류) 사이트에 넣어 둔 이력서로 보낸다.
// 화면 주소는 /resume/ 로, PDF 주소는 /resume.pdf 로 간다. 쪽 그림 주소는 보내지 않고 404·503 으로 답한다.
// 사이트에 넣어 둔 이력서(/resume/)는 public/_routes.json 에서 빼 두어 이 함수를 거치지 않는다.

const FILE_HOST = 'https://files.2jang.dev';
const TEMPLATE_PATH = '/resume-doc/';
const USER_AGENT = '2jang.dev-resume/1.0 (+https://2jang.dev)';
const TIMEOUT_MS = 10_000;
// 미니 PC 의 문서 서비스가 받는 이름의 조건과 같다.
const MAX_NAME_LENGTH = 120;
// 문서를 보여 줄 수 없을 때 보내는 곳: 사이트에 넣어 둔 이력서와 그 PDF
const FALLBACK = { view: '/resume/', file: '/resume.pdf' };

// 문서에는 연락처가 들어 있을 수 있어 검색 결과에 나오지 않게 한다. public/_headers 는 함수의 응답에는 붙지 않는다.
const COMMON_HEADERS = {
  'X-Robots-Tag': 'noindex, nofollow',
  'X-Content-Type-Options': 'nosniff',
};

// 미니 PC 의 응답에서 그대로 전하는 머리글. 길이와 압축은 Cloudflare 가 다시 정하므로 전하지 않는다.
const PASSED_HEADERS = [
  'Content-Type',
  'Content-Range',
  'Content-Disposition',
  'Content-Security-Policy',
  'Cache-Control',
  'Accept-Ranges',
  'ETag',
  'Last-Modified',
];
// 브라우저의 요청에서 미니 PC 로 전하는 머리글. 이어 받기와 바뀐 것만 받기에 쓴다.
const FORWARDED_HEADERS = ['Range', 'If-Range', 'If-None-Match', 'If-Modified-Since'];

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();
  // 이력서 페이지 자신과 /resume/ 밖의 주소는 정적 사이트가 답한다. 여기서 이력서로 보내면 같은 주소로 되돌아온다.
  if (!url.pathname.startsWith('/resume/') || url.pathname === FALLBACK.view) return next();

  const route = parseRoute(url.pathname);
  if (!route) {
    // 문서의 주소가 아닌 /resume/ 아래의 주소. 그림(.svg)을 달라는 주소면 없는 파일로 답하고, 아니면 이력서로 보낸다.
    if (/\.svg$/i.test(url.pathname)) return next();
    return fallback(url, /\.pdf$/i.test(url.pathname) ? 'file' : 'view', 'missing');
  }

  // 로컬에서 시험할 때는 FILE_HOST 변수로 다른 주소를 줄 수 있다.
  const host = (env.FILE_HOST || FILE_HOST).replace(/\/+$/, '');
  const source = `${host}/v1/pdf/${encodeURIComponent(route.name)}`;

  // view() 와 relay() 는 보여 줄 수 없을 때 응답 대신 그 까닭을 돌려준다.
  //   'missing'      없는 문서
  //   'unavailable'  미니 PC 에 연결하지 못했거나 답이 이상함
  try {
    switch (route.kind) {
      case 'slash':
        // /resume/<이름>/ 은 /resume/<이름> 으로 보낸다.
        return Response.redirect(new URL(documentPath(route.name) + url.search, url), 308);
      case 'file': {
        const answer = await relay(request, `${source}/file`);
        return answer instanceof Response ? answer : fallback(url, 'file', answer);
      }
      case 'page': {
        const version = url.searchParams.get('v');
        const query = version && /^[0-9a-f]{8,64}$/.test(version) ? `?v=${version}` : '';
        const answer = await relay(request, `${source}/pages/${route.number}.svg${query}`);
        if (answer instanceof Response) return answer;
        // 그림 자리에 이력서 화면을 줄 수는 없으므로 보내지 않는다.
        return answer === 'missing' ? next() : text('지금은 문서를 불러올 수 없습니다.', 503);
      }
      default: {
        const answer = await view(source, url, env);
        return answer instanceof Response ? answer : fallback(url, 'view', answer);
      }
    }
  } catch (error) {
    console.error(error);
    if (route.kind === 'page') return text('문서를 보여 주지 못했습니다.', 500);
    return fallback(url, route.kind === 'file' ? 'file' : 'view', 'error');
  }
}

// 문서를 보여 줄 수 없을 때 사이트에 넣어 둔 이력서로 보낸다.
// 문서가 나중에 생기거나 미니 PC 가 다시 연결될 수 있으므로, 브라우저가 기억하지 않게 302 와 no-store 로 답한다.
// X-Resume-Fallback 에는 까닭(missing, unavailable, error)을 적는다. 화면에는 보이지 않고, 확인할 때 본다.
function fallback(url, kind, reason) {
  return new Response(null, {
    status: 302,
    headers: {
      ...COMMON_HEADERS,
      Location: new URL(FALLBACK[kind], url).href,
      'Cache-Control': 'no-store',
      'X-Resume-Fallback': reason,
    },
  });
}

// 주소가 문서의 무엇을 가리키는지 읽는다. 문서의 주소가 아니면 null 이다.
function parseRoute(pathname) {
  if (!pathname.startsWith('/resume/')) return null;

  let parts;
  try {
    parts = pathname.slice('/resume/'.length).split('/').map(decodeURIComponent);
  } catch {
    return null; // % 표기가 잘못된 주소
  }
  if (parts.length > 2) return null;
  const [first, second] = parts;

  if (second === undefined) {
    const file = /^(.+)\.pdf$/i.exec(first);
    if (file) return isName(file[1]) ? { kind: 'file', name: file[1] } : null;
    return isName(first) ? { kind: 'view', name: first } : null;
  }
  if (!isName(first)) return null;
  if (second === '') return { kind: 'slash', name: first };
  const page = /^page-([1-9]\d{0,3})\.svg$/.exec(second);
  return page ? { kind: 'page', name: first, number: Number(page[1]) } : null;
}

// 폴더 밖을 가리키거나 숨긴 파일을 가리키는 이름은 받지 않는다.
function isName(name) {
  return (
    name.length > 0 &&
    name.length <= MAX_NAME_LENGTH &&
    !name.startsWith('.') &&
    !/[/\\\u0000-\u001f\u007f]/.test(name)
  );
}

const documentPath = (name) => `/resume/${encodeURIComponent(name)}`;

// 미니 PC 에 묻는다. 연결하지 못했거나 답이 시작되기까지 시간이 넘으면 null 이다.
// 시간 제한은 답이 시작될 때까지만 건다. 다 받을 때까지 걸어 두면 큰 PDF 를 느린 연결로 전하다가 끊길 수 있다.
async function ask(target, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(target, {
      headers: { 'User-Agent': USER_AGENT, ...headers },
      signal: controller.signal,
    });
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

// 문서가 없거나(404) PDF 로 읽을 수 없으면(422) 없는 문서로 본다.
const isMissing = (answer) => answer !== null && (answer.status === 404 || answer.status === 422);

// 문서 보기 화면. 보여 줄 수 없으면 그 까닭을 돌려준다.
async function view(source, url, env) {
  const answer = await ask(source);
  if (isMissing(answer)) return 'missing';
  const doc = answer?.ok ? await readDocument(answer) : null;
  if (!doc) return 'unavailable';

  const template = await env.ASSETS.fetch(new URL(TEMPLATE_PATH, url).href);
  if (!template.ok) throw new Error(`틀을 읽지 못했습니다: ${template.status}`);
  const { frame, parts } = splitTemplate(await template.text());

  const html = fillFrame(frame, {
    title: doc.name,
    trail: doc.name,
    body: documentBody(parts, doc),
    address: new URL(documentPath(doc.name), url).href,
  });

  return new Response(html, {
    headers: { ...COMMON_HEADERS, 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

// 문서 정보가 화면을 만들 수 있는 모양인지 확인하고 읽는다. 아니면 null 이다.
async function readDocument(answer) {
  try {
    const doc = await answer.json();
    const valid =
      typeof doc.name === 'string' &&
      typeof doc.file_name === 'string' &&
      typeof doc.version === 'string' &&
      Number.isFinite(doc.bytes) &&
      Array.isArray(doc.pages) &&
      doc.pages.length > 0 &&
      doc.pages.every((page) => page.width > 0 && page.height > 0);
    return valid ? doc : null;
  } catch {
    return null;
  }
}

// 틀에서 조각(<template data-doc-part>)을 떼어 낸다. 본문이 들어갈 자리(ok 조각의 자리)에는 표시를 남긴다.
function splitTemplate(template) {
  const parts = {};
  const frame = template.replace(
    /<template data-doc-part="([a-z]+)"[^>]*>([\s\S]*?)<\/template>/g,
    (_, name, inner) => {
      parts[name] = inner;
      return name === 'ok' ? '__DOC_BODY__' : '';
    },
  );
  for (const name of ['ok', 'first', 'page']) {
    if (parts[name] === undefined) throw new Error(`틀에 ${name} 조각이 없습니다.`);
  }
  return { frame, parts };
}

// 자리 표시를 값으로 바꾼다. 값은 HTML 에 넣어도 되게 바꿔 쓰고, raw() 로 감싼 값만 HTML 그대로 넣는다.
// 한 번만 훑으므로 넣은 값 안의 자리 표시는 다시 바뀌지 않는다.
function fill(text, values) {
  return text.replace(/__[A-Z]+(?:_[A-Z]+)*__/g, (token) => {
    const value = values[token];
    if (value === undefined) return token;
    return typeof value === 'object' ? value.html : escapeHtml(String(value));
  });
}

const raw = (html) => ({ html });

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

// 문서를 보여 줄 때의 본문: 제목, 받는 단추, 쪽 그림
function documentBody(parts, doc) {
  const path = documentPath(doc.name);
  const pages = doc.pages
    .map((page, index) =>
      fill(index === 0 ? parts.first : parts.page, {
        // 주소에 문서의 판(version)을 붙여, 파일이 바뀌면 브라우저가 그림을 새로 받게 한다.
        __PAGE_URL__: `${path}/page-${index + 1}.svg?v=${encodeURIComponent(doc.version)}`,
        __PAGE_WIDTH__: page.width,
        __PAGE_HEIGHT__: page.height,
        // 쪽 크기는 pt 단위다. 실제 크기는 1pt = 96/72px 로 잰다.
        __PAGE_ACTUAL_WIDTH__: Math.round((page.width * 96) / 72),
        __PAGE_LABEL__: `${doc.name} ${index + 1}쪽`,
      }),
    )
    .join('');

  return fill(parts.ok, {
    __DOC_NAME__: doc.name,
    __DOC_FILE_URL__: `${path}.pdf`,
    __DOC_FILE_NAME__: doc.file_name,
    __DOC_META__: `PDF · ${doc.pages.length}쪽 · ${fileSize(doc.bytes)}`,
    __DOC_PAGES__: raw(pages),
  });
}

function fileSize(bytes) {
  const megabyte = 1024 * 1024;
  return bytes >= megabyte ? `${(bytes / megabyte).toFixed(1)}MB` : `${Math.round(bytes / 1024)}KB`;
}

// 틀의 바깥(제목, 현재 위치, 링크 미리보기 주소)을 채우고 본문을 넣는다.
function fillFrame(frame, { title, trail, body, address }) {
  // 틀의 og:url 은 틀 자신의 주소다. 자리 표시로 바꿔 두고 다른 값과 함께 한 번에 채운다.
  const addressed = frame.replace(/(<meta property="og:url" content=")[^"]*/, '$1__DOC_ADDRESS__');
  return fill(addressed, {
    __DOC_TITLE__: title,
    __DOC_TRAIL__: trail,
    __DOC_ADDRESS__: address,
    __DOC_BODY__: raw(body),
  });
}

// 미니 PC 의 응답(PDF, 쪽 그림)을 그대로 전한다. 전할 수 없으면 그 까닭을 돌려준다.
async function relay(request, target) {
  const forwarded = {};
  for (const name of FORWARDED_HEADERS) {
    const value = request.headers.get(name);
    if (value) forwarded[name] = value;
  }

  const answer = await ask(target, forwarded);
  if (isMissing(answer)) return 'missing';
  if (!answer || ![200, 206, 304, 416].includes(answer.status)) return 'unavailable';

  const headers = new Headers(COMMON_HEADERS);
  for (const name of PASSED_HEADERS) {
    const value = answer.headers.get(name);
    if (value) headers.set(name, value);
  }
  return new Response(answer.body, { status: answer.status, headers });
}

const text = (message, status) =>
  new Response(message, {
    status,
    headers: { ...COMMON_HEADERS, 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' },
  });
