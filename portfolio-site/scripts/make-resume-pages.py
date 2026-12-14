"""이력서 PDF 를 사이트에 넣는다.

    python scripts/make-resume-pages.py "<이력서 PDF 경로>"

- PDF 를 public/resume.pdf 로 복사한다. 이력서 페이지(/resume)의 다운로드 단추가 이 파일을 받는다.
- 쪽마다 그림(SVG)을 만들어 public/resume-pages 에 넣는다. 폴더의 쪽 그림은 매번 지우고 다시 만든다.
  글자를 선(벡터)으로 옮긴 그림이라 휴대폰에서 확대해도 흐려지지 않는다.
- PDF 크기와 쪽 크기를 src/data/resume.json 에 적는다. drive 주소처럼 직접 적은 값은 그대로 둔다.

필요한 것: Python 3.9 이상, PyMuPDF

    pip install pymupdf
"""
import json
import sys
from pathlib import Path

import fitz  # PyMuPDF

ROOT = Path(__file__).resolve().parent.parent
PDF_FILE = ROOT / "public" / "resume.pdf"
PAGES_DIR = ROOT / "public" / "resume-pages"
DATA_FILE = ROOT / "src" / "data" / "resume.json"


def write_text(path: Path, text: str) -> int:
    """줄바꿈을 바꾸지 않고(LF) 저장하고, 저장한 크기를 돌려준다."""
    with open(path, "w", encoding="utf-8", newline="\n") as file:
        file.write(text)
    return path.stat().st_size


def main() -> None:
    if len(sys.argv) != 2 or not Path(sys.argv[1]).is_file():
        sys.exit('이력서 PDF 를 찾을 수 없습니다. 사용법: python scripts/make-resume-pages.py "<이력서 PDF 경로>"')

    data = Path(sys.argv[1]).read_bytes()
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

    info = json.loads(DATA_FILE.read_text(encoding="utf-8")) if DATA_FILE.exists() else {}
    info.update({"bytes": len(data), "pages": pages})
    write_text(DATA_FILE, json.dumps(info, ensure_ascii=False, indent=2) + "\n")

    print(f"PDF {len(data):,} bytes, {len(pages)}쪽 -> {PDF_FILE.relative_to(ROOT)}")
    print(f"쪽 그림 {len(pages)}장, 모두 {image_bytes / 1024:.0f}KB -> {PAGES_DIR.relative_to(ROOT)}")
    if not info.get("drive"):
        print(f"{DATA_FILE.relative_to(ROOT)} 의 drive 에 Google Drive 주소를 적어야 합니다.")


if __name__ == "__main__":
    main()
