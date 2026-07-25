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
      { name: "Node.js", level: "basic" },
    ],
  },
  {
    category: "Languages",
    items: [
      { name: "Java", level: "core" },
      { name: "SQL", level: "work" },
      { name: "JavaScript", level: "work" },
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
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Thymeleaf", level: "work" },
      { name: "React", level: "work" },
      { name: "Tailwind CSS", level: "work" },
    ],
  },
  {
    category: "DevOps / Infra",
    items: [
      { name: "Git / GitHub", level: "work" },
      { name: "Oracle Cloud (OCI · ARM)", level: "work" },
      { name: "Nginx", level: "basic" },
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
    title: "B2B 멀티테넌트 인트라넷 SaaS",
    period: "2026.04 ~ 2026.06",
    members: "2명 (담당: 백엔드 설계·구현)",
    tools: "Windows · VS Code",
    image: "./assets/img/projects/teamIntranet.jpg",
    stack: ["Spring Boot", "Spring Security", "JWT", "JPA / Hibernate", "Thymeleaf", "Oracle Autonomous DB", "OCI (ARM)", "Nginx"],
    desc: "여러 회사가 하나의 시스템을 공유하면서도 데이터는 테넌트별로 완전히 분리되는 B2B 멀티테넌트 인트라넷 SaaS. Spring Security + JWT 기반 인증/인가와 테넌트 격리 구조를 설계하고, Oracle Cloud(ARM) + Nginx 환경에 배포했습니다.",
    demo: "https://intranet-maker.n-e.kr",
    repo: "https://github.com/amibo1347/bootcamp_team",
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
