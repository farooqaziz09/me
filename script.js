'use strict';

// Portfolio interactions. No framework or API keys required.
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];
let gsapReady = false;
if (window.gsap && window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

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

// Motion is scoped to this page. Reverting restores the fully readable layout.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const motionSwitch = document.querySelector(".motion-switch");
const canAnimate = !!(window.gsap?.matchMedia && window.ScrollTrigger);
let motionContext;
let paused = false;
try { paused = localStorage.getItem('portfolio-motion') === 'off'; } catch {}
function applyMotion() {
  motionContext?.revert();
  motionContext = null;
  const reduced = motionPreference.matches;
  gsapReady = canAnimate && !reduced && !paused;
  document.documentElement.classList.toggle('motion-off', paused || reduced);
  document.documentElement.classList.toggle('gsap-active', gsapReady);
  motionSwitch.hidden = reduced;
  motionSwitch.textContent = paused ? 'PLAY' : 'PAUSE';
  motionSwitch.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  if (gsapReady) motionContext = window.gsap.context(initGSAPMotion);
}
motionSwitch.addEventListener('click', () => {
  paused = !paused;
  try { localStorage.setItem('portfolio-motion', paused ? 'off' : 'on'); } catch {}
  applyMotion();
});
motionPreference.addEventListener('change', applyMotion);
applyMotion();

function initGSAPMotion() {
  const { gsap, ScrollTrigger } = window;
  const stage = $('.hero-stage');
  const editor = $('.code-window');
  const sweep = () => gsap.fromTo('.stroke-text', {backgroundPosition:'100% 50%'},
    {backgroundPosition:'0% 50%', duration:1.25, ease:'power2.inOut',overwrite:true});
  if (scrollY < 100 && !location.hash.startsWith('#case-')) {
    gsap.from('#hero-heading',{y:13,duration:.6,ease:'power3.out'});
    sweep();
  }
  gsap.timeline({scrollTrigger:{trigger:stage,start:'top 95%',once:true},defaults:{ease:'power3.out'}})
    .from(editor,{y:24,opacity:.6,duration:.75})
    .from('.code-line',{x:14,opacity:.12,stagger:.055,duration:.42},.08)
    .from('.float-card',{scale:.88,opacity:.4,stagger:.14,duration:.65,ease:'back.out(1.5)'},.47);
  const float = gsap.timeline({repeat:-1,yoyo:true,paused:true,defaults:{duration:3.4,ease:'sine.inOut'}})
    .to('.card-experience',{y:-9,x:3},0).to('.card-success',{y:7,x:-3},0);
  ScrollTrigger.create({trigger:stage,start:'top bottom',end:'bottom top',
    onToggle:self=>float.paused(!self.isActive),onRefresh:self=>float.paused(!self.isActive)});
  for(const el of $$('.reveal')) {
    const tl = gsap.timeline({scrollTrigger:{trigger:el,start:'top 96%',once:true}});
    tl.from(el,{y:18,opacity:.75,duration:.58,ease:'power3.out',clearProps:'transform,opacity'});
    const frame = $('.ui-frame',el);
    if(frame) tl.from(frame,{xPercent:7,opacity:.4,duration:.7,ease:'power3.out',clearProps:'transform,opacity'},0);
    const icon = $('.service-symbol',el);
    if(icon) tl.from(icon,{rotation:-50,scale:.65,duration:.75,ease:'back.out(1.3)'},0);
  }
  const mm = gsap.matchMedia();
  mm.add('(min-width:821px) and (hover:hover) and (pointer:fine)',()=>{
    const x = gsap.quickTo(editor,'rotationY',{duration:.65,ease:'power3.out'});
    const y = gsap.quickTo(editor,'rotationX',{duration:.65,ease:'power3.out'});
    const baseX=gsap.getProperty(editor,'rotationY'), baseY=gsap.getProperty(editor,'rotationX');
    function tilt(e) {
      const r=stage.getBoundingClientRect();
      x(baseX+((e.clientX-r.left)/r.width-.5)*13);
      y(baseY-((e.clientY-r.top)/r.height-.5)*10);
    }
    function reset(){x(baseX);y(baseY);}
    stage.addEventListener('pointermove',tilt);
    stage.addEventListener('pointerleave',reset);
    gsap.to('.stage-glow',{y:55,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1}});
    gsap.fromTo('.about-art-number',{y:30},{y:-18,ease:'none',scrollTrigger:{trigger:'.about-art',start:'top bottom',end:'bottom top',scrub:1}});
    return ()=>{stage.removeEventListener('pointermove',tilt);stage.removeEventListener('pointerleave',reset);};
  });
  document.fonts?.ready.then(()=>{if(gsapReady) ScrollTrigger.refresh();});
  return ()=>mm.revert();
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
if (window.matchMedia('(pointer:fine)').matches) {
  $$('.project-visual').forEach(card => {
    card.addEventListener('pointermove', event => {
      if (!gsapReady) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--dx', ((event.clientX-rect.left)/rect.width-.5)*24+'px');
      card.style.setProperty('--dy', ((event.clientY-rect.top)/rect.height-.5)*18+'px');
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
