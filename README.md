## 백엔드 개발자 조현우

Java(Spring Boot)와 Python(FastAPI)으로 API 서버와 데이터베이스를 개발하고, 배포 자동화와 실서비스 운영까지 직접 해 봤습니다.  
정보보호 전공을 살려 인증 로직과 개인정보 노출 위험을 직접 점검하고, 문제가 생기면 로그와 측정으로 원인을 찾은 뒤 같은 문제가 반복되지 않도록 테스트 코드를 작성합니다.

[**포트폴리오 (2jang.dev)**](https://2jang.dev) · [**이력서**](https://2jang.dev/resume/) · [**데모 서버 상태**](https://status.2jang.dev) · [**jakeecc@naver.com**](mailto:jakeecc@naver.com)

---

### 기술 스택

| 분야 | 사용 기술 |
| :--- | :--- |
| **백엔드** | `Java 17` `Spring Boot 3` `Spring Security` `Spring Data JPA` `MyBatis` `Python` `FastAPI` |
| **데이터** | `MySQL` `PostgreSQL` `Redis` |
| **실시간 통신** | `WebSocket` `SSE` `Firebase Cloud Messaging` |
| **프론트엔드** | `JavaScript` `React` `HTML/CSS` |
| **배포와 운영** | `Docker` `Docker Compose` `GitHub Actions` `AWS (EC2 · Lightsail · S3)` `Nginx · Caddy` `Linux` |
| **테스트** | `JUnit 5` `pytest` `Locust` |

---

### 대표 프로젝트

<table>
  <thead>
    <tr>
      <th align="left">프로젝트</th>
      <th align="left">주요 개발 내용</th>
      <th align="left">바로가기</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/donggurami/">동구라미</a></strong><br>
        <sub>2025.05 ~ 2025.12</sub><br>
        <sub>2기 백엔드 팀장</sub>
      </td>
      <td>
        <strong>수원대 동아리 모집 플랫폼</strong> · <code>Spring&nbsp;Boot&nbsp;3</code> <code>JPA</code> <code>MySQL</code><br>
        중앙동아리 31개와 학생 508명이 이용했습니다. 1기 팀의 서버(API 81개·테이블 22개)를 넘겨받아 웹 전환과 배포를 맡았고, 중복 지원 방지 DB 제약과 행사 현장 인증 API(당일 210명 처리)를 개발했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/donggurami/">상세 보기</a><br>
        <a href="https://github.com/2jang/USW-Circle-Link-Server">GitHub (백엔드)</a><br>
        <a href="https://donggurami.2jang.dev">서비스</a> · <a href="https://donggurami-api.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/hwaseong-dashboard/">화성시 교통 대시보드</a></strong><br>
        <sub>2026.08</sub><br>
        <sub>팀장 · 백엔드</sub>
      </td>
      <td>
        <strong>2026 AI화성챌린지 (2차 예선 진출)</strong> · <code>FastAPI</code> <code>Docker&nbsp;Compose</code> <code>GitHub&nbsp;Actions</code><br>
        화성시 1km 격자 786칸의 버스 부족 지역을 찾고 정책 효과를 계산하는 대시보드입니다. AI 요청이 몰려도 조회가 멈추지 않도록 비동기 처리와 동시 실행 제한을 걸고, AI 보고서 수치 검증과 무중단 데이터 교체 기능을 개발했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/hwaseong-dashboard/">상세 보기</a><br>
        <a href="https://github.com/2jang/hwaseong-dashboard-backend">GitHub (백엔드)</a><br>
        <a href="https://github.com/2jang/hwaseong-dashboard">GitHub (프론트)</a><br>
        <a href="https://hwaseong.2jang.dev">서비스</a> · <a href="https://hwaseong-api.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/privacy-lens/">Privacy Lens</a></strong><br>
        <sub>2026.09 ~ 2026.12</sub><br>
        <sub>백엔드 · 배포</sub>
      </td>
      <td>
        <strong>사진 속 개인정보 탐지·가림 서비스</strong> · <code>FastAPI</code> <code>PaddleOCR</code> <code>asyncio</code><br>
        택배 송장·신분증 사진을 서버에 저장하지 않고 찾아 가려 줍니다. 작업 대기열·요청 분산 게이트웨이와 전용 스레드 분석 엔진을 개발했고, GPU 적용과 판단 모델 교체로 처리 시간을 3~5초까지 줄여 교내 전시회에서 시연했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/privacy-lens/">상세 보기</a><br>
        <a href="https://github.com/2jang/privacy-lens">GitHub</a><br>
        <a href="https://privacy-lens.2jang.dev">서비스</a> · <a href="https://privacy-lens.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/washcall/">WashCall</a></strong><br>
        <sub>2025.09 ~ 2025.12</sub><br>
        <sub>팀장 · 백엔드</sub>
      </td>
      <td>
        <strong>기숙사 세탁실 실시간 알림 서비스</strong> · <code>FastAPI</code> <code>WebSocket</code> <code>FCM</code><br>
        세탁기에 붙인 진동 센서로 작동 상태를 실시간(WebSocket)으로 보여 주고 완료 시 휴대폰 알림(FCM)을 보냅니다. iOS 웹 푸시(PWA) 연동과 백그라운드 캐시 구조로 조회 지연을 해결해 실제 기숙사에서 시범 운영했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/washcall/">상세 보기</a><br>
        <a href="https://github.com/2jang/WashCall-Server">GitHub (백엔드)</a><br>
        <a href="https://github.com/2jang/WashCall-Web">GitHub (프론트)</a><br>
        <a href="https://washcall.2jang.dev">서비스</a> · <a href="https://washcall-api.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
  </tbody>
</table>

---

### 그 밖의 프로젝트

<table>
  <thead>
    <tr>
      <th align="left">프로젝트</th>
      <th align="left">주요 개발 내용</th>
      <th align="left">바로가기</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/timetable/">수원대 스마트 시간표</a></strong><br>
        <sub>2026.05 · <strong>우수상</strong></sub><br>
        <sub>백엔드</sub>
      </td>
      <td>
        <strong>졸업요건 계산·시간표 자동 추천</strong> · <code>FastAPI</code> <code>SQLAlchemy</code> <code>MySQL</code><br>
        실제 개설강좌(851과목·1,617분반)에 맞춰 DB 스키마를 다시 설계하고, 추천 API의 반복 조회(N+1) 쿼리를 868회에서 19회로 줄였습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/timetable/">상세 보기</a><br>
        <a href="https://github.com/2jang/timetable-backend">GitHub (백엔드)</a><br>
        <a href="https://github.com/2jang/timetable-frontend">GitHub (프론트)</a><br>
        <a href="https://timetable.2jang.dev">서비스</a> · <a href="https://timetable-backend.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/suwon-ai/">지능형SW융합대학 소개</a></strong><br>
        <sub>2025.05 · <strong>대상</strong></sub><br>
        <sub>프론트엔드 · 서버 보완</sub>
      </td>
      <td>
        <strong>단과대학 소개와 학생 편의 기능</strong> · <code>React</code> <code>Spring&nbsp;Boot&nbsp;3</code> <code>STOMP&nbsp;WebSocket</code><br>
        졸업요건 확인·길찾기·실시간 클릭 게임·AI 챗봇을 구현해 해커톤 대상을 받았고, 이후 서버를 넘겨받아 챗봇 스트리밍(SSE)과 클릭 요청 제한을 보완했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/suwon-ai/">상세 보기</a><br>
        <a href="https://github.com/2jang/sw-hackathon-backend">GitHub (백엔드)</a><br>
        <a href="https://github.com/2jang/sw-hackathon-react">GitHub (프론트)</a><br>
        <a href="https://suwonai.2jang.dev">서비스</a> · <a href="https://suwonai-backend.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/easygym/">easyGym</a></strong><br>
        <sub>2024.07 ~ 2024.08</sub><br>
        <sub>팀원 · 결제 담당</sub>
      </td>
      <td>
        <strong>운동시설 검색·회원권 결제 서비스</strong> · <code>Spring&nbsp;Boot&nbsp;3</code> <code>MyBatis</code> <code>MySQL</code><br>
        토스페이먼츠 테스트 결제·환불과 지역 검색을 맡았고, 수료 후 Linux 서버로 옮겨 배포하며 대소문자 경로 문제를 고치고 스트리밍 챗봇을 추가했습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/easygym/">상세 보기</a><br>
        <a href="https://github.com/2jang/easyGym">GitHub</a><br>
        <a href="https://easygym.2jang.dev">서비스</a> · <a href="https://easygym.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
    <tr>
      <td nowrap>
        <strong><a href="https://2jang.dev/projects/deepfake-voice/">DeepFake-Voice</a></strong><br>
        <sub>2026.05 ~ 2026.10</sub><br>
        <sub>단독 개발</sub>
      </td>
      <td>
        <strong>한국어 딥페이크 음성 탐지 모델·웹 데모</strong> · <code>Python</code> <code>PyTorch</code> <code>FastAPI</code><br>
        고유 음성 79.6만 건 중 검증 데이터의 64.6%가 학습 데이터와 겹치던 문제를 찾아 화자·합성 방식 단위로 다시 나누고, FastAPI·WebSocket 웹 데모를 만들었습니다.
      </td>
      <td nowrap>
        <a href="https://2jang.dev/projects/deepfake-voice/">상세 보기</a><br>
        <a href="https://github.com/2jang/DeepFake-Voice">GitHub</a><br>
        <a href="https://deepfake.2jang.dev">서비스</a> · <a href="https://deepfake.2jang.dev/docs">API 문서</a>
      </td>
    </tr>
  </tbody>
</table>

---

### 수상 및 학력

- **2025.05** 수원대학교 ICT 교내 해커톤 **대상** — [지능형SW융합대학 소개 웹사이트](https://2jang.dev/projects/suwon-ai/) (수원대학교 DS&ML 센터)
- **2026.05** 수원대학교 바이브코딩 교내 해커톤 **우수상** — [수원대 스마트 시간표](https://2jang.dev/projects/timetable/) (수원대학교 DS&ML 센터)
- **학력** — 수원대학교 정보통신학부 정보보호 전공 (2022.03 ~ 2027.02 졸업예정)
