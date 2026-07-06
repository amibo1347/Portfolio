/* =========================================================
   포트폴리오 데이터
   - 이 파일만 수정하면 Skills / Projects 내용이 바뀝니다.
   - 프로젝트 이미지는 assets/img/projects/ 에 넣고 image 경로를 지정하세요.
   ========================================================= */

// ---------- 기술 스택 (카테고리별 키워드) ----------
const SKILLS = [
  {
    category: "Languages",
    items: ["Java", "JavaScript", "C#", "Swift", "PHP", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring Security", "JWT", "JPA / Hibernate", "Node.js"],
  },
  {
    category: "Frontend",
    items: ["React", "Thymeleaf", "Tailwind CSS"],
  },
  {
    category: "Database",
    items: ["Oracle", "Oracle Autonomous DB", "MySQL / Workbench"],
  },
  {
    category: "DevOps / Infra",
    items: ["Oracle Cloud (OCI · ARM)", "Nginx", "AWS (기초)", "Git / GitHub"],
  },
  {
    category: "Mobile / Game",
    items: ["iOS (Swift)", "Unity"],
  },
  {
    category: "Data / AI",
    items: ["R", "선형회귀 · PCA", "Gemini API"],
  },
  {
    category: "Tools",
    items: ["VS Code", "Visual Studio", "Xcode", "R Studio", "Google Colab"],
  },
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
    tools: "Windows · Visual Studio",
    image: "./assets/img/projects/library-seat.jpg",
    stack: ["JavaScript", "HTML5", "CSS3"],
    desc: "인덕대학교 도서관 좌석 예약 시스템을 컴포넌트 단위로 설계. 좌석 클릭 후 올바른 아이디/비밀번호 입력 시 예약되며, 이용시간(60초) 타이머와 5초마다 좌석 색이 변하는 실시간 상태 표시를 구현했습니다.",
    repo: "",
  },
  {
    title: "당뇨병 예측 회귀모델 시각화",
    period: "2025.05 ~ 2025.06",
    members: "1명",
    tools: "Windows · R Studio",
    image: "./assets/img/projects/diabetes.jpg",
    stack: ["R", "선형회귀", "데이터 시각화"],
    desc: "질병관리청 국민건강영양조사(2023) 자료에서 당뇨병 유무·나이·체질량지수·공복혈당을 추출. 나이·BMI·공복혈당으로 당뇨병 유무를 예측하는 회귀 모델을 만들고 결과를 시각화했습니다.",
    repo: "",
  },
  {
    title: "해외여행 통합 가이드 앱",
    period: "2025.05 ~ 2025.06",
    members: "1명",
    tools: "macOS · Xcode",
    image: "./assets/img/projects/travel-guide.jpg",
    stack: ["Swift", "iOS", "환율 API", "WebKit"],
    desc: "3개 탭으로 구성된 iOS 앱. 인접 10개국 환율을 실시간으로 받아오고 리스트 클릭 시 위키백과로 연동, 두 번째 탭은 WebKit으로 파파고 번역, 세 번째 탭은 국가별 상세 정보를 제공합니다.",
    repo: "",
  },
  {
    title: "BMI 계산 & 유틸리티 앱",
    period: "2025.05 ~ 2025.05",
    members: "1명",
    tools: "macOS · Xcode",
    image: "./assets/img/projects/bmi-app.jpg",
    stack: ["Swift", "iOS", "WebKit"],
    desc: "4개 탭바로 구성된 iOS 유틸리티 앱. 메인은 남녀 기준을 분리한 BMI 계산기이며, WebKit 기반 네이버 연동·영상 재생 화면과 자유 드로잉 화면까지 포함합니다.",
    repo: "",
  },
  {
    title: "영화 매출 예측 (선형회귀·PCA)",
    period: "2024.12",
    members: "1명",
    tools: "Windows · Google Colab",
    image: "./assets/img/projects/movie-revenue.jpg",
    stack: ["Python", "선형회귀", "PCA"],
    desc: "영화진흥위원회에서 서울시 상영 데이터(2024.12.01~11)의 누적 매출액·관객수·상영횟수를 추출. 누적 관객수와 상영횟수로 누적 매출액을 예측하는 회귀 분석을 수행했습니다.",
    repo: "",
  },
  {
    title: "패션 쇼핑몰 웹 서비스",
    period: "2024.03 ~ 2024.06",
    members: "1명",
    tools: "Windows · Visual Studio",
    image: "./assets/img/projects/fashion-shop.jpg",
    stack: ["PHP", "JavaScript", "HTML5", "CSS3"],
    desc: "회원가입·로그인으로 회원정보를 관리하고, 장바구니에 상품을 담아 결제까지 이어지는 e-커머스 웹 서비스. 창업동아리 활동으로 기획부터 구현까지 진행했습니다.",
    repo: "",
  },
  {
    title: "3D 오브젝트 슈팅 게임",
    period: "2024.04 ~ 2024.05",
    members: "1명",
    tools: "Unity",
    image: "./assets/img/projects/shooting-game.jpg",
    stack: ["Unity", "C#"],
    desc: "랜덤한 위치에 생성되는 타겟을 원통형 오브젝트를 던져 맞히면 우측 상단 Score가 올라가는 3D 슈팅 게임. Unity 물리·충돌 처리와 점수 로직을 구현했습니다.",
    repo: "",
  },
];
