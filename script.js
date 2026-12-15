'use strict';

// Portfolio interactions. No framework or API keys required.
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Use GSAP when both scripts are available; the site remains functional otherwise.
const gsapReady = !reducedMotion && typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
if (gsapReady) {
  window.gsap.registerPlugin(window.ScrollTrigger);
  document.documentElement.classList.add('gsap-active');
}

const projectData = {
  lodgex: {
    title: 'Lodgex / CampReservations',
    description: 'A workforce accommodation and operations platform coordinating reservations, staff rotations, room allocation, kitchen and housekeeping workflows.',
    contribution: ["Built drag-and-drop scheduling, rotation calendars and room allocation tools so teams can plan arrivals and departures together.", "Scoped access by tenant, company hierarchy and role. Integrated SAML sign-in and REST APIs.", "Optimized MySQL queries with indexes and caching. Added PHPUnit tests and Excel and PDF reports."],
    stack: ['Laravel 12', 'PHP', 'MySQL', 'React', 'Inertia.js', 'REST APIs', 'SAML SSO', 'PHPUnit'],
    links: [
      { label: 'RESERVATIONS ↗', href: 'https://reservations.lodgex.ca/' },
      { label: 'ADMIN PORTAL ↗', href: 'https://portal.lodgex.ca/' }
    ]
  },
  smartlodge: {
    title: 'Smart Lodge',
    description: 'A custom digital platform for property and lodge operations, designed around efficient, practical workflows.',
    contribution: ["Built Laravel workflows for day-to-day property management.", "Connected the JavaScript interface to the underlying MySQL records so lodge staff can manage operations in one place."],
    stack: ['Laravel', 'PHP', 'MySQL', 'JavaScript', 'Web Applications'],
    links: [{ label: 'VISIT SMART LODGE ↗', href: 'https://smart-lodge.campreservations.net/' }]
  },
  harpoon: {
    title: 'Harpoon',
    description: 'A product experience centered on time tracking, business management and financial workflows.',
    contribution: ["Worked on the interfaces that connect time tracking with financial workflows.", "Contributed to both the user interface and the application logic behind it."],
    stack: ['Full-Stack Development', 'SaaS', 'Product Engineering'],
    links: []
  },
  fixlocal: {
    title: 'FixLocal',
    description: 'A service-oriented web product emphasizing straightforward discovery, navigation and responsive presentation.',
    contribution: ["Designed responsive layouts for finding local services on desktop and mobile.", "Organized navigation and front-end components around the service discovery process."],
    stack: ['Web Development', 'Responsive UI', 'Product Design'],
    links: []
  },
  pixako: {
    title: 'White-Label Email Marketing Platform',
    description: 'A Laravel and React email marketing platform supporting campaign management, landing-page design and automation workflows.',
    contribution: ["Built tools for creating campaigns, designing landing pages and automating emails in Laravel and React.", "Led technical decisions and reviewed code across the platform team."],
    stack: ['Laravel', 'PHP', 'React', 'Campaign Management', 'Marketing Automation'],
    links: []
  },
  kpboard: {
    title: 'KP Government Web Platform · KP IT Board',
    description: 'Development, maintenance and modernization work on kp.gov.pk and related government subdomains.',
    contribution: ["Led development and maintenance of kp.gov.pk and related government sites.", "Updated legacy PHP and CodeIgniter interfaces and introduced Git for tracking changes."],
    stack: ['PHP', 'CodeIgniter', 'Git', 'Web Maintenance', 'Modernization'],
    links: [{ label: 'OFFICIAL KP PORTAL ↗', href: 'https://kp.gov.pk/' }]
  }
};

// Accessible mobile navigation.
const menuButton = $('#menu-toggle');
const nav = $('#primary-nav');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  nav.classList.remove('open');
}
menuButton.addEventListener('click', () => {
  const opening = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', opening);
});
$$('#primary-nav a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
window.addEventListener('resize', () => { if (window.innerWidth > 820) closeMenu(); });

// Lightweight scroll effects.
const header = $('.site-header');
const progress = $('#page-progress');
let scrollScheduled = false;
function syncScroll() {
  const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
  progress.style.width = `${Math.max(0, Math.min(100, window.scrollY / max * 100))}%`;
  header.classList.toggle('scrolled', window.scrollY > 20);
  scrollScheduled = false;
}
window.addEventListener('scroll', () => {
  if (!scrollScheduled) { scrollScheduled = true; requestAnimationFrame(syncScroll); }
}, { passive: true });
syncScroll();

// Motion system: GSAP owns scroll reveals when available. IntersectionObserver
// continues to provide a lightweight fallback when the CDN is offline/blocked.
const revealItems = $$('.reveal');
if (gsapReady) {
  initGSAPMotion();
} else if (reducedMotion || !('IntersectionObserver' in window)) {
  revealItems.forEach(item => item.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .08, rootMargin: '0px 0px 70px 0px' });
  revealItems.forEach(item => revealObserver.observe(item));
}

/** Subtle, purposeful motion rather than excessive page movement. */
function initGSAPMotion() {
  const { gsap, ScrollTrigger } = window;

  // Consistent easing keeps branding, typography and illustrated UI cohesive.
  gsap.defaults({ ease: 'power3.out' });
  const intro = gsap.timeline({ defaults: { duration: .78 } });
  intro
    .from('#hero-heading', { y: 16, duration: .6 })
    .from('.hero-stage .code-window', { y: 34, rotate: -1.5, autoAlpha: 0, duration: 1.05 }, '<')
    .from('.hero-stage .float-card', { y: 25, scale: .93, autoAlpha: 0, stagger: .16, duration: .7 }, '-=.7')
    .from('.hero-footer > *', { y: 14, autoAlpha: 0, stagger: .12, duration: .6 }, '-=.6');

  // Gently floating panels; existing CSS rotations are preserved by GSAP.
  intro.eventCallback('onComplete', () => {
    gsap.to('.code-window', { y: -10, repeat: -1, yoyo: true, duration: 3.2, ease: 'sine.inOut' });
    gsap.to('.card-experience', { y: 9, x: 3, repeat: -1, yoyo: true, duration: 3.6, ease: 'sine.inOut' });
    gsap.to('.card-success', { y: -8, x: -2, repeat: -1, yoyo: true, duration: 4.1, ease: 'sine.inOut' });
  });

  // Keep each section readable until it enters view. No pinned sections or scroll hijacking.
  revealItems.forEach((el) => {
    gsap.fromTo(el,
      { y: 32, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 91%', once: true },
        onComplete: () => el.classList.add('visible')
      });
  });

  // Restrained depth and kinetic typography on larger, precise-pointer screens.
  const mm = gsap.matchMedia();
  mm.add('(min-width: 821px) and (prefers-reduced-motion: no-preference)', () => {
    gsap.to('.stage-glow', {
      y: 55,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.4 }
    });
    gsap.fromTo('.about-art-number', { y: 30 }, {
      y: -18,
      ease: 'none',
      scrollTrigger: { trigger: '.about-art', start: 'top bottom', end: 'bottom top', scrub: 1.5 }
    });
  });

  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('.project-visual').forEach(visual => {
      const arrow = visual.querySelector('.visual-arrow');
      if (!arrow) return;
      visual.addEventListener('pointerenter', () => {
        gsap.to(arrow, { x: 4, y: -4, duration: .3, ease: 'power2.out', overwrite: 'auto' });
      });
      visual.addEventListener('pointerleave', () => {
        gsap.to(arrow, { x: 0, y: 0, duration: .4, ease: 'power2.out', overwrite: 'auto' });
      });
    });
  }

  // Recalculate start positions after fonts load and device orientation changes.
  if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
}

// Functional project category filters.
$$('.filter').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.filter;
    $$('.filter').forEach(item => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });
    $$('.project-card').forEach(card => {
      card.hidden = value !== 'all' && !card.dataset.category.split(' ').includes(value);
    });
    // Filtering changes document height; update the scroll reveal thresholds.
    if (gsapReady) requestAnimationFrame(() => window.ScrollTrigger.refresh());
  });
});

// Display project details in a native keyboard-accessible dialog.
const dialog = $('#project-dialog');
const dialogClose = $('#dialog-close');
let previousFocus = null;
function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  previousFocus = document.activeElement;
  $('#dialog-title').textContent = project.title;
  $('#dialog-description').textContent = project.description;
  $('#dialog-contribution').replaceChildren(...project.contribution.map(text => {
    const li = document.createElement('li');
    li.textContent = text;
    return li;
  }));
  $('#share-case').textContent = 'Copy case study link ↗';
  const tagContainer = $('#dialog-tags');
  tagContainer.replaceChildren();
  project.stack.forEach(item => { const tag = document.createElement('span'); tag.textContent = item; tagContainer.appendChild(tag); });
  const linksContainer = $('#dialog-links');
  linksContainer.replaceChildren();
  project.links.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    linksContainer.appendChild(a);
  });
  const contact = document.createElement('a');
  contact.className = 'dialog-contact';
  contact.href = `mailto:farooqaziz64@gmail.com?subject=${encodeURIComponent(`Question about ${project.title}`)}`;
  contact.textContent = 'ASK ABOUT THIS PROJECT ↗';
  linksContainer.appendChild(contact);
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('dialog-open');
  if (gsapReady) {
    window.gsap.fromTo($('.dialog-inner'),
      { y: 20, scale: .985, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: .43, ease: 'power3.out', overwrite: 'auto' });
  }
}
// Allow direct project links from proposals and preserve the visitor's scroll position.
const caseHash = key => '#case-' + key;
function syncCase() {
  const key = location.hash.slice(6);
  if (location.hash.startsWith('#case-') && Object.hasOwn(projectData, key)) {
    openProject(key);
  } else if (dialog.open) dialog.close();
}
$$('.project-open').forEach(button => button.addEventListener('click', () => {
  history.pushState({caseStudy:true}, '', caseHash(button.dataset.open));
  syncCase();
}));
window.addEventListener('hashchange', syncCase);
$('#share-case').addEventListener('click', async event => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(location.href);
    button.textContent = 'Link copied ✓';
  } catch { button.textContent = location.href; }
});
syncCase();
function closeProject() { if (dialog.open) dialog.close(); }
dialogClose.addEventListener('click', closeProject);
dialog.addEventListener('click', event => { if (event.target === dialog) closeProject(); });
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); previousFocus?.focus({preventScroll:true});
  if (location.hash.startsWith('#case-')) {
    if (history.state?.caseStudy) history.back();
    else history.replaceState(null, '', location.pathname + location.search);
  } });

// Small flashlight-hover effect on the artwork (pointer devices only).
if (!reducedMotion && window.matchMedia('(pointer:fine)').matches) {
  $$('.project-visual').forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${((event.clientX - rect.left) / rect.width * 100).toFixed(1)}%`);
      card.style.setProperty('--mouse-y', `${((event.clientY - rect.top) / rect.height * 100).toFixed(1)}%`);
    }, { passive: true });
  });
}

// User-friendly clipboard copying, with a fallback for local file previews.
let toastTimeout;
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2500);
}
$('#copy-email').addEventListener('click', async () => {
  const email = 'farooqaziz64@gmail.com';
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(email);
    else {
      const input = document.createElement('textarea');
      input.value = email;
      input.style.position = 'fixed';
      input.style.left = '-1000px';
      document.body.append(input);
      input.select();
      if (!document.execCommand('copy')) throw new Error('Copy not supported');
      input.remove();
    }
    showToast('EMAIL COPIED TO CLIPBOARD ✓');
  } catch (_) { showToast('COPY FAILED — EMAIL IS SHOWN ABOVE'); }
});

// Display user's target working timezone without requiring location permissions.
function updateTime() {
  try {
    const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date());
    $('#local-time').textContent = `${time} PKT`;
  } catch (_) { $('#local-time').textContent = 'PKT / UTC+5'; }
}
updateTime();
setInterval(updateTime, 60_000);
$('#copyright-year').textContent = String(new Date().getFullYear());
