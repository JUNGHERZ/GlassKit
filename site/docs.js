// The documentation of GlassKit and GlassKit Elements: marks the section one
// reads in the sidebar, and closes the sidebar of a phone behind a choice.
// The same file lies in both repositories; keep the two alike.
const nav = document.getElementById('docs-nav');
const links = [...nav.querySelectorAll('.docs-sidebar__link[href^="#"]')];
const sections = links.map(link => document.getElementById(link.hash.slice(1)));
let here = null, frame = 0;

const mark = () => {
  frame = 0;
  let i = -1;
  sections.forEach((section, k) => { if (section && section.getBoundingClientRect().top <= 120) i = k; });
  if (links[i] === here) return;
  here?.classList.remove('is-active');
  here?.removeAttribute('aria-current');
  here = links[i] ?? null;
  here?.classList.add('is-active');
  here?.setAttribute('aria-current', 'true');
  // It stays in sight in the sidebar, which moves by itself for that and not the page.
  if (here && nav.scrollHeight > nav.clientHeight) {
    const [link, box] = [here.getBoundingClientRect(), nav.getBoundingClientRect()];
    if (link.top < box.top + 80 || link.bottom > box.bottom - 40) nav.scrollTop += link.top - box.top - box.height / 2;
  }
};
addEventListener('scroll', () => { frame ||= requestAnimationFrame(mark); }, { passive: true });
nav.addEventListener('click', e => { if (e.target.closest('a') && nav.matches(':popover-open')) nav.hidePopover(); });
mark();
