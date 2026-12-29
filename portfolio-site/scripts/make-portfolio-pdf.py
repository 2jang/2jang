"""포트폴리오 PDF 를 만들어 사이트에 넣는다. 20초쯤 걸린다.

    npm run pdf        (python scripts/make-portfolio-pdf.py 와 같다)

1. 사이트의 글과 그림을 A4 에 놓은 페이지(src/pdf)를 넣어 임시 폴더에 빌드한다. 이 페이지는 배포되지 않는다.
2. 컴퓨터에 설치된 Edge 나 Chrome 을 화면 없이 실행해 PDF 로 인쇄한다. 다른 브라우저를 쓰려면
   BROWSER_PATH 환경 변수에 실행 파일 경로를 적는다.
3. 쪽이 넘치거나, 글자가 줄어들거나, 빠진 글이 있으면 사이트의 PDF 를 바꾸지 않고 무엇이 문제인지 알려 준다.
4. 문제가 없으면 public/portfolio.pdf 에 저장하고 src/data/portfolio-pdf.json 에 두 값을 적는다.
   - version: PDF 내용에서 만든 짧은 값. 메인 페이지가 PDF 주소 끝에 붙여서(?v=...), PDF 를 바꾸면
     방문자의 브라우저가 저장해 둔 예전 파일을 다시 쓰지 않는다.
   - source: PDF 를 만들 때 쓴 글과 사진의 해시. 그 뒤에 바뀐 것이 있으면 빌드할 때 알려 준다.

필요한 것: Python 3.10 이상, pip install pymupdf pillow fonttools brotli
"""
import functools
import hashlib
import html
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
from collections import Counter
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import NamedTuple

import fitz  # PyMuPDF
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF_FILE = ROOT / "public" / "portfolio.pdf"
DATA_FILE = ROOT / "src" / "data" / "portfolio-pdf.json"
# 문제가 있을 때 눈으로 볼 수 있게 남기는 PDF
DRAFT_FILE = Path(tempfile.gettempdir()) / "portfolio-draft.pdf"

# A4 페이지의 주소(astro.config.mjs)와 본문 글자 크기(src/pdf/pdf.css)
ROUTE = "portfolio-pdf"
TEXT_SIZE = 8.7

BROWSERS = [
    os.environ.get("BROWSER_PATH", ""),
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
]


# ---- 글꼴과 사진 ------------------------------------------------------------
# 사이트의 글꼴은 굵기를 바꿀 수 있는 가변 글꼴이다. 그대로 인쇄하면 PDF 에 글자가 그림처럼(Type 3) 들어가
# 파일이 커지고 검색이 잘 되지 않는다. 그래서 굵기를 하나로 고정한 글꼴을 만들어 준다.

# 만들 굵기와, 그 글꼴이 맡는 CSS 의 굵기
WEIGHTS = {400: "400 500", 700: "600 700", 800: "800"}


def font_css() -> str:
    """사이트의 글꼴 목록(src/styles/fonts.css)을 굵기마다 하나씩으로 바꾼다."""
    rules = []
    for face in re.findall(r"@font-face \{(.*?)\n\}", (ROOT / "src/styles/fonts.css").read_text("utf-8"), re.S):
        family = "Pdf Latin" if "Jakarta" in face else "Pdf KR"
        name = re.search(r"/fonts/([\w-]+)\.woff2", face)[1]
        letters = re.search(r"unicode-range: [^;]+;", face)[0]
        for weight, covers in WEIGHTS.items():
            rules.append(
                f"@font-face {{ font-family: '{family}'; src: url('/pdf-fonts/{name}-{weight}.ttf');"
                f" font-weight: {covers}; {letters} }}"
            )
    return "\n".join(rules)


@functools.cache
def fixed_font(name: str, weight: int) -> bytes:
    font = instancer.instantiateVariableFont(TTFont(ROOT / f"public/fonts/{name}.woff2"), {"wght": weight})
    for record in font["name"].names:
        if record.nameID in (1, 4, 6, 16):
            record.string = f"Pdf-{name}-{weight}"
    font.flavor = None
    file = io.BytesIO()
    font.save(file)
    return file.getvalue()


def as_jpeg(file: Path) -> bytes:
    """WebP 사진은 압축이 풀린 채 PDF 에 들어가 파일이 몇 배로 커진다. JPEG 는 그대로 들어간다."""
    image = Image.open(file).convert("RGBA")
    paper = Image.new("RGB", image.size, "white")
    paper.paste(image, mask=image.getchannel("A"))
    paper.thumbnail((1200, 1200), Image.LANCZOS)
    jpeg = io.BytesIO()
    paper.save(jpeg, "JPEG", quality=82, optimize=True)
    return jpeg.getvalue()


# ---- 빌드와 인쇄 ------------------------------------------------------------


class Handler(SimpleHTTPRequestHandler):
    """빌드한 사이트를 보여 주면서 글꼴과 사진만 PDF 에 맞게 바꿔 준다."""

    def do_GET(self) -> None:
        path = self.path.split("?")[0]
        font = re.fullmatch(r"/pdf-fonts/([\w-]+)-(\d+)\.ttf", path)
        if path == "/pdf-fonts/fonts.css":
            self.reply("text/css; charset=utf-8", font_css().encode())
        elif font:
            self.reply("font/ttf", fixed_font(font[1], int(font[2])))
        elif path.endswith(".webp"):
            self.reply("image/jpeg", as_jpeg(Path(self.translate_path(path))))
        else:
            super().do_GET()

    def reply(self, kind: str, body: bytes) -> None:
        self.send_response(200)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def log_message(self, *args) -> None:
        pass


class Server(ThreadingHTTPServer):
    # 브라우저가 사진을 한꺼번에 요청해도 끊기지 않게 한다.
    request_queue_size = 256


def build(site: Path) -> None:
    done = subprocess.run(
        ["node", "node_modules/astro/bin/astro.mjs", "build", "--outDir", str(site)],
        cwd=ROOT,
        env={**os.environ, "PORTFOLIO_PDF": "1"},
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
    )
    if done.returncode:
        sys.exit(done.stdout.decode("utf-8", "replace") + "\n빌드하지 못했습니다.")


def print_pdf(site: Path, work: Path) -> bytes:
    browser = next((path for path in BROWSERS if path and Path(path).is_file()), None)
    if not browser:
        sys.exit("Edge 나 Chrome 을 찾을 수 없습니다. BROWSER_PATH 환경 변수에 실행 파일 경로를 적어 주세요.")

    server = Server(("127.0.0.1", 0), functools.partial(Handler, directory=site))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    file = work / "portfolio.pdf"
    command = [
        browser,
        "--headless=new",
        "--disable-gpu",
        "--no-first-run",
        f"--user-data-dir={work / 'browser'}",
        "--virtual-time-budget=10000",
        "--no-pdf-header-footer",
        f"--print-to-pdf={file}",
        f"http://127.0.0.1:{server.server_port}/{ROUTE}/",
    ]
    try:
        subprocess.run(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120, check=True)
    finally:
        server.shutdown()
    return file.read_bytes()


# ---- 확인 -----------------------------------------------------------------


class Project(NamedTuple):
    number: str
    title: str
    # 차지해야 하는 쪽 수
    sheets: int
    # 상세 페이지의 본문(HTML)
    source: str


def plain(source: str) -> str:
    """HTML 에서 글자만 남긴다. PDF 는 줄을 다르게 나누므로 띄어쓰기도 뺀다."""
    return re.sub(r"\s+", "", html.unescape(re.sub(r"<[^>]+>", "", source)))


def read_projects(page: str) -> list[Project]:
    found = re.findall(r"<template data-source[^>]*>(.*?)</template>.*?<article(.*?)</article>", page, re.S)
    return [
        Project(
            number=f"{index:02}",
            title=html.unescape(re.search(r"<h1[^>]*>(.*?)</h1>", article, re.S)[1]).strip(),
            sheets=len(re.findall(r'<section class="sheet"', article)),
            source=source,
        )
        for index, (source, article) in enumerate(found, start=1)
    ]


def pieces(source: str) -> list[str]:
    """본문을 문단, 목록, 그림 속 글자처럼 PDF 에서 한 덩어리로 놓이는 것끼리 나눈다."""
    # 목록 맨 앞의 굵은 말은 따로 떨어진 자리에 놓이기도 한다.
    source = re.sub(r"(<li[^>]*>\s*<strong>.*?</strong>)", r"\1<p>", source, flags=re.S)
    blocks = r"</?(?:div|p|ul|ol|li|h\d|table|thead|tbody|tr|th|td|figure|figcaption|svg|text|small)\b[^>]*>"
    return [text for text in map(plain, re.split(blocks, source)) if text]


def pages_of(pdf: fitz.Document, project: Project) -> list[int]:
    """쪽 아래에 적힌 '01 동구라미' 같은 이름으로 그 프로젝트가 있는 쪽(0부터)을 찾는다."""
    name = re.compile(rf"^{project.number}\s+{re.escape(project.title)}", re.M)
    footer = fitz.Rect(0, pdf[0].rect.height - 42, pdf[0].rect.width, pdf[0].rect.height)
    return [page.number for page in pdf if name.search(page.get_text(clip=footer))]


def find_problems(pdf: fitz.Document, projects: list[Project]) -> list[str]:
    problems = []

    sizes = Counter()
    for page in pdf:
        for block in page.get_text("dict")["blocks"]:
            for line in block.get("lines", []):
                for span in line["spans"]:
                    sizes[round(span["size"], 1)] += len(span["text"])
    usual = sizes.most_common(1)[0][0]
    if usual != TEXT_SIZE:
        problems.append(
            f"본문 글자가 {TEXT_SIZE}pt 가 아니라 {usual}pt 로 인쇄됐습니다."
            " 쪽보다 넓은 것이 있으면 브라우저가 전체를 줄입니다."
        )

    for project in projects:
        pages = pages_of(pdf, project)
        if len(pages) != project.sheets:
            problems.append(
                f"{project.title}: {project.sheets}쪽에 들어가지 않아 {len(pages)}쪽이 됐습니다."
                " 글을 줄이거나 src/pdf/layout.ts 의 배치를 바꿔 주세요."
            )
            # 쪽이 넘친 곳에서는 문장이 끊겨서 아래 확인이 맞지 않는다.
            continue
        printed = plain("".join(html.escape(pdf[number].get_text()) for number in pages))
        missing = [text for text in pieces(project.source) if text not in printed]
        if missing:
            shown = ", ".join(f"'{text[:30]}'" for text in missing[:5])
            problems.append(f"{project.title}: 본문에는 있고 PDF 에는 없는 글이 {len(missing)}곳 있습니다. {shown}")

    if any(font[2] == "Type3" for page in pdf for font in page.get_fonts()):
        problems.append("굵기를 고정한 글꼴이 쓰이지 않아 글자가 그림처럼(Type 3) 들어갔습니다.")

    if any("127.0.0.1" in link.get("uri", "") for page in pdf for link in page.get_links()):
        problems.append("사이트 안쪽 주소(/로 시작하는 주소)로 된 링크가 있습니다. PDF 에서는 열리지 않습니다.")

    return problems


def main() -> None:
    with tempfile.TemporaryDirectory(prefix="portfolio-pdf-", ignore_cleanup_errors=True) as folder:
        work = Path(folder)
        site = work / "site"
        build(site)
        page = (site / ROUTE / "index.html").read_text("utf-8")
        data = print_pdf(site, work)

    pdf = fitz.open(stream=data, filetype="pdf")
    projects = read_projects(page)
    problems = find_problems(pdf, projects)
    if problems:
        DRAFT_FILE.write_bytes(data)
        lines = "\n".join(f"- {problem}" for problem in problems)
        sys.exit(f"사이트의 PDF 를 바꾸지 않았습니다.\n{lines}\n인쇄된 모습: {DRAFT_FILE}")

    title = html.unescape(re.search(r"<title>(.*?)</title>", page)[1])
    author, source = (re.search(rf'<meta name="{name}" content="([^"]*)"', page)[1] for name in ("author", "source"))
    # 적지 않은 값은 그대로 남으므로, 만든 컴퓨터의 정보는 빈 값으로 지운다.
    pdf.set_metadata({"title": title, "author": html.unescape(author), "creator": "", "producer": ""})
    # 책갈피
    pdf.set_toc([[1, "소개", 1], *([1, project.title, pages_of(pdf, project)[0] + 1] for project in projects)])
    data = pdf.tobytes(garbage=3, deflate=True)
    PDF_FILE.write_bytes(data)

    info = {"version": hashlib.sha256(data).hexdigest()[:12], "source": source}
    DATA_FILE.write_text(json.dumps(info, indent=2) + "\n", "utf-8", newline="\n")
    print(f"PDF {len(pdf)}쪽, {len(data) / 1e6:.1f}MB, 판 {info['version']} -> {PDF_FILE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
