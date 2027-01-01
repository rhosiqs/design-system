# Basics

What every element is made of. The values are in [`tokens.json`](../tokens.json), and as CSS variables in [`tokens.css`](../tokens.css). All sizes are px.

[Colors](#colors) · [Type](#type) · [Spacing and corners](#spacing-and-corners) · [Height and touch](#height-and-touch) · [States](#states) · [Focus](#focus) · [Motion](#motion) · [Icons](#icons) · [Words](#words) · [What the device asks for](#what-the-device-asks-for)

## Colors

Dark is the first theme. Light is the same system on warm paper. Follow the device's setting, and offer a manual choice.

| name | Dark | Light | use |
| --- | --- | --- | --- |
| `ground` | #121213 | #F3F1ED | App background. The default ground for everything: black with a little gray in Dark, warm paper in Light. |
| `surface` | #1C1C1E | #FFFFFF | Cards, sheets, dialogs, the sidebar, idle chips and text fields that sit on ground. |
| `raised` | #27272A | #E7E4DE | Neutral fill for buttons, icon buttons, segmented tracks, neutral pills and tooltips. Put text, `text-secondary` or disabled on it. |
| `line` | #353538 | #D2CEC6 | Dividers, chart gridlines, and the empty part of slider, toggle and progress tracks. Decorative only: it is under 3:1, so it never carries meaning alone and never outlines a button. |
| `outline` | #7C7973 | #7F7B74 | The edge of text fields, selects, checkboxes and radios, at 3:1 or more on ground, surface and raised. Never on a button, chip, tab or toggle. |
| `text` | #EDEBE7 | #1C1B19 | Primary text and icons on ground, surface, raised, line, blue and green. A clay fill takes `on-clay` and a red fill takes `on-red` instead. |
| `text-secondary` | #C4C0B8 | #45423D | Descriptions, row labels, captions and chart labels on ground, surface, raised and line. Always weight 500 or more. This is the quietest gray allowed for text that has to be read. Never over a clay, blue, green or red fill: use `on-clay`, text or `on-red` there. |
| `disabled` | #928F88 | #66635D | Label and icon of a control that is unavailable, on ground, surface and raised only. Never for information; pair it with an accessible reason. |
| `yellow` | #EAB53B | #EAB53B | The one active color: the primary button, a toggle or checkbox that is on, an attention mark. Always a fill, with `on-yellow` over it. It is pale next to the page in Light (under 2:1), so for lines and marks use `yellow-mark`. |
| `on-yellow` | #1C1B19 | #1C1B19 | Text and icons on yellow, in both themes. |
| `gold` | #AD8320 | #BA7C03 | The second yellow. Lines and marks only, 2px or thicker, at 3:1 or more on ground and surface: the third chart series, and `yellow-mark` in Light. |
| `yellow-mark` | as `yellow` | as `gold` | Lines and marks only, at 3:1 or more on ground and surface: slider fill, progress fill, the highlighted bar in a chart. Bright yellow in Dark, gold in Light. |
| `clay` | #8F6547 | #7A5234 | Fill for what can be pressed or has been picked: the second-action button, and a selected chip, segment, tab or row, which also takes weight 600. Put `on-clay` over it, never text or `text-secondary`. The line scroll spy marks the current section with a 3px bar of it. |
| `on-clay` | #FFFFFF | #FFFFFF | Text and icons on clay, in both themes. |
| `blue` | #4A6B9B | #BBD3F6 | Fill for information only: info banner, under-way status pill. Never on anything that can be pressed. Put text on it. In Light it is a pale fill, close to the ground on purpose. |
| `green` | #567246 | #C7E1B9 | Fill for what is saved or confirmed, and nothing else: saved button, success banner, status pill. Put text on it, and always add a check icon or a word. In Light it is a pale fill, close to the ground on purpose. |
| `red` | #C35335 | #FFCBC4 | Fill for errors and destructive actions. Put `on-red` over it, and always add an icon or a word. |
| `on-red` | #FFFFFF | #1C1B19 | Text and icons on red: pure white in Dark, because the usual off-white is too faint there. |
| `blue-mark` | #88ADE0 | #4A6B9B | First chart series; blue as a line, dot or icon on ground, surface and raised. |
| `green-mark` | #98BE84 | #516C40 | Second chart series; green as a line, dot or icon on ground, surface and raised. It is close to `blue-mark` in lightness, so pair it with a marker shape or a direct label. |
| `red-mark` | #F08E74 | #BF2524 | Error text and icons, out-of-range values and the border of a field in error, on ground, surface and raised. Not a chart series. |
| `focus` | as `yellow` | as `text` | The 2px keyboard focus ring, on every ground. Shown only for the keyboard. |
| `veil` | #000000, 18% | #000000, 6% | Laid over a yellow, clay, green or red fill on hover and press. It darkens the fill, so text on it stays at 4.5:1 or more. |
| `scrim` | #000000, 65% | #1C1B19, 40% | Behind a dialog or an open sidebar, over the whole page. |
| `overlay` | #121213, 85% | #121213, 85% | Small labels on top of the user's own content (a photo, a map, a video). The same in both themes, so it reads the same on any image. |
| `on-overlay` | #EDEBE7 | #EDEBE7 | Text and icons on overlay, in both themes. |
| `glass` | #1C1C1E, 70% | #FFFFFF, 30% | The see-through fill of the floating header, always over its own blur. It is made for lichen's own grounds and pale fills to pass behind; where photos or dark blocks do, take `glass-strong`. Optional part. |
| `glass-strong` | #1C1C1E, 85% | #FFFFFF, 65% | A fuller fill for the floating header, readable whatever scrolls behind it. Optional part. |

**One job each**

- `yellow` is the main action, and what is on or needs attention now.
- `clay` is what you can press or have picked: a useful second action, and whatever is selected.
- `green` is only what is saved or confirmed.
- `blue` is only information, and never the fill of anything that can be pressed.
- `red` is what failed or will be deleted.
- Never use one of them for decoration. If a screen looks colorful before the user's own material is on it, take color out.

**What goes on what**

- Put `text` on `blue` and `green`, `on-yellow` on `yellow`, `on-clay` on `clay`, and `on-red` on `red`. Never put `text-secondary` on a colored fill.
- `yellow-mark`, `blue-mark`, `green-mark` and `red-mark` are the same colors as thin things: chart lines, slider fills, icons, error text. `yellow-mark` is bright yellow in Dark and `gold` in Light, because bright yellow is only 1.7:1 on paper.
- In Light, `gold` is 3.1:1 on `ground` and 3.5:1 on `surface`, just enough for a mark. Draw it 2 thick or more, only on those two, and never as text.
- `overlay` with `on-overlay` is for labels on top of the user's own pictures. It is the same in both themes.
- `disabled` still reads at 4.5:1, but it is for controls, not for quiet text.
- All text is at least 4.5:1 on every ground its color is meant for. Quiet text is `text-secondary` at weight 500, never a paler gray.

**Pale fills in Light are a choice, not a mistake.** In Light, `blue`, `green` and `red` are only about 1.2:1 to 1.5:1 against the grounds, and `yellow` is 1.7:1 on `ground`. They look soft and their edges are faint. So a fill never carries meaning alone: selection adds weight 600, state adds an icon or a word, and toggles add the thumb's position. Do not add a border to make up for it. `clay` is the exception: it is a deep fill in both themes, so what is selected stands out from the items beside it.

## Type

Chiron GoRound TC for everything: Latin, Traditional Chinese and numbers. It is a variable font from 200 to 900. lichen uses 400, 500 and 600.

| style | size and line | weight | use |
| --- | --- | --- | --- |
| `display` | 28 on 35 | 600 | Page title, one on a screen |
| `title` | 20 on 30 | 600 | Section, card and dialog titles |
| `body` | 16 on 25 | 400 | Running text, rows, table cells, what is typed in a field |
| `secondary` | 16 on 25 | 500 | Supporting text, in `text-secondary`. Quieter by color, not by size |
| `label` | 15 on 20 | 500 | Names, captions, hints, table headers, chart labels |
| `button` | 15 on 20 | 600 | Buttons, status pills and selected labels |
| `value` | 21 on 27 | 600 | Values and counters |

- Nothing is smaller than 15. That includes captions, chart labels and legal lines. If it doesn't fit, cut words.
- Every digit has the same width, so numbers line up in columns and don't jump as they change. Don't bring in a mono font for them.
- Sentence case everywhere. No labels in all capitals, no letter-spacing.
- Mark Traditional Chinese text as `zh-Hant`, so that the right character forms are drawn and it is read aloud correctly.

## Spacing and corners

Spacing is a grid of 4.

| name | size | between |
| --- | --- | --- |
| `space-1` | 4 | Segments |
| `space-2` | 8 | Buttons, chips, tabs, icon buttons |
| `space-3` | 12 | Blocks in a card, wrapped rows of buttons |
| `space-4` | 16 | The inside of cards, the edge of the screen |
| `space-5` | 20 | The sides of a list row, the inside of a dialog, one card and the next |
| `space-6` | 48 | Around large pages, and between their parts |

Corners follow size.

| name | corner | on |
| --- | --- | --- |
| `radius-sm` | 6 | Checkboxes, tooltips, tags, thumbnails |
| `radius-md` | 10 | Chips, segments, tabs, fields, banners, rows |
| `radius-lg` | 16 | Cards, dialogs, and the sidebar at the corners that face the page |
| `radius-pill` | fully round | Buttons, status pills, toggles and tracks |

- **Fills, not outlines.** No button, chip, segment, tab or toggle has a border. Only fields, checkboxes and radios have an edge, in `outline`.
- Cards sit on `ground` by their `surface` fill, with no border, and no shadow unless you turn on the [optional one](optional-parts.md#shadow).
- `shadow-float` is only for what floats over the page: dialogs, menus, tooltips, the sidebar. Behind a dialog or the sidebar, lay `scrim`.
- A tooltip is `raised`, with `radius-sm`, `shadow-float` and `label` text.

## Height and touch

Everything that can be pressed is at least 44 tall to touch, even where it looks smaller. The extra area is unseen.

| control | height to look at | height to touch |
| --- | --- | --- |
| Button, icon button, link in the floating header | 32 | 44 |
| Segment | 32, inside a track of 40 | 44 |
| Tab | 36 | 44 |
| Field, select | 40 | 44, drawn at 44 on a touch screen |
| Scroll spy link | 36 | 44, drawn at 44 on a touch screen |
| List row, toggle, checkbox, radio, slider | 44 | 44 |
| Value chip | 59 | 59 |

Two rows of buttons need `space-3` between them, or their touch areas overlap. Rows of tabs need `space-2`.

## States

| state | what changes |
| --- | --- |
| Hover | Neutral fills step up to `line` or `raised`. Colored fills get `veil` on top |
| Selected | `clay` fill with `on-clay`, and weight 600, always together |
| Saved | `green` fill with the check icon or a word like “Saved” |
| On | `yellow` fill with `on-yellow` |
| Keyboard focus | A ring of 2 in `focus`, 2 away from the control |
| Unavailable | `disabled` text and icon. Colored fills turn `raised` |
| Error | `red-mark` edge on the field, with an icon and a message |

- **Picked or pressed, told apart by form.** Both are `clay`. A selected item is the one filled item in a group of the same kind, at weight 600, and its corners are never fully round. A second action is a pill-shaped button whose label starts with a verb.
- **Nothing shifts.** A label that turns weight 600 when it is selected keeps the width it had, so the items beside it stay in place.
- **Unavailable means dimmed, not hidden.** A control that can't be used stays in place in `disabled`, with the reason nearby.

## Focus

The ring appears only for the keyboard, never on a click or a tap. It is not a button border and must not be removed: without it, keyboard users can't see where they are. It is `yellow` in Dark and `text` in Light, so it is well over 3:1 on every ground. It follows the corners of its control.

## Motion

Two movements: the thumb of a toggle slides over in 160 ms, and the [sidebar](finding-the-way.md#sidebar) slides in over 250 and out in 180. The [optional parts](optional-parts.md) add two more: a card that lifts 3 under the pointer, in 180 ms, and the arc that turns with the page.

## Icons

Line icons on a grid of 24: stroke 1.75, round ends, no fill, in the color of the text beside them. No emoji and no filled icons, except the marks of other services: a link to one carries its own official mark, unchanged. An icon with no word next to it needs a name for screen readers. The set and its rules are under [Icon](showing-content.md#icon).

## Words

- Short, literal, sentence case. No exclamation marks.
- Buttons start with a verb: “Export”, “Keep it”.
- Errors say what to do: “Enter 0 or more.”
- Say what is unavailable and why: “Unavailable offline”.

## What the device asks for

- **Less motion:** nothing slides, lifts or glides. Things are simply in their new place.
- **Less transparency, or no way to blur:** glass turns into solid `surface`.
- **High contrast:** what is selected, on or filled keeps its own fill, so the state doesn't get lost.
- **On paper:** shadows and glass go, the floating header becomes a plain header, and the scroll spy is left out.
