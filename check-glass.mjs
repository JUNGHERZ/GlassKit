// ============================================================
// GlassKit – The Glass Has To Show, And To Be Read
//
// GlassKit is glass: what lies under a menu, a popover, a toast, a tooltip
// or a tab bar shines through it, blurred and in its own colours. The rule
// has two halves, and each was broken once. Up to 1.44 the glass showed and
// the labels were lost over a white page; 1.45 put a ground of 92 % under
// it, the labels read, and the glass was gone. Since 1.46.0 the glass dims
// what lies under it instead, and since 1.48.0 so does the glass that rests
// on the page, a card, a list, a field, in the dark theme.
//
// This works out, from the shipped values alone, what the glass makes of a
// page — white, black, grey, strong colours, the tones of a photo under what
// floats, the whole of .glass-bg under what rests — and fails
//   · when text on it reads below 4.5:1, or an icon below 3:1,
//   · when too little of the page's colour is left, which is what happens
//     as soon as somebody puts a ground under it,
//   · when a part that floats no longer takes the shared glass, a pane at
//     rest not the one that dims, or a row of a menu is lit in a lighter
//     surface than the glass can carry,
//   · when the filters hold something iOS drops, or run out of the range
//     between black and white on the way, where the engines part.
//
// It calculates with one colour under the whole pane. The blur mixes the
// colours of a real page, and a mix lies between them. Measured in Chromium
// and on iOS 26 the pixels came out within 4 of 255 of this.
//
// The same file lies in GlassKit Elements, where it reads the bundle: what
// counts is the CSS that ships.
//
// Usage:  npm run check:glass            node check-glass.mjs [file]
// ============================================================

import { readFileSync, existsSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

const FILE = process.argv[2]
  ?? ['glasskit.css', 'dist/glasskit-elements.esm.js'].find(existsSync);

const TEXT = 4.5;           // WCAG 1.4.3
const ICON = 3;             // WCAG 1.4.11
// How much of the page's colour has to be left, on average over the strong
// colours below. 1.45 with its ground: 7 %.
const COLOUR = { dark: 0.55, 'dark-deep': 0.4, light: 0.33, 'light-deep': 0.28 };
const DEPTH = 18;           // of 255 between a black and a white page
// The same for a pane at rest: as much as 1.47 let through, before the glass
// dimmed. In the light theme the white itself is the ground for dark text.
const REST = {
  dark: { card: 0.9, 'glowing card': 0.8, list: 0.92, accordion: 0.9, 'open accordion': 0.86, field: 0.88, 'field on a card': 0.77, 'sheet in the page': 0.84, 'chosen option': 0.7, 'chosen option on a card': 0.69, 'glass on a card': 0.78, 'glass on a glowing card': 0.66, 'glass on glass on a card': 0.66 },
  light: { card: 0.4, 'glowing card': 0.29, list: 0.5, accordion: 0.4, 'open accordion': 0.3, field: 0.35, 'sheet in the page': 0.28 },
};

// What floats over the content: every rule of these that filters has to do
// it with the shared glass, and to lay nothing under it but the shared bed.
const FLOATS = [
  '.glass-toast', '.glass-tab-bar', '.glass-tab-bar.glass-tab-bar--floating', '.glass-tab-bar__accessory',
  '.glass-popover', '.glass-tooltip', '.glass-menu', '.glass-sort__ghost',
  '.glass-sheet-overlay--modeless .glass-sheet',
];

// What rests on the page: every one of these takes the glass that dims, and
// has no colour of its own under it but the surfaces and the hooks.
const RESTS = [
  '.glass-card', '.glass-card--glow', '.glass-status', '.glass-input', '.glass-textarea', '.glass-select',
  '.glass-accordion__item', '.glass-list', '.glass-list__item--tile', '.glass-list__item--card', '.glass-split__pane',
  '.glass-tab-bar.glass-tab-bar--vertical:not(.glass-tab-bar--floating)', '.glass-sheet--inline',
];

// Hooks for a page of its own. The kit leaves them unset: a value here would
// lie under, or in place of, the glass on every page.
const HOOKS = ['--gl-float-ground', '--gl-tab-bar-ground', '--gl-toast-ground', '--gl-toast-bg', '--gl-tooltip-bg', '--gl-sheet-bg', '--gl-chip-field-menu-scrim', '--gl-split-scrim'];

const HUES = {
  red: [232, 54, 45], orange: [255, 140, 0], yellow: [255, 204, 0], green: [26, 169, 115],
  turquoise: [27, 183, 204], blue: [47, 95, 232], violet: [138, 73, 255], pink: [255, 111, 174],
};
const PAGES = {
  white: [255, 255, 255], black: [0, 0, 0], grey: [128, 128, 128], ...HUES,
  sand: [226, 205, 170], skin: [224, 172, 145], sky: [150, 196, 236], leaves: [70, 104, 48], night: [18, 22, 44],
};

const problems = [];
const css = readFileSync(FILE, 'utf-8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\(["'`])/g, '$1');

// ---- Reading the CSS -----------------------------------------------------

/** Splits at a character outside of any brackets. */
function split(text, at) {
  const parts = [''];
  let depth = 0;
  for (const c of text) {
    if (c === '(' || c === '[') depth++;
    if (c === ')' || c === ']') depth--;
    if (!depth && (at === ' ' ? /\s/.test(c) : c === at)) parts.push('');
    else parts[parts.length - 1] += c;
  }
  return parts.map((part) => part.trim()).filter(Boolean);
}

/** The custom properties of the first block with this selector that has them. */
function tokensOf(selector) {
  for (const { index } of css.matchAll(selector)) {
    const start = css.indexOf('{', index) + 1;
    const body = css.slice(start, css.indexOf('}', start));
    if (!body.includes('--gl-float-dim:')) continue;
    return Object.fromEntries(split(body, ';').filter((d) => d.startsWith('--')).map((d) => {
      const colon = d.indexOf(':');
      return [d.slice(0, colon).trim(), d.slice(colon + 1).trim()];
    }));
  }
  return null;
}

const root = tokensOf(/:root\s*,\s*\[data-theme="?dark"?\]\s*\{/g);
const light = tokensOf(/(?<=^|[\s}])\[data-theme="?light"?\]\s*\{/g);
if (!root || !light) {
  console.error(`❌ ${FILE}: the tokens of the glass, --gl-float-*, are not in the theme blocks`);
  process.exit(1);
}
const THEMES = { dark: root, light: { ...root, ...light } };

/** A value with every var() in it resolved, undefined where one is unset. */
function resolve(value, tokens) {
  if (value === undefined || value === 'initial') return undefined;
  let out = value;
  for (let at; (at = out.indexOf('var(')) >= 0;) {
    let end = at + 4;
    for (let depth = 1; depth; end++) depth += out[end] === '(' ? 1 : out[end] === ')' ? -1 : 0;
    const inner = out.slice(at + 4, end - 1);
    const comma = inner.indexOf(',');
    const name = (comma < 0 ? inner : inner.slice(0, comma)).trim();
    const put = resolve(tokens[name], tokens) ?? (comma < 0 ? undefined : resolve(inner.slice(comma + 1).trim(), tokens));
    if (put === undefined) return undefined;
    out = out.slice(0, at) + put + out.slice(end);
  }
  return out;
}

/** A colour as [r, g, b, a], each from 0 to 1. */
function colour(text) {
  const value = text.trim();
  if (value === 'transparent') return [0, 0, 0, 0];
  if (value.startsWith('#')) {
    const hex = value.length < 6 ? [...value.slice(1)].map((c) => c + c).join('') : value.slice(1);
    const part = (n) => parseInt(hex.slice(n * 2, n * 2 + 2), 16) / 255;
    return [part(0), part(1), part(2), hex.length > 6 ? part(3) : 1];
  }
  if (/^rgba?\(/.test(value)) {
    const n = value.slice(value.indexOf('(') + 1, -1).split(/[\s,/]+/).filter(Boolean)
      .map((v) => (v.endsWith('%') ? parseFloat(v) / 100 : parseFloat(v)));
    return [n[0] / 255, n[1] / 255, n[2] / 255, n[3] ?? 1];
  }
  if (value.startsWith('color-mix(')) {
    const [, ...two] = split(value.slice(10, -1), ',');
    const parts = two.map((part) => {
      const share = split(part, ' ').find((p) => /^[\d.]+%$/.test(p));
      return { share: share && parseFloat(share) / 100, c: colour(split(part, ' ').filter((p) => p !== share).join(' ')) };
    });
    const [p, q] = [parts[0].share ?? 1 - (parts[1].share ?? 0.5), parts[1].share ?? 1 - (parts[0].share ?? 0.5)];
    const [a, b] = parts.map((part) => part.c);
    const alpha = (a[3] * p + b[3] * q) / (p + q);
    const mixed = [0, 1, 2].map((i) => (alpha ? (a[i] * a[3] * p + b[i] * b[3] * q) / (p + q) / alpha : 0));
    return [...mixed, alpha * Math.min(1, p + q)];
  }
  throw new Error(`cannot read the colour ${value}`);
}

/** The layers of a background at a height from 0 to 1, the last one lowest. */
function layersAt(value, height) {
  return split(value, ',').map((layer) => {
    if (!layer.startsWith('linear-gradient(')) return colour(layer);
    const parts = split(layer.slice(16, -1), ',');
    const stops = (/^(to\b|-?[\d.]+(deg|turn))/.test(parts[0]) ? parts.slice(1) : parts).map((stop, i, all) => {
      const at = split(stop, ' ').at(-1);
      const placed = /^[\d.]+%?$/.test(at);
      return { at: placed ? parseFloat(at) / 100 : i / (all.length - 1), c: colour(placed ? stop.slice(0, stop.lastIndexOf(at)) : stop) };
    });
    const next = stops.findIndex((stop) => stop.at >= height);
    if (next <= 0) return stops.at(next).c;
    const [a, b] = [stops[next - 1], stops[next]];
    const t = (height - a.at) / (b.at - a.at);
    const alpha = a.c[3] + (b.c[3] - a.c[3]) * t;
    return [...[0, 1, 2].map((i) => (alpha ? (a.c[i] * a.c[3] * (1 - t) + b.c[i] * b.c[3] * t) / alpha : 0)), alpha];
  });
}

// ---- What the eye gets ---------------------------------------------------

const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3]));
const clamp = (v) => Math.min(1, Math.max(0, v));
const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const luminance = (c) => 0.2126 * linear(c[0]) + 0.7152 * linear(c[1]) + 0.0722 * linear(c[2]);
const contrast = (ink, ground) => {
  const [a, b] = [luminance(over(ink, ground)), luminance(ground)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

/** The filters of a glass as a list of [name, amount]. */
const filtersOf = (value) => [...value.matchAll(/([a-z-]+)\(([^()]*)\)/g)].map((m) => [m[1], m[2].endsWith('%') ? parseFloat(m[2]) / 100 : parseFloat(m[2])]);

/** A colour of the page behind the glass; `strayed` where a filter before
    the last left the range. */
function filtered(page, filters) {
  let c = page;
  let strayed = false;
  filters.forEach(([name, n], i) => {
    if (name === 'contrast') c = c.map((v) => (v - 0.5) * n + 0.5);
    if (name === 'brightness') c = c.map((v) => v * n);
    if (name === 'saturate') {
      const l = 0.213 * c[0] + 0.715 * c[1] + 0.072 * c[2];
      c = c.map((v) => l + n * (v - l));
    }
    if (i < filters.length - 1 && c.some((v) => v < -0.004 || v > 1.004)) strayed = true;
    c = c.map(clamp);
  });
  return { c, strayed };
}

const chroma = (c) => Math.max(...c) - Math.min(...c);
/** The last declaration of a property in a rule. */
const last = (body, name) => split(body, ';').filter((d) => new RegExp(`^${name}\\s*:`).test(d)).at(-1);
const at = (n, digits = 1) => n.toFixed(digits);

for (const [theme, tokens] of Object.entries(THEMES)) {
  const get = (name) => {
    const value = resolve(tokens[name], tokens);
    if (value === undefined) throw new Error(`${name} is unset in the ${theme} theme`);
    return value;
  };
  const inks = {
    text: get('--gl-color-text'),
    'muted text': get('--gl-color-text-muted-on-float'),
    icons: get('--gl-icon-on-float'),
    red: get('--gl-color-error-on-float'),
    green: get('--gl-color-success-on-float'),
    check: get('--gl-color-primary-on-surface'),
    accent: get('--gl-color-primary'),
  };
  for (const [name, value] of Object.entries(inks)) inks[name] = colour(value);

  const base = colour(get('--gl-float-base'));
  if (base[3] > 0) problems.push(`${theme}: --gl-float-base puts a ground of ${Math.round(base[3] * 100)} % under the glass – dim with --gl-float-dim instead`);

  for (const hook of HOOKS) {
    if (resolve(tokens[hook], tokens) !== undefined) problems.push(`${theme}: the theme sets ${hook} – that is the page's hook, unset here`);
  }

  for (const glass of ['', '-deep']) {
    const label = `${theme}, ${glass ? 'deep glass ' : 'light glass'}`;
    const filters = filtersOf(get(`--gl-float-dim${glass}`));
    const sheen = get(`--gl-float-sheen${glass}`);
    for (const [name] of filters) {
      if (!['contrast', 'brightness', 'saturate'].includes(name)) problems.push(`${label}: ${name}() in --gl-float-dim${glass} – iOS drops the whole filter with a drop-shadow(), and the others are not worked out here`);
    }

    const worst = {};
    const note = (what, value, page) => { if (!worst[what] || value < worst[what].value) worst[what] = { value, page }; };
    const pane = (page, end) => layersAt(sheen, end).reverse().reduce((under, layer) => over(layer, under), over(base, filtered(page.map((v) => v / 255), filters).c));

    for (const [name, page] of Object.entries(PAGES)) {
      if (filtered(page.map((v) => v / 255), filters).strayed) problems.push(`${label}: over ${name} a filter of --gl-float-dim${glass} leaves the range between black and white before the last – Safari, Chrome and Firefox clip there at different steps`);
      for (const end of [0, 1]) {
        const ground = pane(page, end);
        note('text', contrast(inks.text, ground), name);
        note('muted text', contrast(inks['muted text'], ground), name);
        note('icons', contrast(inks.icons, ground), name);
        note('red', contrast(inks.red, glass ? ground : layersAt(get('--gl-float-well'), 0).reduce((under, layer) => over(layer, under), ground)), name);
        if (!glass) {
          note('coloured icons', Math.min(contrast(inks.red, ground), contrast(inks.green, ground), contrast(inks.check, ground)), name);
          // The chosen tab on the disc below it: its icon in the middle of
          // the light, a third of the way down, and the upper edge of its
          // label, 64 % down, in the last tenth of that light.
          const disc = (height, lit) => over([...inks.accent.slice(0, 3), lit],
            layersAt(get('--gl-tab-bar-selected-bg'), height).reverse().reduce((under, layer) => over(layer, under), ground));
          note('chosen icon', contrast(inks.accent, disc(0.34, parseFloat(get('--gl-tab-bar-spotlight-strength')) / 100)), name);
          note('chosen tab', contrast(inks.accent, disc(0.64, 0.1)), name);
        } else {
          note('chosen tab', contrast(inks.accent, ground), name);   // the bar at the window's edge
        }
      }
    }
    const left = Object.values(HUES).map((page) => (chroma(pane(page, 0)) + chroma(pane(page, 1))) / 2 / (chroma(page) / 255));
    const share = left.reduce((sum, v) => sum + v, 0) / left.length;
    const depth = Math.min(...[0, 1].map((end) => Math.abs(pane(PAGES.white, end)[1] - pane(PAGES.black, end)[1]) * 255));

    // The accent is the page's own colour. The orange of the light theme
    // reads 2.7:1 on plain white, so there it has to keep two thirds of it.
    const kept = theme === 'light' && 0.66 * contrast(inks.accent, [1, 1, 1]);
    const limits = { text: TEXT, 'muted text': TEXT, icons: ICON, red: TEXT };
    if (!glass) Object.assign(limits, { 'coloured icons': ICON, 'chosen icon': kept || ICON });
    limits['chosen tab'] = kept || TEXT;
    for (const [what, limit] of Object.entries(limits)) {
      const { value, page } = worst[what];
      if (value < limit) problems.push(`${label}: ${what} reads ${at(value, 2)}:1 over ${page}, less than ${at(limit, 2)}:1`);
    }
    if (share < COLOUR[theme + glass]) problems.push(`${label}: only ${Math.round(share * 100)} % of the page's colour come through, less than ${Math.round(COLOUR[theme + glass] * 100)} % – the glass no longer shows`);
    if (depth < DEPTH) problems.push(`${label}: a white and a black page come out ${Math.round(depth)} of 255 apart, less than ${DEPTH} – the glass no longer shows`);

    console.log(`   ${label}: ${Math.round(share * 100)} % of the colour, white and black ${Math.round(depth)} apart · `
      + Object.keys(limits).map((what) => `${what} ${at(worst[what].value)}:1 (${worst[what].page})`).join(', '));
  }
}

// ---- What rests on the page ------------------------------------------------

const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selectors, body]) => ({ names: split(selectors.replace(/\s+/g, ' '), ','), body }));

/** The colours of .glass-bg over a window, read from its rules: the slanted
    gradient, the auroras on it, the light streaks and the warm glow. */
function backdrop(tokens, [w, h]) {
  const boxes = ['', '::before', '::after'].map((part) => {
    const { body } = rules.find((rule) => rule.names.includes(`.glass-bg${part}`) && rule.body.includes('radial-gradient('));
    const of = (name) => { const found = new RegExp(`(?:^|[;\\s])${name}:\\s*(-?[\\d.]+)%`).exec(body); return found && parseFloat(found[1]) / 100; };
    const box = { w: w * (of('width') ?? 1), h: h * (of('height') ?? 1) };
    box.x = of('right') === null ? w * (of('left') ?? 0) : w - w * of('right') - box.w;
    box.y = h * (of('top') ?? 0);
    box.turn = -(parseFloat(/rotate\((-?[\d.]+)deg\)/.exec(body)?.[1] ?? 0)) * Math.PI / 180;
    box.layers = split(resolve(split(body, ';').find((d) => /^background\s*:/.test(d)).replace(/^background\s*:/, ''), tokens), ',').reverse().map((layer) => {
      const [shape, ...stops] = split(layer.slice(layer.indexOf('(') + 1, -1), ',');
      if (layer.startsWith('linear')) {
        const angle = parseFloat(shape) * Math.PI / 180;
        const length = Math.abs(box.w * Math.sin(angle)) + Math.abs(box.h * Math.cos(angle));
        return (x, y) => layersAt(layer, clamp(((x - box.w / 2) * Math.sin(angle) - (y - box.h / 2) * Math.cos(angle)) / length + 0.5))[0];
      }
      const [cx, cy] = /center/.test(shape) ? [0.5, 0.5] : shape.match(/[\d.]+(?=%)/g).map((n) => parseFloat(n) / 100);
      const [c, end] = [colour(split(stops[0], ' ')[0]), parseFloat(split(stops[1], ' ').at(-1)) / 100];
      const [rx, ry] = [box.w * Math.max(cx, 1 - cx) * Math.SQRT2, box.h * Math.max(cy, 1 - cy) * Math.SQRT2];
      return (x, y) => [...c.slice(0, 3), c[3] * Math.max(0, 1 - Math.hypot((x - cx * box.w) / rx, (y - cy * box.h) / ry) / end)];
    });
    return box;
  });
  const spots = [];
  for (let i = 0; i <= 48; i++) {
    for (let j = 0; j <= 48; j++) {
      const [x, y] = [(w * i) / 48, (h * j) / 48];
      spots.push(boxes.reduce((under, box) => {
        const [dx, dy] = [x - box.x - box.w / 2, y - box.y - box.h / 2];
        const [px, py] = [dx * Math.cos(box.turn) - dy * Math.sin(box.turn) + box.w / 2, dx * Math.sin(box.turn) + dy * Math.cos(box.turn) + box.h / 2];
        if (px < 0 || py < 0 || px > box.w || py > box.h) return under;
        return box.layers.reduce((ground, layer) => over(layer(px, py), ground), under);
      }, [0, 0, 0]));
    }
  }
  return spots;
}

for (const [theme, tokens] of Object.entries(THEMES)) {
  const get = (name, or) => resolve(tokens[name], tokens) ?? (or && resolve(tokens[or], tokens));
  const dim = (name) => filtersOf(get(name) ?? '');
  const white = (n) => [colour(get(`--gl-surface-${n}`))];
  const glow = (height) => layersAt(`linear-gradient(to bottom, ${[['top', 0], ['mid', 25], ['low', 55], ['bottom', 100]].map(([part, at]) => `${get(`--gl-card-glow-${part}`)} ${at}%`).join(', ')})`, height);
  const lay = (layers, under) => layers.reduce((ground, layer) => over(layer, ground), under);
  const page = (c) => c;
  const pane = (layers, filter = '--gl-pane-dim') => (c) => lay(layers, filtered(c, dim(filter)).c);
  // Glass on glass: Chromium draws the white of the pane below once more,
  // through the filter of the one above; Safari and Firefox do not.
  const shade = get('--gl-nested-shade') ? [colour(get('--gl-nested-shade'))] : [];
  const kept = parseFloat(get('--gl-nested-white') ?? '100%') / 100;
  const thin = (layers) => [...shade, ...layers.map((c) => [...c.slice(0, 3), c[3] * kept])];
  const inside = (below, own, layers, twice) => (c) => lay([...(twice ? own.map((o) => [...filtered(o.slice(0, 3), dim('--gl-nested-dim')).c, o[3]]) : []), ...layers], below(c));
  const well = (name, or) => (get(name) ? [colour(get(name))] : white(or));

  const inks = { text: '--gl-color-text', 'muted text': '--gl-color-text-muted', red: ['--gl-color-error-on-glass', '--gl-color-error'], icons: '--gl-icon-default' };
  const quiet = { ...inks, 'muted text on glass': ['--gl-color-text-muted-on-glass', '--gl-color-text-muted'] };
  const onGlass = { ...quiet, accent: '--gl-color-primary-on-glass' };
  const deep = { ...quiet, accent: ['--gl-nested-primary-text', '--gl-color-primary-on-glass'] };
  const field = { text: '--gl-color-text', placeholder: '--gl-placeholder' };
  const card = pane(white(2));
  const glowing = (height) => pane(glow(height), get('--gl-pane-dim-deep') ? '--gl-pane-dim-deep' : '--gl-pane-dim');
  // A sheet in the flow of the page: from its own glow to the end of a card's.
  const sheet = (height) => pane(layersAt(`linear-gradient(to bottom, ${get('--gl-sheet-glow-top') ?? get('--gl-dialog-glow-top', '--gl-card-glow-top')} 0%, ${get('--gl-card-glow-bottom')} 100%)`, height));
  const chosen = (raised) => [...well('--gl-dialog-well', 1), ...well(raised, 5)];
  const both = (make) => [false, true].map(make);
  const heights = [0, 0.25, 0.55, 1];
  const panes = {
    page: [[page], { ...inks, accent: '--gl-color-primary-on-glass' }],
    card: [[card], { ...onGlass, 'card text': '--gl-card-text-color' }],
    'glowing card': [heights.map(glowing), { ...deep, 'card text': '--gl-card-text-color' }],
    list: [[pane(white(1))], onGlass],
    accordion: [[pane(white(2))], { ...onGlass, 'its text': '--gl-accordion-body-color' }],
    'open accordion': [[pane(white(3))], { ...deep, 'its text': '--gl-accordion-body-color' }],
    field: [[pane(white(2)), pane(white(3))], field],
    'field on a card': [both((twice) => inside(card, white(2), well('--gl-dialog-well', 2), twice)), field],
    'field on a glowing card': [heights.flatMap((height) => both((twice) => inside(glowing(height), glow(height), well('--gl-nested-well', 2), twice))), field],
    'sheet in the page': [heights.map(sheet), deep],
    'chosen option': [[(c) => lay(chosen('--gl-segmented-raised'), c)], { label: '--gl-color-text-heading' }],
    'chosen option on a card': [[(c) => lay(chosen('--gl-dialog-raised'), card(c))], { label: '--gl-color-text-heading' }],
    'glass on a card': [[1, 2].flatMap((n) => both((twice) => inside(card, white(2), thin(white(n)), twice))), deep],
    'glass on a glowing card': [heights.flatMap((height) => both((twice) => inside(glowing(height), glow(height), thin(white(2)), twice))), deep],
    'glass on glass on a card': [both((twice) => inside(inside(card, white(2), thin(white(2)), twice), thin(white(2)), thin(white(2)), twice)), deep],
  };

  const spots = [[1440, 900], [834, 1112], [390, 844]].flatMap((size) => backdrop(tokens, size));
  // The accent and the red of the light theme are the page's own colours, as
  // above: they read as they do on white, less what the page takes away.
  const own = Object.entries({ accent: '--gl-color-primary', red: '--gl-color-error' }).map(([what, token]) => [what, 0.66 * contrast(colour(get(token)), [1, 1, 1])]);
  const limits = { icons: ICON, ...(theme === 'light' ? Object.fromEntries(own) : {}) };
  for (const [name, [grounds, writes]] of Object.entries(panes)) {
    const lowest = Object.entries(writes).map(([what, token]) => {
      const ink = colour(get(...[token].flat()));
      const value = Math.min(...grounds.flatMap((ground) => spots.map((spot) => contrast(ink, ground(spot)))));
      const limit = limits[what] ?? TEXT;
      if (value < limit) problems.push(`${theme}, ${name}: ${what} reads ${at(value, 2)}:1 on the ${theme === 'dark' ? 'brightest' : 'darkest'} part of .glass-bg, less than ${at(limit, 2)}:1`);
      return `${what} ${at(value)}:1`;
    });
    // A page's own colours: strong lights on its ground, as the auroras are.
    // A pure yellow under the pane has no more to give than its brightness.
    const hues = Object.values(HUES).map((hue) => over([...hue.map((v) => v / 255), 0.6], colour(get('--gl-color-bg-mid'))));
    const share = grounds.reduce((sum, ground) => sum + hues.reduce((all, hue) => all + chroma(ground(hue)) / chroma(hue), 0) / hues.length, 0) / grounds.length;
    if (share < (REST[theme][name] ?? 0) - 0.001) problems.push(`${theme}, ${name}: only ${Math.round(share * 100)} % of the page's colour come through, less than ${Math.round(REST[theme][name] * 100)} % – the glass no longer shows`);
    console.log(`   ${theme}, ${name}: ${Math.round(share * 100)} % of the colour · ${lowest.join(', ')}`);
  }
}

for (const part of RESTS) {
  const own = rules.filter((rule) => rule.names.includes(part));
  const filter = own.map((rule) => last(rule.body, 'backdrop-filter')).filter(Boolean).at(-1);
  const ground = own.map((rule) => last(rule.body, 'background')).filter(Boolean).at(-1);
  if (!filter || !/blur\(/.test(filter) || !/var\(--gl-pane-dim/.test(filter)) problems.push(`${part}: its backdrop-filter does not take --gl-pane-dim`);
  if (!ground || !/var\(--gl-(surface-\d|card-glow-top)/.test(ground) || /#|rgba?\(/.test(ground)) problems.push(`${part}: its background is not white glass alone – a ground of its own covers the page up`);
}

// ---- Every part that floats takes that glass -------------------------------

const seen = new Set();
const bedded = new Set();
for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const names = split(selectors.replace(/\s+/g, ' '), ',').map((name) => name.replace(':not(.glass-tab-bar--vertical)', ''));
  const parts = FLOATS.filter((name) => names.includes(name));
  if (!parts.length) continue;

  if (/^--gl-float-bed:\s*var\(--gl-float-ground,.*var\(--gl-float-base,/.test(last(body, '--gl-float-bed') ?? '')) parts.forEach((part) => bedded.add(part));

  const filter = last(body, 'backdrop-filter');
  const ground = last(body, 'background');
  for (const part of parts) {
    if (filter && /:\s*none$/.test(filter)) { problems.push(`${part}: its filter is off`); continue; }
    if (filter && !(/blur\(/.test(filter) && /var\(--gl-float-dim/.test(filter))) { problems.push(`${part}: its backdrop-filter does not take --gl-float-dim`); continue; }
    if (ground && !(/var\(--gl-float-sheen/.test(ground) && /var\(--gl-(float-bed|bar-ground)\b/.test(ground))) { problems.push(`${part}: its background is not the shared one, --gl-float-sheen on --gl-float-bed – a ground of its own covers the glass up`); continue; }
    if (filter && ground) seen.add(part);
  }
}
for (const part of FLOATS) {
  if (!seen.has(part)) problems.push(`${part}: no rule with the glass of what floats found`);
  if (!bedded.has(part)) problems.push(`${part}: not in the rule that sets --gl-float-bed`);
}

// A lit row of a menu lies on that glass as well, and there is no ground left
// to make it lighter on: a row in --gl-surface-2 takes its text to 3.9:1.
// ("0 0" is what a minifier makes of none; forced colours have no glass.)
for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const row = split(selectors.replace(/\s+/g, ' '), ',').find((name) => /\.glass-menu__item[^\s]*$/.test(name));
  const lit = row && last(body, 'background');
  if (lit && !/:\s*(none|transparent|0 0|Canvas|Highlight)$/i.test(lit) && !/var\(--gl-float-/.test(lit)) problems.push(`${row}: ${lit} – a row on the glass takes --gl-float-hover, or --gl-float-well below a tint`);
}

// ---- GlassKit Elements: no element puts a ground of its own under it --------

const sources = (dir) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? sources(path) : path.endsWith('.js') ? [path] : [];
});
if (existsSync('src/components')) {
  for (const path of sources('src/components')) {
    for (const [i, line] of readFileSync(path, 'utf-8').split('\n').entries()) {
      if (/--gl-(float-(ground|base|dim|dim-deep|sheen|sheen-deep)|pane-dim(-deep)?|nested-(white|shade|dim))\s*:/.test(line)) problems.push(`${path}:${i + 1} – sets a value of the glass; that is the page's to do, or GlassKit's`);
    }
  }
}

if (problems.length) {
  console.error(`\n❌ ${FILE}: ${problems.length} problem${problems.length === 1 ? '' : 's'} with the glass\n   ${[...new Set(problems)].join('\n   ')}\n`);
  process.exit(1);
}
console.log(`✅ ${FILE}: the glass shows, and what stands on it reads`);
