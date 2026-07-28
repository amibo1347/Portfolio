/* =========================================================
   포트폴리오 데이터
   - 이 파일만 수정하면 Skills / Projects 내용이 바뀝니다.
   - 프로젝트 이미지는 assets/img/projects/ 에 넣고 image 경로를 지정하세요.
   ========================================================= */

/* ---------- 기술 스택 ----------
   level 값으로 숙련도를 표시합니다.
     "core"  → 주력   : 실무·팀 프로젝트에서 주도적으로 사용
     "work"  → 활용   : 프로젝트에 직접 적용해 본 수준
     "basic" → 기초   : 수업·개인 과제 수준
   level을 생략하면 등급 표시 없는 일반 칩으로 렌더링됩니다. */
const SKILLS = [
  {
    category: "Backend",
    items: [
      { name: "Spring Boot", level: "work" },
      { name: "Spring Security", level: "work" },
      { name: "JWT", level: "work" },
      { name: "JPA / Hibernate", level: "work" },
      { name: "Prisma ORM", level: "work" },
      { name: "Flyway", level: "work" },
      { name: "Node.js", level: "basic" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "Java", level: "core" },
      { name: "SQL", level: "work" },
      { name: "JavaScript", level: "work" },
      { name: "TypeScript", level: "work" },
      { name: "HTML5", level: "work" },
      { name: "CSS3", level: "work" },
      { name: "Swift", level: "basic" },
      { name: "Python", level: "basic" },
      { name: "C#", level: "basic" },
      { name: "PHP", level: "basic" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "Oracle", level: "work" },
      { name: "MySQL", level: "work" },
      { name: "PostgreSQL", level: "work" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Thymeleaf", level: "work" },
      { name: "React", level: "work" },
      { name: "Next.js", level: "work" },
      { name: "Tailwind CSS", level: "work" },
      { name: "Vite / PWA", level: "work" },
    ],
  },
  {
    category: "DevOps / Infra",
    items: [
      { name: "Git / GitHub", level: "work" },
      { name: "GitHub Actions (CI/CD)", level: "work" },
      { name: "Docker", level: "work" },
      { name: "Oracle Cloud (OCI · ARM)", level: "work" },
      { name: "Nginx", level: "basic" },
      { name: "Vercel / Railway", level: "basic" },
      { name: "AWS", level: "basic" },
    ],
  },
  {
    category: "AI 협업 개발",
    items: [
      { name: "Claude Code", level: "work" },
      { name: "PRD · 명세 기반 개발", level: "work" },
    ],
  },
  {
    category: "Mobile / Game",
    items: [
      { name: "iOS (Swift)", level: "basic" },
      { name: "Unity", level: "basic" },
    ],
  },
  {
    category: "Data / AI",
    items: [
      { name: "R", level: "work" },
      { name: "선형회귀 · PCA", level: "basic" },
    ],
  },
  {
    category: "Tools",
    items: ["VS Code", "Visual Studio", "Xcode", "R Studio", "Google Colab"],
  },
];

// 숙련도 라벨 (범례 및 칩 툴팁에 사용)
const SKILL_LEVELS = [
  { key: "core", label: "주력", desc: "실무·팀 프로젝트에서 주도적으로 사용" },
  { key: "work", label: "활용", desc: "프로젝트에 직접 적용" },
  { key: "basic", label: "기초", desc: "수업·개인 과제 수준" },
];

// ---------- 프로젝트 (최신순) ----------
const PROJECTS = [
  {
    title: "LOA Helper — 로스트아크 종합 도우미",
    period: "2026.06 ~ (진행 중)",
    members: "1명",
    tools: "Windows · VS Code · Claude Code",
    image: "./assets/img/projects/loa-helper.jpg",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL (Neon)", "JWT", "Tesseract.js", "Vercel"],
    desc: "로스트아크 공식 오픈 API로 캐릭터·원정대 정보를 조회하고, 전투력 중앙값 분포와 성장 추이를 DB에 누적해 시각화하는 웹 서비스. 주간 숙제 플래너는 로그인 시 계정에 동기화되며, 재련·치명타 계산기와 Tesseract.js OCR로 게임 화면을 인식해 젬 조합을 추천하는 시뮬레이터를 구현했습니다.",
    demo: "https://loa-helper.o-r.kr",
    account: [
      { role: "로그인 불필요", note: "캐릭터 검색 · 계산기 · 시뮬레이터 · 시세 · 랭킹은 로그인 없이 모두 사용할 수 있습니다. 로그인은 숙제 플래너를 기기 간에 동기화할 때만 필요합니다." },
    ],
  },
  {
    title: "MusicLV — 악기 쇼핑몰 · 공연 예매",
    period: "2026.07",
    members: "1명",
    tools: "Windows · VS Code · Claude Code",
    image: "./assets/img/projects/musiclv.jpg",
    stack: ["Spring Boot", "Java 21", "Thymeleaf", "Spring Security", "JPA / Hibernate", "MariaDB", "Nginx", "GitHub Actions", "OCI"],
    desc: "부트캠프 프론트엔드 과제로 만든 스크롤 인터랙션 랜딩 페이지(canvas 이미지 시퀀스)를 드럼 연주 시퀀스로 바꾸고, 그 아래에 회원·상품·장바구니·주문·공연 예매·관리자까지 Spring Boot 백엔드를 붙여 풀스택 서비스로 확장한 프로젝트입니다. main 푸시 시 GitHub Actions가 OCI 서버에 SSH로 자동 배포합니다.",
    demo: "https://musiclv.p-e.kr",
    repo: "https://github.com/amibo1347/MusicLV",
    account: [
      { role: "관리자", id: "admin@musiclv.com", pw: "admin1234", note: "로그인 후 상단 메뉴에서 상품 · 공연 등록/수정, 주문 · 예매 상태 관리까지 확인할 수 있습니다. 일반 구매 흐름은 회원가입 없이 '비회원 주문'으로도 체험 가능합니다." },
    ],
  },
  {
    title: "스마트 여행 플래너",
    period: "2026.06 ~ 2026.07",
    members: "1명",
    tools: "Windows · VS Code · Claude Code",
    image: "./assets/img/projects/travel-planner.jpg",
    stack: ["Spring Boot", "Java 21", "React", "Vite (PWA)", "MySQL", "Flyway", "OAuth2", "Gemini API", "MapLibre", "Docker"],
    desc: "여행 계획부터 예약·현지 기록·회고까지 하나로 잇는 PWA. Gemini API로 일차별 일정 초안과 회고 리포트를 생성하고, 예약 링크를 붙여넣으면 jsoup으로 Open Graph 메타를 파싱해 미리보기를 만듭니다. 사진·GPS 기록은 오프라인 큐에 쌓았다가 연결되면 자동 전송되며, Spring Boot jar 하나가 React 빌드까지 서빙합니다.",
    demo: "https://smart-planner.o-r.kr",
    repo: "https://github.com/amibo1347/smart-trip-guide",
    account: [
      { role: "일반 사용자", id: "test@naver.com", pw: "t1111111", note: "로그인하면 샘플 여행(오사카 3박 4일)이 있어 일정 · 지도 · 예산 · 기록 · 회고 기능을 바로 눌러볼 수 있습니다. 폰에서 접속해 홈 화면에 추가하면 PWA로 설치됩니다." },
    ],
  },
  {
    title: "B2B 멀티테넌트 인트라넷 SaaS",
    period: "2026.04 ~ 2026.06",
    members: "2명 (담당: 백엔드 설계·구현)",
    tools: "Windows · VS Code",
    image: "./assets/img/projects/teamIntranet.jpg",
    stack: ["Spring Boot", "Spring Security", "JWT", "JPA / Hibernate", "Thymeleaf", "Oracle Autonomous DB", "OCI (ARM)", "Nginx"],
    desc: "여러 회사가 하나의 시스템을 공유하면서도 데이터는 테넌트별로 완전히 분리되는 B2B 멀티테넌트 인트라넷 SaaS. Spring Security + JWT 기반 인증/인가와 테넌트 격리 구조를 설계하고, Oracle Cloud(ARM) + Nginx 환경에 배포했습니다.",
    demo: "https://intranet-maker.n-e.kr/testsamsung/login",
    repo: "https://github.com/amibo1347/bootcamp_team",
    account: [
      { role: "회사 관리자", id: "hgd1", pw: "t1111111", note: "위 Live Demo 는 데모 회사(testsamsung)의 로그인 화면으로 바로 연결됩니다. 회사 ADMIN 권한이라 전자결재 · 게시판 · 근태 · 조직 관리까지 모두 확인할 수 있습니다. (첫 화면부터 보려면 intranet-maker.n-e.kr 에서 회사 도메인에 testsamsung 입력)" },
    ],
  },
  {
    title: "영화 추천 & AI 요약 플랫폼",
    period: "2025.09 ~ 2025.12",
    members: "2명 (졸업 캡스톤)",
    tools: "Windows · VS Code",
    image: "./assets/img/projects/movieApp.jpg",
    stack: ["React", "영화 API", "지도 API", "Gemini API"],
    desc: "React 기반 플랫폼으로 영화·지도 API를 연동해 실시간 장르별 순위와 상영관 정보를 시각화. Gemini API를 활용해 긴 줄거리를 3줄로 요약하는 AI 기능을 구현하여 탐색 편의성을 높였습니다.",
    repo: "https://github.com/amibo1347/movie-app-capstone",
  },
  {
    title: "도서관 좌석 예약 시스템",
    period: "2025.05 ~ 2025.06",
    members: "1명",
    tools: "Windows · VS Code",
    image: "./assets/img/projects/library-seat.jpg",
    stack: ["React", "React Router", "styled-components", "JavaScript"],
    desc: "인덕대학교 도서관 좌석 예약 시스템을 컴포넌트 단위로 설계. 좌석 클릭 후 올바른 아이디/비밀번호 입력 시 예약되며, 이용시간(60초) 타이머와 5초마다 좌석 색이 변하는 실시간 상태 표시를 구현했습니다.",
    repo: "https://github.com/amibo1347/library-seat-reservation",
  },
  {
    title: "BMI 계산 & 유틸리티 앱",
    period: "2025.05 ~ 2025.05",
    members: "1명",
    tools: "macOS · Xcode",
    image: "./assets/img/projects/bmi-app.jpg",
    stack: ["Swift", "UIKit", "AVKit"],
    desc: "UITabBarController 기반 iOS 앱. 키·체중으로 BMI를 계산해 저체중부터 3단계 비만까지 5단계로 판정하고 단계별 색상으로 표시하며, AVKit으로 번들 영상을 재생하는 두 개의 탭으로 구성했습니다.",
    repo: "https://github.com/amibo1347/ios-bmi-app",
  },
];
