// ============================================================
// GlassKit – The Glass Has To Show, To Be Read, And To Stand Out
//
// GlassKit is glass: what lies under a menu, a popover, a toast, a tooltip
// or a tab bar shines through it, blurred and in its own colours. The rule
// has three parts, and each was broken once. Up to 1.44 the glass showed and
// the labels were lost over a white page; 1.45 put a ground of 92 % under
// it, the labels read, and the glass was gone. Since 1.46.0 the glass dims
// what lies under it instead, and since 1.48.0 so does the glass that rests
// on the page, a card, a list, a field, in the dark theme. There 1.48.0
// broke the third part: the dimming and the white of a pane cancelled each
// other out, and of a card an outline was left.
//
// This works out, from the shipped values alone, what the glass makes of a
// page — white, black, grey, strong colours, the tones of a photo under what
// floats, the whole of .glass-bg under what rests — and fails
//   · when text on it reads below 4.5:1, or an icon below 3:1,
//   · when too little of the page's colour is left, which is what happens
//     as soon as somebody puts a ground under it,
//   · when a pane at rest does not stand out from the page, or from the
//     glass it lies on,
//   · when an empty field on glass looks filled in, its placeholder too close
//     to a value, or a chosen row is as bright as the rows beside it,
//   · when the action of a swiped row looks the same before and after the
//     point from which on letting go does it,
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
  dark: { card: 0.9, 'glowing card': 0.8, list: 0.92, accordion: 0.9, 'open accordion': 0.86, field: 0.88, 'field on a card': 0.77, 'sheet in the page': 0.84, 'chosen option': 0.7, 'chosen option on a card': 0.69, 'glass on a card': 0.78, 'glass on a glowing card': 0.66, 'glass on glass on a card': 0.66,
    // the small controls since 1.50.0, none of them covered up
    avatar: 0.85, 'avatar on a card': 0.8, 'avatar in a sidebar': 0.78, 'field in a sidebar': 0.78, 'day of a date strip': 0.88, 'day of a date strip on a card': 0.8, 'drop of a segmented control': 0.9, 'drop of a segmented control on a card': 0.69, 'button that deletes': 0.75, 'button that deletes on a card': 0.7, 'chosen row of a table': 0.68, 'chosen row of a table on a card': 0.66 },
  light: { card: 0.4, 'glowing card': 0.29, list: 0.5, accordion: 0.4, 'open accordion': 0.3, field: 0.35, 'sheet in the page': 0.28 },
};
// How far a pane at rest has to stand out from what it lies on: CIEDE2000
// between a strip 6 px inside its edge and one 6 px outside, with the light
// that the edge catches and the shade around it, on average over .glass-bg
// and at its worst spot. About 1 is the least an eye sees side by side. In
// 1.48.0 a card came to 2.5 and 0.2, an accordion to 1.7 and 0.6, a list in a
// card to 2.0 and 1.4. In the light theme it is what 1.47 had.
const STANDS = {
  dark: { page: { mean: 5, worst: 2 }, glass: { mean: 3, worst: 2.5 } },
  light: { page: { mean: 3, worst: 1.4 }, glass: { mean: 1, worst: 0.4 } },
};
const STRIP = 6;
// A placeholder on glass beside a value (since 1.50.0): 1.4:1 in 1.49.0, and
// an empty field alone on a card read as filled in. And how far a chosen row
// stands out from the ones beside it, on average, its rim not counted.
const EMPTY = 1.5;
const CHOSEN = { dark: 4, light: 0.9 };
// The action beside a swiped row (since 1.51.0): how much of the page's colour
// its tinted glass has to let through, and how far the full colour lies from
// that. Colour means there that letting go counts.
const SWIPE = { left: { dark: 0.55, light: 0.35 }, step: 15 };

// What floats over the content: every rule of these that filters has to do
// it with the shared glass, and to lay nothing under it but the shared bed.
const FLOATS = [
  '.glass-toast', '.glass-tab-bar', '.glass-tab-bar.glass-tab-bar--floating', '.glass-tab-bar__accessory',
  '.glass-popover', '.glass-tooltip', '.glass-menu', '.glass-sort__ghost',
  '.glass-sheet-overlay--modeless .glass-sheet',
];

// What rests on the page: every one of these takes the glass that dims, and
// has no colour of its own under it but the surfaces and the hooks.
const SIDEBAR = '.glass-tab-bar.glass-tab-bar--vertical:not(.glass-tab-bar--floating)';
const RESTS = [
  '.glass-card', '.glass-card--glow', '.glass-status', '.glass-input', '.glass-textarea', '.glass-select',
  '.glass-accordion__item', '.glass-list', '.glass-list__item--tile', '.glass-list__item--card', '.glass-split__pane',
  SIDEBAR, '.glass-sheet--inline',
];

// Small controls that lie in the well on glass (since 1.50.0): white of their
// own there is white on the white of a card.
const WELLS = ['.glass-avatar', '.glass-badge', '.glass-date-strip__day', '.glass-list__count', '.glass-status--sm'];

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

/** The opaque surfaces: the block of the preset, with the theme's under it. */
const solid = tokensOf(/\[data-surface="?solid"?\]\s*,[^{}]*\{/g);
const root = tokensOf(/:root\s*,\s*\[data-theme="?dark"?\]\s*\{/g);
const light = tokensOf(/(?<=^|[\s}])\[data-theme="?light"?\]\s*\{/g);
if (!root || !light) {
  console.error(`❌ ${FILE}: the tokens of the glass, --gl-float-*, are not in the theme blocks`);
  process.exit(1);
}
const THEMES = { dark: root, light: { ...root, ...light } };
if (!solid) problems.push('the block of data-surface="solid" was not found – a menu on opaque surfaces is not worked out');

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

/** The light of radial gradients at a spot of their box, x and y from 0 to 1:
    "radial-gradient(62% 30% at 32% 0%, <colour> 0%, transparent 100%)". */
function lightAt(value, x, y) {
  return split(value, ',').filter((layer) => layer.startsWith('radial-gradient(')).map((layer) => {
    const [shape, from, to] = split(layer.slice(16, -1), ',');
    const [rx, ry, cx, cy] = shape.match(/-?[\d.]+(?=%)/g).map((n) => parseFloat(n) / 100);
    const own = colour(from.slice(0, from.lastIndexOf(' ')));
    return [...own.slice(0, 3), own[3] * Math.max(0, 1 - Math.hypot((x - cx) / rx, (y - cy) / ry) / (parseFloat(split(to, ' ').at(-1)) / 100))];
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

// ---- How far a pane stands out ---------------------------------------------

/** The share of a normal distribution below z: how a blurred edge fades. */
function below(z) {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const rest = 0.3989423 * Math.exp((-z * z) / 2) * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - rest : rest;
}

/** What a box-shadow lays on a spot at a distance from each of the four sides
    of a pane (top, right, bottom, left): inside the light of its edge, outside
    its shade. The first layer lies on top. */
function shadows(value, inside, distances) {
  const list = split(value, ',').map((shadow) => {
    const parts = split(shadow, ' ');
    const lengths = parts.filter((part) => /^-?[\d.]+(px)?$/.test(part)).map(parseFloat);
    const own = parts.find((part) => part !== 'inset' && !/^-?[\d.]+(px)?$/.test(part));
    return { inset: parts.includes('inset'), x: lengths[0], y: lengths[1], blur: lengths[2] ?? 0, spread: lengths[3] ?? 0, c: colour(own) };
  }).filter((shadow) => shadow.inset === inside && shadow.c[3] > 0);
  return [[0, 1], [-1, 0], [0, -1], [1, 0]].map(([dx, dy], side) => list.map(({ x, y, blur, spread, c }) => {
    const shift = dx * x + dy * y;
    const depth = inside ? shift + spread - distances[side] : spread - shift - distances[side];
    return [...c.slice(0, 3), c[3] * (blur ? below(depth / (blur / 2)) : Number(depth > 0))];
  }));
}

/** CIE Lab of an sRGB colour, for D65. */
function lab(c) {
  const [r, g, b] = c.map(linear);
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const [x, y, z] = [(0.4124564 * r + 0.3575761 * g + 0.1804375 * b) / 0.95047, 0.2126729 * r + 0.7151522 * g + 0.072175 * b, (0.0193339 * r + 0.119192 * g + 0.9503041 * b) / 1.08883].map(f);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

/** How far two colours lie apart for an eye, CIEDE2000. */
function apart(one, two) {
  const [[l1, a1, b1], [l2, a2, b2]] = [lab(one), lab(two)];
  const rad = Math.PI / 180;
  const far = (c) => c ** 7 / (c ** 7 + 25 ** 7);
  const g = 1.5 - 0.5 * Math.sqrt(far((Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2));
  const [c1, c2] = [Math.hypot(g * a1, b1), Math.hypot(g * a2, b2)];
  const hue = (a, b) => (a || b ? (Math.atan2(b, a) / rad + 360) % 360 : 0);
  const [h1, h2] = [hue(g * a1, b1), hue(g * a2, b2)];
  const turn = c1 * c2 ? ((h2 - h1 + 540) % 360) - 180 : 0;
  const [l, c] = [(l1 + l2) / 2, (c1 + c2) / 2];
  const h = c1 * c2 ? (h1 + turn / 2 + 360) % 360 : h1 + h2;
  const t = 1 - 0.17 * Math.cos((h - 30) * rad) + 0.24 * Math.cos(2 * h * rad) + 0.32 * Math.cos((3 * h + 6) * rad) - 0.2 * Math.cos((4 * h - 63) * rad);
  const dl = (l2 - l1) / (1 + (0.015 * (l - 50) ** 2) / Math.sqrt(20 + (l - 50) ** 2));
  const dc = (c2 - c1) / (1 + 0.045 * c);
  const dh = (2 * Math.sqrt(c1 * c2) * Math.sin((turn / 2) * rad)) / (1 + 0.015 * c * t);
  const twist = -Math.sin(60 * Math.exp(-(((h - 275) / 25) ** 2)) * rad) * 2 * Math.sqrt(far(c));
  return Math.sqrt(dl ** 2 + dc ** 2 + dh ** 2 + twist * dc * dh);
}

const mean = (list) => list.reduce((sum, v) => sum + v, 0) / list.length;
const mixed = (colours) => [0, 1, 2].map((i) => mean(colours.map((c) => c[i])));
/** The last declaration of a property over all rules of a part, or of the
    part and what refines it: [".glass-card", ".glass-card--glow"]. */
const declared = (parts, name) => rules.filter((rule) => rule.names.some((own) => parts.includes(own))).map((rule) => last(rule.body, name)).filter(Boolean).at(-1)?.replace(/^[^:]+:\s*/, '');

for (const [theme, tokens] of Object.entries(THEMES)) {
  const get = (name, or) => resolve(tokens[name], tokens) ?? (or && resolve(tokens[or], tokens));
  const dim = (name) => filtersOf(get(name) ?? '');
  const white = (n) => [colour(get(`--gl-surface-${n}`))];
  const glow = (height) => layersAt(`linear-gradient(to bottom, ${[['top', 0], ['mid', 25], ['low', 55], ['bottom', 100]].map(([part, at]) => `${get(`--gl-card-glow-${part}`)} ${at}%`).join(', ')})`, height);
  const lay = (layers, under) => layers.reduce((ground, layer) => over(layer, ground), under);
  const page = (c) => c;
  /** Layers on a ground, both worked out once and not for every spot. */
  const onto = (layers, under) => (c) => lay(layers, under(c));
  // The glass of a part, from its own rule: --gl-pane-dim, or -deep under
  // more white.
  const pane = (parts, layers) => {
    const filters = dim(/var\((--gl-pane-dim(?:-deep)?)\b/.exec(declared(parts, 'backdrop-filter') ?? '')?.[1]);
    return (c) => lay(layers, filtered(c, filters).c);
  };
  for (const name of ['--gl-pane-dim', '--gl-pane-dim-deep']) {
    const filters = dim(name);
    if (filters.some(([filter]) => !['contrast', 'brightness', 'saturate'].includes(filter))) problems.push(`${theme}: ${name} holds more than contrast(), brightness() and saturate() – iOS drops the whole filter with a drop-shadow(), and the others are not worked out here`);
    if (Object.values(PAGES).some((c) => filtered(c.map((v) => v / 255), filters).strayed)) problems.push(`${theme}: a filter of ${name} leaves the range between black and white before the last – Safari, Chrome and Firefox clip there at different steps`);
  }
  // Glass on glass: Chromium draws the white of the pane below once more,
  // through the filter of the one above; Safari and Firefox do not.
  const shade = get('--gl-nested-shade') ? [colour(get('--gl-nested-shade'))] : [];
  const kept = parseFloat(get('--gl-nested-white') ?? '100%') / 100;
  const thin = (layers) => [...shade, ...layers.map((c) => [...c.slice(0, 3), c[3] * kept])];
  const drawn = dim('--gl-nested-dim').filter(([name]) => name === 'opacity').reduce((all, [, n]) => all * n, 1);
  const inside = (under, own, layers, twice) => (c) => lay([...(twice ? own.map((o) => [...filtered(o.slice(0, 3), dim('--gl-nested-dim')).c, o[3] * drawn]) : []), ...layers], under(c));
  const well = (name, or) => (get(name) ? [colour(get(name))] : white(or));

  const inks = { text: '--gl-color-text', 'muted text': '--gl-color-text-muted', red: ['--gl-color-error-on-glass', '--gl-color-error'], icons: '--gl-icon-default' };
  const quiet = { ...inks, 'muted text on glass': ['--gl-color-text-muted-on-glass', '--gl-color-text-muted'] };
  const onGlass = { ...quiet, accent: '--gl-color-primary-on-glass' };
  const deep = { ...quiet, accent: ['--gl-nested-primary-text', '--gl-color-primary-on-glass'] };
  const field = { text: '--gl-color-text', placeholder: '--gl-placeholder' };
  const fieldOnGlass = { ...field, placeholder: ['--gl-placeholder-on-glass', '--gl-placeholder'] };
  const fieldDeep = { ...field, placeholder: ['--gl-nested-placeholder', '--gl-placeholder'] };
  const [CARD, LIST, ITEM, FIELD, SHEET, SIDE] = [['.glass-card'], ['.glass-list'], ['.glass-accordion__item'], ['.glass-input'], ['.glass-sheet--inline'], [SIDEBAR]];
  const [GLOWING, OPEN] = [[...CARD, '.glass-card--glow'], [...ITEM, '.glass-accordion__item.is-open']];
  const card = pane(CARD, white(2));
  const glowing = (height) => pane(GLOWING, glow(height));
  // A sheet in the flow of the page: from its own glow to the end of a card's.
  const sheet = (height) => pane(SHEET, layersAt(`linear-gradient(to bottom, ${get('--gl-sheet-glow-top') ?? get('--gl-dialog-glow-top', '--gl-card-glow-top')} 0%, ${get('--gl-card-glow-bottom')} 100%)`, height));
  const sidebar = (height) => pane(SIDE, layersAt(`linear-gradient(to bottom, ${get('--gl-surface-3')} 0%, ${get('--gl-surface-1')} 100%)`, height));
  const chosen = (raised) => [...well('--gl-dialog-well', 1), ...well(raised, 5)];
  const both = (make) => [false, true].map(make);
  const heights = [0, 0.25, 0.55, 1];
  const onCard = (layers) => both((twice) => inside(card, white(2), layers, twice));
  // What stands on the page, or `on` another pane: what is written on it, the
  // parts whose rules hold its edge, and its colour from the page's.
  const panes = {
    page: { writes: { ...inks, accent: '--gl-color-primary-on-glass' }, grounds: [page] },
    card: { writes: { ...onGlass, 'card text': '--gl-card-text-color' }, parts: CARD, grounds: [card] },
    'glowing card': { writes: { ...deep, 'card text': '--gl-card-text-color' }, parts: GLOWING, grounds: heights.map(glowing) },
    list: { writes: onGlass, parts: LIST, grounds: [pane(LIST, white(1))] },
    accordion: { writes: { ...onGlass, 'its text': '--gl-accordion-body-color' }, parts: ITEM, grounds: [pane(ITEM, white(2))] },
    'open accordion': { writes: { ...deep, 'its text': '--gl-accordion-body-color' }, parts: OPEN, grounds: [pane(OPEN, white(3))] },
    field: { writes: field, parts: FIELD, grounds: [pane(FIELD, white(2))] },
    'field with the focus': { writes: field, grounds: [pane([...FIELD, '.glass-input:focus'], white(3))] },
    'field on a card': { writes: fieldOnGlass, parts: FIELD, on: [card, card], grounds: onCard(well('--gl-dialog-well', 2)) },
    'field on a glowing card': { writes: fieldDeep, parts: FIELD, on: heights.flatMap((height) => both(() => glowing(height))), grounds: heights.flatMap((height) => both((twice) => inside(glowing(height), glow(height), well('--gl-nested-well', 2), twice))) },
    'sheet in the page': { writes: deep, parts: SHEET, grounds: heights.map(sheet) },
    sidebar: { writes: { labels: ['--gl-color-text-muted-on-glass', '--gl-color-text-muted'], icons: '--gl-icon-default' }, parts: SIDE, grounds: heights.map(sidebar) },
    'chosen row of a sidebar': { writes: { accent: '--gl-color-primary-text' }, grounds: heights.map((height) => onto(layersAt(get('--gl-selected-bg', '--gl-surface-3'), 0.5), sidebar(height))) },
    'chosen option': { writes: { label: '--gl-color-text-heading' }, grounds: [onto(chosen('--gl-segmented-raised'), page)] },
    'chosen option on a card': { writes: { label: '--gl-color-text-heading' }, grounds: [onto(chosen('--gl-dialog-raised'), card)] },
    'glass on a card': { writes: deep, parts: LIST, on: [card, card, card, card], grounds: [1, 2].flatMap((n) => onCard(thin(white(n)))) },
    'glass on a glowing card': { writes: deep, parts: LIST, on: heights.flatMap((height) => both(() => glowing(height))), grounds: heights.flatMap((height) => both((twice) => inside(glowing(height), glow(height), thin(white(2)), twice))) },
    'glass on glass on a card': { writes: deep, parts: LIST, on: onCard(thin(white(2))), grounds: both((twice) => inside(inside(card, white(2), thin(white(2)), twice), thin(white(2)), thin(white(2)), twice)) },
  };
  // Small controls (since 1.50.0). Each of these was white on the white of a
  // card once, and came back as an issue of its own: they lie in the well
  // there, --gl-ctx-badge-bg, and where they can on the page as well.
  const inWell = (or) => well('--gl-dialog-well', or);
  const inDeepWell = (or) => well('--gl-nested-well', or);
  const quietly = ['--gl-color-text-muted-on-glass', '--gl-color-text-muted'];
  const lit = [[...white(3)[0].slice(0, 3), white(3)[0][3] * 0.85]];
  Object.assign(panes, {
    avatar: { writes: { initials: '--gl-color-text' }, grounds: [pane(['.glass-avatar'], white(3))] },
    'avatar on a card': { writes: { initials: '--gl-color-text' }, grounds: [onto(inWell(3), card)] },
    'avatar on a glowing card': { writes: { initials: '--gl-color-text' }, grounds: heights.map((height) => onto(inDeepWell(3), glowing(height))) },
    'avatar in a sidebar': { writes: { initials: '--gl-color-text' }, grounds: heights.map((height) => onto(inWell(3), sidebar(height))) },
    'field in a sidebar': { writes: fieldOnGlass, grounds: heights.map((height) => onto(inWell(2), sidebar(height))) },
    'day of a date strip': { writes: { number: '--gl-color-text', weekday: ['--gl-nested-control-text', '--gl-color-text-muted'] }, grounds: [onto(white(1), page)], beside: page, least: { dark: 4, light: 2 } },
    'day of a date strip on a card': { writes: { number: '--gl-color-text', weekday: quietly }, grounds: [onto(inWell(1), card)], beside: card, least: { dark: 3, light: 0.9 } },
    'day under the pointer': { writes: { 'number and weekday': '--gl-color-text' }, grounds: [onto(lit, page), onto([...(get('--gl-dialog-well') ? inWell(1) : []), ...lit], card)] },
  });
  // The drop of a segmented control: its ground from --gl-segmented-raised at
  // the top to --gl-surface-3 at the foot, on a card --gl-dialog-raised, and
  // the light in it where the label stands, from a third of its height on.
  const gloss = get('--gl-gloss-segmented', '--gl-gloss-droplet') ?? '';
  const drop = (raised) => [0.33, 0.5, 0.67].flatMap((y) => [0.2, 0.32, 0.5, 0.8].map((x) => [...inWell(1), ...raised(y), ...lightAt(gloss, x, y).reverse()]));
  const vivid = [['saturate', parseFloat(get('--gl-droplet-saturate') ?? '1.6')]];
  Object.assign(panes, {
    'drop of a segmented control': { writes: { label: '--gl-color-text-heading' }, grounds: drop((y) => layersAt(`linear-gradient(to bottom, ${get('--gl-segmented-raised', '--gl-surface-5')} 0%, ${get('--gl-surface-3')} 100%)`, y)).map((layers) => onto(layers, (c) => filtered(c, vivid).c)) },
    'drop of a segmented control on a card': { writes: { label: '--gl-color-text-heading' }, grounds: drop(() => (get('--gl-dialog-raised') ? [colour(get('--gl-dialog-raised'))] : white(5))).map((layers) => onto(layers, card)) },
  });
  // The button that deletes, on the page and on a card.
  const tint = colour(get('--gl-btn-danger-tint', '--gl-color-error-surface'));
  const red = { label: [get('--gl-btn-danger-color') ? '--gl-btn-danger-color' : '--gl-color-error-on-glass', '--gl-color-error-on-surface'] };
  Object.assign(panes, {
    'button that deletes': { writes: red, grounds: [pane(['.glass-btn--danger'], [...white(1), tint])] },
    'button that deletes on a card': { writes: red, grounds: [onto([...inWell(1), tint], card)] },
  });
  // The chosen row of a table, on the page and on a card, beside the others.
  const chosenRow = [0.15, 0.5, 0.85].map((height) => (get('--gl-selected-bg') ? layersAt(get('--gl-selected-bg'), height).reverse() : white(4)));
  for (const [where, under] of [['chosen row of a table', page], ['chosen row of a table on a card', card]]) {
    panes[where] = { writes: { text: '--gl-color-text', 'muted text': '--gl-color-text-muted' }, grounds: chosenRow.map((layers) => onto(layers, under)), beside: under };
  }

  const spots = [[1440, 900], [834, 1112], [390, 844]].flatMap((size) => backdrop(tokens, size));
  // The accent and the red of the light theme are the page's own colours, as
  // above: they read as they do on white, less what the page takes away.
  const own = Object.entries({ accent: '--gl-color-primary', red: '--gl-color-error' }).map(([what, token]) => [what, 0.66 * contrast(colour(get(token)), [1, 1, 1])]);
  const limits = { icons: ICON, ...(theme === 'light' ? Object.fromEntries(own) : {}) };
  for (const [name, { grounds, writes, parts, on, beside, least: apartBy = CHOSEN }] of Object.entries(panes)) {
    // The edge of the pane, on other glass that of a tray, and its light
    // where the text begins: 40 px below the top of a card and 24 px from its
    // sides, 16 px from the edge of what is flatter.
    const shadow = parts && resolve(declared(parts, 'box-shadow'), on ? { ...tokens, '--gl-in-glass-shadow': tokens['--gl-nested-shadow'] } : tokens);
    const light = shadow ? shadows(shadow, true, parts[0] === '.glass-card' ? [40, 24, 32, 24] : [16, 16, 16, 16]).sort((a, b) => b.reduce((sum, c) => sum + c[3], 0) - a.reduce((sum, c) => sum + c[3], 0))[0].reverse() : [];
    // Every ground once, for all that is written on it: the brightest and the
    // darkest of each decide, for a contrast runs one way with its ground.
    const extremes = grounds.flatMap((ground) => {
      const under = spots.map((spot) => lay(light, ground(spot))).map((c) => [luminance(c), c]);
      return [under.reduce((a, b) => (b[0] > a[0] ? b : a))[1], under.reduce((a, b) => (b[0] < a[0] ? b : a))[1]];
    });
    const lowest = Object.entries(writes).map(([what, token]) => {
      const ink = colour(get(...[token].flat()));
      const value = Math.min(...extremes.map((ground) => contrast(ink, ground)));
      const limit = limits[what] ?? TEXT;
      if (value < limit) problems.push(`${theme}, ${name}: ${what} reads ${at(value, 2)}:1 on the ${theme === 'dark' ? 'brightest' : 'darkest'} part of .glass-bg, less than ${at(limit, 2)}:1`);
      return `${what} ${at(value)}:1`;
    });
    // An empty field on glass, beside a filled one.
    if (writes.placeholder && theme === 'dark' && Array.isArray(writes.placeholder)) {
      const [value, empty] = [colour(get(writes.text)), colour(get(...writes.placeholder))];
      const step = Math.min(...extremes.map((under) => contrast(over(value, under).concat(1), over(empty, under))));
      lowest.push(`value against placeholder ${at(step)}:1`);
      if (step < EMPTY) problems.push(`${theme}, ${name}: a placeholder is ${at(step, 2)}:1 from a value, less than ${EMPTY}:1 – an empty field looks filled in`);
    }
    if (beside) {
      const step = mean(spots.filter((_, i) => i % 7 === 0).map((spot) => mean(grounds.map((ground) => apart(ground(spot), beside(spot))))));
      lowest.push(`apart from what is beside it by ${at(step)}`);
      if (step < apartBy[theme]) problems.push(`${theme}, ${name}: ${at(step, 2)} from what is beside it, less than ${apartBy[theme]} – it hardly shows`);
    }
    // A page's own colours: strong lights on its ground, as the auroras are.
    // A pure yellow under the pane has no more to give than its brightness.
    const hues = Object.values(HUES).map((hue) => over([...hue.map((v) => v / 255), 0.6], colour(get('--gl-color-bg-mid'))));
    const share = mean(grounds.map((ground) => mean(hues.map((hue) => chroma(ground(hue)) / chroma(hue)))));
    if (share < (REST[theme][name] ?? 0) - 0.001) problems.push(`${theme}, ${name}: only ${Math.round(share * 100)} % of the page's colour come through, less than ${Math.round(REST[theme][name] * 100)} % – the glass no longer shows`);

    let stands = '';
    if (shadow) {
      const [within, around] = [true, false].map((inner) => shadows(shadow, inner, [STRIP, STRIP, STRIP, STRIP]).map((side) => side.reverse()));
      const steps = spots.filter((_, i) => i % 7 === 0).map((spot) => mean(grounds.map((ground, i) => apart(
        mixed(within.map((side) => lay(side, ground(spot)))),
        mixed(around.map((side) => lay(side, on ? on[i](spot) : spot))),
      ))));
      const [all, worst] = [mean(steps), Math.min(...steps)];
      stands = ` · stands out by ${at(all)}, ${at(worst)} at the worst spot`;
      const least = STANDS[theme][on ? 'glass' : 'page'];
      if (all < least.mean || worst < least.worst) problems.push(`${theme}, ${name}: stands out from ${on ? 'the glass it lies on' : 'the page'} by ${at(all)}, and by ${at(worst)} at the worst spot of .glass-bg, less than ${least.mean} and ${least.worst} – an outline is all that is left of the pane`);
    }
    console.log(`   ${theme}, ${name}: ${Math.round(share * 100)} % of the colour${stands} · ${lowest.join(', ')}`);
  }
}

// ---- The action of a swiped row ---------------------------------------------

// Two looks of one field (since 1.51.0): tinted glass while the row only
// moves, the tone's full colour once letting go does it. Its word reads in
// both, in every tone, on the page and in the panes a row lies in.
{
  const field = declared(['.glass-swipe__action'], 'background') ?? '';
  const scrim = /var\(--gl-ctx-state-scrim,\s*(var\(--gl-float-well,\s*var\(--gl-state-scrim\)\))/.exec(field)?.[1];
  if (!scrim) problems.push('.glass-swipe__action: its ground is not --gl-ctx-state-scrim, --gl-float-well or --gl-state-scrim under the tint – a ground of its own covers the page up');
  for (const [theme, tokens] of Object.entries(THEMES)) {
    const get = (value) => { const found = resolve(value.startsWith('--') ? tokens[value] : value, tokens); return found && colour(found); };
    const lay = (layers, under) => layers.reduce((ground, layer) => over(layer, ground), under);
    const filters = filtersOf(resolve(tokens['--gl-pane-dim'], tokens) ?? '');
    const spots = [[1440, 900], [390, 844]].flatMap((size) => backdrop(tokens, size));
    const pane = (white) => (c) => lay([get(`--gl-surface-${white}`)], filtered(c, filters).c);
    const places = {
      'the page': (tint) => (c) => lay([get(scrim ?? '--gl-state-scrim'), tint], filtered(c, filters).c),
      'a list': (tint) => (c) => lay([get('--gl-dialog-scrim'), tint], pane(1)(c)),
      'a card': (tint) => (c) => lay([get('--gl-dialog-scrim'), tint], pane(2)(c)),
      'a card on a card': (tint) => (c) => lay([get('--gl-nested-scrim'), tint], pane(2)(c)),
    };
    const rows = [];
    for (const tone of ['primary', 'success', 'warning', 'error', 'info']) {
      // What the rule of the tone takes; the primary's stand on the field itself.
      const of = (name) => last(rules.filter((rule) => rule.names.includes(tone === 'primary' ? '.glass-swipe__action' : `.glass-swipe__action--${tone}`)).map((rule) => rule.body).join(';'), name)?.replace(/^[^:]+:\s*/, '');
      const [tint, ink, full] = ['--gl-swipe-tint', '--gl-swipe-ink', '--gl-swipe-full'].map((name) => get(of(name)));
      const fullInk = get(of('--gl-swipe-full-ink') ?? '#ffffff');
      let soft = Infinity;
      for (const [where, on] of Object.entries(places)) {
        const grounds = spots.map((spot) => on(tint)(spot)).map((c) => [luminance(c), c]).sort((a, b) => a[0] - b[0]);
        const value = Math.min(contrast(ink, grounds[0][1]), contrast(ink, grounds.at(-1)[1]));
        if (value < TEXT) problems.push(`${theme}, action of a swiped row on ${where}: ${tone} reads ${at(value, 2)}:1 on its tint, less than ${TEXT}:1`);
        soft = Math.min(soft, value);
      }
      const loud = contrast(fullInk, full);
      if (loud < TEXT) problems.push(`${theme}, action of a swiped row: ${tone} reads ${at(loud, 2)}:1 on its full colour, less than ${TEXT}:1`);
      const step = Math.min(...spots.filter((_, i) => i % 7 === 0).map((spot) => apart(full, places['a list'](tint)(spot))));
      if (step < SWIPE.step) problems.push(`${theme}, action of a swiped row: the full colour of ${tone} is ${at(step)} from its tint, less than ${SWIPE.step} – nobody sees from where on it counts`);
      rows.push(`${tone} ${at(soft)} and ${at(loud)}:1`);
    }
    const hues = Object.values(HUES).map((hue) => over([...hue.map((v) => v / 255), 0.6], get('--gl-color-bg-mid')));
    const share = mean(hues.map((hue) => chroma(places['the page'](get('--gl-color-success-surface'))(hue)) / chroma(hue)));
    if (share < SWIPE.left[theme]) problems.push(`${theme}, action of a swiped row: only ${Math.round(share * 100)} % of the page's colour come through its tint, less than ${Math.round(SWIPE.left[theme] * 100)} % – the glass no longer shows`);
    console.log(`   ${theme}, action of a swiped row: ${Math.round(share * 100)} % of the colour · its word on the tint and on the full colour: ${rows.join(', ')}`);
  }
}

// ---- Opaque surfaces --------------------------------------------------------

// A menu with data-surface="solid" or "tint", or for a reader who asked the
// system for less transparency (since 1.50.0): --gl-surface-3 without glass,
// a row under the pointer in --gl-surface-2. Its red read 3.7:1 in the dark
// theme, in a tone made for a darker ground.
if (solid) {
  const lightSolid = tokensOf(/\[data-surface="?solid"?\](?:\[data-theme="?light"?\]| \[data-theme="?light"?\])[^{}]*\{/g) ?? {};
  for (const [theme, own] of [['dark', solid], ['light', { ...solid, ...lightSolid }]]) {
    const tokens = { ...THEMES[theme], ...own };
    const get = (name) => colour(resolve(tokens[name], tokens));
    const grounds = [get('--gl-surface-3'), get('--gl-surface-2')];
    const lowest = Object.entries({ text: '--gl-color-text', 'muted text': '--gl-color-text-muted-on-float', red: '--gl-color-error-on-float', green: '--gl-color-success-on-float' }).map(([what, token]) => {
      const value = Math.min(...grounds.map((ground) => contrast(get(token), ground)));
      if (value < TEXT) problems.push(`${theme}, opaque menu: ${what} reads ${at(value, 2)}:1, less than ${TEXT}:1`);
      return `${what} ${at(value)}:1`;
    });
    console.log(`   ${theme}, opaque menu: ${lowest.join(', ')}`);
  }
}

for (const part of RESTS) {
  const own = rules.filter((rule) => rule.names.includes(part));
  const filter = own.map((rule) => last(rule.body, 'backdrop-filter')).filter(Boolean).at(-1);
  const ground = own.map((rule) => last(rule.body, 'background')).filter(Boolean).at(-1);
  if (!filter || !/blur\(/.test(filter) || !/var\(--gl-pane-dim/.test(filter)) problems.push(`${part}: its backdrop-filter does not take --gl-pane-dim`);
  if (!/var\(--gl-in-glass-shadow,.*var\(--gl-pane-edge/.test(declared([part], 'box-shadow') ?? '')) problems.push(`${part}: its box-shadow does not take --gl-pane-edge, within --gl-in-glass-shadow`);
  if (!ground || !/var\(--gl-(surface-\d|card-glow-top)/.test(ground) || /#|rgba?\(/.test(ground)) problems.push(`${part}: its background is not white glass alone – a ground of its own covers the page up`);
}

for (const part of WELLS) {
  if (!/var\(--gl-ctx-badge-bg\b/.test(declared([part], 'background') ?? '')) problems.push(`${part}: its background does not take --gl-ctx-badge-bg – on a card it is white on white, and what stands on it is lost`);
}
if (![...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].some(([, selectors, body]) => /tr\.is-selected\s*>\s*\*?::after/.test(selectors) && /var\(--gl-selected-bg\b/.test(body))) problems.push('.glass-table: a chosen row does not take --gl-selected-bg, the glass of the chosen row of a list');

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
      if (/--gl-(float-(ground|base|dim|dim-deep|sheen|sheen-deep)|pane-(dim|dim-deep|edge)|nested-(white|shade|dim|shadow))\s*:/.test(line)) problems.push(`${path}:${i + 1} – sets a value of the glass; that is the page's to do, or GlassKit's`);
    }
  }
}

if (problems.length) {
  console.error(`\n❌ ${FILE}: ${problems.length} problem${problems.length === 1 ? '' : 's'} with the glass\n   ${[...new Set(problems)].join('\n   ')}\n`);
  process.exit(1);
}
console.log(`✅ ${FILE}: the glass shows, stands out, and what is written on it reads`);
