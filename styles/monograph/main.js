import { profile, experience, education, projects, skills, venture, coreStack, padharoji } from '../../data.js';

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
  ['Founder', `${venture.name}, ${padharoji.name}`],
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

// Stats that count up when they scroll in.
const stats = [
  [70, 'browser tools', 'var(--accent)'],
  [venture.categories.length, 'categories', 'var(--rose)'],
  [0, 'servers your data touches', 'var(--teal)'],
  [0, 'sign-ups needed', 'var(--live)'],
];
$('stats').innerHTML = stats.map(([n, l, c], i) => `<div class="stat reveal d${i}" style="--c:${c}"><b data-n="${n}">${reduceMotion ? n : 0}</b><span>${esc(l)}</span></div>`).join('');
const countIO = new IntersectionObserver((entries) => entries.forEach((en) => {
  if (!en.isIntersecting) return;
  countIO.unobserve(en.target);
  const el = en.target, to = +el.dataset.n, t0 = performance.now();
  if (!to) { el.textContent = '0'; return; }
  const tick = (t) => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(to * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}), { threshold: 0.6 });
if (!reduceMotion) document.querySelectorAll('.stat b').forEach((b) => countIO.observe(b));

// Three real, tiny tools, in the spirit of the product.
const demoIn = $('demo-in');
const demoOut = $('demo-out');
const highlight = (json) => esc(json).replace(
  /(&quot;(?:\\.|(?!&quot;).)*&quot;)(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
  (m, str, colon, lit) => {
    if (str) return colon ? `<span class="k">${str}</span>${colon}` : `<span class="s">${str}</span>`;
    if (lit) return `<span class="b">${lit}</span>`;
    return `<span class="n">${m}</span>`;
  },
);
const b64 = (t) => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
const tools = [
  { id: 'json', label: 'JSON', input: 'Minified JSON', sample: JSON.stringify({ tool: 'json-formatter', runs: 'in-browser', server: null, tools: 70, tags: ['no-signup', 'private'] }),
    run: (v) => { const out = JSON.stringify(JSON.parse(v), null, 2); return { html: highlight(out), text: out }; } },
  { id: 'b64', label: 'Base64', input: 'Text to encode', sample: 'Every small dev tool, one tab away.',
    run: (v) => { const out = b64(v); return { html: `<span class="s">${esc(out)}</span>`, text: out }; } },
  { id: 'url', label: 'URL', input: 'Text to URL-encode', sample: 'https://yourtoolkit.in/search?q=json to csv&lang=en',
    run: (v) => { const out = encodeURIComponent(v); return { html: esc(out).replace(/%[0-9A-F]{2}/g, (m) => `<span class="n">${m}</span>`), text: out }; } },
];
let tool = tools[0], lastText = '';
const drafts = Object.fromEntries(tools.map((t) => [t.id, t.sample]));
const run = () => {
  drafts[tool.id] = demoIn.value;
  try { const r = tool.run(demoIn.value); demoOut.innerHTML = r.html; lastText = r.text; }
  catch (e) { demoOut.innerHTML = `<span class="e">${esc(e.message)}</span>`; lastText = ''; }
};
$('tabs').innerHTML = tools.map((t, i) => `<button role="tab" type="button" id="tab-${t.id}" aria-selected="${i === 0}">${t.label}</button>`).join('');
const pick = (t) => {
  tool = t;
  document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-selected', b.id === `tab-${t.id}`));
  $('demo-label').textContent = t.input;
  demoIn.value = drafts[t.id];
  run();
};
tools.forEach((t) => $(`tab-${t.id}`).addEventListener('click', () => pick(t)));
$('tabs').addEventListener('keydown', (e) => {
  if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const i = (tools.indexOf(tool) + (e.key === 'ArrowRight' ? 1 : tools.length - 1)) % tools.length;
  pick(tools[i]); $(`tab-${tools[i].id}`).focus();
});
demoIn.addEventListener('input', run);
$('copy').addEventListener('click', async () => {
  const btn = $('copy');
  try { await navigator.clipboard.writeText(lastText); btn.textContent = 'Copied'; btn.classList.add('done'); }
  catch { btn.textContent = 'Select & copy'; }
  setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
});
pick(tools[0]);


/* ---------- Padharoji ---------- */
$('p-name').textContent = padharoji.name;
$('p-tagline').textContent = padharoji.tagline;
$('p-summary').textContent = padharoji.summary;
$('p-domain').textContent = padharoji.domain;
$('p-features').innerHTML = padharoji.features.map((f) => `<li>${esc(f)}</li>`).join('');
$('p-fns').innerHTML = padharoji.functions.map((f) => `<li>${esc(f)}</li>`).join('');
ext($('p-open'), padharoji.url);
ext($('p-insta'), padharoji.instagram);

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
const finePointer = matchMedia('(pointer: fine)').matches;
document.querySelectorAll('.build').forEach((card) => {
  card.addEventListener('pointermove', (ev) => {
    const r = card.getBoundingClientRect();
    const x = ev.clientX - r.left, y = ev.clientY - r.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
    if (finePointer && !reduceMotion) card.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 5}deg) rotateY(${(x / r.width - 0.5) * 6}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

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
  <a class="btn" href="${esc(venture.url)}" target="_blank" rel="noopener">${esc(venture.domain)}</a>
  <a class="btn" href="${esc(padharoji.url)}" target="_blank" rel="noopener">${esc(padharoji.domain)}</a>`);

/* ---------- Nav + reveal ---------- */
const nav = document.querySelector('.nav');
const bar = $('progress'), toTop = $('to-top');
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 24);
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  toTop.classList.toggle('show', scrollY > innerHeight * 0.9);
};
toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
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

/* ---------- Theme ---------- */
const root = document.documentElement;
$('theme').addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('hc-theme', next); } catch {}
});

/* ---------- Mobile menu ---------- */
const sheet = $('sheet'), menuBtn = $('menu-btn');
const setMenu = (open) => {
  sheet.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  document.body.style.overflow = open ? 'hidden' : '';
};
menuBtn.addEventListener('click', () => setMenu(!sheet.classList.contains('open')));
sheet.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* ---------- Rotating word ---------- */
const rot = $('rot'), words = [...rot.children];
const fit = (el) => { rot.style.width = `${el.firstElementChild.getBoundingClientRect().width}px`; };
document.fonts?.ready.then(() => fit(words[0]));
if (!reduceMotion) {
  let w = 0;
  setInterval(() => {
    if (document.hidden) return;
    const cur = words[w]; w = (w + 1) % words.length;
    cur.classList.remove('on'); cur.classList.add('out');
    words[w].classList.remove('out'); words[w].classList.add('on'); fit(words[w]);
    setTimeout(() => cur.classList.remove('out'), 700);
  }, 2400);
}
