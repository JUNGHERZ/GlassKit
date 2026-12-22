// ============================================================
// GlassKit – Build Script: glasskit-styles.js
//
// Reads the minified CSS and embeds it into a JS module
// that exports a ready-to-use CSSStyleSheet (Constructable Stylesheet)
// for use in Shadow DOM / Web Components.
//
// The CSS is additionally emitted split in two:
//
//   tokensCss      – the blocks that declare --gl-*: the two [data-theme]
//                    blocks, the [data-density=compact] preset, the blocks of
//                    the [data-surface] presets and the one that applies the
//                    solid preset under prefers-reduced-transparency
//   componentsCss  – everything else
//
// Why: a shadow root that adopts the *whole* sheet re-declares every token
// on its own theme wrapper, and a matching rule always beats an inherited
// value. Document-level branding then cannot reach into the shadow root.
// Consumers that adopt only componentsCss keep inheritance intact and put
// tokensCss on the document instead. glassSheet/css stay unchanged for
// anyone already using them.
//
// Usage:  node build-styles-js.mjs
// ============================================================

import { readFileSync, writeFileSync } from 'fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf-8'));
// The minifier ends glasskit.min.css with a sourceMappingURL comment. It
// means something only in a file that is served next to its map; in a
// constructed stylesheet there is no URL to resolve it against, and the
// comment travelled into every GlassKit Elements bundle. Cut it off.
const css = readFileSync('glasskit.min.css', 'utf-8').replace(/\/\*# sourceMappingURL=.*?\*\/\s*$/, '');

// ---- Split off the token blocks -------------------------------------------
// Each selector appears exactly once in the minified output. The light block
// is matched with its brace attached so the `[data-theme=light] .glass-*`
// component rules are not mistaken for it; the density preset the same way.
// The preset belongs with the tokens: in componentsCss it would re-declare
// the density tokens inside every shadow root that carries the attribute,
// and a project's own density values would stop arriving there. The same
// holds for the surface presets, solid (1.24.0) and tint (1.25.0). Their
// blocks are written as the minifier orders the selector lists; should that
// order change, the lookup fails below instead of splitting wrong. The tint
// preset's panel rule (1e) is a component rule and stays in componentsCss:
// it has to match inside the shadow roots. The block for
// prefers-reduced-transparency (1.45.0) is one at-rule with the solid tokens
// of both themes.
const SOLID_DARK = '[data-surface=solid],[data-surface=solid] [data-theme=dark],[data-surface=tint],[data-surface=tint] [data-theme=dark]{';
const SOLID_LIGHT = '[data-surface=solid] [data-theme=light],[data-surface=solid][data-theme=light],[data-surface=tint] [data-theme=light],[data-surface=tint][data-theme=light],[data-theme=light] [data-surface=solid],[data-theme=light] [data-surface=tint]{';
const REDUCED = '@media (prefers-reduced-transparency:reduce){';
const TOKEN_BLOCK_STARTS = [
  ':root,[data-theme=dark]{',
  '[data-theme=light]{',
  '[data-density=compact]{',
  SOLID_DARK,
  SOLID_LIGHT,
  ':root[data-surface=tint],[data-surface=tint] [data-theme],[data-surface=tint][data-theme],[data-theme] [data-surface=tint]{',
  REDUCED,
];

/** Returns [start, end) of the rule block beginning at `open`. */
function blockRange(source, open) {
  let depth = 0;
  for (let i = open; i < source.length; i++) {
    if (source[i] === '{') depth++;
    else if (source[i] === '}') {
      depth--;
      if (depth === 0) return [open, i + 1];
    }
  }
  throw new Error('Unbalanced braces while splitting glasskit.min.css');
}

const ranges = TOKEN_BLOCK_STARTS.map(sel => {
  const at = css.indexOf(sel);
  if (at === -1) throw new Error(`Token block not found: ${sel}`);
  if (css.indexOf(sel, at + 1) !== -1) throw new Error(`Token block is not unique: ${sel}`);
  return blockRange(css, at);
});
ranges.sort((a, b) => a[0] - b[0]);

// ---- Reduced transparency = the solid preset --------------------------------
// The block for prefers-reduced-transparency repeats the declarations of the
// two solid blocks, !important: CSS has no way to say "this rule, or that
// media feature". Compare them, so that a change to one cannot miss the other.
/** The declarations of the rule whose braces open at or after `from`. */
function declarations(from) {
  const [open, end] = blockRange(css, css.indexOf('{', from));
  return css.slice(open + 1, end - 1).split(';').map(d => d.replace(/!important$/, ''));
}
{
  const reduced = css.indexOf(REDUCED) + REDUCED.length;
  const [, darkEnd] = blockRange(css, css.indexOf('{', reduced));
  const pairs = [
    ['dark', declarations(css.indexOf(SOLID_DARK)).concat('--gl-blur-overlay:0px'), declarations(reduced)],
    ['light', declarations(css.indexOf(SOLID_LIGHT)), declarations(darkEnd)],
  ];
  for (const [theme, solid, less] of pairs) {
    const off = [...solid.filter(d => !less.includes(d)), ...less.filter(d => !solid.includes(d))];
    if (off.length) {
      throw new Error(`prefers-reduced-transparency differs from the solid preset (${theme}): ${off.join('; ')}`);
    }
  }
}

const tokensCss = ranges.map(([s, e]) => css.slice(s, e)).join('');
let componentsCss = '';
let cursor = 0;
for (const [s, e] of ranges) {
  componentsCss += css.slice(cursor, s);
  cursor = e;
}
componentsCss += css.slice(cursor);

// ---- Guard rails ----------------------------------------------------------
// A silently wrong split would ship components without styling or tokens that
// cannot be branded, so fail the build instead.
const checks = [
  [tokensCss.includes('--gl-color-primary:'), 'tokensCss is missing --gl-color-primary'],
  [tokensCss.includes('--gl-state-scrim:'), 'tokensCss is missing --gl-state-scrim'],
  [tokensCss.includes('--gl-control-height:40px'), 'tokensCss is missing the compact density preset'],
  [tokensCss.includes('--gl-blur:0'), 'tokensCss is missing the solid surface preset'],
  [tokensCss.includes(':root[data-surface=tint]'), 'tokensCss is missing the tint surface preset'],
  [tokensCss.includes(REDUCED), 'tokensCss is missing the block for reduced transparency'],
  [componentsCss.includes('[data-surface=tint] :is(.glass-modal'), 'componentsCss is missing the tint panel rule'],
  [!componentsCss.includes('--gl-color-primary:'), 'componentsCss still declares tokens'],
  [!componentsCss.includes('--gl-control-height:'), 'componentsCss still declares density tokens'],
  [!componentsCss.includes('--gl-blur:'), 'componentsCss still declares surface tokens'],
  [!css.includes('sourceMappingURL'), 'the embedded CSS still names a source map'],
  [componentsCss.includes('.glass-btn--primary'), 'componentsCss is missing component rules'],
  [componentsCss.includes('.glass-theme-toggle'), 'componentsCss lost the theme-toggle rules'],
  [tokensCss.length + componentsCss.length === css.length, 'split lost or duplicated bytes'],
];
for (const [ok, message] of checks) {
  if (!ok) throw new Error(`Split check failed: ${message}`);
}

// The token blocks sit next to each other, so the full sheet is exactly
// head + tokens + tail. Emitting the parts and re-joining them at runtime keeps
// the module from carrying the CSS twice.
const head = css.slice(0, ranges[0][0]);
const tail = css.slice(ranges[ranges.length - 1][1]);
if (head + tokensCss + tail !== css) {
  throw new Error('Token blocks are not contiguous – cannot reconstruct css');
}

const output = [
  `// GlassKit v${pkg.version} – Constructable Stylesheet`,
  '// Auto-generated by build-styles-js.mjs – do not edit manually.',
  '',
  '// The [data-theme], [data-density] and [data-surface] blocks that declare --gl-*,',
  '// the solid surfaces under prefers-reduced-transparency among them …',
  `const tokensCss = ${JSON.stringify(tokensCss)};`,
  '',
  '// … and everything else, in two pieces around where they were.',
  `const componentsHead = ${JSON.stringify(head)};`,
  `const componentsTail = ${JSON.stringify(tail)};`,
  '',
  'const componentsCss = componentsHead + componentsTail;',
  'const css = componentsHead + tokensCss + componentsTail;',
  '',
  'const glassSheet = new CSSStyleSheet();',
  'glassSheet.replaceSync(css);',
  '',
  'const tokensSheet = new CSSStyleSheet();',
  'tokensSheet.replaceSync(tokensCss);',
  '',
  'const componentsSheet = new CSSStyleSheet();',
  'componentsSheet.replaceSync(componentsCss);',
  '',
  'export { glassSheet, css, tokensSheet, tokensCss, componentsSheet, componentsCss };',
  '',
].join('\n');

writeFileSync('glasskit-styles.js', output);

const kb = n => (Buffer.byteLength(n) / 1024).toFixed(1);
console.log(
  `✅ glasskit-styles.js generated (v${pkg.version}, ${kb(output)} KB` +
  ` – tokens ${kb(tokensCss)} KB, components ${kb(componentsCss)} KB)`
);
