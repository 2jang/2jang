"""한글 글꼴(Pretendard 가변 글꼴)을 여러 파일로 나눠 public/fonts 에 넣는다.

  python scripts/make-fonts.py "<Pretendard 가변 글꼴 경로(.woff2 또는 .ttf)>"

Pretendard 가변 글꼴은 파일 하나가 약 2MB 라서 그대로 쓰면 첫 화면의 글자가 늦게 바뀐다.
  - 00 번 파일에는 영문·숫자·기호와 이 사이트에 실제로 쓴 한글만 넣는다. 보통 이 파일만 받는다.
  - 나머지 한글은 01 번부터 순서대로 나눠 넣는다. 글을 고치다 00 번에 없는 글자를 쓰면 브라우저가
    그 글자가 든 파일만 더 받는다. 글을 많이 바꿨으면 이 스크립트를 다시 실행해 00 번을 새로 만든다.

src/styles/fonts.css 도 함께 만든다. 이 파일은 직접 고치지 않는다. 다 만드는 데 20초쯤 걸린다.

글꼴의 라이선스(SIL OFL 1.1)는 고친 글꼴에 'Pretendard' 라는 이름을 쓰지 못하게 하므로 이름을 바꿔 넣는다.
필요한 것: pip install fonttools brotli
"""

import shutil
import sys
import tempfile
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONT_DIR = ROOT / 'public' / 'fonts'
CSS_FILE = ROOT / 'src' / 'styles' / 'fonts.css'

FAMILY = 'Portfolio Sans KR'
PREFIX = 'portfolio-sans-kr'
# 사이트에서 쓰는 굵기만 남긴다.
WEIGHTS = (400, 800)
# 나머지 한글을 나누는 개수
BLOCKS = 16

HANGUL = range(0xAC00, 0xD7A4)
# 00 번에 늘 넣는 글자: 영문, 문장 부호, 화살표, 원 숫자, 도형, 한글 자모, 전각 문장 부호
ALWAYS = [
    range(0x20, 0x7F),
    range(0xA0, 0x100),
    range(0x2010, 0x2028),
    range(0x2030, 0x203B),
    range(0x20A9, 0x20AD),
    range(0x2190, 0x219A),
    range(0x2460, 0x2474),
    range(0x25A0, 0x2606),
    range(0x3000, 0x3012),
    range(0x3131, 0x318F),
]
# 사이트에 쓴 글자를 찾는 곳
TEXT_FILES = ['src/**/*.astro', 'src/**/*.mdx', 'src/**/*.ts', 'src/**/*.json', 'functions/**/*.js']


def used_characters() -> set[int]:
    text = ''.join(file.read_text('utf-8') for pattern in TEXT_FILES for file in ROOT.glob(pattern))
    return {ord(char) for char in text}


def css_range(codes: list[int]) -> str:
    """[0xAC00, 0xAC01, 0xAC04] -> 'U+AC00-AC01,U+AC04'"""
    runs: list[list[int]] = []
    for code in codes:
        if runs and code == runs[-1][1] + 1:
            runs[-1][1] = code
        else:
            runs.append([code, code])
    return ','.join(f'U+{a:X}' if a == b else f'U+{a:X}-{b:X}' for a, b in runs)


def rename(font: TTFont) -> None:
    names = {1: FAMILY, 3: f'{PREFIX};1.309', 4: FAMILY, 6: FAMILY.replace(' ', ''), 16: FAMILY, 25: FAMILY.replace(' ', '')}
    for record in font['name'].names:
        if record.nameID in names:
            record.string = names[record.nameID]


def make(job: tuple[str, str, list[int]]) -> int:
    source, target, codes = job
    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = [*options.layout_features, 'tnum']
    options.name_IDs = ['*']
    options.name_languages = ['*']
    font = subset.load_font(source, options)
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=codes)
    subsetter.subset(font)
    font = instancer.instantiateVariableFont(font, {'wght': WEIGHTS})
    rename(font)
    font.flavor = 'woff2'
    font.save(target)
    return Path(target).stat().st_size


def main() -> None:
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    font = TTFont(sys.argv[1])
    available = set(font.getBestCmap())

    basic = {code for part in ALWAYS for code in part} | used_characters()
    groups = [sorted(basic & available)]
    size = -(-len(HANGUL) // BLOCKS)
    for start in range(0, len(HANGUL), size):
        block = HANGUL[start : start + size]
        groups.append([code for code in block if code in available and code not in basic])

    files = [FONT_DIR / f'{PREFIX}-{index:02}.woff2' for index in range(len(groups))]
    with tempfile.TemporaryDirectory() as work:
        # woff2 는 읽을 때마다 압축을 푸는 데 오래 걸려서 한 번만 풀어 두고 나눠 쓴다.
        source = Path(work) / 'source.ttf'
        font.flavor = None
        font.save(source, reorderTables=False)
        jobs = [(str(source), str(Path(work) / file.name), codes) for file, codes in zip(files, groups)]
        with ProcessPoolExecutor() as pool:
            sizes = list(pool.map(make, jobs))
        # 모두 만든 뒤에 바꿔 넣는다. 도중에 멈춰도 쓰던 글꼴은 그대로 남는다.
        FONT_DIR.mkdir(parents=True, exist_ok=True)
        for old in FONT_DIR.glob(f'{PREFIX}-*.woff2'):
            old.unlink()
        for file in files:
            shutil.copyfile(Path(work) / file.name, file)

    faces = [
        '/* 글꼴. scripts/make-fonts.py 가 만든다. 직접 고치지 않는다. */',
        '@font-face {\n'
        "  font-family: 'Plus Jakarta Sans';\n"
        "  src: url('/fonts/plus-jakarta-sans.woff2') format('woff2');\n"
        '  font-weight: 200 800;\n'
        '  font-display: swap;\n'
        '  /* 띄어쓰기(U+20, U+A0)는 폭이 좁아서 빼고 한글 글꼴의 것을 쓴다. 넣으면 한글 제목이 붙어 보인다. */\n'
        '  unicode-range: U+21-9F,U+A1-2FFF;\n'
        '}',
        '/* 같은 글자가 여러 파일에 해당하면 브라우저는 아래에 적힌 것부터 쓴다. 그래서 00 번을 맨 뒤에 둔다. */',
    ]
    for file, codes in [*zip(files[1:], groups[1:]), (files[0], groups[0])]:
        # 01 번부터는 이어진 범위로 짧게 적는다. 그 사이의 00 번 글자는 00 번이 먼저 맡는다.
        text = css_range(codes) if file is files[0] else f'U+{codes[0]:X}-{codes[-1]:X}'
        faces.append(
            '@font-face {\n'
            f"  font-family: '{FAMILY}';\n"
            f"  src: url('/fonts/{file.name}') format('woff2');\n"
            f'  font-weight: {WEIGHTS[0]} {WEIGHTS[1]};\n'
            '  font-display: swap;\n'
            f'  unicode-range: {text};\n'
            '}'
        )
    CSS_FILE.write_text('\n'.join(faces) + '\n', 'utf-8', newline='\n')

    hangul = sum(code in HANGUL for code in groups[0])
    print(f'{files[0].name}  {sizes[0] / 1024:.0f}KB  한글 {hangul}자, 그 밖의 글자 {len(groups[0]) - hangul}자')
    print(f'나머지 {len(sizes) - 1}개  {min(sizes[1:]) / 1024:.0f}~{max(sizes[1:]) / 1024:.0f}KB')


if __name__ == '__main__':
    main()
