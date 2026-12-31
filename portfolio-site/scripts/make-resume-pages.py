"""이력서 PDF 를 사이트에 넣는다.

    python scripts/make-resume-pages.py "<이력서 PDF 경로>"

- PDF 를 public/resume.pdf 로 복사한다. 이력서 페이지(/resume)의 다운로드 단추가 이 파일을 받는다.
- 사람인에서 받은 PDF 는 첨부한 파일 이름에 사람인 내려받기 주소가 걸려 있다. 로그인한 사람만 열 수 있으므로,
  포트폴리오 파일의 링크는 사이트에 있는 포트폴리오 PDF 의 주소로 바꾼다. 다른 첨부 파일이면 알려 주기만 한다.
- 쪽마다 그림(SVG)을 만들어 public/resume-pages 에 넣는다. 폴더의 쪽 그림은 매번 지우고 다시 만든다.
  글자를 선(벡터)으로 옮긴 그림이라 휴대폰에서 확대해도 흐려지지 않는다.
- PDF 크기, 판 번호, 쪽 크기를 src/data/resume.json 에 적는다. drive 주소처럼 직접 적은 값은 그대로 둔다.
  판 번호는 PDF 내용에서 만든 짧은 값이다. 페이지가 쪽 그림과 PDF 의 주소 끝에 붙여서(?v=...),
  이력서를 바꾸면 주소도 달라진다. 방문자의 브라우저가 저장해 둔 예전 파일을 다시 쓰지 않게 하려는 것이다.

필요한 것: Python 3.9 이상, PyMuPDF

    pip install pymupdf
"""
import hashlib
import json
import sys
from pathlib import Path

import fitz  # PyMuPDF

ROOT = Path(__file__).resolve().parent.parent
PDF_FILE = ROOT / "public" / "resume.pdf"
PAGES_DIR = ROOT / "public" / "resume-pages"
DATA_FILE = ROOT / "src" / "data" / "resume.json"

ATTACHMENT = "saramin.co.kr/webfile/"  # 로그인해야 열리는 사람인 첨부 파일 주소
PORTFOLIO_URL = "https://2jang.dev/portfolio.pdf"


def write_text(path: Path, text: str) -> int:
    """줄바꿈을 바꾸지 않고(LF) 저장하고, 저장한 크기를 돌려준다."""
    with open(path, "w", encoding="utf-8", newline="\n") as file:
        file.write(text)
    return path.stat().st_size


def open_attachment_links(data: bytes) -> bytes:
    """로그인해야 열리는 포트폴리오 파일 링크를 누구나 열 수 있는 주소로 바꾼다. 바꿀 링크가 없으면 PDF 를 그대로 돌려준다."""
    document = fitz.open(stream=data, filetype="pdf")
    changed = False
    for number, page in enumerate(document, start=1):
        for link in page.get_links():
            if ATTACHMENT not in link.get("uri", ""):
                continue
            name = " ".join(page.get_textbox(link["from"]).split())
            if "포트폴리오" in name:
                document.xref_set_key(link["xref"], "A/URI", fitz.get_pdf_str(PORTFOLIO_URL))
                changed = True
                print(f"{number}쪽 '{name}' 의 링크를 {PORTFOLIO_URL} 로 바꿨습니다.")
            else:
                print(f"{number}쪽 '{name}' 의 링크는 사람인에 로그인해야 열립니다. 바꿀 주소가 없어 그대로 두었습니다.")
    # no_new_id: 같은 PDF 를 다시 넣어도 판 번호가 달라지지 않게 한다.
    return document.tobytes(no_new_id=True) if changed else data


def main() -> None:
    if len(sys.argv) != 2 or not Path(sys.argv[1]).is_file():
        sys.exit('이력서 PDF 를 찾을 수 없습니다. 사용법: python scripts/make-resume-pages.py "<이력서 PDF 경로>"')

    data = open_attachment_links(Path(sys.argv[1]).read_bytes())
    document = fitz.open(stream=data, filetype="pdf")

    PAGES_DIR.mkdir(parents=True, exist_ok=True)
    for old in PAGES_DIR.glob("page-*.*"):
        old.unlink()

    pages = []
    image_bytes = 0
    for number, page in enumerate(document, start=1):
        # 글자를 글꼴 이름이 아니라 선으로 옮긴다. 보는 쪽에 그 글꼴이 없어도 똑같이 보인다.
        svg = page.get_svg_image(matrix=fitz.Identity, text_as_path=True)
        image_bytes += write_text(PAGES_DIR / f"page-{number}.svg", svg)
        pages.append({"width": round(page.rect.width), "height": round(page.rect.height)})

    PDF_FILE.write_bytes(data)

    made = {"bytes": len(data), "version": hashlib.sha256(data).hexdigest()[:12], "pages": pages}
    info = json.loads(DATA_FILE.read_text(encoding="utf-8")) if DATA_FILE.exists() else {}
    # 직접 적은 값(drive)을 앞에 두고, 스크립트가 만드는 값은 늘 같은 순서로 적는다.
    info = {**{key: value for key, value in info.items() if key not in made}, **made}
    write_text(DATA_FILE, json.dumps(info, ensure_ascii=False, indent=2) + "\n")

    print(f"PDF {len(data):,} bytes, {len(pages)}쪽, 판 {made['version']} -> {PDF_FILE.relative_to(ROOT)}")
    print(f"쪽 그림 {len(pages)}장, 모두 {image_bytes / 1024:.0f}KB -> {PAGES_DIR.relative_to(ROOT)}")
    if not info.get("drive"):
        print(f"{DATA_FILE.relative_to(ROOT)} 의 drive 에 Google Drive 주소를 적어야 합니다.")


if __name__ == "__main__":
    main()
