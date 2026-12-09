(() => {
  const data = window.PORTFOLIO || {};
  const $ = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = $(id); if (el) el.textContent = value || ""; };
  const setLink = (id, value) => { const el = $(id); if (el && value) el.href = value; };

  setText("availability", data.availability);
  setText("heroName", data.name || "Shanjith R");
  setText("heroRole", data.role);
  setText("heroTagline", data.tagline);
  setText("aboutText", data.about);
  setText("location", data.location);
  setText("aboutLocation", data.location);
  setText("contactEmail", data.email);
  setText("year", new Date().getFullYear());
  setLink("githubLink", data.github); setLink("contactGithub", data.github);
  setLink("linkedinLink", data.linkedin); setLink("contactLinkedin", data.linkedin);
  setLink("resumeLink", data.resume);
  setLink("emailButton", "mailto:" + (data.email || ""));
  const photo = $("profileImage"); if (photo && data.profileImage) photo.src = data.profileImage;

  const projectGrid = $("projectGrid");
  (data.projects || []).forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    const tags = (project.technologies || []).slice(0, 3).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("");
    card.innerHTML = `<div class="project-top"><span>0${index + 1} / PROJECT</span><span>↗</span></div><h3>${escapeHTML(project.name)}</h3><p>${escapeHTML(project.description)}</p><div class="project-footer"><div class="project-tags">${tags}</div><span class="project-open">↗</span></div>`;
    card.addEventListener("click", () => openProject(project));
    projectGrid.appendChild(card);
  });

  const skillsGrid = $("skillsGrid");
  (data.skills || []).forEach((skill, index) => {
    const card = document.createElement("div"); card.className = "skill-card reveal";
    card.innerHTML = `<span class="skill-number">0${index + 1}</span><strong>${escapeHTML(skill)}</strong>`;
    skillsGrid.appendChild(card);
  });

  renderInfo("educationList", data.education || [], item => `<h4>${escapeHTML(item.institution)}</h4><p>${escapeHTML(item.qualification)}</p><span class="info-period">${escapeHTML(item.period)}</span>`);
  renderInfo("certificateList", data.certificates || [], item => `<h4>${escapeHTML(item.name)}</h4><p>${escapeHTML(item.issuer)}</p>`);
  const languageList = $("languagesList");
  (data.languages || []).forEach(language => { const span = document.createElement("span"); span.textContent = language; languageList.appendChild(span); });

  function renderInfo(id, items, template) {
    const root = $(id);
    items.forEach(item => { const el = document.createElement("article"); el.className = "info-card reveal"; el.innerHTML = template(item); root.appendChild(el); });
  }
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  }
  const dialog = $("projectDialog");
  function openProject(project) {
    setText("dialogCategory", project.category || "PROJECT DETAILS");
    setText("dialogTitle", project.name);
    setText("dialogDescription", project.description);
    $("dialogTags").innerHTML = (project.technologies || []).map(t => `<span class="tag">${escapeHTML(t)}</span>`).join("");
    $("dialogLinks").innerHTML = "";
    [["GitHub", project.github], ["Live demo", project.demo]].forEach(([label, url]) => {
      if (url) { const a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener"; a.textContent = label + " ↗"; $("dialogLinks").appendChild(a); }
    });
    if (!project.github && !project.demo) { const note = document.createElement("span"); note.className = "muted"; note.textContent = "Project links can be added in content.js."; $("dialogLinks").appendChild(note); }
    dialog.showModal();
  }
  $("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });

  const root = document.documentElement;
  const themeToggle = $("themeToggle");
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") root.dataset.theme = savedTheme;
  updateThemeLabel();
  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", root.dataset.theme); updateThemeLabel();
  });
  function updateThemeLabel() {
    const light = root.dataset.theme === "light";
    $("themeToggle").querySelector(".theme-label").textContent = light ? "Dark" : "Light";
    $("themeToggle").querySelector(".theme-icon").textContent = light ? "☼" : "◐";
    document.querySelector('meta[name="theme-color"]').content = light ? "#F5F0E6" : "#111314";
  }

  const menuToggle = $("menuToggle"), nav = $("nav");
  menuToggle.addEventListener("click", () => { const open = nav.classList.toggle("open"); menuToggle.setAttribute("aria-expanded", String(open)); });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }));

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const back = $("backToTop");
  window.addEventListener("scroll", () => back.classList.toggle("visible", window.scrollY > 500), { passive: true });
  back.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const cursor = document.querySelector(".cursor-dot");
  if (window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    window.addEventListener("pointermove", e => { cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px"; }, { passive: true });
  }
})();
