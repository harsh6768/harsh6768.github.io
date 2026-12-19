import * as THREE from 'three';
import { profile, experience, education, projects, skills, venture, coreStack } from '../../data.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(pointer: fine)').matches;
const $ = (id) => document.getElementById(id);
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const ext = (a, url) => { a.href = url; a.target = '_blank'; a.rel = 'noopener'; };
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ---------- Content ---------- */
$('role').textContent = profile.role;
$('headline').textContent = profile.headline;
$('year').textContent = new Date().getFullYear();
$('loc').textContent = profile.location;
$('mod-key').textContent = isMac ? '⌘' : 'Ctrl';
$('styles-link').href = location.pathname.includes('/styles/') ? '../' : './styles/';
ext($('hero-open'), venture.url);

// Product sheet
$('product-meta').textContent = `SHEET 01 · PRODUCT · ${venture.status.toUpperCase()} AT ${venture.domain.toUpperCase()}`;
$('v-name').textContent = venture.name;
$('v-tagline').textContent = venture.tagline;
$('v-summary').textContent = venture.summary;
$('v-features').innerHTML = venture.features.map((f) => `<li>${esc(f)}</li>`).join('');
ext($('v-open'), venture.url);
ext($('v-repo'), venture.repo);
const spec = [
  ['Tools', `70, in ${venture.categories.length} categories`],
  ['Runs', 'In your browser. Payloads never reach a server.'],
  ['Account', 'None needed'],
  ['Shortcut', '⌘K / Ctrl+K to find anything'],
  ['Price', 'Free'],
];
$('spec').innerHTML = spec.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');

// Other builds
const others = projects.filter((p) => p.url !== venture.repo);
$('cards').innerHTML = others.map((p) => `
  <article class="card">
    <a class="overlay" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on GitHub"></a>
    <h3>${esc(p.name.toUpperCase())}</h3>
    <p>${esc(p.desc)}</p>
    <div class="card-meta"><span>${esc(p.lang)}</span><span>${p.stars ? `★ ${p.stars}` : ''}</span></div>
  </article>`).join('');

// Track record: one line per job, newest revision first
const years = (s) => s.split(' – ').map((x) => (/present/i.test(x) ? 'now' : (x.match(/\d{4}/) || [x])[0]))
  .filter((v, i, a) => a.indexOf(v) === i).join('–');
const jobs = experience.filter((e) => e.oneLine);
$('revs').innerHTML = jobs.map((e, i) => {
  const [when, place] = e.period.split(' · ');
  const rev = String.fromCharCode(65 + jobs.length - 1 - i);
  return `<tr>
    <td class="rev">${rev}</td>
    <td class="yrs">${esc(years(when))}</td>
    <td class="where">${esc(e.company)}<span>${esc(e.role)}${place ? `, ${esc(place)}` : ''}</span></td>
    <td>${esc(e.oneLine)}</td>
  </tr>`;
}).join('');
$('chips').innerHTML = coreStack.map((s) => `<span class="chip">${esc(s.toUpperCase())}</span>`).join('');
const coreSet = new Set(coreStack.map((s) => s.toLowerCase()));
$('also').textContent = 'Also shipped with ' + skills.filter((s) => !coreSet.has(s.toLowerCase())).join(', ') + '.';
const degree = education[0];
$('edu').textContent = `Education: ${degree.degree}, ${degree.school}, ${degree.period.replace(' – ', '–')}.`;

// Contact
const actions = $('contact-actions');
if (profile.email) {
  actions.insertAdjacentHTML('beforeend', `<a class="btn solid" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>`);
}
actions.insertAdjacentHTML('beforeend', `
  <a class="btn${profile.email ? '' : ' solid'}" href="${esc(profile.linkedin)}" target="_blank" rel="noopener">Message on LinkedIn</a>
  <a class="btn" href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub</a>`);

/* ---------- Command palette ---------- */
const commands = [
  { group: venture.name, title: `Open ${venture.name}`, hint: venture.domain, href: venture.url, keys: venture.tagline + ' json encoding http seo pdf image ' + venture.categories.join(' ') },
  { group: venture.name, title: `Read the ${venture.name} source`, hint: 'GitHub', href: venture.repo },
  { group: 'On this page', title: 'Product', hint: venture.name, href: '#product', keys: 'founder startup' },
  { group: 'On this page', title: 'Other builds', hint: `${others.length} projects`, href: '#builds', keys: 'projects' },
  { group: 'On this page', title: 'Track record', hint: jobs.map((e) => e.company).slice(0, 2).join(', '), href: '#record',
    keys: 'experience career work stack skills ' + skills.join(' ') + ' ' + jobs.map((e) => `${e.company} ${e.oneLine}`).join(' ') },
  { group: 'On this page', title: 'Contact', hint: 'Get in touch', href: '#contact', keys: 'email hire' },
  ...others.map((p) => ({ group: 'Projects', title: p.name, hint: p.lang, href: p.url, keys: p.desc, searchOnly: true })),
  { group: 'Elsewhere', title: 'GitHub', hint: 'harsh6768', href: profile.github },
  { group: 'Elsewhere', title: 'LinkedIn', hint: 'harsh6768', href: profile.linkedin },
];

const input = $('q');
const list = $('results');
let shown = [];
let active = 0;
const matches = (c, q) => (!q ? !c.searchOnly : q.split(/\s+/).every((t) => `${c.title} ${c.hint} ${c.keys || ''} ${c.group}`.toLowerCase().includes(t)));

function renderPalette() {
  const q = input.value.trim().toLowerCase();
  shown = commands.filter((c) => matches(c, q));
  active = Math.min(active, Math.max(shown.length - 1, 0));
  if (!shown.length) {
    list.innerHTML = `<li class="empty">No match for “${esc(input.value)}”. Try kafka, stripe or json.</li>`;
    input.removeAttribute('aria-activedescendant');
    return;
  }
  let html = '', last = '';
  shown.forEach((c, i) => {
    if (c.group !== last) { html += `<li class="group" role="presentation">${esc(c.group)}</li>`; last = c.group; }
    html += `<li role="option" id="opt-${i}" data-i="${i}" aria-selected="${i === active}"><span>${esc(c.title)}</span><span class="hint-r">${esc(c.hint || '')}</span></li>`;
  });
  list.innerHTML = html;
  input.setAttribute('aria-activedescendant', `opt-${active}`);
}
function setActive(i) {
  if (!shown.length) return;
  active = (i + shown.length) % shown.length;
  list.querySelectorAll('[role="option"]').forEach((el) => el.setAttribute('aria-selected', String(+el.dataset.i === active)));
  input.setAttribute('aria-activedescendant', `opt-${active}`);
  list.querySelector(`#opt-${active}`)?.scrollIntoView({ block: 'nearest' });
}
function runCommand(c) {
  if (!c) return;
  if (c.href.startsWith('#')) { document.querySelector(c.href)?.scrollIntoView(); history.replaceState(null, '', c.href); }
  else window.open(c.href, '_blank', 'noopener');
}
input.addEventListener('input', () => { active = 0; renderPalette(); });
input.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); runCommand(shown[active]); }
  else if (e.key === 'Escape') { if (input.value) { input.value = ''; renderPalette(); } else input.blur(); }
});
list.addEventListener('mousemove', (e) => { const o = e.target.closest('[role="option"]'); if (o && +o.dataset.i !== active) setActive(+o.dataset.i); });
list.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (o) runCommand(shown[+o.dataset.i]); });
function focusPalette() { input.scrollIntoView({ block: 'center' }); input.focus({ preventScroll: true }); input.select(); }
$('open-palette').addEventListener('click', focusPalette);
document.addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); focusPalette(); }
  else if (e.key === '/' && !typing) { e.preventDefault(); focusPalette(); }
});
renderPalette();

/* ---------- Three.js setup ---------- */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
const aim = new THREE.Vector3(1.5, 0, 0);

const INK = 0xe9f1ff, ACCENT = 0xffd166;
const lineMat = (color, opacity = 1) => new THREE.LineBasicMaterial({ color, transparent: true, opacity });

// Faint floor grid, like the ground plane of an elevation drawing
const floorPts = [];
for (let x = -30; x <= 30; x += 2) floorPts.push(new THREE.Vector3(x, -3.4, -20), new THREE.Vector3(x, -3.4, 20));
for (let z = -20; z <= 20; z += 2) floorPts.push(new THREE.Vector3(-30, -3.4, z), new THREE.Vector3(30, -3.4, z));
scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(floorPts), lineMat(INK, 0.12)));

/* ---------- The rack: edges drawn bottom to top under a scan line ---------- */
const RACK_X = 4.6;
const rack = new THREE.Group();
rack.position.set(RACK_X, 0, 0);
scene.add(rack);

const edgeSets = [];
function addEdges(geometry, x, y, z) {
  const arr = new THREE.EdgesGeometry(geometry).attributes.position.array.slice();
  for (let i = 0; i < arr.length; i += 3) { arr[i] += x; arr[i + 1] += y; arr[i + 2] += z; }
  edgeSets.push({ arr, y });
}
addEdges(new THREE.BoxGeometry(3.2, 6.4, 2.4), 0, 0, 0); // chassis
for (let k = 0; k < 9; k++) addEdges(new THREE.BoxGeometry(2.8, 0.3, 2.0), 0, -2.8 + k * 0.7, 0); // shelves
addEdges(new THREE.BoxGeometry(3.6, 0.2, 2.8), 0, -3.3, 0); // feet
edgeSets.sort((a, b) => a.y - b.y);

const totalFloats = edgeSets.reduce((n, s) => n + s.arr.length, 0);
const rackPositions = new Float32Array(totalFloats);
let off = 0;
edgeSets.forEach((s) => { rackPositions.set(s.arr, off); off += s.arr.length; });
const rackGeo = new THREE.BufferGeometry();
rackGeo.setAttribute('position', new THREE.BufferAttribute(rackPositions, 3));
rackGeo.setDrawRange(0, reduceMotion ? totalFloats / 3 : 0);
rack.add(new THREE.LineSegments(rackGeo, lineMat(INK, 0.95)));
const rackVertexCount = totalFloats / 3;
const RACK_BOTTOM = -3.4, RACK_TOP = 3.3;
const DRAW_SECONDS = 3.2;

// Scan line: a bright bar that sweeps up the rack while it draws
const scanGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.4, 0, 1.4), new THREE.Vector3(2.4, 0, 1.4)]);
const scanLine = new THREE.Line(scanGeo, lineMat(ACCENT, 0.9));
rack.add(scanLine);

// Dimension line on the right with ticks; fades in after the drawing finishes
const dimPts = [];
const DIM_X = 2.4;
dimPts.push(new THREE.Vector3(DIM_X, RACK_BOTTOM, 0), new THREE.Vector3(DIM_X, RACK_TOP, 0));
for (let y = RACK_BOTTOM; y <= RACK_TOP + 0.01; y += 0.67) {
  dimPts.push(new THREE.Vector3(DIM_X - 0.2, y, 0), new THREE.Vector3(DIM_X + 0.2, y, 0));
}
const dimMat = lineMat(ACCENT, 0);
rack.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(dimPts), dimMat));

/* ---------- Modules: slide out of the rack as you scroll, pop forward on hover ---------- */
const modules = [];
const leaderGroup = new THREE.Group();
scene.add(leaderGroup);
const leaderMat = lineMat(ACCENT, 0.9);
const CALLOUT = new THREE.Vector3(8.2, 0, 3.6);

const rackItems = venture.categories.map((c) => ({ name: c, url: venture.url }));
const STEP = 5.6 / rackItems.length;
rackItems.forEach((p, i) => {
  const y = -2.6 + i * STEP;
  const geo = new THREE.BoxGeometry(2.3, Math.min(0.55, STEP * 0.7), 1.5);
  const group = new THREE.Group();
  group.position.set(0, y, 1.7); // local to the rack, so modules turn with it
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat(INK, 0.9)));
  const hit = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
  group.add(hit);
  // A small packet that travels along the leader line while it is active
  const packet = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.12), new THREE.MeshBasicMaterial({ color: ACCENT }));
  packet.visible = false;
  leaderGroup.add(packet);
  const leader = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]), leaderMat);
  leader.visible = false;
  leaderGroup.add(leader);
  group.userData = {
    url: p.url, name: p.name, edges: group.children[0], hit, base: new THREE.Vector3(0, y, 1.7),
    leader, packet, pos: 0, vel: 0, hot: 0, index: i,
  };
  rack.add(group);
  modules.push(group);
});

/* ---------- Pointer ---------- */
const labelEl = document.getElementById('orb-label');
const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2(9, 9);
const parallax = new THREE.Vector2(0, 0);
let hovered = null;
if (finePointer) {
  window.addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    labelEl.style.left = e.clientX + 'px';
    labelEl.style.top = e.clientY + 'px';
  });
}
window.addEventListener('click', (e) => {
  if (e.target.closest('a, button, input, .block, .card, .palette')) return;
  ray.setFromCamera(new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1), camera);
  const hit = ray.intersectObjects(modules.map((m) => m.userData.hit), false)[0];
  if (hit) window.open(hit.object.parent.userData.url, '_blank', 'noopener');
});

/* ---------- Scroll: turntable + exploded view ---------- */
let scrollT = 0; // smoothed 0..1 across the page
function scrollProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  return max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;
}

function resize() {
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
resize();
addEventListener('resize', resize);

const clock = new THREE.Clock();
let visible = true;
document.addEventListener('visibilitychange', () => { visible = !document.hidden; });

// Critically damped spring step: smooth start and stop without overshoot
function spring(pos, vel, target, dt, k = 120) {
  const c = 2 * Math.sqrt(k);
  const acc = k * (target - pos) - c * vel;
  vel += acc * dt;
  pos += vel * dt;
  return [pos, vel];
}

function frame() {
  requestAnimationFrame(frame);
  if (!visible) return;
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // Camera drifts with the pointer
  parallax.x += (pointer.x * 0.5 - parallax.x) * 0.05;
  parallax.y += (pointer.y * 0.3 - parallax.y) * 0.05;
  camera.position.set(parallax.x, 1.5 + parallax.y, 15);
  camera.lookAt(aim);

  // 1) Draw-on with a scan line; once done, the dimension line fades in
  const p = reduceMotion ? 1 : Math.min(t / DRAW_SECONDS, 1);
  const eased = 1 - Math.pow(1 - p, 2);
  rackGeo.setDrawRange(0, Math.floor(eased * rackVertexCount));
  const scanY = RACK_BOTTOM + eased * (RACK_TOP - RACK_BOTTOM);
  scanLine.position.y = scanY;
  scanLine.visible = p < 1;
  dimMat.opacity += ((p >= 1 ? 0.7 : 0) - dimMat.opacity) * 0.06;

  // 2) Scroll: the rack turns and the modules explode outward from it
  scrollT += (scrollProgress() - scrollT) * 0.08;
  const explode = reduceMotion ? 0 : Math.sin(Math.min(scrollT * 1.4, 1) * Math.PI / 2);
  rack.rotation.y = reduceMotion ? 0 : scrollT * Math.PI * 1.2 + parallax.x * 0.15;
  rack.position.y = reduceMotion ? 0 : Math.sin(t * 0.7) * 0.08;

  // 3) Modules: exploded offset from scroll, plus a spring pop on hover
  const callout = CALLOUT.clone();
  modules.forEach((m) => {
    const d = m.userData;
    const isHot = m === hovered;
    const spread = explode * (d.index - (modules.length - 1) / 2) * 0.2; // fan out vertically
    const targetPos = (isHot ? 1.2 : 0) + explode * 1.4;
    [d.pos, d.vel] = spring(d.pos, d.vel, targetPos, dt);
    d.hot += ((isHot ? 1 : 0) - d.hot) * 0.18;
    m.position.set(d.base.x, d.base.y + spread, d.base.z + d.pos);

    d.edges.material.color.setRGB(
      (0xe9 + (0xff - 0xe9) * d.hot) / 255,
      (0xf1 + (0xd1 - 0xf1) * d.hot) / 255,
      (0xff + (0x66 - 0xff) * d.hot) / 255
    );

    const active = d.hot > 0.05;
    d.leader.visible = active;
    d.packet.visible = active;
    if (active) {
      const start = new THREE.Vector3(d.base.x + 1.2, d.base.y + spread, d.base.z + d.pos).applyMatrix4(rack.matrixWorld);
      const end = callout.clone();
      end.y = start.y;
      const reach = Math.min(d.hot, 1);
      d.leader.geometry.setFromPoints([start, start.clone().lerp(end, reach)]);
      // Packet rides along the leader, looping
      const along = (t * 0.6 + d.index * 0.2) % 1;
      d.packet.position.copy(start).lerp(end, along * reach);
    }
  });

  if (finePointer && !reduceMotion) {
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(modules.map((m) => m.userData.hit), false)[0];
    hovered = hit ? hit.object.parent : null;
    document.body.style.cursor = hovered ? 'pointer' : '';
    if (hovered) {
      labelEl.textContent = '▶ ' + hovered.userData.name.toUpperCase() + ' · OPEN IN DEVTOOLS';
      labelEl.classList.add('on');
    } else {
      labelEl.classList.remove('on');
    }
  }

  renderer.render(scene, camera);
}
frame();
