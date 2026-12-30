<p align="center">
  <img src="https://img.shields.io/badge/version-1.52.1-orange?style=flat-square" alt="Version">
  <img src="https://img.shields.io/badge/CSS-only-blue?style=flat-square" alt="CSS only">
  <img src="https://img.shields.io/badge/components-46-green?style=flat-square" alt="Components">
  <img src="https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square" alt="License">
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/changelog-v1.52.1-f5a623?style=flat-square" alt="Changelog"></a>
  <a href="https://www.npmjs.com/package/@jungherz-de/glasskit"><img src="https://img.shields.io/npm/v/@jungherz-de/glasskit?style=flat-square&color=cb3837&label=npm" alt="npm"></a>
  <a href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit/"><img src="https://img.shields.io/badge/CDN-jsDelivr-blue?style=flat-square" alt="jsDelivr"></a>
</p>

<h1 align="center">🧊 GlassKit</h1>

<p align="center">
  <a href="https://glasskit.jungherz.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/JUNGHERZ/GlassKit/main/site/readme-dark.jpg">
      <img src="https://raw.githubusercontent.com/JUNGHERZ/GlassKit/main/site/readme-light.jpg" alt="A card of glass taken apart into its layers: the page, blur, contrast, background, border and text" width="860">
    </picture>
  </a>
</p>

<p align="center">
  <strong>A modern glassmorphism CSS component library.</strong><br>
  46 Components · Dark & Light Mode · No Dependencies · Design Tokens
</p>

<p align="center">
  <a href="#-installation">Installation</a> ·
  <a href="#-quick-start">Quick Start</a> ·
  <a href="#-components">Components</a> ·
  <a href="#-theming">Theming</a> ·
  <a href="#-web-components--shadow-dom">Web Components</a> ·
  <a href="#-documentation">Docs</a> ·
  <a href="CHANGELOG.md">Changelog</a> ·
  <a href="#-license">License</a>
</p>

<p align="center">
  <sub>Part of the GlassKit family:
  <a href="https://glasskit-elements.jungherz.com">GlassKit Elements</a> (web components for app UIs) ·
  <a href="https://glasskit-web.jungherz.com">GlassKit Web</a> (Astro website template)</sub>
</p>

---

## ✨ What is GlassKit?

GlassKit is a complete **CSS component library** with glassmorphism aesthetics – inspired by **iOS 26 Liquid Glass** and visionOS. Apple fundamentally redefined glass design with iOS 26: deeper blur effects, luminous borders, and dynamic light reflections on surfaces. GlassKit brings exactly this look to the web – for apps and UIs that feel modern and native.

**One CSS file. No build tools. No dependencies.**

GlassKit is the **CSS foundation** of a three-layer family: [GlassKit Elements](https://glasskit-elements.jungherz.com) builds web components for application UIs on top of it, and [GlassKit Web](https://glasskit-web.jungherz.com) is the official Astro template for complete websites – three layers, one design language.

<br>

### Why GlassKit?

- 🎨 **Pure CSS** – no JavaScript framework required
- 🌗 **Dark & Light Mode** – toggle with a single attribute
- 🎛️ **Design Tokens** – all values controlled via CSS Custom Properties
- 📱 **Mobile-first** – optimized for touch devices and `safe-area-inset`
- 🔌 **Framework-agnostic** – works with React, Vue, Svelte, plain HTML, or any other stack
- 🧩 **Shadow DOM ready** – Constructable Stylesheet for Web Components included
- 💧 **Fluid selection** – an optional drop of glass that glides between the items of a tab bar or a segmented control (since 1.27.0)
- 🎬 **Views that move** – a website glides from page to page with two lines and no script; in an application a row grows into what it opens, a sidebar folds, a theme blends (since 1.52.0)
- 🧭 **Navigation at every edge** – one tab bar as bottom bar, top bar, sidebar or icon rail, or docked at a side where the thumb rests on a phone held open (since 1.32.0)
- 🪶 **Lightweight** – 507 KB raw / 294 KB minified / 41 KB gzipped, no external dependencies
- 🎯 **BEM-like naming convention** – `glass-*` prefix, no conflicts with existing CSS
- 🤖 **AI-ready** – ships with [`SKILL.md`](SKILL.md), a structured reference for LLMs & AI copilots

---

## 📥 Installation

GlassKit can be included in several ways – choose the one that best fits your project:

### CDN (recommended for quick start)

No download, no build tool – just include and go:

```html
<!-- jsDelivr – Minified -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.min.css">

<!-- jsDelivr – Unminified (for reading/debugging) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit.css">

<!-- unpkg – Alternative -->
<link rel="stylesheet" href="https://unpkg.com/@jungherz-de/glasskit@1.52/glasskit.min.css">
```

> **Tip:** Replace `@1.52` with `@latest` for the newest version – or pin to a specific version for maximum stability.

The [droplet](#-droplet-a-fluid-selection) takes one optional module next to the stylesheet:

```html
<script type="module">
  import { attachDroplets } from 'https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit@1.52/glasskit-droplet.js';
  attachDroplets();
</script>
```

### npm / yarn / pnpm

For projects with a build pipeline:

```bash
# npm
npm install @jungherz-de/glasskit

# yarn
yarn add @jungherz-de/glasskit

# pnpm
pnpm add @jungherz-de/glasskit
```

Then import in your CSS or build tool:

```css
/* In your CSS file */
@import '@jungherz-de/glasskit/glasskit.css';
```

```js
// Or in JS (Webpack, Vite, etc.)
import '@jungherz-de/glasskit/glasskit.css';
```

### Direct Download

Download the files directly from the [GitHub Release](https://github.com/JUNGHERZ/GlassKit/releases/latest):

```html
<!-- Include locally -->
<link rel="stylesheet" href="glasskit.min.css">

<!-- Optional: custom theme -->
<link rel="stylesheet" href="theme-override.css">
```

---

## 🚀 Quick Start

### 1. Set the theme

```html
<!-- Dark Mode (default) -->
<html data-theme="dark">

<!-- Light Mode -->
<html data-theme="light">
```

### 2. Start building

```html
<div class="glass-bg">

  <nav class="glass-nav">
    <button class="glass-pill">
      <svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
    </button>
  </nav>

  <h1 class="glass-title">Hello World</h1>

  <div class="glass-card glass-card--glow">
    <p class="glass-card__text">This is GlassKit.</p>
  </div>

  <button class="glass-btn glass-btn--primary">
    Get Started
  </button>

</div>
```

### 3. Put it on the home screen

An application that people put on the home screen of a phone or a tablet takes these lines in its head:

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="app.webmanifest">   <!-- with "display": "standalone" -->
```

The page then reaches from edge to edge. An app shell of `height: 100dvh` or `100%`, or `.glass-bg` alone, fills the screen (since 1.52.1), and what is fixed or opens at an edge keeps clear of the status bar and the home indicator by itself. The header is yours: `padding-top: calc(env(safe-area-inset-top) + 12px)` keeps it below the status bar and out of the blur that iOS 27 lays under it.

---

## 📦 Components

### Navigation & Layout

| Component | Class | Description |
|---|---|---|
| **Background** | `.glass-bg` | Aurora gradient with light effects |
| **Nav Bar** | `.glass-nav` | Transparent navigation |
| **Pill Button** | `.glass-pill` | Round glass icon button (46×46, `--gl-pill-size`) |
| **Tab Bar** | `.glass-tab-bar` | Fixed bottom navigation; any icon — SVG, icon font, image — follows its states. The same bar as a sidebar (`--vertical`), fixed to a side edge (`--start` / `--end`), an icon rail (`--rail`, with `--labels` the label under the icon) or a top bar (`--top`); places before and after the items (`__leading`, `__trailing`) |
| **Tab Bar – Floating** | `.glass-tab-bar--floating` + `.glass-tab-bar-dock` | Pill-shaped Liquid-Glass tab bar with optional `.glass-tab-bar__accessory` capsule, upright at a side with `.glass-tab-bar-dock--vertical`, a rail of its own glass with `--vertical --rail` (fixed at a side with `--start` / `--end`); `--droplet` for a gliding selection |
| **Breadcrumbs** | `.glass-breadcrumbs` | The path through nested levels: CSS separators, a "…" for folded levels, crumbs as drop targets |
| **Pager** | `.glass-pager` | The foot of a long list or table: the range, a jump to a page, the page size, previous, page numbers with an ellipsis, next; the current page on a fill white reads 4.5:1 on; narrow, the range and the arrows only |
| **Accordion** | `.glass-accordion` | Collapsible content sections |
| **Divider** | `.glass-divider` | Fading separator line |
| **Split surface** | `.glass-split` | Three panes of glass side by side for wide tools — a rail, the work area, the details — that give way by the surface's own width: the rail into a button with a popover, the details into a sheet at the end or from below (since 1.44.0) |

### Content

| Component | Class | Description |
|---|---|---|
| **Title** | `.glass-title` | Page title with text shadow |
| **Card** | `.glass-card` | Glass container for content; the controls on it take values that read on glass, deeper ones on glass on glass (`--nested`) |
| **Card (Glow)** | `.glass-card--glow` | Card with light-to-milky gradient |
| **Badge** | `.glass-badge` | Tags, labels & filter chips; `--md` for 36px choice chips with a 44px tap target; `--tone` for a colour of the page's own |
| **Avatar** | `.glass-avatar` | Glass circle (sm/md/lg) |
| **Status** | `.glass-status` | Notice card with icon; tones info, success, warning and error, a small one-line hint with an action |
| **List** | `.glass-list` | iOS-style grouped settings list with auto dividers; a section header that folds its list and counts its rows; rows as separate cards, rows that stack their trailing content |
| **Tree** | `.glass-tree` | Levels that open and close: twisty, icon, label and a trailing slot per row; children loading or failed to load; a flash for a changed item |
| **Sorting** | `.is-sort-*` + `.glass-sort__ghost` | The states of a drag that reorders a list, a tree or tiles: source, drop line (upright between tiles), inside, refused, a grip |
| **Swipe** | `.glass-swipe` | A row that uncovers an action when it is swiped: a field beside it, tinted glass on the way and the tone's full colour once letting go does it; the gesture is GlassKit Elements' |
| **Skeleton** | `.glass-skeleton` | Shimmer lines while content loads, in a share of the text colour; a block for a picture |
| **Table** | `.glass-table` | Plain `<table>` on glass — hairline rows, tabular numbers; sort buttons with ranks for several keys, an action beside a header, a sticky header and foot, a fixed first column, a row action column, rows to choose, an empty row, cards for narrow places |
| **Figures** | `.glass-distribution`, `.glass-meter`, `.glass-columns` | Small marks for what a column of records adds up to: a bar split into parts, one share, a column per period; a detail list and a scale; a categorical palette, 3:1 in a well of their own on any glass; the figure beside them in `.glass-figure-line` |
| **Month** | `.glass-month` | A month of records: a few items per day with a dot in their tone, "+2" for the rest, today in a pill, the neighbouring months dimmed; a week, a list for narrow places |
| **Prose** | `.glass-prose` | Rendered Markdown / running text with one class |
| **Code block** | `.glass-code` | Text to read and copy in the fixed-width font, in a well, with a caption and a copy button; scrolls sideways or wraps, a height that scrolls with a fade; one value on a row (`--inline`) |
| **Segmented** | `.glass-segmented` | Small exclusive choice as one control, with tone dots, icons or counts, icons alone with `--icons`; scrolls (fading where more wait), wraps or folds into a last option when crowded; an inherited value; `--sm` for toolbars; `--droplet` for a gliding selection |
| **Steps** | `.glass-steps` | Progress through a short flow; container-query aware |
| **Sheet** | `.glass-sheet` | Bottom sheet — the mobile sibling of the modal; at a side, modeless, inside a pane; head and actions stay in view |
| **Empty state** | `.glass-empty` | Icon, title, text and one action for empty lists |

### Actions & Feedback

| Component | Class | Description |
|---|---|---|
| **Button (Primary)** | `.glass-btn--primary` | Colored gradient – primary action |
| **Button (Secondary)** | `.glass-btn--secondary` | Milky white – secondary action |
| **Button (Tertiary)** | `.glass-btn--tertiary` | Subtle glass – tertiary action |
| **Button (Danger)** | `.glass-btn--danger` | Glass tinted in the error colour – what deletes (since 1.50.0) |
| **Button (Icon)** | `.glass-btn--icon` | Square, for an icon alone, at each size and density |
| **Modal** | `.glass-modal` | Centered dialog with blur overlay; the whole window for a picture (`--media`) |
| **Toast** | `.glass-toast` | Temporary notification, optionally with one action and a close button |
| **Popover** | `.glass-popover` | Anchored dropdown / menu with fade & scale animation; in the top layer with the `popover` attribute |
| **Tooltip** | `.glass-tooltip` | A short name or hint for a control, on hover and focus, in the top layer |
| **Menu** | `.glass-menu` | Actions behind a button: icons, shortcuts, check marks, separators, a destructive item; columns and tinted icon tiles for a palette |

### Form Elements

| Component | Class | Description |
|---|---|---|
| **Input** | `.glass-input` | Text field with glass background; a link at the end of the label row with `.glass-input-group--label-end`; buttons of the field to show a password and copy a secret |
| **Textarea** | `.glass-textarea` | Multi-line input; actions inside, at its bottom end corner; a reference above the text |
| **Select** | `.glass-select` | Dropdown with custom chevron |
| **Search** | `.glass-search` | Input with search icon |
| **Toggle** | `.glass-toggle` | iOS-style switch |
| **Checkbox** | `.glass-checkbox` | Animated checkmark; a dash for mixed; inherited and denied for a matrix of rights; a plate on a picture |
| **Radio** | `.glass-radio` | Animated dot; a plate on a picture |
| **Range Slider** | `.glass-range` | Slider with gradient thumb |
| **Progress Bar** | `.glass-progress` | Progress bar with shimmer; warning and neutral tones, a tinted track, a run without a figure |
| **Date strip** | `.glass-date-strip` | Scrolling row of day chips with tone dots |
| **Calendar** | `.glass-calendar` | One month of day buttons, up to three dots each; a span of days and preset chips |
| **Image picker** | `.glass-image-picker` | Preview plate, label, hint and actions for choosing one image; a frame while a file is dragged over it |
| **Drop zone** | `.glass-dropzone` | A large place to drop a file or choose one; lit while a file is over it, states for a wrong file, one being read and one taken |
| **Chip field** | `.glass-chip-field` | Chosen values as chips in a field, with a text input after them: link chips for records, toned pills of a choice; "+n" for what does not fit on one line, a list of suggestions on the menu's glass |

**Busy controls (since 1.49.0).** A control that saves by itself, a switch in the settings, takes `aria-busy="true"` until the answer is there, and `aria-disabled="true"` with it, as a button does since 1.47.0. A small ring turns in the part that shows the value: in the thumb of a toggle and a slider, around the tick or the dot, in place of the select's chevron, on the chosen option of a segmented control. The control keeps its colours, its place and the focus, which the browser takes from a `disabled` one for good. [How a page holds the press back](https://glasskit.jungherz.com/docs.html#busy-controls), or `busy` in [GlassKit Elements](https://glasskit-elements.jungherz.com).

---

## 💧 Droplet: a fluid selection

Since **1.27.0** the tab bar and the segmented control can make their selection fluid, as iOS 26 does. Add `--droplet` and the chosen item sits on a drop of glass that floats a little above the row. A tap sends it to the new item like water on a pane: the leading edge goes first, the trailing one follows, it runs flatter on the way and settles with a small wobble, and what it passes grows or lights up as under a lens. A finger can drag it along the row; let go, and the item below it is chosen. In a segmented row that scrolls, a swipe still scrolls: only the drop itself is dragged, and the row scrolls along at its edges.

```html
<nav class="glass-tab-bar glass-tab-bar--floating glass-tab-bar--droplet">…</nav>
<div class="glass-segmented glass-segmented--droplet" role="group">…</div>

<script type="module">
  import { attachDroplets } from '@jungherz-de/glasskit/glasskit-droplet.js';
  attachDroplets();   // every --droplet row in the page; attachDroplet(row) for one
</script>
```

The stylesheet draws the drop; `glasskit-droplet.js` is an optional module in the package, without dependencies, about 6 KB minified. It follows `.is-active` and `aria-pressed="true"`, which the page keeps setting its own way, and clicks the item a drag ends on, so the page's own click handler makes the choice. Where the script does not run, the row keeps its usual look. `data-surface="solid"` and `"tint"` make the drop opaque, and with `prefers-reduced-motion` it moves without travelling. Since 1.28.0 a transform on an ancestor — a zoom on start, a popover that opens from `scale(0.96)` — no longer moves the drop beside its item, and since 1.47.0 the drop stays on its item when the row changes its order: it stood at the old place until the next choice.

**Already on GlassKit?** This is the upgrade to take: one class per row and one import, the markup stays. In GlassKit Elements it is an attribute: `<glk-tab-bar floating droplet>`, `<glk-segmented droplet>`.

The tab bar's active item can also stand on a capsule of its own, without the drop (since 1.27.0): `--gl-tab-bar-active-bg` and `--gl-tab-bar-active-shadow` draw it, `--gl-tab-bar-spotlight-opacity: 0` turns the spotlight off, `--gl-tab-bar-active-glow: none` the glow on the icon. Where they are set, the drop takes the same surface; unset, the drop and the active row of a sidebar lie on smoked glass with a rim in the dark theme (`--gl-selected-bg`, `--gl-selected-shadow`, since 1.45.0), as the chosen row of a list and a tree does. `var(--gl-tab-bar-selected-bg)` is a capsule that carries an accent label in both themes; a light tint does not, on the dimmed glass. The chosen segmented option has the same hooks since 1.28.0: `--gl-segmented-active-bg`, `--gl-segmented-active-shadow` and `--gl-segmented-active-color`, for the option and its drop alike.

**Glass over any content (since 1.46.0).** A tab bar, a menu and a toast always have the page's content under them, a white document or a dark photo. GlassKit is glass, so that content shines through, blurred and in its own colours, and what stands on the glass reads because the glass dims what lies under it, never because something covers it up. `--gl-float-dim` is that dimming, three filters behind the blur, as in Apple's Liquid Glass: over a white document, a black page and strong colours, text reads 4.5:1 or more and icons 3:1 or more in both themes, and in the dark theme 62 % of the page's colour come through. Text and icons in your accent, the active tab first of all, keep that colour; GlassKit's own orange reads 1.8 to 2.6:1 in the light theme. `--gl-float-ground` puts a ground of your own under the glass, `--gl-tab-bar-ground` under the bar alone. The glass has to see the page: an ancestor with a filter, a mask, an opacity below 1 or a `backdrop-filter` of its own cuts it off, so fade a menu itself, not a wrapper around it, or open it in the top layer.

**Icons of any kind (since 1.28.0).** Tab bar, accessory and segmented control colour their icon box, and an SVG strokes in `currentColor`: an icon font such as Material Icons, an `<img>` mask or a custom element in `.glass-tab-bar__icon` or `.glass-segmented__icon` follows every state, the lens of the drop and the drag. `.glass-segmented--icons` makes a row of icons alone, a light / dark / auto switch for instance.

**Timing and direction (since 1.32.0).** The drop's motion is tokens, unset today's values and read by the stylesheet and the module alike: `--gl-droplet-duration` and `-easing` for the leading edge, `-trail-duration`, `-trail-delay` and `-trail-easing` for the trailing one, `-lift` (`0.86`; `1` runs it without squashing) and `-lift-duration`, `-settle-duration` and `-settle-easing` for the spring back, `-lens-duration` and `-lens-easing` for the item below the drop. A product whose UI motion stays within about 240ms ease-out:

```css
:root {
  --gl-droplet-duration: 240ms;       --gl-droplet-easing: ease-out;
  --gl-droplet-trail-duration: 240ms; --gl-droplet-trail-delay: 0ms; --gl-droplet-trail-easing: ease-out;
  --gl-droplet-lift: 1;               --gl-droplet-lift-duration: 0ms; --gl-droplet-settle-duration: 0ms;
  --gl-droplet-lens-duration: 240ms;  --gl-droplet-lens-easing: ease-out;
}
```

Every edge then stops after about 250ms. Keep `--gl-droplet-lift-duration: 0ms` in it: without it the lift's deeper shadow still fades back until about 600ms.

In a column — a sidebar, see below — the drop runs along y: the module takes the axis from the row's `flex-direction` or `aria-orientation="vertical"`, and a finger drags it up and down.

---

## 🎬 Views that move

What happens between two views has a look of its own (since 1.52.0). A website needs one line of CSS and one class, and every link glides, from page to page and without a script:

```html
<style>@view-transition { navigation: auto; }</style>

<main class="glass-bg glass-view">…</main>
```

Within one page put `document.startViewTransition(() => …)` around the change; only the box with the class moves, the rest stands still and takes clicks.

In an application let every change of view move: another area, a detail and the way back, a sidebar that folds, another theme. [`transition()`](https://glasskit-elements.jungherz.com/docs.html#motion) of GlassKit Elements does each in one line, for plain HTML with these classes as well, and keeps the glass on the page while it moves. We recommend it together with [Hybrids](https://hybrids.js.org).

```js
import { transition } from '@jungherz-de/glasskit-elements/transition.js';

transition('open', () => showMail(id), { area, card: row, then: () => area });
```

Without View Transitions (before Chrome 111, Safari 18 and Firefox 144; from page to page Chrome 126 and Safari 18.2) and with less motion asked for, the views change at once. The classes, names and tokens are in the [docs](https://glasskit.jungherz.com/docs.html#views).

---

## 🧭 One navigation, every edge

Since **1.32.0** the tab bar is not bound to the bottom edge. The items stay the same — icon, label, badge, the active item, the drop — and modifiers on the bar choose the layout, so a page switches between them without rendering the items again:

```html
<nav class="glass-tab-bar glass-tab-bar--vertical" aria-label="Main">…</nav>                      <!-- sidebar in a grid column -->
<nav class="glass-tab-bar glass-tab-bar--vertical glass-tab-bar--end" aria-label="Main">…</nav>   <!-- fixed to the end edge -->
<nav class="glass-tab-bar glass-tab-bar--vertical glass-tab-bar--rail" aria-label="Main">…</nav>  <!-- icons alone -->
<nav class="glass-tab-bar glass-tab-bar--top" aria-label="Main">…</nav>                           <!-- top of a page -->

<div class="glass-tab-bar-dock glass-tab-bar-dock--vertical glass-tab-bar-dock--start">           <!-- floating, upright -->
  <nav class="glass-tab-bar glass-tab-bar--floating glass-tab-bar--vertical glass-tab-bar--droplet">…</nav>
  <button class="glass-tab-bar__accessory glass-tab-bar__accessory--accent" aria-label="Compose">…</button>
</div>
```

`--vertical` is a column as high as its container, the icon before the label, the badge at the row's end — a long label ends `--gl-tab-bar-badge-room` (32px) before it. `--start` and `--end` fix it to that edge of the viewport, clear of the edge's safe area — where the thumb rests when a phone is held open, or a foldable has moved its own controls to a side; start and end follow the writing direction. `--rail` shows the icons alone, `--gl-tab-bar-rail-width` (72px) wide, the labels hidden from view but still the items' names. `--top` lays the bar out for a sticky header, with the icon beside the label from 640px, clear of the badge. Every bar shows a focus ring for the keyboard now, the active item under the drop too, and an item may be a link. In GlassKit Elements: `<glk-tab-bar orientation="vertical" dock="end" rail>`, `placement="top"`.

Since **1.33.0** a rail can name its items and stand as a pane of its own glass. `--labels` next to `--rail` keeps the label under the icon; with `--floating` the rail is a pane of its own glass, as high as its container with the corners of a card, and with `--start` or `--end` as well it stands at that edge, full height less `--gl-tab-bar-floating-inset` (16px) at both ends and that far from the edge, clear of the safe areas. `__leading` and `__trailing` hold a mark, the accessory (`__accessory-item`, its name under it) and a foot such as the account inside the bar:

```html
<nav class="glass-tab-bar glass-tab-bar--floating glass-tab-bar--vertical glass-tab-bar--start
            glass-tab-bar--rail glass-tab-bar--labels glass-tab-bar--droplet"
     aria-label="Main" style="--gl-tab-bar-rail-width: 96px">
  <div class="glass-tab-bar__leading">
    <img src="mark.svg" alt="" width="40" height="40">
    <div class="glass-tab-bar__accessory-item">
      <button class="glass-tab-bar__accessory glass-tab-bar__accessory--accent" aria-label="Assistant">…</button>
      <span class="glass-tab-bar__accessory-label" aria-hidden="true">Assistant</span>
    </div>
  </div>
  <a class="glass-tab-bar__item is-active" href="/">…</a>
  <div class="glass-tab-bar__trailing">…</div>
</nav>
```

Three tokens shape the items without touching global ones: `--gl-tab-bar-icon-size` (24px), `--gl-tab-bar-item-radius` (the drop and the floating items, a capsule unless set; 16px in a rail with labels) and `--gl-tab-bar-active-weight` — a compact top bar like a segmented control takes 18px, 12px and semibold. The items transition only colour, surface, shadow, opacity and the press, so a bar that changes its layout takes its new size at once.

On a phone (since 1.44.2) the floating dock is as wide as the window and centres the bar, clear of the edges and of the safe areas at the sides; a bar wider than that overflows both sides alike, and `--gl-tab-bar-item-padding-x: var(--gl-space-xs)` narrows its items to fit (five long German labels: 334px, a 360px phone). Over a bottom safe area what that holds decides (since 1.46.1): one of up to 34px holds a line at most, an iPhone's home indicator or the handle of Android's gestures, and the bar reaches into it, 21px above an iPhone's edge in portrait and 20px in landscape, as the bars of iOS 26 stand (since 1.46.0); a taller one holds buttons, the three of Android with 48px, and the bar rests on top. `--gl-tab-bar-floating-sink` sets how far it reaches into the first kind instead, and `.glass-bg--has-tab-bar-floating` keeps the same room under the page. The bar at the window's edge grows over such buttons until icon and label are clear of them, and `.glass-bg--has-tab-bar` with it.

---

## 🌗 Theming

### Dark / Light Mode

GlassKit supports two themes out of the box. Toggle via the `data-theme` attribute:

```js
// Toggle
function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute('data-theme');
  html.setAttribute('data-theme', current === 'dark' ? 'light' : 'dark');
}
```

There's also a ready-made **Theme Toggle component**, a round button that shows the moon in the dark theme and the sun in the light one:

```html
<button class="glass-theme-toggle" type="button" aria-label="Theme" onclick="cycleThemeMode()">
  <svg class="icon-moon" viewBox="0 0 24 24">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
  <svg class="icon-sun" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="5"/>
    <!-- ... rays ... -->
  </svg>
  <svg class="icon-auto" viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="7"/>
    <path d="M12 1.5v1.5M12 21v1.5M4.57 4.57l1.06 1.06M18.37 18.37l1.06 1.06M1.5 12H3M21 12h1.5M4.57 19.43l1.06-1.06M18.37 5.63l1.06-1.06"/>
    <path d="M9.5 15.4 12 8.8l2.5 6.6M10.4 13.1h3.2" stroke-width="1.8"/>
  </svg>
</button>
```

**Light, dark and auto (since 1.41.0).** Auto follows the system's colour scheme. With `data-theme-mode="auto"` on `<html>` the button shows `.icon-auto`, the sun with an A, and so does every toggle of the page; `data-theme` still names the theme that is on. The script decides the theme and follows the system while the page is open. Each press moves on from auto to the theme the system does not show, then to the other one, and back to auto, so the first press always changes what one sees:

```js
// Light, dark and auto (since 1.41.0): auto follows the system, live
const system = matchMedia('(prefers-color-scheme: light)');
function setThemeMode(mode) {
  const html = document.documentElement;
  html.dataset.themeMode = mode;
  html.dataset.theme = mode === 'auto' ? (system.matches ? 'light' : 'dark') : mode;
}
// From auto to the theme the system does not show, then the other, back to auto
function cycleThemeMode() {
  const html = document.documentElement;
  const mode = html.dataset.themeMode || html.dataset.theme || 'dark';
  const other = system.matches ? 'dark' : 'light';
  const order = ['auto', other, other === 'dark' ? 'light' : 'dark'];
  setThemeMode(order[(order.indexOf(mode) + 1) % order.length]);
}
system.addEventListener('change', () => {
  if (document.documentElement.dataset.themeMode === 'auto') setThemeMode('auto');
});
```

Keep the choice in `localStorage` and set it again from a script in `<head>`, before the page is drawn. `<glk-theme-toggle>` in GlassKit Elements does all of this.

### Custom Brand Colors

Create a `theme-override.css` and load it **after** the base library:

```css
/* theme-override.css */
:root {
  --gl-color-primary:      #007AFF;
  --gl-color-primary-dark: #0055CC;
}
```

Since **1.11.0** that is the whole job. The gradient midpoint, the warm rim, the focus
ring, the glow under the primary button and the range slider thumb are all mixed from
those two — before 1.11.0 they were fixed amber, so a re-branded button came with an
orange halo and an amber focus ring. Declare the brand on `:root`: a custom property is
substituted where it is *declared*, so a brand set on a subtree does not re-derive the
tokens inherited from `:root`. Every derived token is still a plain default and loses to
a later declaration if you want to bend one.

**Primary as text (since 1.26.0).** Links in `.glass-prose`, the icon and label of the active tab, the primary modal action, accent list rows, the value of a range and the accordion draw text in `--gl-color-primary-text`, which is the primary unless you set it. A brand that darkens its primary for white button text lightens the text in the dark theme instead, and the buttons keep their colour:

```css
:root, [data-theme="dark"] {
  --gl-color-primary-text: color-mix(in srgb, var(--gl-color-primary) 18%, #ffffff);
}
/* after the dark rule: :root matches a page in the light theme too */
[data-theme="light"] {
  --gl-color-primary-text: var(--gl-color-primary);
}
```

`--gl-tab-bar-active-color` colours the icon and label of the active tab alone, for a spotlight that needs a lighter tone still; unset, they take `--gl-color-primary-text`.

**Contrast (since 1.31.0).** Muted text, card text, placeholders and icons reach WCAG AA by default in both themes — text 4.5:1, icons with a meaning 3:1, on the page and on glass, wherever they stand on `.glass-bg`. In the dark theme the accent and red as text take lighter tones for that, `--gl-color-primary-on-glass` and `--gl-color-error-on-glass` (since 1.48.0). In the light theme both keep their colour: GlassKit's light orange reads 2.43:1 as text, but a fixed mix would darken every brand alike, so a light theme that keeps the orange sets `[data-theme="light"] { --gl-color-primary-text: var(--gl-color-primary-on-surface); }` (5.8:1). Red reads 3.2 to 4.5:1 as text there, and `[data-theme="light"] { --gl-color-error-on-glass: var(--gl-color-error-on-surface); }` darkens it. White on the primary button stays part of the look; `--gl-color-on-primary: color-mix(in srgb, var(--gl-color-primary) 17%, #000)` switches it to a dark ink with 4.6:1 or more.

**Glass at rest (since 1.48.0).** A card, a list, an accordion or a field is white over a blurred page. Clear glass made that brighter than the page everywhere, and on the brightest part of the background muted text read 3.1:1 on a card of the dark theme, white 3.5:1 on a glowing one. There the glass dims what lies under it now, as the glass of menus and tab bars does: `--gl-pane-dim`, `contrast()`, `brightness()` and `saturate()` behind the blur, and `--gl-pane-dim-deep` under more white, on a glowing card, an open item of an accordion, a field with the focus, a sidebar. Three things hold at once over the whole of `.glass-bg`: text reads 4.5:1 or more, the page's colours come through at full strength, and the pane stands out from the page. Where the page is brightest, the text leaves a pane no room to be lighter than the page, and there its edge shows it: `--gl-pane-edge`, the light that the glass catches along its edge and a shade around it (since 1.48.1). Nothing dark lies under the glass, that would turn the page's colours grey. A pane on other glass, a list in a card, is a tray in it, a little darker (`--gl-nested-white`, `--gl-nested-shade`, `--gl-nested-dim`, `--gl-nested-shadow`), and a field on glass lies in a well. In the light theme the white itself is the ground for dark text, and the glass stays as it was. A pane of your own is made of the same:

```css
.my-pane {
  background: var(--gl-surface-2);   /* or --gl-surface-1 */
  backdrop-filter: blur(var(--gl-blur)) var(--gl-pane-dim, brightness(1));
  border: 1.5px solid var(--gl-border-medium);
  box-shadow: var(--gl-shadow-card), var(--gl-pane-edge, 0 0 transparent), var(--gl-inset-strong);
}
```

A page that may be bright anywhere, a photo of your own, gives its cards the glass of what floats, and text reads 5.7:1 or more over white:

```css
[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }
```

**Focus marks (since 1.40.0).** Every control shows where the keyboard is, in one solid colour, `--gl-focus-ring`: in dark mode the primary with 85 % white, in the light theme `--gl-color-primary-on-surface`. It follows the brand, and GlassKit's orange reads 3:1 or more on the page and on glass. `--gl-border-focus` and `--gl-shadow-focus` take it, and the ring is 2px wide. `.glass-btn`, `.glass-pill` and `.glass-theme-toggle` show it as an outline 2px clear of the control, `.glass-modal__action` inside the action. In forced colors, where the browser drops `box-shadow`, every part shows an outline in the text colour. A project that set `--gl-border-focus` or `--gl-shadow-focus` itself keeps its own ring until it drops them; a colour of your own goes into `--gl-focus-ring`, solid. What lies behind the glass decides how bright it gets: a darker brand can fall short where the page is brightest, so measure it there.

**Accent fills with white text (since 1.32.0).** To keep white on the primary button, the chosen day and the current step, darken the fills alone — not `--gl-color-primary`, which also draws focus rings, borders and the accent as text. `--gl-btn-primary-bg` replaces the button's background, `--gl-color-primary-fill` colours the flat fills; both are unset. On GlassKit's orange white reaches 4.5:1 from 75 % of the primary mixed with black in the light theme and from 65 % in the dark one:

```css
:root, [data-theme="dark"] { --gl-color-primary-fill: color-mix(in srgb, var(--gl-color-primary) 65%, #000); }
[data-theme="light"]       { --gl-color-primary-fill: color-mix(in srgb, var(--gl-color-primary) 75%, #000); }
:root, [data-theme="dark"], [data-theme="light"] {
  --gl-btn-primary-bg: linear-gradient(135deg, var(--gl-color-primary-fill), color-mix(in srgb, var(--gl-color-primary-dark) 80%, #000));
}
```

White reads 4.53:1 on the fill and at least that along the gradient, and on the chosen day of the date strip the weekday is now as strong as the number. The radio's dot follows `--gl-color-on-primary` now, like the checkbox tick, so the dark ink reaches it as well. Where the brand colour is set at run time, `contrast-color(var(--gl-color-primary))` behind `@supports (color: contrast-color(red))` picks black or white by itself — black on GlassKit's orange, 5.5:1 or more on every stop of the button.

The `theme-override.css` template comes with **4 example themes**:
- 🔵 Ocean Blue
- 🟢 Emerald Green
- 🌹 Rose
- 🎨 Custom (empty, ready to fill)

### Density

Admin screens, desktop layouts and narrow forms want denser controls. Set `data-density="compact"` on `<html>`, next to `data-theme`:

```html
<html data-theme="dark" data-density="compact">
```

```js
// Switch at runtime
document.documentElement.setAttribute('data-density', 'compact');
document.documentElement.removeAttribute('data-density');   // back to the default
```

Since **1.21.0** the control sizes are tokens, and the attribute swaps in a denser set. Without it every control keeps the size it has always had. Colours, type and spacing stay as they are, so nothing outside the controls moves:

| Token | Default | Compact |
|---|---|---|
| `--gl-control-height` (input, select, search) | `52px` | `40px` |
| `--gl-control-padding-x` (input, select, textarea) | unset → `var(--gl-space-md)` | `var(--gl-space-sm)` |
| `--gl-btn-height` / `-sm` / `-lg` | `56px` / `44px` / `64px` | `40px` / `32px` / `48px` |
| `--gl-textarea-min-height` | `120px` | `88px` |
| `--gl-list-item-min-height` | `56px` | `48px` |
| `--gl-list-item-padding-y` | unset → `var(--gl-space-md)` | `10px` |
| `--gl-toggle-width` × `--gl-toggle-height` | `52px` × `30px` | `44px` × `26px` |
| `--gl-toggle-thumb-size` | `22px` | `18px` |
| `--gl-check-size` (checkbox, radio) | `24px` | `20px` |
| `--gl-modal-action-height` (the least height; a longer label makes the row higher, since 1.47.0) | `52px` | `44px` |
| `--gl-pill-size` (pill, theme toggle; since 1.42.0) | unset → `46px` | `40px` |
| `--gl-segmented-padding` / `-item-padding` / `-icon-item-size` (since 1.42.0) | unset → `4px` / `8px 14px` / `34px` | `2px` / `4px 10px` / `26px` |

Every token can also be set on its own, for one density or both — the toggle's thumb and the first-line alignment of toggle, checkbox and radio follow whatever size you give:

```css
:root                    { --gl-btn-height: 48px; }   /* default density */
[data-density='compact'] { --gl-btn-height: 36px; }   /* compact only */
```

Like `data-theme`, keep `data-density` on `<html>`: an element further down that carries `data-theme="dark"` re-declares the dark block, the default sizes included.

### Solid and tint surfaces

Not every screen wants glass — admin screens, forms on a plain background, designs without it. Since **1.24.0** `data-surface="solid"` on `<html>` makes every surface opaque and turns blur and gloss off:

```html
<html data-theme="dark" data-surface="solid">
```

Each surface takes the colour the glass shows over the theme's middle background, `--gl-color-bg-mid`, so cards, fields and buttons keep their order and a re-branded background carries over. The blur (`--gl-blur*`), the inner shine (`--gl-inset-*`) and the gloss (`--gl-gloss-card`, `--gl-gloss-modal`, `--gl-gloss-progress`, `--gl-range-thumb-border`) are off. Borders, drop shadows, the tints of badges and chips and the dimming overlay stay as they are. A theme scope further down the page — an element with its own `data-theme` — stays solid, and the preset is tokens only, so a project tunes it like a theme:

```css
[data-surface='solid'] { --gl-surface-2: #17313d; }   /* a darker card surface in dark mode */
```

GlassKit Elements carries the attribute into its shadow roots, as it does with `data-theme`.

A page with a background of its own — a brand colour, a photo, a pattern — takes `data-surface="tint"` instead (since **1.25.0**). The surfaces in the flow of the page become see-through tints of the text colour, nothing blurred, so a field on a card stays as see-through as the card. What lies over other content (modal, sheet, popover, menu, toast, the tab bars) and the secondary button keep the solid values, which come from `--gl-color-bg-mid` — set it to a colour of your brand:

```html
<html data-theme="dark" data-surface="tint">
```

```css
[data-surface='tint'] { --gl-color-bg-mid: #5c1310; }   /* panels in a dark red */
```

Both presets set the blur tokens to 0 but leave `--gl-blur-overlay` alone: set it to keep a blurred dimmer behind dialogs.

**Reduced transparency (since 1.45.0).** Whoever asked the system for less transparency (macOS "Reduce transparency", Windows "Transparency effects" off) gets the solid surfaces by itself, on every page and in both themes, as animations stop under `prefers-reduced-motion`. A page with `tint` turns solid as well, and a `--gl-blur-overlay` of its own goes too. Set `--gl-color-bg-mid` to your page's ground, since the opaque surfaces are mixed over it. A page that answers the setting itself, or has to keep its glass, says so on `<html>`:

```html
<html data-theme="dark" data-surface="glass">
```

Chromium reports the setting; Firefox has it behind a preference and Safari does not know it yet, so there the glass stays.

### Printing

Print dialogs leave out background graphics by default, and some states are drawn with a background only. Since **1.21.1** those parts keep their colours on paper — the checked box and its tick, the chosen radio, the toggle's track, the progress fill, the current step, the chosen day of date strip and calendar, the slider thumb and the tone dots — while the rest of the page prints economically. Nothing to set.

A dark page prints its light text and surfaces on white paper. A page meant for printing switches to the light theme for it:

```js
let printTheme = null;
addEventListener('beforeprint', () => {
  printTheme = document.documentElement.getAttribute('data-theme');
  document.documentElement.setAttribute('data-theme', 'light');
});
addEventListener('afterprint', () => {
  if (printTheme) document.documentElement.setAttribute('data-theme', printTheme);
  else document.documentElement.removeAttribute('data-theme');
});
```

---

## 🎛️ Design Tokens

All visual values are controlled via CSS Custom Properties:

```css
/* Colors */
--gl-color-primary        /* Primary color */
--gl-color-primary-text   /* text and line icons in the primary; defaults to it */
--gl-color-primary-on-glass /* the primary as text on glass, since 1.48.0 on the page too; dark: 45 % primary text in white */
--gl-color-error-on-glass /* dark: red as text on the page and on glass, a light red; unset in the light theme (since 1.48.0) */
--gl-placeholder          /* placeholders; the muted text (since 1.48.0) */
--gl-placeholder-on-glass, --gl-nested-placeholder   /* dark: --gl-placeholder of what lies in glass, 70 % of the text, and 60 % on glass on glass; in the light theme the page's own (since 1.50.0) */
--gl-dialog-glow-top / --gl-dialog-well / --gl-dialog-raised / --gl-dialog-control   /* dark glass of modal and sheet: glow start, segmented well, its chosen option, tertiary button */
--gl-sheet-glow-top, --gl-segmented-raised   /* dark: where the glow of a sheet in the flow of the page starts, and the chosen option of a segmented control right on the page; unset in the light theme (since 1.48.0) */
--gl-dialog-scrim / --gl-nested-well / --gl-nested-raised / --gl-nested-scrim / --gl-nested-control-text   /* controls on a card, and on glass on glass (since 1.42.0) */
--gl-nested-white / -shade / -dim / -shadow / -primary-text   /* dark: a pane on other glass, the share of its white it keeps, the shade under it, its filter, its shadow, the accent as text on it (since 1.48.0, -shadow since 1.48.1) */
--gl-in-glass-well / -raised / -scrim / -control-text / -white / -shade / -dim / -primary-text   /* set by GlassKit on what lies in glass: lists, accordions, popovers, menus in it take the deeper values (since 1.42.1) */
--gl-color-control-text   /* labels of segmented options and tertiary buttons; dark: the text at 85 % (since 1.42.0) */
--gl-tone-lift            /* the white a page's own tone takes for a glyph on dark glass, 50 % (since 1.42.0) */
--gl-color-info / -surface / -border / -on-surface   /* the info tone of a status; blue in both themes (since 1.43.0) */
--gl-palette-1 / -2 / -3  /* the categorical palette of the figures, the first three values of a list (since 1.44.0) */
--gl-figure-muted         /* the figures' quiet grey: further values, periods that are not the current one (since 1.44.0) */
--gl-meter-track          /* the ground of a meter's track, under 22 % of its tone (since 1.44.0) */
--gl-figure-label-color   /* the word of a figure line; dark: the text colour, light: muted (since 1.44.0) */
--gl-skeleton-tone        /* skeleton lines and blocks; 12 % of the text colour unless set (since 1.43.0) */
--gl-badge-selected-color /* a chosen badge's label; dark: the text colour */
--gl-color-primary-fill   /* flat accent fills that carry text: chosen day, current step; defaults to the primary */
--gl-color-text           /* Text color */
--gl-color-text-muted     /* Secondary text */
--gl-color-text-muted-on-glass   /* dark: the stronger muted text on glass, in list and tree rows, since 1.48.0 in cards and accordions; unset in the light theme (since 1.45.0) */

/* Glass surfaces (gradations) */
--gl-surface-1 … --gl-surface-5
--gl-selected-bg, --gl-selected-shadow   /* dark: smoked glass with a rim for the chosen row of a list and a tree, the active row of a sidebar, the drop of a tab bar and the ground of its spotlight; unset in the light theme (since 1.45.0) */
--gl-pane-dim, --gl-pane-dim-deep         /* dark: what the glass of what rests on the page does to it, after the blur: contrast() brightness() saturate(). Card, list, accordion, table rows as cards, status, fields, split panes; the deeper one on what carries more white: a glowing card, an open item of an accordion, a field with the focus, a sidebar that does not float, a sheet in the flow of the page; unset in the light theme (since 1.48.0) */
--gl-pane-edge, --gl-card-glow-edge       /* dark: the light that this glass catches along its edge and the shade around it, two layers of its box-shadow, and the light along the upper edge of a glowing card; unset in the light theme (since 1.48.1) */
--gl-float-dim, --gl-float-dim-deep       /* what the glass of all that floats does to the page behind it, after the blur: contrast() brightness() saturate(). Menu, toast, tooltip, floating bar, accessory and a dragged row take the first, popover, modeless sheet and the bar at the window's edge the deeper one (since 1.46.0) */
--gl-float-sheen, --gl-float-sheen-deep   /* the white on that glass, mixed from --gl-surface-1 to -3 (since 1.46.0) */
--gl-float-rim, --gl-float-rim-flat, --gl-float-border   /* the light at its edges, and its border (since 1.46.0) */
--gl-float-scrim          /* under a menu or a popover that opens inside other glass, where it cannot see the page (since 1.46.0) */
--gl-float-ground         /* a ground of your own under what floats: tab bar, accessory, popover, menu, toast, tooltip, a modeless sheet, a dragged row; unset: none, the glass dims the page instead (since 1.45.0, which had --gl-color-bg-dark at 92 % here) */
--gl-color-text-muted-on-float, --gl-icon-on-float, --gl-color-error-on-float, --gl-color-success-on-float   /* muted text, icons, red and green on that glass (since 1.46.0) */
--gl-ground-opacity       /* 100% with data-surface: what floats, sticky head and foot of a table; unset 92 and 94 % (since 1.45.0) */
--gl-droplet-saturate     /* how much a drop saturates what lies behind it; unset 1.6, 1 with data-surface (since 1.45.0) */

/* Blur */
--gl-blur                 /* 24px – default */
--gl-blur-light           /* 16px */
--gl-blur-heavy           /* 40px */

/* Radii */
--gl-radius-card          /* 24px */
--gl-radius-btn           /* 16px */
--gl-radius-input         /* 14px */

/* Spacing */
--gl-space-xs … --gl-space-4xl

/* Density – control sizes, denser with data-density="compact" */
--gl-control-height       /* 52px – input, select */
--gl-btn-height           /* 56px; -sm 44px, -lg 64px */
--gl-check-size           /* 24px – checkbox, radio */
--gl-toggle-width … --gl-modal-action-height

/* Shadows & Insets */
--gl-shadow-card
--gl-inset-strong

/* Gloss – off with data-surface="solid" and under prefers-reduced-transparency */
--gl-gloss-card           /* highlight on the top edge of the glow card */
--gl-gloss-modal          /* the same on the modal */
--gl-gloss-progress       /* sheen on the progress fill */
--gl-range-thumb-border   /* rim of the range thumb */

/* Component hooks */
--gl-modal-max-width      /* 340px */
--gl-btn-primary-bg        /* the primary button's whole background; unset: the gradient of the primary */
--gl-btn-radius            /* buttons alone; unset: --gl-radius-btn, shared with lists, toasts, the segmented control */
--gl-btn-radius-sm         /* --sm; unset: --gl-btn-radius, then --gl-radius-sm */
--gl-btn-padding-x         /* room beside the label; unset: 24px */
--gl-btn-padding-x-sm      /* --sm; unset: --gl-btn-padding-x */
--gl-select-chevron       /* url(…) per theme */
--gl-toast-top            /* distance of the toast from the top; unset 56px, or 8px below a safe area that reaches further down (since 1.51.0) */
--gl-toast-bottom         /* distance of a --bottom toast from the bottom; unset 24px, or 8px above a safe area that reaches further up (since 1.52.0) */
--gl-view-duration / --gl-view-open-duration / --gl-view-close-duration / --gl-view-fade-duration   /* views that move: 300, 420, 360, 380ms (since 1.52.0) */
--gl-view-easing / --gl-view-card-easing   /* their curves (since 1.52.0) */
--gl-input-prefix-size    /* room for an input prefix, 18px */
--gl-input-suffix-size    /* room for an input suffix, 18px */
--gl-list-title-white-space     /* nowrap, or normal to wrap list titles */
--gl-list-subtitle-white-space  /* nowrap, or normal to wrap list subtitles */
--gl-list-subtitle-lines        /* clamp of __subtitle--wrap, 3; none = all */
--gl-blur-overlay               /* blur behind dialogs; unset: --gl-blur-soft; kept by the surface presets, off under prefers-reduced-transparency */
--gl-toggle-track-bg            /* toggle track when off; unset: --gl-surface-2 (…-checked: the primary gradient) */
--gl-toggle-thumb-ring          /* the ring in the thumb of a busy toggle; unset: a dark blue, for the thumb is light in both themes (since 1.49.0) */
--gl-busy-delay                 /* how long the ring of a busy button waits, with the room for it; unset: 150ms (since 1.50.0) */
--gl-btn-danger-tint, --gl-btn-danger-tint-hover, --gl-btn-danger-border, --gl-btn-danger-color   /* .glass-btn--danger: its tint, the one under the pointer, its edge, its label; the first three are unset in the light theme: --gl-color-error-surface and -border (since 1.50.0) */
--gl-swipe-primary, -success, -warning, -error, -info   /* the full colour of a swiped row's action, white on it 4.5:1 or more; --gl-swipe-on-warning, the dark ink on yellow (since 1.51.0) */
--gl-radio-bg, --gl-radio-bg-checked, --gl-radio-border, --gl-radio-border-checked
--gl-radio-dot-size             /* 10px */
--gl-radio-dot-color            /* unset: --gl-color-on-primary (white), so it follows a dark ink */
--gl-textarea-field-sizing      /* fixed; content lets text areas grow with their text */
--gl-input-picker-icon          /* none hides Chromium's picker button of date and time fields */
--gl-tab-bar-active-color       /* icon and label of the active tab; unset: --gl-color-primary-text */
--gl-tab-bar-active-bg          /* capsule behind the active tab, the surface of the drop and of a sidebar's active row; unset: --gl-tab-bar-selected-bg on a floating bar and its drop, --gl-selected-bg in a sidebar, on the docked bar none */
--gl-tab-bar-selected-bg        /* the disc below the active tab of a floating bar: smoked glass in the dark theme, white in the light one (since 1.46.0) */
--gl-tab-bar-active-shadow      /* its shadow; unset: none */
--gl-tab-bar-spotlight-opacity  /* 1; 0 turns the floating bar's spotlight off */
--gl-tab-bar-spotlight-strength /* the accent's share in the middle of that light: 28 % dark, 24 % light (since 1.46.0) */
--gl-tab-bar-active-glow        /* glow on the active icon; none turns it off */
--gl-tab-bar-color              /* icon and label of the inactive tabs; unset: --gl-icon-default and the muted text (--gl-icon-muted before 1.45.0) */
--gl-tab-bar-hover-color        /* … of a hovered tab; unset: --gl-icon-strong and the text colour */
--gl-tab-bar-ground             /* what the bar's glass lies on; unset: --gl-float-ground (since 1.45.0) */
--gl-tab-bar-label-size         /* 10px */
--gl-tab-bar-z-index            /* 900; fixed bar and floating dock */
--gl-tab-bar-rail-width         /* 72px; the icon rail */
--gl-tab-bar-badge-room         /* 32px; where a sidebar row's label ends before its badge */
--gl-tab-bar-icon-size          /* 24px; the icon box and its SVG */
--gl-tab-bar-item-radius        /* the floating items and the drop; unset a capsule, 16px in a rail with labels */
--gl-tab-bar-active-weight      /* the active label's weight; unset medium */
--gl-tab-bar-rail-item-height   /* 62px; least height of an item in a rail with labels */
--gl-tab-bar-floating-inset     /* 16px; a floating rail's distance from its edge and the ends */
--gl-tab-bar-rail-radius        /* a floating rail's corners; unset --gl-radius-card */
--gl-tab-bar-item-padding-x     /* room at the sides of a floating item; unset --gl-space-sm */
--gl-tab-bar-floating-sink      /* how far the floating bar reaches into a bottom safe area of up to 34px; unset all of it but 5px, 16px at least. On a taller one, which holds buttons, it rests (since 1.46.1) */
--gl-badge-md-height            /* 36px; a choice chip (.glass-badge--md) */
--gl-flash-color                /* the flash of a changed list item or tree row; unset: the primary at 30 % */
--gl-droplet-duration, -easing, -trail-duration, -trail-delay, -trail-easing   /* the drop's journey */
--gl-droplet-lift, -lift-duration, -settle-duration, -settle-easing           /* its squash and spring back */
--gl-droplet-lens-duration, -lens-easing                                      /* the item below it growing */
--gl-tooltip-max-width          /* 240px */
--gl-tooltip-bg, --gl-tooltip-color   /* unset: the glass of what floats, the text colour */
--gl-tooltip-offset             /* 8px; the distance GlassKit Elements keeps from the control */
--gl-tooltip-hint-color         /* the second line, .glass-tooltip__hint; unset muted text */
--gl-tree-indent                /* 20px per level */
--gl-tree-row-height            /* 36px */
--gl-tree-icon-size             /* 18px; the icon field and its SVG — 28px for a tinted chip */
--gl-list-item-divider-inset    /* where a list row's divider starts; unset after the icon, or at the padding */
--gl-list-item-selected-bg      /* the pill of the chosen list row; unset --gl-selected-bg (dark), --gl-surface-4 (light) */
--gl-list-item-selected-inset / -radius / -shadow / -color / -weight   /* the chosen row's pill and title; 0, 0, none: a flat tint; inset and radius also shape hover, press and ring of the rows beside it (since 1.47.0) */
--gl-list-leading-width         /* 28px, 40px with --lg: the leading box, for a time and a chip */
--gl-avatar-size / --gl-avatar-font-size   /* an avatar's size and its initials; in a list's leading box 28px, 40px with --lg */
--gl-tab-bar-badge-size / -top / -end / -ring-width / -ring-color   /* the tab bar's count and its dot (--dot): 16px/10px, place, ring */
--gl-label-hidden               /* 1: labels stay the fields' names, out of sight; set it from a container query (needs style queries) */
--gl-list-title-size / --gl-list-title-weight / --gl-list-subtitle-size   /* a row's type */
--gl-sheet-bg / --gl-modal-bg   /* replace the surface of sheet and modal */
--gl-sheet-side-width / --gl-sheet-side-inset / --gl-sheet-z-index   /* 440px, 16px, 1000: a sheet at a side; at each edge the safe area counts where it is larger (since 1.51.0) */
--gl-sheet-side-inset-block-start / -block-end   /* its top and bottom on their own; unset the side inset or the safe area, the larger of the two */
--gl-sheet-close-size / --gl-sheet-close-icon-size / --gl-sheet-close-icon-stroke   /* 32px, 16px, 2: the sheet's close button */
--gl-segmented-bg               /* the segmented track; unset --gl-surface-1 */
--gl-status-color               /* the status message; unset muted text */
--gl-breadcrumbs-crumb-width    /* 200px; a longer crumb ends in an ellipsis */
--gl-sort-duration, --gl-sort-easing  /* 180ms, ease-out: rows making room while a list is sorted */
--gl-table-cell-padding         /* 9px 10px */
--gl-table-header-padding       /* 8px 10px */
--gl-table-max-height           /* 60vh; the wrap with a sticky header */
--gl-table-header-bg            /* the sticky header's surface */
--gl-segmented-active-bg        /* chosen option and its drop; unset: --gl-surface-5, in the dark theme --gl-segmented-raised */
--gl-segmented-active-shadow    /* their shadow; unset: --gl-shadow-btn */
--gl-segmented-active-color     /* label and icon of the chosen option; unset: --gl-color-text-heading */
--gl-segmented-badge-bg         /* tint of a neutral count over the state scrim; unset: 12 % of the text colour */
--gl-segmented-badge-color      /* its figures; unset: --gl-color-text */
--gl-segmented-badge-height     /* 16px, also its least width */
--gl-segmented-badge-font-size  /* 11px */
--gl-segmented-badge-border     /* hairline inside a neutral count; unset: none */
--gl-list-drop-label-top        /* 8px: how far below the top of what scrolls the words of a lit list stand (since 1.47.0) */
--gl-list-flush-inset           /* how far a --flush list reaches out; set by the card and the modal body, else 20px */
--gl-gloss-droplet              /* highlight in the drop of --droplet rows; off with data-surface */
--gl-gloss-segmented            /* dark: the same in the drop of a segmented control, along its upper edge; unset: --gl-gloss-droplet (since 1.50.0) */
--gl-gloss-swipe                /* the light on the full colour of a swiped row's action (since 1.51.0) */
--gl-font-family-mono     /* the fixed-width font: the code block, prose code; ui-monospace, 'SF Mono', Menlo, monospace (since 1.44.0) */
--gl-code-bg / --gl-code-color / --gl-code-font-size   /* the code block's well, text colour and size; unset: the well of the glass around it, the text colour, 13px (since 1.44.0) */
--gl-code-max-height      /* the code block's height above which it scrolls; unset: none (since 1.44.0) */
--gl-pager-button-size    /* the pager's buttons, 32px; 44px on a coarse pointer and with --lg (since 1.44.0) */
--gl-pager-radius         /* their corners; unset: --gl-radius-xs (since 1.44.0) */
--gl-pager-current-rim    /* the light edge of the current page in dark mode; unset in light mode (since 1.44.0) */
--gl-sheet-bottom-inset / --gl-sheet-bottom-width   /* a sheet from below that floats: its distance from the sides and the foot, its widest; unset: as before (since 1.44.0) */
--gl-list-trailing-shrink       /* 1: a list row's trailing content gives way before the title, as far as it can (since 1.43.0, working since 1.44.0) */
```

The full token reference can be found in the [Documentation](docs.html).

---

## 🛠️ Utility Classes

```css
/* Flex Layout */
.gl-stack              /* Vertical stack */
.gl-stack--sm          /* Gap: 12px */
.gl-row                /* Horizontal row */
.gl-row--sm            /* Gap: 12px */

/* Spacing */
.gl-mt-md              /* Margin-top: 16px */
.gl-mb-lg              /* Margin-bottom: 20px */
.gl-px                 /* Horizontal padding */

/* Text */
.gl-text-center
.gl-text-muted
.gl-text-sm

/* Layout */
.gl-w-full
.gl-flex-1
```

---

## 🧩 Web Components / Shadow DOM

The Shadow DOM encapsulates styles – external stylesheets like `glasskit.css` are not automatically inherited into the shadow tree. GlassKit therefore ships a ready-made **Constructable Stylesheet** that you can use directly in Web Components.

### The Problem

- CSS classes (`.glass-card`, `.glass-btn`, etc.) do **not** work inside the Shadow DOM
- Only **CSS Custom Properties** (`--gl-*`) penetrate the shadow boundary automatically
- Without a solution, each component would need to load and parse the CSS itself

### The Solution: `glasskit-styles.js`

GlassKit provides an ES module that exports the minified CSS as a [Constructable Stylesheet](https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/CSSStyleSheet). The stylesheet is held **once** in memory and can be shared across any number of shadow roots – without duplicate parsing.

```js
import { glassSheet } from '@jungherz-de/glasskit/glasskit-styles.js';

// In a Web Component:
class MyCard extends HTMLElement {
  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open' });
    shadow.adoptedStyleSheets = [glassSheet];
    shadow.innerHTML = `
      <div class="glass-card glass-card--glow">
        <p class="glass-card__text"><slot></slot></p>
      </div>
    `;
  }
}
customElements.define('my-card', MyCard);
```

### Example: Hybrids.js

[Hybrids](https://hybrids.js.org/) is what we recommend for applications with GlassKit: small, drawn from state, no build step, and with hooks for View Transitions that [the motions](#-views-that-move) fit:

```js
import { define, html } from 'hybrids';
import { glassSheet } from '@jungherz-de/glasskit/glasskit-styles.js';

define({
  tag: 'my-card',
  render: () => html`
    <div class="glass-card glass-card--glow">
      <p class="glass-card__text">
        <slot></slot>
      </p>
    </div>
  `.css(glassSheet),
});
```

### Example: Lit

```js
import { LitElement, html } from 'lit';
import { glassSheet } from '@jungherz-de/glasskit/glasskit-styles.js';

class MyCard extends LitElement {
  static styles = [glassSheet];

  render() {
    return html`
      <div class="glass-card glass-card--glow">
        <p class="glass-card__text"><slot></slot></p>
      </div>
    `;
  }
}
customElements.define('my-card', MyCard);
```

### Exports

| Export | Type | Description |
|---|---|---|
| `glassSheet` | `CSSStyleSheet` | Ready-made Constructable Stylesheet – use directly with `adoptedStyleSheets` |
| `css` | `string` | CSS as string – fallback for environments without Constructable Stylesheet support |

### Theming in the Shadow DOM

Since CSS Custom Properties penetrate the shadow boundary, **theme switching works automatically**. Set `data-theme` on the `<html>` element as usual – all GlassKit tokens will be updated across all shadow roots:

```js
// Works globally – including all Web Components
document.documentElement.setAttribute('data-theme', 'light');
```

`data-density="compact"` reaches the shadow roots the same way: the preset only sets tokens, and tokens cross the shadow boundary by inheritance.

> **Tip:** For maximum performance with many component instances, import `glassSheet` once and share it across all components. The browser keeps the stylesheet in memory only once.

---

## 📁 Project Structure

```
glasskit/
├── glasskit.css            # Core library (all components + tokens)
├── glasskit.min.css        # Minified version (auto-generated on release)
├── glasskit-styles.js      # Constructable Stylesheet for Shadow DOM (auto-generated)
├── glasskit-droplet.js     # Optional module: the motion of the --droplet rows
├── theme-override.css      # Template for custom themes
├── build-styles-js.mjs     # Build script for glasskit-styles.js
├── package.json            # npm package definition
├── index.html              # Landing page
├── showcase.html           # All components on one page
├── docs.html               # Full documentation
├── de/                     # German translations (index, docs, showcase)
├── site/                   # Styles, scripts and photos of the website, not in the package
├── SKILL.md                 # AI-optimized component reference (for LLMs & copilots)
├── LICENSE                  # MIT License
└── README.md               # This file
```

---

## 📖 Documentation

The full documentation with **live previews**, **copy-paste code blocks**, and **class reference tables** is available in `docs.html`:

- Sidebar navigation to all 46 components
- Live previews on a real glassmorphism background
- Design token reference
- Theming guide
- Complete class overview at the end

Live pages:
- 🌐 Home: https://glasskit.jungherz.com/
- 📖 Docs: https://glasskit.jungherz.com/docs.html
- 🧪 Showcase: https://glasskit.jungherz.com/showcase.html

## 🧩 The GlassKit Family

GlassKit is the CSS foundation of a three-layer family – three layers, one design language.

### GlassKit Elements – the app layer

If you want to use GlassKit through **drop-in Web Components** instead of writing the full HTML structure yourself, take a look at **GlassKit Elements**.

GlassKit Elements builds on top of GlassKit CSS and provides a set of vanilla JavaScript custom elements like `glk-button`, `glk-card`, or `glk-input`.

Useful links:
- GitHub: https://github.com/JUNGHERZ/GlassKit-Elements
- Live Demo: https://glasskit-elements.jungherz.com/
- Docs: https://glasskit-elements.jungherz.com/docs.html

### GlassKit Web – the website layer

If you want to build a **complete website** rather than assemble components yourself, **GlassKit Web** is the intended path: the official Astro template with sections, i18n, SEO, and tests on top of the GlassKit foundation.

Useful links:
- GitHub: https://github.com/JUNGHERZ/GlassKit-Web
- Website: https://glasskit-web.jungherz.com/

---

## 🤖 AI / LLM Reference (`SKILL.md`)

GlassKit ships with an **AI-optimized component reference** in [`SKILL.md`](SKILL.md). This file is designed for LLMs, AI copilots, and code-generation tools to produce correct GlassKit markup without parsing `docs.html`.

### What it provides

- **Copy-paste-ready HTML** for all 46 components with exact nesting rules
- **Complete design token tables** (colors, surfaces, blur, radii, spacing, shadows, typography)
- **State class reference** – which class goes where (`is-active`, `is-open`, `is-visible`, `:checked`)
- **8 composition patterns** – full page layouts (Login, Dashboard, Form, Modal, Settings, iOS Settings, Progress, Back office)
- **Common mistakes & corrections** – prevents the most frequent AI-generated errors
- **Quick reference table** – all components with their modifiers at a glance

### Usage with AI assistants

Attach or reference `SKILL.md` when asking an AI to generate GlassKit HTML. It provides the structured context needed for production-ready output – correct BEM hierarchy, proper modifier usage, and idiomatic component composition.

> **Tip:** While `docs.html` is built for humans browsing with live previews, `SKILL.md` is built for machines generating code. Both are kept in sync.

---

## 🌐 Browser Compatibility

The floor is set by `color-mix()`, which derives the brand, state and focus tokens on `:root` (since 1.11.0):

| Browser | Version |
|---|---|
| Chrome / Edge | 111+ |
| Safari (iOS/macOS) | 16.4+ |
| Firefox | 113+ |
| Samsung Internet | 22+ |

A few refinements arrive later and fall back quietly where they are missing:

- The first-line alignment of toggle, checkbox and radio uses the `lh` unit (Firefox 120); without it the control sits at the top of its label.
- List rows without a leading icon move their divider in with `:has()` (Firefox 121); without it the divider keeps the icon inset.
- Right to left, the pairs that must move together — select chevron and padding, toggle thumb and travel, progress gradient — sit under `:dir(rtl)` (Chrome 120); without it they stay left to right. A side bar and the upright dock (since 1.32.0) find their edge by the writing direction everywhere; only the padding for the safe area of the physical side waits for `:dir()`.
- The top-layer variants of popover, tooltip, menu and toast (`[popover]`, since 1.32.0, the toast since 1.39.0) need the Popover API (Chrome 114, Safari 17, Firefox 125); the anchored `.glass-popover` with `.is-open` and the toast in the page work everywhere. `contrast-color()` for the ink is an opt-in behind `@supports`.

One refinement does not fall back quietly:

- Labels hidden with `--gl-label-hidden` (since 1.38.0) need style queries on custom properties (Chrome 111, Safari 18, Firefox 151). Without them the labels stay above their fields, and every field grows by the label's line. For older browsers put the rules of a visually hidden label on `.glass-label` (GlassKit markup) or on `::part(label)` (GlassKit Elements) into the same query.

> **Note:** In browsers without `backdrop-filter` support, elements will be rendered with the defined background colors – the UI remains usable, just without the blur effect.

---

## 📋 States & Modifiers – Cheat Sheet

```
Page Attributes (on <html>):
  data-theme="dark" / "light"
  data-theme-mode="auto"          (the theme follows the system; .glass-theme-toggle shows .icon-auto)
  data-density="compact"          (denser controls)

Interactive States:
  .is-active          → Tab Bar item, Modal Overlay
  .is-open            → Accordion item, Popover
  :popover-open       → Popover, Tooltip, Menu with [popover] (top layer)
  .is-visible         → Toast
  :checked            → Toggle, Checkbox, Radio
  :indeterminate      → Checkbox, mixed: a dash (since 1.42.0)
  :focus              → Input, Textarea, Select
  :focus-visible      → every other control: a ring, an outline on Button, Pill,
                        Theme Toggle and Modal action (since 1.40.0)
  :disabled           → Input, Select, Textarea, Range, Toggle, Checkbox, Radio,
                        Button, Pill, Tab Bar Accessory, Modal action, list row
  [aria-disabled]     → a.glass-btn and the other buttons (link still navigates), menu items
  [aria-busy="true"]  → Button, Modal action (since 1.47.0); Toggle, Checkbox, Radio, Range, Select in a
                        .glass-input-wrap, chosen Segmented option (since 1.49.0): a turning ring, not dimmed
  .is-drop-target     → Drop zone, Image picker: a file is dragged over it (since 1.43.0)
  :focus-within       → Chip field: the field's ring and every chip's × (since 1.44.0; .is-focused does the same)

Status Modifiers (since 1.43.0):
  .glass-status--info / --success / --warning / --error · --sm · __action
  --gl-color-info                  (blue; -surface / -border / -on-surface as the other states)

Checkbox & Radio Modifiers (since 1.43.0):
  .glass-checkbox--inherited / --denied   (a general rule's value; forbidden here)
  .glass-checkbox--on-media · .glass-radio--on-media   (a plate on a picture; --gl-check-media-bg / -border)

Button Modifiers:
  .glass-btn--primary / --secondary / --tertiary / --danger   (--danger since 1.50.0)
  .glass-btn--sm / --lg / --auto
  .glass-btn--icon                 (square, for an icon alone; since 1.42.0)
  --gl-btn-primary-bg              (the primary's whole background, for white text with AA)

Card Modifiers:
  .glass-card--glow
  .glass-card--nested              (glass on glass the markup does not show; since 1.42.0)
  (accordion items, lists, tiles, table rows as cards, popovers, menus and text areas with actions give their controls the card's values; since 1.42.1)
  --gl-dialog-well / -raised / -control / -scrim · --gl-nested-well / -raised / -scrim / -control-text
  --gl-pane-dim / -deep / --gl-pane-edge · --gl-nested-white / -shade / -dim / -shadow   (the glass itself, in the dark theme; since 1.48.0)
  --gl-color-control-text          (labels of segmented options and tertiary buttons)

Progress Modifiers:
  .glass-progress--sm / --lg
  .glass-progress--success / --error
  .glass-progress--warning / --neutral · --tinted · --indeterminate   (--gl-progress-track; since 1.43.0)

Badge Modifiers:
  .glass-badge--primary / --success / --warning / --error
  .glass-badge--interactive / --selected   (chips)
  .glass-badge--md                         (choice chip, 36px; --gl-badge-md-height)
  --gl-badge-selected-color                (a chosen chip's label; the text colour in dark mode)
  .glass-badge--tone + --gl-badge-tone     (a colour of the page's own; since 1.42.0)

Avatar Modifiers:
  .glass-avatar--sm / --lg

Toast Modifiers:
  .glass-toast--success / --error / --warning
  .glass-toast__action / __close   (offer with a button)
  --gl-toast-top                   (distance from the top)
  .glass-toast--bottom             (at the lower edge; --gl-toast-bottom; since 1.52.0)
  --gl-toast-ground / --gl-toast-bg   (what its glass lies on, unset --gl-float-ground / its whole background; since 1.42.0)

Modal:
  .glass-modal__action--primary / --danger   (a label of three lines and more makes the row higher; labels that do not fit side by side stand below each other; since 1.47.0)
  dialog.glass-modal-overlay       (native <dialog>, opened with showModal())
  --gl-modal-max-width             (panel width, 340px unless set)
  .glass-modal__heading > __title + __meta · __head-actions · __close   (a head of its own; since 1.43.0)
  .glass-modal-overlay--media + .glass-modal--media   (the whole window for a picture; --gl-modal-media-scrim; since 1.43.0)

Select:
  --gl-select-chevron              (the chevron, per theme)

Input affixes:
  .glass-input-wrap > __prefix / __suffix · --prefix / --suffix
  --gl-input-prefix-size / --gl-input-suffix-size   (room in the field, 18px unless set)
  .glass-input-group--label-end > __label-end   (a link at the end of the label row, written after the field)
  .glass-input-wrap__button · __reason   (show a password, copy a secret; why a value stays hidden; since 1.43.0)

List Modifiers:
  .glass-list--flush / --bare
  .glass-list--pill                (hover, press and ring in the chosen row's shape, for the groups of a navigation; since 1.50.0)
  .glass-list__item--interactive / --center
  .glass-list__item.is-flash       (a changed item flashes; --gl-flash-color)
  .glass-list__item.is-selected    (the chosen row beside its detail, with aria-current; --gl-list-item-selected-bg; hover, press and ring of the other rows take its shape, since 1.47.0)
  .glass-list__title-row > __title + __title-trailing · __extra   (beside the title, below the subtitle)
  .glass-list__section-header > .glass-list__fold[aria-expanded] > __count   (a header that folds its list; since 1.42.0)
  --gl-list-item-divider-inset     (where the dividers start; a row with its grip first runs them from its padding)
  --gl-list-title-white-space / --gl-list-subtitle-white-space / --gl-list-subtitle-lines   (wrapping, app-wide)

Popover Modifiers:
  .glass-popover--top / --start / --end
  .glass-popover[popover]          (top layer, placed by script; [data-side="top"] above its control)

Tooltip:
  .glass-tooltip[popover]          (role="tooltip", top layer)
  --gl-tooltip-max-width / --gl-tooltip-bg / --gl-tooltip-color

Menu:
  .glass-menu[popover] · __item / __item--danger / [aria-checked] / [aria-disabled] · __check / __icon / __label / __trailing · __separator · __group-label
  .glass-menu--columns · __group · __icon--tile   (columns and tiles; since 1.42.0)
  --gl-menu-columns / --gl-menu-max-width / --gl-menu-item-tone / --gl-menu-icon-size / --gl-menu-icon-tile-size / --gl-tone-lift

Tree:
  .glass-tree · __row.is-expanded / .is-selected / .is-leaf / .is-loading / .is-error / .is-disabled / .is-flash · __twisty / __icon / __label / __trailing · __group
  --gl-tree-level (per row) / --gl-tree-indent / --gl-tree-row-height / --gl-tree-icon-size

Breadcrumbs:
  .glass-breadcrumbs · __list / __item / __item--overflow · __crumb / __current / __overflow · .is-drop-target / .is-drop-refused

Pager (since 1.44.0):
  .glass-pager · __range > __shown · __jump > __field · __sizes > __size · __nav > __page / __gap
  __page--current [aria-current="page"] · __page--prev / --next [aria-disabled] · --narrow · --lg
  --gl-pager-button-size / --gl-pager-radius / --gl-pager-current-rim / --gl-pager-field-chars

Sorting:
  .is-sort-source / -before / -after / -inline / -inside / -refused · .glass-sort__ghost · .glass-sort__handle
  --gl-sort-duration / --gl-sort-easing
  .glass-list.is-sort-empty        (an empty list takes an item; --gl-sort-empty-min-height; since 1.42.0)
  .glass-list > .glass-list__drop > __drop-label   (what a drop onto a whole list does, at the top of what is in sight of it; since 1.47.0; --gl-list-drop-label-top)
  .glass-list.is-sort-inside[data-drop-label]   (the short way, for a list no higher than the screen; since 1.43.0)

Swipe (since 1.51.0):
  .glass-swipe.is-active > .glass-swipe__row + .glass-swipe__action--start / --end --primary / --success / --warning / --error / --info > __icon / __label
  .glass-swipe__action.is-wide / .is-ready   (the word fits / letting go does it) · .glass-swipe--inset
  --gl-swipe-x (on the place) · --gl-swipe-gap / --gl-swipe-radius / --gl-swipe-inset-block / -inset-inline / --gl-swipe-icon-size / --gl-swipe-label-width

Skeleton:
  .glass-skeleton__line / __line--title · __block   (--gl-skeleton-tone, --gl-skeleton-block-ratio; since 1.43.0)

Table:
  .glass-table-wrap · .glass-table__num / __muted
  .glass-table__sort / __sort-icon · th[aria-sort] · .glass-table__actions · .glass-table__empty
  .glass-table-wrap--sticky + .glass-table--sticky · .glass-table--scrolls · .glass-table--list · .glass-table-frame[data-more-start / data-more-end]
  .glass-table--sticky-first + .glass-table-frame--sticky-first   (the first column stays; --gl-table-sticky-bg; since 1.42.0)
  .glass-table__select · tr.is-selected   (rows to choose; --gl-table-select-width; since 1.42.0)
  --gl-table-selected-bg / -border / -inset / -radius   (the chosen row, glass as in a list; since 1.50.0)
  .glass-table__sort-rank · __sort[data-direction] · .glass-table__head   (several sort keys, an action beside a header; since 1.43.0)
  tfoot · .glass-table--sticky-foot · --gl-table-head-offset   (a foot that stays, header rows that stack; since 1.43.0)

Prose:
  .glass-prose   (styles the rendered content beneath it)

Segmented:
  .glass-segmented--full / --scroll / --wrap / --icons · __item[aria-pressed] · __item--success / --warning / --error · __dot · __icon · __badge (--primary / --success / --warning / --error) · __icon--color (a logo keeps its colours)
  .glass-segmented--droplet        (gliding selection, with glasskit-droplet.js)
  .glass-segmented--sm             (about 32px, for toolbars; since 1.42.0)
  .glass-segmented--scroll[data-more-start / data-more-end] · __more + __chevron · __item[hidden] · --inherited   (since 1.43.0)
  .glass-segmented--scroll[data-fits]   (every option fits: the row clips nothing, the chosen option's shadow shows; since 1.44.5)

Steps:
  .glass-steps__item--done / --current · __num · __label · __line

Sheet:
  .glass-sheet-overlay.is-active · .glass-sheet--inline · __grip / __title / __body / __actions
  .glass-sheet__head > __leading / __heading (__eyebrow + __title + __subtitle) / __trailing / __close
  .glass-sheet-overlay--start / --end · --modeless   (a panel at a side; modeless with show())
  .glass-sheet-overlay--contained  (inside a positioned pane, with show(); since 1.42.0)
  (head and actions stay in view, the body scrolls: at a side since 1.42.0, from below since 1.43.0)
  dialog.glass-sheet-overlay       (a native <dialog>, opened with showModal(), since 1.30.0)
  --gl-sheet-bottom-inset / --gl-sheet-bottom-width   (a sheet from below that floats; since 1.44.0)

Split surface (since 1.44.0):
  .glass-split · __pane · __rail / __main / __aside · __head / __body / __foot · __nav > __list + __foot
  .glass-split--rail-folded / --aside-sheet / --narrow / --wide
  __railbutton (-icon / -label / -chevron) in a .glass-popover-anchor · __sheet on the details' .glass-sheet-overlay--contained
  --gl-split-rail-width / -rail-width-wide / -aside-width / -aside-width-narrow / -aside-width-wide · --gl-split-gap / -sheet-inset / -cap · --gl-split-scrim (a ground of your own under the panes; unset since 1.48.0)

Empty state:
  .glass-empty__icon / __title / __text / __action

Date strip:
  .glass-date-strip__day[aria-pressed] / --today / :disabled · __wd / __num · __mark--primary / --success / --warning / --error

Calendar:
  .glass-calendar__nav · __wd · __day[aria-pressed] / --today / --other / [aria-disabled] · __marks · __mark--primary / --success / --warning / --error
  --gl-color-primary-fill          (the chosen day's fill, also in the date strip and the current step's number)
  __day--range-start / --range-end / --in-range / --in-preview · .glass-calendar__presets   (a span of days; --gl-calendar-range-bg; since 1.43.0)

Month (since 1.44.0):
  .glass-month · __head > __nav + __nav + __title + __today + __meta + __end · __foot · __empty
  __grid > __week (--head > __weekday) > __day / --today / --other · __num · __more
  __item / --primary / --success / --warning / --error / --info · --gl-month-item-tone
  .glass-month--week / --list / --bare · .glass-month__popover > __list + __list-title
  --gl-month-row-min · --gl-month-item-height · --gl-month-zebra · --gl-month-bg · --gl-month-dot-shade

Image picker:
  .glass-image-picker__preview / --round · __label / __hint / __actions · .is-drop-target (since 1.43.0)

Drop zone (since 1.43.0):
  .glass-dropzone · __icon / __title / __hint / __actions · __file > __name + __size · __progress
  .is-drop-target · --wrong / --busy / --ready · --gl-dropzone-min-height

Code block (since 1.44.0):
  .glass-code > __caption + __copy + __pre · --wrap · --inline
  __pre[data-more-below]   (more waits below: the last 16px fade) · --gl-code-max-height

Figures (since 1.44.0):
  .glass-distribution > __part (flex-grow: the count) · __part--2 / --3 / --other · --sm
  .glass-meter > __fill (width) · --success / --warning / --error / --info / --neutral · --sm · --gl-meter-tone
  .glass-columns > __col (height) · __col--current · --axis > __plot + __axis + __periods
  .glass-distribution--list > __row (--2 / --3 / --other) > __name.glass-badge--tone + __bar + __count + __share
  .glass-figure-line > __value + __label · --split
  button.glass-distribution__part / __row · button.glass-columns__col   (to press: a larger target, the others step back)
  --gl-palette-1 … -3 · --gl-figure-muted · --gl-figure-tone · --gl-meter-track · --gl-figure-label-color
  --gl-figure-height (8px) · --gl-figure-gap (2px) · --gl-figure-min-width (86px) · --gl-figure-row-height (36px)
  --gl-columns-width (6px) · --gl-columns-height (16px) · --gl-columns-axis-height (80px)

Chip field (since 1.44.0):
  .glass-input.glass-chip-field · __chips > __values (role="list") + __more + __input · __icon · --folded / --readonly / --disabled · .is-focused
  .glass-chip · __label > __icon + __text · __remove · --link · .glass-badge.glass-chip (+ .glass-badge--tone)
  .glass-menu.glass-chip-field__menu · __detail / __match / __dot · __empty / __loading / __footer
  --gl-chip-height · --gl-chip-field-gap / -rows / -padding-y / -input-min / -menu-min / -menu-scrim

Textarea:
  .glass-textarea-wrap > .glass-textarea + __actions · --actions   (actions inside; --gl-textarea-actions-size; since 1.42.0)
  .glass-textarea-wrap__reference · --reference   (a reference above the text; --gl-textarea-reference-size; since 1.43.0)

Background Modifiers:
  .glass-bg--has-tab-bar
  .glass-bg--has-tab-bar-floating

Tab Bar – Floating:
  .glass-tab-bar-dock              (as wide as the window; centres bar + accessory)
  .glass-tab-bar--floating
  .glass-tab-bar--droplet          (gliding selection, with glasskit-droplet.js)
  .glass-tab-bar__accessory
  .glass-tab-bar__accessory--accent / --success / --error
  --gl-tab-bar-active-bg / -shadow · --gl-tab-bar-spotlight-opacity · --gl-tab-bar-active-glow
  --gl-tab-bar-color / -hover-color · --gl-tab-bar-label-size · --gl-tab-bar-z-index
  --gl-tab-bar-ground / --gl-float-ground   (what the bar / everything that floats lies on; since 1.45.0)
  --gl-tab-bar-icon-size · --gl-tab-bar-item-radius · --gl-tab-bar-active-weight
  --gl-tab-bar-item-padding-x · --gl-tab-bar-floating-sink   (narrower items; the reach into a bottom safe area)
  --gl-droplet-duration / -easing / -trail-duration / -trail-delay / -trail-easing / -lift / -lift-duration / -settle-duration / -settle-easing / -lens-duration / -lens-easing

Tab Bar – Layouts:
  .glass-tab-bar--vertical         (sidebar) · --start / --end (fixed to a side) · --rail (icons alone) · --labels (with --rail: the label under the icon)
  .glass-tab-bar--floating + --vertical + --rail   (a rail of its own glass; with --start / --end fixed at a side)
  .glass-tab-bar__leading / __trailing   (a mark, the accessory, a foot inside the bar)
  .glass-tab-bar__accessory-item > __accessory-label   (the accessory with its name under it)
  .glass-tab-bar--top              (top of a page)
  .glass-tab-bar-dock--vertical / --start / --end   (the floating bar upright at a side)
  --gl-tab-bar-rail-width / --gl-tab-bar-badge-room / --gl-tab-bar-rail-item-height
  --gl-tab-bar-floating-inset / --gl-tab-bar-rail-radius

Views (since 1.52.0):
  .glass-view                      (the box that changes; with @view-transition { navigation: auto; } from page to page)
  .glass-ground                    (a layer that draws the page's ground, for transition() of GlassKit Elements)
  --gl-view-duration / -open-duration / -close-duration / -fade-duration · --gl-view-easing / -card-easing

A finger rests on a row (since 1.52.0):
  .is-pressed / .is-lifted / .is-behind   (on .glass-list__item, .glass-swipe__row; script or <glk-list menu>)
  .glass-menu--context             (a menu that grows from a point, --gl-float-origin)

Right to left:
  dir="rtl" on <html> or a container – the components mirror
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork** the repository
2. Create a **feature branch** (`git checkout -b feature/my-idea`)
3. **Commit** your changes (`git commit -m 'feat: New component XY'`)
4. **Push** the branch (`git push origin feature/my-idea`)
5. Open a **Pull Request**

### Guidelines

- **The glass has to show.** What lies under a menu, a popover, a toast, a tooltip or a tab bar, a card, a list or a field shines through it, blurred and in its own colours. Text on it reads because the glass dims what lies under it (`--gl-float-dim`, in the dark theme `--gl-pane-dim` for what rests on the page), never because something covers it up. And a pane stands out from what it lies on. `npm run check:glass` works out all three, the contrast, how much of the page's colour is left and how far each pane stands out, and fails when one slips
- Follow the **BEM-like naming convention** (`glass-*` prefix)
- Use existing **Design Tokens** instead of hard-coded values
- Make sure new components work in **both Dark and Light Mode**
- Test on **mobile** (touch targets at least 44px)

---

## 📄 License

GlassKit is released under the **MIT License**. See [LICENSE](LICENSE) for details.

Free to use for personal and commercial projects.

---

## 📋 Changelog

All changes, bugfixes, and design decisions are documented in the **[CHANGELOG.md](CHANGELOG.md)**.

---

## 🏢 Credits

Developed by **[Jungherz GmbH](https://www.jungherz.com)**

---

<p align="center">
  <sub>Built with 🧊 and lots of attention to detail.</sub>
</p>
