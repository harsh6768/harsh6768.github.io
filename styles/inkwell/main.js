import { profile, experience, education, projects, skills, venture, coreStack, padharoji, resume } from '../../data.js?v=20261224d';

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

// Visitor count from GoatCounter's public counter. Stays hidden if it can't load.
const visits = $('visits'), visitsN = $('visits-n');
// GoatCounter caches each number for up to 4 hours, so read the site total and the
// home page count together and show whichever is higher.
const gc = (path) => fetch(`https://harsh6768.goatcounter.com/counter/${path}.json`)
  .then((r) => (r.ok ? r.json() : { count_unique: '0' }))
  .then((j) => parseInt(String(j.count_unique).replace(/\D/g, ''), 10) || 0)
  .catch(() => 0);
Promise.all([gc('TOTAL'), gc('%2F')])
  .then((ns) => {
    const total = Math.max(...ns);
    if (!total) return;
    visits.hidden = false;
    const show = (n) => { visitsN.textContent = n.toLocaleString('en-IN'); };
    if (reduceMotion) return show(total);
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const step = (t) => {
        const k = Math.min(1, (t - t0) / 1400);
        show(Math.round(total * (1 - (1 - k) ** 3)));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(visits);
  })
  .catch(() => {});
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
      ${e.points.length ? `<ul>${e.points.map((p) => `<li>${esc(p).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</li>`).join('')}</ul>` : ''}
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
const wideBuild = (p) => `
  <article class="build wide reveal" id="${esc(p.covers.folder)}">
    <span class="meta mono"><span>${esc(p.lang)}</span></span>
    <span class="go" aria-hidden="true">→</span>
    <div class="covers" aria-hidden="true">${p.covers.names.map((n) => `<img src="../../images/${esc(p.covers.folder)}/${esc(n)}.webp" width="400" height="500" alt="" loading="lazy" />`).join('')}</div>
    <h3><a href="${esc(p.live)}" target="_blank" rel="noopener">${esc(p.name)}</a></h3>
    <p>${esc(p.desc)}</p>
    <a class="code mono" href="${esc(p.url)}" target="_blank" rel="noopener">Code on GitHub</a>
  </article>`;
const kits = projects.filter((p) => p.covers);
$('kits').innerHTML = kits.map(wideBuild).join('');
$('new-kit').innerHTML = kits.slice(0, 1).map((p) => `<a href="${esc(p.live)}" target="_blank" rel="noopener">
  <span class="fan" aria-hidden="true">${p.covers.names.slice(0, 3).map((n) => `<img src="../../images/${esc(p.covers.folder)}/${esc(n)}.webp" width="400" height="500" alt="" />`).join('')}</span>
  <span class="new-label hand"><i>new:</i> <b>${esc(p.name)}</b></span></a>`).join('');
$('builds-grid').innerHTML = projects.filter((p) => p.name !== venture.name && !p.covers).map((p) => `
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

/* ---------- Résumé ---------- */
const root0 = location.pathname.includes('/styles/') ? '../../' : './';
['resume-hero', 'resume-contact', 'resume-menu'].forEach((id) => {
  const a = $(id); if (!a) return;
  a.href = root0 + profile.resume;
  a.setAttribute('download', 'Harsh_Chaurasiya_Resume.pdf');
});

/* ---------- Contact ---------- */
const ico = {
  in: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="4" fill="#0A66C2"/><path fill="#fff" transform="translate(3.6 3.4) scale(.7)" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig-grad" cx="0.3" cy="1.07" r="1.25"><stop offset="0" stop-color="#FFD600"/><stop offset="0.25" stop-color="#FF7A00"/><stop offset="0.5" stop-color="#FF0069"/><stop offset="0.75" stop-color="#D300C5"/><stop offset="1" stop-color="#7638FA"/></radialGradient></defs><path fill="url(#ig-grad)" d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
  yt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/><path fill="#fff" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
};
const cEmail = $('c-email');
cEmail.textContent = profile.email;
cEmail.href = `mailto:${profile.email}`;
$('c-loc').textContent = `Based in ${profile.location}. I usually reply within a day or two.`;
$('c-copy').addEventListener('click', async () => {
  const btn = $('c-copy');
  try { await navigator.clipboard.writeText(profile.email); btn.textContent = 'Copied'; btn.classList.add('done'); }
  catch { getSelection().selectAllChildren(cEmail); btn.textContent = 'Selected'; }
  setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1600);
});
const socials = [
  ['LinkedIn', profile.linkedin, ico.in],
  ['GitHub', profile.github, ico.gh],
  ['Instagram', profile.instagram, ico.ig],
  ['YouTube', profile.youtube, ico.yt],
  [venture.domain, venture.url, ico.web],
  [padharoji.domain, padharoji.url, ico.web],
].filter(([, url]) => url);
$('contact-actions').innerHTML = socials.map(([label, url, i]) =>
  `<a class="btn social" href="${esc(url)}" target="_blank" rel="noopener">${i}<span>${esc(label)}</span></a>`).join('');

$('c-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, hint = $('f-hint');
  const bad = [...f.querySelectorAll('[required]')].find((el) => !el.value.trim() || (el.type === 'email' && !el.checkValidity()));
  f.querySelectorAll('[required]').forEach((el) => el.classList.toggle('invalid', el === bad));
  if (bad) { hint.textContent = bad.type === 'email' ? 'Please check your email address.' : 'Please fill in every field.'; bad.focus(); return; }
  const name = $('f-name').value.trim();
  const subject = `${$('f-topic').value}: hello from ${name}`;
  const body = `${$('f-msg').value.trim()}\n\n${name}\n${$('f-email').value.trim()}`;
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  hint.textContent = `Your email app should open now. If it doesn't, write to ${profile.email}.`;
});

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

/* ---------- The ink line: drawn down the page as you scroll ---------- */
const ink = $('ink'), inkPath = $('ink-path'), nib = $('nib'), main = document.querySelector('main');
let inkLen = 0, shown = 0, target = 0, inkOn = false, inkPts = [];
const wakeInk = () => { if (!inkOn) { inkOn = true; requestAnimationFrame(drawInk); } };
const layoutInk = () => {
  const W = main.clientWidth, H = main.scrollHeight;
  ink.setAttribute('width', W); ink.setAttribute('height', H); ink.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const m = W > 1400 ? (W - 1240) / 4 : Math.max(10, W * 0.035);
  const secs = [...main.querySelectorAll('section')].slice(1);
  const r = Math.min(24, m * 0.7);
  let x = W / 2, y = Math.min(innerHeight * 0.95, main.querySelector('section').offsetHeight - 20);
  let d = `M ${x} ${y}`;
  secs.forEach((sec, i) => {
    // Cross over in the empty space above each section, then run down its margin.
    const nx = i % 2 ? W - m : m, top = sec.offsetTop, bottom = top + sec.offsetHeight;
    const gapEnd = top + Math.min(90, sec.offsetHeight * 0.3);
    d += ` C ${x} ${(y + top) / 2 + 40}, ${nx} ${Math.max(y, top - 40)}, ${nx} ${gapEnd}`;
    if (i % 2 === 0) { const s2 = nx < W / 2 ? 1 : -1; d += ` c ${s2 * r * 1.6} ${r * 0.1}, ${s2 * r * 1.3} ${r * 1.9}, 0 ${r * 1.2} c ${-s2 * r * 1.1} ${-r * 0.5}, ${-s2 * r * 0.3} ${-r * 1.8}, 0 ${-r * 1.0}`; }
    const w = (nx < W / 2 ? 1 : -1) * Math.min(10, m * 0.3), len = bottom - gapEnd - 40;
    d += ` C ${nx + w} ${gapEnd + len * 0.33}, ${nx - w} ${gapEnd + len * 0.66}, ${nx} ${gapEnd + len}`;
    x = nx; y = gapEnd + len;
  });
  d += ` C ${x} ${y + 60}, ${W / 2} ${main.scrollHeight - 120}, ${W / 2} ${main.scrollHeight - 30}`;
  inkPath.setAttribute('d', d);
  inkLen = inkPath.getTotalLength();
  // Look the points up once here: getPointAtLength is slow on a path this long.
  inkPts = Array.from({ length: 241 }, (_, i) => { const p = inkPath.getPointAtLength(inkLen * i / 240); return [p.x, p.y]; });
  inkPath.style.strokeDasharray = `${inkLen} ${inkLen}`;
  onInk();
};
const onInk = () => {
  const top = main.getBoundingClientRect().top + scrollY;
  const H = main.scrollHeight;
  target = Math.max(0, Math.min(1, (scrollY + innerHeight * 0.75 - top - innerHeight * 0.85) / (H - innerHeight * 0.85)));
  if (reduceMotion) shown = target;
  wakeInk();
};
const drawInk = () => {
  const still = Math.abs(target - shown) < 0.0003;
  shown = still ? target : shown + (target - shown) * 0.12;
  if (inkLen) {
    inkPath.style.strokeDashoffset = inkLen * (1 - shown);
    const f = shown * 240, i = Math.min(239, Math.floor(f)), [x1, y1] = inkPts[i], [x2, y2] = inkPts[i + 1];
    nib.style.transform = `translate(${x1 + (x2 - x1) * (f - i)}px, ${y1 + (y2 - y1) * (f - i)}px)`;
    nib.style.opacity = shown > 0.002 && shown < 0.998 ? 1 : 0;
  }
  // Stop when the line has caught up. Scrolling starts it again.
  if (still) inkOn = false; else requestAnimationFrame(drawInk);
};
addEventListener('scroll', onInk, { passive: true });
// Redraw once the page has settled, not on every frame of a resize or an opening row.
let inkTimer;
const relayoutInk = () => { clearTimeout(inkTimer); inkTimer = setTimeout(layoutInk, 120); };
addEventListener('resize', relayoutInk);
document.fonts?.ready.then(layoutInk);
new ResizeObserver(relayoutInk).observe(main);

/* ---------- Résumé viewer ---------- */
const cv = $('cv');
const bold = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const r = resume;
$('cv-page').innerHTML = `
  <header class="cv-head">
    <h2 id="cv-name">${esc(r.name)}</h2>
    <p class="cv-title">${esc(r.title)}</p>
    <p class="cv-contact">${r.contact.map(([t, href]) => href ? `<a href="${esc(href)}">${esc(t)}</a>` : esc(t)).join(' | ')}</p>
    <p class="cv-contact">${r.links.map(([k, t, href]) => `${esc(k)}: <a href="${esc(href)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' | ')}</p>
  </header>
  <section><h3>Professional Summary</h3><p>${esc(r.summary)}</p></section>
  <section><h3>Professional Experience</h3>${r.experience.map((e) => `
    <div class="cv-job">
      <div class="cv-row"><b>${esc(e.company)} — ${esc(e.role)}</b><span>${esc(e.period)} | ${esc(e.place)}</span></div>
      ${e.team ? `<p class="cv-role">${esc(e.team)}</p>` : ''}
      <ul>${e.points.map((p) => `<li>${bold(p)}</li>`).join('')}</ul>
    </div>`).join('')}
  </section>
  <section><h3>Technical Skills</h3><dl class="cv-skills">${r.skills.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>
  <section><h3>Education</h3>${r.education.map(([deg, school, yrs]) => `<div class="cv-row"><b>${esc(deg)}</b></div><p class="cv-role">${esc(school)} | ${esc(yrs)}</p>`).join('')}</section>`;
const cvDl = $('cv-dl');
cvDl.href = (location.pathname.includes('/styles/') ? '../../' : './') + profile.resume;
cvDl.setAttribute('download', 'Harsh_Chaurasiya_Resume.pdf');
const openCv = () => { if (!cv.open) { cv.showModal(); document.body.style.overflow = 'hidden'; } if (location.hash !== '#resume') history.replaceState(null, '', '#resume'); };
const closeCv = () => { if (cv.open) cv.close(); };
cv.addEventListener('close', () => { document.body.style.overflow = ''; if (location.hash === '#resume') history.replaceState(null, '', location.pathname + location.search); });
cv.addEventListener('click', (e) => { if (e.target === cv) closeCv(); });
$('cv-close').addEventListener('click', closeCv);
$('cv-print').addEventListener('click', () => print());
document.querySelectorAll('[data-cv]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); setMenu?.(false); openCv(); }));
const fromHash = () => { if (location.hash === '#resume') openCv(); };
addEventListener('hashchange', fromHash);
fromHash();
