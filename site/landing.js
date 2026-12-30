// The start page of GlassKit: the figures of the show and the glass to break.
// The show itself and the wall of components run without this file.
import { L, isGerman, paint } from './site.js';
import { colors, contrast, inWords, middle, photo, through, whiteOf } from './glass.js';

const $ = id => document.getElementById(id);
const styleOf = (el, name) => getComputedStyle(el).getPropertyValue(name).trim();

/* ---------- The show ---------- */
{
  const show = $('show'), stage = show.querySelector('.show__stage');
  // Its crank, where a browser has no scroll timelines yet.
  if (!CSS.supports('animation-timeline: scroll()')) {
    const turn = () => stage.style.setProperty('--p', Math.min(1, Math.max(0, -show.getBoundingClientRect().top / (show.offsetHeight - innerHeight))));
    addEventListener('scroll', turn, { passive: true });
    turn();
  }
  // What white text comes to, layer by layer, at the worst spot under the
  // title of the card: from the photo and from the tokens that are drawn.
  const stack = show.querySelector('.stack'), card = stack.querySelector('.whole'), title = card.querySelector('b'), text = card.querySelector('p'), all = card.offsetParent;
  const part = ({ width, height }) => [
    (card.offsetLeft + title.offsetLeft) / all.offsetWidth * width, (card.offsetTop + title.offsetTop) / all.offsetHeight * height,
    title.offsetWidth / all.offsetWidth * width, (text.offsetTop + text.offsetHeight - title.offsetTop) / all.offsetHeight * height,
  ].map(Math.round);
  Promise.all([photo('photos/hills-day.webp', 240, 160), photo('photos/hills-day.webp', 33, 22)]).then(([sharp, soft]) => {
    const dim = styleOf(stack, '--gl-float-dim'), white = whiteOf(`${styleOf(stack, '--gl-surface-2')}`);
    const worst = (pixels, ...glass) => Math.min(...colors(pixels, part(pixels)).map(rgb => contrast(through(rgb, ...glass), [255, 255, 255])));
    const steps = { page: worst(sharp), blur: worst(soft), dim: worst(soft, dim), white: worst(soft, dim, white) };
    for (const el of show.querySelectorAll('[data-step]')) {
      const value = steps[el.dataset.step];
      el.querySelector('output').textContent = inWords(value);
      el.classList.toggle('is-low', value < 4.5);
      el.hidden = false;
    }
  });
}

/* ---------- The glass to break ---------- */
// Four dials for the four layers, and the three rules that `npm run
// check:glass` measures before every release, worked out for the page that
// lies under the pane right now.
{
  const view = $('lab-view'), page = $('lab-page'), pane = $('lab-pane');
  const dials = Object.fromEntries([...document.querySelectorAll('[data-dial]')].map(input => [input.dataset.dial, input]));
  const isDark = () => document.documentElement.dataset.theme === 'dark';
  /** The least each rule asks for, per theme, as in check-glass.mjs. */
  const least = () => (isDark() ? { reads: 4.5, shows: .55, stands: 5 } : { reads: 4.5, shows: .33, stands: 3 });
  const own = () => ({ blur: 24, curve: 100, white: isDark() ? 10 : 25, edge: 100 });
  let ground = 'hills-day', grids = [], at = { left: .5, top: .42 };

  // ── The page under it, drawn on a canvas: a photo or a text ──
  const TEXT = `GlassKit is glass: what lies under a menu, a popover, a toast or a tab bar shines through it, blurred and in its own colours. What stands on it is read because the glass dims what is under it, never because something covers it up. ${L('And this is a page full of text, the hardest thing to put anything on.', 'Und das hier ist eine Seite voller Text, das Schwerste, worauf man etwas legen kann.')} `;
  const CODE = [
    ['.glass-card', '#8fd6ee'], [' {', '#dbe7ee'], ['\n  backdrop-filter', '#d9b8ea'], [': blur(', '#dbe7ee'], ['24px', '#b6e0ad'], [') var(--gl-pane-dim);', '#dbe7ee'],
    ['\n  background', '#d9b8ea'], [': var(', '#dbe7ee'], ['--gl-surface-2', '#b6e0ad'], [');', '#dbe7ee'], ['\n  border', '#d9b8ea'], [': 1.5px solid var(', '#dbe7ee'], ['--gl-border-medium', '#b6e0ad'], [');', '#dbe7ee'],
    ['\n  border-radius', '#d9b8ea'], [': var(', '#dbe7ee'], ['--gl-radius-card', '#b6e0ad'], [');\n}\n', '#dbe7ee'], ['/* and so on, 9,000 lines of it */\n', '#93a7b4'],
  ];
  const DRAW = {
    paper(context, w, h) {
      context.fillStyle = '#fff'; context.fillRect(0, 0, w, h);
      context.fillStyle = '#15191d'; context.font = '500 21px Georgia, serif';
      const words = TEXT.repeat(Math.ceil(w * h / 90000)).split(' ');
      let line = '', y = 40;
      for (const word of words) {
        if (context.measureText(line + word).width > w - 60) { context.fillText(line, 30, y); line = ''; y += 32; if (y > h + 30) break; }
        line += `${word} `;
      }
    },
    code(context, w, h) {
      context.fillStyle = '#0c161d'; context.fillRect(0, 0, w, h);
      context.font = '500 17px ui-monospace, Menlo, Consolas, monospace';
      let x = 28, y = 38;
      while (y < h + 30) for (const [text, color] of CODE) for (const [i, piece] of text.split('\n').entries()) {
        if (i) { x = 28; y += 27; }
        context.fillStyle = color; context.fillText(piece, x, y); x += context.measureText(piece).width;
      }
    },
  };
  const load = src => new Promise((done, fail) => { const image = new Image(); image.onload = () => done(image); image.onerror = fail; image.src = new URL(`photos/${src}.webp`, import.meta.url).href; });
  for (const button of document.querySelectorAll('[data-ground]')) {
    const { ground: name } = button.dataset;
    button.style.setProperty('--ground', { paper: 'repeating-linear-gradient(#fff 0 5px, #6b7074 5px 7px)', code: 'repeating-linear-gradient(#0c161d 0 5px, #8fd6ee 5px 7px, #0c161d 7px 12px, #b6e0ad 12px 14px)' }[name] ?? `url(${new URL(`photos/${name}.webp`, import.meta.url).href})`);
  }
  async function draw() {
    const name = ground, w = view.clientWidth, h = view.clientHeight, sharp = Math.min(2, devicePixelRatio);
    const image = DRAW[name] ? null : await load(name);
    if (name !== ground) return;
    page.width = w * sharp; page.height = h * sharp;
    const context = page.getContext('2d');
    context.scale(sharp, sharp);
    if (image) {
      const fill = Math.max(w / image.width, h / image.height);
      context.drawImage(image, (w - image.width * fill) / 2, (h - image.height * fill) / 2, image.width * fill, image.height * fill);
    } else DRAW[name](context, w, h);
    // The same page ever coarser: the further the blur reaches, the fewer pixels.
    grids = [2, 6, 12, 24, 40].map(cell => {
      const small = Object.assign(document.createElement('canvas'), { width: Math.max(4, Math.round(w / cell)), height: Math.max(4, Math.round(h / cell)) }), pen = small.getContext('2d', { willReadFrequently: true });
      pen.imageSmoothingQuality = 'high';
      pen.drawImage(page, 0, 0, small.width, small.height);
      return { cell, ...pen.getImageData(0, 0, small.width, small.height), data: pen.getImageData(0, 0, small.width, small.height).data, width: small.width, height: small.height };
    });
    turn();
  }

  // ── What the dials make of it ──
  const HUES = [[232, 54, 45], [255, 140, 0], [255, 204, 0], [26, 169, 115], [27, 183, 204], [47, 95, 232], [138, 73, 255], [255, 111, 174]];
  const spread = rgb => Math.max(...rgb) - Math.min(...rgb);
  /** GlassKit's curve, drawn weaker or stronger: 0 % is clear glass. */
  const curve = strength => styleOf(pane, '--gl-float-dim').replace(/(contrast|brightness|saturate)\(([\d.]+)\)/g, (all, name, amount) => `${name}(${Math.max(0, 1 + (Number(amount) - 1) * strength / 100).toFixed(2)})`);
  const lab = rgb => {
    const [r, g, b] = rgb.map(c => { const v = c / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; });
    const f = t => (t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116);
    const [x, y, z] = [(.4125 * r + .3576 * g + .1804 * b) / .9505, .2127 * r + .7152 * g + .0722 * b, (.0193 * r + .1192 * g + .9503 * b) / 1.0888].map(f);
    return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
  };
  const apart = (a, b) => { const [one, two] = [lab(a), lab(b)]; return Math.hypot(...one.map((v, i) => v - two[i])); };

  const VERDICTS = {
    glass: [L('That is glass', 'Das ist Glas'), L('All three rules hold. Go on, something will give.', 'Alle drei Regeln halten. Mach ruhig weiter, irgendwas gibt schon nach.')],
    window: [L('That is a window', 'Das ist ein Fenster'), L('A lovely view. Nobody can read a word.', 'Schöne Aussicht. Nur lesen kann das keiner.')],
    milk: [L('That is milk', 'Das ist Milch'), L('It reads well. But your page is gone, and the glass with it.', 'Lesen lässt es sich gut. Nur ist deine Seite weg, und das Glas mit ihr.')],
    smoke: [L('That is smoke', 'Das ist Rauch'), L('Good to read, and too thick to see your page.', 'Gut zu lesen, und zu dicht, um deine Seite zu sehen.')],
    air: [L('That is air', 'Das ist Luft'), L('The pane is there. You just cannot see where it ends.', 'Die Scheibe ist da. Man sieht nur nicht, wo sie aufhört.')],
    scribble: [L('That is a scribble', 'Das ist Gekritzel'), L('Contrast enough, and still nobody reads text on text. That is what the blur is for.', 'Kontrast genug, und trotzdem liest niemand Text auf Text. Dafür ist die Unschärfe da.')],
    wall: [L('That is a wall', 'Das ist eine Wand'), L('Nothing reads, nothing shines through. You have outdone yourself.', 'Nichts lesbar, nichts scheint durch. Reife Leistung.')],
  };

  function turn() {
    const [blur, strength, white, edge] = ['blur', 'curve', 'white', 'edge'].map(name => Number(dials[name].value));
    const filters = curve(strength), alpha = white / 100;
    pane.style.setProperty('--blur', `${blur}px`);
    pane.style.setProperty('--curve', filters);
    pane.style.setProperty('--white', alpha);
    pane.style.setProperty('--edge', edge / 100);
    for (const [name, unit] of [['blur', ' px'], ['curve', ' %'], ['white', ' %'], ['edge', ' %']]) $(`dial-${name}`).textContent = dials[name].value + unit;
    $('lab-css').innerHTML = paint(`backdrop-filter: blur(${blur}px) ${filters};`);
    if (!grids.length) return;

    const grid = grids.findLast(({ cell }) => cell <= Math.max(2, blur * 1.7)), box = pane.getBoundingClientRect(), all = view.getBoundingClientRect();
    const cells = (l, t, r, b) => { const x = Math.max(0, Math.floor((l - all.left) / grid.cell)), y = Math.max(0, Math.floor((t - all.top) / grid.cell)); return colors(grid, [x, y, Math.max(1, Math.min(grid.width - x, Math.round((r - l) / grid.cell))), Math.max(1, Math.min(grid.height - y, Math.round((b - t) / grid.cell)))]); };
    const seen = rgb => through(rgb, filters, alpha);
    const ink = getComputedStyle(pane).color;
    // The text at its worst spot.
    const words = [...pane.children].map(el => el.getBoundingClientRect());
    const reads = Math.min(...words.flatMap(word => cells(word.left, word.top, word.right, word.bottom)).map(rgb => contrast(seen(rgb), ink)));
    // How much is left of strong colours.
    const shows = HUES.reduce((sum, rgb) => sum + spread(seen(rgb)) / spread(rgb), 0) / HUES.length;
    // Along the edge: the pane with the light on its rim beside the page in its shade.
    const rim = [[box.left, box.top, box.right, box.top + 14], [box.left, box.bottom - 14, box.right, box.bottom], [box.left, box.top, box.left + 14, box.bottom], [box.right - 14, box.top, box.right, box.bottom]].flatMap(strip => cells(...strip));
    const lit = edge / 100 * .16, shade = 1 - edge / 100 * .13;
    const stands = rim.reduce((sum, rgb) => sum + apart(seen(rgb).map(c => c * (1 - lit) + 255 * lit), rgb.map(c => c * shade)), 0) / rim.length;

    const limits = least(), holds = { reads: reads >= limits.reads, shows: shows >= limits.shows, stands: stands >= limits.stands };
    const scale = { reads: value => Math.log(value) / Math.log(21), shows: value => value, stands: value => Math.log(1 + value) / Math.log(101) };
    const words2 = { reads: inWords(reads), shows: `${Math.round(shows * 100)} %`, stands: stands.toLocaleString(isGerman ? 'de' : 'en', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) };
    for (const [name, value] of Object.entries({ reads, shows, stands })) {
      const rule = $(`rule-${name}`);
      rule.style.setProperty('--at', Math.min(1, scale[name](value)).toFixed(3));
      rule.style.setProperty('--least', scale[name](limits[name]).toFixed(3));
      rule.classList.toggle('is-broken', !holds[name]);
      rule.querySelector('b').textContent = words2[name];
    }
    const verdict = holds.reads && holds.shows && holds.stands ? (DRAW[ground] && blur < 6 ? 'scribble' : 'glass')
      : !holds.reads && !holds.shows ? 'wall'
      : !holds.shows ? (white > 45 ? 'milk' : 'smoke')
      : !holds.reads && holds.stands ? 'window' : 'air';
    if ($('verdict').textContent !== VERDICTS[verdict][0]) [$('verdict').textContent, $('verdict-text').textContent] = VERDICTS[verdict];
  }

  const reset = () => { for (const [name, value] of Object.entries(own())) dials[name].value = value; turn(); };
  const place = (left, top) => {
    at = { left: Math.min(.86, Math.max(.14, left)), top: Math.min(.82, Math.max(.16, top)) };
    pane.style.setProperty('--left', at.left);
    pane.style.setProperty('--top', at.top);
    turn();
  };
  for (const input of Object.values(dials)) input.addEventListener('input', turn);
  $('lab-reset').addEventListener('click', reset);
  view.addEventListener('click', ({ target }) => {
    const button = target.closest('[data-ground]');
    if (!button) return;
    ground = button.dataset.ground;
    for (const one of view.querySelectorAll('[data-ground]')) one.setAttribute('aria-pressed', one === button);
    draw();
  });
  pane.addEventListener('pointerdown', down => {
    if (down.button) return;
    pane.setPointerCapture(down.pointerId);
    const from = at;
    const move = e => place(from.left + (e.clientX - down.clientX) / view.clientWidth, from.top + (e.clientY - down.clientY) / view.clientHeight);
    const up = () => { pane.removeEventListener('pointermove', move); };
    pane.addEventListener('pointermove', move);
    pane.addEventListener('pointerup', up, { once: true });
    pane.addEventListener('pointercancel', up, { once: true });
  });
  pane.addEventListener('keydown', e => {
    const step = { ArrowLeft: [-.04, 0], ArrowRight: [.04, 0], ArrowUp: [0, -.05], ArrowDown: [0, .05] }[e.key];
    if (!step) return;
    e.preventDefault();
    place(at.left + step[0], at.top + step[1]);
  });
  new ResizeObserver(draw).observe(view);
  addEventListener('site-theme', reset);
  reset();
}
