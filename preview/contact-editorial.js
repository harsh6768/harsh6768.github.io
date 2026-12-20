// Preview only: plain text links under the contact details.
import { profile, venture, padharoji } from '../data.js?v=20261221';
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const links = [
  ['LinkedIn', profile.linkedin],
  ['GitHub', profile.github],
  ['Instagram', profile.instagram],
  [venture.domain, venture.url],
  [padharoji.domain, padharoji.url],
].filter(([, u]) => u);
document.getElementById('ed-links').innerHTML = links
  .map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join('');
document.getElementById('c-loc').textContent = 'Bangalore, India · usually replies within a day or two';
