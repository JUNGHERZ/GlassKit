# Changelog

All notable changes to **GlassKit** are documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
GlassKit uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.52.1] – 2026-12-30

### Fixed

- **The parts of a layout no longer light up on their way.** While a sidebar folds or a pane comes and goes (`data-glass-view="resize"`), each part shone about twice as bright in Safari, in Firefox and in some versions of Chrome: 205 of 255 where 94 is right, on an iPhone with iOS 27. The browser adds the old picture and the new one up while one fades into the other, and a rule of ours kept the old one as it was until the end. Chromium 153 reads the selector of that rule, `::view-transition-old(*):not(:only-child)`, differently from Chromium 149 and was right by luck. The rule is gone, and one picture fades into the other in every browser.
- **An app on the home screen of an iPhone or iPad is as high as the screen.** With `viewport-fit=cover` and a translucent status bar iOS leaves the status bar out of the window until the page itself is as high as the screen: `100dvh`, `100%` and `innerHeight` are 62px short on an iPhone 17, 47px on an iPhone 16e and 32px on an iPad mini. An app shell of `height: 100dvh`, as the docs show it, whose content a script draws, ended above an empty strip for good, and what is fixed to the lower edge stood that much too high. An installed app has a least height of its own now, on `:root` and on `.glass-bg`, and a shell fills the screen whether it says `100dvh` or `100%`. A floating tab bar is in its place at once; on `.glass-bg` it stood too high at first and jumped down.
- **Under any other status bar a page with little on it no longer scrolls there.** The window begins below the status bar then, and `100vh`, the least height of `.glass-bg`, is the value that is wrong: it reached beyond the window by the height of the status bar, and the page could be pushed up by that much, for nothing.

  | On the home screen, with `viewport-fit=cover` | iPhone 17, iOS 27.0 | iPhone 16e, iOS 26.3 | iPad mini, iOS 27.0 |
  |---|---|---|---|
  | An app shell under a translucent status bar, 1.52.0 | 812 of 874px | 797 of 844px | 1101 of 1133px |
  | now | 874px | 844px | 1133px |
  | `.glass-bg` under another status bar scrolls by, 1.52.0 | 62px | 47px | – |
  | now | 0 | 0 | – |

  Measured in the simulator, with content that a script draws shortly after the start. GlassKit knows an installed app by `display-mode`, so it needs a manifest with `"display": "standalone"` or `"fullscreen"`. In a browser's tab and without `viewport-fit=cover` nothing changes.

### Documentation

- **On the home screen:** what an application needs in its head, what GlassKit does by itself, and the room a header needs. iOS 27 blurs the page down to about 30px below a translucent status bar; a title right under it is soft, with `padding-top: calc(env(safe-area-inset-top) + 12px)` on the header it is sharp.

### Compatibility

- **A height of your own for installed apps can go,** such as `height: 100vh` under `@media (display-mode: standalone)`. It is right under a translucent status bar alone; under any other the app reaches below the edge of the screen.

## [1.52.0] – 2026-12-30

### Added

- **Views that move.** What happens between two views of a page has a look: another area rises a little, a detail comes from the side and leaves to the side, a tapped row grows into what it opens and folds back into its place, a sidebar folds and the content moves up beside it, a theme blends over. The browser's View Transitions take the pictures, the new section 35i moves them, by `data-glass-view` on `<html>` and the names `glass-view`, `glass-view-card`, `glass-view-<name>` and `glass-view-part-<n>`. ([GlassKit Elements #135](https://github.com/JUNGHERZ/GlassKit-Elements/issues/135))
  - **A website needs no script for it:** `@view-transition { navigation: auto; }` in the head of every page, `.glass-view` on the box that changes, and each link glides, in Chrome, Edge and Safari.
  - **Within a page** the class and `document.startViewTransition()` are enough, and with the router of Hybrids it comes forward and goes back by itself. Only the box with the class becomes a picture: the rest of the page stands still, takes clicks, and its glass keeps seeing the page.
  - **In an application** `transition()` of GlassKit Elements 1.52.0 does each change in one line, for plain HTML with these classes as well. It keeps glass glass while it moves: what moves takes the ground of the page along, `.glass-bg`, or a layer with the class `.glass-ground`.
  - Tokens: `--gl-view-duration`, `-open-duration`, `-close-duration`, `-fade-duration`, `--gl-view-easing`, `-card-easing`. With `prefers-reduced-motion`, and without View Transitions, the views change at once.
- **A row that gives way under a finger.** `.is-pressed` while it rests on a row with a menu, `.is-lifted` while the menu is open, on the ground of a chosen row, and `.is-behind` on the rows beside it, which step back. For `.glass-list__item` and `.glass-swipe__row`; the long press is GlassKit Elements'.
- **`.glass-menu--context`, a menu that grows from a point,** `--gl-float-origin`, where the pointer is or the finger rests.
- **`.glass-toast--bottom`,** for a page whose tools lie at the top, where a toast with an action covered them. It comes up from the lower edge; `--gl-toast-bottom` is the distance, unset 24px, or 8px above a safe area that reaches further up.
- **A new website.** The start page takes a card of glass apart into its layers while one scrolls, in CSS alone, and has a pane to break: four dials, and the three rules that `npm run check:glass` measures before every release, worked out live. The docs read in the light theme as in the dark one, with a search (<kbd>⌘K</kbd>), and the showcase lies side by side on a wide screen.

### Fixed

- **The shadow of an avatar in a list row is round.** The large leading box cut it off square. A shadow root that cannot see into its slot says so with `.glass-list__leading--avatar`.

### Compatibility

- **Nothing moves by itself:** without the class, the attribute or `transition()` a page looks and changes as before.
- **`.glass-view` and `.glass-ground` are GlassKit's now.** A project that uses one of these names for something else renames it.

## [1.51.0] – 2026-12-30

### Added

- **`.glass-swipe`, a row that uncovers an action when it is swiped,** as in mail and task lists. The row, `__row`, moves by `--gl-swipe-x`, and beside it `__action` comes to light at the start or the end of its place, with an icon and a word. On the way the field is smoked glass with a tint of its tone, `--primary`, `--success`, `--warning`, `--error` or `--info`, and the page shines through; from the point on where letting go does it, `.is-ready`, it takes the full colour with the light of glass along its edge. It lies beside the row and never under it, so no ground has to cover it up. In a list it has the place and the corners of the chosen row's pill, beside a card the height and the corners of the card. The gesture itself is GlassKit Elements', `<glk-swipe>` and `<glk-list-item>`. ([GlassKit Elements #134](https://github.com/JUNGHERZ/GlassKit-Elements/issues/134))

  | The word of the action, lowest contrast over `.glass-bg` | on its tint, dark | light | on the full colour, dark | light |
  |---|---|---|---|---|
  | primary | 5.2 | 4.7 | 5.3 | 5.5 |
  | success | 5.3 | 4.7 | 4.8 | 4.9 |
  | warning, a dark ink on yellow | 6.0 | 4.8 | 10.4 | 7.9 |
  | error | 5.4 | 4.6 | 4.8 | 4.9 |
  | info | 5.5 | 5.1 | 4.8 | 4.8 |

  64 % of the page's colour come through the tint in the dark theme, 42 % in the light one.
- **The full colours are tokens,** `--gl-swipe-primary` and its like, mixed from the tones, so that a brand carries over; `--gl-gloss-swipe` is the light on them.
- **`npm run check:glass` covers the swiped row:** the word on the tint and on the full colour, in every tone, on the page, in a list, on a card and on a card in a card; how much of the page comes through the tint; and that the two looks are far enough apart to tell when it counts.

### Fixed

- **A sheet at a side begins below the status bar in a web app on the home screen.** With `viewport-fit=cover` the window begins behind the status bar, and `.glass-sheet-overlay--start` and `--end` kept 16px from its edges and nothing more: the title lay under the clock, the close button could hardly be hit, and on a phone held sideways the panel lay beside the island. At each edge the larger of the two counts now, the inset or the safe area, also for the width and for the way in. Measured on an iPhone 17 with iOS 26.3: 62px from the top and 34px from the bottom, both 16 before. A sheet in a surface, `--contained`, keeps the plain inset, and without a safe area nothing changes. ([#69](https://github.com/JUNGHERZ/GlassKit/issues/69))
- **So does a dialog taller than the window, and a toast.** The dialog began 20px from the top, since 1.50.0 its title could be reached and lay under the status bar; it begins below it, and one that fits stays in the middle of the window. A toast without a `--gl-toast-top` stood at 56px, 6px into an iPhone's status bar; it keeps 8px below a safe area that reaches further down.

### Compatibility

- **A workaround can go:** `--gl-sheet-side-inset-block-start: max(16px, env(safe-area-inset-top, 0px))` and its counterpart for the bottom. A top or a bottom of your own counts as it is, nothing is added to it.
- **`.glass-bg` belongs on a `<div>` around the content, as the docs show it.** On `<body>` Safari on an iPhone lets a finger push the page sideways, as far as the lights of the background reach (171px on an iPhone 17); that is not new, and the docs say so now.
- **No box moves without a safe area.**

## [1.50.0] – 2026-12-27

### Added

- **`.glass-btn--danger`, the button that deletes.** Glass as the tertiary button, tinted in the error colour, its label and its edge in the tones of it: it warns, and leaves the filled button to what the page is about. Lists, menus and dialogs had their red action, a button had none. Its label reads 5:1 or more in both themes. `--gl-btn-danger-tint`, `-tint-hover`, `-border` and `-color` set how red it is. ([GlassKit Elements #131](https://github.com/JUNGHERZ/GlassKit-Elements/issues/131))
- **`.glass-list--pill`, one shape for the groups of a navigation.** Hover, press and the keyboard's ring take the shape of the chosen row in a list that holds one (since 1.47.0). A navigation with headings is a list per group, and only one of them does: in every other the pointer lit a bar across the row, and with each change of page the groups swapped their look. ([GlassKit Elements #133](https://github.com/JUNGHERZ/GlassKit-Elements/issues/133))

### Changed

- **A chosen row of a table is a shape of glass, as in a list and a tree:** smoked in the dark theme, raised in the light one, with a rim, round ends and 3px of room to the lines above and below. It was tinted in the accent, square and from edge to edge, a second way to say the same, and muted text on it read 4.2:1, now 7:1 or more. Beside it the light under the pointer takes that shape; a table without a chosen row keeps the bar. A chosen card of `--list` wears the ring of a list's chosen card. `--gl-table-selected-bg` takes a colour or a gradient everywhere now, also in `--list` and in a first column that stays, where a gradient left the row without any ground; new are `--gl-table-selected-border`, `-inset` and `-radius`. ([#62](https://github.com/JUNGHERZ/GlassKit/issues/62))
- **An empty field on glass no longer looks filled in, in the dark theme.** Its placeholder was 1.4:1 from a value; alone on a sign-in card, "name@company.com" read like an address that is already there. A field on glass lies in a well, which leaves room for a paler one: `--gl-placeholder-on-glass`, the text at 70 %, and `--gl-nested-placeholder`, 60 %, where the well is deeper, on glass on glass and on a glowing card. That is 1.6 and 2.1:1 from a value, and 4.6:1 or more against the field. On the page there is no room for it, and it stays as it was. Glass sets `--gl-placeholder` itself for what lies in it, so a field of a page's own that reads the token follows. ([#67](https://github.com/JUNGHERZ/GlassKit/issues/67))
- **The ring of a busy button waits 150ms, and so does the room for it** (`--gl-busy-delay`). When the answer came sooner, nothing was seen but the label, which jumped 12px to the side and back. What busy means holds from the first moment, and once the ring comes, the label glides. The actions of a dialog and the chosen option of a segmented control do the same; a toggle, a checkbox, a slider and a select have their ring in the control and move nothing. ([#66](https://github.com/JUNGHERZ/GlassKit/issues/66))
- **A sidebar and a rail give what stands in them the values of a card,** in the dark theme: a field, an avatar, a badge, a button lies in a well there, and a card in one is a tray. An avatar at the foot of a sidebar and the placeholder of a search field in it read 3.7:1.
- **`npm run check:glass` covers the small controls:** avatar, date strip, the drop of a segmented control, the button that deletes, fields in a sidebar, the chosen row of a table, the red of a menu on opaque surfaces, and how far a placeholder is from a value. With 1.49.0 it fails in ten places. Each of these had come back as an issue of its own.

### Fixed

- **Labels that fell below 4.5:1 in the dark theme** ([#59](https://github.com/JUNGHERZ/GlassKit/issues/59), [#60](https://github.com/JUNGHERZ/GlassKit/issues/60), [#61](https://github.com/JUNGHERZ/GlassKit/issues/61), [#63](https://github.com/JUNGHERZ/GlassKit/issues/63)). Each was white on the white of the glass below it, but for the last, a tone made for a darker ground:

  | The lowest contrast over `.glass-bg` | on the page | on a card | in a sidebar | in a dialog |
  |---|---|---|---|---|
  | the chosen label in a segmented control with a drop | 4.1 → 4.8 | 4.3 → 5.5 | 3.8 → 5.4 | 3.8 → 5.8 |
  | the initials of an avatar | 4.6 → 6.2 | 3.8 → 7.7 | 3.9 → 8.1 | 4.0 → 9.6 |
  | the weekday of a date strip | 3.9 → 5.5 | 4.0 → 6.5 | 4.3 → 7.1 | 5.1 → 8.4 |
  | the same under the pointer | 3.4 → 4.9 | 3.5 → 5.9 | 3.8 → 6.4 | 4.4 → 7.6 |
  | the red row of a menu, `data-surface="solid"` or `"tint"` | 3.7 → 4.7 | | | |

  Measured by pixels in Chromium behind the letters, twelve of each in a window of 1440px. The light in the drop lies along its upper edge now and has faded where the label begins (`--gl-gloss-segmented`). An avatar on glass is a disc of smoked glass, on the page glass that dims. A day on glass lies in a well, as a badge does. On the page it stays the light pane it was, for in a well it would hardly stand out there, and its weekday is written in the text colour, not in the text at 75 %.
- **The wheel, the trackpad and the finger move the page over a pane, a table, a sidebar and a chip field again.** The body of a split surface's pane and the list of its rail, a table with a sticky head, a sidebar and the chips of a chip field had `overscroll-behavior: contain`. Since Chrome 144 such a box keeps the wheel also while it has nothing to scroll: over a pane as high as its content the page stood still, and what lay below the window could not be reached. They lie in the flow of the page and leave it out; menus, popovers and what else floats keep it. ([#65](https://github.com/JUNGHERZ/GlassKit/issues/65))
- **A dialog taller than the window begins at its top.** It was centred all the same, so it stood above the edge by as much as below, and nothing scrolls up there: on a phone held sideways the title of a longer question was out of reach. A `.glass-modal-overlay` that is no `<dialog>` scrolls now as well; there the end of a tall one was lost too. A dialog that fits stays in the middle. ([#68](https://github.com/JUNGHERZ/GlassKit/issues/68))
- **A long option of a select ends in an ellipsis,** not in the middle of a letter, in Chromium and Firefox; Safari cuts the text of a closed select off all the same. ([#64](https://github.com/JUNGHERZ/GlassKit/issues/64))
- **Under forced colors what is chosen in a list, a tree and a table has an edge.** Its ground and its shadow go there, and in a table nothing told the chosen row from the others.
- **The actions of a table's row keep their ground under the pointer** while the table scrolls sideways; the columns passing under them showed through.
- **A tab bar in Safari before 17.4 keeps its items at the top** in the minified stylesheet as well, as the source has it: the minifier had dropped the fallback.

### Compatibility

- **The `::after` of the cells is GlassKit's in a table with a chosen row.** The row cannot carry the shape itself: Safari places nothing against a `<tr>` before 2026, so each cell draws its piece.
- **The tint of before for a chosen row:** `--gl-table-selected-bg: color-mix(in srgb, var(--gl-color-primary) 12%, transparent)`, with `--gl-table-selected-border: transparent`, `--gl-table-selected-inset: 0px` and `--gl-table-selected-radius: 0px`.
- **A page with a placeholder colour of its own on `<html>`** sets `--gl-placeholder-on-glass` as well for its cards in the dark theme. A `--gl-placeholder` set in a card, on a field or around it, decides as before.
- **A workaround can go:** a tertiary button turned red with `--gl-ctx-btn-tertiary-bg` and `--gl-ctx-control-text`, an `overscroll-behavior: auto` on these parts, an `align-items: safe center` on the overlay of a dialog, a timer that delays `aria-busy`.
- **No box moves,** but for the label of a busy button in its first 350ms.

## [1.49.0] – 2026-12-24

### Added

- **A control that saves by itself says so, and rests.** `aria-busy="true"` with `aria-disabled="true"`, as a button takes it since 1.47.0, on the input of a toggle, a checkbox and a radio, on a range slider, on a select and on the chosen option of a segmented control. A small ring turns in the part that shows the value: in the thumb, around the tick, the dash, the cross or the dot, in place of the select's chevron, beside the option's label or in place of its icon or its tone dot. So it takes no room, nothing moves, and it needs no label, which a box in a table does not have. The control keeps its colours and the focus. Until now there was `disabled` alone: dimmed, as if it could not be done, and the browser takes the focus from such a control for good. A `<select>` takes no pseudo-element, so a `.glass-input-wrap` around it draws its ring. `--gl-toggle-thumb-ring` colours the ring in the thumb of a toggle; unset it is a dark blue, for the thumb is light in both themes. Under `prefers-reduced-motion` the ring stands still, and `disabled` wins where both are set. That a press changes nothing in the meantime is the page's part, as it is with a button: the docs say how, under [Busy Controls](https://glasskit.jungherz.com/docs.html#busy-controls), and `busy` in GlassKit Elements does it. ([GlassKit Elements #127](https://github.com/JUNGHERZ/GlassKit-Elements/issues/127))

### Fixed

- **A long word breaks in more places:** in a status, in the title of an accordion's item, in the title and the text of an empty state, and in the label of a toggle, a checkbox and a radio. An address or the name of a host ran out of them, 102 to 252px past a box of 320. In a sheet it cut off the text around it and made the whole sheet scroll sideways, and an accordion's item cut off its own title. It is `break-word` in an item that may get narrower than its longest word, not `anywhere`: with that no word counts for the width at all, and beside a longer text or in a table's cell a short message broke letter by letter. A label beside its control never gets narrower than 4em. ([#58](https://github.com/JUNGHERZ/GlassKit/issues/58))
- **The dash of a mixed checkbox and the cross of a denied one stand in the middle of the box.** The hidden tick beside them kept its room and pushed them 6px to the end.
- **Under forced colors a toggle shows its thumb.** The fill of the thumb is a gradient, and those vanish there, so a switch that was on looked like one that was off.

### Compatibility

- **No box moves where every word fits.** Where one did not, the text has a line more now instead of running out.
- **A word still counts in full where the place takes its width from it:** in a grid column of `1fr` or `auto`, and as an item of a flex row. `minmax(0, 1fr)` for the column, or `min-width: 0` for the item, lets it break.
- **An `overflow-wrap` of a page's own for these parts can go.**

## [1.48.1] – 2026-12-24

### Fixed

- **What rests on the page stands out from it again in the dark theme.** 1.48.0 dimmed the page under a card, a list or a field and laid white over it, and the two cancelled each other out: a list came out as bright as the page beside it, darker than the page here and lighter there, and of a card an outline was left. The glass is a curve now, as the one of what floats: `--gl-pane-dim` is `contrast(0.75) brightness(0.72) saturate(2.1)`, `--gl-pane-dim-deep` `contrast(0.8) brightness(0.67) saturate(2.15)`. It lifts the dark parts of the page and holds the bright ones down, so a pane is lighter than the page wherever its text leaves room for that. Where `.glass-bg` is brightest there is none: white at 80 % allows a pane there to be 4 % brighter than the page and no more. There the edge shows the pane, `--gl-pane-edge`: the light that the glass catches along its edge, which has faded where the text begins, and a shade around it. ([#57](https://github.com/JUNGHERZ/GlassKit/issues/57))

  | How far it stands out, on average over `.glass-bg` (at its worst place), CIEDE2000 | 1.47 | 1.48.0 | 1.48.1 |
  |---|---|---|---|
  | `.glass-card` | 8.4 (7.8) | 2.8 (1.7) | 8.6 (6.9) |
  | `.glass-card--glow` | 13.9 (13.5) | 2.3 (0.4) | 11.1 (9.0) |
  | `.glass-list` | 5.3 (4.8) | 1.0 (0.3) | 6.0 (3.6) |
  | an item of an accordion, closed | 6.4 (6.1) | 1.4 (0.6) | 7.1 (4.7) |
  | the same, open | 9.5 (9.1) | 4.1 (2.4) | 7.9 (5.6) |
  | a status | 5.2 (4.9) | 0.9 (0.3) | 5.8 (3.5) |
  | a field | 6.4 (6.1) | 1.4 (0.6) | 7.1 (4.7) |
  | a pane of a split surface | 2.9 (2.2) | 2.0 (1.0) | 7.8 (6.2) |
  | a sheet in the flow of the page | 11.3 (10.8) | 3.3 (2.1) | 7.3 (5.5) |
  | a card in a card | 14.0 (13.8) | 3.2 (2.7) | 4.0 (2.9) |
  | a list in a card | 11.0 (10.5) | 2.0 (1.5) | 4.1 (3.2) |

  Measured by pixels in Chromium, twelve of each in windows of 1440, 834 and 390px, between a strip 4 to 9px inside the edge and one as wide outside. About 1 is the least an eye sees side by side.

- **Text reads as in 1.48.0, 4.5:1 or more over the whole of `.glass-bg`, and the page's colours come through stronger than in 1.47:** 100 % of them under a card and 97 % under a glowing one, where 1.47 let 90 and 73 % through and 1.48.0 let 92 and 82.
- **Glass on glass is a tray in the dark theme.** A list in a card and a card in a card were as bright as the card they lay on. Lighter they cannot be, that card is as bright as its text allows, so they are darker: 16 % black (`--gl-nested-shade`, it was 5) and a tenth of their own white (`--gl-nested-white`, it was 40 %), without a shadow of their own (`--gl-nested-shadow`, new). Text on them reads 5.7:1 or more. `--gl-nested-dim` is `opacity(0)`, no filter: a pane on a pane sees nothing of the page, and Chromium drew the white of the pane below a second time through it, which took a tenth of the page's colour.
- **A glowing card glows again in the dark theme,** by a light along its upper edge, `--gl-card-glow-edge` (new), which has faded where the text begins. The white over the whole card runs from 14 % at the top over 13 and 11 to 8; it was 18, 16, 12 and 8 in 1.48.0.
- **Under forced colors the glass does not dim.** 1.48.0 turned the system's white grey under a card, a list or a field of the dark theme, 196 of 255.

### Changed

- **`--gl-pane-dim-deep` is the glass of everything that carries 14 % white or more:** an open item of an accordion, a field with the focus, a sidebar and a rail that do not float, and a sheet in the flow of the page, beside the glowing card.
- **The well of the controls is 13 % black in the dark theme,** `--gl-dialog-well`, where it was 10: a field on a card, the track of a segmented control, a month. They stand out better from what they lie on.
- **`npm run check:glass` has a third limit, how far a pane at rest stands out** from the page or from the glass it lies on, on average over `.glass-bg` and at its worst place, the light and the shade at its edge included. With 1.48.0 it fails for cards, lists, accordions, fields, sheets and glass on glass. It covers the sidebar now, and counts the light at the edge where it measures text.

### Compatibility

- **All of it is the dark theme.** The light theme looks as it did, and so do the solid and the tinted surfaces, but for the well, which is 3 % darker on them in the dark theme. No box moves.
- **A pane of a page's own,** built from `--gl-surface-1` or `-2` and `var(--gl-pane-dim)`, comes along by itself. For the light at the edge it takes one more layer: `box-shadow: var(--gl-shadow-card), var(--gl-pane-edge, 0 0 transparent), var(--gl-inset-strong)`.
- **On a page darker than `.glass-bg` the panes are lighter than ever before:** the curve lifts the dark parts. On black a card comes out at 47 of 255, where it was 26. `[data-theme="dark"] { --gl-pane-dim: brightness(0.74) saturate(1.38); }` takes the lift out.
- **Over strong colours of a page's own,** brighter than `.glass-bg` is anywhere, text on a pane reads a little less than in 1.48.0 on red, blue and violet, white on a card 4.2:1 where it was 4.8 on `#e8362d`, and a little more on yellow and white, 2.6:1 where it was 2.2 on `#ffd400`; on each of them more than in 1.47. Such a page gives its cards the glass of what floats, as before: `[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }`. Muted text reads 6.2:1 or more there on all of them.
- **The glass of 1.47:** `[data-theme="dark"] { --gl-pane-dim: initial; --gl-pane-dim-deep: initial; --gl-pane-edge: initial; --gl-card-glow-edge: initial; --gl-nested-white: initial; --gl-nested-shade: initial; --gl-nested-dim: initial; --gl-nested-shadow: initial; --gl-sheet-glow-top: initial; --gl-segmented-raised: initial; }`. The one line in the notes of 1.48.0 lacks the three that are new here.

## [1.48.0] – 2026-12-23

### Added

- **The glass of what rests on the page dims it, in the dark theme.** `--gl-pane-dim` is that dimming, `brightness(0.74) saturate(1.38)` behind the blur, and `--gl-pane-dim-deep` the one of a glowing card. The card, the list with its tiles and cards, the accordion, the rows of a table as cards, the status, the fields, the panes of a split surface, a sidebar and a rail that do not float, a sheet in the flow of the page, and a neutral button and badge right on the page take it. They were white over a blurred page, so brighter than the page, and where `.glass-bg` is brightest the text on them fell far below 4.5:1. It reads 4.5:1 or more now over the whole of `.glass-bg`, in 1440, 834 and 390px of width, and nothing dark lies under the glass, so the page's colours stay: 92 % of them come through a card and 82 % a glowing one, where it was 90 and 73 %. ([#54](https://github.com/JUNGHERZ/GlassKit/issues/54))

  | The lowest contrast on `.glass-bg`, dark theme | `.glass-card` | `.glass-card--glow` | list | accordion |
  |---|---|---|---|---|
  | title | 5.0 → 6.8 | 3.5 → 6.5 | 5.3 → 7.3 | 4.5 → 6.1 |
  | `--gl-color-text-muted` | 3.1 → 5.1 | 2.5 → 4.9 | 3.2 → 5.3 | 2.9 → 4.6 |
  | text of the card, second line, answer | 3.4 → 5.5 | 2.8 → 5.5 | 4.2 → 5.8 | 2.9 → 5.0 |
  | the accent as text | 3.3 → 5.0 | 2.7 → 5.3 | 2.6 → 5.3 | 2.3 → 4.7 |
  | red as text | 1.4 → 5.0 | 1.3 → 5.5 | 1.5 → 5.4 | 1.3 → 4.6 |

- **`--gl-color-error-on-glass`, red as text in the dark theme:** the words of a row that deletes, an error below a field, a counter past its limit and the red action of a dialog take a light red, as the rows of a menu have since 1.46.0. `--gl-color-error` itself read 1.0 to 2.7:1 there, and keeps borders and fills. The token is unset in the light theme, where red as text stays as it is, at 3.2 to 4.5:1; `[data-theme="light"] { --gl-color-error-on-glass: var(--gl-color-error-on-surface); }` darkens it.
- **`--gl-ctx-field-bg`,** a hook for the ground of the fields on a surface of your own, beside the other `--gl-ctx-*`.
- **`npm run check:glass` covers what rests on the page as well:** it works out the contrast of text, muted text, accent, red, icons and placeholders on each of these panes, alone and on each other, over the whole of `.glass-bg`, and how much of the page's colour comes through. That may not be less than in 1.47.

### Changed

- **Muted text is white at 80 % in the dark theme,** where it was 65 %, and the chevron of a select with it. On the page itself it read 3.7:1 where that is brightest, 4.8:1 now. The stronger muted text on glass (`--gl-color-text-muted-on-glass`) went from 84 to 86 %, and the text of a card and of an accordion take it.
- **The accent as text has 55 % white in the dark theme,** where it had 40 %, and takes that tone on the page too: the value of a range, an accent row in a bare list, a link in `.glass-prose`. The primary itself read 3.1:1 there. Icons and lines keep the primary.
- **A glowing card shines less in the dark theme:** its gradient runs from 18 % white at the top over 16 and 12 to 8 %, where it was 32, 22, 14 and 8. Modals and sheets keep their light: `--gl-dialog-glow-top` is a value of its own now, no longer the card's middle one.
- **Glass on glass is a thinner pane in the dark theme.** A list in a card, a card in a card each laid their white over the page's colour once more, and white read 3.4:1 on a card in a card, muted text 1.8:1 on a card in a glowing one; now it is 6.7 and 4.9:1. A pane on other glass keeps 40 % of its white now, under 5 % black, and is as bright as the one it lies on, at any depth. `--gl-nested-white`, `--gl-nested-shade` and `--gl-nested-dim` hold it, `--gl-nested-primary-text` the accent on it.
- **A sheet in the flow of the page (`.glass-sheet--inline`) takes a card's glass in the dark theme.** It had the glass of a dialog, without the overlay that darkens the page under one, and its title read 4.1:1; 6.4:1 now. Its glow starts at 14 % white instead of 22 (`--gl-sheet-glow-top`).
- **Two more labels read in the dark theme:** the chosen option of a segmented control right on the page, 4.3 → 4.7:1, with 19 % white instead of 22 (`--gl-segmented-raised`), and the active row of a sidebar in a card, 2.6 → 4.7:1, since the sidebar is a thinner pane there.
- **`--gl-split-scrim` is unset.** The panes of a split surface lay on 25 % black in the dark theme, and 67 % of the page's colour came through. Their glass dims by itself now, and it is 92 %. The hook stays, for a ground of your own.

### Fixed

- **Placeholders can be read.** `--gl-placeholder` is the muted text in both themes. A placeholder carries the format or an example, and at 35 % white and 30 % ink it read 1.6 to 1.9:1; now it is 4.5:1 or more. ([#55](https://github.com/JUNGHERZ/GlassKit/issues/55))
- **A field on a card is no longer the brightest spot of it.** In the dark theme it was lighter than its card, and lighter again with the focus, just when somebody reads its placeholder. It lies in a well now, as the other controls on glass do since 1.42.0, with the focus too, which the ring and the edge show. The same for text area, select and chip field, and for the page field of a pager. ([#55](https://github.com/JUNGHERZ/GlassKit/issues/55))

### Compatibility

- **The dark theme looks different** wherever cards, lists, accordions, fields, status notes, tables as cards, split surfaces, fixed sidebars and sheets in the page stand: darker panes, the page's colours as strong as before, brighter muted text. No box moves. In the light theme the placeholders are all that changes.
- **What a project did against pale text on cards can go:** a scrim or a ground under them, `--gl-split-scrim`, muted text, placeholders and error texts in tones of its own.
- **A `backdrop-filter` of your own on `.glass-card`** or another of these panes takes the place of the dimming. `--gl-blur` and `--gl-blur-light` set the strength of the blur.
- **`--gl-surface-1` to `-3` have to be colours.** They are mixed now, and a gradient in one of them leaves the pane without a ground.
- **A page that may be bright anywhere in the dark theme,** a photo of your own, was never dark enough for cards. `[data-theme="dark"] { --gl-pane-dim: var(--gl-float-dim-deep); --gl-pane-dim-deep: var(--gl-float-dim-deep); }` gives them the glass of what floats, and text reads 5.7:1 or more over white. A bright yellow or orange page loses a little of its colour under every glass that dims: it has no more to give than its brightness.
- **`data-surface="tint"` has no glass, and nothing dims there.** Muted text on its cards gained with the lighter tones, 3.3 → 4.1:1 on the brightest part of `.glass-bg`; a tint is meant for a page's own, darker ground.
- **The glass of 1.47:** `[data-theme="dark"] { --gl-pane-dim: initial; --gl-pane-dim-deep: initial; --gl-nested-white: initial; --gl-nested-shade: initial; --gl-nested-dim: initial; --gl-sheet-glow-top: initial; --gl-segmented-raised: initial; }`.

## [1.47.0] – 2026-12-23

### Added

- **A button says that it works:** `aria-busy="true"` on a `.glass-btn` and on a `.glass-modal__action`, with `aria-disabled="true"`. A ring turns beside the label, or in place of a `<svg>`, in the colour of the label, and the button keeps its width, its colours and the focus. Until now there was `disabled` alone: dimmed, as if it could not be done, and the browser takes the focus from such a button for good. Under `prefers-reduced-motion` the ring stands still. ([GlassKit Elements #125](https://github.com/JUNGHERZ/GlassKit-Elements/issues/125))
- **Words that stay in sight while a list is a drop target:** `.glass-list__drop` as the list's first child, with `.glass-list__drop-label` in it. While the list carries `.is-sort-inside`, the words stand at the top edge of what is in sight of it, right under its header, and stay there while the column scrolls. `--gl-list-drop-label-top` (8px) is their distance from the top of what scrolls, more of it where a bar lies over the list there. `<glk-list drop="list">` of GlassKit Elements brings the element along. ([#53](https://github.com/JUNGHERZ/GlassKit/issues/53))

### Fixed

- **What a drop onto a whole list does can be read.** `data-drop-label` stood in the middle of the list, on one line: out of sight in a column longer than the screen, under the dragged item in a short one, cut off in a narrow one. It stands at the list's top now, and a longer text takes a second line. Where a list may be higher than the screen, `.glass-list__drop` keeps the words in sight; in one hardly higher than they are, an empty column, they stand in its middle. ([#53](https://github.com/JUNGHERZ/GlassKit/issues/53))
- **Beside a chosen row, hover, press and the keyboard's ring have its shape.** The chosen row is a pill inside the row, the one under the pointer was a square bar across it, and a click made it jump from one to the other. In a list with a chosen row all of them take the pill's place and its corners, and `--gl-list-item-selected-inset` and `-radius` shape them too. The ring runs along the pill, on the chosen row as well, which keeps its light and its shadow under it. A list without a chosen row keeps the bar, tiles and cards keep their own. ([#49](https://github.com/JUNGHERZ/GlassKit/issues/49))
- **A long word breaks in a dialog and in a sheet.** The name of a file, an address or a German compound ran out of the panel, in a sheet under the close button, and the panel scrolled sideways. The title breaks where it has to now, with the lines above and below it, and so does a text in the body, while a table or a row of controls there keeps the width its words need. Where a badge leaves the title of a sheet next to nothing, its words stay whole up to 12rem and run under the badge, as before, so that it does not stand there letter by letter. ([#50](https://github.com/JUNGHERZ/GlassKit/issues/50))
- **The actions of a dialog grow with their label.** They had a fixed height, and the card cut off the third line of a label, from the fourth on whole lines. `--gl-modal-action-height` is the least height now, and a label keeps 4px above and below it and 8px at its sides. Actions whose longest words do not fit side by side, two names of files, stand below each other with a line between them, where the second one was pushed out of the card. ([#56](https://github.com/JUNGHERZ/GlassKit/issues/56))
- **A select with an option longer than the field** no longer makes the sheet or the page around it scroll sideways in Safari. ([#51](https://github.com/JUNGHERZ/GlassKit/issues/51))
- **The target of a code block's copy button** lies within the block. It reached 5px past its end, and a box around the block scrolled sideways for it. It is 44px wide and high now, where it was 42px. ([#52](https://github.com/JUNGHERZ/GlassKit/issues/52))
- **The drop of a `--droplet` row stays on its item** when the row changes its order. It stood at the old place until the next choice, beside the tab or the option it belongs to.

### Compatibility

- **`data-drop-label` stands at the top of its list,** not in the middle. A `top`, a `transform` or a `white-space` of your own on the list's `::after` belongs to the old place.
- **A colour of your own for the row under the pointer** paints the whole row as before, under the pill. Beside a chosen row it belongs on the row's `::before`.
- **A list that is lit as a drop target** cuts with `overflow: clip` instead of `hidden` for that time. It looks the same and is no scroll container, so what sticks in it holds to the box that scrolls.
- **A label in a dialog that just filled its action,** 154 to 170px wide beside another one, stands on two lines now, in the same height.
- **What can go:** an `overflow-wrap` of your own on the title or the body of a sheet or a dialog, `overflow: hidden` on a select or on the box around it, `height: auto` on a dialog's actions, a pill of your own under the pointer, and a spinner of your own in a button.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Long words:** a title of 83 letters without a space in a sheet and in a dialog, at 390 and at 900 px: the panel's content was 829 and 833px wide and is as wide as the panel now, 388, 558 and 338px.
- **The actions:** nine sets of labels, of one to ten lines, in both densities. Three lines were cut off by 2 to 8px, in the compact density by 10 to 16px, ten lines by up to 156px. Nothing is cut off now. One and two lines keep 52 and 44px; in Firefox two lines in the compact density take 48px.
- **Sideways:** around the select of the issue 693px of content in a box of 370px in WebKit, 370px now; around a code block 305 in 300px, 300px now, in both writing directions.
- **The words of a drop:** a list, cards, tiles, a bare and an empty list, at rest, lit and refused: every item keeps its box with the new element in the list as without it.
- **The drop:** 36 segmented rows, tab bars and rails whose items changed places. Where the order changed, it stood up to 623px beside its option; it is on it now, without a journey. A tap still sends it on its way as before.
- **Busy buttons:** 80 of them, in every variant and size, in both themes, both densities and both writing directions: each is as wide and as high with the ring as without it.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box, but for two lines of a sheet's head in the docs at 390px. A badge leaves them 20px there, and they are as wide as their longest word now, not as those 20px; the words stand where they stood.

---

## [1.46.1] – 2026-12-22

### Fixed

- **An upright floating tab bar with a drop shows one selection.** With `--floating` and `--vertical`, a rail included, the active item had a dark disc of its own under the drop, which is that disc already. The tab just tapped turned dark at once, ahead of the drop, and at rest the two lay on each other, almost black in the dark theme; the same while the drop was dragged. Under a placed drop the item has no surface of its own now, as in the bar at the bottom. Without a drop, and until it is placed, it keeps its disc. ([#47](https://github.com/JUNGHERZ/GlassKit/issues/47))
- **The tab bar stays clear of the buttons in a bottom safe area.** The floating bar let 13px of any safe area lie under it. For the line of an iPhone's home indicator that is right; under the three buttons of Android, 48px high, it lay with its lower part. What the safe area holds decides now: into one of up to 34px the bar reaches, on a taller one it rests, whatever `--gl-tab-bar-floating-sink` says, and `.glass-bg--has-tab-bar-floating` keeps the matching room. The bar at the window's edge had the same fault, and worse: its labels lay under the buttons altogether. It grows over them until icon and label are clear, from 82 to 104px at 48px, and `.glass-bg--has-tab-bar` with it. ([#48](https://github.com/JUNGHERZ/GlassKit/issues/48))
- **A list that takes a drop as a whole lights up with round corners.** Cards, tiles and bare lists have no corners of their own, so the tint of `.is-sort-inside` and `.is-sort-refused` was a square box behind the round cards, and its ring ran under their edges. While it is lit, such a list takes the cards' corners, and around cards and tiles the ring stands 4px off, with the tint in the room between; an empty list of cards too. Nothing moves for it, and a column that scrolls gets nothing more to scroll. ([#46](https://github.com/JUNGHERZ/GlassKit/issues/46))

### Changed

- **The floating bar keeps one distance over every line,** 21px, or the height of the safe area where that is lower. On an iPhone nothing changes: 21px in portrait and 20px in landscape. Over the gestures of Android (24px) and on an iPad (25px) it is 21px in both orientations now, where it was 16px in portrait and the whole safe area in landscape. A `--gl-tab-bar-floating-sink` of your own counts as before up to 34px.

### Compatibility

- **What can go:** a `background: none` of your own on the active item of an upright floating bar with a drop, a `bottom` or a `--gl-tab-bar-floating-sink` that lifted the bar over Android's buttons, and a `border-radius` of your own on a lit list of cards.
- **A `height` of your own on `.glass-tab-bar`** still wins, and then the bar does not grow over buttons in the safe area. `--gl-tab-bar-height` sets the height and lets it grow. Room that a page keeps for the bar with that token stays at its value; `.glass-bg--has-tab-bar` follows the bar.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The drop:** nine layouts of the bar, at the bottom, at the top and upright, docked and floating, rails with and without labels, in both themes, before a tap, on the way and at rest: no item paints anything under a drop, where three layouts did. The nine without a drop paint what they painted.
- **The distances:** the dock, the bar and the page's room for each over 20 heights of a safe area from 0 to 80px, with 12 sets of the tokens, with `glasskit.css` and `glasskit.min.css`: 5,760 values, each as the rule says. On an iPhone 17 with iOS 26.3, in the simulator, dock, bar and room are what they were, in portrait and in landscape.
- **Unchanged:** on the docs and the showcase, in both themes, at 1280 and at 390 px, the background of the active item in an upright floating bar with a drop is the only computed property that differs from 1.46.0; `glasskit.css` and `glasskit.min.css` give the same. On the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box.

---

## [1.46.0] – 2026-12-22

### Changed

- **The glass shows again.** GlassKit is called GlassKit because it is glass: what lies under a tab bar, a menu or a toast shines through, blurred and in its own colours. 1.45.0 had laid a ground of 92 % under everything that floats, so that its text reads over any content. It read, and of the page's colour 7 % were left at best: a menu over a colourful page was a flat dark pane. The glass dims what lies under it instead, as Apple's Liquid Glass does, with three filters after the blur (`--gl-float-dim`): `contrast()` draws white and black together, `brightness()` takes both down, in the light theme up, and `saturate()` gives the colours back. In the dark theme 62 % of the page's colour come through now, in the light one 36 %, and text still reads 4.5:1 or more over a white document, a black page, strong colours and photos. The light at the edges, faint on the dark ground, shows again as well.
- **All that floats is the same glass:** the tab bar and its accessory, menu, popover, toast, a modeless sheet and the row a drag carries; the tooltip, the list of a month's day and the suggestions of a chip field, which had grounds of their own, are too. The bar at the window's edge, the popover and the modeless sheet take a deeper one (`--gl-float-dim-deep`, 44 and 31 %), since they hold accent labels without a disc of their own or a page's own content. A sidebar and a rail that do not float stand beside the content and keep the clear glass.
- **What stands on it takes tones for this glass:** muted text, icons and the labels of controls are stronger. "Delete" in a menu stands on a calm darker row, in the light theme on a lighter one, since no red reads on the glass itself. The icon of a toast takes the tone its action has, the check in a menu the lighter accent, and a link in a popover the accent of links on a card. The row under the pointer is darker with a light edge, where a lighter one took its text to 3.9:1.
- **Below the active tab of a floating bar lies a disc,** `--gl-tab-bar-selected-bg`: smoked glass in the dark theme, deeper than before, white in the light one. The light behind the icon is softer for it.
- **The floating bar stands where Apple's does.** On an iPhone it is 21px above the edge in portrait and 20px in landscape, as the bars of iOS 26 are, where it was 30 and 26px. `--gl-tab-bar-floating-sink` is 29px and 16px unset (20px and 10px before), and `.glass-bg--has-tab-bar-floating` keeps the matching room. Without a safe area nothing changes: 16px.
- **The capsule in docs and showcase** lies on that disc instead of a light tint of the text colour, on which GlassKit's orange reads 1.9:1 now.

### Added

- **The tokens of that glass:** `--gl-float-dim` and `-dim-deep`, `--gl-float-sheen` and `-sheen-deep` (the white on it, mixed from the surfaces), `--gl-float-rim`, `-rim-flat` and `--gl-float-border`, `--gl-float-scrim`, `--gl-float-well` and `--gl-float-hover`; `--gl-color-text-muted-on-float`, `--gl-icon-on-float`, `--gl-color-error-on-float` and `--gl-color-success-on-float`; `--gl-tab-bar-selected-bg` and `--gl-tab-bar-spotlight-strength`.
- **`npm run check:glass`,** the rule as a check: it works out from the shipped values how text and icons read on the glass over 16 page colours and how much of the page's colour comes through. It fails when either slips, when a part that floats gets a ground of its own, and when the filters hold something iOS drops or browsers clip differently. It runs before every deploy and every release. `CLAUDE.md` holds the rule in words.

### Fixed

- **Text that 1.45 left behind over a white page in the dark theme:** the title of a month's day list read 1.2:1 and its items 3.0:1, the second line of a chip field's suggestion 2.7:1 and its icon 1.8:1, a list row that deletes in a popover 2.3:1, the icon of an error toast 2.4:1, a tooltip's second line 3.7:1. Over a black page in the light theme the icon of a warning toast read 1.9:1 and the check in a menu 2.4:1. Text reads 4.5:1 or more now and icons 3:1 or more; the figures are below.
- **A modeless sheet shows its glass while it slides in.** Its overlay faded, and an ancestor with an opacity below 1 cuts the glass off from the page. The panel fades itself now.

### Compatibility

- **What floats looks different,** in both themes. `:root { --gl-float-ground: color-mix(in srgb, var(--gl-color-bg-dark) 92%, transparent); }` brings the ground of 1.45 back, a smaller share gives a denser glass. `:root, [data-theme] { --gl-float-dim: brightness(1); --gl-float-dim-deep: brightness(1); }` leaves the page behind the glass as bright as it is, for a page with nothing but its own background there.
- **What can go:** a `--gl-float-ground`, `--gl-tab-bar-ground` or a background of your own that was there because 1.45 had turned the glass into a pane, `transparent` first of all. Inside other glass, a menu in a card, `transparent` takes away the scrim that such a menu needs. A `--gl-tab-bar-floating-sink` that only moved the bar down can go too; one that stays keeps its value.
- **Look at a surface of your own behind the active tab.** A light capsule (`--gl-tab-bar-active-bg` as a tint of the text colour) reads less on this glass: `var(--gl-tab-bar-selected-bg)` is the one that carries an accent label.
- **Let a menu or a popover fade itself, not a wrapper around it.** An ancestor with an opacity below 1, a `filter`, a `mask`, a `clip-path`, a `mix-blend-mode` or a `backdrop-filter` of its own cuts the glass off, in Chrome also while an opacity animation runs on it. There was a ground to read on in 1.45; now there is nothing to dim. The top layer (`popover`) sees the page from anywhere. In GlassKit's own glass a scrim lies under the menu by itself; around a wrapper of your own that keeps its filter, set `--gl-float-ground: var(--gl-float-scrim)`.
- **Text in your accent keeps your accent.** In GlassKit's own orange it reads 1.9 to 2.6:1 in the light theme, over a black page a little less in a popover and in the bar at the window's edge (2.0 and 1.9:1) than on the ground of 1.45 (2.4 and 2.2:1). `--gl-color-primary-text: var(--gl-color-primary-on-surface)` reads.
- **Solid and tint surfaces and reduced transparency** keep their opaque panes, on `--gl-color-bg-dark` as before; only the inks above changed there. A browser that cannot filter what lies behind an element keeps the ground of 1.45.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The text's colour against the pixels right beside it,** in Chromium, 97 kinds of text and icon on 20 floating parts over 19 grounds: white, black, grey, six strong colours, the page itself, a white document, a light and a dark photo, coloured tiles. The lowest of each, 1.45.1 and 1.46.0:

  | Text or icon | Dark theme | Light theme |
  |---|---|---|
  | Floating bar, inactive label | 7.1 → 4.8 | 4.8 → 5.2 |
  | Floating bar, inactive icon | 4.2 → 3.9 | 4.5 → 3.7 |
  | Floating bar, active label, GlassKit's orange | 4.6 → 5.1 | 2.0 → 2.3 |
  | Menu, label | 6.2 → 5.0 | 13.4 → 7.9 |
  | Menu, "Delete" | 4.1 → 4.9 | 5.7 → 5.3 |
  | Menu, shortcut | 3.7 → 4.9 | 5.0 → 4.9 |
  | Popover, text | 8.2 → 9.6 | 13.4 → 11.0 |
  | Popover, muted text | 4.5 → 9.0 | 5.0 → 6.4 |
  | Popover, a list row that deletes | 2.3 → 6.3 | 4.1 → 5.0 |
  | Toast, text | 8.3 → 4.8 | 13.0 → 8.8 |
  | Toast, error icon | 2.4 → 3.1 | 4.0 → 4.3 |
  | Tooltip, second line | 3.7 → 4.8 | 3.9 → 5.4 |
  | Month, title of the day's list | 1.2 → 9.7 | 8.0 → 12.4 |
  | Chip field, second line of a suggestion | 2.7 → 4.9 | 4.0 → 4.9 |

  In the dark theme every one of the 97 reads 4.5:1, as an icon 3:1, or more. In the light theme what is in the accent does not.
- **On an iPhone 17 with iOS 26.3,** in the simulator: the glass of a menu in the top layer, a menu in a card, a popover, a toast and the floating bar, in both themes, and the bar's distance from the edge, 21px and 20px.
- **The same in every engine:** the filters, the sheen, the light and the ground of all 20 parts compute to the same values, and with `glasskit.css` and `glasskit.min.css` no computed property of the 12,947 boxes of docs and showcase differs, in both themes, at 1280 and at 390 px.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box in each engine; in forced colours what floats is opaque, in the system's colours.

---

## [1.45.1] – 2026-12-22

### Fixed

- **The dots in front of a month's items show in the light theme.** With `glasskit.min.css`, and so in GlassKit Elements, an item of `.glass-month` had a gap where its dot belongs, since the month came in 1.44.0. The light theme leaves `--gl-tone-lift` unset, and the minifier had written the fallback `0%` of the dot's colour as `0`, which `color-mix()` refuses: the whole colour was gone. The fallback is `calc(0%)` now, which the minifier leaves alone. The dark theme and `glasskit.css` always showed the dots.
- **The sheet of a split surface stays within the panes' corners.** On a narrow `.glass-split` the details open as a sheet over the work area. The layer that holds the sheet cuts its shadow at the edges of the surface, and it was a rectangle: the shadow showed in the corners that the rounded panes leave free, as a faint square behind them. `.glass-split__sheet` has the corners of the panes now.

### Compatibility

- **A `--gl-tone-lift: 0%` of your own in the light theme,** which brought the dots back, can go.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The dots:** the five tones, an item without a tone and one with a colour of its own, in the light theme on glass and under `data-surface="solid"` and `"tint"`: none had a dot; now each reads 3.9:1 or more against its item, the yellow one the least. In the dark theme they read 6.7:1 or more, as before.
- **The corners:** the sheet at the end and from below, left to right, right to left and beside a rail, in both themes: outside the panes' rounded corners it changed 82 to 164 pixels by up to 9 of 255; now none.
- **The minified file:** on the docs and the showcase in both themes, at 1280 and at 390 px, every computed property of all 12,895 boxes, pseudo-elements included, is the same with `glasskit.css` and `glasskit.min.css`. In 1.45.0 the dots were the only difference.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every element keeps its box in each engine.

---

## [1.45.0] – 2026-12-22

### Added

- **The system's wish for less transparency is honoured.** Whoever turned on "Reduce transparency" on macOS or turned off "Transparency effects" on Windows still got every pane see-through and blurred. Under `prefers-reduced-transparency: reduce` a page now takes the look of `data-surface="solid"` by itself, in both themes and in nested ones, without setting anything. A page with `data-surface="tint"` turns solid as well, and a blur behind dialogs (`--gl-blur-overlay`) goes too. The reader's wish wins over a page's own see-through values, which without their blur would read worse than the glass did. `data-surface="glass"` on `<html>` keeps the glass, for a page that answers the setting itself. GlassKit Elements follows by inheritance. ([#43](https://github.com/JUNGHERZ/GlassKit/issues/43))
- **Tokens for what is chosen and for muted text on glass:** `--gl-selected-bg` and `--gl-selected-shadow`, the look of a chosen row and of a tab bar's drop in the dark theme; `--gl-color-text-muted-on-glass`, the muted text of list and tree rows on glass, with the hook `--gl-ctx-text-muted`. ([#44](https://github.com/JUNGHERZ/GlassKit/issues/44))
- **`--gl-float-ground` and `--gl-tab-bar-ground`:** what the glass of everything that floats lies on, and that of the tab bar alone, on the page or on one element. `transparent` leaves the clear glass, for a page that has nothing but its own background under them. ([#45](https://github.com/JUNGHERZ/GlassKit/issues/45))
- **`--gl-ground-opacity` and `--gl-droplet-saturate`**, set by the solid and tint presets: the tooltip (80 % opaque on glass), the ground of what floats (92 %) and the sticky header and foot of a table (94 %) are fully opaque there, and a drop does not colour the bar behind it.

### Fixed

- **The tab bar and everything else that floats can be read over any content.** Their glass is a white tint over a blur, as bright as whatever lies under it. A tab bar always has foreign content under it: over a white document in the dark theme its inactive labels read 1.0:1 and the active one 1.8:1, over a dark photo in the light theme 2.2 and 1.2:1. The glass lies on a ground now, the issue's first suggestion: `--gl-color-bg-dark` at 92 %, where every label reads 4.5:1 over white in the dark theme. With the 70 % of the issue's example they read 2.4 to 4.0:1 there. The inactive tabs take stronger tones for it, on the page as well: the icon `--gl-icon-default`, the label the muted text, where both took `--gl-icon-muted`, 3.5:1 on the page. In the dark theme the spotlight of a floating bar shines on smoked glass, as the drop does. The accessory, a popover, a menu, a modeless sheet and the row a drag carries had the same fault and lie on the same ground, and so does the toast, whose ground was 80 % since 1.42.0. A sidebar and a rail that do not float stand beside the content and keep the clear glass. The tooltip and the sticky header of a table were legible over any content already. A modal and a sheet with its scrim keep their glass, since the scrim holds the content back: over white in the dark theme and over black in the light one their titles read 5.6:1 or more, but their text can fall to 3.5:1 and a modal's button to 2.7:1. ([#45](https://github.com/JUNGHERZ/GlassKit/issues/45))
- **What is chosen can be read in the dark theme.** The chosen row of a list and a tree, the active row of a sidebar and the drop of a tab bar were raised glass, the brightest spot of the page: the accent label on the drop read 1.9:1, the second line of a chosen row 2.7 to 3.2:1. They lie on smoked glass with a rim now, and both read above 4.5:1. The second line, the value and the end of a list row and the end of a tree row take a stronger muted tone on glass, 4.9:1 where they read 3.7:1. The light in the drop is fainter in the dark theme, since it lies under the label. In the light theme the selection stays as it was. ([#44](https://github.com/JUNGHERZ/GlassKit/issues/44))
- **Icons in the primary button are lines, as in the other variants.** `.glass-btn--primary` filled its icons and drew no stroke. An open line has no area to fill: a plus was not there, an arrow was a small triangle, a check a wedge. A solid icon takes `.glass-icon--fill`, which reaches a slotted svg as well now. An svg with a `fill` attribute of its own other than `none` stays solid. ([#42](https://github.com/JUNGHERZ/GlassKit/issues/42))
- **The invisible input of toggle, checkbox and radio scrolls with its control.** It is laid over the box and was positioned against the next positioned box outside. In a scrolling box without a position of its own (a table that scrolls sideways, a split's body, a pane in a card) it stayed behind while the control scrolled away, invisible and taking the clicks on what had moved there. The control holds its input now, in any box that scrolls, and `.glass-table-wrap` holds what is positioned in its cells. The body of a split keeps no position of its own, which the issue suggested first: a contained sheet in it would scroll away with the content instead of staying in its pane. The columns of a table that stay while it scrolls lie at `z-index: 2`, so a control passing under them does not take their clicks. ([#41](https://github.com/JUNGHERZ/GlassKit/issues/41))
- **Under `data-surface="tint"` a menu lets nothing through,** nor does the row a drag carries or the upper edge of a modal and a sheet in the dark theme. The page shone through them unblurred, while the other panels were opaque.
- **A menu, a popover and a tooltip opened inside `.glass-modal--media` are dark in the light theme too.** Their text took the dark values set there and lay on the light theme's ground, white on white, since 1.43.0.

### Compatibility

- **What floats looks different.** In the dark theme a tab bar, a popover, a menu and a modeless sheet are smoked glass and let less of the content through; in the light theme you see it over dark content only. `--gl-float-ground: transparent` brings the clear glass back. The inactive tabs are stronger in both themes: `--gl-tab-bar-color: var(--gl-icon-muted)` with `--gl-tab-bar-hover-color: var(--gl-icon-default)` gives the paler ones, which [#19](https://github.com/JUNGHERZ/GlassKit/issues/19) had left as they were. `--gl-tab-bar-active-bg: none` takes the smoked glass away from under the spotlight, for a bar that turned the spotlight off. A darker background of your own under a bar, a popover or a menu can go.
- **Check solid icons in primary buttons.** A closed shape without the class or a `fill` attribute on the svg shows as an outline now, a play triangle for example: add `class="glass-icon--fill"`. An svg whose shapes carry a fill of their own needs the class too, or it gets a stroke as well. A rule of your own that turned these icons into lines can go.
- **The selection looks different in the dark theme.** `[data-theme="dark"] { --gl-selected-bg: initial; --gl-selected-shadow: initial; }` brings the raised glass back. Surfaces a page set itself (`--gl-list-item-selected-bg`, `--gl-tree-selected-bg`, `--gl-tab-bar-active-bg`) stay; look at them once more, as `--gl-selected-shadow` adds a rim to them unless their own shadow is set.
- **Set `--gl-color-bg-dark` and `--gl-color-bg-mid` to your page's ground** if the page has a background of its own. What floats lies on the first; the opaque surfaces are mixed over the second, now also for readers with reduced transparency. A `blur()` of your own takes `var(--gl-blur-soft)` to go with the others.
- **`position: relative` around controls that scroll,** the workaround of #41, can go. **Absolutely positioned parts of your own** in a table's wrap stand against the wrap now. A bar of your own that sticks above toggles, checkboxes or radios takes `z-index: 2` or more.
- **Other muted text on a card keeps its tone,** 3.7:1 in the dark theme where the background is brightest; take `--gl-color-text-muted-on-glass` where it matters.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's case (#45):** the docked, the floating, the upright and the top bar, with and without the drop, the text's colour against the pixels behind its middle, before and after in all three engines:

  | Text | Over | Before | After |
  |---|---|---|---|
  | Inactive label | white, dark theme | 1.0 | 6.7 – 7.4 |
  | Inactive label | black, light theme | 2.1 – 2.3 | 4.8 – 4.9 |
  | Inactive label | the page, dark theme | 2.4 – 3.6 | 8.0 – 9.1 |
  | Inactive label | the page, light theme | 3.4 – 3.5 | 5.0 – 5.1 |
  | Inactive icon | white, dark theme | 1.0 | 4.3 – 4.4 |
  | Inactive icon | black, light theme | 2.2 – 2.5 | 4.4 – 4.5 |
  | Active label, GlassKit's orange | white, dark theme | 1.8 – 2.0 | 4.5 – 7.1 |
  | Active label, GlassKit's orange | black, light theme | 1.1 – 2.4 | 2.0 – 2.6 |

  The active tab keeps your accent: GlassKit's own orange reads 2.2 to 2.6:1 in the light theme on the page as well, so a light theme sets `--gl-tab-bar-active-color` or `--gl-color-primary-text`, as [#19](https://github.com/JUNGHERZ/GlassKit/issues/19) settled. Over white in the dark theme the text of a popover, a menu, a modeless sheet and a dragged row went from 1.0:1 to 7.5:1 or more, their muted text to 4.5:1, a menu's "Delete" to 4.1:1.
- **The issue's page (#44)** at 1440×700, the text's colour against the pixels behind its middle, before and after:

  | Text | Chromium | WebKit | Firefox |
  |---|---|---|---|
  | Active tab's label on the drop | 1.89 → 7.14 | 2.30 → 7.18 | 2.37 → 7.18 |
  | Chosen row, second line, on the page | 3.15 → 8.49 | 3.12 → 8.58 | 3.15 → 8.61 |
  | Chosen row, second line, in a card | 2.74 → 7.35 | 2.69 → 7.27 | 2.74 → 7.35 |
  | Chosen row, title, in a card | 4.20 → 8.89 | 4.15 → 8.78 | 4.21 → 8.92 |
  | Other row, second line, in a card | 3.69 → 4.99 | 3.65 → 4.92 | 3.65 → 4.93 |

- **Reduced transparency (#43):** on the docs and the showcase of GlassKit and of GlassKit Elements in both themes, shadow roots and pseudo-elements included, every element has the computed look it has under `data-surface="solid"`, a tint demo in the docs aside, which turns solid as described. Checked in Chromium and, with its preference switched on, in Firefox. WebKit does not know the media feature, and there nothing changes.
- **The issue's case (#41):** scrolled by 150 px, the inputs of toggle, checkbox and radio stood that far from their controls in a table, a split and a pane; now 0 px in all seven cases in each engine, and 189 variants of the three controls keep every box.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every one of the 24,984 elements keeps its box in each engine, icons in primary buttons aside. In the light theme two pages with the kit's parts render pixel for pixel as before outside what floats, a drop on tint surfaces aside, which no longer deepens the colour behind it in Chromium.

---

## [1.44.5] – 2026-12-17

### Fixed

- **`.glass-bg` no longer scrolls on its own.** Its `overflow-x: hidden` made it a scroll container, `overflow-y` computing to `auto` beside it. On a wide, short window the rotated light streak of its `::before` reached past its lower edge and gave the background a scroll range of its own under an app shell as high as the window: 19 px at 1440×560, 37 px at 1920×700. A wheel or a swipe over the page could scroll the background by that much, `position: sticky` inside held to the background and never stuck, and `scrollIntoView({ inline: 'center' })` moved the background sideways. `.glass-bg` has `overflow: clip` now, as the issue suggested: its decorations are cut at its edges both ways, and the page alone scrolls. On `<html>` and `<body>` the class keeps `overflow-x: hidden`, as it does in a browser without `overflow: clip` (Safari before 16): there the overflow goes to the window, and clip would stop the page from scrolling. ([#40](https://github.com/JUNGHERZ/GlassKit/issues/40))
- **A `--scroll` segmented row that fits shows the shadow under its chosen option.** A scroll box clips at its padding, so the shadow under the chosen option — and under the drop of `--droplet`, `0 4px 14px` — ended at the row's lower edge though nothing scrolled. `.glass-segmented--scroll[data-fits]` clips nothing; GlassKit Elements 1.44.5 marks the row so while every option fits, as it marks `data-more-start` and `data-more-end`. The issue suggested clipping only while one of those is set, but a row of plain markup has no script to set them and would never scroll; without `data-fits` the row stays a scroll box. With `--droplet` a row that fits takes the drag from any option, as a row without `--scroll` does. ([#39](https://github.com/JUNGHERZ/GlassKit/issues/39))

### Compatibility

- **A sticky element inside `.glass-bg` sticks now,** to the window. An `overflow: clip` on `.glass-bg` in a project's own stylesheet, the workaround of #40, can go.
- **What runs past the end of `.glass-bg` is cut there,** as it was at its sides: a box of your own with `position: absolute` below the content gave the background a scroll range before. Keep such a box inside the background, or open it in the top layer (`[popover]`).
- **`.glass-segmented--scroll` has `min-width: 0`.** As a scroll box it could shrink in a flex or grid row already; a row that fits and clips nothing still can, so the script sees when it stops fitting.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's case (#40):** `<div class="glass-bg"><main style="height: 100vh">` had a scroll range of its own of 19 px at 1440×560 and of 37 px at 1920×700 in each engine; now none, and a `scrollTop` set on it stays 0. In a background 3000 px tall, a sticky header stood 1000 px above the window after a scroll of 1000 px, now at its top. `scrollIntoView({ inline: 'center' })` in a strip at the window's right edge moved the background 541 px sideways, now not at all, and the strip still scrolls to the box. On `<body class="glass-bg">` and `<html class="glass-bg">` the page scrolls with the wheel as before.
- **The issue's case (#39):** GlassKit Elements' `<glk-segmented overflow="scroll">` with three options in a row 600 px wide, with and without `droplet`: below the chosen option the shadow shows now as below a row without `overflow`, where it ended at the row's edge, and no box moves. Too narrow, the row scrolls, fades its edges and keeps the chosen option in view as before, also after it fit, at every width from 150 to 900 px.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages, at 1440×900 and at 390×844, every one of the 24,950 elements keeps its box in each engine.

---

## [1.44.4] – 2026-12-14

### Fixed

- **A sheet and a modal no longer scroll their panel past the body.** `.glass-sheet__body` and `.glass-modal__body` hold what is absolutely positioned in them: they are `position: relative`. The panel is a containing block — the sheet through its `backdrop-filter`, the modal through `position` — and the scrolling body was not. So a visually hidden text (a field's name with `label-hidden`, a control's live region, the status texts of several GlassKit Elements) and the input laid over a checkbox's box stood against the panel, at their places in the body's content. Far down a long form they gave the panel a scroll range of its own: past the body's end a wheel or a swipe scrolled the title and the first fields out of view, and a focus could shift a modal's frame the same way. ([GlassKit-Elements #107](https://github.com/JUNGHERZ/GlassKit-Elements/issues/107))

### Compatibility

- **A part of your own inside a sheet's or a modal's body with `position: absolute` and offsets** now stands against the body, no longer against the panel. The workaround of GlassKit-Elements #107, `::part(body) { position: relative; }`, can go.
- **A scrolling pane of your own around a form** needs the same, `position: relative`; the docs and SKILL.md say so now.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, with GlassKit Elements built on this release:
- **The issue's case:** a side sheet, a sheet from below and a modal whose body scrolls, each with ten `glk-input`, a `glk-segmented` and a `glk-checkbox`, at 1440×700. The panels had a scroll range of their own of 401, 461 and 668 px (403, 463 and 668 in Firefox); now none. Scrolled to the body's end and on with the wheel, the title stays where it was, and the body still scrolls to its end. A modal taller than the window still lets its dialog scroll to a focused field.
- **Unchanged:** on the docs, the showcase and the landing pages in both languages every one of the 24,944 elements keeps its box in each engine, and the close button's enlarged hit area reaches as far as before.

---

## [1.44.3] – 2026-12-14

### Fixed

- **The secondary button's label holds 4.5:1 in the dark theme.** Its milk glass is a light plate in both themes, so it sets its own dark ink, `--gl-color-text-on-light`, `#1a3a4a` in both. In the dark theme the gradient's lower stop is 55 % white over a dark ground, and there the label read below 4.5:1: 3.9 to 4.41:1 in the issue's app, on a glass pane, in a list, in a sheet and in a sheet over its dimmed ground. In the dark theme the ink is now `#0e2530`, the theme's deepest teal, and the button's icons (`--gl-icon-on-secondary`) take the same; the light theme keeps `#1a3a4a`, above 11:1. The milk surfaces stay as they were, so nothing else that uses them changes. ([#38](https://github.com/JUNGHERZ/GlassKit/issues/38))

### Compatibility

- **A darker label and icon on the secondary button in the dark theme.** A page that set the label's colour itself to reach 4.5:1 — `glk-button::part(button) { color: … }` in GlassKit Elements, the workaround of #38 — can drop it for plain secondary buttons.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, the label's colour against the lower stop of its gradient over what lies behind the button, as in the issue:
- **Six places,** a plain button on a glass pane and in a list on glass, and GlassKit Elements' `<glk-button variant="secondary">` on a `<glk-card>`, in a `<glk-list-item>`, in an inline `<glk-sheet>` and in a modal one over its dimmed ground, each on three grounds: GlassKit's aurora, a plain `--gl-color-bg-dark` and black. Before, the label read from 4.02:1 (in a list over black) to 6.42:1, with 4.36 to 4.59:1 in the modal sheet on the aurora and 4.34 to 4.51:1 on the plain dark ground; now from 5.3:1 to 8.47:1 in every engine, 5.75 to 6.05:1 in the modal sheet on the aurora.
- **Unchanged:** the light theme, 11.9 to 12:1 before and after. The built `glasskit.min.css` and GlassKit Elements' bundles differ from 1.44.2 in nothing but these two values of the dark theme.

---

## [1.44.2] – 2026-12-10

### Fixed

- **The floating tab bar on a phone: centred, and as near the edge as the home indicator allows.** ([#37](https://github.com/JUNGHERZ/GlassKit/issues/37))
  - `.glass-tab-bar-dock` was centred by a transform and capped at the window less its edges, while the bar in it is as wide as its content. A bar wider than the cap kept its start and ran out on the right only: five items with long German labels, 374 px, left the screen by 30 px on a phone 360 px wide and by 15 px at 375 px. The dock is now as wide as the window and centres the bar and the accessory, `--gl-space-md` clear of the edges or clear of a safe area at the sides. A bar wider than that room overflows both sides alike. Clicks beside the bar reach the page: the dock lets them through, the bar and the accessory take them.
  - The dock put the whole bottom safe area on top of `--gl-tab-bar-floating-bottom`: on an iPhone in portrait, 16 + 34 px, the bar stood 50 px above the edge, high over the home indicator. It now reaches part of the way into a bottom safe area, by `--gl-tab-bar-floating-sink`, and never comes closer to the edge than `--gl-tab-bar-floating-bottom`: 30 px in portrait, 27 px in landscape, 16 px without a safe area as before.
  - `.glass-bg--has-tab-bar-floating` kept 88 px whatever the safe area, while the bar's top edge stood 111 px above an iPhone's edge: scrolled to the end, the last 23 px of a page stayed under the bar. It now adds the bar's distance over a safe area too, 102 px in portrait.
- **A row at 0 in `.glass-distribution--list` keeps its count and share in their columns.** A row is a subgrid of the list's four columns and its parts were placed in turn, so a row whose bar was hidden or left out moved its count into the bar's column, right after the name, and its share into the count's: in "succeeded 12 · escalated 0 · failed 3" the zero's figures stood under the others' bars. Each part now has its column. ([GlassKit Elements #106](https://github.com/JUNGHERZ/GlassKit-Elements/issues/106))

### Added

- **`--gl-tab-bar-item-padding-x`**, the room at the sides of a floating item, on the bottom edge and upright; unset `--gl-space-sm`, as before. With `var(--gl-space-xs)` the five German items take 334 px and fit a phone 360 px wide, 13 px from each edge. A page had to reach into the item for this. ([#37](https://github.com/JUNGHERZ/GlassKit/issues/37))
- **`--gl-tab-bar-floating-sink`**, how far the floating bar reaches into a bottom safe area; unset 20 px in portrait and 10 px in landscape. `0px` keeps the whole safe area under the bar, as before. Both tokens are unset, with their values in the rules, as `--gl-tab-bar-item-radius` is; a sink set on `:root` holds in both orientations. ([#37](https://github.com/JUNGHERZ/GlassKit/issues/37))

### Compatibility

- **The dock is as wide as the window.** A page that moved `.glass-tab-bar-dock` with a `transform: translateX(-50%)` of its own drops it: the dock starts at the left edge now and centres its content itself. A fixed host of a page's own around a static dock, to fix the bar's height and width, still works and can go.
- **Over a bottom safe area the bar stands lower,** by 20 px in portrait and 10 px in landscape, and `.glass-bg--has-tab-bar-floating` keeps room for the bar's distance there. Without a safe area — a desktop browser, a phone's browser without `viewport-fit=cover` — both stay as they were.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **The issue's bar** at 360, 375, 390, 402 and 430 px: from 16 / −30, 16 / −15, 16 / 0, 16 / 12 and 28 / 28 px at the left and right to −7 / −7, 0 / 0, 8 / 8, 14 / 14 and 28 / 28 px in Chromium (374 px); WebKit and Firefox draw the bar 397 px wide with their fallback font and centre it alike. With `--gl-tab-bar-item-padding-x: var(--gl-space-xs)` it is 334 px in Chromium, 13 px from each edge at 360 px; 357 px in WebKit and Firefox. GlassKit Elements' `<glk-tab-dock>` and `<glk-tab-item>` measure the same.
- **A bottom safe area,** emulated in Chromium as in the issue: in portrait (34 px) the bar's bottom edge is 30 px above the window's instead of 50, in landscape (21 px, and 47 px at the sides) 27 instead of 37, with the bar centred between the side safe areas. The padding is 102 and 99 px instead of 88; scrolled to the end, the page's last line ends 11 px above the bar in both, where 23 and 10 px of it lay under the bar.
- **The list:** a row at 0 with its bar hidden, and one without a bar in its markup, keep count and share in the columns of the other rows; before, they stood in the bar's and the count's columns, 33 and 40 px further left.
- **Unchanged:** the upright dock at either edge, left to right and right to left, in GlassKit and in GlassKit Elements. On the docs, the showcase and the landing pages in both languages all 24,696 elements outside the floating docks keep their boxes; in the docks the bars and the accessories stand where they stood, within a quarter of a pixel, now centred by the layout and not by a transform.

---

## [1.44.1] – 2026-12-09

### Fixed

- **`hidden` hides every part of the kit.** A class of the kit that sets a `display` outweighed the browser's own rule for the attribute, so a part with `hidden` was still drawn: the badge of a tab (`.glass-tab-bar__badge`, the pill and the dot) and, among others, `.glass-segmented__badge`, `.glass-toast__close`, a tab itself, the tab bar's accessory, `.glass-sheet__actions`, `.glass-empty__action`, `.glass-menu__item`, `.glass-chip__remove` and a `.glass-code__copy` outside its block. In the sidebar a long label then ran under a badge that should have been gone, since the label keeps room for a badge only while one shows. One rule now takes out every element with a class of the kit while it carries `hidden`, with `display: none !important`, as Bootstrap's Reboot does for every element: a class that starts with `glass-` at the start of the attribute or after a space, a tab or a line break, and `.gl-stack` and `.gl-row`. An app's own `.hourglass-icon` keeps the browser's rules, and so does `hidden="until-found"`, which keeps the box so that find-in-page can reveal the content. ([#36](https://github.com/JUNGHERZ/GlassKit/issues/36))

### Compatibility

- **`hidden` wins over every `display` of a part of the kit.** A page that set `hidden` on a part and showed it all the same through a `display` of its own now sees the part go. Workarounds such as `.glass-tab-bar__badge[hidden] { display: none; }` are no longer needed.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Every class of the stylesheet,** 478 of them, alone with `hidden` on a card: 124 were drawn, now none, from the unminified and the minified stylesheet alike. In the sidebar of the issue both badges were `flex` and are `none` now, and the label keeps no room for them.
- **Classes after a tab or a line break** are taken out too; an app's `.hourglass-spinner` with `hidden` and a `display` of its own keeps it; `hidden="until-found"` keeps `display: block` with `content-visibility: hidden`.
- **Unchanged:** the docs, the showcase and the landing pages in both languages look the same in all three engines, but for a spinner caught at another moment. In GlassKit Elements' docs and showcase, in both languages, every hidden part in the shadow roots (723 to 727 on a docs page, 206 on a showcase) was already hidden by the rules of single parts and still is.

---

## [1.44.0] – 2026-12-03

### Added

- **A code block: `.glass-code`, and a token for the fixed-width font, `--gl-font-family-mono`.** Text to read and to copy, not to edit: a webhook's body, the names of its signature headers, a command, an embed snippet. A `<figure>` with its `<figcaption>` (`__caption`), a copy button at the caption's end (`__copy`, a 32 px square with a 44 px target) and the text below them in a `<pre>` (`__pre`), 13 px, in a well: in dark mode the one the glass around it gives its controls, in light mode 4 % of the text colour, so it reads as text to copy and not as a field. A long line scrolls sideways inside the block, never the page; `--wrap` breaks it at any character and keeps its indent. `--gl-code-max-height` caps the height, and while more waits below (`data-more-below`) the last 16 px fade. `--inline` is one value on a row, in a small well. The text runs left to right on a right-to-left page too. Hooks, all unset: `--gl-code-bg`, `--gl-code-color`, `--gl-code-font-size`. `--gl-font-family-mono` is the stack `.glass-prose code` has used since 1.14.0. ([GlassKit Elements #98](https://github.com/JUNGHERZ/GlassKit-Elements/issues/98))
- **A pager: `.glass-pager`.** The foot of a long list or table: at its start the range, "1–50 of 1,238" (`__range`, the rows shown in `__shown`), at its end a jump to a page (`__jump`, `__field`), the page size (`__sizes`, `__size`) and the buttons (`__nav`): previous and next (`__page--prev`, `__page--next`) around the page numbers (`__page`), the current one filled (`__page--current`), `__gap` for the pages left out. A row that does not fit wraps, the buttons at its end; `--narrow` keeps the range, previous and next. The buttons are `--gl-pager-button-size` (32 px), 44 px on a coarse pointer and with `--lg`, rounded by `--gl-pager-radius`. The current page lies on `--gl-color-primary-fill` where it is set; unset, not on the primary, where white read 2.0:1, but on its dark tone with a fifth of black, as today in the month, where white reads 5.2:1 in dark mode and 5.4:1 in light mode. In dark mode a fill that dark stands out from the glass at only 1.0 to 2.1:1, so `--gl-pager-current-rim`, a light edge, marks it, 4.6:1 or more on the page and on a card. ([GlassKit Elements #101](https://github.com/JUNGHERZ/GlassKit-Elements/issues/101))
- **Small figures: `.glass-distribution`, `.glass-meter`, `.glass-columns` and `.glass-figure-line`.** Marks that say what a column of records or a group adds up to, without a chart library: one bar split into parts in proportion to their counts, one share against its whole, one small column per period with the current one in colour, and the figure in text beside them, the value semibold and the word after it on the baseline (`--split` for "Sum … 12,480"). A mark never carries text; named from its data (`role="img"`, `role="meter"`), it repeats the figure. `.glass-distribution--list` shows the parts as rows — a tinted badge, a bar as long as the share of the largest, the count and the share in tabular figures — and `.glass-columns--axis` the periods with lines and figures at 0, the half and the top; both lie in a well, as the drop zone does. As `<button>`s parts, rows and columns take a larger target, step the others back while one is hovered or focused, and show the focus ring. `--sm` draws 4 px parts for dense rows. ([GlassKit Elements #97](https://github.com/JUNGHERZ/GlassKit-Elements/issues/97))
- **A categorical palette: `--gl-palette-1` to `-3` and `--gl-figure-muted`.** The colours of the first three values of a list and a quiet grey for every further one, per theme. The colour follows the value's place in its list, never its rank. Each mark lies in a well of its own, the scrim the tinted badges lie on, 2 px around its parts: on the brightest glass of the dark theme, a card on a card at a luminance of 0.26, no colour reaches 3:1 by itself, and the sketch's palette read 1.05 to 1.11:1 there. In the well every part reads 3.1:1 or more on the page, a card, a card on a card and an opaque summary row, in both themes and all three engines. Under protanopia and deuteranopia the three and the grey stay at least 10 apart (OKLab ΔE ×100); the third is the lightest in the dark theme and the darkest in the light one, since a pink at the grey's lightness reads as that grey to a deuteranope. `--gl-meter-track` is the ground of a meter's track under 22 % of its tone, as on the tinted progress bar; `--gl-figure-label-color` the word of a figure line. ([GlassKit Elements #97](https://github.com/JUNGHERZ/GlassKit-Elements/issues/97))
- **A month of records: `.glass-month`.** A view of records laid out by day, not a picker: tickets by due date, orders by the day they ship. A head with the arrows side by side, the month's name, "Today", a muted line and room for a switch at its end; a `role="grid"` of six weeks; a foot line. A day holds its number, a few items — a link or a button 24 px high with a dot in its tone, `--gl-month-item-tone`, on a tint of it over the state scrim, as a tinted badge lies — and `__more`, "+2", for the rest. Today's number stands in a pill, white on `--gl-color-primary-fill` or, where that is unset, on the primary's dark end darkened by a fifth: 5.25:1 or more, where the primary itself gave 2.0 to 2.7:1; a rim in `--gl-color-primary-on-surface` draws its edge on dark glass. A day of another month lies on `--gl-month-zebra`, its number muted. In dark mode the month lies in a well, as the drop zone does, so its text reads 4.5:1 or more on a card on a card too. `--week` shows one week, `--list` the days one below the other, `--bare` drops the glass; a day's full list opens in a `.glass-popover` (`.glass-month__popover`). `--gl-month-row-min` (104 px), `--gl-month-item-height` (24 px), `--gl-month-zebra` and `--gl-month-bg` size and ground it; `--gl-month-dot-shade`, a theme token, darkens the dots in the light theme. ([GlassKit Elements #99](https://github.com/JUNGHERZ/GlassKit-Elements/issues/99))
- **A split surface for wide tools: `.glass-split`.** Three panes of glass side by side — a rail of navigation (`__rail`), the work area (`__main`) and a column of details (`__aside`) — `--gl-split-gap` apart and as high as their container; a pane's `__head` and `__foot` stay at its ends with a line towards its `__body`, which scrolls. `--rail-folded` takes the rail's column away, and its navigation (`__nav`) goes into a popover behind `__railbutton`, first in the work area's head; `--aside-sheet` takes the detail column away, and its content into a modeless sheet inside the surface, `__sheet`, at the end or from below. `--narrow` and `--wide` pick the columns' narrow and wide widths: `--gl-split-rail-width` (264 px) and `-wide` (280 px), `--gl-split-aside-width` (400 px), `-narrow` (372 px) and `-wide` (440 px); `--gl-split-cap` (2240 px) caps the surface and centres it. The panes are glass for the controls in them, as an accordion's item is, and in dark mode they lie on `--gl-split-scrim`, black at 25 %: on the white of the glass alone muted text read 3.7:1 on the brightest part of the background, as on a card; with the scrim 4.6:1 or more, on a card and a card on a card 5.2:1 or more. GlassKit Elements' `<glk-split>` measures its own width and moves the content. ([GlassKit Elements #100](https://github.com/JUNGHERZ/GlassKit-Elements/issues/100))
- **A sheet from below that floats: `--gl-sheet-bottom-inset` and `--gl-sheet-bottom-width`.** The inset keeps the panel that far from the overlay's sides and its foot and rounds its lower corners as well; closed, it waits below the edge by the inset too. The width is the widest it grows, 560 px unless set, `100%` as wide as the overlay allows. Unset, a sheet from below looks as before: the same pixels in the three engines. The split's sheet sets both. ([GlassKit Elements #100](https://github.com/JUNGHERZ/GlassKit-Elements/issues/100))
- **A field that holds its chosen values as chips: `.glass-chip-field` and `.glass-chip`.** Links to other records, the values of a choice that allows several, tags: on a `.glass-input` that grows with its rows from `--gl-control-height`, `__chips` wraps the chips with the text input `__input` after them, at `--gl-chip-field-gap` (6 px), and `__icon` stands at the end, a magnifier or a chevron. The field shows its focus ring while anything in it has the focus.
  - A chip is 24 px high (`--gl-chip-height`): `__label` with `__icon` and `__text`, cut with an ellipsis, and `__remove`, the × on a 24 px target, which shows while the field has the focus. `--link` is a record: the primary at 7 % over the state scrim, with a primary badge's ink, `--gl-color-primary-on-surface`. On a `.glass-badge`, with `--tone`, a value of a choice keeps the badge's look in its own colour.
  - `--folded` keeps one line and hides the chips that do not fit behind `__more`, "+n", a pill on the well of a neutral badge. `--gl-chip-field-rows` caps the rows; past them the box scrolls.
  - The suggestions are a `.glass-menu` with `__menu`: as wide as the field, no narrower than `--gl-chip-field-menu-min` (260 px), over `--gl-chip-field-menu-scrim`, the scrim of glass on glass unless set. A highlighted row (`.is-focused`) is tinted with the text colour, a chosen one (`.is-checked`) shows its check at the end; `__detail` is a row's second part in the small text, `__match` the typed part, `__dot` a value's tone, `__empty` the row of no match, `__loading` two skeleton rows, `__footer` rows of the page's own.
  - `--readonly` and `--disabled`; in forced colors the field's ring and the highlighted row keep an outline and the system's highlight.

  ([GlassKit Elements #102](https://github.com/JUNGHERZ/GlassKit-Elements/issues/102))

### Fixed

- **`--gl-list-trailing-shrink` works (GlassKit Elements #91).** In 1.43.0 it had no effect. The text column of a row started from a width of 0 (`flex: 1 1 0`), so the trailing content never had to give room back. Now the column starts from its own width (`flex: 1 1 auto`). With the token at 1, the trailing content takes the whole shortfall first, as far as it can: text in it wraps, while a badge or a button keeps its width. A stacked row keeps the column at 0. Without the token, rows lay out as before.
- **A badge, and a button as wide as its text, keep their text on one line.** `.glass-badge` and `.glass-btn--auto` have `white-space: nowrap`. Where the room gave way, a badge broke into a stack of words, and a button's label into two lines of a button one line high.

### Compatibility

- **A list row's text column starts from its own width** (`flex: 1 1 auto`, it was `1 1 0`). Without `--gl-list-trailing-shrink` the rows lay out as before: the column still takes what the trailing content leaves and cuts its title. A page that put shrinkable content of its own straight into a row, outside `__leading`, `__content` and `__trailing`, may see that content give way with the column.
- **A badge, and a button as wide as its text, no longer break their text.** A long label in a narrow place runs out of its pill instead.
- **New tokens with values of their own in the light theme:** `--gl-palette-1` to `-3`, `--gl-figure-muted`, `--gl-meter-track`, `--gl-figure-label-color`, `--gl-month-dot-shade`, `--gl-split-scrim` and `--gl-pager-current-rim`. A page that mirrors the light theme for visitors without JavaScript adds them to its mirror.
- **`.glass-prose code` takes `--gl-font-family-mono`,** with the stack it had.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, by the measure of 1.42.0: the text's colour against the rendered ground at 27 points of its box, with the text hidden, the worst point counting; marks and edges at 3:1 against what lies beside them; the lowest of the three engines.
- **Code block:** the text 6.70:1 or more in dark mode and 11.70 in light mode; the caption 5.16 on a card and, in Chromium, 4.14 on a card on a card (5.02 in WebKit, 5.09 in Firefox).
- **Pager:** white on the current page 5.25:1 in dark mode and 5.49 in light mode; the texts 6.6 on the page and 5.1 on a card in dark mode, in Chromium 4.09 to 4.28 on a card on a card (4.94 or more in WebKit and Firefox), 4.84 or more in light mode.
- **Small figures:** every mark 3.13:1 or more against its ground, on the page, a card, a card on a card and an opaque row, in both themes; under protanopia and deuteranopia the colours stay at least 10 apart (OKLab ΔE ×100). The words 4.53 or more, except on a dark card on a card in Chromium, 3.44, where white itself reads 3.40.
- **Month:** every text 4.84:1 or more, white on today 5.25 and 5.49, the dots 3.55 or more.
- **Split surface:** muted text on the panes 4.61:1 or more on the page and 5.27 on a card on a card in dark mode; without the scrim 3.69.
- **The chip field:** link chips 5.16:1 or more in dark mode and 5.72 in light mode, toned pills 4.70 and 5.33, "+n" 4.69 and 14.44, the list's rows 5.42 and 4.74 (a highlighted row's detail), the check of a chosen row 3.79 and 5.27, on the page, a card and a card on a card. As a plain `.glass-menu` the list's rows read 3.83:1 over a card in dark mode and 2.87:1 over a card on a card.
- **Lists:** with `--gl-list-trailing-shrink: 1` a title that needs 163 px keeps all of it in a list 360 px wide, beside a trailing text of 265 px that wraps; it kept 41 px. Without the token, rows are unchanged.
- **Unchanged:** the docs, the showcase and the landing pages of 1.43.0, in both languages and both themes, look the same with this release's stylesheet in all three engines, but for the text smoothing of a badge and of a button as wide as its text in Chromium, a pixel at most.

---

## [1.43.0] – 2026-12-03

### Added

- **A status says what kind of hint it is: `.glass-status--info`, `--success`, `--warning`, `--error`, and `--sm` with an action.** Every status looked the same: a glass box with muted text. The tones colour the icon, lay the tone's tint over the state scrim, as the badges have it, take its border for the edge, and its text colour with 15 % of the text colour in it, which reads 5.0:1 or more on the page, on a card and on a card on a card, in both themes. `--sm` is a one-line hint inside a card, a list row or under a field: no glass of its own, 13 px text, a 16 px icon. `.glass-status__action` at its end holds one small button and wraps below the text where the line is too narrow. Info is a colour of its own, `--gl-color-info`, blue in both themes, with `--gl-color-info-surface`, `-border` and `-on-surface`. ([GlassKit Elements #92](https://github.com/JUNGHERZ/GlassKit-Elements/issues/92))
- **Progress bars in more tones, with a tinted track: `.glass-progress--warning`, `--neutral`, `--tinted` and `--indeterminate`.** `--warning` for a deadline that comes close, `--neutral` for a share that is neither good nor bad, in the text colour. `--tinted` lays 22 % of the fill's colour over the track and 30 % on its edge, so a short bar reads as a share of its whole in each tone; `--gl-progress-track` sets the track's ground. `--indeterminate` runs a third of the track from end to end while no figure is known, and holds still under `prefers-reduced-motion`. ([GlassKit Elements #84](https://github.com/JUNGHERZ/GlassKit-Elements/issues/84), [#86](https://github.com/JUNGHERZ/GlassKit-Elements/issues/86))
- **A skeleton block for a picture: `.glass-skeleton__block`.** As wide as its place and `--gl-skeleton-block-ratio` high, 16 / 9 unless set, with `--gl-skeleton-block-radius`; a card's placeholder is a block over two lines. ([#35](https://github.com/JUNGHERZ/GlassKit/issues/35))
- **A checkbox that shows an inherited value or a denial: `.glass-checkbox--inherited` and `--denied`.** For a matrix of rights where most cells take a general rule's answer. Inherited, the box shows the value that applies from elsewhere by its shape: a dashed edge, no fill for "no", a muted fill for "yes" (`--gl-checkbox-inherited-border`, `--gl-checkbox-inherited-fill`). Denied is a cross on the error colour, `--gl-checkbox-denied-color`, the input unticked. ([GlassKit Elements #89](https://github.com/JUNGHERZ/GlassKit-Elements/issues/89))
- **A checkbox and a radio on a picture: `.glass-checkbox--on-media` and `.glass-radio--on-media`.** The unticked box took the picture's colours, and its edge read 1.03:1 on a light photo. On a picture it lies on an opaque plate, `--gl-check-media-bg`, black at 55 %, with a 2 px white edge, `--gl-check-media-border`, and a small shadow, ticked or not, and its target is 6 px larger on every side. ([GlassKit Elements #93](https://github.com/JUNGHERZ/GlassKit-Elements/issues/93))
- **A segmented row shows where more options wait.** `.glass-segmented--scroll` fades out over `--gl-segmented-fade`, 24 px, at an edge marked `data-more-start` or `data-more-end`, at the inline start and end, so right to left too; a focused option scrolls clear of the fade. GlassKit Elements sets the marks. ([GlassKit Elements #96](https://github.com/JUNGHERZ/GlassKit-Elements/issues/96))
- **A last option that holds the rest: `.glass-segmented__more` with `__chevron`.** For a row that keeps what fits and folds the rest into a menu; `.glass-segmented__item[hidden]` takes an option out of the row. ([GlassKit Elements #80](https://github.com/JUNGHERZ/GlassKit-Elements/issues/80))
- **An inherited segmented value: `.glass-segmented--inherited`.** A dashed frame and the applying option outlined instead of filled, in `--gl-segmented-inherited-color`. ([GlassKit Elements #89](https://github.com/JUNGHERZ/GlassKit-Elements/issues/89))
- **A list of cards: `.glass-list--cards` and `.glass-list__item--card`.** Every row a pane of glass of its own, with `--gl-list-card-gap` between them and no dividers, in the row's own layout, where tiles in one column put the icon above the title. The chosen card wears a 2 px ring of `--gl-list-card-selected-ring`, the primary. The list itself has no glass; its cards are glass for the controls in them, as tiles are. ([GlassKit Elements #90](https://github.com/JUNGHERZ/GlassKit-Elements/issues/90))
- **A row that stacks: `.glass-list__item--stacked`.** In a narrow row the trailing content kept its width and cut the title to nothing; stacked, it moves under the text, as wide as the row less the leading box. `--gl-list-trailing-shrink`, 0 unless set, lets the trailing content give way first. ([GlassKit Elements #91](https://github.com/JUNGHERZ/GlassKit-Elements/issues/91))
- **What a drop does, in the lit list: `data-drop-label`.** A list that takes a dragged item as a whole shows the label in its middle while it is the target, "Set to Done", in the text colour on the theme's middle background with an edge in the accent colour. ([GlassKit Elements #94](https://github.com/JUNGHERZ/GlassKit-Elements/issues/94))
- **Buttons of an input field: `.glass-input-wrap__button` and `__reason`.** In the suffix, a 32 px square with a 44 px target, for showing and hiding a password and copying a secret; `__reason` takes their place in a field whose value someone may not see. ([GlassKit Elements #88](https://github.com/JUNGHERZ/GlassKit-Elements/issues/88))
- **A reference above a text area's text: `.glass-textarea-wrap__reference`.** The message being replied to, inside the field's box at its top: a bar in the accent colour at its start, the text up to two lines with an ellipsis, in a well, and a small button at its end. The field keeps `--gl-textarea-reference-size` free at its top; only what can be used takes the pointer. ([GlassKit Elements #85](https://github.com/JUNGHERZ/GlassKit-Elements/issues/85))
- **The whole window for a picture: `.glass-modal-overlay--media` and `.glass-modal--media`, and a head for every modal.** The window less its safe areas, a dark scrim, `--gl-modal-media-scrim` (black at 88 %, the same in both themes), no card; a picture fits whole, and a tall document scrolls from its top. Inside it text, surfaces, edges and icons take their dark values, so the controls of a page read on the scrim in the light theme too. The head is `.glass-modal__heading` with the title and `.glass-modal__meta`, then `.glass-modal__head-actions` and `.glass-modal__close`. ([GlassKit Elements #87](https://github.com/JUNGHERZ/GlassKit-Elements/issues/87))
- **A drop zone: `.glass-dropzone`.** A large place to drop a file or to choose one, behind a dashed edge in a well: an icon, a line, a hint, a button. `.is-drop-target` lights it in the accent colour; `--wrong` turns it to the error tone with a sentence why, `--busy` shows the file and a progress bar, `--ready` the file taken. `.glass-image-picker.is-drop-target` draws a dashed frame around the image picker. ([GlassKit Elements #86](https://github.com/JUNGHERZ/GlassKit-Elements/issues/86))
- **A table sorted by several columns, with an action in a header: `.glass-table__sort-rank`, `data-direction` and `.glass-table__head`.** From two keys on, each sorted header shows its rank after the arrow; `data-direction` on the sort button turns its arrow where `aria-sort` cannot stand, since ARIA allows it on one header only. `.glass-table__head` lays out the sort button or the label and, at the cell's end, an action of its own, beside the button rather than in it. ([GlassKit Elements #82](https://github.com/JUNGHERZ/GlassKit-Elements/issues/82))
- **A table's foot, and one that stays: `tfoot` styles and `.glass-table--sticky-foot`.** The cells of `<tfoot>` sum up the columns in the semibold weight with a line on their top edge. `--sticky-foot` keeps them at the bottom of a wrap that scrolls, on `--gl-table-foot-bg`, else the header's ground; the first cell stays with `--sticky-first`, the corner above both. ([GlassKit Elements #83](https://github.com/JUNGHERZ/GlassKit-Elements/issues/83))
- **A span of days in the calendar: `.glass-calendar__day--range-start`, `--range-end`, `--in-range`, `--in-preview`, and `.glass-calendar__presets`.** The ends are filled as a chosen day; the days between lie on a band of `--gl-calendar-range-bg`, 18 % of the primary in the well of the glass around it, which runs through the gaps of the grid. A row of preset chips stands above the month. ([GlassKit Elements #81](https://github.com/JUNGHERZ/GlassKit-Elements/issues/81))

### Fixed

- **Skeleton lines read on a light card.** They ran over the surface tokens, white on white there: 1.02 to 1.05:1, a page that looked empty, not loading. They take their tone from the text colour now, `--gl-skeleton-tone` (12 % of `--gl-color-text`), and the shimmer runs to a stronger step of it, so they follow the text and read on any glass. ([#35](https://github.com/JUNGHERZ/GlassKit/issues/35))
- **A sheet from below keeps its head and actions in view.** As a side sheet does since 1.42.0, its body scrolls between them, also inside a pane; the grip stays at the top. With long content the actions were out of sight until the end, and there the head was gone. ([GlassKit Elements #95](https://github.com/JUNGHERZ/GlassKit-Elements/issues/95))
- **A second header row sticks below the first.** Under `.glass-table--sticky` every header cell stuck at the top, so a second row lay on the first and covered the column names. The cells take `--gl-table-head-offset` now, the height of the rows above them, which GlassKit Elements measures. ([GlassKit Elements #83](https://github.com/JUNGHERZ/GlassKit-Elements/issues/83))
- **In forced colors, what a fill alone said shows again.** A ticked checkbox looked like an empty one there, and the dash of a mixed box, the dot of a radio and the chosen segmented option went with the forced ground. They take `Highlight` now. The new states keep a system colour too: the cross of a denied box, the ends of a span of days, an edge around the days between.

### Compatibility

- **A sheet from below is a column now, as a side sheet:** its body scrolls, not the panel. Margins at the top and the bottom of the body's content no longer merge with the head's and the actions' spacing, so such content stands a little further from them; content outside a `__body` still scrolls with the panel.
- **The foot of a table looks like one:** `tfoot` cells are semibold with a line on their top edge. A page that styled its foot itself keeps its own rules where they are more specific.
- **Skeleton lines are a share of the text colour in both themes.** In the dark theme they read about as before; a page that set the surface tokens to tune its skeletons sets `--gl-skeleton-tone` instead.
- **`.glass-calendar__day` is positioned and isolated now,** for the filled ends of a span; a page that placed something absolutely against a day's parent rather than the day may see it move.
- **New tokens with values of their own in the light theme:** `--gl-color-info` and `--gl-color-info-on-surface`. A page that mirrors the light theme for visitors without JavaScript adds them to its mirror.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, by the measure of 1.42.0: the text's colour against the rendered ground at 27 points of its box, with the text hidden, the worst point counting, in a 1440 × 1900 window, the lowest of the three engines.
- **Status tones:** 5.01:1 or more in dark mode (the success and error tones on a card), 5.30:1 or more in light mode.
- **Days in a span:** 7.1 on the page and 5.3 on a card in dark mode, 5.2 on a card on a card; 10.6 or more in light mode. The filled ends are a chosen day, white on the primary, 2.0 and 2.7:1 as the chosen day has read since 1.16.0; `--gl-color-primary-fill` darkens them.
- **The drop zone:** its line 5.9 and its hint 4.8 or more in dark mode, the wrong state's sentence 5.1 or more in both themes; the reference above a text area 4.7 on the page and 4.9 on a card.
- **Skeleton lines against the card beside them:** light 1.02–1.05 → 1.24–1.42, on a card on a card 1.00–1.02 → 1.25–1.42; dark 1.20–1.50 → 1.27–1.48.
- **A checkbox on a picture:** unticked on a light photo, the box against the photo 1.01 → 4.63; on a dark photo the edge 3.20 → 13.44.
- **Unchanged:** the controls of 1.42.1 on the page, on a card, on a card on a card, in a list, on tiles, on an accordion item, in a popover and in a text area read as before, at every one of 172 places. **Pages:** in the docs and the showcase only the skeleton lines change.

---

## [1.42.1] – 2026-12-03

### Fixed

- **Controls on the other glass read as on a card.** 1.42.0 gave the controls on a card the dialog's values, but an accordion's item, a list and its tiles, the rows of a table as cards, a popover, a menu and the box of a text area with actions are glass as well, and the controls on them kept the page's values. In dark mode the chosen segmented option read 3.9:1 on an open accordion item and 3.4:1 on one in a card, the tertiary button 2.8:1 in a popover, the neutral badge 3.2:1 there. The issue's correction measured these places in a host application.
  - These surfaces set the card's `--gl-ctx-*` values now: the segmented track, the tertiary button and the neutral badge lie in the well, the tinted badges on the scrim, and badges and tertiary buttons take no blur of their own. On other glass they take the deeper `--gl-nested-*` values: a list or an accordion in a card, a popover over one, a card in an accordion's item.
  - Each glass surface marks what lies in it with `--gl-in-glass-well`, `--gl-in-glass-raised`, `--gl-in-glass-scrim` and `--gl-in-glass-control-text`, and the surfaces within take them. They are inherited, so GlassKit sees glass on glass through slots and shadow roots too, and the lists, accordions, popovers, menus, text areas and tables of GlassKit Elements follow without code of their own.
  - A bare list and a list of tiles have no glass of their own and take what lies around them. A modal and a sheet lie in the top layer over a scrim and keep the dialog's values wherever they stand in the document.
  - Accent text keeps its colour on these surfaces; only a card turns it into `--gl-color-primary-on-glass`, as before.

  ([#34](https://github.com/JUNGHERZ/GlassKit/issues/34))

### Compatibility

- **Lists, accordions, popovers, menus, tables as cards and text areas with actions look a little different in dark mode,** as cards did in 1.42.0: the segmented track, the tertiary buttons and the neutral badges on them lie in a well, the tinted badges on a darker scrim. A list's section header stands beside the list's glass, not on it, and keeps its count as it was. A page that set the `--gl-ctx-*` values on these surfaces itself keeps them.
- **A card sets `--gl-ctx-control-text` as well now,** to nothing on the page and to the full text colour on other glass. A page that set this hook on an element around a card sets it on the card.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.42.0 against 1.42.1, by the measure of 1.42.0: the text's colour against the rendered ground at 27 points of its box, with the text hidden, the worst point counting, in a 1440 × 900 window.
- **Dark, the lowest control on each surface:** an open accordion item 2.82 → 4.59, one in a card 3.40 → 4.81, a list 3.53 → 5.31, one in a card 3.78 → 5.25, a popover 2.88 → 4.69, one over a card 3.44 → 4.87, tiles 3.53 → 5.23, a table's rows as cards 4.06 → 5.23, in a card 4.37 → 5.78, a text area's box 4.14 → 5.90, in a card 3.99 → 6.50.
- **The issue's worst place,** the chosen segmented option on an accordion item in a pane: 2.39 in 1.41.0, 3.40 in 1.42.0, 5.25 now (Chromium; WebKit and Firefox read higher).
- **Unchanged:** the page, a card, a card on a card, a glowing card, a modal, a card in a modal and the toast read as in 1.42.0. **Light:** 4.58:1 or more everywhere, as in 1.42.0; on the new surfaces the lowest value stays or rises, a list from 4.84 to 4.90. With `data-surface="tint"` the dark theme reads 5.15:1 or more on them now, before as low as 3.56; in the light theme the preset reads as in 1.42.0 or a little higher, and still below 4.5:1 in places.
- **Pages:** the landing pages and the showcase render as in 1.42.0. In the docs two demos change: the tinted badge in a list row lies on the darker scrim, and the rows of the table as cards have their action button in the well and their badges on the scrim.

---

## [1.42.0] – 2026-12-03

### Added

- **Controls that read on glass: a card gives them the dialog's values, glass on glass deeper ones.** Each glass surface adds white over what lies below it. In dark mode, on the brightest part of the background, the chosen segmented option read 3.3:1 on a card and 2.5:1 on a card on a card, a tertiary button 2.6:1 and 2.0:1. The dialogs have had values of their own for the controls on them since 1.35.0; cards had none.
  - `.glass-card` now sets the same `--gl-ctx-*` values as `.glass-modal` and `.glass-sheet`: the segmented track, the tertiary button and the neutral badge lie in `--gl-dialog-well`, the tinted badges on `--gl-dialog-scrim`, and badges and tertiary buttons take no blur of their own.
  - Glass on glass takes deeper ones: a card in a card, in a modal or in a sheet, a glowing card, and `.glass-card--nested`, for a card whose pane is glass of another kind or lies in another shadow root. `--gl-nested-well`, `--gl-nested-raised` under the chosen option, `--gl-nested-scrim` under the tinted badges, and `--gl-nested-control-text`, the full text colour, for the labels.
  - The labels of segmented options that are not chosen and of tertiary buttons are `--gl-color-control-text`, the text at 85 %, everywhere in dark mode: the muted text read 3.6 to 4.0:1 on the brightest part of the page.
  - The neutral badge and the tinted ones have hooks now, `--gl-ctx-badge-bg` and `--gl-ctx-state-scrim`, and the labels `--gl-ctx-control-text`, beside the hooks the dialogs have.
  - Light mode keeps its controls. Only the scrims change there, white at 50 % under the dark text of the tinted badges, which read 4.38:1 on a modal.

  ([#34](https://github.com/JUNGHERZ/GlassKit/issues/34))
- **A toast has a ground of its own.** A toast floats over whatever the page shows, and its glass let a light picture or a preview through: its white text read 1.28:1 there, the action 2.8:1. The glass now lies on the page's darkest background at 80 %, `--gl-toast-ground`; `--gl-toast-bg` replaces the whole background. ([#34](https://github.com/JUNGHERZ/GlassKit/issues/34))
- **A square button for an icon alone: `.glass-btn--icon`.** As wide as the button is high, at each size and in the compact density: 56, 44 and 64 px, and 40, 32 and 48 px in the compact density. ([GlassKit Elements #76](https://github.com/JUNGHERZ/GlassKit-Elements/issues/76))
- **The pill's size as a token: `--gl-pill-size`.** 46 px as before, 40 px in the compact density; the theme toggle takes it too. A toolbar sets its own, `--gl-pill-size: 36px`. ([GlassKit Elements #76](https://github.com/JUNGHERZ/GlassKit-Elements/issues/76))
- **A small segmented control: `.glass-segmented--sm`.** A row of about 32 px beside small buttons, for the toolbar of a pane, and icon-only options 26 px square. Its room is three tokens now, `--gl-segmented-padding`, `--gl-segmented-item-padding` and `--gl-segmented-icon-item-size`, and the compact density sets them as `--sm` does: the control kept its 42 and 44 px there. ([GlassKit Elements #78](https://github.com/JUNGHERZ/GlassKit-Elements/issues/78))
- **A badge in a tone of the page's own: `.glass-badge--tone` with `--gl-badge-tone`.** For the values of a choice that are no states: shifts, kinds, teams. The ground is a tint of the tone, the border a stronger one, and the text a third of the tone in the theme's text colour, so that any tone, light or dark, chosen or not, reads 4.5:1 in both themes without a value of its own. The issue proposed a text colour per tone; a mix with the text colour reaches every tone at once. `--gl-badge-tone` is declared nowhere, so it reaches the badge from an element around it, where `--gl-badge-accent` did not. ([GlassKit Elements #77](https://github.com/JUNGHERZ/GlassKit-Elements/issues/77))
- **Columns and tiles in a menu: `.glass-menu--columns`, `.glass-menu__group`, `.glass-menu__icon--tile`.**
  - `--columns` lays the items out in `--gl-menu-columns` columns, two unless set, and lets the panel grow to `--gl-menu-max-width`, 640 px. The items of each group flow into the columns, the group's label and the separators span them. Narrower than 480 px it is one column again.
  - `__icon--tile` puts a tinted tile behind the icon, 26 px, `--gl-menu-icon-tile-size`, in the item's `--gl-menu-item-tone`. In dark mode the icon takes `--gl-tone-lift`, half white: a mid-tone such as `#7c3aed` read 1.2:1 on its tint, now 3.2:1. `--gl-menu-icon-size` sets the icon, 18 px.

  ([GlassKit Elements #74](https://github.com/JUNGHERZ/GlassKit-Elements/issues/74))
- **A list header that folds and counts: `.glass-list__fold` and `.glass-list__count`.** A button across the section header, with a chevron that `aria-expanded` turns, the name, and at its end the number of rows, which stays while the list is folded. Its label is the control text, 4.5:1 on glass where the muted header is not. `.glass-list[hidden]` folds the list. ([GlassKit Elements #75](https://github.com/JUNGHERZ/GlassKit-Elements/issues/75))
- **An empty list takes a dragged item: `.glass-list.is-sort-empty`.** While a drag is on, an empty list of a sort is as high as `--gl-sort-empty-min-height`, 56 px; `.is-sort-inside` on it, or on a folded list's `__fold`, marks the target. ([GlassKit Elements #75](https://github.com/JUNGHERZ/GlassKit-Elements/issues/75))
- **A fixed first column: `.glass-table--sticky-first`.** The cells that name the rows stay at the inline start while the table scrolls sideways. Once it scrolls they lie on a ground of their own, `--gl-table-sticky-bg`, else `--gl-table-header-bg`, else the theme's middle background, solid: at the 94 % of the actions' ground the columns passing under them showed through the names. A shade at their end edge marks where the other columns pass under them; `.glass-table-frame--sticky-first` drops the frame's start shade, since the column has its own. With `--sticky` the corner lies above both, and a column of checkboxes before them stays with them. ([GlassKit Elements #71](https://github.com/JUNGHERZ/GlassKit-Elements/issues/71))
- **Rows to choose: `.glass-table__select` and `tr.is-selected`.** A column of checkboxes, `--gl-table-select-width` (44 px) wide with the box at 18 px, one in the header for all the rows, and a tint for a chosen row, `--gl-table-selected-bg`. As cards the box stands at the card's start and the card is tinted as a whole. ([GlassKit Elements #72](https://github.com/JUNGHERZ/GlassKit-Elements/issues/72))
- **A mixed checkbox.** `.glass-checkbox__input:indeterminate` shows a dash on the checked fill, for the box that stands for all the rows. ([GlassKit Elements #72](https://github.com/JUNGHERZ/GlassKit-Elements/issues/72))
- **Actions inside a text area: `.glass-textarea-wrap` and `__actions`.** A send button at the bottom end corner, as chat and prompt fields have it. The field keeps `--gl-textarea-actions-size` free at its bottom, the small button's height, so the text never runs under them, and only what can be used takes the pointer. `.glass-textarea-wrap--actions` keeps the room while the actions are hidden. ([GlassKit Elements #79](https://github.com/JUNGHERZ/GlassKit-Elements/issues/79))
- **A sheet inside a pane: `.glass-sheet-overlay--contained`.** For `show()`: the overlay is placed against its nearest positioned ancestor instead of the window, the side inset measures from that box, and a sheet from below rises no higher than 88 % of it. A `showModal()` dialog lies in the top layer and keeps the window. ([GlassKit Elements #73](https://github.com/JUNGHERZ/GlassKit-Elements/issues/73))

### Changed

- **A side sheet keeps its head and its actions in view.** The body scrolls between them; before, the whole panel scrolled, and with long content the actions were out of sight until its end, where the head was gone. 4 px of room inside the body keep the focus rings of its fields. ([GlassKit Elements #73](https://github.com/JUNGHERZ/GlassKit-Elements/issues/73))
- **The segmented track is a well in dark mode on the page and on cards too,** `--gl-dialog-well`, as it has been on dialogs: on the brightest part of the page the chosen option's white read 4.0:1 on the light track, now 5.1:1. ([#34](https://github.com/JUNGHERZ/GlassKit/issues/34))
- **`--gl-dialog-control`, the tertiary button on dialog glass, is the well now,** `var(--gl-dialog-well)` instead of `var(--gl-surface-1)`, and so is the button on a card. ([#34](https://github.com/JUNGHERZ/GlassKit/issues/34))

### Fixed

- **The header of a numeric column stood at the start.** `.glass-table th` outranked `.glass-table__num`, so above figures at the end their header and its sort button stood at the start. It stands at the end now, the sort arrow before the label, so the label stays flush with the figures; the label gives the button its baseline, as in the other headers, so the row keeps its height. ([#33](https://github.com/JUNGHERZ/GlassKit/issues/33))
- **A popover's trigger ran over what came after it.** `.glass-popover-anchor` kept the width of its content, and a trigger with one line of text that ends in an ellipsis never shrank. The anchor is never wider than its place now. ([GlassKit Elements #70](https://github.com/JUNGHERZ/GlassKit-Elements/issues/70))

### Compatibility

- **The no-JS light mirror of GlassKit Web** needs the light values of `--gl-dialog-scrim`, `--gl-nested-well`, `--gl-nested-raised`, `--gl-nested-scrim`, `--gl-nested-control-text`, `--gl-color-control-text` and `--gl-tone-lift`. Its `check:tokens` names them.
- **Cards look a little different in dark mode:** the segmented track, the tertiary buttons and the neutral badges on them lie in a well. A page that set the `--gl-ctx-*` values on its cards itself keeps them.
- **The compact density reaches the pill, the theme toggle and the segmented control,** as GlassKit Elements #76 and #78 asked: the pill and the theme toggle are 40 px instead of 46, the segmented control a row of about 32 px instead of 42 and 44. A page that wants them as before sets `--gl-pill-size: 46px`, `--gl-segmented-padding: 4px`, `--gl-segmented-item-padding: 8px 14px` and `--gl-segmented-icon-item-size: 34px` in its compact block.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.41.0 against 1.42.0, by the issue's measure: the text's colour against the rendered ground at 27 points of its box, with the text hidden, the worst point counting, in a 1440 × 900 window in the middle of the scene.
- **Dark, a card on a card:** the chosen segmented option 2.53 → 5.56, the one beside it 2.41 → 6.70, the tertiary button 2.03 → 6.34, the neutral badge 2.72 → 6.52, `--success` 3.15 → 5.23 (Chromium; WebKit and Firefox read higher). On a glowing card on a card the lowest is now 4.78, before 1.94.
- **Dark, a card on the page:** every control 5.0:1 or more, before 2.57 for the tertiary button. On the page the chosen segmented option and the tertiary button read 5.1 and 4.9, before 4.0 and 3.6.
- **A toast over a light area:** the text 1.28 → 6.20, the action 2.80 → 5.70.
- **Light:** every control on the page, on cards and in dialogs 4.57:1 or more; the tinted badges on a modal read 4.38 to 4.45 before.
- **Tones:** twelve tones from slate to pink, chosen or not, on the page, a card and a modal, read 4.92:1 or more in both themes.
- **Pages:** the showcase and the landing pages render as in 1.41.0 apart from what this release changes. In dark mode the controls on the showcase's cards and the segmented controls of the landing page's demo lie in the well, their labels brighter. In light mode the header of the showcase's amount column stands flush with its figures, and a tinted badge on a card lies on the light scrim, one or two levels darker. The docs gain the new sections.

---

## [1.41.0] – 2026-11-19

### Added

- **Light, dark and auto on the theme toggle: `.icon-auto` and `data-theme-mode="auto"`.** `.glass-theme-toggle` knew two states, the moon in the dark theme and the sun in the light one, and a page that follows the system's colour scheme had no way to show it.
  - With `data-theme-mode="auto"` on `<html>` the toggle shows `.icon-auto`, the sun with an A, instead of the moon or the sun. `data-theme` still names the theme that is on.
  - The attribute sits on `<html>`, so every toggle of the page shows the same state, and a script sets it once for all of them.
  - The docs, the README and SKILL.md carry the icon and a script for the three states. It follows the system while the page is open. Each press moves on from auto to the theme the system does not show, then to the other one, and back to auto, so the first press always changes what one sees.
  - The toggles of the docs and of the showcase work this way now. GlassKit Elements 1.41.0 brings it as `<glk-theme-toggle>`.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.40.0 against 1.41.0:
- **Toggle:** without `data-theme-mode` the moon shows in the dark theme and the sun in the light one, as before. With `data-theme-mode="auto"` the sun with the A shows alone, in both themes.
- **Pages:** docs, showcase and landing pages render as in 1.40.0.

---

## [1.40.0] – 2026-11-04

### Added

- **One colour for the keyboard's mark: `--gl-focus-ring`.** It is solid and follows the brand: in dark mode the primary with 85 % white, in the light theme `--gl-color-primary-on-surface`. `--gl-border-focus` and `--gl-shadow-focus` take it, so the rules that draw the rings stay as they were. ([#32](https://github.com/JUNGHERZ/GlassKit/issues/32))

### Changed

- **Every focus ring is solid and 2px wide.** The two tokens were tints of the primary, the ring 3px wide, and they read 1.2 to 2.9:1. A focus mark needs 3:1 against what lies beside it (WCAG 1.4.11).
  - The issue proposed 65 % white in dark mode. That fell short on the brightest glass: the scene is lightest in the middle of the page, where a card usually stands, and Chromium draws glass on glass lighter still. There an accordion on a glow card read 2.75:1 with GlassKit's orange and 1.90:1 with `#6d28d9`. With 85 % white it reads 3.17:1 and 2.74:1.
  - Fields keep `:focus`, so they show the stronger ring on a click too.
  - A project that set `--gl-border-focus` or `--gl-shadow-focus` itself keeps its own ring until it drops them. A colour of its own goes into `--gl-focus-ring`, solid.

  ([#32](https://github.com/JUNGHERZ/GlassKit/issues/32))
- **The rim of a drop target takes the primary.** `.is-sort-inside` and a crumb with `.is-drop-target` drew it in `--gl-border-focus`, which would have turned them almost white in dark mode. They take `--gl-color-primary` now, as the line of a sort does, and so read a little stronger than the tint did.

### Fixed

- **Buttons, pills, the theme toggle and the modal's actions showed no focus at all.** They set `outline: none` and had no `:focus-visible` rule, so a screenshot with the focus and one without differed in 0 pixels (WCAG 2.4.7).
  - `.glass-btn`, `.glass-pill` and `.glass-theme-toggle` show a 2px outline, 2px clear of the control: the gap keeps it apart from a filled button.
  - `.glass-modal__action` shows it inside the action, 4px from its edge and rounded along the modal's corners. The issue proposed it outside, where the modal's `overflow: hidden` cuts it off.
  - An outline of a page's own on `:focus-visible` is no longer needed. It never reached the shadow roots of GlassKit Elements.

  ([#32](https://github.com/JUNGHERZ/GlassKit/issues/32))
- **Forced colors took the rings away.** In Windows' high contrast mode the browser drops `box-shadow`, and most parts had no mark left. `@media (forced-colors: active)` now gives every part an outline in the text colour, inside the rows of accordions, lists, menus and trees, which clip what lies outside them. The issue proposed a transparent outline on each rule. One block leaves the normal view alone and reaches those rows too. ([#32](https://github.com/JUNGHERZ/GlassKit/issues/32))
- **The ring of a field in error stayed a tint.** `.glass-input--error:focus` had a ring of its own at 1.7 to 2.9:1, and its border took the focus colour. Both are a solid error colour now: `--gl-color-error-on-surface` with 30 % of the text colour, since on its own it read only 3:1 on a card.
- **A day of the neighbouring month dimmed its ring with it.** `.glass-calendar__day--other` has `opacity: 0.35`, and the ring read 2.5:1. With the focus the day keeps its dim text and the ring shows in full. A day with `aria-disabled` stays dimmed: an inactive control is exempt from WCAG 1.4.11.
- **The list cut the ring of its first and last row.** The rows are square and the list rounds them by clipping, which a solid ring shows as a gap at the corner. `.glass-list__item--interactive:focus-visible` is rounded as the list is.
- **The docs' plain close button of a sheet lost its focus ring.** The example set `box-shadow: none`. It now reads `.glass-sheet__close:not(:focus-visible)`.

### Compatibility

- **The no-JS light mirror of GlassKit Web** needs `--gl-focus-ring` and the new values of `--gl-border-focus` and `--gl-shadow-focus`. Its `check:tokens` names them.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.39.0 against 1.40.0, by the issue's measure: the strongest contrast of any pixel the focus changes, against the same pixel without focus. Each theme has 85 cases, every control in its states on the page, on a card and on its own panel, and 42 more on the brightest spot of the scene.
- **Before:** 17 of the 85 cases showed no mark, the others read 1.21 to 2.94:1.
- **GlassKit's orange:**

  | | Dark | Light |
  |---|---|---|
  | Page | 6.37–10.57 | 5.26–7.90 |
  | Card | 3.50–9.46 | 5.70–8.23 |
  | Panels: modal, toast, menu, sheet, tab bar | 7.38–13.22 | 5.22–6.33 |
  | The brightest spot, bare, on a card, on a glow card | 4.79, 3.39, 3.17 or more | 5.18, 5.76, 5.96 or more |

- **Other brands:** `#c25028`, `#0082BB` and `#6d28d9` read 3.12:1 or more in dark mode and 7.26:1 or more in the light theme. On the brightest spot the accordion and the list row fall short in Chromium: on a glow card 2.87, 2.88 and 2.74:1, with `#6d28d9` on a plain card 2.93:1. Such a brand sets `--gl-focus-ring`.
- **Surface presets:** `solid` reads 5.22:1 or more, `tint` 3.95:1 or more.
- **Forced colors:** in Chromium 72 and in Firefox 81 of the 85 cases showed no mark, now none, at 9:1 or more. WebKit does not emulate forced colors.
- **Pages:** docs, showcase and landing pages render as in 1.39.0, except the rims of the drop targets in the docs' examples.

---

## [1.39.0] – 2026-11-01

### Added

- **The switch at the row's end: `--label-start` and `--full` on `.glass-toggle`, `.glass-checkbox` and `.glass-radio`.**
  - `--label-start` puts the text before the control.
  - `--full` spreads the control over its row. With both, the text stands at the row's start and the switch at its end, as in the settings of iOS, mirrored right to left. The whole row is the label.
  - The switch stood before its text, and nothing put it at the row's end outside a list row's `__trailing`.
- **A summary in the accordion's head: `.glass-accordion__summary`.** The fields of an entry stand in an accordion above its text, and closed, the head should show their values beside the title.
  - After the title, inside the trigger, the summary takes the room up to the chevron, on one line with an ellipsis, small and muted.
  - A click on it, Enter and Space open the item, as on the title.
  - It takes only the room the title leaves.

  ([GlassKit Elements #67](https://github.com/JUNGHERZ/GlassKit-Elements/issues/67))
- **A toast in the top layer: `.glass-toast[popover]`.** A modal or a sheet lies in the top layer, where no `z-index` reaches, so a toast in the page stood under its blurred overlay and could not be read. That hit the common case of a form in a sheet that fails to save.
  - A toast with `popover="manual"`, shown again with `showPopover()` on every show, lies above a dialog opened since.
  - The rule undoes the popover's own box.

  ([GlassKit Elements #64](https://github.com/JUNGHERZ/GlassKit-Elements/issues/64))
- **A second line in the tooltip: `.glass-tooltip__hint`.** It says what a choice does, in the normal weight and `--gl-tooltip-hint-color` (the muted text). ([GlassKit Elements #66](https://github.com/JUNGHERZ/GlassKit-Elements/issues/66))

### Fixed

- **The accordion's trigger showed no focus ring.** `outline: none` and no `:focus-visible` rule left a keyboard user without a mark (WCAG 2.4.7). It now shows `inset 0 0 0 2px var(--gl-border-focus)` inside the trigger, as list and tree rows do, rounded with the item. ([#31](https://github.com/JUNGHERZ/GlassKit/issues/31))
- **A sheet showed up at its place at once, or swung past it.** `overflow: hidden` keeps `dialog.glass-sheet-overlay` a scroll container. The panel, still moved out by its transform while it slid in, gave it room to scroll, and a focus inside it scrolled the overlay: `showModal()`'s, or a page's on a field. The overlay now clips with `overflow: clip`, which is no scroll container (Chrome 90, Safari 16, Firefox 81). ([GlassKit Elements #68](https://github.com/JUNGHERZ/GlassKit-Elements/issues/68))
- **The browser table did not name what `--gl-label-hidden` needs.** It works through style queries on custom properties, which came with Chrome 111, Safari 18 and Firefox 151, above GlassKit's floor of Safari 16.4 and Firefox 113. Without them the token does nothing: the labels stay above their fields, and every field grows by the label's line.
  - The README names this as the one refinement that does not fall back quietly, with the fallback: the rules of a hidden label on `.glass-label`, or on `::part(label)` in GlassKit Elements, in the same query.
  - The docs and SKILL.md give the versions where they said "Chromium, WebKit and Firefox". The docs' example carries the fallback.

  ([#30](https://github.com/JUNGHERZ/GlassKit/issues/30))

### Compatibility

- No theme token is new, so the no-JS light mirror of GlassKit Web needs nothing.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.38.0 against 1.39.0, through GlassKit Elements 1.39.0:
- **Switch:** with `--label-start` and `--full` in a 420px row, the text starts at the row's start and the switch ends at the row's end, 0px from it. Right to left it is the other way round.
- **Accordion:** with the focus from Tab, the trigger shows the inset ring. A summary of 283 × 17px stands beside the title in a 50px head, as high as without it.
- **Sheet:**
  - A side sheet that a page focuses a field in right after opening slides from x 1440 to 984, and the overlay's scroll stays 0.
  - Before, it stood at x 1000 from the first frame in Chromium, the overlay scrolled by 440px. In WebKit it swung to x 529 and back.
  - A bottom sheet slides from y 900 to 698. Before, in Chromium it stood at its place at once.
- **Pages:** docs, showcase and landing pages render as in 1.38.0.

---

## [1.38.0] – 2026-10-30

### Added

- **A dot without a count in the tab bar: `.glass-tab-bar__badge--dot`, and tokens for the badge.** An app that wants to say "something needs you here" at a tab could only show the pill with a character in it ("!"). The AppConfector Verwaltung shows a dot at its account tab for an open payment or a locked app, in all four placements of the bar.
  - The dot is 10px at the icon's corner, in the plain error red, with a 2px ring in the colour behind the bar that sets it off the icon. In the sidebar it stands at the row's end, as the count does.
  - It says nothing to a screen reader: the reason belongs in the item's name.
  - `--gl-tab-bar-badge-size` (16px, the dot 10px), `--gl-tab-bar-badge-top` (-4px, the dot -2px) and `--gl-tab-bar-badge-end` (-8px, the dot -3px) set the count and the dot alike. The sidebar keeps its place at the row's end.
  - `--gl-tab-bar-badge-ring-width` (none, the dot 2px) and `--gl-tab-bar-badge-ring-color` (`--gl-color-bg-mid`) set the ring, two tokens rather than one, so either can change alone. The ring is an outline: at 0px it is not drawn at all, so the count looks exactly as before.

  ([#29](https://github.com/JUNGHERZ/GlassKit/issues/29))
- **Labels hidden from a container query: `--gl-label-hidden: 1`.** Fields that stand under a shared head only while a table is wide enough need their labels hidden there and shown when it turns into a list. An attribute cannot follow a container or media query.
  - On a group, or on a container around fields, the token keeps each `.glass-label` as its field's name and takes it out of sight, with the rules of GlassKit Elements' `label-hidden`.
  - A query sets it, through style queries, which Chromium, WebKit and Firefox all have.
  - It reaches into the fields of GlassKit Elements.

  ([GlassKit Elements #62](https://github.com/JUNGHERZ/GlassKit-Elements/issues/62))

### Compatibility

- No theme token is new, so the no-JS light mirror of GlassKit Web needs nothing.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.37.0 against 1.38.0, through GlassKit Elements 1.38.0:
- **Dot:**
  - In the bottom bar, the rail and the top bar the dot is 10 × 10px, 2px above and 3px beyond the icon's corner, with a 2px ring in rgb(240, 244, 248) in light mode. In the sidebar it stands 16px from the row's end.
  - With `--gl-tab-bar-badge-size: 12px`, `-ring-width: 3px` and a green ring colour it is 12px with a 3px green ring.
  - The count stays 16px at -4/-8, without a ring.
- **Labels:** with `--gl-label-hidden: 1` set in a container query from 560px on, the label of a field in a 700px container is 1 × 1px, in GlassKit markup and in `<glk-input>`. In a 400px container it stays 195 × 16px.
- **Pages:** docs, showcase and landing pages render as in 1.37.0. A first draw of the ring as a 0px shadow layer tinted the anti-aliased edge of every count in WebKit and Firefox by about 45 pixels; as an outline nothing changes.

---

## [1.37.0] – 2026-10-29

### Added

- **An avatar's size as a token, and avatars that fit a list row: `--gl-avatar-size`, `--gl-avatar-font-size`.** A contact list shows a 40px avatar per row. The avatar knew 44px, 32px with `--sm` and 56px with `--lg`, so the 40px leading box of a `--lg` row cut a 44px one, and a 32px one looked lost in it.
  - `--gl-avatar-size` sets any size, on the avatar or a container around it, and `--gl-avatar-font-size` the initials' size with it.
  - In a list row's `__leading` an avatar takes the box's size: 28px, and 40px in `--lg`. The token on the avatar itself still decides.

  ([GlassKit Elements #58](https://github.com/JUNGHERZ/GlassKit-Elements/issues/58))
- **A placeholder for the select, in the placeholder colour.** The native pattern, a first option with an empty value, `disabled` and `hidden`, is chosen while nothing is, and `.glass-select` now says it in `--gl-placeholder`, as an input does. A first real option standing in for "nothing chosen" cannot be chosen, since picking the option already shown changes nothing. ([GlassKit Elements #59](https://github.com/JUNGHERZ/GlassKit-Elements/issues/59))
- **A character counter at the end of the label row: `.glass-input-group__counter`.** A meta description of 145 characters needs its count in view. In `__label-end` it reads "48/145" in the muted colour, and with `.is-over` past the limit in the error colour, since a value set by script may be longer. After a link in the same place it keeps its distance. ([GlassKit Elements #60](https://github.com/JUNGHERZ/GlassKit-Elements/issues/60))

### Compatibility

- No theme token is new, so the no-JS light mirror of GlassKit Web needs nothing.
- An avatar in a list row's leading box is 28px, and 40px in `--lg`. Before, it kept its own size there: a 44px one overflowed the 28px box and was cut by the 40px one.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, 1.36.0 against 1.37.0, through GlassKit Elements 1.37.0:
- **Avatar:** in a `--lg` leading box an avatar is 40px with 15px initials, whatever its size class (before: 44px cut to 40, or 32px). In a plain leading box it is 28px with 13px initials (before: 44px). With `--gl-avatar-size: 36px` on a container it is 36px. Outside lists the three sizes stay 44, 32 and 56px.
- **Select:** with the placeholder option chosen, the field's text is in `--gl-placeholder`, rgba(26, 42, 54, 0.3) in light mode, and `required` reports `valueMissing`.
- **Counter:** "10/10" at the end of the label row in the muted colour, "12/10" with `.is-over` in rgb(220, 53, 69), and after a link in the same place.
- **Pages:** docs, showcase and landing pages render as in 1.36.0.

---

## [1.36.0] – 2026-10-29

### Added

- **Room below the sheet title, and tokens for the close button: `__subtitle`, `--gl-sheet-close-size`, `--gl-sheet-close-icon-size`, `--gl-sheet-close-icon-stroke`.** A detail sheet on a phone shows a chip, the title with a badge below it ("1× in your app") and the close button. A badge in `__trailing` stood beside the title and squeezed it: in a 390px sheet the title kept 92px. Boards also want a plain 44px close button with a 20px glyph, and nothing reached the glyph.
  - `__subtitle` stands below the title in `__heading`, small in the muted colour.
  - The tokens set the button (32px), its glyph (16px) and the glyph's stroke (2).

  ([GlassKit Elements #56](https://github.com/JUNGHERZ/GlassKit-Elements/issues/56))
- **A side sheet's top and bottom on their own: `--gl-sheet-side-inset-block-start` and `--gl-sheet-side-inset-block-end`.** Below a fixed top bar the panel has to start at 100px but keep 24px from the bottom and the side. With one inset it either covered the bar or stood 100px off at every edge. Both fall back to `--gl-sheet-side-inset`, which stays the side's and the way in. ([#27](https://github.com/JUNGHERZ/GlassKit/issues/27))
- **A wider leading box in a list row: `--gl-list-leading-width`.** A history row shows the time and a chip before its text, 84px. `__leading` is 28px wide, 40px with `--lg`, and `--lg` cut the rest off. The divider follows the token. ([#28](https://github.com/JUNGHERZ/GlassKit/issues/28))

### Fixed

- **An empty sheet head kept its 8px.** In a sheet without a title, places or close button, `__head` with `hidden` kept `display: flex` and its margin, so the content started 8px lower than in 1.34.0, in a sheet named only by its label too. `.glass-sheet__head[hidden]` takes no room now, as its places did already. ([#27](https://github.com/JUNGHERZ/GlassKit/issues/27))
- **The title of the chosen list row kept the text colour.** The row took the heading colour, or `--gl-list-item-selected-color`, but `.glass-list__title` set a colour of its own, so the token changed nothing on it. The title takes the row's colour now, as the comment of 1.34.0 already said. ([#28](https://github.com/JUNGHERZ/GlassKit/issues/28))
- **The status message kept the browser's paragraph margins.** `.glass-status p` set colour, size and line height but no margin. Wherever no reset of the page reached the `p`, the card was 82px high instead of 54px: in GlassKit's own showcase, and in the shadow root of `<glk-status>`. It has `margin: 0` now. ([GlassKit Elements #57](https://github.com/JUNGHERZ/GlassKit-Elements/issues/57))

### Compatibility

- No theme token is new, so the no-JS light mirror of GlassKit Web needs nothing.
- In light mode the title of a chosen list row is a little darker, the heading colour; in dark mode both colours are the same.
- A status card on a page without a reset of `p` is 28px lower. GlassKit's docs reset it already.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, plain markup, 1.35.1 against 1.36.0:
- **Empty head:** the content of an inline sheet starts 29px below the panel's top instead of 37px, as in 1.34.0.
- **Side sheet:** in a 1440 × 900 window, with `--gl-sheet-side-inset: 24px` and `--gl-sheet-side-inset-block-start: 100px`, the panel starts at 100px, below a bar that ends at 84px, and keeps 24px from the right and the bottom. With the side inset alone it keeps 24px at every edge.
- **List:** the chosen row's title is rgb(15, 31, 42), the row's heading colour, instead of rgb(26, 42, 54). With the token set to red it is red. `--gl-list-leading-width: 84px` widens a `--lg` box from 40 to 84px, and the divider starts at 116px instead of 72px.
- **Status:** without a reset of `p` the card is 54px high instead of 82px.
- **Head:** with the close tokens at 44px, 20px and 1.8, the button is 44px, the glyph 20px and its stroke 1.8px. `__subtitle` stands 4px below the title.
- **Pages:** dark docs render as in 1.35.1. In the light docs only the title of the chosen row in the list section differs. The showcase is 28px shorter at its status card, and the phone of the landing page shows the same showcase.

---

## [1.35.1] – 2026-10-29

### Fixed

- **The example "Markenakzent auf Glas" (brand accent on glass) in `theme-override.css` lacked its light rule.** It set `--gl-color-primary-text` and `--gl-color-primary-on-glass` for a dark brand accent on `:root, [data-theme="dark"]`, and `:root` also matches a page in the light theme. Uncommented, it gave light pages the near-white accent text of the dark theme. A `[data-theme="light"]` rule after the dark one now resets both tokens, as the example of 1.26.0, the README, SKILL.md and the docs do. ([GlassKit Elements #48](https://github.com/JUNGHERZ/GlassKit-Elements/issues/48), comment)

Measured in Chromium 153, WebKit 26.6 and Firefox 151 with `--gl-color-primary: #0082BB` and the example uncommented. In the light theme both tokens are the primary, as without the example. In the dark theme a link reads 7.20:1 on the page and 6.70 to 6.79:1 on a card, and the primary action of a modal 9.86:1 or more.

Only the commented example changed. `glasskit.css` differs from 1.35.0 in its version header alone, so the pages render as in 1.35.0.

---

## [1.35.0] – 2026-10-29

### Added

- **A sheet at a side, and one that leaves the page usable: `.glass-sheet-overlay--start` / `--end` and `--modeless`.** On a desktop two common layouts need the sheet at a side: a modal panel at the right edge (restoring a version), and a modeless side sheet beside a list whose chosen row stays in view. The sheet only rose from the bottom, and a `transform` set from outside also applied to the open state.
  - `--end` or `--start` on the overlay puts the panel at that side, with a card's corners and no grip. It is as high as the window less `--gl-sheet-side-inset` (16px) at both ends and that far from its edge, and `--gl-sheet-side-width` (440px) wide.
  - It slides in from that side, mirrored right to left, and its actions stand side by side at its foot.
  - `--modeless` has no scrim and no blur, and only the panel takes the pointer. Open that dialog with `show()`: the page stays usable, and a modal opened later lies above it.
  - `--gl-sheet-z-index` (1000) stacks the overlay.

  ([GlassKit Elements #44](https://github.com/JUNGHERZ/GlassKit-Elements/issues/44))
- **A head for the sheet: `__head` with `__eyebrow`, `__leading`, `__trailing` and `__close`.** Designs put a short line above the title ("RESTORE"), a 56px icon chip before it, a badge after it, and a × at the end. The sheet's head held only the title.
  - `__head` takes the title's place and spacing, and a title alone in it stands as it did without one.
  - `__close` is a round glass button, 32px with a 44px target.

  ([GlassKit Elements #43](https://github.com/JUNGHERZ/GlassKit-Elements/issues/43))
- **Room beside a list title and below its subtitle, and tokens for its type: `__title-row`, `__title-trailing`, `__extra`, `--gl-list-title-size`, `--gl-list-title-weight`, `--gl-list-subtitle-size`.** History rows show a badge "AI" beside the title and an "Undo" link below the subtitle, at 64px with a 13px subtitle.
  - `__title-trailing` moves under the title where the row is too narrow, and the title keeps its ellipsis.
  - In a `--center` row the title row stays centred.

  ([GlassKit Elements #42](https://github.com/JUNGHERZ/GlassKit-Elements/issues/42))
- **Tokens for the chosen list row: `--gl-list-item-selected-inset`, `-radius`, `-shadow`, `-color`, `-weight`.** The pill of 1.34.0 could only change its surface. Inset 0, radius 0 and shadow none make a flat tint over the whole row. ([GlassKit Elements #42](https://github.com/JUNGHERZ/GlassKit-Elements/issues/42))
- **A coloured logo as a segmented icon: `.glass-segmented__icon--color`.** The line icon's stroke reached a logo's shapes, which then came out outlined in the text colour. With `--color` the icon keeps its own fills and strokes; attributes on the `<svg>` itself lose to the slotted rule in all three engines, so the modifier is needed. ([GlassKit Elements #47](https://github.com/JUNGHERZ/GlassKit-Elements/issues/47))
- **`--gl-status-color`** for the message of a status line ([GlassKit Elements #45](https://github.com/JUNGHERZ/GlassKit-Elements/issues/45)), **`--gl-segmented-bg`** for the segmented track, and **`--gl-sheet-bg`** and **`--gl-modal-bg`** for the surfaces of sheet and modal ([GlassKit Elements #48](https://github.com/JUNGHERZ/GlassKit-Elements/issues/48)).
- **`--gl-color-primary-on-glass`, the primary as text on the glass of a card, a modal or a sheet.**
  - A card is brighter than the page. GlassKit's own orange read 4.18:1 as a link on a card in dark mode, and a brand's accent less.
  - Links in `.glass-prose`, the range value, accent rows, the hovered accordion and the primary modal action take it there now. In dark mode it is the primary text with 40% white; in light mode, the primary text.
  - A link of the page's own on a card uses it as well.

  ([GlassKit Elements #48](https://github.com/JUNGHERZ/GlassKit-Elements/issues/48), comment)

### Changed

- **Dark glass keeps its contrast.** In dark mode the glass of a modal or a sheet is brighter than the page, most at its top. White text on badges and segments there read 2.9 to 4.7:1, and a chosen badge in the lightened accent 1.9 to 3.3:1. In dark mode now:
  - The glow of modal and sheet starts at the card's middle glow (`--gl-dialog-glow-top`).
  - A segmented control on them lies in a well (`--gl-dialog-well`, black 10%), its chosen option one step darker (`--gl-dialog-raised`).
  - A tertiary button is one step darker (`--gl-dialog-control`).
  - Badges and tertiary buttons take no blur of their own. Chromium counted the dialog's glow twice beneath a nested backdrop filter, which is why it measured lower than WebKit and Firefox.
  - A chosen badge says its label in the text colour (`--gl-badge-selected-color`); border and tint show the selection.
  - A segmented control or badge whose tokens the page sets keeps them. Light mode is unchanged.

  ([GlassKit Elements #48](https://github.com/JUNGHERZ/GlassKit-Elements/issues/48))

### Compatibility

- Light mode renders as in 1.34.0. In dark mode modals, sheets, chosen badges and accent text on cards look as described above.
- Six theme tokens are new in both theme blocks: `--gl-dialog-glow-top`, `--gl-dialog-well`, `--gl-dialog-raised`, `--gl-dialog-control` and `--gl-badge-selected-color` (unset in light mode), and `--gl-color-primary-on-glass` (the primary text in light mode). The no-JS light mirror of GlassKit Web needs these six lines from the light block; its `check:tokens` names them.
- In plain markup `__title-row`, `__head` and the new places are optional: a list title or a sheet title without them stands as before.

Measured in Chromium 153, WebKit 26.6 and Firefox 151, at the top of an 820px dark sheet over GlassKit's dark page, with the background taken from the pixels under each text:

| Text | 1.34.0 | 1.35.0 |
|---|---|---|
| white on a badge | 2.87 to 4.65:1 | 6.00 to 6.79:1 |
| a chosen badge, GlassKit's orange | 1.91 to 2.74:1 | 4.66 to 5.22:1 (white) |
| a chosen badge, accent #0082BB | 2.27 to 3.29:1 | 5.67 to 6.37:1 (white) |
| the chosen and an open segment | 3.40 to 3.84:1 | 5.45 to 7.70:1 |
| a field's text (Chromium) | 3.89:1 | 5.47:1 |
| a tertiary button | 2.98 to 4.00:1 | 4.69 to 5.35:1 |
| a link on a card, GlassKit's orange | 4.18:1 | 5.54 to 5.61:1 |

The side sheet measures 440px wide, 16px from the edge and both ends, and slides in from the right, or from the left right to left. Docs (English and German), README, SKILL.md and `theme-override.css` describe all of it. With the new stylesheet the light docs, showcase and landing pages render pixel-identical to 1.34.0 in all three engines, apart from the new examples. In dark mode only the chosen badges and the previews of modal and sheet differ as well.

---

## [1.34.0] – 2026-10-28

### Added

- **Tiles side by side: `.glass-list--grid`.** A grid of components — news, opening hours, a submenu to move them into — had no place in GlassKit: the list stacks rows, and a page drew tiles of its own.
  - `--grid` lays the items out as tiles: as many columns as fit at `--gl-list-tile-width` (140px), `--gl-list-tile-gap` (12px) apart, each at least `--gl-list-tile-min-height` (112px) high.
  - Every tile is a pane of glass of its own, with the surface, edge light and shadow the list has as a whole; the list itself has none. The icon stands at the top, title and subtitle at the foot, `__trailing` in the top end corner, a `.glass-sort__handle` in the bottom end corner. There are no dividers.
  - Hover, the focus ring and the chosen state work as on rows. A tile with more to say grows; its text never shrinks below its lines.
  - `.glass-list__item--tile` makes a row a tile where it cannot be a child of the grid, as in GlassKit Elements' `<glk-list grid>`, whose rows lie in shadow roots of their own.

  ([GlassKit Elements #40](https://github.com/JUNGHERZ/GlassKit-Elements/issues/40))
- **A chosen list row: `.glass-list__item.is-selected`.** A compact list beside an editor marks the entry that is open. The list had no such state, and the tree's `.is-selected` belongs to its rows.
  - It lays a pill of raised glass into the row, as the chosen tree row and the active row of a sidebar have: `--gl-list-item-selected-bg` (unset `--gl-surface-4`), `--gl-inset-strong`, `--gl-shadow-btn`, the title semibold and the icon in the accent.
  - A chosen tile is raised glass as a whole.
  - Hover and press leave it as it is, and the keyboard ring stays around the row.
  - `aria-current="true"` on the row tells assistive technology which entry it is (`aria-selected` in a listbox).
  - While the row is a drop target of a drag, the pill makes way for the line or the tint.

  ([GlassKit Elements #39](https://github.com/JUNGHERZ/GlassKit-Elements/issues/39))
- **Where the dividers start: `--gl-list-item-divider-inset`.** A sortable list of components shows the grip first: grip, icon, title, actions. The divider started after a 28px icon, under the icon, and a project moved it through a stylesheet adopted into every item.
  - The token sets the start for rows laid out otherwise, on the list or one row.
  - A row whose first child is a `.glass-sort__handle` lets the line run from its padding, since the grip's width is the page's. Set the token to where the text begins, 90px for an 18px grip and a 28px icon.

  ([GlassKit Elements #38](https://github.com/JUNGHERZ/GlassKit-Elements/issues/38))
- **An upright drop line for items side by side: `.is-sort-inline`.** With `.is-sort-before` or `.is-sort-after`, the line stands at the target's start or end edge, for tiles in a grid. Between the tiles of a `--grid` it stands in the middle of the gap. ([GlassKit Elements #40](https://github.com/JUNGHERZ/GlassKit-Elements/issues/40))
- **A larger icon field in the tree: `--gl-tree-icon-size`.** A tree of components shows each entry's chip in the icon field, a tinted square of 28px with the component's symbol, as list rows do. The field was 18 by 18px with no token, and a 28px chip came out 18 by 28px. The token (18px) sizes the field and its SVG. ([#26](https://github.com/JUNGHERZ/GlassKit/issues/26))

### Fixed

- **The tint of a drop target shows over the hover and the chosen state.** `.is-sort-inside` and `.is-sort-refused` weighed less than `.glass-list__item--interactive:hover` and `.glass-tree__row.is-selected`. An interactive row under the pointer, which a drop target always is, settled at the hover surface, and a chosen tree row kept its own, so only the ring showed. In 1.33.0 such a row ended at `rgba(255, 255, 255, 0.6)` in all three engines; now it shows the tint.

### Compatibility

- Nothing changes for a project that sets none of the new classes and tokens, with one exception: a row whose first child is a `.glass-sort__handle` now runs its divider from its padding instead of from 60px.
- No theme token changed, so the no-JS mirror of GlassKit Web has nothing to update.

Measured in Chromium 153, WebKit 26.6 and Firefox 151:
- **Tree:** the issue's 28px chip comes out 28 by 28px with `--gl-tree-icon-size: 28px`. The row stays 36px high, and the default field stays 18px.
- **Lists:** the dividers start at 60px after an icon, at 20px with the grip first, and at 90px with the token.
- **Chosen row:** a pill 8px in from the sides and 3px from the ends, with 12px corners, unchanged on hover. The focus ring stays on top.
- **Tiles:** the line stands 2px wide in the middle of a 12px gap.

Docs (English and German), README, SKILL.md and `theme-override.css` describe the tiles, the chosen row, the divider's start, the upright line and the tree's icon size. With the new stylesheet the existing docs, showcase and landing pages render pixel-identical to 1.33.0 in all three engines. Only the new sections of the docs differ: the chosen row and the grip-first list under List, the tiles under Sorting.

---

## [1.33.0] – 2026-10-28

### Added

- **Tokens for the tab bar's icons, corners and active label.** A compact top bar drawn like `.glass-segmented` (18px icons, a 12px segment) or a rail of rounded squares had to wrap its icons in boxes of its own and change the global `--gl-radius-full` on the bar. The drop and the spotlight take that token too.
  - `--gl-tab-bar-icon-size` (24px) sizes the icon's box and its SVG.
  - `--gl-tab-bar-item-radius` rounds the floating items and the drop, unset a capsule as before.
  - `--gl-tab-bar-active-weight` sets the active label's weight, unset the medium of every label.

  Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issue's top bar: 18px icons and SVGs, a 12px drop, a 600 active label beside 500 for the others. ([#25](https://github.com/JUNGHERZ/GlassKit/issues/25))
- **A rail with its labels under the icons, a floating rail at an edge, and places before and after the items.** A desktop rail that names its items, a mark and the accessory above them, and an own pane of glass inset from the edge took a wrapper, overrides of the items' size and the global radius.
  - `.glass-tab-bar--labels` with `--rail` keeps the label under the icon, as on the floating bar. The items fill the rail's width, `--gl-tab-bar-rail-width`, at least `--gl-tab-bar-rail-item-height` (62px) high, with the corners of a button. `--gl-tab-bar-item-radius` sets their corners and the drop's alike.
  - `--floating` with `--vertical` and `--start` or `--end` makes a rail of its own glass at that edge. It is as high as the viewport less `--gl-tab-bar-floating-inset` (16px) at both ends, that far from its edge and clear of the safe areas, with a card's corners (`--gl-tab-bar-rail-radius`, 24px). In the flow, without an edge, a floating rail is such a pane as well, as high as its container; only the upright pill of the vertical dock stays a capsule.
  - `__leading` holds a mark or the accessory above the items, and `__trailing` a foot such as the account at the far end. In a row they sit before and after the items.
  - `__accessory-item` with `__accessory-label` sets the accessory's name under it.

  Measured in all three engines through GlassKit Elements with the issue's design: a 96px rail 16px from the start edge and the ends, as high as a 760px viewport less 32px, with 24px corners. The items are 78 by 62px with 16px corners, and the labels stand under their icons, a long one cut with an ellipsis. The mark and the accessory with its name sit at the top, the account at the bottom, and the drop runs along y. Right to left the rail stands at the right edge. ([GlassKit Elements #32](https://github.com/JUNGHERZ/GlassKit-Elements/issues/32))
- **A place at the end of a field's label row: `.glass-input-group--label-end`**, for "Forgot password?" on the line of the label "Password". The `__label-end` element comes after the field in the markup, so the keyboard reaches it after the field, which reads best in a sign-in form; the modifier draws it on the label's line, at its end. Measured in all three engines with an input, a textarea and a select: the link on the label's line, its end at the field's end, above the field, and Tab from the field to the link. Safari reaches links with Tab only with its preference or Option+Tab, as anywhere. ([GlassKit Elements #33](https://github.com/JUNGHERZ/GlassKit-Elements/issues/33))
- **A chip to choose with: `.glass-badge--md`.** An interactive badge was 25 to 26px high, a filter chip's size, below the room a choice in a form needs. `--md` is `--gl-badge-md-height` (36px) high, in the small text of a form. Interactive, it takes taps 4px above and below its edges, 44px in all, the target every control keeps. Measured in all three engines: 36px, a tap 3.5px above or below the edge goes to the chip, 4.5px below goes past it. ([GlassKit Elements #34](https://github.com/JUNGHERZ/GlassKit-Elements/issues/34))

### Changed

- **The tab bar's items move their colours, the press and the shadow, not their box.** Items, icons and labels transitioned `all` for 250ms. A bar that changed its layout (upright, floating, a rail) let padding, width and height glide, and an item measured 250ms later was 60 instead of 62px. They now transition `color`, `background-color`, `box-shadow`, `opacity` and `transform`. Measured in all three engines: an item switched from a row to a labeled rail has its 62px in the next frame. ([#25](https://github.com/JUNGHERZ/GlassKit/issues/25))

### Compatibility

- Nothing changes for a project that sets none of the new tokens and classes. One exception: a tab bar item that changes its size no longer glides into it.
- No theme token changed, so the no-JS mirror of GlassKit Web has nothing to update.

Docs (English and German), README, SKILL.md and `theme-override.css` describe the tokens, the labeled and floating rail, the places before and after the items, the label row's end and the chip. With the new stylesheet the existing docs, showcase and landing pages render pixel-identical to 1.32.0: in WebKit and Firefox on whole pages, in Chromium section by section, where full-page captures differ by rasterisation.

---

## [1.32.0] – 2026-10-27

### Added

- **The tab bar beyond the bottom edge: a sidebar, an icon rail, a bar docked at a side, a top bar.** `.glass-tab-bar` was a row fixed to the bottom of the viewport. A sidebar on the desktop, a rail of icons in a narrower window or a bar in the header meant a second navigation in the project's own markup, kept in step with the bar by hand. On phones whose system moves its own controls to a side, an unfolded iPhone Duo for one, the thumb rests at that edge and a bottom bar is out of reach. The items stay the same in every layout (icon, label, badge, active state, drop), and modifiers change only the bar:
  - `--vertical` makes it a column for a sidebar. The page's layout places it, and it is as high as its container. Each item is a row: the icon before the label at body size, the badge at the row's end. The active row stands on a surface of its own, `--gl-tab-bar-active-bg`, unset `--gl-surface-3`.
  - With `--start` or `--end` the column is fixed to that edge of the viewport instead, at full height and clear of the edge's safe area. Start and end follow the writing direction.
  - `--rail` shows the icons alone, `--gl-tab-bar-rail-width` wide (72px). The label is hidden from view but stays the item's name, and the badge goes back to the icon's corner.
  - `--top` puts a horizontal bar into the flow, for a sticky header: its border is at the bottom, there is no room for the home indicator, and from 640px the icon sits beside the label.
  - `.glass-tab-bar-dock--vertical` stands the floating bar upright at the end edge, or the start edge with `--start`. The accessory goes below the items, or above them with `--accessory-left`.

  Every bar's items now show a focus ring on keyboard focus, which they lacked, including the active item under the drop. An item may be a link, `a.glass-tab-bar__item`, so a view can open in a new tab. A long label in a sidebar row ends before the badge, `--gl-tab-bar-badge-room` (32px) from the row's end, and in the top bar the label keeps clear of the badge at the icon's corner. Without `:dir()`, the upright dock finds its edge through logical properties; only the safe area of that side needs `:dir()`. Measured in Chromium 153, WebKit 26.6 and Firefox 151 through GlassKit Elements:
  - A sidebar fills its grid row, and a rail is 72px wide with 48px items.
  - A rail docked at the end runs the full height at the right edge, or at the left edge right to left. The upright dock at the start sits at the left edge, or at the right edge right to left.
  - The top bar keeps its border at the bottom and puts the icon beside the label at 1100px.

  ([GlassKit Elements #25](https://github.com/JUNGHERZ/GlassKit-Elements/issues/25))
- **The drop's motion is tokens, and it runs along y in a column.** Durations and curves were literals in the stylesheet and in `glasskit-droplet.js`. A product that keeps its UI motion within about 240ms ease-out could not shorten the one motion that springs on for 850ms. In a column the drop jumped, because the script measured only `left` and `right` and dragged only along x. The motion now reads tokens, unset today's values, in the stylesheet and the script alike:

  | Token | Moves | Unset |
  |---|---|---|
  | `--gl-droplet-duration`, `--gl-droplet-easing` | the leading edge | 0.3s, `cubic-bezier(.3, 1.2, .5, 1)` |
  | `--gl-droplet-trail-duration`, `-trail-delay`, `-trail-easing` | the trailing edge | 0.5s, 40ms, `cubic-bezier(.5, 1.5, .45, .92)` |
  | `--gl-droplet-lift` | the squash while travelling | 0.86 (1 squashes nothing) |
  | `--gl-droplet-lift-duration` | how long the squash holds | 280ms |
  | `--gl-droplet-settle-duration`, `-settle-easing` | the spring back | 0.55s, `cubic-bezier(.34, 1.8, .5, 1)` |
  | `--gl-droplet-lens-duration`, `-lens-easing` | the item under the drop | 0.4s, `cubic-bezier(.34, 1.6, .5, 1)` |

  The script follows the drop for as long as the tokens say: the trail's delay and duration, or the leading edge's if that is longer, plus 80ms, which is 620ms as before. The issue proposed waiting for the last `transitionend`. A duration of 0 ends no transition, so the tokens are the safer clock.

  In a column the script reads the axis from `aria-orientation="vertical"` or the row's flex direction. It sets `data-droplet-axis="y"` and the directions `down` and `up`, and the drop runs along `top` and `bottom` on the same tokens. Its centre picks the item under the lens, a drag follows the pointer along y and scrolls at the top and bottom edges, and the row hands sideways swipes to the page (`touch-action: pan-x`). A drop in a horizontal bar at the top of a page, static or floating, worked before and is kept in the docs.

  Measured with the issue's journey in all three engines, from a tap to the last frame in which a value changed:
  - Unset, the drop moves as in 1.31.0. In a top bar the leading edge settles after 303 to 316ms, the trailing edge after 551 to 560ms and the spring after 842 to 847ms. A sidebar and a plain column run the same journey along y, with `bottom` at 297 to 308ms, `top` at 540 to 553ms and the spring at 841 to 851ms.
  - With the issue's 240ms ease-out and one line more, `--gl-droplet-lift-duration: 0ms`, every edge stops after 242 to 254ms in the top bar, the sidebar and the column alike, and the shadow settles within 40ms. Without that line, the lift's deeper shadow still fades back until about 600ms.

  ([#23](https://github.com/JUNGHERZ/GlassKit/issues/23))
- **A fill of its own for white text on the accent: `--gl-btn-primary-bg` and `--gl-color-primary-fill`.** White text on the primary button, the chosen day of `.glass-calendar` and `.glass-date-strip` and the current step's number reads 2.03 to 3.77:1 on the default orange. The same token also draws focus rings, borders and the accent as text, so it could not be darkened for the fill alone. `--gl-btn-primary-bg` replaces the whole background of `.glass-btn--primary`, with today's gradient as the fallback, as the toggle and the radio already allow. `--gl-color-primary-fill` fills the chosen days and the current step, unset `--gl-color-primary`.

  With `color-mix(in srgb, var(--gl-color-primary) 75%, #000)` as the fill in the light theme and 65% in the dark one, measured in all three engines, white reads:
  - 4.53:1 on the chosen days and the current step
  - 4.53 to 4.99:1 (light) and 4.53 to 5.82:1 (dark) on a button gradient from these mixes

  The docs show the other way as well, a dark ink: the 17% ink, and as an opt-in `contrast-color()` behind `@supports`, which resolves to black on the default orange in Chromium 153, WebKit 26.6 and Firefox 151. That gives 7.82 / 6.67 / 5.56:1 (light) and 10.36 / 7.06 / 5.85:1 (dark) on the three stops of the gradient. ([#24](https://github.com/JUNGHERZ/GlassKit/issues/24))
- **`.glass-tooltip`**: a short name or hint for a control on hover and focus, such as an icon-only button, a rail item or a row action. It is small text on the popover's glass with its edge light, tinted far enough to read over anything: 6.31:1 or more in both themes, white under a dark tooltip included, in all three engines. It is at most `--gl-tooltip-max-width` (240px) wide. `--gl-tooltip-bg` and `--gl-tooltip-color` recolour it. With the `popover` attribute it sits in the top layer and fades in and out, without fading under `prefers-reduced-motion`. GlassKit Elements' `<glk-tooltip>` places it, shows and hides it and names the control. ([GlassKit Elements #29](https://github.com/JUNGHERZ/GlassKit-Elements/issues/29))
- **`.glass-menu`**: a list of actions behind a button, on the popover's glass with the card's corners, the focused item rounded concentrically within them, and in the top layer like the tooltip.
  - Items are buttons with `role="menuitem"`, or `menuitemcheckbox` and `menuitemradio`, whose `aria-checked` (or `.is-checked`) shows the check mark.
  - Each item can have an icon before its label and a hint such as a shortcut at its end.
  - `--danger` takes the error colour for destructive actions. `aria-disabled="true"` leaves an item announced but inert.
  - `__separator` and `__group-label` divide the list.

  The keyboard of the WAI-ARIA menu button is GlassKit Elements' `<glk-menu>`. ([GlassKit Elements #30](https://github.com/JUNGHERZ/GlassKit-Elements/issues/30))
- **`.glass-tree`**: levels that open and close, such as the structure of an app or menus with submenus. Each item is a row: a twisty that turns when the item opens (mirrored right to left), an icon, the label, and something at the end. Rows are indented by `--gl-tree-indent` (20px) per level, read from `--gl-tree-level`, at least `--gl-tree-row-height` (36px) high, with the children in a `__group` below. The states are:
  - `.is-selected`, on raised glass like the active row of a sidebar, and `.is-expanded`
  - `.is-leaf`, which has no twisty
  - `.is-loading`, whose twisty becomes a small spinner while children load
  - `.is-error`, whose twisty becomes a "!" in the error colour when they could not load
  - `.is-disabled`

  In plain markup the focused `[role="treeitem"]` shows its focus on its row instead of the browser's outline around it and its children. GlassKit Elements' `<glk-tree>` brings the roles and the keyboard of the WAI-ARIA tree view. ([GlassKit Elements #26](https://github.com/JUNGHERZ/GlassKit-Elements/issues/26))
- **`.glass-breadcrumbs`**: the path through nested levels, as a `<nav>` around an `<ol>`.
  - Crumbs are links or buttons. The current level is plain text with `aria-current="page"`.
  - The separators are drawn by CSS, so assistive technology does not read them, and they mirror right to left.
  - A crumb longer than `--gl-breadcrumbs-crumb-width` (200px) ends in an ellipsis.
  - `__overflow` stands for the middle levels where the path does not fit. Its item, `__item--overflow`, keeps its width where the path still does not fit.
  - `.is-drop-target` and `.is-drop-refused` show a crumb under a dragged item.

  ([GlassKit Elements #27](https://github.com/JUNGHERZ/GlassKit-Elements/issues/27))
- **The states of a drag that reorders a list or a tree.**
  - The dragged item stays in place, faded (`.is-sort-source`), while a raised copy, `.glass-sort__ghost`, follows the pointer in the top layer.
  - A line shows where the item lands before or after another (`.is-sort-before`, `.is-sort-after`), indented to the level it lands on.
  - An item that takes it inside lights up (`.is-sort-inside`), and one that refuses it shows the error colour (`.is-sort-refused`).
  - `.glass-sort__handle` holds a drag handle that starts a drag at once, even by touch.

  `--gl-sort-duration` (180ms) and `--gl-sort-easing` (ease-out) time the glide of GlassKit Elements' sortable lists and trees. ([GlassKit Elements #28](https://github.com/JUNGHERZ/GlassKit-Elements/issues/28))
- **`.is-flash` on a tree row or a list item**: a 1.2s flash for an item that changed elsewhere, on another device or by an undo, so the eye finds it among the others. `--gl-flash-color` tints it, unset 30% of the primary, and there is no flash under `prefers-reduced-motion`. GlassKit Elements' `highlight()` sets it. ([GlassKit Elements #26](https://github.com/JUNGHERZ/GlassKit-Elements/issues/26))
- **More for `.glass-table`: sorting, a sticky header, row actions, an empty state, cards on narrow screens.**
  - A header cell can hold a `__sort` button, whose arrow follows `aria-sort` on the `th`.
  - A sticky header with sideways scrolling did not combine before: a wrap with `overflow-x: auto` scrolls on both axes, so a sticky header stuck to the wrap, which never scrolled vertically. `.glass-table-wrap--sticky` now makes the wrap the scroller in both directions, at most `--gl-table-max-height` (60vh) high, and `--sticky` keeps the header cells at its top on `--gl-table-header-bg`, with the line below them as an inset shadow, which a collapsed border would leave behind. Of the two ways the issue offered, this is the first; the second would keep the header in step with the body's `scrollLeft` while the page scrolls.
  - `__actions` cells stay at the row's end while the table scrolls sideways, on a surface of their own once it does (`--scrolls`).
  - `.glass-table-frame` shades an edge where more columns wait, and `__empty` holds an empty state.
  - `--list` makes each row a card, with the column's name before each value. The names come from `data-label` and are shown as generated content without alternative text, so a screen reader, which still has the hidden header, does not hear a column twice.
  - `--gl-table-cell-padding` and `--gl-table-header-padding` set the room in the cells.

  GlassKit Elements' `<glk-table>` brings it all to a native table. ([GlassKit Elements #31](https://github.com/JUNGHERZ/GlassKit-Elements/issues/31))
- **`.glass-popover` in the top layer.** With the `popover` attribute, the panel is shown with `showPopover()` and placed by script at fixed coordinates. A box with `overflow: hidden` around it no longer cuts it off, and closed it takes no room, where before it still widened the page by its box. The fade keeps it in the top layer until it ends, and a popover without the attribute works as before. GlassKit Elements' `<glk-popover>` does this, flipped and shifted at the viewport's edges. ([GlassKit Elements #29](https://github.com/JUNGHERZ/GlassKit-Elements/issues/29))

### Changed

- **The radio's dot follows the ink on the primary.** `.glass-radio__dot` was white unless `--gl-radio-dot-color` was set. With a dark ink in `--gl-color-on-primary`, the checkbox tick turned dark and the radio dot stayed white on the same orange. It now falls back to `--gl-color-on-primary`, and white only after that. ([#24](https://github.com/JUNGHERZ/GlassKit/issues/24))
- **The weekday on the chosen day of `.glass-date-strip` is as strong as the number.** At `opacity: .75` it stayed at 3.28:1 even on the fill above, where the number reaches 4.53:1, and now it reaches 4.53:1 as well. On the default orange it reads a little brighter. ([#24](https://github.com/JUNGHERZ/GlassKit/issues/24))
- **An interactive list row shows a ring on keyboard focus**, inside the row, since the list clips what lies outside it. The tint alone was too faint to find the focus. ([GlassKit Elements #28](https://github.com/JUNGHERZ/GlassKit-Elements/issues/28))

### Compatibility

- Nothing changes for a project that sets none of the new tokens or classes, apart from three things:
  - Keyboard focus is visible on tab bar items and on interactive list rows.
  - The weekday on a chosen date strip day is fully opaque.
  - The radio dot is dark where a project has set a dark `--gl-color-on-primary`, which is the point. `--gl-radio-dot-color: #fff` keeps it white.
- Products that copy GlassKit's tokens, such as the no-JS mirror of GlassKit Web, have nothing to update: no existing token changed its value.

Docs (English and German), README, SKILL.md and `theme-override.css` describe the new components, the tab bar's layouts, the drop's tokens and axis, the fill tokens and the dark ink. The showcases show the menu, the tooltip, the breadcrumbs, the tree and a sidebar. With the new stylesheet and script, the existing docs, showcase and landing pages render pixel-identical to 1.31.0, apart from the weekday on the chosen date strip day: in WebKit and Firefox on whole pages, in Chromium section by section, where full-page captures differ by rasterisation.

---

## [1.31.0] – 2026-10-25

### Added

- **Hooks of the button's own: `--gl-btn-radius`.** `.glass-btn` took its corners from `--gl-radius-btn`, which `.glass-list`, `.glass-status`, `.glass-toast`, `.glass-accordion__item` and `.glass-segmented` share, so a project that wanted pill-shaped buttons turned lists, toasts and the segmented control into capsules as well; the height had a hook of its own, the radius none. `--gl-btn-radius` rounds the buttons alone, unset `--gl-radius-btn`; `--sm` reads `--gl-btn-radius-sm`, then `--gl-btn-radius`, and keeps its 12px while neither is set. The issue proposed the small size falling back to `--gl-radius-sm` directly; through `--gl-btn-radius` one value shapes every size, which an app builder that lets each app choose the shape of its buttons needs. Measured in Chromium 153, WebKit 26.6 and Firefox 151 with the issue's page: with `--gl-btn-radius: 9999px` on `:root` the buttons are round, while the list, the segmented control, the status card, the toast and the accordion item stay at 16px; `--gl-btn-radius-sm: 4px` changes the small buttons alone. ([#20](https://github.com/JUNGHERZ/GlassKit/issues/20))
- **Room beside the label for every button: `--gl-btn-padding-x`.** Only `--auto` had a horizontal padding, 24px; every other button kept the browser's, 6px in Chromium and WebKit and 4px in Firefox. A small button whose width came from its text — in a row of actions, in an empty state, a GlassKit Elements `<glk-button size="sm">` in a flex row — touched the text with its edges, pill-shaped ones even more visibly. Every button now has `padding-inline: var(--gl-btn-padding-x, 24px)`, the padding of `--auto`, and `--sm` reads `--gl-btn-padding-x-sm` first. The vertical padding stays as it was, so a full-width button keeps its label where it was and an `--auto` button its width to the tenth of a pixel. The issue proposed 0 as the default with values of their own for `--sm` and `--auto`; one value for every size keeps `--sm --auto` buttons — the image picker's, the empty state's — as they were, and a small button in a row now looks like one of them. Measured with the issue's page: the text of the small button starts 25px from its edge, before 7px (Firefox 5px). ([#22](https://github.com/JUNGHERZ/GlassKit/issues/22))
- **A colour of the count's own in the segmented control: `.glass-segmented__badge--primary`, `--success`, `--warning`, `--error`**, and tokens for its size and hairline. The count could be coloured only through the option's tone, which also puts the dot before the label, or through its three colour tokens; its height (16px), its font size (11px) and the missing hairline were fixed. So a red count of new calls on an "Open" option without a dot, or a count as large as a `.glass-badge`, could not be had. The four classes give the count the look of the badge variants — the state tint over a doubled scrim, a hairline in the state colour, the readable text colour — without the dot; where the option has a tone too, the count's own colour wins. `--gl-segmented-badge-height` (16px, also its least width), `--gl-segmented-badge-font-size` (11px) and `--gl-segmented-badge-border` (a colour, drawn inside the neutral count, unset none) size and outline it. Measured in all three engines, the four colours reach 4.71:1 or more in both themes, inline, under the drop and at the icon's corner, on the chosen option and beside it; the new `--primary` 4.79:1 in the light theme and 5.10:1 in the dark one. ([#21](https://github.com/JUNGHERZ/GlassKit/issues/21))

### Changed

- **Muted text, card text and icons reach WCAG AA by default.** In the light theme `--gl-color-text-muted` read 3.41:1 on the page and 3.47:1 on glass, `--gl-card-text-color` 4.00:1 and `--gl-icon-muted` 2.05:1 — below the 4.5:1 text needs and the 3:1 of icons that carry a meaning; in the dark theme muted text read 4.45:1 on glass. Light: muted text 55 → 68 %, card text 60 → 68 %, icons muted 35 → 55 %, default 50 → 65 %, strong 70 → 80 % (the card icon and the tertiary icon follow the default), so the three steps keep their order; dark: muted text 60 → 65 %. The select's chevron follows the muted text in both. Measured with the issue's page in Chromium 153, WebKit 26.6 and Firefox 151: in the light theme muted text 4.97:1 on the page and 5.09:1 on glass, card text 5.09:1, icons 3.41, 4.54 and 7.23:1; in the dark theme muted text 5.88:1 and 4.92:1. Two points of the issue were decided otherwise. `--gl-color-primary-text` stays the primary: GlassKit's light orange reads 2.43:1 as text, but a fixed mix with black would darken every brand alike and a darker one far more than it needs, a pink at 4.33:1 to 8.79:1; docs, README and SKILL.md show the recipe for a light theme that keeps the orange (`--gl-color-primary-on-surface`, 5.8:1). White on the primary button stays part of the look, as decided in 1.7.0 (2.68:1 light, 2.03:1 dark on the lightest stop of the gradient); the docs now show the dark ink as well, 4.6:1 or more on every stop. ([#19](https://github.com/JUNGHERZ/GlassKit/issues/19))

### Compatibility

- Small buttons that take their width from their text grow by 36px: in the docs and the showcase of GlassKit Elements "Small" from 51 to 87px and "Book" from 48 to 84px, and a row of three that fit the showcase's narrow column in one line now breaks into two. Plain markup changes only where a container shrinks a `.glass-btn` without `--auto` to its text. `--gl-btn-padding-x-sm` or `--gl-btn-padding-x` set another value.
- The light theme reads firmer: muted text, card text and icons are darker; in the dark theme muted text is a little brighter. A page that copies GlassKit's light tokens — the no-JS `prefers-color-scheme` mirror of GlassKit Web — updates its copies of these seven tokens and the chevron.

Docs (English and German), README, SKILL.md and `theme-override.css` describe the hooks, the colours of the count and the contrast. With the raised tokens and the chevron set back to their 1.30.0 values, docs, showcase and landing pages render pixel-identical to 1.30.0 in Chromium 153, WebKit 26.6 and Firefox 151 — in Chromium section by section, where full-page captures differ by rasterisation — apart from the new docs example of the coloured count.

---

## [1.30.0] – 2026-10-22

### Added

- **The sheet's overlay can be a native `<dialog>`, in the top layer.** `.glass-sheet-overlay` was made for a fixed `div` with `z-index: 1000`, so whether an open sheet covered the page depended on stacking contexts and on compositing: on an iPhone a fixed tab bar with a `backdrop-filter`, sliding in and out with a transform, now and then landed above it, and the page behind it stayed within reach. As `<dialog class="glass-sheet-overlay">` opened with `showModal()`, as the modal's has been since 1.20.0, the overlay lies in the top layer, above every fixed or transformed element of the page whatever its `z-index`; the page behind it is inert for the pointer, the keyboard and screen readers, and Escape arrives as the dialog's `cancel` event. `dialog.glass-sheet-overlay` undoes the dialog's own box — the size limits, margin, padding, border, colour and outline of the user agent — and its backdrop, and keeps its overflow hidden, so the panel rising from below the edge does not make the overlay scroll. Show with `showModal()`, then `.is-active` on the next frame; hide by removing `.is-active` and calling `close()` after the panel's `transitionend`. A `div` overlay works as before. GlassKit Elements' `<glk-sheet>` uses the dialog from 1.30.0 on. Measured in Chromium 153, WebKit 26.6 and Firefox 151: the open dialog matches `:modal` and covers the viewport, and an open sheet renders pixel-identical to the `div` of 1.29.1, light and dark, 390 and 800px wide. ([GlassKit Elements #21](https://github.com/JUNGHERZ/GlassKit-Elements/issues/21))

### Fixed

- **An open accordion item takes the height of its content, however long.** `.glass-accordion__content` slid its `max-height` from 0 to 500px under `overflow: hidden`, so an item ended at 500px and cut off everything below, a "show more" row at its end included, and `<glk-accordion-item>` in GlassKit Elements had no part through which a page could lift the cap. The content is now a grid of one row that slides from `0fr` to `1fr`: the row is as high as the body, whatever that is, and follows content that grows while the item is open. Both tracks start at 0, the row so that the body's padding cannot hold a closed item open, the column so that a long word or a URL cannot make the body wider than the item. The slide keeps pace with the content now; with the cap it ran over 500px whatever the height, so a short item was fully open after 150 of 350 ms and a long one began to close only after a pause. Under `prefers-reduced-motion` the item opens and closes without sliding, which it did not before. The issue proposed measuring the content in script, `max-height` from `scrollHeight`; the grid does that in the stylesheet, for plain markup and GlassKit Elements alike. Measured with the issue's 40 rows of 30px in Chromium 153, WebKit 26.6 and Firefox 151: 1,220 of 1,220px visible, before 500; a closed item 0px high; 150 ms into opening, an item of 42px stands at 28px, before already at 42; 150 ms into closing, one of 192px at 61 to 71px, before still at 166 to 191; five rows added while it is open show at once; a long URL in the body lies exactly as in 1.29.1. ([GlassKit Elements #20](https://github.com/JUNGHERZ/GlassKit-Elements/issues/20))
- **A modal with nothing to focus no longer rings the screen.** `showModal()` then focuses the dialog itself, and Chromium and WebKit drew its focus ring along the edges of the viewport, which the dialog covers. `dialog.glass-modal-overlay` sets no outline now, nor does the sheet's dialog; Tab still goes to the first control. Found while comparing the sheet's dialog with the `div` it replaces.

Docs (English and German), README and SKILL.md describe the accordion's height and the sheet's dialog. With the new stylesheet, docs, showcase and landing pages render pixel-identical to 1.29.1: in WebKit and Firefox on the whole pages, in Chromium section by section, where the full-page captures of the docs differ by rasterisation in sections this release does not touch (badge, buttons, toggle, date strip).

---

## [1.29.1] – 2026-10-21

### Fixed

- **`.glass-list--flush` reaches both edges of its container.** It pulled the list out with negative margins of `--gl-space-lg` on both sides, but `.glass-list` kept `width: 100%`: with a fixed width the right margin does nothing, so the list only moved to the start — in a 600px card it ended 4px from the left inner edge and 44px from the right. In a flex column that centres its items it did not reach out at all, and right to left it moved the other way. The list is now as wide as its container's content plus the padding on both sides, an explicit width, so a flex or grid container that does not stretch its items gives the same result as a block. The second point of the issue: the inset was 20px while a card pads 24px, so even a list that stretched stopped short. The inset is now `--gl-list-flush-inset`; `.glass-card` and `.glass-modal__body` set it from the token of their own padding, `--gl-space-xl`, and elsewhere it stays 20px (`--gl-space-lg`), as documented, unless a container sets it. Being a custom property, it also reaches a list inside the shadow roots of GlassKit Elements. Measured in Chromium 153, WebKit 26.6 and Firefox 151: in a card, a modal body, a sheet, a page with 20px padding, a centring flex column, a grid cell and right to left, the list ends 0.0px from both inner edges; GlassKit Elements' `<glk-list flush>` in `<glk-card>`, `<glk-modal>` and `<glk-sheet>` the same. ([#18](https://github.com/JUNGHERZ/GlassKit/issues/18))

No page used `--flush`, so docs, showcase and landing pages render pixel-identical to 1.29.0 in WebKit and Firefox; the docs show a flush list in a card now (English and German), and README and SKILL.md name `--gl-list-flush-inset`.

---

## [1.29.0] – 2026-10-21

### Added

- **A count per segmented option: `.glass-segmented__badge`.** A row of tabs in an admin area — payments, subscriptions, invoices, tickets — had no place to say how much waits behind a tab. The tone dot says that something is there, not how much, so the count went into the label ("Tickets (1)"), where it read as part of it and could be neither styled nor announced apart. The badge is a small pill after the label, in tabular figures and inline, so a scrolling row and the drop measure the option with it. Without a tone it is neutral, a tint of the text colour over the state scrim; `--gl-segmented-badge-bg` and `--gl-segmented-badge-color` set it, both colours, both unset. With a tone it takes the state tint of `.glass-badge` over a doubled scrim. Put inside `.glass-segmented__icon` it sits at the icon's corner, as on the tab bar — the place for an `--icons` row — and is opaque there, the theme's middle background under its tint, because it covers the icon; `.glass-segmented__icon` is positioned for that. Measured in Chromium 153, WebKit 26.6 and Firefox 151, the 11px figures reach 5.65:1 or more in the dark theme and 4.71:1 or more in the light one, on the chosen option and beside it, neutral and in every tone, inline and at the corner; with a single scrim the neutral badge on the chosen option stayed at 3.75:1 in the dark theme, and a plain tint without any let the icon show through the figures at the corner. ([GlassKit Elements #19](https://github.com/JUNGHERZ/GlassKit-Elements/issues/19))

Docs (English and German), README and SKILL.md show the badge. Docs, showcase and landing pages render pixel-identical to 1.28.0: in WebKit and Firefox on the whole pages, in Chromium section by section, where the full-page captures of the docs differ by a rasterisation seam in the date strip whose layout is the same to the third decimal.

---

## [1.28.0] – 2026-10-20

### Added

- **Icons that are not inline SVG, in the tab bar, its accessory and the segmented control.** Every state of a tab icon was a `stroke` on `.glass-tab-bar__icon svg` — inactive, hover, active, under the drop, muted while the drop is dragged — so an icon font such as Material Icons, an `<img>` drawn as a mask or a custom element got none of them, and a project copied every state rule onto its own icon. The states now set `color` on `.glass-tab-bar__icon`, and the SVG strokes in `currentColor`: any icon in the box takes the colour, with the lens of the drop and the drag. The glow of the active tab lies on the icon itself, never on the badge; a font icon takes the box's 24px unless its own class sets a size. The accessory works the same way, with `color` on the button. In the segmented control `.glass-segmented__icon` puts an icon before an option's label: an 18px box, the SVG in `currentColor`, any other element inheriting the option's colour, growing under the drop like the tone dot, hidden by the `hidden` attribute. `--icons` makes a row of icons alone, a light / dark / auto switch: square options, each with its name in `aria-label` and `title`. Slotted SVGs are styled through `::slotted()` pairs, so GlassKit Elements can put any of these into a slot. Measured in Chromium 153, WebKit 26.6 and Firefox 151: a text icon and a mask icon in a tab take the inactive colour, the hover colour, the primary when active and while the dragged drop is over them, and the inactive colour again on the chosen tab while the drop is dragged away — before, they stayed white in every state; segmented icons are 18 × 18 px, an icon-only row 34 × 34 px per option, the icon under a dragged drop scales by 1.15. ([#17](https://github.com/JUNGHERZ/GlassKit/issues/17))
- **Tokens for the tab bar's literals:** `--gl-tab-bar-color` (icon and label of the inactive tabs; unset `--gl-icon-muted`), `--gl-tab-bar-label-size` (unset `10px`) and `--gl-tab-bar-z-index` (the fixed bar and the floating dock; unset `900`). Measured on GlassKit's own background in all three engines, the inactive 10px labels reach 3.6:1 in the dark theme and 2.1:1 in the light one with `--gl-icon-muted`, and 7.7:1 and 5.3:1 with `--gl-tab-bar-color: var(--gl-icon-strong)`. A fourth token goes beyond the issue: `--gl-tab-bar-hover-color` (unset `--gl-icon-default`). A project that sets a lighter inactive colour sets it too; without it, hovering such a tab darkened it, and inside GlassKit Elements no rule of the page reaches the hover state. ([#17](https://github.com/JUNGHERZ/GlassKit/issues/17))
- **Tokens for the chosen segmented option:** `--gl-segmented-active-bg`, `--gl-segmented-active-shadow` and `--gl-segmented-active-color`, like the tab bar's active item. On a dark brand background the light surface of the chosen option, and of the drop, left a white label below 4.5:1 (3.76:1 in the issue), and there was no hook. The tokens give the chosen option its surface, shadow and text colour, and the drop of `--droplet` takes the same surface and shadow, so one pair of values serves both looks; the colour also marks the option below a dragged drop. Unset, everything keeps its value. The shadow sits in shadow lists: switch it off with a zero shadow, not `none`. Checked in all three engines on plain markup and inside GlassKit Elements, where the tokens arrive by inheritance. ([#14](https://github.com/JUNGHERZ/GlassKit/issues/14))

### Fixed

- **Under a scaled ancestor the drop lands on the chosen item.** `glasskit-droplet.js` measured the items with `getBoundingClientRect()`, in viewport pixels scaled by every transform on an ancestor, and wrote the result as lengths in the row's own pixels. Under `transform: scale(0.7)` the drop sat at 70 % of the option's position and width, and since a transform changes no layout size, no observer saw it end: an app that zooms in on start, or a popover that opens from `scale(0.96)`, kept the drop beside its option until the value changed, and a drag carried the same offset. Distances on screen are divided by the row's scale now, at rest, while the transform runs and during a drag; nothing needs measuring again when it ends. Measured with the issue's markup in Chromium 153, WebKit 26.6 and Firefox 151: the drop sat at 131.7 / 56.1 px for an option at 188.6 / 80.1 px, before, in the middle of and after a 0.4 s transition to `none`; now it covers the option to 0.01 px at all three moments, on a segmented row and on a floating tab bar, and during a drag its centre sits under the pointer, where it was 41 px off. Without a transform the module writes the values of 1.27.0 to the last digit on every droplet row of the docs pages: a difference within the rounding of the computed size counts as no transform. ([#16](https://github.com/JUNGHERZ/GlassKit/issues/16))
- **The fixed tab bar centres its items without a home indicator.** It aligned the items to the top and reserved `env(safe-area-inset-bottom, 8px)` below them, but without a home indicator the inset is `0px`, not the fallback: on Android and on the desktop the 47px items sat 9px below the top edge of the 82px bar, with 26px empty below. The bar now uses `align-items: safe center` with `padding-bottom: max(var(--gl-space-xs), env(safe-area-inset-bottom, 0px))`: with a home indicator the items overflow the content box and `safe` keeps them at the top, without one they sit in the middle; a browser without `safe` keeps `flex-start`. Measured at 390px: 18 / 17px above and below the items in Chromium, 17.5 / 16.5px in WebKit, 17 / 16px in Firefox; with a 34px inset emulated in Chromium the items sit exactly where they sat, with a 20px inset in the middle of what is left. ([#17](https://github.com/JUNGHERZ/GlassKit/issues/17))
- **Seven steps fit a narrow column.** Below 360px only the current step keeps its label, but every part still gave way at once: the label shrank with the circles while the lines kept their 8px, so seven steps cut the current label and pushed the last circle past the column. In the narrow layout the circles keep their size now, the lines take only the room that is left, down to 2px at 4px from their neighbours, and only then does the current label shorten. The issue proposed `flex-shrink: 0` on the current step, which keeps the label whole at every width but lets the row run 4 to 5px past a 300px column; the lines with `flex-basis: 0` make the row fit wherever the circles do. Measured with the issue's markup in Chromium, WebKit and Firefox: in 1.27.0 the row ran 0.6 to 7.8px past columns of 280 to 360px and cut "Stammdaten" and "Kontenrahmen"; now it never runs past, "Stammdaten" (77px) stays whole from a 300px column on and "Kontenrahmen" (88px) from 310px, the circles stay 22px, and in a 640px column every step sits where it sat. ([#15](https://github.com/JUNGHERZ/GlassKit/issues/15))
- **The success and error accessories keep their white icon on hover.** Only the accent accessory restored its ink on hover; the other two took `--gl-icon-strong`, a dimmer white in the dark theme and dark grey (`rgba(26, 42, 54, 0.7)`) on the green and red capsules in the light theme. Found while moving the accessory to `color`.

### Compatibility

- A rule of your own that set `stroke` on `.glass-tab-bar__icon svg` or `.glass-tab-bar__accessory svg` to recolour the resting icons now reaches every state, the active one too: the states set `color` and the stroke follows it. Set `--gl-tab-bar-color` instead. A rule that set `stroke` for the active state keeps working.
- In the narrow steps layout the lines reach 2px closer to their circles.

Docs (English and German), README, SKILL.md and `theme-override.css` show the icons and the tokens. With the new tokens unset, docs, showcase and landing pages render pixel-identical to 1.27.0 in Chromium, WebKit and Firefox, except where this release changes them on purpose: the fixed tab bar in the docs, whose items moved to the middle, and the narrow steps, whose lines reach 2px closer to their circles.

---

## [1.27.0] – 2026-10-18

### Added

- **Droplet: a fluid selection for the tab bar and the segmented control.** `.glass-tab-bar--droplet` and `.glass-segmented--droplet` set the chosen item on a drop of glass that floats a little above the row, as in iOS 26. On a change the drop runs to the new item like water on a pane: the leading edge goes first, the trailing one follows and overshoots, the drop runs flatter on the way and settles with a small wobble, and the icons or the text it passes grow or light up as under a lens. A finger can drag it along the row; let go, and the item below it is chosen, a disabled one skipped. In a segmented row that scrolls (`--scroll`) a swipe still scrolls: only the drop itself is dragged, and the row scrolls along at its edges. The stylesheet draws the drop, the row's `::before`. The motion comes from the new optional module `glasskit-droplet.js`, without dependencies and about 4 KB minified: `attachDroplets(root)` attaches every `--droplet` row below a root, `attachDroplet(row)` one, and returns `update()` and `destroy()`. It follows `.is-active` and `aria-pressed="true"`, which the page keeps setting its own way, and clicks the item a drag ends on, so the page's own handler makes the choice. Without the module a row keeps its usual look, the tab bar its spotlight. The drop takes the active item's surface where a project set one (below); its highlight is the new `--gl-gloss-droplet`; `data-surface="solid"` and `"tint"` make it opaque; with `prefers-reduced-motion` it jumps. Measured in Chromium, WebKit and Firefox on both showcases: at rest and after a tap the drop covers the chosen item to 0.1 px; a drag picks the item below it and skips a disabled one; a drag held at the edge of a scrolling row scrolls it and picks an option beyond the first view; a swipe that starts beside the drop leaves it; and while the row scrolls the drop stays on its option. Docs, README, SKILL.md and both showcases (switch *Selection*) have it. ([#13](https://github.com/JUNGHERZ/GlassKit/issues/13))
- **The active tab can stand on a capsule of its own.** `--gl-tab-bar-active-bg` and `--gl-tab-bar-active-shadow` draw a surface behind the active item, like the selected tab of iOS 26; `--gl-tab-bar-spotlight-opacity: 0` turns the floating bar's spotlight off and `--gl-tab-bar-active-glow: none` the glow on the icon, which reads as a blur on a light capsule. All four are unset. A project that needed the capsule had to put a sheet of its own into `<glk-tab-item>` through `hostStyles`. The capsule is rounded like the item: a pill on the floating bar, 12px on the fixed one, whose items now carry that radius, invisible without a surface. Checked in all three engines for plain markup and GlassKit Elements, fixed and floating, unset and set. ([#13](https://github.com/JUNGHERZ/GlassKit/issues/13))

With the modifiers and tokens unset, docs, showcase and landing pages of GlassKit render pixel-identical to 1.26.0 in Chromium, WebKit and Firefox.

---

## [1.26.0] – 2026-10-18

### Added

- **`--gl-color-primary-text`, the primary as text.** The primary did two jobs: as a fill under white text — buttons, the checked toggle, the current step, the chosen day — and as text straight on the page or the glass: links in `.glass-prose`, the icon and label of the active tab, `.glass-modal__action--primary`, `.glass-list__item--accent`, `.glass-range-value`, the accordion trigger on hover and the chevron of an open item. A brand that darkens its primary in the dark theme so that white button text passes 4.5:1 got text too dark to read, and could not lighten it without changing every button. These eight rules take `--gl-color-primary-text` now, declared in both themes as `var(--gl-color-primary)`, so nothing changes until a project sets it. Measured on GlassKit's own dark background with `#c25028` as primary at 390 px, with `color-mix(in srgb, var(--gl-color-primary) 18%, #ffffff)` in the dark theme: a link on the page goes from 2.00:1 to 7.37:1, a link on a glass card from 1.37:1 to 5.05:1, the value of a range on a card from 1.78:1 to 6.55:1, the label of the active floating tab from 2.24:1 to 8.28:1. An accent row of a list on a card, the lightest place, goes from 1.06:1 to 3.47:1; white reaches 4.41:1 there. Docs, README, SKILL.md and `theme-override.css` show the recipe, with the light rule after the dark one, because `:root` matches a page in the light theme too. ([#12](https://github.com/JUNGHERZ/GlassKit/issues/12))
- **`--gl-tab-bar-active-color`** colours the icon and label of the active tab alone, where it is set; unset, they take `--gl-color-primary-text`. The spotlight of the floating bar lightens the active item more than any other surface, so a brand may need a lighter tone there than in running text. Glow and dot stay in the primary, the spotlight in `--gl-tab-bar-spotlight-color`. ([#12](https://github.com/JUNGHERZ/GlassKit/issues/12))

With the tokens unset, docs, showcase and landing pages of GlassKit and GlassKit Elements render pixel-identical to 1.25.0 in Chromium, WebKit and Firefox. Both tokens reach the shadow roots of GlassKit Elements by inheritance, with and without `glasskit.css` on the page. Checked in all three engines for plain markup and for the elements, in both themes, at the top of the page and in a nested `data-theme="light"` scope, which keeps the light primary.

---

## [1.25.0] – 2026-10-16

### Added

- **Tint surfaces: `data-surface="tint"`.** The solid preset mixes each surface over `--gl-color-bg-mid`, which fits a page whose background is the theme's middle colour. On a page with a background of its own — a brand colour, a photo, a pattern — an opaque surface stood out as a foreign block. The tint preset makes the surfaces in the flow of the page see-through tints of the text colour (`--gl-surface-1` … `-5` at 4, 6, 9, 12 and 16 %, the card glow likewise), nothing blurred: a field on a card stays as see-through as the card, and its contrast follows the text. What lies over other content keeps the solid values — modal, sheet, popover, toast and the tab bars, with the fields and rows inside them — and so do the milk surfaces, because a see-through secondary button would lose its dark text on a dark page. The solid values are kept as `--gl-solid-surface-1` … `-5` and `--gl-solid-card-glow-*` and follow `--gl-color-bg-mid`, so a brand sets that to its own colour. The solid preset is built on them now and renders pixel-identical to 1.24.0. Measured in Chromium, WebKit and Firefox, in both themes: of 19 elements rendered over red and over blue — plain and GlassKit Elements, one nested `data-theme` scope among them — the ones in the flow show the page through, while the panels, the secondary button and a field inside a popover do not; `<glk-modal>`'s panel is opaque inside its shadow root; nothing is blurred. The showcase switch has a third option. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **`--gl-blur-overlay`, a blur behind dialogs that the presets leave alone.** `.glass-modal-overlay` and `.glass-sheet-overlay` blur with it where it is set, else with `--gl-blur-soft` as before, which the surface presets set to `0`. A blurred dimmer suits a page without glass as well. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **Toggle track tokens:** `--gl-toggle-track-bg` and `--gl-toggle-track-bg-checked`; unset, `--gl-surface-2` and the primary gradient. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **Radio tokens:** `--gl-radio-bg`, `--gl-radio-bg-checked`, `--gl-radio-border`, `--gl-radio-border-checked`, `--gl-radio-dot-size` and `--gl-radio-dot-color`; unset, today's values. A ring in the text colour that turns the accent colour takes six declarations, shown in the docs. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **`--gl-textarea-field-sizing`:** `content` lets text areas grow with their text where `field-sizing` is supported. It is off by default because it ignores `rows`: a text area with `rows="8"` would shrink from 214 to 120 px. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **`--gl-input-picker-icon`:** `none` hides Chromium's picker button of date and time fields, and the arrow of a datalist, for a field whose prefix is the picker. Unset, every browser keeps its own (`revert`). ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))

### Fixed

- **An empty `.glass-label` takes no room.** It kept the input group's 8px gap above its field. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **A long value or placeholder in `.glass-input` ends in an ellipsis** while the field is not being edited, instead of being cut off. ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))
- **A read-only or disabled text area has no resize handle.** ([#11](https://github.com/JUNGHERZ/GlassKit/issues/11))

With the presets and the new tokens unset, docs, showcase and landing pages of GlassKit and GlassKit Elements render pixel-identical to 1.24.0 in Chromium and WebKit.

---

## [1.24.0] – 2026-10-14

### Added

- **Solid surfaces: `data-surface="solid"`.** GlassKit had one look, glass. An app that needed opaque surfaces — admin screens, forms on a plain background, designs without glass — built that variant itself and had to check it on every release, since a new literal could slip past it. The preset on `<html>`, next to `data-theme` and `data-density`, makes every surface opaque and turns blur and gloss off. Each surface (`--gl-surface-1` … `-5`, the milk surfaces, the card glow) takes the colour the glass shows over the theme's middle background, `--gl-color-bg-mid`, so the surfaces keep their order and a re-branded background carries over. `--gl-blur*` are `0px`; the `--gl-inset-*` shine, the gloss, the white glow in `--gl-shadow-glow` and the see-through toggle thumb are gone. Borders, drop shadows, the tints of badges and chips and the dimming overlay stay. A theme scope inside the page — an element with its own `data-theme` — stays solid. The preset is tokens only, so a project tunes it like a theme, and `build-styles-js.mjs` puts both of its blocks into `tokensCss`, so it also reaches pages that load only GlassKit Elements. Measured in Chromium, WebKit and Firefox, in both themes: 40 components, plain and as GlassKit Elements, each rendered once over red and once over blue, show the same pixels inside (with glass, all 40 differ), and every `backdrop-filter` computes to `blur(0px)`. The docs have a preview, the showcase a Glass / Solid switch. ([#9](https://github.com/JUNGHERZ/GlassKit/issues/9))
- **The gloss is made of tokens.** `--gl-gloss-card` (the highlight along the top edge of the glow card), `--gl-gloss-modal` (the same on the modal), `--gl-gloss-progress` (the sheen on the progress fill) and `--gl-range-thumb-border` (the rim of the range thumb) were literals that no skin could reach. Their defaults are the old values. ([#9](https://github.com/JUNGHERZ/GlassKit/issues/9))

With the attribute unset, the stylesheet renders pixel-identical to 1.23.0, measured on the docs, showcase and landing pages of GlassKit and GlassKit Elements in Chromium and WebKit.

---

## [1.23.0] – 2026-10-14

### Added

- **List text can wrap, decided once for a whole app.** The title and subtitle of a list row keep to one line, cut with an ellipsis, and `--wrap` clamps the subtitle at three lines. Nothing could change that: on a phone, where a row beside an icon and a badge leaves a column of 120 to 200 px, names, legal terms and explanations lost their end, and inside GlassKit Elements' `<glk-list-item>` a project could not reach the rules at all. Three tokens decide it now, on `:root` for the whole app or on one list or one row: `--gl-list-title-white-space` and `--gl-list-subtitle-white-space` (`nowrap` unless set, `normal` wraps) and `--gl-list-subtitle-lines` (the clamp of `--wrap`, `3` unless set, `none` shows every line). A centred row follows the title token. The tokens are inherited, so they reach the shadow root of `<glk-list-item>` like the colours do. Unset, every row renders as before. Measured in Chromium, WebKit and Firefox at a 360 px viewport, in a card with a 28 px icon and a badge: with the three tokens set, no title or subtitle is cut any more — a long title takes two lines, a sentence as subtitle five, with and without `--wrap` — and `<glk-list-item>` gives the same numbers as plain markup. ([#10](https://github.com/JUNGHERZ/GlassKit/issues/10))

### Fixed

- **A word wider than the column breaks in a list row.** In a `--wrap` subtitle an e-mail address, which has no break opportunity, ran past the column and was clipped without an ellipsis: 310 px of text in a 198 px column. Title and subtitle carry `overflow-wrap: anywhere` now, so such a word breaks where it has to, while text still breaks at spaces. Breaks at syllables stay the page's choice: `hyphens` is inherited into the shadow roots as well and follows the page's `lang` — set on the list, WebKit and Firefox break "Tierver-waltung" at a syllable. ([#10](https://github.com/JUNGHERZ/GlassKit/issues/10))
- **An empty `--wrap` subtitle takes no room.** `display: -webkit-box` beat the `hidden` attribute, so a `<glk-list-item wrap>` without a subtitle kept an empty line in its content, and its title sat 1 px off centre. ([#10](https://github.com/JUNGHERZ/GlassKit/issues/10))

Docs, showcase and landing pages of GlassKit and GlassKit Elements render pixel-identical to 1.22.2 and 1.22.3 in Chromium and WebKit.

---

## [1.22.2] – 2026-10-08

### Fixed

- **In an input affix, only what can be used takes the click.** `.glass-input-wrap__prefix` and `__suffix` let clicks through to the field and gave them back to a fixed list, `button, a[href], input, select, [tabindex]`. A disabled button in that list kept the click from the field, and a form-associated custom element such as GlassKit Elements' `<glk-button>` was not in it, so it could not be clicked at all. The rule is `:is(:enabled, a[href], [tabindex]):not(:disabled)` now: enabled controls, form-associated custom elements and `<textarea>` included, links and elements with `tabindex` take the click; text, icons and disabled controls, also those in a disabled `<fieldset>`, let it through to the field. One limit stays as before: their `pointer-events: auto` outweighs a `none` inherited from a container that locks a form, so lock it with `inert`, or disable the controls. Measured in Chromium and WebKit: a disabled button in the suffix hands the click to the field, a `<glk-button>` there takes it, an enabled button and a link keep theirs; docs, showcase and landing pages render pixel-identical to 1.22.1. (GlassKit Elements [#14](https://github.com/JUNGHERZ/GlassKit-Elements/issues/14))

---

## [1.22.1] – 2026-10-08

### Fixed

- **Date and time inputs fit narrow columns again inside `.glass-input-wrap`.** The wrapper that 1.22.0 introduced for prefix and suffix is a one-cell grid, and its column was `auto`: it held the input at its content-based minimum width, which Chromium measures for date and time inputs as their whole intrinsic width, picker icon included. In a narrow column they ran out of the wrapper — two date fields side by side in a 300 px row ended at x = 339 where the row ended at 320, two time fields in a 200 px row were 138 px wide in 95 px columns; GlassKit Elements' `<glk-input>` always renders the wrapper, so its date and time fields overlapped on phones in Chrome and Edge. Safari was not affected. The column is `minmax(0, 1fr)` now and shrinks like the field did before 1.22.0. Measured in Chromium and WebKit: every date, time and text field ends at its column, 145 / 145 and 95 / 95 px; a field with a suffix keeps its padding; docs, showcase and landing pages render pixel-identical to 1.22.0. ([#8](https://github.com/JUNGHERZ/GlassKit/issues/8))

---

## [1.22.0] – 2026-10-07

### Added

- **Prefix and suffix inside an input: `.glass-input-wrap`.** A currency, a unit, an icon or a button inside the field's box had no place: an app laid its element over the field from outside and pushed the text clear of it through the field's padding by hand. Wrap the input in `.glass-input-wrap` and put `.glass-input-wrap__prefix` and `__suffix` next to it. The wrapper is a one-cell grid, so the affixes lie on the field, centred on it, at its inline start and end — right to left they swap sides. The field's padding grows by their width, `--gl-input-prefix-size` and `--gl-input-suffix-size`: 18px, an icon, unless set — set it for a wider unit. The padding follows the `--prefix` / `--suffix` modifier, or a visible affix where `:has()` is supported; it changes at once, not animated, so text does not slide while a page loads. Icons take the search icon's size and colour, text the muted colour. A click on text or an icon passes through to the field; a button or link inside takes its own click. Without an affix nothing changes. Measured in Chromium and WebKit: an icon prefix gives 42px padding, "EUR" with `--gl-input-suffix-size: 30px` 54px; a click on the icon or on "EUR" focuses the field, a button in the suffix gets its click. GlassKit Elements 1.22.0 puts `prefix` and `suffix` slots on it in `<glk-input>`. (GlassKit Elements [#12](https://github.com/JUNGHERZ/GlassKit-Elements/issues/12))

### Documentation

- The input section shows a field with a unit (English and German); README, SKILL.md and the quick references list the wrapper and its tokens.

---

## [1.21.2] – 2026-10-05

### Fixed

- **Disabled buttons look disabled.** `.glass-btn` had no rule for `:disabled` or `[aria-disabled="true"]`: a disabled button rendered exactly like an enabled one, kept the pointer cursor, and primary, secondary and tertiary still lifted by 1 px on hover — the tertiary one brightened as well. A Save button waiting for a change invited a tap that did nothing. It is now dimmed to 0.45, the value of the segmented control and the date chips, shows the not-allowed cursor and stays put; the tertiary keeps its surface and its muted label on hover. `[aria-disabled="true"]` covers `a.glass-btn`, which cannot be disabled; the link still navigates unless the page stops it — no `pointer-events: none`, which would take the cursor and tooltips along. Measured as in the issue, 280 × 56 px with a tolerance of 24: enabled and disabled differed in 0 of 15,680 pixels for every variant in both themes; now in 15,409 / 814 / 234 (light) and 15,518 / 15,365 / 15,473 (dark) for primary / secondary / tertiary in Chromium, WebKit within 15. In the light theme secondary and tertiary differ mainly in the label, which turns grey. ([#7](https://github.com/JUNGHERZ/GlassKit/issues/7))
- **The same for every other control that can be disabled.** The issue took them for covered; only the input, the segmented control and the date chips were. Pill, tab-bar accessory, modal actions, interactive list rows and the calendar's month arrows dim to 0.45 with the not-allowed cursor and drop their hover effects. Toggle, checkbox and radio dim their control and their label — sibling selectors, so it holds without `:has()`; the cursor over the gap between follows where `:has()` is supported. Select, textarea and range dim to 0.4 like the input, and the slider thumb no longer grows on hover. The accessory's hover rules now leave a disabled one out through `:where(:not(:disabled, [aria-disabled="true"]))`, which keeps their specificity — a reset could not have restored the icon colour that each tone variant sets on its own. GlassKit Elements' `disabled` reaches all of these. GlassKit's own showcase had a "Disabled toggle" that looked enabled.
- Enabled controls render and hover exactly as before: docs, showcase and landing pages are pixel-identical in Chromium and WebKit, and the hover states of pill, accessory (plain and accent), modal action and calendar arrow were compared property by property.

### Documentation

- The buttons section shows a disabled button (English and German); the quick references, the README cheat sheet and SKILL.md list the disabled state of each control.

### Compatibility

- A page that faked a disabled look with its own `opacity` on these classes now dims twice; drop the own rule.

---

## [1.21.1] – 2026-10-05

### Fixed

- **Printed pages keep the state of checkboxes, radios, toggles, progress bars and steps.** Print dialogs leave out background graphics by default, and these states were drawn with a background only: the checked box with its white tick, the chosen radio and its dot, the toggle's on track, the progress fill, the current step's circle. On paper a checked box printed like an empty one, told apart only by a faint orange ring, and the progress bar printed empty. The parts that carry the state now print as on screen (`print-color-adjust: exact`, in both spellings, inside `@media print`); everything else keeps the economical print mode. Beyond the issue, the same holds for the slider thumb, for the chosen day of date strip and calendar — which printed paler than the other days — and for the tone dots of calendar, date strip and segmented control, which did not print at all. Whole day buttons and step numbers are not included, only the chosen and the current ones: the setting also stops the browser from darkening light text for paper, which keeps the other days readable on a dark page. Measured in Chromium with `page.pdf()` without background graphics, counting the inked pixels inside each indicator, on / off: toggle 231 / 222 → 1025 / 226, checkbox 87 / 79 → 511 / 79, radio 75 / 67 → 383 / 67; the chosen calendar day 28 → 1632 against 63 for another day; progress fill, marks and dots from nothing to printed. On screen nothing changes — docs and showcase render pixel-identical in Chromium and WebKit. WebKit cannot print to PDF under Playwright; Safari reads the same properties. ([#6](https://github.com/JUNGHERZ/GlassKit/issues/6))

### Documentation

- README, SKILL.md and the docs (English and German) describe printing, with a `beforeprint` / `afterprint` snippet that prints a dark page in the light theme — it keeps its light text and surfaces otherwise, on white paper.

---

## [1.21.0] – 2026-10-05

Contributed as pull request [#5](https://github.com/JUNGHERZ/GlassKit/pull/5) by the product that is adopting GlassKit at full depth; GlassKit Elements 1.21.0 follows the attribute.

### Added

- **Density tokens for the control sizes, and a compact preset: `data-density="compact"`.** The heights of fields, buttons, toggles, checkboxes, radios, list rows and modal actions were px literals in the component rules, so a denser layout — an admin screen, a desktop form, a narrow column — had to override a dozen selectors and keep the toggle's thumb, its travel and the first-line alignment of the labels in step by hand. They are tokens now, declared next to the spacing tokens with the values GlassKit has always drawn and read with that value as fallback, as `--gl-modal-max-width` is; `data-density="compact"` on `<html>`, next to `data-theme`, swaps in a denser set, at load or at runtime:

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
  | `--gl-modal-action-height` | `52px` | `44px` |

  Only these tokens change; colours, type and spacing stay, so nothing outside the controls moves. The toggle's thumb sits `(height − thumb) / 2 − 1px` inside the track — 3 px at 52 × 30, where it has always sat — and travels `width − height`, from the right and to the left under `dir="rtl"`; the invisible inputs that lie on top of the controls since 1.20.0 take the same sizes, and the first-line offsets of toggle, checkbox and radio are computed from them. Any value a project sets therefore stays aligned. Two paddings join the heights because the heights alone would not have shown: a list row's 16 px top and bottom padding already makes a plain row 50 px tall, so a 48 px minimum needs `--gl-list-item-padding-y`; and a 40 px field reads better with 12 px inside (`--gl-control-padding-x`, which the textarea follows too, so stacked fields keep one text edge). Both are left unset by default, like `--gl-toast-top`: the rules fall back to `--gl-space-md` as before, so a spacing override still reaches them wherever it is declared. The select keeps its padding pair under `:dir(rtl)`: the token takes the text side, left to right on the left and right to left on the right, and the chevron's room stays with the chevron. The chevron, the search icon and the check and radio glyphs keep their sizes.

  The preset is a bare attribute selector, like `[data-theme="light"]`, placed after the theme blocks, and the build puts it into `tokensCss` / `tokensSheet` with them. GlassKit Elements adopts only `componentsSheet` in its shadow roots and places the tokens on the document, so the compact values reach every element by inheritance — and so does a project's own `[data-density="compact"] { --gl-btn-height: 36px; }`, which a preset inside `componentsSheet` would have overridden in every shadow root. A `glassSheet` consumer whose shadow root holds an element with `data-theme` has to mirror `data-density` onto it as well, as GlassKit Elements does with its theme wrapper.

  Measured in Chromium and WebKit (Playwright 1.63) against 1.20.0: without the attribute every one of these controls has the same size, padding, thumb position, input box, label offset and first-line centre as before, left to right and right to left, and full-page screenshots — a test page in both themes, this repository's index, showcase and docs in English and German — are pixel-identical, apart from regions that also differ between two renders of 1.20.0. With `data-density="compact"` on `<html>`, at load and switched at runtime: input, select and search 40 px with 12 px inner padding, buttons 40 / 32 / 48 px, the textarea 88 px, list rows 48 px with or without a 28 px icon (about 56 px with title and subtitle), the toggle 44 × 26 px with an 18 px thumb and the same gap at either end in both directions, checkbox and radio 20 px with their inputs on top, modal actions 44 px, every label still centred on its first line; under `dir="rtl"` the select's 12 px move to the right with the chevron on the left. Removing the attribute restores every value.

### Changed

- `build-styles-js.mjs` splits three token blocks off instead of two — `:root, [data-theme="dark"]`, `[data-theme="light"]` and `[data-density="compact"]` — and fails if `tokensCss` lacks the preset or `componentsCss` declares a density token.

### Compatibility

- Without `data-density` nothing changes, and a stylesheet that lacks the new tokens — an older `tokensCss` next to this `componentsSheet` — gets the old sizes from the fallbacks.
- Like every token of the dark block, the size defaults are declared again by an element below `<html>` that carries `data-theme="dark"`; keep `data-density` on `<html>`, next to `data-theme`.

---

## [1.20.0] – 2026-10-05

The first batch of findings filed as GitHub issues, from a product that is adopting GlassKit at full depth; GlassKit Elements 1.20.0 ships the matching element changes.

### Fixed

- **The select's chevron shows in the light theme.** It was an SVG with a fixed white stroke (`rgba(255,255,255,0.6)`) in both themes, so on light glass the arrow all but disappeared and the select no longer read as one. It is now the token `--gl-select-chevron`, set per theme: the dark theme keeps the same white stroke, the light theme draws it in its muted text colour, `rgba(26,42,54,0.55)`. The rule reads `var(--gl-select-chevron, …)` with the old image as fallback; a page replaces the arrow by setting the token to its own `url(…)`. Measured: docs and showcase render pixel-identical in the dark theme; in the light theme the chevron's 28 pixels are all that changes. ([#1](https://github.com/JUNGHERZ/GlassKit/issues/1))
- **A hidden list slot takes no room.** `.glass-list__leading { display: flex }` beat the user-agent rule for `[hidden]`, so a `<glk-list-item>` without an icon, which hides its empty leading slot, kept the 28 px box and its gap: title at 60 px instead of 20, row 60 px instead of 56. `.glass-list__leading[hidden]` and `.glass-list__trailing[hidden]` are now `display: none` — the same fix 1.16.0 made for `.glass-btn[hidden]` — and the divider rules look for a *visible* leading slot, so such a row's divider starts at 20 px like that of a row built without the slot. Measured in Chromium and WebKit: title 20 px, row 56 px, divider from 20 px. ([#4](https://github.com/JUNGHERZ/GlassKit/issues/4))
- **Toggle, checkbox and radio: the invisible input lies on top of its control.** With `pointer-events: none`, and painted below the track, box or circle, the input was covered — a test tool that clicks the control by its role (`getByRole('switch').click()`, `check()` in Playwright) found something else at the spot and timed out, and a pointer reached the input only by way of the label. It now has `z-index: 1` and takes the click itself. It covers exactly the track (52 × 30) or the box and circle (24 × 24), left to right, right to left and next to large text alike (measured offset: 0 px in Chromium and WebKit), and lines up with their first-line offset through the same `lh` margin; without `lh` support it keeps `margin: 0`, as the visuals do. The label text — a link in a consent label included — stays the label's: the link follows and the box stays unticked. Nothing changes visually; docs and showcase render pixel-identical. Found while moving `<glk-toggle>`'s switch role onto its input. (GlassKit Elements [#6](https://github.com/JUNGHERZ/glasskit-elements/issues/6))
- **An empty control label takes no room.** `.glass-toggle__label`, `.glass-checkbox__label` and `.glass-radio__label` are `display: none` while `:empty`, so a switch without text keeps no 12 px gap for one: 52 px wide instead of 64. (GlassKit Elements [#8](https://github.com/JUNGHERZ/glasskit-elements/issues/8))

### Added

- **Right to left.** With `dir="rtl"` on `<html>` or a container, the components mirror. Paddings, insets and borders are logical properties now: label and hint padding, the search icon and the room kept for it, the toast's ×, the tab bar badge, the list dividers, the popover's `--start` and `--end` anchors, the line between modal actions, and the prose list indent and blockquote rule; accordion triggers, list rows, table headers and prose align to the start, `.glass-table__num` to the end. Pairs that must move together sit under `:dir(rtl)` — the select's chevron and its 40 px padding, the toggle's thumb and its travel, the popover's transform origin, the progress fill's gradient (turned with `scale: -1 1`, so its darker end still leads) — so a browser without `:dir()` (Chrome before 120) keeps them left to right instead of splitting them. Left to right nothing moves: docs and showcase render pixel-identical in both themes, apart from the light chevron above. Checked under `dir="rtl"` in Chromium and WebKit: chevron at 16 px from the left with the padding on its side, label and hint padding on the right, search icon on the right, thumb starting right and travelling left, rows without icon with title and divider at 20 px from the right, fill growing from the right. ([#2](https://github.com/JUNGHERZ/GlassKit/issues/2))
- **`--gl-modal-max-width`.** `.glass-modal` was capped by a literal 340 px, so a dialog with a form or a table could not grow on tablet or desktop without overriding the component rule. It reads `var(--gl-modal-max-width, 340px)` now, with the token in the `:root` block: `.settings-dialog { --gl-modal-max-width: 560px; }`. ([#3](https://github.com/JUNGHERZ/GlassKit/issues/3))
- **The modal overlay may be a native `<dialog>`.** Opened with `showModal()`, it lies in the top layer, the page behind it is inert for pointer, keyboard and screen readers, focus moves in and goes back to where it came from, and Escape closes it. `dialog.glass-modal-overlay` undoes the dialog's own box — size, margin, border, colour — keeps a closed dialog hidden (the overlay's `display: flex` would beat the user-agent rule) and makes its `::backdrop` transparent, because the overlay paints the dimmed, blurred layer itself; the `.is-active` fade works as before. While such a dialog is open, everything outside it is inert, a toast included: it is neither clickable nor announced. GlassKit Elements 1.20.0 builds `<glk-modal>` on it. (GlassKit Elements [#5](https://github.com/JUNGHERZ/glasskit-elements/issues/5))

### Documentation

- **Browser support in the README.** It still named Firefox 103 and "full" support elsewhere, but the token derivations use `color-mix()` since 1.11.0: the floor is Chrome and Edge 111, Safari 16.4, Firefox 113, Samsung Internet 22. Three refinements come later and fall back quietly — first-line alignment of toggle, checkbox and radio (`lh`, Firefox 120), the divider of rows without icon (`:has()`, Firefox 121), the right-to-left pairs (`:dir()`, Chrome 120). (GlassKit Elements [#9](https://github.com/JUNGHERZ/glasskit-elements/issues/9) asked for the check.)
- The docs pages counted 31 components and the package description 24; README, SKILL.md and the landing pages say 34, and now all of them do. Docs (English and German) and SKILL.md describe right to left, the dialog overlay, both tokens and the control inputs; `theme-override.css` has an example for the two tokens.

### Compatibility

- Pages under `dir="rtl"` that mirrored GlassKit with their own rules can drop them.
- A pointer click on a toggle, checkbox or radio now targets the input: listeners above it see one `click` (from the input) where they saw two (one from the track, box or circle, one from the input that the label then activated).
- A page that gave the select its own chevron through `background-image` keeps it; setting `--gl-select-chevron` is the simpler way now.

---

## [1.19.1] – 2026-09-26

### Fixed

- **The package ships `glasskit.min.css.map`.** `glasskit.min.css` ends with a `sourceMappingURL` comment, but `files` in package.json did not list the map, so no release had it: jsDelivr and unpkg answered `@jungherz-de/glasskit@1.19.0/glasskit.min.css.map` with a 404, and a browser's developer tools reported a source map they could not load for every page that used the minified sheet from npm or a CDN.
- **`glasskit-styles.js` no longer carries that comment inside its CSS.** The build embedded `glasskit.min.css` as it was, comment included — meaningless in a constructed stylesheet, which has no URL to resolve a map against, and from there it travelled into every GlassKit Elements bundle. The build now cuts it off and fails if it is still there.

### Added

- **`npm run check:package`, in CI and before every publish.** The release workflow runs it before it publishes, so a package that misses a file it points to no longer goes out; it reads the output of npm 10 and npm 12 alike (npm 12, which the release workflow installs, prints an object keyed by package name instead of a list). It packs the package without publishing and fails when an entry point of package.json, `README.md`, `LICENSE`, `CHANGELOG.md`, `SKILL.md`, a stylesheet or a source map named by a shipped file is missing. `SKILL.md` and `CHANGELOG.md` have been in the GlassKit package all along — the check keeps it that way; GlassKit Elements was missing both. The same check as NotionKit's, where the question came up.

---

## [1.19.0] – 2026-09-26

### Added

- **A toast can carry one action and a close button: `.glass-toast__action` and `.glass-toast__close`.** `.glass-toast` knew an icon and a text, so an offer that waits for the user — "A new version · Reload" — had nowhere to go but a banner in the page. `__action` is a small pill in the toast's own tone: primary on a plain toast, the state colour on `--success`, `--error` and `--warning`, drawn from the same `-surface`, `-border` and `-on-surface` tokens as the badges. It lies on a doubled `--gl-state-scrim`, because the toast's glass is lighter than the page — on a single scrim the label sat at the AA threshold (4.43–4.71:1 in the dark theme); on two it reads at 5.46–6.49:1 dark and 4.95–5.18:1 light, measured against the rendered toast on the glass background in every tone. A filled primary button was tried and set aside: white on the default orange reads at 2.3–2.9:1. `__close` is the × at the end (the page supplies its `aria-label`); its icon reads at 5:1 or better. Both keep a 44 px hit area without making the toast taller. A toast with an action may grow wider than 340 px — up to 480 px, on a phone the viewport minus 16 px on each side: the text wraps, the buttons never shrink (measured at 390 px: toast 358 px, action and × inside). (EhrenPfoten, finding 6.)

- **`--gl-toast-top` for the toast's distance from the top.** The toast sat at `var(--gl-space-4xl)` with no hook of its own, so a page with a header had to redefine a spacing token to move it below. `top` now reads `var(--gl-toast-top, var(--gl-space-4xl))` — the same 56 px unless a page sets it; with `viewport-fit=cover` add `env(safe-area-inset-top)`. The toast stays at the top also with an action, which the finding left to GlassKit to decide: one place for every toast, so a short confirmation that briefly replaces a standing offer does not jump from one edge to the other, and at the top it covers neither the tab bar nor a form's last button.

### Changed

- `.glass-toast__icon` sets `stroke: currentColor` as a default the variants override, and has a `::slotted(svg)` twin — so GlassKit Elements' built-in icons take the variant colour and a slotted icon fits. `.glass-toast__text` takes the remaining width and may shrink (`flex: 1 1 auto; min-width: 0`); a toast without an action looks as before.

---

## [1.18.0] – 2026-09-23

### Added

- **A warning tone for badges, and the warning tokens that were missing.** `.glass-badge` came as `--primary`, `--success` and `--error`, while segmented control, date strip, calendar and toast already knew `warning` — and unlike success and error, warning had no tinted-surface tokens at all. A state that waits for someone (a booking to assign, an open item) had to use the neutral badge and looked like a cancelled one. New, in both themes and derived from `--gl-color-warning` like their siblings, so re-colouring the warning colour moves them along:

  | Token | Dark | Light |
  |---|---|---|
  | `--gl-color-warning-surface` | `color-mix(… warning 15%, transparent)` | same |
  | `--gl-color-warning-border` | `color-mix(… warning 30%, transparent)` | same |
  | `--gl-color-warning-on-surface` | `color-mix(… warning 80%, #fff)` | `color-mix(… warning 56%, #000)` |

  `.glass-badge--warning` uses them exactly as `--success` uses its own, and points `--gl-badge-accent` at the warning colour, so an interactive or selected warning chip stays yellow. The ink mixes differ from the siblings' because yellow is light to begin with: it takes less white in the dark theme and more black in the light one. They were measured, not guessed — text against the rendered chip, at four places on the glass background, bare and on a glass card, plain, selected and selected-with-hover, in Chromium. A plain warning badge reads at 6.42:1 (dark) / 4.74:1 (light) on the page background and 4.50:1 / 5.22:1 on a glass card; in every state and place it reads at least as well as `--success`. The dark ink stays saturated enough to tell the warning badge from the primary one, whose text is a pale orange. Compatibility: the tokens and the modifier are new; a page that already referenced the token names — EhrenPfoten's week plan does — now gets them filled, and a brand file that defines its own values still wins. (EhrenPfoten, finding 5.)

---

## [1.17.0] – 2026-09-22

### Added

- **`.glass-segmented--scroll` and `.glass-segmented--wrap` for more options than fit.** The items carry `white-space: nowrap` and the group only `max-width: 100%`, so seven areas as a full-width group on a phone ran past the edge of the group and the last ones could not be reached. `--scroll` keeps one row and lets it scroll sideways — `overflow-x: auto`, the scrollbar hidden, `overscroll-behavior-x: contain`, as on the date strip; `--wrap` breaks it into lines with the same 4 px gap. Both combine with `--full`; without either the row stays one line, as before. The group's 4 px padding keeps the focus ring inside the scroll box at both ends. Measured with seven items in a 320 px frame, Chromium and WebKit: `--full --scroll` scrolls 666 / 318 px with 4 px left at either end, `--wrap` gives three rows inside the frame, the unmodified group is unchanged. `<glk-segmented overflow="scroll" | "wrap">` in GlassKit Elements 1.17.0 sets them. (EhrenPfoten, finding 4.)

### Fixed

- **Date and time fields ran out of their column on iOS.** iOS draws `input[type="date"]` as a native control with a width of its own: `.glass-input` sets `width: 100%`, yet a date field came out wider than its column — alone past the card's edge, two in a row overlapping — an empty one narrower than a filled one, and the value centred where every other field starts at the left. `.glass-input` of type `date`, `time`, `datetime-local` and `month` now drops the native appearance (`appearance: none`), which gives it the column width like any other field; `::-webkit-date-and-time-value` aligns the value to the start, in a rule of its own so a browser that does not know the pseudo-element drops only that. Measured in the iOS 26.3 and 27.0 simulators at 402 px: before, 35 px past the column and 55 px high, two fields in a row overlapping by 23 px; after, flush with the column and 52 px high like a text field. Chromium and WebKit on the desktop render the fields pixel for pixel as before; the picker opens as before. (EhrenPfoten, finding 3, reported from an iPhone.)

- **Several actions in an empty state stuck together.** `.glass-empty__action` had only a top margin, so two buttons — "My bookings" and "Book again" after a booking — sat without a gap, and stacked without one when the width ran out. It is now a centred, wrapping flex row with an 8 px gap; a single action sits exactly where it did (same position and size, measured). (EhrenPfoten, finding 2.)

---

## [1.16.0] – 2026-09-22

### Added

- **Three more blocks from EhrenPfoten: `.glass-date-strip`, `.glass-calendar`, `.glass-image-picker`.** The blocks that waited until real data had settled their shape — the strip and the calendar run in booking (29-day horizon), in the team's day view and for schedule exceptions, the picker in the dog and profile photo upload. Built there in GlassKit style and reviewed here block by block; each arrives as a copy with the deviations named below, and every token they reference is one this sheet declares.

  `.glass-date-strip` is a row of day chips that scrolls sideways: weekday, number and a dot beneath, the chosen chip on the primary surface via `aria-pressed="true"`, `--today` underlined, the scrollbar hidden. Deviations from the project block: the dot's modifiers are tones — `__mark--primary/--success/--warning/--error` — not the project's `--booked/--open/--closed`, so a project decides what a colour means; there is no `--none`, a dot without a tone is transparent (and flex stretch keeps the chips level either way); the chosen chip turns every tone into the ink on primary through `--gl-date-strip-ink`, where the project block painted a white dot even on a chip without a mark; the chip's `--closed` is gone — a day that cannot be chosen is `:disabled` or `aria-disabled="true"`, dimmed like `.glass-segmented__item:disabled`; focus is `--gl-shadow-focus`, not a primary outline, and the strip pads itself 4 px so its own overflow does not clip that ring; `-webkit-overflow-scrolling: touch` is dropped, it has done nothing since iOS 13.

  `.glass-calendar` is one month: title between two round nav buttons, weekday row, 42 square day buttons with up to three dots. Deviations: tones as above (`--gl-calendar-tone` / `--gl-calendar-ink`) instead of `--closed/--override/--booked` — the project's own schedule view had already moved to `error` / `warning` while its block still knew the old names, so those marks rendered green; a day outside the allowed range is `:disabled` or `aria-disabled="true"` rather than a `__day--disabled` class, the second form keeps it focusable for arrow keys; the block is a `role="group"` of buttons named with their full date, not `role="grid"` — a grid demands rows and cells with `aria-selected`, which is not what the styling hangs on; the nav buttons take an SVG chevron (`__nav svg`), like the steps check, so the arrow does not depend on the font; `__title` ellipsises instead of pushing the buttons out.

  `.glass-image-picker` — the project's `.glass-photo-picker`, renamed as proposed because it takes any image, a shelter's logo as much as a dog photo: a 72 px preview plate with the picture or a placeholder icon, `--round` for avatars, a column with `__label`, `__hint` and `__actions`. The actions are ordinary `.glass-btn` buttons; the block brings no button look of its own. Deviations: `__label` is a class of its own, in the look of `.glass-label`; the column has `flex: 1 1 auto` and the label wraps (`overflow-wrap: anywhere`), so a long label never squeezes the plate; the `object-fit` on the plate itself is gone, it did nothing on a `<div>`.

  Checked in Chromium and WebKit, dark and light, with a re-coloured primary: 29 chips in a 320 px frame scroll inside the strip while the page does not; 42 cells in 320 px, 37 px each, no number wraps; a long picker label wraps into three lines and the plate stays 72 px. The blocks sit outside the `[data-theme]` blocks, so `componentsSheet` carries them into every shadow root.

### Fixed

- **A hidden `.glass-btn` stayed visible.** The `hidden` attribute is only a user-agent rule, and the button's `display: flex` beat it, so a button hidden by script stayed on screen; `.glass-btn[hidden] { display: none }` now wins. Found through the image picker's remove button.

---

## [1.15.1] – 2026-09-21

### Fixed

- **`.glass-sheet` read white on white-grey in dark mode.** The panel used `--gl-surface-milk-strong`, which is a *light* plate in both themes — GlassKit pairs the milk surfaces with dark ink (`--gl-color-text-on-light`, the secondary button) — while the sheet set `--gl-color-text`, white in dark mode. The sheet now has the modal's material: the card-glow gradient over heavy blur with `--gl-border-medium`, which the text tokens are made for. Light mode looks as before; dark mode is dark glass with white text. Reported from the showcase phone frames.

- **Overlays inside `.glass-bg` painted below the tab bar.** `.glass-bg > *` carried `z-index: 1`, so every direct child became a stacking context of its own; a modal or sheet overlay inside one of them (`z-index: 1000`) was trapped at level 1 and lost against a tab bar (`900`) that came later in the DOM — visible in the showcase, and the same in any app whose views and tab bar are siblings under `.glass-bg`. `.glass-bg` is now one isolated stacking context (`isolation: isolate`) with the aurora decorations at `z-index: -1`; the children keep `position: relative` without a `z-index`, so they stay above the decorations and no longer form contexts. Overlays now compete by their own `z-index` — sheet and modal (1000) above the tab bar (900), toast (1100) above both. Compatibility: a child that relied on being a stacking context — say a descendant with a negative `z-index` meant to sit behind that child's own background — now resolves against `.glass-bg` instead. No GlassKit component does this.

---

## [1.15.0] – 2026-09-21

### Added

- **Four more blocks from EhrenPfoten: `.glass-segmented`, `.glass-steps`, `.glass-sheet`, `.glass-empty`.** Built there "CSS first, element after" in GlassKit style — BEM, tokens only, checked in both themes — and reviewed here block by block. Each arrives as a copy with the deviations named below; every token they reference is one this sheet declares.

  `.glass-segmented` is a small exclusive choice as one control (traffic light, morning / afternoon, mode): buttons in a `role="group"`, the chosen one marked `aria-pressed="true"` — the styling hangs on that attribute, so state and semantics cannot drift apart. `--full` shares the width. Deviations from the project block: the tone modifiers are `__item--success/--warning/--error` (GlassKit's state names, not `green/yellow/red`), the dot reads a namespaced `--gl-segmented-tone`, and keyboard focus uses `--gl-shadow-focus` like every other GlassKit control instead of a primary outline.

  `.glass-steps` shows progress through a short flow: numbered circles joined by hairlines, done ones on the success surface, the current one in primary. The list is a size container: narrower than 360 px only the current step keeps its label; before that, labels shorten with an ellipsis. That is keyed to the block's width, not the viewport — the thing that made the project's stepper push past the edge of a narrow card. Done steps take an SVG check (`__num svg`), not a text glyph.

  `.glass-sheet` is the bottom sheet — the mobile sibling of `.glass-modal`, and its own block rather than a modifier because layout, entry motion and gesture differ: `.glass-sheet-overlay` fades, the panel rises from the bottom edge, only the top corners are rounded, safe-area padding at the bottom. `[hidden]` beats `display: flex`, so the overlay can leave the layout after `transitionend` instead of idling at opacity 0 with a blur layer; `prefers-reduced-motion: reduce` drops the transitions. `--inline` embeds the panel in the flow. Added over the project block: the `-webkit-backdrop-filter` twin and the font declarations the modal overlay also carries.

  `.glass-empty` is the empty state for lists and result pages: a centred column with a round icon plate (with the `::slotted(svg)` twin), title, short muted text and room for one action.

  Not taken: `.glass-date-strip`, `.glass-calendar` and `.glass-photo-picker` wait for the project's next milestone, when real data has settled their attributes.

---

## [1.14.0] – 2026-09-20

Version numbers realign with GlassKit Elements at 1.14.0 — there is no GlassKit 1.13.0.

### Added

- **Three blocks that came back from a project: `.glass-skeleton`, `.glass-table`, `.glass-prose`.** All three were built in EhrenPfoten in GlassKit style — BEM, tokens only, checked in both themes — and had no counterpart here. Every token they reference is one this sheet declares, so they arrive as copies, not rewrites.

  `.glass-skeleton` stacks shimmer lines standing in for text that has not arrived; the caller sets each line's width, `--title` makes one taller, and the shimmer holds still under `prefers-reduced-motion`.

  `.glass-table` styles a plain `<table>`: hairline rows, a muted header, `__num` for right-aligned tabular figures, `__muted` for secondary cells, and `.glass-table-wrap` to scroll sideways where the columns do not fit. Compared with the project block, the row rules are scoped to `tbody` and the table sets its own text colour, so it reads the same wherever it lands.

  `.glass-prose` gives rendered Markdown the GlassKit voice with one class on the container: `h1`–`h3`, `p`, lists, links, `code`, `blockquote`, tables — plus, beyond the project block, `pre`, `img` and `hr`, `strong` in heading colour, underlined links (colour alone does not mark a link in running text), and no outer margin on the first and last child so the block sits flush inside a card.

  Table and prose are document-level by design. From a shadow root, `::slotted()` matches only the slotted node itself and never its descendants — a wrapper element could not style a table's cells or a Markdown paragraph. So there is no `<glk-table>` or `<glk-prose>`; put the class on the element in the light DOM.

---

## [1.12.0] – 2026-09-20

### Added

- **Badges can be chips now: `--interactive` and `--selected`.** A badge was already being used as a filter chip — a status row where one entry is picked — but the library offered nothing for it. Projects reached for `variant="primary"` to mark the chosen chip and bolted `cursor: pointer` on from outside, which left the row without a focus ring and without any way to say *which* chip was on.

  `--interactive` carries the affordance: pointer cursor, a hover tint, a focus ring and press feedback. `--selected` says which chip is on.

  ```html
  <button class="glass-badge glass-badge--interactive glass-badge--selected"
          aria-pressed="true">Active</button>
  <button class="glass-badge glass-badge--interactive"
          aria-pressed="false">Applied</button>
  ```

  The classes only paint the chip. Use a real `<button>` and carry the state in `aria-pressed`, so the row is operable by keyboard and announced as a toggle.

- **`--selected` deepens the badge's own colour instead of overruling it.** Each variant points a new `--gl-badge-accent` at its own colour, so `glass-badge--success glass-badge--selected` stays green and a plain badge borrows the primary — which is what a neutral filter row wants. Set `--gl-badge-accent` on a single badge to give one chip a colour of its own.

  Both states paint through a full-bleed inset shadow rather than `background`. The variants put a gradient there, and a hover rule that touched `background` would wipe it along with the `--gl-state-scrim` layer that keeps the label readable over any backdrop.

### Fixed

- **The German pages said v1.10.0.** `de/index.html`, `de/docs.html` and `de/showcase.html` were never re-labelled for 1.11.0 — their content had kept up, the version badge had not. `check-versions.mjs` only walks the English pages, which is why nothing caught it.

---

## [1.11.0] – 2026-08-17

### Fixed

- **Re-branding left the warm glow, the warm rim and the focus ring amber.** Four
  tokens named a *role* — the halo under the primary button, the rim of a filled
  control, the keyboard focus ring — but held a fixed amber value. Setting
  `--gl-color-primary: #0f9b8e` produced a teal button with an orange halo and an
  amber focus ring in an otherwise teal interface. The focus ring is not a cosmetic
  detail: it is the only feedback keyboard users get, and it has to belong to the
  action colour.

  All four are now mixed from `--gl-color-primary`, the way
  `--gl-color-primary-surface` already was:

  | Token | pre-1.11.0 (dark) | now |
  |---|---|---|
  | `--gl-border-warm` | `rgba(255, 200, 100, .35)` | `color-mix(… primary 68%, #fff … 35%, transparent)` |
  | `--gl-border-focus` | `rgba(245, 166, 35, .60)` | `color-mix(… primary 60%, transparent)` |
  | `--gl-shadow-btn-primary` | `0 6px 24px rgba(230, 130, 40, .35)` | `… color-mix(… primary-mid 35%, transparent)` |
  | `--gl-shadow-focus` | `0 0 0 3px rgba(245, 166, 35, .3)` | `0 0 0 3px color-mix(… primary 30%, transparent)` |

  Light mode used `rgba(232, 133, 45, …)` for all four; those were already the light
  primary at 30 / 50 / 25 / 25 % alpha, so the light values are reproduced **exactly**.

- **Two more places the report did not name.** `--gl-color-primary-mid` was a fixed
  `#e07a24`, so a re-branded primary button rendered as a teal→**orange**→teal
  gradient. It is now mixed from `--gl-color-primary` and `--gl-color-primary-dark`.
  The range slider thumb carried `rgba(230,130,40,0.35)` inline in
  `::-webkit-slider-thumb` and `::-moz-range-thumb` — not even as a token, so no
  project could override it at all. Both now follow the primary.

  Re-branding is therefore down to **two declarations**:

  ```css
  :root { --gl-color-primary: #0f9b8e; --gl-color-primary-dark: #0a7d72; }
  ```

  Note the derivation happens where the token is *declared*, on `:root`. Brand
  tokens set on a subtree do not reach it — that was true before and is unchanged.

- **Checkbox, radio and toggle centred their control on multi-line labels.** All
  three used `align-items: center`. With a single-line label that is right; with a
  consent label over four lines the box drifted to the middle of the text block.
  Measured at 390 px width, four lines: the box centre sat **27 px** below the
  centre of the first line — level with the third line, reading as a box that
  belongs to nothing.

  They now align on the **first line**. Control and label each carry a
  `max(0px, calc((1lh - 24px) / 2))`-style offset, so whichever of the two is
  shorter gets nudged and exactly one is ever non-zero. Measured after: **0 px**
  deviation for checkbox, radio and toggle across `line-height` `normal`, `1.5`,
  `1.6`, `10px` and `40px`.

  For a **single-line** label this is pixel-identical to before — same 24 px (30 px
  for the toggle) row height, same box position, same text position. Nothing to
  migrate.

### Why no `--gl-checkbox-align` token and no `--multiline` modifier

Both were proposed. Neither is carried: the fix leaves single-line labels
untouched, so there is nothing to opt out of, and a token would only let a project
re-introduce the misalignment. It would also have to come in pairs — the alignment
and the offset would have to be switched together, or the label picks up a stray
3 px. One correct default beats two tokens that must agree.

### Compatibility

No class was renamed or removed, no token changed meaning, and the delivery stays
build-free. With the default palette the derived values reproduce the old ones
**exactly** in light mode, and in dark mode within 4/255 on the worst channel after
compositing (`--gl-color-primary-mid` 4, `--gl-border-warm` 2, both focus tokens 0) —
the shift exists on paper, not on screen. `lh` needs Chrome 109 / Safari 16.4 / Firefox 120;
where it is missing the whole declaration is dropped and the control sits at the top
of the label, still far closer than the old 27 px.

---

## [1.10.0] – 2026-08-17

### Fixed

- **Icon rules never reached icons passed into a web component.** Rules like
  `.glass-btn svg { width: 20px; … }` are descendant selectors. When this sheet is
  adopted into a shadow root — as GlassKit Elements does — an icon handed in from the
  outside stays in the light DOM and is no descendant of anything in the shadow tree.
  The rule cannot match it. Only `::slotted()` can.

  Nothing errors and nothing warns; the component just renders without a usable icon.
  Measured before the fix, icons passed to the elements:

  | | before | after |
  |---|---|---|
  | `glk-button` | **1210×1210** | 20×20 |
  | `glk-tab-accessory` | 54×54 | 22×22 |
  | `glk-list-item` leading | 28×28 | 24×24 |
  | `glk-list-item` leading, `leading-lg` | 28×28 | 32×32 |
  | `glk-list-item` trailing | 0×0 | 18×18 |
  | `glk-status` | 0×0 | 20×20 |
  | `glk-pill` | 32×32 | 20×20 |

  Seventeen rules gained a `::slotted()` twin, listed next to the original so the two
  stay in sync:

  ```css
  .glass-btn svg,
  .glass-btn ::slotted(svg) { … }
  ```

  In the document `::slotted()` matches nothing, so plain `.glass-*` markup is
  unaffected — verified: a light-DOM `.glass-btn` icon still measures 20×20.

  Components that build their icon inside the shadow tree are untouched, because their
  icons were always real descendants: the checkbox tick, the accordion chevron, and
  `glk-tab-item`, which clones the SVG into its shadow root.

### Why the reported fix could not be applied as proposed

The finding suggested adding `::slotted()` rules to the *element* stylesheets, and
described that as sufficient. Two things stood in the way:

1. **`::slotted()` only ever matches the assigned node itself, never inside it.** An icon
   wrapped in a container — `<span slot="leading"><svg …></span>` — cannot be styled from
   the shadow root at all; the assigned node is the `<span>`. This is a limit of the
   platform, not of GlassKit. Measured: wrapped icons stay 0×0 even after the fix.
   Passing the `<svg>` directly, as the documentation shows, works.
2. **The rules belong here, not in the elements.** `.glass-btn--primary`, `--secondary`
   and `--tertiary` each carry their own icon rule, as do the four accessory variants.
   Restating them in a second project would duplicate GlassKit's cascade and let the two
   drift apart. Written as a twin selector next to the original, they cannot.

The proposed rule was also missing `stroke: currentColor`. With `fill: none` and no
stroke, an icon that does not carry its own presentation attributes renders invisible.
The twins inherit the full declaration block instead, so this cannot happen.

### Compatibility

A project that already sizes these icons itself keeps winning: for slotted content, the
outer tree's rules take precedence over `::slotted()` from the shadow tree. Verified —
with a project rule in place, `stroke-width` resolves to the project's `7px` rather than
GlassKit's `2px`.

Note that `.glass-list__leading` is a fixed 28×28 flex container. Enlarging only the icon
shrinks it back on the main axis; size the container too.

---

## [1.9.0] – 2026-08-17

Version numbers of GlassKit and GlassKit Elements are realigned with this release;
1.8.0 is deliberately skipped on this side.

### Added

- **`glasskit-styles.js` now also exports the stylesheet split in two**, so a consumer
  can adopt the component rules without dragging the token declarations along:

  | Export | Contents |
  |---|---|
  | `tokensCss` / `tokensSheet` | the two `[data-theme]` blocks that declare every `--gl-*` |
  | `componentsCss` / `componentsSheet` | everything else |
  | `css` / `glassSheet` | unchanged — the full sheet |

  **Why this exists.** A shadow root that adopts the *full* sheet also adopts
  `:root, [data-theme="dark"] { … }`. Inside that shadow root the selector matches the
  consumer's own theme wrapper, so every token is re-declared locally — and a matching
  rule always beats an inherited value. A project's `:root { --gl-color-primary: … }`
  then never arrives. That is exactly what happened in GlassKit Elements ≤1.8.0, where
  `--gl-*` overrides had no effect inside any `<glk-*>` element.

  The fix belongs on the consuming side (adopt `componentsSheet`, put `tokensCss` on the
  document), but the split has to be produced here, where the CSS is built.

  `css` and `glassSheet` are byte-identical to before — the build asserts
  `componentsHead + tokensCss + componentsTail === css` and fails otherwise. Nothing
  changes for anyone importing them.

### Changed

- **`build-styles-js.mjs`** locates the two token blocks by brace matching and verifies
  the split before writing: tokens must carry `--gl-color-primary` and `--gl-state-scrim`,
  components must carry `.glass-btn--primary` and `.glass-theme-toggle` and must *not*
  declare tokens, and the two halves must account for every byte. A silently wrong split
  would ship unstyled components or unbrandable tokens, so it fails the build instead.

  The module embeds the CSS only once and re-joins the parts at load time, so
  `glasskit-styles.js` grows by about 0.5 KB rather than doubling.

### Note

No CSS rule and no token value changed in this release. `glasskit.css` and
`glasskit.min.css` differ from 1.7.1 only in the version comment.

---

## [1.7.1] – 2026-08-16

### Fixed

- **`color-scheme` is now declared, so browser-drawn controls follow the theme.**
  `data-theme` told GlassKit which palette to use but never told the *browser*. Parts of
  a form are painted by the browser itself and follow no CSS of the design system: the
  calendar glyph in `<input type="date">` and `datetime-local`, the clock in `type="time"`,
  the spinners in `type="number"`, the `<select>` popup, scrollbars, and the autofill
  background. All of them rendered in the light default, so in dark mode the calendar
  icon sat near-black on dark glass.

  ```css
  :root, [data-theme="dark"] { color-scheme: dark; }
  [data-theme="light"]       { color-scheme: light; }
  ```

  Measured on the date field in dark mode: the glyph goes from dark-on-dark to white.
  No GlassKit token or rule changed value.

  This also reaches **GlassKit Elements**: the selector `[data-theme="dark"]` matches the
  `.glk-wrapper` inside every component's shadow root, so `<glk-input type="date">` picks
  the dark scheme up without any change on that side.

  `.glass-checkbox`, `.glass-radio` and `.glass-toggle` are unaffected — they hide the
  native input and draw their own control.

### Note for pages without `.glass-bg`

`color-scheme` also governs the browser's default canvas. A page that loads
`glasskit.css` but does **not** wrap its content in `.glass-bg` changes from a white
canvas with black default text to `#121212` with white text. Such a page was already
inconsistent — the dark theme's `--gl-color-text` is `#ffffff`, so its own text was white
on white — but the change is visible, so it is recorded here. To keep the old canvas:

```css
:root { color-scheme: normal; }
```

---

## [1.7.0] – 2026-08-16

Accessibility release for **tinted state surfaces**. Badges now meet **WCAG 2.1 AA
(4.5:1)** in both themes, out of the box, and re-branding a state color finally moves
the whole component instead of only its text.

**Filled** surfaces – the primary button, the checkbox tick, the filled accessory
capsules – deliberately keep their white ink and therefore keep their old contrast.
That is a conscious decision, not an oversight; see "Knowingly left as is".

This **changes visible colors on badges** – see "Restoring the previous look" for a
one-block revert.

No class was renamed or removed, no DOM structure changed, and no existing token
changed its meaning. Everything new is additive and falls back to the old value via
`var(--new, <old>)`.

### Added

- **Role tokens for ink on filled and tinted surfaces.** `--gl-color-primary` used to
  serve two conflicting jobs – the *fill* of the primary button and the *text* of the
  primary chip. These are now separate roles. The `-on-surface` tokens are derived from
  the state color with `color-mix()`, so re-branding a state token carries through to
  its text automatically.

  | Token | Dark | Light | Used by |
  |---|---|---|---|
  | `--gl-color-on-primary` | `#ffffff` | `#ffffff` | `.glass-btn--primary` text/icons, checkbox tick, accent accessory |
  | `--gl-color-on-success` | `#ffffff` | `#ffffff` | filled success accessory |
  | `--gl-color-on-error` | `#ffffff` | `#ffffff` | filled error accessory |
  | `--gl-color-primary-on-surface` | `… primary 50%, #fff` | `… 60%, #000` | `.glass-badge--primary` text |
  | `--gl-color-success-on-surface` | `… success 62%, #fff` | `… 68%, #000` | `.glass-badge--success` text |
  | `--gl-color-error-on-surface` | `… error 50%, #fff` | `… 82%, #000` | `.glass-badge--error` text |

  The three `on-*` tokens keep the previous hardcoded `white` as their value – nothing
  changes visually. They exist so that a project *can* switch to a dark ink without
  patching `glasskit.css`; see "Opting into an accessible primary button".

- **Tokens for state surfaces and borders.** Badge fills and borders used to be
  hardcoded `rgba()` literals, so re-coloring `--gl-color-success` changed only the
  text and left the fill green. They are now derived from the state token and resolve
  to exactly the previous values:

  | Token | Value | Previously hardcoded as |
  |---|---|---|
  | `--gl-color-primary-surface` | `color-mix(… primary 25%, transparent)` | `rgba(245,166,35,0.25)` |
  | `--gl-color-primary-border` | `var(--gl-border-warm)` | `var(--gl-border-warm)` |
  | `--gl-color-success-surface` | `color-mix(… success 15%, transparent)` | `rgba(52,199,89,0.15)` |
  | `--gl-color-success-border` | `color-mix(… success 30%, transparent)` | `rgba(52,199,89,0.30)` |
  | `--gl-color-error-surface` | `color-mix(… error 15%, transparent)` | `rgba(255,59,48,0.15)` |
  | `--gl-color-error-border` | `color-mix(… error 30%, transparent)` | `rgba(255,59,48,0.30)` |

- **`--gl-state-scrim`** – `rgba(0,0,0,0.30)` dark, `rgba(255,255,255,0.30)` light. Sits
  *behind* the colored tint of a badge. A translucent chip over an unknown backdrop has
  no guaranteed contrast; the scrim makes the surface predictable so the label stays
  readable wherever the chip lands.

  The value is a deliberate compromise. Scrim and ink are the only two ways to reach
  4.5:1, and they trade against each other – more scrim buys a more saturated label but
  costs transparency, less scrim keeps the glass but washes the label out. Every row
  below reaches AA:

  | Scrim | Chip opacity | Label keeps of its state color |
  |---|---|---|
  | `0` (1.6.x) | 15 % / 25 % | 8–25 % – green and red become indistinguishable pastels |
  | `0.20` | 32 % / 40 % | 38–49 % |
  | **`0.30`** | **41 % / 48 %** | **52–65 %** |
  | `0.45` | 53 % / 59 % | 66–90 % – barely translucent any more |

  `0.30` keeps the chip clearly see-through while the three states stay tellable apart
  by color. Set it to `transparent` for the fully-translucent 1.6.x chip.

- **`--gl-color-success-dark`** (`#2da44e` / `#1e7e34`) and **`--gl-color-error-dark`**
  (`#d63027` / `#b02a37`) – the gradient end stops of `.glass-progress--success` /
  `--error`, previously hardcoded hex literals. Same values as before.

### Changed

Visible color changes, with the previous value in each case:

- **Badge variants** got the scrim behind the tint and lightened (dark) / darkened
  (light) text. Was, for example, `background: rgba(52,199,89,0.15); border-color:
  rgba(52,199,89,0.30); color: var(--gl-color-success)`.
- **`.glass-tab-bar__badge`** fill changed from `var(--gl-color-error)` to
  `var(--gl-color-error-dark)`. Its 10px white text stays white and now passes. Was
  `background: var(--gl-color-error); color: white` at **3,55:1** in dark mode.
- **`--gl-icon-on-primary`** now defaults to `var(--gl-color-on-primary, #ffffff)`
  instead of a literal `#ffffff`, so it follows when a project switches the primary ink.
  Same value, and setting it explicitly still wins.
- **Light-mode primary chip** now tints with the light primary `#e8852d`; it previously
  used the dark-theme `#f5a623` in both themes.

Measured worst case across the page gradient × aurora position × card surface, WCAG 2.1
formula on the alpha-composited stack:

| | dark before | dark after | light before | light after |
|---|---|---|---|---|
| `.glass-badge--success` | 2,38 | **4,64** | 2,49 | **4,78** |
| `.glass-badge--error` | 1,79 | **4,64** | 3,31 | **4,65** |
| `.glass-badge--primary` | 2,36 | **4,61** | 2,04 | **4,75** |
| `.glass-tab-bar__badge` | 3,55 | **4,87** | 4,53 | **6,50** |
| `.glass-btn--primary` | 2,03 | 2,03 *(unverändert)* | 2,68 | 2,68 *(unverändert)* |

### Fixed

- **Re-branding a state color now moves fill, border, text and glow together.** Setting
  `--gl-color-success` to a brand teal previously produced teal text on a green pill –
  worse contrast than the default, and not fixable through tokens. The remaining
  rule-level literals were replaced by `color-mix()` on the owning token, at identical
  resolved values: the progress-bar glows, the tab-bar spotlight and its drop shadow,
  and the `.glass-input--error` focus ring.

### Compatibility

- `color-mix(in srgb, …)` is now used more widely. GlassKit already required it since
  1.6.0 (`.glass-tab-bar__accessory--*`), so the browser baseline is unchanged.
- **`.glass-toast--*` was already fully tokenized** and is untouched – those variants
  only set `stroke` on the icon from `--gl-color-success` / `--error` / `--warning`.
  The toast body uses `--gl-surface-*` and `--gl-color-text` like every other panel.

### Knowingly left as is

White ink on a filled brand surface is part of GlassKit's look and stays the default,
even though it does not reach AA on the light orange. The numbers are recorded here so
the decision is visible rather than accidental:

| Element | Contrast | Requirement |
|---|---|---|
| `.glass-btn--primary` text (lightest gradient stop) | 2,03:1 dark · 2,68:1 light | 4,5:1 (1.4.3) |
| `.glass-checkbox__box` tick | 2,03:1 dark · 2,68:1 light | 3:1 (1.4.11) |
| `.glass-tab-bar__accessory--accent` icon | 2,03:1 dark · 2,68:1 light | 3:1 (1.4.11) |
| `.glass-tab-bar__accessory--success` icon | 2,22:1 dark · 3,13:1 light | 3:1 (1.4.11) |

Darkening `--gl-color-primary` until white passes would require roughly `#b06312` – a
rust brown that is no longer the brand color – so the fill was left alone. Each of these
is now switchable through a token instead of requiring a patch to `glasskit.css`.

The `.glass-toggle` knob likewise stays white on the checked track: it is a
physical-metaphor handle with its own dark drop shadow, and the state is also carried by
its position.

### Opting into an accessible primary button

Projects that need AA on filled surfaces – public sector, tenders, VPAT – can switch the
ink without touching the brand color. This reaches **4,62:1** dark / **4,67:1** light:

```css
:root, [data-theme="dark"], [data-theme="light"] {
  --gl-color-on-primary: color-mix(in srgb, var(--gl-color-primary) 17%, #000);
  --gl-color-on-success: color-mix(in srgb, var(--gl-color-success) 17%, #000);
  --gl-color-on-error:   color-mix(in srgb, var(--gl-color-error)   22%, #000);
}
```

### Restoring the previous look

Badges are the only visible change. A project that prefers the 1.6.x chips puts this in
its brand file – no other change is needed:

```css
:root, [data-theme="dark"], [data-theme="light"] {
  --gl-state-scrim: transparent;
  --gl-color-primary-on-surface: var(--gl-color-primary);
  --gl-color-success-on-surface: var(--gl-color-success);
  --gl-color-error-on-surface: var(--gl-color-error);
  --gl-color-error-dark: var(--gl-color-error);   /* tab-bar badge fill */
}
```

### Build

- **`prepublishOnly`** now runs `npm run build`, so a manual `npm publish` cannot ship
  stale artifacts. `glasskit.min.css` and `glasskit-styles.js` are `.gitignore`d and
  have always been generated by the release workflow – published packages were never
  affected.
- **New `verify-build.yml` workflow** builds on every push/PR to `main` and checks that
  both artifacts are produced and carry the `package.json` version. A CSS syntax error
  used to surface only at tag time.
- **npm publishing switched to Trusted Publishing (OIDC).** `release.yml` now requests
  `id-token: write` and publishes without `NODE_AUTH_TOKEN`; provenance is generated
  automatically. The workflow filename must stay `release.yml` to match the trusted
  publisher registered on npm.

---

## [1.6.5] – 2026-07-19

### Added

- **GlassKit family cross-linking** – GlassKit Web (https://glasskit-web.jungherz.com), the official Astro website template, joins GlassKit and GlassKit Elements as the third member of the family. Modeled on the family section of glasskit-web.jungherz.com:
  - **Landing page (EN + DE)** – new "The GlassKit family" section ("Three layers, one design language") with three cards – GlassKit marked as "you are here", GlassKit Elements (app layer), and GlassKit Web (website layer) – plus footer links to both sister products
  - **docs.html (EN + DE)** – new "The GlassKit Family" section with sidebar link; points to GlassKit Web as the intended path for building complete websites and to GlassKit Elements for app UIs

### Changed

- **README** – sister links in the header, a layering sentence in the intro, and the companion section expanded to "The GlassKit Family" now covering GlassKit Web

_No changes to `glasskit.css` – this is a documentation/website-only release._

---

## [1.6.4] – 2026-07-10

### Fixed

- **Silent native form validation on `required` controls** – the visually hidden inputs of Checkbox, Radio, and Toggle were sized `0×0`, which made Chrome suppress the native validation bubble: submitting a form with an unchecked `required` control was blocked without any feedback. The inputs now keep their control's area (24×24, toggle 52×30) while staying invisible (`opacity: 0`, plus `pointer-events: none` and `margin: 0`), so the bubble appears anchored to the visible control. Interaction, keyboard focus, and visuals are unchanged.

---

## [1.6.3] – 2026-07-08

### Fixed

- **`.glass-btn` on `<a>` elements** – anchors now render as `inline-flex` with `text-decoration: none`. Previously, an anchor styled as a button filled the full line even with `--auto` (block-level flex has no shrink-to-fit) and kept the link underline. The full-width default (`width: 100%`) is unchanged.

---

## [1.6.2] – 2026-07-08

### Fixed

- **Default icon styling for `.glass-btn`** – the base rule now sets outline defaults (`fill: none; stroke: currentColor; stroke-width: 2`, round caps/joins). Previously, SVGs in a `.glass-btn` **without** a variant modifier rendered with the browser default (black fill, no stroke). The variant rules (`--primary` filled, `--secondary`/`--tertiary` outline via icon tokens) are unchanged and still take precedence — existing buttons look exactly the same.
- Version labels on all pages (EN + DE), the README badge, and the `glasskit.css` header were stuck at v1.6.0

### Added

- **`.glass-icon--fill`** – escape hatch on the `<svg>` for deliberately filled icons (e.g. brand logos) inside components with outline icon defaults

### Changed

- SKILL.md CDN embeds now use `@latest` instead of a pinned version, so generated markup always loads the newest release
- README CDN examples updated from `@1.5` to `@1.6`

---

## [1.6.1] – 2026-05-03

### Added

- **`robots.txt`** – allows all crawlers and points to the sitemap
- **`sitemap.xml`** – lists all 6 URLs (EN + DE) with `lastmod`, `priority`, and per-entry `xhtml:link` `hreflang` annotations for proper bilingual indexing

---

## [1.6.0] – 2026-04-27

### Added

- **Tab-Bar – Floating variant** – iOS 26 Liquid Glass-style pill bar that sits next to an optional standalone accessory capsule (e.g. search, compose). Additive — does not change the existing `.glass-tab-bar` API.
  - **`.glass-tab-bar-dock`** – fixed bottom-center wrapper that holds the bar and the accessory side-by-side
  - **`.glass-tab-bar-dock--accessory-left`** – modifier to flip the accessory to the left side
  - **`.glass-tab-bar--floating`** – modifier on `.glass-tab-bar`; switches to a centered, pill-shaped, max-content layout
  - **`.glass-tab-bar__accessory`** – standalone glass capsule (default 56×56) with its own backdrop-blur and shadow
  - **`.glass-tab-bar__accessory--accent` / `--success` / `--error`** – filled colored variants (white icon) using `color-mix()` for tinted shadows
  - **Spotlight active state** – the active item in the floating variant shows a soft radial halo (using `--gl-tab-bar-spotlight-color`) instead of the underline dot
  - **`.glass-bg--has-tab-bar-floating`** – background padding helper for the floating variant
- New design tokens: `--gl-tab-bar-floating-bottom`, `--gl-tab-bar-floating-gap`, `--gl-tab-bar-floating-padding`, `--gl-tab-bar-floating-radius`, `--gl-tab-bar-accessory-size`, `--gl-tab-bar-spotlight-color`

### Changed

- Showcase and docs (EN + DE) now include live demos and a dedicated `#tab-bar-floating` section with class reference and accent-variant preview

---

## [1.5.0] – 2026-04-12

### Added

- **Six new List sub-classes** extending the `.glass-list` component for iOS 26 grouped-section patterns:
  - **`.glass-list__section-header`** – uppercase section label placed above a `.glass-list`, matching iOS grouped-list section headers (e.g. "Recommendations", "Audiobooks")
  - **`.glass-list__leading--lg`** – large 40×40 leading slot with rounded-square corners and `<img>` support for app icons
  - **`.glass-list__subtitle--wrap`** – multi-line subtitle (up to 3 lines with `-webkit-line-clamp`)
  - **`.glass-list__value`** – muted trailing text for values like file sizes alongside a chevron
  - **`.glass-list__item--danger`** – red text for destructive actions (title + leading icon inherit color)
  - **`.glass-list__item--accent`** – primary-colored text for accent actions like "View all"
- Auto-divider inset adjusts automatically for `--lg` leading via `:has()` selector

### Fixed

- **Range Slider thumb off-center on Chrome / Safari** – added explicit `box-sizing: border-box` to `::-webkit-slider-thumb` (normalizes Chrome vs Safari UA defaults) and corrected `margin-top` to `-2px`. Firefox was never affected (`::-moz-range-thumb` auto-centers).

### Changed

- SKILL.md iOS Settings Screen composition now uses `.glass-list__section-header` instead of manual utility-class labels
- Docs and showcase updated with live demos for all new list variants

---

## [1.4.0] – 2026-04-11

### Added

- **Two new components – `List` and `Popover`** – inspired by iOS 26 settings screens
  - **`.glass-list`** – grouped settings-style container, visually based on `.glass-status` (`--gl-surface-1`, `--gl-blur-light`, `--gl-radius-btn`, subtle shadow)
  - **`.glass-list__item`** – flexible row layout that scales from a single centered text (with ellipsis truncation) to a full settings row with leading icon, title + subtitle, and trailing element
  - **List sub-elements**: `__leading` (28×28 icon slot), `__content` (flexible middle), `__title`, `__subtitle`, `__trailing` (chevron / value / button / badge)
  - **List modifiers**: `--flush` (edge-to-edge variant), `--bare` (strips own glass surface for embedding inside `glass-popover` / `glass-card`), `__item--interactive` (hover / focus / active states), `__item--center` (centered single-text fallback)
  - **Auto-rendered dividers** between list items via `::after` &mdash; no extra HTML markup required, last item automatically has no divider, and items without a leading icon get a standard horizontal padding inset (handled via `:has(.glass-list__leading)`)
  - **`.glass-popover`** – anchored dropdown / menu container with fade + scale animation on `.is-open`
  - **`.glass-popover-anchor`** – positioning context that wraps trigger + popover
  - **Popover placement modifiers**: `--top` (opens upward), `--start` (left-aligned), `--end` (right-aligned); default placement is centered below the trigger
- **Modal preview section** in `docs.html` and `de/docs.html` – previously the Modal section only had a class reference table; now it includes a live inline preview, full HTML code snippet with JS toggle functions, and an explicit note about putting `.is-active` on the overlay (not on `.glass-modal`)
- **SKILL.md (AI reference) extensions**:
  - New section **3.24 List** with copy-paste examples for both settings-style and compact-menu variants, full sub-element table, and SVG icon convention notes
  - New section **3.25 Popover** with HTML + toggle JS, placement modifier reference, and explicit warning about the native API name collision
  - New composition pattern **"iOS-style Settings Screen (List + Popover)"** – full example reproducing iOS settings layout with two grouped lists and an inline action menu
  - State Classes Overview extended (`.is-open` now also for `.glass-popover`)
  - Common Mistakes table extended with 4 new entries (manual divider markup, missing `--bare`, `togglePopover` naming clash, `.is-open` on the wrong element)
  - "Always follow" rules extended with list-divider and popover-naming guidance
  - Quick Class Reference table extended with List and Popover rows
- **File size details** in `index.html` and `de/index.html` – the project file list now shows raw + gzipped sizes for `glasskit.css`, plus a dedicated row for `glasskit.min.css` (production build) with its own raw + gzipped sizes
- **README.md "Lightweight" bullet** – now reports precise sizes (49 KB raw / 37 KB minified / 6.2 KB gzipped) instead of an approximate single number

### Changed

- **`bg-switcher` migration** in `showcase.html` and `de/showcase.html` – the ad-hoc popover originally embedded as inline CSS in the showcase has been removed and replaced with the new `.glass-popover` framework component, proving the new API works for the existing use case
- **Component count** updated from **22 → 24** across all user-facing files: `index.html`, `docs.html`, `de/index.html`, `de/docs.html`, `package.json`, `README.md`, `SKILL.md`, and the `glasskit.css` header
- **Sidebar navigation** in `docs.html` and `de/docs.html` extended with the new "List" link (under Content) and "Popover" link (under Actions)
- **CDN version pinning** in `README.md` and `SKILL.md` updated from `@1.3` to `@1.4` for jsDelivr (minified + unminified) and unpkg
- **English consistency in `glasskit.css`** – the remaining German comments in the source file have been translated to English (`Farben`, `Glas-Oberflächen`, `Icon-Farben`, `Hintergrund-Effekte`, `Toggle (inaktiv)`, `Größen`, `22 Komponenten`, plus the multi-line comments in the new List section)
- **Showcase title** in `showcase.html` and `de/showcase.html` bumped to `v1.4.0`
- **Version stamps** updated to `1.4.0` in `package.json`, README badges, `glasskit.css` header, sidebar versions, and hero badges (English + German)

### Fixed

- **List divider inset for icon-less items** – when a `.glass-list__item` has no leading icon, the auto-divider now uses the standard horizontal padding (`var(--gl-space-lg)` left + right) instead of blindly inheriting the icon-aligned 60px inset. Detected via `:has(.glass-list__leading)`.
- **List divider right-edge alignment** – the divider used to extend all the way to the right edge of the item (`right: 0`), past where the trailing element ends. It now stops at `var(--gl-space-lg)` so it lines up flush with the trailing slot.
- **`togglePopover` naming clash** – discovered during showcase migration: a custom JS function named `togglePopover` collides with the native `HTMLElement.togglePopover()` method (HTML Popover API) and inline `onclick` handlers throw `NotSupportedError`. The showcase / docs JS toggles were renamed to `gkTogglePopover` / `docsTogglePopover`, and the gotcha is documented in `SKILL.md`, the docs Popover section, and this changelog.

### Notes

- **No breaking changes.** All additions are additive; existing markup continues to work unchanged.
- **`glass-divider` is unchanged.** The new list dividers are scoped to `.glass-list__item::after` and do not affect or replace the global `.glass-divider` element (which keeps its gradient-fade visual style).
- **`:has()` selector requirement** – the icon-aware divider rule uses CSS `:has()`, which is supported in all modern evergreen browsers (Chrome 105+, Safari 15.4+, Firefox 121+, ~95% global as of 2026). Lists with mixed-icon items will fall back gracefully (icon-less items get the icon-aligned inset, which is visually fine, just slightly more right-shifted than ideal).

---

## [1.3.5] – 2026-04-04

### Added

- **`SKILL.md` – AI-optimized component reference** – a structured, machine-readable reference document designed for LLMs, AI copilots, and code-generation tools
  - Copy-paste-ready HTML for all 22 components with exact nesting and BEM hierarchy
  - Complete design token tables (colors, surfaces, borders, blur, radii, spacing, shadows, typography)
  - State class reference – clear mapping of `is-active`, `is-open`, `is-visible`, `:checked`, `:focus`, `:disabled` to their components
  - 6 composition patterns – full page layouts: Login, Dashboard, Form, Modal confirmation, Settings, Progress + Toast
  - Common mistakes & corrections table – prevents frequent AI-generated errors
  - Quick reference table – all components with modifiers at a glance
  - Utility class reference with exact gap/margin values
  - Web Components / Shadow DOM usage guide
  - Custom theming instructions
- **Visual preview for Tab-Bar** in `docs.html` and `de/docs.html` – live rendered tab bar with 4 tabs (Home, Documents with badge, Upload, Settings)
- **Visual preview for Toast** in `docs.html` and `de/docs.html` – static success toast rendered inline
- **HTML code example for Status Notice** in `docs.html` and `de/docs.html` – was previously preview-only without code snippet

### Changed

- **README.md** – new “AI / LLM Reference” section documenting `SKILL.md` purpose and usage, “AI-ready” added to “Why GlassKit?”
- **Project structure** in README updated to include `SKILL.md`
- **docs.html & de/docs.html** – new “AI Reference” / “KI-Referenz” section with sidebar link
- **index.html & de/index.html** – SKILL.md added to project file list
- Version references updated to 1.3.5 across all files

---

## [1.3.3] – 2026-03-21

### Added

- **Language switcher** in `index.html` and `docs.html` (and their German counterparts in `de/`) – toggle between English and German versions via a pill button in the header/toolbar
- **German translations** (`de/` directory) – full German versions of `index.html`, `docs.html`, and `showcase.html` with correct relative asset paths

### Changed

- **Full English translation** of `README.md`, `CHANGELOG.md`, `index.html`, `docs.html`, and `showcase.html` – all user-facing text, labels, placeholders, code comments, and demo content
- README screenshot now links to [glasskit.jungherz.com](https://glasskit.jungherz.com)
- Version references updated to 1.3.3 across all files

---

## [1.3.2] – 2026-03-21

### Added

- **Background Switcher** in `showcase.html` – interactive background picker with 6 color presets (Default, Ocean, Sunset, Forest, Rose, Monochrome) to test glassmorphism effects on different backgrounds
  - Each preset has its own color values for Dark and Light Mode
  - Pure CSS gradients, no external images
  - Popover UI with animated color swatches, consistent with GlassKit styling
  - Overrides only Custom Properties via `data-bg` attribute – no changes to `glasskit.css`

### Changed

- Footer in `index.html` updated: "Built by Jungherz with 🧊 and lots of ❤️ for detail."
- Version references updated to 1.3.2 across all files (`package.json`, `glasskit.css`, `README.md`, `index.html`, `showcase.html`)

---

## [1.3.1] – 2026-03-21

### Fixed

- Intro screenshot: PNG replaced with optimized JPEG (1.3 MB → 287 KB)
- README image: absolute GitHub URL for correct display on npmjs.com
- Release pipeline: tag push now automatically triggers Release + Build + npm Publish (no manual release needed)

---

## [1.3.0] – 2026-03-21

### 🎉 Initial Public Release

GlassKit originated from a real client project (MeineFinanzCloud /
Jungherz GmbH) and evolved into a complete, reusable component library
during development. Version 1.3 is the first public open-source release.

---

### Added

#### Core Library (`glasskit.css`)
- **Design Tokens** – complete system of CSS Custom Properties
  (`--gl-color-*`, `--gl-surface-*`, `--gl-border-*`, `--gl-blur-*`,
  `--gl-radius-*`, `--gl-shadow-*`, `--gl-space-*`, `--gl-font-*`)
- **Scoped Reset** – `box-sizing: border-box` for all `[class*="glass-"]`
  elements, prevents layout conflicts with existing projects
- **Dark Mode** (default) via `:root` / `[data-theme="dark"]`
- **Light Mode** via `[data-theme="light"]` – fully separate token values

#### Components (22 total)

| # | Component | Class |
|---|---|---|
| 1 | Background | `.glass-bg` |
| 2 | Navigation Bar | `.glass-nav` |
| 3 | Pill Button | `.glass-pill` |
| 4 | Tab Bar | `.glass-tab-bar` |
| 5 | Page Title | `.glass-title` |
| 6 | Card | `.glass-card` |
| 7 | Button | `.glass-btn` |
| 8 | Badge | `.glass-badge` |
| 9 | Avatar | `.glass-avatar` |
| 10 | Divider | `.glass-divider` |
| 11 | Status Notice | `.glass-status` |
| 12 | Input | `.glass-input` |
| 13 | Textarea | `.glass-textarea` |
| 14 | Select | `.glass-select` |
| 15 | Search | `.glass-search` |
| 16 | Toggle Switch | `.glass-toggle` |
| 17 | Checkbox | `.glass-checkbox` |
| 18 | Radio Button | `.glass-radio` |
| 19 | Range Slider | `.glass-range` |
| 20 | Progress Bar | `.glass-progress` |
| 21 | Modal | `.glass-modal` |
| 22 | Toast | `.glass-toast` |

#### Modifiers & States
- Button variants: `--primary`, `--secondary`, `--tertiary`, `--sm`, `--lg`, `--auto`
- Card variant: `--glow` (light-to-milky gradient with light streak)
- Progress variants: `--sm`, `--lg`, `--success`, `--error`
- Badge variants: `--primary`, `--success`, `--error`
- Avatar sizes: `--sm`, `--lg`
- Toast variants: `--success`, `--error`, `--warning`
- Modal actions: `--primary`, `--danger`
- Interactive states: `.is-active`, `.is-open`, `.is-visible`

#### Utility Classes
- Layout: `.gl-stack`, `.gl-row` (each with gap variants `--xs` to `--xl`)
- Spacing: `.gl-mt-*`, `.gl-mb-*`, `.gl-px`
- Text: `.gl-text-center`, `.gl-text-muted`, `.gl-text-sm`
- Other: `.gl-w-full`, `.gl-flex-1`

#### Files
- `glasskit.css` – Core library
- `glasskit.min.css` – Minified version (auto-generated on release)
- `glasskit-styles.js` – Constructable Stylesheet for Shadow DOM (auto-generated)
- `theme-override.css` – Template for custom themes (4 example themes:
  Ocean Blue, Emerald Green, Rose, Custom)
- `build-styles-js.mjs` – Build script for glasskit-styles.js
- `package.json` – npm package definition
- `index.html` – Landing page with iPhone wireframe & embedded showcase
- `showcase.html` – Interactive showcase of all 22 components
- `docs.html` – Full documentation with live previews,
  code blocks, and class tables
- `README.md` – Project documentation
- `CHANGELOG.md` – This file
- `LICENSE` – MIT License

#### Build & Distribution
- **GitHub Actions Release Pipeline** – automatic minification,
  Constructable Stylesheet generation, and npm publishing on
  every GitHub Release
- **npm package** `@jungherz-de/glasskit` – installable via npm, yarn, pnpm
- **CDN availability** – immediately available via jsDelivr and unpkg
- **Shadow DOM support** – `glasskit-styles.js` exports a ready-made
  Constructable Stylesheet for Web Components (Vanilla, Hybrids, Lit, etc.)

---

### Fixed

- `box-sizing: border-box` was missing on `.glass-input` and `.glass-textarea`,
  which caused fields to extend beyond the screen edge in certain projects
  → resolved globally via Scoped Reset
- Search icon (`.glass-search__icon`) was not visible in some browsers
  → added `!important` on `stroke`, `fill`, `stroke-width` and `z-index: 2`
- Button icons were missing in the showcase → SVGs re-added to all buttons,
  icon colors consistently controlled via `--gl-icon-*` tokens
- Modal and Toast were placed outside `.glass-bg` and therefore did not inherit
  `font-family` → `font-family: var(--gl-font-family)` set directly on
  `.glass-modal-overlay` and `.glass-toast`
- iPhone frame: iframe content was showing through rounded corners on scroll
  → fixed via `isolation: isolate`, `-webkit-mask-image`, and
  `transform: translateZ(0)` on `.phone-frame`

---

### Design Decisions

- **Glassmorphism inspired by iOS 26 Liquid Glass** – Apple fundamentally
  redefined glass design with iOS 26. GlassKit translates this look
  into pure CSS for web and apps.
- **No JavaScript dependencies** – All animations and transitions
  run purely via CSS Transitions. Only Modal, Toast, and Accordion require
  minimal `classList.toggle()` without any framework.
- **BEM-like naming convention** – `glass-*` prefix prevents conflicts
  with existing CSS in the target project.
- **Token-first** – Every visual value is a token. Theming requires
  no changes to the core library.

---

### Project

- Repository: [github.com/JUNGHERZ/GlassKit](https://github.com/JUNGHERZ/GlassKit)
- npm: [@jungherz-de/glasskit](https://www.npmjs.com/package/@jungherz-de/glasskit)
- CDN: [cdn.jsdelivr.net/npm/@jungherz-de/glasskit](https://cdn.jsdelivr.net/npm/@jungherz-de/glasskit/)
- License: MIT
- Developed by: [Jungherz GmbH](https://www.jungherz.com)

---

## [Unreleased]

> Planned additions for future versions:

- [ ] Additional themes (Purple, Midnight, Sand)
- [ ] Animated backgrounds (Aurora Motion)
- [ ] Figma component set

---

[1.52.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.52.1
[1.52.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.52.0
[1.51.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.51.0
[1.50.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.50.0
[1.49.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.49.0
[1.48.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.48.1
[1.48.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.48.0
[1.47.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.47.0
[1.46.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.46.1
[1.46.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.46.0
[1.45.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.45.1
[1.45.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.45.0
[1.44.5]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.5
[1.44.4]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.4
[1.44.3]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.3
[1.44.2]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.2
[1.44.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.1
[1.44.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.44.0
[1.43.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.43.0
[1.42.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.42.1
[1.42.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.42.0
[1.41.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.41.0
[1.40.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.40.0
[1.39.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.39.0
[1.38.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.38.0
[1.37.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.37.0
[1.36.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.36.0
[1.35.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.35.1
[1.35.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.35.0
[1.34.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.34.0
[1.33.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.33.0
[1.32.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.32.0
[1.31.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.31.0
[1.30.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.30.0
[1.29.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.29.1
[1.29.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.29.0
[1.28.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.28.0
[1.27.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.27.0
[1.26.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.26.0
[1.25.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.25.0
[1.24.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.24.0
[1.23.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.23.0
[1.22.2]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.22.2
[1.22.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.22.1
[1.22.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.22.0
[1.21.2]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.21.2
[1.21.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.21.1
[1.21.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.21.0
[1.20.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.20.0
[1.19.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.19.1
[1.19.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.19.0
[1.18.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.18.0
[1.17.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.17.0
[1.16.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.16.0
[1.15.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.15.1
[1.15.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.15.0
[1.14.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.14.0
[1.12.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.12.0
[1.11.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.11.0
[1.10.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.10.0
[1.9.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.9.0
[1.7.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.7.1
[1.7.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.7.0
[1.6.5]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.6.5
[1.6.4]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.6.4
[1.6.3]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.6.3
[1.6.2]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.6.2
[1.6.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.6.0
[1.5.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.5.0
[1.4.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.4.0
[1.3.5]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.5
[1.3.4]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.4
[1.3.3]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.3
[1.3.2]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.2
[1.3.1]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.1
[1.3.0]: https://github.com/JUNGHERZ/GlassKit/releases/tag/v1.3.0
[Unreleased]: https://github.com/JUNGHERZ/GlassKit/compare/v1.33.0...HEAD
