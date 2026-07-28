/* 렌더링 & 인터랙션 */
(function () {
  // ---------- Skills ----------
  const levels = typeof SKILL_LEVELS !== "undefined" ? SKILL_LEVELS : [];
  function levelLabel(key) {
    const found = levels.filter(function (l) { return l.key === key; })[0];
    return found ? found.label : "";
  }

  // 숙련도 범례
  const skillsLegend = document.getElementById("skillsLegend");
  if (skillsLegend && levels.length) {
    skillsLegend.innerHTML = levels
      .map(function (l) {
        return (
          '<li class="legend__item">' +
          '<span class="legend__dot legend__dot--' + l.key + '"></span>' +
          '<b>' + l.label + "</b>" +
          "<span>" + l.desc + "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid && typeof SKILLS !== "undefined") {
    skillsGrid.innerHTML = SKILLS.map(function (group) {
      const chips = group.items
        .map(function (i) {
          const name = typeof i === "string" ? i : i.name;
          const level = typeof i === "string" ? "" : i.level;
          if (!level) return '<li class="chip">' + name + "</li>";
          return (
            '<li class="chip chip--' + level + '" title="' + levelLabel(level) + '">' +
            name +
            '<span class="chip__level">' + levelLabel(level) + "</span>" +
            "</li>"
          );
        })
        .join("");
      return (
        '<div class="skill-group">' +
        '<h3 class="skill-group__title">' + group.category + "</h3>" +
        '<ul class="chips">' + chips + "</ul>" +
        "</div>"
      );
    }).join("");
  }

  // ---------- Projects ----------
  const projectsGrid = document.getElementById("projectsGrid");
  if (projectsGrid && typeof PROJECTS !== "undefined") {
    projectsGrid.innerHTML = PROJECTS.map(function (p) {
      const stack = p.stack
        .map(function (s) { return '<li class="tag">' + s + "</li>"; })
        .join("");
      const demoLink = p.demo
        ? '<a class="card__link card__link--live" href="' + p.demo + '" target="_blank" rel="noopener">🔗 Live Demo ↗</a>'
        : "";
      const repoLink = p.repo
        ? '<a class="card__link card__link--repo" href="' + p.repo + '" target="_blank" rel="noopener">Repository ↗</a>'
        : "";
      const links = demoLink || repoLink
        ? '<div class="card__links">' + demoLink + repoLink + "</div>"
        : "";
      // 데모 사이트에 로그인이 필요한 경우, 바로 눌러볼 수 있도록 테스트 계정을 노출한다.
      const account = p.account
        ? '<div class="card__account">' +
          '<span class="card__account-label">🔑 테스트 계정</span>' +
          p.account
            .map(function (a) {
              // id/pw 가 없으면 안내 문구만 있는 행으로 렌더링한다.
              const creds = a.id
                ? '<code>' + a.id + "</code>" +
                  '<span class="card__account-sep">/</span>' +
                  '<code>' + a.pw + "</code>"
                : "";
              return (
                '<div class="card__account-row">' +
                '<span class="card__account-role">' + a.role + "</span>" +
                creds +
                (a.note ? '<span class="card__account-note">' + a.note + "</span>" : "") +
                "</div>"
              );
            })
            .join("") +
          "</div>"
        : "";
      return (
        '<article class="card">' +
        '<div class="card__thumb">' +
        '<img loading="lazy" src="' + p.image + '" alt="' + p.title + ' 스크린샷" ' +
        "onerror=\"this.src='./assets/img/projects/placeholder.svg'\" />" +
        "</div>" +
        '<div class="card__body">' +
        '<h3 class="card__title">' + p.title + "</h3>" +
        '<ul class="card__meta">' +
        '<li><span>기간</span>' + p.period + "</li>" +
        '<li><span>인원</span>' + p.members + "</li>" +
        '<li><span>도구</span>' + p.tools + "</li>" +
        "</ul>" +
        '<p class="card__desc">' + p.desc + "</p>" +
        '<ul class="card__tags">' + stack + "</ul>" +
        account +
        links +
        "</div>" +
        "</article>"
      );
    }).join("");
  }

  // ---------- Nav: mobile toggle ----------
  const toggle = document.getElementById("navToggle");
  const links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      links.classList.toggle("is-open");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") links.classList.remove("is-open");
    });
  }

  // ---------- Nav: shadow on scroll ----------
  const nav = document.getElementById("nav");
  if (nav) {
    window.addEventListener("scroll", function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    });
  }
})();
