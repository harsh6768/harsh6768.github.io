import { profile, experience, education, projects, skills, venture, coreStack, padharoji, resume } from '../../data.js?v=20261223';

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

/* ---------- Résumé ---------- */
const root0 = location.pathname.includes('/styles/') ? '../../' : './';
['resume-hero', 'resume-contact', 'resume-menu'].forEach((id) => {
  const a = $(id); if (!a) return;
  a.href = root0 + profile.resume;
  a.setAttribute('download', 'Harsh_Chaurasiya_Resume.pdf');
});

/* ---------- Contact ---------- */
const ico = {
  in: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z"/></svg>',
  gh: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  yt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/></svg>',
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
let inkLen = 0, shown = 0, target = 0;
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
  inkPath.style.strokeDasharray = `${inkLen} ${inkLen}`;
  onInk();
};
const onInk = () => {
  const top = main.getBoundingClientRect().top + scrollY;
  const H = main.scrollHeight;
  target = Math.max(0, Math.min(1, (scrollY + innerHeight * 0.75 - top - innerHeight * 0.85) / (H - innerHeight * 0.85)));
  if (reduceMotion) shown = target;
};
const drawInk = () => {
  shown += (target - shown) * 0.12;
  if (inkLen) {
    inkPath.style.strokeDashoffset = inkLen * (1 - shown);
    const p = inkPath.getPointAtLength(inkLen * shown);
    nib.style.transform = `translate(${p.x}px, ${p.y}px)`;
    nib.style.opacity = shown > 0.002 && shown < 0.998 ? 1 : 0;
  }
  requestAnimationFrame(drawInk);
};
addEventListener('scroll', onInk, { passive: true });
addEventListener('resize', layoutInk);
document.fonts?.ready.then(layoutInk);
layoutInk();
new ResizeObserver(layoutInk).observe(main);
requestAnimationFrame(drawInk);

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
