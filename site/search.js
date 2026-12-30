// The search of the website, loaded when somebody opens it: the same file in
// GlassKit and GlassKit Elements. It has no index of its own. The first time
// it reads the documentation in the page's language, its sections and their
// headings, so it finds what is there today.
import { L, escape, icon } from './site.js';

const MOST = 40;                          // results shown at a time
let dialog = null, field = null, list = null, entries = null, found = [], at = 0;

/** The documentation: the page itself, or fetched next to it. */
async function read() {
  const url = new URL('docs.html', location.href);
  const here = location.pathname.endsWith('/docs.html');
  const page = here ? document : new DOMParser().parseFromString(await (await fetch(url)).text(), 'text/html');
  const made = [], sections = new Map(), to = id => (here ? `#${id}` : `${url.pathname}#${id}`);
  for (const link of page.querySelectorAll('.docs-sidebar__link[href^="#"]')) {
    const id = link.getAttribute('href').slice(1), title = link.textContent.trim();
    const group = link.closest('.docs-sidebar__group')?.querySelector('.docs-sidebar__group-title')?.textContent.trim() ?? '';
    sections.set(id, title);
    made.push({ title, group, href: to(id) });
  }
  for (const heading of page.querySelectorAll('.docs-main h3')) {
    // The section it stands in: the innermost box that the sidebar leads to.
    let box = heading;
    while (box && !sections.has(box.id)) box = box.parentElement;
    const text = heading.textContent.trim();
    if (box && text.length < 90 && !text.startsWith('<glk-')) made.push({ title: text, group: sections.get(box.id), href: to(heading.id || box.id), deep: true });
  }
  // GlassKit Elements has a page to try each of them on.
  for (const link of document.querySelectorAll('[data-try]')) {
    for (const name of link.dataset.try.split(' ')) made.push({ title: `<glk-${name}>`, group: L('Try it', 'Ausprobieren'), href: `${link.getAttribute('href')}#${name}` });
  }
  return made;
}

function find(text) {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return entries.filter(entry => !entry.deep).slice(0, MOST);
  const score = ({ title, group, deep }) => {
    const [name, all] = [title.toLowerCase().replace(/^<?glk-/, ''), `${title} ${group}`.toLowerCase()];
    if (!words.every(word => all.includes(word))) return 0;
    return (name.startsWith(words[0]) ? 8 : name.includes(words[0]) ? 4 : 1) + (deep ? 0 : 2);
  };
  return entries.map(entry => [score(entry), entry]).filter(([points]) => points).sort((a, b) => b[0] - a[0]).slice(0, MOST).map(([, entry]) => entry);
}

function draw() {
  found = entries ? find(field.value) : [];
  at = 0;
  list.innerHTML = found.length
    ? found.map(({ title, group, href }, i) => `<li role="option" id="found-${i}" aria-selected="${!i}"><a href="${escape(href)}" tabindex="-1">${escape(title)}<small>${escape(group)}</small></a></li>`).join('')
    : `<li class="search__none">${entries ? L('Nothing with that name.', 'Nichts mit diesem Namen.') : L('One moment …', 'Einen Moment …')}</li>`;
  list.scrollTop = 0;
  mark();
}

function mark() {
  [...list.children].forEach((li, i) => { if (li.id) li.setAttribute('aria-selected', String(i === at)); });
  if (found.length) field.setAttribute('aria-activedescendant', `found-${at}`);
  else field.removeAttribute('aria-activedescendant');
  list.children[at]?.scrollIntoView?.({ block: 'nearest' });
}

function build() {
  dialog = document.createElement('dialog');
  dialog.className = 'search float';
  dialog.setAttribute('aria-label', L('Search the documentation', 'Doku durchsuchen'));
  dialog.innerHTML = `<div class="search__field">${icon('search')}<input type="search" role="combobox" aria-expanded="true" aria-controls="found" aria-autocomplete="list" autocomplete="off" spellcheck="false"
    placeholder="${L('Element, class, topic', 'Element, Klasse, Thema')}" aria-label="${L('Search', 'Suchen')}"><kbd>Esc</kbd></div><ul class="search__list" id="found" role="listbox" aria-label="${L('Results', 'Treffer')}"></ul>`;
  field = dialog.querySelector('input');
  list = dialog.querySelector('ul');
  field.addEventListener('input', draw);
  field.addEventListener('keydown', e => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step && found.length) { e.preventDefault(); at = (at + step + found.length) % found.length; mark(); }
    if (e.key === 'Enter') { e.preventDefault(); list.children[at]?.querySelector('a')?.click(); }
  });
  list.addEventListener('pointermove', e => { const li = e.target.closest('li[id]'); if (li && Number(li.id.slice(6)) !== at) { at = Number(li.id.slice(6)); mark(); } });
  // A result, or a click beside the panel, closes it.
  dialog.addEventListener('click', e => { if (e.target === dialog || e.target.closest('a')) dialog.close(); });
  document.body.append(dialog);
}

export async function search() {
  if (!dialog) build();
  if (dialog.open) { dialog.close(); return; }
  field.value = '';
  dialog.showModal();
  field.focus();
  draw();
  if (entries) return;
  try { entries = await read(); } catch { entries = []; }
  draw();
}
