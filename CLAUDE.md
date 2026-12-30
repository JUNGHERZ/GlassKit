# Working on GlassKit

## The rule: the glass has to show

GlassKit is called GlassKit because it is glass. What lies under a tab bar, a menu, a popover, a toast, a tooltip, a modeless sheet or a dragged row shines through it, blurred and in its own colours, and so does the page under a card, a list, an accordion or a field.

- **Text on it reads because the glass dims what lies under it** (`--gl-float-dim`), never because something covers it up. No opaque or nearly opaque ground under or in a surface that floats, however good the contrast figures look with it. 1.45.0 did that: every label read, 7 % of the page's colour were left at best, and the menus were flat dark panes.
- **What rests on the page dims it the same way in the dark theme** (`--gl-pane-dim`, since 1.48.0), with a filter behind its blur and no scrim: a quarter black under a card takes the text as far, and a quarter of the page's colour with it.
- **A pane stands out from what it lies on.** 1.48.0 dimmed the page and laid white over it until both were as bright as before: every text read, the colours came through, and of a card an outline was left. The filter is a curve since 1.48.1, which leaves a pane lighter than the page wherever its text has room for that. Where the page is brightest there is none, and the light along the edge shows the pane (`--gl-pane-edge`). A pane on other glass sees nothing of the page and is a tray in it, a little darker (`--gl-nested-shade`): lighter it cannot be, the one below is as bright as its text allows.
- **A row that is lit on that glass takes `--gl-float-hover`, a tint on it lies on `--gl-float-well`.** A lighter surface such as `--gl-surface-2`, right on a card, takes the text to 3.9:1 there.
- **All three are measured.** `npm run check:glass` works out the contrast on the glass, how much of the page's colour comes through and how far a pane at rest stands out from what it lies on, for what floats over white, black, grey and strong colours, for what rests over the whole of `.glass-bg`, and fails when one slips. It runs before every deploy and release. Do not lower its limits to get a change through. A new surface that floats goes into section 16b of `glasskit.css` and into `FLOATS` in `check-glass.mjs`, one that rests takes `--gl-pane-dim` and `--gl-pane-edge` and goes into `RESTS` there. The same script lies in GlassKit Elements; keep the two alike.
- **Figures are not enough, look at it.** Before a release that changes how existing surfaces look, compare before and after over a real, colourful page, in both themes, and on an iPhone or in its simulator.
- **New components are made of the same material:** a surface token, the blur, `--gl-border-medium`, `--gl-shadow-card` and the light at the edges (`--gl-inset-*`), GlassKit's radii. What is chosen lies on `--gl-selected-bg`. Put a new one next to a card, a popover and the tab bar before it goes out.

## Before a commit

```bash
npm run build && npm run check:versions && npm run check:package && npm run check:glass
```

## Where things are

- `glasskit.css` is the source. `glasskit.min.css` and `glasskit-styles.js` are built from it and not committed.
- Every change of behaviour goes into `README.md`, `SKILL.md` (the reference for AI assistants), `docs.html` and `CHANGELOG.md`; a new component also into `showcase.html`. The German pages in `de/` follow the English ones.
- `site/` holds what the website needs, and is not in the package: styles, scripts and photos. `site.css`, `site.js`, `search.js`, `glass.js`, `docs.css`, `docs.js` and `showcase.css` lie in GlassKit Elements as well; keep the two alike. The show of the start page runs in CSS alone, from one number, and the wall of components without a script: keep it so, the page says it.
- Markdown has no fixed line width.
- A release is a tag, `vX.Y.Z`, pushed with its commit; the workflow publishes to npm. [GlassKit Elements](https://github.com/JUNGHERZ/GlassKit-Elements) bundles this stylesheet and is released after it, with the same minor version.
