import { profile, experience, education, projects, skills, venture, coreStack } from '../../data.js';

const $ = (id) => document.getElementById(id);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ext = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Hero ---------- */
$('name').textContent = profile.name;
$('role').textContent = profile.role;
$('headline').textContent = profile.headline;
$('loc').textContent = profile.location.split(',')[0];
$('now-name').textContent = venture.name;
$('now-sub').textContent = `${venture.status} · ${venture.domain}`;
$('year').textContent = new Date().getFullYear();
$('styles-link').href = location.pathname.includes('/styles/') ? '../' : './styles/';

const current = experience[0];
const firstYear = Math.min(...experience.filter((e) => !/freelance/i.test(e.role)).map((e) => +e.period.match(/\d{4}/)[0]));
$('facts').innerHTML = [
  ['Founder', venture.name],
  ['Day job', `${current.role}, ${current.company}`],
  ['Based in', profile.location],
  ['Shipping since', firstYear],
].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');

const clock = () => {
  $('clock').textContent = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date()) + ' IST';
};
clock(); setInterval(clock, 30_000);

/* ---------- Venture ---------- */
$('v-status').textContent = `${venture.status} · ${venture.domain}`;
$('v-name').textContent = venture.name;
$('v-tagline').textContent = venture.tagline;
$('v-summary').textContent = venture.summary;
$('v-domain').textContent = venture.domain;
$('v-features').innerHTML = venture.features.map((f) => `<li>${esc(f)}</li>`).join('');
$('v-cats').innerHTML = venture.categories.map((c) => `<li>${esc(c)}</li>`).join('');
ext($('v-open'), venture.url);
ext($('v-repo'), venture.repo);

// A real, tiny JSON formatter, in the spirit of the product.
const demoIn = $('demo-in');
const demoOut = $('demo-out');
demoIn.value = JSON.stringify({ tool: 'json-formatter', runs: 'in-browser', server: null, tools: 70, tags: ['no-signup', 'private'] });
const highlight = (json) => esc(json).replace(
  /(&quot;(?:\\.|(?!&quot;).)*&quot;)(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
  (m, str, colon, lit) => {
    if (str) return colon ? `<span class="k">${str}</span>${colon}` : `<span class="s">${str}</span>`;
    if (lit) return `<span class="b">${lit}</span>`;
    return `<span class="n">${m}</span>`;
  },
);
const format = () => {
  try {
    demoOut.innerHTML = highlight(JSON.stringify(JSON.parse(demoIn.value), null, 2));
  } catch (e) {
    demoOut.innerHTML = `<span class="e">${esc(e.message)}</span>`;
  }
};
demoIn.addEventListener('input', format);
format();

/* ---------- Work ---------- */
const years = (p) => {
  const [a, b] = p.match(/\d{4}|Present/g) || [];
  return b ? `${a}–${b === 'Present' ? 'Now' : b.slice(2)}` : a;
};
$('work-list').innerHTML = experience.map((e, i) => {
  const place = e.period.split('·')[1]?.trim();
  const detail = e.points.length || e.skills;
  const tags = e.skills ? e.skills.replace(/ and \+\d+ skills?/, '').split(/,\s*/).join(' · ') : '';
  return `<li class="job reveal">
    <button aria-expanded="false" ${detail ? '' : 'disabled'} aria-controls="job-${i}">
      <span class="yr mono">${esc(years(e.period))}</span>
      <span class="co">${esc(e.company)}<small>${esc(e.role)}${place ? ` · ${esc(place)}` : ''}</small></span>
      <span class="one">${esc(e.oneLine || '')}</span>
      <span class="plus" aria-hidden="true">${detail ? '+' : ''}</span>
    </button>
    <div class="more" id="job-${i}"><div>
      ${e.points.length ? `<ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
      ${tags ? `<p class="tags mono">${esc(tags)}</p>` : ''}
    </div></div>
  </li>`;
}).join('');
document.querySelectorAll('.job button:not([disabled])').forEach((b) => b.addEventListener('click', () => {
  const li = b.parentElement;
  const open = li.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
}));

/* ---------- Builds ---------- */
$('builds-grid').innerHTML = projects.filter((p) => p.name !== venture.name).map((p) => `
  <a class="build reveal" href="${esc(p.url)}" target="_blank" rel="noopener">
    <span class="meta mono"><span>${esc(p.lang)}</span><span>${p.stars ? `★ ${p.stars}` : ''}</span></span>
    <span class="go" aria-hidden="true">→</span>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p.desc)}</p>
  </a>`).join('');
document.querySelectorAll('.build').forEach((card) => card.addEventListener('pointermove', (ev) => {
  const r = card.getBoundingClientRect();
  card.style.setProperty('--x', `${ev.clientX - r.left}px`);
  card.style.setProperty('--y', `${ev.clientY - r.top}px`);
}));

/* ---------- Stack ---------- */
const row = skills.map((s) => `<span>${esc(s)}</span>`).join('');
$('track').innerHTML = row + row;
$('core').textContent = coreStack.join('  ·  ');

/* ---------- Education ---------- */
$('edu').innerHTML = education.map((e) => `<li class="reveal">
  <span class="yr mono">${esc(e.period)}</span>
  <span><b>${esc(e.school)}</b><span class="d">${esc(e.degree)}</span>${e.detail ? `<i>${esc(e.detail)}</i>` : ''}</span>
</li>`).join('');

/* ---------- Contact ---------- */
const actions = $('contact-actions');
if (profile.email) actions.insertAdjacentHTML('beforeend', `<a class="btn solid" href="mailto:${esc(profile.email)}">${esc(profile.email)} <span class="arrow">→</span></a>`);
actions.insertAdjacentHTML('beforeend', `
  <a class="btn${profile.email ? '' : ' solid'}" href="${esc(profile.linkedin)}" target="_blank" rel="noopener">Message on LinkedIn <span class="arrow">→</span></a>
  <a class="btn" href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub</a>
  <a class="btn" href="${esc(venture.url)}" target="_blank" rel="noopener">${esc(venture.domain)}</a>`);

/* ---------- Nav + reveal ---------- */
const nav = document.querySelector('.nav');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const links = [...document.querySelectorAll('.nav nav a')];
const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (en.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${en.target.id}`));
}), { rootMargin: '-45% 0px -50% 0px' });
links.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

const els = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) els.forEach((el) => el.classList.add('in'));
else {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((el) => io.observe(el));
}
