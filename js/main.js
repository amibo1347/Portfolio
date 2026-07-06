/* 렌더링 & 인터랙션 */
(function () {
  // ---------- Skills ----------
  const skillsGrid = document.getElementById("skillsGrid");
  if (skillsGrid && typeof SKILLS !== "undefined") {
    skillsGrid.innerHTML = SKILLS.map(function (group) {
      const chips = group.items
        .map(function (i) { return '<li class="chip">' + i + "</li>"; })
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
