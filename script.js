/* =========================================================
   EASY CONFIG — Update your links & future projects here!
   ========================================================= */

const PROFILE = {
  email: 'roey.dev@example.com',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
};

/**
 * Add your future projects to this list!
 * - category: 'web' | 'app' | 'upcoming'
 * - status: 'Live' | 'In Progress' | 'Coming Soon'
 * - liveUrl / repoUrl: set to a URL string when ready, or '' if not published yet
 */
const PROJECTS = [
  {
    title: 'Personal Portfolio v1',
    description:
      'This very site — a fast, responsive dark-mode portfolio built from scratch with semantic HTML, modern CSS, and vanilla JavaScript.',
    category: 'web',
    status: 'Live',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: '#top',
    repoUrl: 'https://github.com/yourusername/portfolio',
    isPlaceholder: false,
  },
  {
    title: 'Propada System',
    description:
      'Capstone study — Web dashboard system developed for the Municipality of Padada.',
    category: 'web',
    status: 'In Progress',
    tags: ['Capstone Study', 'Dashboard', 'Web App'],
    liveUrl: 'http://127.0.0.1:8000/dashboard/',
    repoUrl: '',
    isPlaceholder: false,
  },
  {
    title: 'Future Project #02',
    description:
      'Reserved slot for an upcoming desktop, mobile, or CLI project. Add your live demo and GitHub repo links in script.js whenever it is ready.',
    category: 'app',
    status: 'Coming Soon',
    tags: ['Python', 'Automation', 'Tools'],
    liveUrl: '',
    repoUrl: '',
    isPlaceholder: true,
  },
];

/* =========================================================
   App Initialization
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  applyProfileLinks();
  renderProjects('all');
  initProjectFilters();
  initCopyEmail();
  initNavigation();
  initScrollReveal();

  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});

function applyProfileLinks() {
  document.querySelectorAll('[data-profile-link="github"]').forEach((el) => {
    el.setAttribute('href', PROFILE.github);
  });
  document.querySelectorAll('[data-profile-link="linkedin"]').forEach((el) => {
    el.setAttribute('href', PROFILE.linkedin);
  });
  document.querySelectorAll('[data-profile-link="email"]').forEach((el) => {
    el.setAttribute('href', `mailto:${PROFILE.email}`);
  });
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.dataset.email = PROFILE.email;
  }
}

function getStatusClass(status) {
  const normalized = status.toLowerCase();
  if (normalized === 'live') return 'status-badge--live';
  if (normalized === 'in progress') return 'status-badge--progress';
  return 'status-badge--planned';
}

function renderProjects(filter) {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const filtered =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = `
      <article class="project-card card project-card--placeholder">
        <div class="project-card__top">
          <span class="project-card__number">00</span>
          <span class="status-badge status-badge--planned">Empty</span>
        </div>
        <h3 class="project-card__title">Nothing here yet</h3>
        <p class="project-card__desc">Add a project with category <code>${filter}</code> in <code>script.js</code> to display it here.</p>
      </article>
    `;
    return;
  }

  grid.innerHTML = filtered
    .map((project, index) => {
      const num = String(index + 1).padStart(2, '0');
      const statusClass = getStatusClass(project.status);
      const placeholderClass = project.isPlaceholder ? 'project-card--placeholder' : '';

      const tagsHtml = project.tags
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join('');

      const isInternalLive = project.liveUrl && project.liveUrl.startsWith('#');
      const liveTargetAttrs = isInternalLive ? '' : 'target="_blank" rel="noopener noreferrer"';
      const titleHtml = project.liveUrl
        ? `<a href="${escapeHtml(project.liveUrl)}" ${liveTargetAttrs} class="project-card__title-link">${escapeHtml(project.title)}</a>`
        : escapeHtml(project.title);

      const links = [];
      if (project.liveUrl) {
        links.push(`
          <a href="${escapeHtml(project.liveUrl)}" ${liveTargetAttrs} class="project-link">
            Live Demo &rarr;
          </a>
        `);
      }
      if (project.repoUrl) {
        links.push(`
          <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
            Source Code
          </a>
        `);
      }
      if (links.length === 0) {
        links.push(`<span class="project-link project-link--muted">Links coming soon</span>`);
      }

      return `
        <article class="project-card card ${placeholderClass}">
          <div class="project-card__top">
            <span class="project-card__number">${num}</span>
            <span class="status-badge ${statusClass}">${escapeHtml(project.status)}</span>
          </div>
          <h3 class="project-card__title">${titleHtml}</h3>
          <p class="project-card__desc">${escapeHtml(project.description)}</p>
          <div class="tag-list">${tagsHtml}</div>
          <div class="project-card__links">${links.join('')}</div>
        </article>
      `;
    })
    .join('');
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter || 'all');
    });
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  const label = document.getElementById('copyEmailLabel');
  if (!btn || !label) return;

  let timeoutId;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email || PROFILE.email;
    try {
      await navigator.clipboard.writeText(email);
      label.textContent = 'Copied!';
    } catch {
      label.textContent = email;
    }

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      label.textContent = 'Copy Email';
    }, 2000);
  });
}

function initNavigation() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (navbar) {
        navbar.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    },
    { passive: true }
  );

  // Highlight active section link on scroll
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
