"""Generate and update custom 2jang.dev dark-lime SVG assets for the GitHub Profile README.

Can be run locally (uses `gh api graphql` if GITHUB_TOKEN is unset) or in GitHub Actions
(uses `GITHUB_TOKEN` against https://api.github.com/graphql).
"""
from __future__ import annotations

import datetime as dt
import html
import json
import os
import subprocess
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "profile"

FONT_SANS = "-apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Malgun Gothic', 'Noto Sans KR', 'Segoe UI', sans-serif"
FONT_MONO = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', monospace"

# Exclude markup-only languages and teammate-built frontend bundle repos from language breakdown
EXCLUDED_LANGS = {"HTML", "CSS", "SCSS", "Jupyter Notebook", "Mako", "Batchfile", "Dockerfile"}
EXCLUDED_REPOS = {"USW-Circle-Link-APP", "USW-Circle-Link-Web", "timetable-frontend", "WashCall-Web"}

LANG_COLORS = {
    "Python": "#3572A5",
    "Java": "#F89820",
    "JavaScript": "#F1E05A",
    "TypeScript": "#3178C6",
    "Kotlin": "#A97BFF",
    "Shell": "#89E051",
    "PLpgSQL": "#336791",
    "C++": "#F34B7D",
    "Astro": "#FF5D01",
    "MDX": "#FCB32C",
}


def graphql(query: str) -> dict:
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token:
        payload = json.dumps({"query": query}).encode("utf-8")
        req = urllib.request.Request(
            "https://api.github.com/graphql",
            data=payload,
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": "application/json",
                "User-Agent": "2jang-profile-updater",
            },
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
    out = subprocess.check_output(["gh", "api", "graphql", "-f", f"query={query}"], text=True, encoding="utf-8")
    return json.loads(out)


def fetch_github_stats(login: str = "2jang") -> dict:
    now_year = dt.datetime.now(dt.timezone.utc).year
    start_year = 2024
    year_blocks = []
    for y in range(start_year, max(now_year, 2026) + 1):
        year_blocks.append(
            f'y{y}: contributionsCollection(from: "{y}-01-01T00:00:00Z", to: "{y}-12-31T23:59:59Z") {{'
            f" totalCommitContributions contributionCalendar {{ totalContributions }} }}"
        )
    years_gql = "\n    ".join(year_blocks)
    query = f"""query {{
  user(login: "{login}") {{
    {years_gql}
    pullRequests {{ totalCount }}
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {{
      totalCount
      nodes {{
        name
        languages(first: 10, orderBy: {{field: SIZE, direction: DESC}}) {{
          edges {{ size node {{ name color }} }}
        }}
      }}
    }}
  }}
}}"""
    user = graphql(query)["data"]["user"]
    commits = 0
    contribs = 0
    end_year = max(now_year, 2026)
    for y in range(start_year, end_year + 1):
        block = user.get(f"y{y}") or {}
        commits += block.get("totalCommitContributions", 0)
        contribs += (block.get("contributionCalendar") or {}).get("totalContributions", 0)

    lang_bytes: dict[str, int] = {}
    for repo in user["repositories"]["nodes"]:
        if repo["name"] in EXCLUDED_REPOS:
            continue
        for edge in repo["languages"]["edges"]:
            name = edge["node"]["name"]
            if name in EXCLUDED_LANGS:
                continue
            lang_bytes[name] = lang_bytes.get(name, 0) + edge["size"]

    total_bytes = sum(lang_bytes.values()) or 1
    top_langs = sorted(lang_bytes.items(), key=lambda x: -x[1])[:5]
    top_sum = sum(b for _, b in top_langs) or 1
    langs = [
        {
            "name": name,
            "pct": round(size * 100.0 / top_sum, 1),
            "color": LANG_COLORS.get(name, "#8b949e"),
        }
        for name, size in top_langs
    ]
    # Ensure exact 100.0 sum for progress bar segments
    if langs:
        diff = round(100.0 - sum(item["pct"] for item in langs), 1)
        langs[0]["pct"] = round(langs[0]["pct"] + diff, 1)

    return {
        "year_range": f"{start_year}–{end_year}",
        "commits": commits,
        "prs": user["pullRequests"]["totalCount"],
        "contribs": contribs,
        "repos": user["repositories"]["totalCount"],
        "langs": langs,
    }


def write_svg(filename: str, content: str) -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    path = OUT_DIR / filename
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(content.strip() + "\n")


def build_hero_svg() -> str:
    services = [
        ("donggurami-api", "Spring Boot 3", "0s"),
        ("hwaseong-api", "FastAPI · Async", "0.4s"),
        ("privacy-lens", "FastAPI · OCR", "0.8s"),
        ("washcall-api", "FastAPI · WS", "1.2s"),
    ]
    rows_svg = []
    for idx, (name, stack, delay) in enumerate(services):
        ry = 116 + idx * 26
        rows_svg.append(
            f"""
    <circle cx="592" cy="{ry - 4}" r="3.2" fill="#b8f66a" class="pulse" style="animation-delay:{delay}"/>
    <text x="604" y="{ry}" fill="#dfe6dc" font-family="{FONT_MONO}" font-size="11.5" font-weight="600">{html.escape(name)}</text>
    <text x="844" y="{ry}" fill="#8e9a8c" font-family="{FONT_MONO}" font-size="11" text-anchor="end">{html.escape(stack)}</text>"""
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="896" height="252" viewBox="0 0 896 252" role="img" aria-label="조현우 · Backend Developer (2jang.dev)">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#131814"/>
      <stop offset="100%" stop-color="#0d110e"/>
    </linearGradient>
    <radialGradient id="glow" cx="78%" cy="22%" r="52%">
      <stop offset="0%" stop-color="#b8f66a" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#b8f66a" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M 44 0 L 0 0 0 44" fill="none" stroke="#5c6b55" stroke-opacity="0.16" stroke-width="1"/>
    </pattern>
    <linearGradient id="gridMaskGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="35%" stop-color="#444444"/>
      <stop offset="75%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="#bbbbbb"/>
    </linearGradient>
    <mask id="gridMask">
      <rect width="896" height="252" fill="url(#gridMaskGrad)"/>
    </mask>
  </defs>
  <style>
    @keyframes blink {{
      0%, 48% {{ opacity: 1; }}
      52%, 100% {{ opacity: 0.15; }}
    }}
    @keyframes pulse {{
      0%, 100% {{ opacity: 1; }}
      50% {{ opacity: 0.35; }}
    }}
    .cursor {{ animation: blink 1.25s infinite; }}
    .pulse {{ animation: pulse 2.4s ease-in-out infinite; }}
    @media (prefers-reduced-motion: reduce) {{
      .cursor, .pulse {{ animation: none; }}
    }}
  </style>

  <rect x="0.5" y="0.5" width="895" height="251" rx="14" fill="url(#bg)" stroke="#2e382e"/>
  <rect x="1" y="1" width="894" height="250" rx="13.5" fill="url(#grid)" mask="url(#gridMask)"/>
  <rect x="1" y="1" width="894" height="250" rx="13.5" fill="url(#glow)"/>

  <!-- Top brand & live badge -->
  <rect x="34" y="24" width="28" height="28" rx="6.5" fill="#b8f66a"/>
  <path d="m43 33 4.5 5-4.5 5m7 0h5.5" fill="none" stroke="#14210b" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="71" y="43" fill="#f0f4ec" font-family="{FONT_SANS}" font-size="17" font-weight="750" letter-spacing="-0.5">2jang<tspan fill="#b8f66a">.</tspan>dev</text>

  <rect x="694" y="24" width="168" height="26" rx="13" fill="#162016" stroke="#3c4f33"/>
  <circle cx="711" cy="37" r="3.6" fill="#b8f66a" class="pulse"/>
  <text x="722" y="41" fill="#b8f66a" font-family="{FONT_MONO}" font-size="11" font-weight="700" letter-spacing="0.4">8 SERVICES LIVE</text>

  <!-- Left headline & intro -->
  <rect x="34" y="77" width="22" height="2" fill="#b8f66a"/>
  <text x="64" y="82" fill="#b8f66a" font-family="{FONT_MONO}" font-size="11" font-weight="700" letter-spacing="1.6">ENGINEERING PORTFOLIO</text>

  <text x="34" y="132" fill="#f2f5ef" font-family="{FONT_SANS}" font-size="45" font-weight="800" letter-spacing="-1.6">Backend Developer<tspan fill="#b8f66a">.</tspan></text>
  <rect x="433" y="125" width="13" height="4" rx="1.5" fill="#b8f66a" class="cursor"/>

  <text x="34" y="166" fill="#eef3ea" font-family="{FONT_SANS}" font-size="15" font-weight="700">조현우 <tspan fill="#6c786a" font-weight="400">|</tspan> <tspan fill="#b9c3b6" font-weight="500">Java(Spring Boot) · Python(FastAPI) 백엔드 개발자</tspan></text>
  <text x="34" y="190" fill="#929e90" font-family="{FONT_SANS}" font-size="13.2">API·DB 개발부터 배포 자동화와 실서비스 운영, 보안 점검까지 직접 경험했습니다.</text>

  <!-- Award & major chips -->
  <g transform="translate(34, 208)">
    <rect x="0" y="0" width="168" height="23" rx="5" fill="#171f17" stroke="#344231"/>
    <text x="84" y="15.5" fill="#d7e1d3" font-family="{FONT_SANS}" font-size="11.2" font-weight="600" text-anchor="middle">2025 ICT 해커톤 대상</text>

    <rect x="176" y="0" width="198" height="23" rx="5" fill="#171f17" stroke="#344231"/>
    <text x="275" y="15.5" fill="#d7e1d3" font-family="{FONT_SANS}" font-size="11.2" font-weight="600" text-anchor="middle">2026 바이브코딩 해커톤 우수상</text>

    <rect x="382" y="0" width="140" height="23" rx="5" fill="#171f17" stroke="#344231"/>
    <text x="452" y="15.5" fill="#a8b4a5" font-family="{FONT_SANS}" font-size="11.2" font-weight="500" text-anchor="middle">수원대 정보보호 전공</text>
  </g>

  <!-- Right runtime services terminal panel -->
  <rect x="572" y="72" width="290" height="159" rx="10" fill="#141a15" stroke="#313c31"/>
  <line x1="572" y1="96" x2="862" y2="96" stroke="#263026"/>
  <circle cx="587" cy="84" r="3" fill="#3a4639"/>
  <circle cx="598" cy="84" r="3" fill="#3a4639"/>
  <circle cx="609" cy="84" r="3" fill="#3a4639"/>
  <text x="846" y="88" fill="#7f8c7d" font-family="{FONT_MONO}" font-size="10.5" text-anchor="end">status.2jang.dev</text>
  {"".join(rows_svg)}
</svg>"""


def build_button_svg(label: str, width: int, primary: bool = False, dot: bool = False) -> str:
    if primary:
        bg, border, fg, weight = "#b8f66a", "#b8f66a", "#131f0a", "700"
    else:
        bg, border, fg, weight = "#161b17", "#3a4539", "#e6ece2", "600"

    dot_svg = ""
    text_x = width / 2
    if dot:
        dot_svg = f'<circle cx="18" cy="18" r="3.5" fill="#b8f66a"/>'
        text_x = (width + 12) / 2

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="36" viewBox="0 0 {width} 36" role="img" aria-label="{html.escape(label)}">
  <rect x="0.5" y="0.5" width="{width - 1}" height="35" rx="7" fill="{bg}" stroke="{border}"/>
  {dot_svg}
  <text x="{text_x}" y="22.5" fill="{fg}" font-family="{FONT_SANS}" font-size="13" font-weight="{weight}" text-anchor="middle">{html.escape(label)}</text>
</svg>"""


def build_stats_svg(stats: dict) -> str:
    tiles = [
        (f"{stats['commits']:,}", f"Commits ({stats['year_range']})", "#f2f5ef", 20, 56),
        (f"{stats['prs']:,}", "Pull Requests", "#b8f66a", 226, 56),
        (f"{stats['contribs']:,}", "Total Contributions", "#f2f5ef", 20, 126),
        (f"{stats['repos']:,}", "Public Repositories", "#f2f5ef", 226, 126),
    ]
    tiles_svg = []
    for val, label, color, tx, ty in tiles:
        tiles_svg.append(
            f"""
  <rect x="{tx}" y="{ty}" width="194" height="58" rx="8" fill="#111612" stroke="#273027"/>
  <text x="{tx + 16}" y="{ty + 27}" fill="{color}" font-family="{FONT_SANS}" font-size="21" font-weight="800" letter-spacing="-0.5">{html.escape(val)}</text>
  <text x="{tx + 16}" y="{ty + 46}" fill="#8e9a8c" font-family="{FONT_SANS}" font-size="11.5" font-weight="500">{html.escape(label)}</text>"""
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="440" height="202" viewBox="0 0 440 202" role="img" aria-label="GitHub Activity">
  <rect x="0.5" y="0.5" width="439" height="201" rx="12" fill="#161b17" stroke="#2f382f"/>
  <text x="20" y="33" fill="#b8f66a" font-family="{FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.2">// GITHUB ACTIVITY</text>
  <text x="420" y="33" fill="#7d897b" font-family="{FONT_MONO}" font-size="11" text-anchor="end">@2jang</text>
  {"".join(tiles_svg)}
</svg>"""


def build_langs_svg(stats: dict) -> str:
    langs = stats["langs"]
    bar_x, bar_y, bar_w, bar_h = 20, 56, 400, 12
    segs = []
    cur_x = float(bar_x)
    for item in langs:
        w = max(4.0, bar_w * (item["pct"] / 100.0))
        segs.append(f'<rect x="{cur_x:.2f}" y="{bar_y}" width="{w:.2f}" height="{bar_h}" fill="{item["color"]}"/>')
        cur_x += w

    backend_pct = round(sum(i["pct"] for i in langs if i["name"] in {"Python", "Java", "Kotlin", "PLpgSQL"}))

    legend = []
    for idx, item in enumerate(langs):
        col = idx % 2
        row = idx // 2
        lx = 24 + col * 204
        ly = 95 + row * 26
        legend.append(
            f"""
  <circle cx="{lx}" cy="{ly - 4}" r="4.5" fill="{item['color']}"/>
  <text x="{lx + 13}" y="{ly}" fill="#e2e8df" font-family="{FONT_SANS}" font-size="12.5" font-weight="600">{html.escape(item['name'])}</text>
  <text x="{lx + 178}" y="{ly}" fill="#97a395" font-family="{FONT_MONO}" font-size="12" text-anchor="end">{item['pct']:.1f}%</text>"""
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="440" height="202" viewBox="0 0 440 202" role="img" aria-label="Top Languages">
  <defs>
    <clipPath id="barClip">
      <rect x="{bar_x}" y="{bar_y}" width="{bar_w}" height="{bar_h}" rx="6"/>
    </clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="439" height="201" rx="12" fill="#161b17" stroke="#2f382f"/>
  <text x="20" y="33" fill="#b8f66a" font-family="{FONT_MONO}" font-size="11.5" font-weight="700" letter-spacing="1.2">// TOP LANGUAGES</text>
  <rect x="318" y="18" width="102" height="21" rx="5" fill="#1c261b" stroke="#3d5133"/>
  <text x="369" y="32.5" fill="#b8f66a" font-family="{FONT_MONO}" font-size="10.8" font-weight="700" text-anchor="middle">Backend {backend_pct}%</text>

  <rect x="{bar_x}" y="{bar_y}" width="{bar_w}" height="{bar_h}" rx="6" fill="#232b24"/>
  <g clip-path="url(#barClip)">
    {"".join(segs)}
  </g>
  {"".join(legend)}
  <text x="20" y="185" fill="#6d796b" font-family="{FONT_SANS}" font-size="10.8">HTML·CSS 및 팀원 프론트 빌드 저장소 제외 · GitHub Actions 자동 집계</text>
</svg>"""


def build_project_card_svg(
    domain: str,
    meta: str,
    title: str,
    subtitle: str,
    bullets: list[str],
    chips: list[str],
) -> str:
    bullets_svg = []
    for idx, b in enumerate(bullets):
        by = 126 + idx * 23
        bullets_svg.append(
            f"""
  <rect x="22" y="{by - 8}" width="4.5" height="4.5" rx="1" fill="#b8f66a"/>
  <text x="34" y="{by}" fill="#d4ddd1" font-family="{FONT_SANS}" font-size="12.3" font-weight="500">{html.escape(b)}</text>"""
        )

    chips_svg = []
    cx = 22
    for ch in chips:
        # Estimate monospace chip width cleanly
        cw = max(48, round(len(ch) * 7.2 + 18))
        chips_svg.append(
            f"""
  <rect x="{cx}" y="175" width="{cw}" height="22" rx="4.5" fill="#1e251e" stroke="#364035"/>
  <text x="{cx + cw / 2}" y="189.5" fill="#c8d2c5" font-family="{FONT_MONO}" font-size="10.8" font-weight="500" text-anchor="middle">{html.escape(ch)}</text>"""
        )
        cx += cw + 6

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="440" height="214" viewBox="0 0 440 214" role="img" aria-label="{html.escape(title)}">
  <rect x="0.5" y="0.5" width="439" height="213" rx="12" fill="#161b17" stroke="#313a31"/>
  <text x="22" y="29" fill="#9fd956" font-family="{FONT_MONO}" font-size="10.8" font-weight="700" letter-spacing="0.9">{html.escape(domain)}</text>
  <text x="418" y="29" fill="#889486" font-family="{FONT_SANS}" font-size="11.2" text-anchor="end">{html.escape(meta)}</text>

  <text x="22" y="59" fill="#f2f5ef" font-family="{FONT_SANS}" font-size="19.5" font-weight="750" letter-spacing="-0.5">{html.escape(title)}</text>
  <text x="22" y="81" fill="#98a496" font-family="{FONT_SANS}" font-size="12.5">{html.escape(subtitle)}</text>

  <line x1="22" y1="97" x2="418" y2="97" stroke="#262f26"/>
  {"".join(bullets_svg)}

  {"".join(chips_svg)}
  <text x="418" y="190" fill="#b8f66a" font-family="{FONT_SANS}" font-size="12" font-weight="700" text-anchor="end">상세 보기 ↗</text>
</svg>"""


def build_all_projects_banner_svg() -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="896" height="54" viewBox="0 0 896 54" role="img" aria-label="전체 8개 프로젝트와 문제 해결 과정 보기 (2jang.dev)">
  <rect x="0.5" y="0.5" width="895" height="53" rx="10" fill="#151c16" stroke="#3f5332"/>
  <rect x="20" y="15" width="24" height="24" rx="5.5" fill="#212d1d" stroke="#4c6438"/>
  <path d="m32 21 6 3.3-6 3.3-6-3.3 6-3.3Zm-6 6 6 3.3 6-3.3m-12 2.8 6 3.3 6-3.3" fill="none" stroke="#b8f66a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="56" y="31.5" fill="#e8eee5" font-family="{FONT_SANS}" font-size="14" font-weight="650">전체 8개 프로젝트의 서버 구조도 · 트러블슈팅 사례 · 라이브 데모 보러 가기</text>
  <rect x="736" y="12" width="140" height="30" rx="6.5" fill="#b8f66a"/>
  <text x="806" y="31" fill="#131f0a" font-family="{FONT_SANS}" font-size="13" font-weight="750" text-anchor="middle">2jang.dev 열기 ↗</text>
</svg>"""


def main() -> None:
    stats = fetch_github_stats("2jang")
    write_svg("hero.svg", build_hero_svg())
    write_svg("btn-portfolio.svg", build_button_svg("포트폴리오 · 2jang.dev ↗", 192, primary=True))
    write_svg("btn-resume.svg", build_button_svg("이력서 · Resume", 142))
    write_svg("btn-status.svg", build_button_svg("서버 상태 · Status", 156, dot=True))
    write_svg("btn-email.svg", build_button_svg("jakeecc@naver.com", 164))

    write_svg("stats.svg", build_stats_svg(stats))
    write_svg("langs.svg", build_langs_svg(stats))

    cards = [
        (
            "card-donggurami.svg",
            "CAMPUS PLATFORM",
            "2025.05 ~ 2025.12 · 2기 백엔드 팀장",
            "동구라미",
            "중앙동아리 31개·학생 508명이 이용한 수원대 동아리 모집 플랫폼",
            [
                "1기 Spring Boot 서버(API 81개·테이블 22개) 유지보수·웹 전환",
                "중복 지원 방지 DB 제약 설계 · 당일 210명 현장 인증 처리",
            ],
            ["Spring Boot 3", "JPA", "MySQL", "Redis"],
        ),
        (
            "card-hwaseong.svg",
            "CIVIC TECH · 2차 예선 진출",
            "2026.08 · 팀장 · 백엔드",
            "화성시 교통 수요·공급 대시보드",
            "1km 격자 786칸 버스 부족 분석 및 정류장·증편 효과 시뮬레이션",
            [
                "비동기 처리·세마포어 동시 실행 제한으로 조회 응답 멈춤 방지",
                "AI 보고서 수치 검증 및 실패 시 자동 복구되는 데이터 교체",
            ],
            ["FastAPI", "Docker", "GitHub Actions"],
        ),
        (
            "card-privacy-lens.svg",
            "COMPUTER VISION",
            "2026.09 ~ 2026.12 · 백엔드 · 배포",
            "Privacy Lens",
            "사진 속 택배 송장·신분증 개인정보 무저장 탐지·마스킹 서비스",
            [
                "작업 대기열 게이트웨이 · 전용 스레드 추론 엔진 격리로 충돌 해결",
                "GPU 적용·판단 모델 교체로 3~5초 처리 · 교내 전시회 시연",
            ],
            ["FastAPI", "PaddleOCR", "SSE", "pytest"],
        ),
        (
            "card-washcall.svg",
            "IoT SERVICE",
            "2025.09 ~ 2025.12 · 팀장 · 백엔드",
            "WashCall",
            "기숙사 세탁실 진동 센서 실시간 현황 중계 및 완료 알림 서비스",
            [
                "WebSocket 작동 상태 실시간 전달 및 혼잡도 백그라운드 캐시",
                "FCM 푸시 알림 · iOS PWA 웹 푸시 연동 · 기숙사 시범 운영",
            ],
            ["FastAPI", "WebSocket", "FCM", "MySQL"],
        ),
    ]
    for fname, domain, meta, title, subtitle, bullets, chips in cards:
        write_svg(fname, build_project_card_svg(domain, meta, title, subtitle, bullets, chips))

    write_svg("btn-all-projects.svg", build_all_projects_banner_svg())
    print("Generated SVGs in:", OUT_DIR)
    print("Stats summary:", json.dumps(stats, ensure_ascii=False))


if __name__ == "__main__":
    main()
