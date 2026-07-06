# 강태호 · 풀스택 개발자 포트폴리오

면접관이 웹사이트 하나로 저를 파악할 수 있도록 만든 정적 포트폴리오 사이트입니다.
빌드 도구·프레임워크 없이 순수 HTML/CSS/JS로 구성되어 있어 Oracle Cloud(Nginx)에 그대로 배포할 수 있습니다.

## 구성
| 섹션 | 내용 |
|------|------|
| **Profile** | 이름·직무·학력·자격·병역·연락처 (서술 없이 핵심 정보만) |
| **Tech Stack** | 사용 가능한 기술을 카테고리별 키워드로 나열 |
| **Projects** | 프로젝트 이미지 · 프로젝트명 · 인원 · 도구 · 기술 스택 · 상세내용 |

## 파일 구조
```
C:\Portfolio\
├─ index.html               # 페이지 골격
├─ css/style.css            # 스타일 (navy + teal 다크 테마)
├─ js/
│  ├─ data.js               # ★ 내용 수정은 여기서 (Skills / Projects)
│  └─ main.js               # 렌더링 & 인터랙션
├─ assets/img/projects/     # 프로젝트 스크린샷
├─ deploy/
│  ├─ nginx-portfolio.conf  # Nginx 서버 블록
│  └─ DEPLOY.md             # Oracle Cloud 배포 단계별 가이드
└─ README.md
```

## 내용 수정 방법
- **기술 스택 / 프로젝트**: `js/data.js` 의 `SKILLS`, `PROJECTS` 배열만 편집
- **프로필**: `index.html` 의 `.profile-card` 영역
- **프로젝트 이미지**: `assets/img/projects/` 에 넣고 `data.js` 의 `image` 경로 지정
  - 이미지가 없으면 자동으로 `placeholder.svg` 표시

> `bootcamp_team`(B2B SaaS), `movie-app-capstone`(영화 AI 요약) 두 프로젝트는
> 아직 스크린샷 이미지가 없어 플레이스홀더가 표시됩니다.
> 캡처 이미지를 `assets/img/projects/` 에 추가하고 `data.js` 의 `image` 경로만 바꾸면 됩니다.

## 로컬 미리보기
브라우저로 `index.html` 을 열거나:
```powershell
cd C:\Portfolio
python -m http.server 5500   # http://localhost:5500
```

## 배포
`deploy/DEPLOY.md` 참고 — Oracle Cloud VM + Nginx로 URL 공개.
