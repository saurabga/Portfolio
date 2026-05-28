/* Portfolio — inspired by abhishekdev-portfolio.vercel.app */

const html = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");
const mobileOverlay = document.getElementById("mobile-overlay");
const navButtons = document.querySelectorAll("[data-section]");

/* Theme */
function setTheme(dark) {
  html.setAttribute("data-theme", dark ? "dark" : "light");
  themeToggle.checked = dark;
  localStorage.setItem("theme", dark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("theme");
setTheme(savedTheme !== "light");

themeToggle.addEventListener("change", () => setTheme(themeToggle.checked));

/* Mobile menu */
function closeMobile() {
  hamburger.classList.remove("open");
  mobileMenu.classList.remove("open");
  mobileOverlay.classList.remove("open");
}

hamburger.addEventListener("click", () => {
  const open = mobileMenu.classList.toggle("open");
  hamburger.classList.toggle("open", open);
  mobileOverlay.classList.toggle("open", open);
});

mobileOverlay.addEventListener("click", closeMobile);

/* Smooth scroll + active nav */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  closeMobile();
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => scrollToSection(btn.dataset.section));
});

const sectionIds = ["about", "education", "skill", "project", "certificate", "contact"];
let activeSection = "about";

function updateActiveNav() {
  const scrollY = window.scrollY + 120;
  for (const id of sectionIds) {
    const section = document.getElementById(id);
    if (!section) continue;
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (scrollY >= top && scrollY < bottom) activeSection = id;
  }
  document.querySelectorAll(".nav-desktop button, .mobile-menu button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === activeSection);
  });
}

window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

/* Rotating roles */
const roleEl = document.getElementById("role-text");
let roleIndex = 0;

function rotateRole() {
  roleIndex = (roleIndex + 1) % ROLES.length;
  roleEl.style.opacity = "0";
  roleEl.style.transform = "translateY(12px)";
  setTimeout(() => {
    roleEl.textContent = ROLES[roleIndex];
    roleEl.style.opacity = "1";
    roleEl.style.transform = "translateY(0)";
  }, 300);
}

setInterval(rotateRole, 3000);

/* Render skills */
function renderSkills(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = items
    .map(
      (s) => `
    <div class="skill-card">
      <img src="${s.logo}" alt="${s.name}" loading="lazy" onerror="this.style.display='none'" />
      <span>${s.name}</span>
    </div>`
    )
    .join("");
}

renderSkills("skills-backend", SKILLS.backend);
renderSkills("skills-cloud", SKILLS.cloud);
renderSkills("skills-db", SKILLS.db);

/* Render projects */
document.getElementById("projects-grid").innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="project-card">
    <div class="project-img" style="background:${p.gradient}">
      <span class="project-num">_0${i + 1}.</span>
      <i class="fa-solid fa-layer-group project-icon"></i>
    </div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="project-tags">${p.techStack.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="project-links">
        <a href="${p.links.github}" target="_blank" rel="noopener" class="btn-sm btn-outline-sm">
          <i class="fa-brands fa-github"></i> Github
        </a>
        <a href="${p.links.live}" target="_blank" rel="noopener" class="btn-sm btn-primary-sm">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> Details
        </a>
      </div>
    </div>
  </article>`
).join("");

/* Render certificates */
document.getElementById("cert-grid").innerHTML = CERTIFICATES.map(
  (c) => `
  <article class="cert-card">
    <span class="cert-date">${c.date}</span>
    <h3>${c.name}</h3>
    <p class="cert-place">${c.place}</p>
    <p class="cert-desc">${c.description}</p>
  </article>`
).join("");

/* Contact form */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:saurabhgambhir107@gmail.com?subject=${subject}&body=${body}`;
});

/* GSAP animations */
if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduced) {
    gsap.from(".gsap-hero > *", {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.2,
    });

    gsap.from(".gsap-hero-photo", {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 0.4,
    });

    gsap.utils.toArray(".gsap-title").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 85%" },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });

    gsap.utils.toArray(".gsap-sub").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 88%" },
        y: 30,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
      });
    });

    gsap.utils.toArray(".gsap-card").forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: { trigger: card, start: "top 88%" },
        x: i % 2 === 0 ? -60 : 60,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });
    });

    gsap.utils.toArray(".gsap-skill-group").forEach((group) => {
      gsap.from(group.querySelectorAll(".skill-card"), {
        scrollTrigger: { trigger: group, start: "top 82%" },
        y: 40,
        opacity: 0,
        scale: 0.95,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
    });

    gsap.from("#projects-grid .project-card", {
      scrollTrigger: { trigger: "#projects-grid", start: "top 80%" },
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: "power3.out",
    });

    gsap.from("#cert-grid .cert-card", {
      scrollTrigger: { trigger: "#cert-grid", start: "top 80%" },
      y: 50,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out",
    });

    gsap.from(".gsap-contact > *", {
      scrollTrigger: { trigger: ".gsap-contact", start: "top 82%" },
      y: 40,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
    });
  }
}
