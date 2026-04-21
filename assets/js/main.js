import { siteContent } from "/assets/js/content.js";

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const currentPath = window.location.pathname;

    this.innerHTML = `
      <header class="site-header">
        <div class="shell nav-shell">
          <a class="brand" href="/">
            <span class="brand-mark">SK</span>
            <span class="brand-copy">
              <strong>${siteContent.profile.name}</strong>
              <small>${siteContent.profile.role}</small>
            </span>
          </a>
          <nav class="site-nav" aria-label="Primary">
            ${renderNavLink("/", "Home", currentPath)}
            ${renderNavLink("/resume/", "Resume", currentPath)}
            ${renderNavLink("/projects/", "Projects", currentPath)}
            ${renderNavLink("/kudos/", "Kudos", currentPath)}
            ${renderNavLink("/about/", "Get to know me", currentPath)}
          </nav>
        </div>
      </header>
    `;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const socialLinks = siteContent.profile.socials
      .map((social) => `<a href="${social.href}" target="_blank" rel="noreferrer">${social.label}</a>`)
      .join("");

    this.innerHTML = `
      <footer class="site-footer">
        <div class="shell footer-shell">
          <div>
            <p class="eyebrow">Contact</p>
            <h2>${siteContent.profile.name}</h2>
            <p>${siteContent.profile.intro}</p>
          </div>
          <div class="footer-links">
            ${socialLinks}
          </div>
        </div>
      </footer>
    `;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);

function renderNavLink(href, label, currentPath) {
  const isActive =
    href === "/"
      ? currentPath === "/"
      : currentPath === href || currentPath.startsWith(href);

  return `<a class="${isActive ? "active" : ""}" href="${href}">${label}</a>`;
}

function renderProjectCards(target, projects) {
  target.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <img src="${project.image}" alt="" />
          <div class="project-card-copy">
            <div class="card-meta">
              <span>${project.year}</span>
              <span>${project.status}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="tag-row">
              ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
            <a class="text-link" href="${project.detailPath}">Open project page</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderKudos(target) {
  target.innerHTML = siteContent.kudos
    .map(
      (item, index) => `
        <article class="kudos-card reveal" style="transition-delay: ${index * 80}ms;">
          <div class="kudos-topline">
            <span>${item.kind}</span>
            <span>0${index + 1}</span>
          </div>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <strong>${item.takeaway}</strong>
        </article>
      `
    )
    .join("");
}

function renderProjectMeta(target) {
  const slug = target.closest("[data-project-slug]")?.dataset.projectSlug;
  const project = siteContent.projects.find((entry) => entry.slug === slug);

  if (!project) {
    return;
  }

  const linksMarkup = project.links.length
    ? project.links
        .map((link) => `<a class="text-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`)
        .join("")
    : '<p class="meta-note">Add GitHub, live demo, or purchase links here later.</p>';

  target.innerHTML = `
    <p class="eyebrow">Project details</p>
    <h2>${project.title}</h2>
    <p>${project.description}</p>
    <div class="meta-stack">
      <div>
        <span class="meta-label">Status</span>
        <strong>${project.status}</strong>
      </div>
      <div>
        <span class="meta-label">Category</span>
        <strong>${project.tags.join(" / ")}</strong>
      </div>
    </div>
    <div class="meta-links">${linksMarkup}</div>
  `;
}

function setupRevealAnimations() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

document.addEventListener("DOMContentLoaded", () => {
  const featuredTarget = document.querySelector("[data-featured-projects]");
  const projectGridTarget = document.querySelector("[data-project-grid]");
  const kudosTarget = document.querySelector("[data-kudos-grid]");
  const metaTarget = document.querySelector("[data-project-meta]");

  if (featuredTarget) {
    renderProjectCards(
      featuredTarget,
      siteContent.projects.filter((project) => project.featured)
    );
  }

  if (projectGridTarget) {
    renderProjectCards(projectGridTarget, siteContent.projects);
  }

  if (kudosTarget) {
    renderKudos(kudosTarget);
  }

  if (metaTarget) {
    renderProjectMeta(metaTarget);
  }

  setupRevealAnimations();
});

