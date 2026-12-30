// The website of GlassKit and GlassKit Elements: what the pages share. The
// same file lies in both repositories; keep the two alike.
//
// Day and night, the light along the edges of the glass, the copy buttons and
// the search. What a page shows beyond that brings its own script and takes
// L(), icon() and paint() from here.

const root = document.documentElement;
export const calm = matchMedia('(prefers-reduced-motion: reduce)');

/** One text per language: the pages lie in English at the top and in German in de/. */
export const isGerman = root.lang === 'de';
export const L = (en, de) => (isGerman ? de : en);
/** The folder all of this lies in, from a page at the top or in de/. */
export const SITE = new URL('.', import.meta.url).href;

// ── Icons ──
const PATHS = {
  archive: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v8.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V9M10 13h4"/>',
  bin: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  book: '<path d="M12 6.5C10 5 7.5 4.5 4 4.5v13.5c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4.5c-3.5 0-6 .5-8 2ZM12 6.5V20"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  code: '<path d="m8.5 8-4 4 4 4M15.5 8l4 4-4 4"/>',
  copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="3"/><path d="M15.5 8.5V7A2.5 2.5 0 0 0 13 4.5H7A2.5 2.5 0 0 0 4.5 7v6A2.5 2.5 0 0 0 7 15.5h1.5"/>',
  cup: '<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5ZM17 10.5h1.5a2.3 2.3 0 0 1 0 4.6H17M9 3.5v2M13 3.5v2"/>',
  database: '<ellipse cx="12" cy="6.5" rx="7" ry="2.8"/><path d="M5 6.5V17.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.5M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
  folder: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H9l2 2.5h6.5A2.5 2.5 0 0 1 20 10v6.5A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5Z"/>',
  home: '<path d="M4 11 12 4l8 7v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z"/><path d="M9.5 20v-6h5v6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5 8-5"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
  music: '<circle cx="7.5" cy="17" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/><path d="M10 17V6.5l9-2V15"/>',
  paw: '<ellipse cx="7" cy="10" rx="1.7" ry="2.3"/><ellipse cx="17" cy="10" rx="1.7" ry="2.3"/><ellipse cx="10" cy="6" rx="1.7" ry="2.3"/><ellipse cx="14" cy="6" rx="1.7" ry="2.3"/><path d="M12 12c-3 0-5 2.5-5 4.7C7 18.5 8.3 19.5 10 19c1.3-.4 2.7-.4 4 0 1.7.5 3-.5 3-2.3C17 14.5 15 12 12 12Z"/>',
  phone: '<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M10.5 18h3"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
  scan: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M7 12h10"/>',
  screen: '<rect x="2.5" y="5" width="19" height="12" rx="2.5"/><path d="M8.5 20.5h7"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m15.5 15.5 4.5 4.5"/>',
  tablet: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M8 5v14"/>',
  tiles: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
};
export const icon = (name, attributes = 'class="icon"') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${attributes}>${PATHS[name]}</svg>`;

// ── Code in colour ──
export const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const TOKENS = /(&lt;!--[\s\S]*?--&gt;|\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(&lt;\/?[\w-]+|\/?&gt;)|(&quot;[^]*?&quot;|'[^'\n]*')|([\w-]+)(?==)|(--gl-[\w-]+)/g;
/** HTML or CSS as text, painted: notes, tags, attributes and tokens, strings. */
export const paint = code => escape(code).replace(TOKENS, (all, note, tag, string, attribute, token) => (
  note ? `<i>${note}</i>` : tag ? `<b>${tag}</b>` : string ? `<u>${string}</u>` : `<em>${attribute ?? token}</em>`
));

// ── Day and night ──
/** Changes the theme of the page. From a place, [x, y] of the window, it spreads like a wave. */
export function setTheme(theme, from) {
  const change = () => {
    root.dataset.theme = root.dataset.themeMode = theme;
    try { localStorage.setItem('glk-theme', theme); } catch { /* private mode: it holds for this visit */ }
  };
  if (!from || !document.startViewTransition || calm.matches) { change(); return; }
  root.style.setProperty('--wave-x', `${from[0]}px`);
  root.style.setProperty('--wave-y', `${from[1]}px`);
  root.dataset.daynight = '';
  document.startViewTransition(change).finished.finally(() => { delete root.dataset.daynight; });
}

// Whoever changes it, the switch up here or an element on the page: what goes with the theme hears of it.
new MutationObserver(() => dispatchEvent(new CustomEvent('site-theme', { detail: root.dataset.theme }))).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

document.addEventListener('click', async ({ target }) => {
  const daynight = target.closest?.('.daynight');
  if (daynight) {
    const box = daynight.getBoundingClientRect();
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', [box.left + box.width / 2, box.top + box.height / 2]);
    return;
  }
  const copy = target.closest?.('[data-copy]');
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      copy.classList.add('is-copied');
      setTimeout(() => copy.classList.remove('is-copied'), 1400);
    } catch { /* not allowed here */ }
    return;
  }
  if (target.closest?.('.find')) openSearch();
});

// ── The search ──
async function openSearch() {
  const { search } = await import('./search.js');
  search();
}
addEventListener('keydown', e => {
  if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
  e.preventDefault();
  openSearch();
});
// The key as it is called on this computer.
if (!/Mac|iPhone|iPad/.test(navigator.platform)) for (const key of document.querySelectorAll('.find kbd')) key.textContent = 'Ctrl K';

// ── The light along the edges ──
// It goes with the pointer. Without one it goes with the page.
{
  let frame = 0, x = innerWidth * .7, y = 0;
  const set = () => {
    frame = 0;
    for (const el of document.querySelectorAll('.shine')) {
      const box = el.getBoundingClientRect();
      if (box.bottom < -200 || box.top > innerHeight + 200) continue;
      el.style.setProperty('--shine-x', `${Math.round(x - box.left)}px`);
      el.style.setProperty('--shine-y', `${Math.round(y - box.top)}px`);
    }
  };
  const soon = () => { frame ||= requestAnimationFrame(set); };
  const noPointer = matchMedia('(hover: none)');
  addEventListener('pointermove', e => { if (e.pointerType !== 'touch') { ({ clientX: x, clientY: y } = e); soon(); } }, { passive: true });
  addEventListener('scroll', () => {
    if (noPointer.matches) { x = innerWidth * (.5 + .45 * Math.sin(scrollY / 260)); y = innerHeight * .3; }
    soon();
  }, { passive: true });
  soon();
}
