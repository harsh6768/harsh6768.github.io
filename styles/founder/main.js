import { profile, experience, education, projects, skills, venture, coreStack } from '../../data.js';

const $ = (id) => document.getElementById(id);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ext = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- Content ---------- */
$('role').textContent = profile.role;
$('headline').textContent = profile.headline;
$('loc').textContent = profile.location;
$('year').textContent = new Date().getFullYear();
$('mod-key').textContent = isMac ? '⌘' : 'Ctrl';
ext($('nav-github'), profile.github);
ext($('nav-linkedin'), profile.linkedin);
$('styles-link').href = location.pathname.includes('/styles/') ? '../' : './styles/';
$('foot-product').innerHTML = `<a href="${esc(venture.url)}" target="_blank" rel="noopener">${esc(venture.name)}</a>`;

// Building now
const vLink = $('v-link');
vLink.textContent = venture.name;
ext(vLink, venture.url);
$('v-status').textContent = `${venture.status} at ${venture.domain}`;
$('v-tagline').textContent = venture.tagline;
$('v-summary').textContent = venture.summary;
$('v-features').innerHTML = venture.features.map((f) => `<li>${esc(f)}</li>`).join('');
$('v-cats').textContent = `Categories: ${venture.categories.join(', ')}.`;
ext($('v-open'), venture.url);
$('v-open').textContent = `Open ${venture.name}`;
ext($('v-repo'), venture.repo);

// Work. LinkedIn exports end skill lists with "and +5 skills"; drop that tail.
// "Apr 2022 – Present" becomes "2022–now"
const years = (s) => s.split(' – ').map((x) => (/present/i.test(x) ? 'now' : (x.match(/\d{4}/) || [x])[0])).filter((v, i, a) => a.indexOf(v) === i).join('–');
const cleanTech = (s) => s.replace(/\s*and \+\d+ skills?$/i, '').trim();
$('timeline').innerHTML = experience
  .map((e) => {
    const [when, place] = e.period.split(' · ');
    const tech = e.skills ? cleanTech(e.skills) : '';
    return `<li>
      <div class="when">${esc(years(when))}</div>
      <div class="job">
        <h3>${esc(e.role)}</h3>
        <p class="where">${esc(e.company)}${place ? `, ${esc(place)}` : ''}</p>
        ${e.points.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
        ${tech ? `<p class="tech">${esc(tech)}</p>` : ''}
      </div>
    </li>`;
  })
  .join('');

// Other builds: everything except the product itself
const others = projects.filter((p) => p.url !== venture.repo);
$('builds-list').innerHTML = others
  .map((p) => {
    const meta = [p.lang, p.stars ? `${p.stars} stars` : ''].filter(Boolean).join(', ');
    return `<li>
      <div class="b-head"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.name)}</a><span class="meta">${esc(meta)}</span></div>
      <p>${esc(p.desc)}</p>
    </li>`;
  })
  .join('');

// Stack
$('core').textContent = coreStack.join(', ');
const coreSet = new Set(coreStack.map((s) => s.toLowerCase()));
$('also').textContent = skills.filter((s) => !coreSet.has(s.toLowerCase())).join(', ') + '.';

// Education: the degree is enough for a working profile
const degree = education[0];
$('edu').innerHTML = `${esc(degree.degree)}, ${esc(degree.school)} <span>${esc(degree.period.replace(' – ', '–'))}</span>`;

// Contact
const actions = $('contact-actions');
if (profile.email) {
  actions.insertAdjacentHTML('beforeend', `<a class="btn primary" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a><button class="btn" type="button" id="copy-email">Copy email</button>`);
}
actions.insertAdjacentHTML('beforeend', `
  <a class="btn${profile.email ? '' : ' primary'}" href="${esc(profile.linkedin)}" target="_blank" rel="noopener">Message me on LinkedIn</a>
  <a class="btn" href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub</a>`);

async function copyEmail(btn) {
  try {
    await navigator.clipboard.writeText(profile.email);
    if (btn) { btn.textContent = 'Email copied'; btn.classList.add('copied'); }
    return true;
  } catch { return false; }
}
$('copy-email')?.addEventListener('click', (e) => copyEmail(e.currentTarget));

/* ---------- Command palette ---------- */
const icons = {
  open: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M8 4H4v12h12v-4M11 4h5v5M16 4l-7 7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  jump: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M5 4v6a3 3 0 0 0 3 3h7M12 10l3 3-3 3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  code: '<svg viewBox="0 0 20 20" width="16" height="16"><path d="M7 6l-4 4 4 4M13 6l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  copy: '<svg viewBox="0 0 20 20" width="16" height="16"><rect x="7" y="7" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M13 4H5a1 1 0 0 0-1 1v8" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
};

const commands = [
  { group: venture.name, title: `Open ${venture.name}`, hint: venture.domain, icon: 'open', href: venture.url, keys: venture.tagline + ' ' + venture.categories.join(' ') },
  { group: venture.name, title: `Read the ${venture.name} source`, hint: 'GitHub', icon: 'code', href: venture.repo },
  { group: 'On this page', title: 'Building now', hint: venture.name, icon: 'jump', href: '#building', keys: 'product startup founder' },
  { group: 'On this page', title: 'Work', hint: experience.map((e) => e.company).slice(0, 3).join(', '), icon: 'jump', href: '#work', keys: 'experience career jobs ' + experience.map((e) => `${e.role} ${e.company}`).join(' ') },
  { group: 'On this page', title: 'Other builds', hint: `${others.length} projects`, icon: 'jump', href: '#builds', keys: 'projects' },
  { group: 'On this page', title: 'Stack', hint: coreStack.slice(0, 3).join(', '), icon: 'jump', href: '#stack', keys: 'skills ' + skills.join(' ') },
  { group: 'On this page', title: 'Education', hint: degree.school, icon: 'jump', href: '#education' },
  { group: 'On this page', title: 'Contact', hint: 'Get in touch', icon: 'jump', href: '#contact', keys: 'email hire' },
  ...others.map((p) => ({ group: 'Projects', title: p.name, hint: p.desc, icon: 'code', href: p.url, keys: p.lang, searchOnly: true })),
  { group: 'Elsewhere', title: 'GitHub', hint: profile.github.replace('https://', ''), icon: 'open', href: profile.github },
  { group: 'Elsewhere', title: 'LinkedIn', hint: 'harsh6768', icon: 'open', href: profile.linkedin },
  ...(profile.email ? [{ group: 'Elsewhere', title: 'Copy email address', hint: profile.email, icon: 'copy', run: () => copyEmail() }] : []),
];

const input = $('q');
const list = $('results');
let visible = [];
let active = 0;

function matches(cmd, q) {
  if (!q) return !cmd.searchOnly;
  const hay = `${cmd.title} ${cmd.hint || ''} ${cmd.keys || ''} ${cmd.group}`.toLowerCase();
  return q.split(/\s+/).every((t) => hay.includes(t));
}

function render() {
  const q = input.value.trim().toLowerCase();
  visible = commands.filter((c) => matches(c, q));
  active = Math.min(active, Math.max(visible.length - 1, 0));
  if (!visible.length) {
    list.innerHTML = `<li class="empty">Nothing matches “${esc(input.value)}”. Try “payments”, “kafka” or “json”.</li>`;
    input.removeAttribute('aria-activedescendant');
    return;
  }
  let html = '';
  let lastGroup = '';
  visible.forEach((c, i) => {
    if (c.group !== lastGroup) { html += `<li class="group" role="presentation">${esc(c.group)}</li>`; lastGroup = c.group; }
    html += `<li role="option" id="opt-${i}" data-i="${i}" aria-selected="${i === active}">
      <span class="ico" aria-hidden="true">${icons[c.icon]}</span>
      <span class="title">${esc(c.title)}</span>
      <span class="hint">${esc(c.hint || '')}</span>
    </li>`;
  });
  list.innerHTML = html;
  input.setAttribute('aria-activedescendant', `opt-${active}`);
}

function setActive(i) {
  if (!visible.length) return;
  active = (i + visible.length) % visible.length;
  list.querySelectorAll('[role="option"]').forEach((el) => el.setAttribute('aria-selected', String(+el.dataset.i === active)));
  input.setAttribute('aria-activedescendant', `opt-${active}`);
  list.querySelector(`#opt-${active}`)?.scrollIntoView({ block: 'nearest' });
}

function run(cmd, newTab = false) {
  if (!cmd) return;
  if (cmd.run) { cmd.run(); return; }
  if (cmd.href.startsWith('#')) {
    const target = document.querySelector(cmd.href);
    target?.scrollIntoView();
    history.replaceState(null, '', cmd.href);
    target?.querySelector('h2')?.setAttribute('tabindex', '-1');
    target?.querySelector('h2')?.focus({ preventScroll: true });
    return;
  }
  if (newTab || /^https?:/.test(cmd.href)) window.open(cmd.href, '_blank', 'noopener');
  else location.href = cmd.href;
}

input.addEventListener('input', () => { active = 0; render(); });
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); run(visible[active], e.metaKey || e.ctrlKey); }
  else if (e.key === 'Escape') { input.value ? (input.value = '', render()) : input.blur(); }
});
list.addEventListener('mousemove', (e) => {
  const opt = e.target.closest('[role="option"]');
  if (opt && +opt.dataset.i !== active) setActive(+opt.dataset.i);
});
list.addEventListener('click', (e) => {
  const opt = e.target.closest('[role="option"]');
  if (opt) run(visible[+opt.dataset.i], e.metaKey || e.ctrlKey);
});

function focusPalette() {
  input.scrollIntoView({ block: 'center' });
  input.focus({ preventScroll: true });
  input.select();
}
$('open-palette').addEventListener('click', focusPalette);
document.addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); focusPalette(); }
  else if (e.key === '/' && !typing) { e.preventDefault(); focusPalette(); }
});

render();
