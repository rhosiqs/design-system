<div align="center">

<h1>lichen</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/lichen-v1.4.0/lichen"><img src="https://img.shields.io/badge/version-v1.4.0-2680c2" alt="Version 1.4.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="A greenhouse control card in lichen, shown in Dark and Light"></p>

</div>

Quiet ground, rounded type, a little color. lichen is a general-purpose interface system, dark or light, for apps, sites, dashboards and tools. The chrome stays neutral so the content is what people see; yellow, clay, green and blue each have one job. One rounded typeface carries everything, numbers included, and no text is smaller than 15px.

## Principles

- **The content is the loudest thing on screen.** Grounds, cards and controls stay neutral. If a screen looks colorful before the user's own material is on it, take color out.
- **Each color has one job.** `yellow` is the main action, and what is on or needs attention now. `clay` is what you can press or have picked: a useful second action, and whatever is selected. `green` is only what is saved or confirmed. `blue` is only information, and never the fill of anything that can be pressed. `red` is what failed or will be deleted. Never use one for decoration.
- **Picked or pressed, told apart by form.** Both are `clay`. A selected item is the one filled item in a group of the same kind, at weight 600, and its corners are never fully round. A second action is a pill-shaped button whose label starts with a verb.
- **Fills, not outlines.** No button, chip, segment, tab or toggle has a border. A selected item shows by its fill and by weight 600, together.
- **Everything can be read.** Text is 15px or larger and at least 4.5:1 on every ground its token names. Quiet text is `text-secondary` at weight 500, never a paler gray.
- **Unavailable means dimmed, not hidden.** A control that can't be used stays in place in `disabled`, with the reason nearby.

## Color

Dark is the first theme; Light is the same system on warm paper. Follow the device's setting, and offer a manual choice.

| token | dark | light | job |
| --- | --- | --- | --- |
| `ground` | #121213 | #F3F1ED | Page ground |
| `surface` | #1C1C1E | #FFFFFF | Cards, dialogs, idle chips, fields |
| `raised` | #27272A | #E7E4DE | Neutral buttons, segmented track, tooltips |
| `line` | #353538 | #D2CEC6 | Dividers, gridlines, empty tracks |
| `outline` | #7C7973 | #7F7B74 | Edge of fields, checkboxes and radios only |
| `text` | #EDEBE7 | #1C1B19 | Text and icons, also on `blue` and `green` |
| `text-secondary` | #C4C0B8 | #45423D | Supporting text, at weight 500 or more |
| `disabled` | #928F88 | #66635D | Unavailable controls only |
| `yellow` | #EAB53B | #EAB53B | The one active color, under `on-yellow` |
| `gold` | #AD8320 | #BA7C03 | Second yellow, for lines and marks only |
| `clay` | #8F6547 | #7A5234 | Second action, selected, under `on-clay` |
| `on-clay` | #FFFFFF | #FFFFFF | Text and icons on `clay` |
| `blue` | #4A6B9B | #BBD3F6 | Information only, never pressed |
| `green` | #567246 | #C7E1B9 | Saved, confirmed |
| `red` | #C35335 | #FFCBC4 | Failed, destructive, under `on-red` |
| `on-red` | #FFFFFF | #1C1B19 | Text and icons on `red` |
| `glass` | #1C1C1E, 70% | #FFFFFF, 30% | Optional: the floating header |
| `glass-strong` | #1C1C1E, 85% | #FFFFFF, 65% | Optional: the same, over photos and near-black blocks |

- Put `text` on `blue` and `green`, `on-yellow` on `yellow`, `on-clay` on `clay`, and `on-red` on `red`. Never put `text-secondary` on a colored fill.
- `yellow-mark`, `blue-mark`, `green-mark` and `red-mark` are the same colors as thin things: chart lines, slider fills, icons, error text. `yellow-mark` is bright yellow in Dark and `gold` in Light, because bright yellow is only 1.7:1 on paper.
- In Light, `gold` is 3.1:1 on `ground` and 3.5:1 on `surface`, just enough for a mark. Draw it 2px thick or more, only on those two, and never as text.
- `overlay` with `on-overlay` is for labels on top of the user's own pictures. It is the same in both themes.
- `disabled` still reads at 4.5:1, but it is for controls, not for quiet text.

**Pale fills in Light are a choice, not a mistake.** In Light, `blue`, `green` and `red` are only about 1.2:1 to 1.5:1 against the grounds, and `yellow` is 1.7:1 on `ground`. They look soft and their edges are faint. So a fill never carries meaning alone: selection adds weight 600, state adds an icon or a word, and toggles add the thumb's position. Do not add a border to make up for it. `clay` is the exception: it is a deep fill in both themes, so what is selected stands out from the items beside it.

## Type

Chiron GoRound TC, from Google Fonts, for everything: Latin, Traditional Chinese and numbers. It is a variable font from 200 to 900; lichen uses 400, 500 and 600.

| style | size / line | weight | use |
| --- | --- | --- | --- |
| `display` | 28 / 35 | 600 | Page title |
| `title` | 20 / 30 | 600 | Section, card and dialog titles |
| `body` | 16 / 25 | 400 | Running text, rows, table cells |
| `secondary` | 16 / 25 | 500 | Supporting text, in `text-secondary` |
| `label` | 15 / 20 | 500 | Names, captions, hints, chart labels |
| `button` | 15 / 20 | 600 | Buttons and selected labels |
| `value` | 21 / 27 | 600 | Values and counters |

- Nothing is smaller than 15px. That includes captions, chart labels and legal lines. If it doesn't fit, cut words.
- Every digit has the same width, so numbers line up in columns and don't jump as they change. Don't bring in a mono font for them.
- Sentence case everywhere. No all-capitals labels, no letter-spacing.
- Set `lang="zh-Hant"` on Traditional Chinese text.

## Spacing and shape

Spacing is a 4px grid, `space-1` to `space-6`: 8 between buttons and chips, 12 between blocks in a card and between wrapped rows of buttons, 16 inside cards and at the screen edge, 48 around large pages.

Corners follow size. `radius-sm` for checkboxes and tooltips, `radius-md` for chips, fields and rows, `radius-lg` for cards and dialogs, `radius-pill` for buttons, status pills and tracks.

Cards sit on `ground` by their `surface` fill, with no border, and no shadow unless you turn on the optional one. `shadow-float` is only for what floats over the page: dialogs, menus, tooltips. Behind a dialog, lay `scrim`.

Everything that can be pressed is at least 44px tall to touch, even where it looks smaller.

| control | height to look at | height to touch |
| --- | --- | --- |
| Button, icon button, link in the floating header | 32px | 44px |
| Segment | 32px, inside a 40px track | 44px |
| Tab | 36px | 44px |
| Field, select | 40px | 44px on a touch screen |
| Scroll spy link | 36px | 44px on a touch screen |
| List row | 44px | 44px |

Two rows of buttons need `space-3` between them, or their touch areas overlap. Tabs need `space-2`.

## States

| state | what changes |
| --- | --- |
| Hover | Neutral fills step up to `line` or `raised`; colored fills get `veil` on top |
| Selected | `clay` fill with `on-clay`, and weight 600 |
| Saved | `green` fill with the check icon or a word like "Saved" |
| On | `yellow` fill with `on-yellow` |
| Keyboard focus | A 2px ring in `focus`, 2px away from the control |
| Unavailable | `disabled` text and icon; colored fills turn `raised` |
| Error | `red-mark` edge on the field, with an icon and a message |

The focus ring appears only for the keyboard (`:focus-visible`), never on a click or tap. It is not a button border and must not be removed: without it, keyboard users can't see where they are. It is `yellow` in Dark and `text` in Light, so it is well over 3:1 on every ground.

Motion is one short slide on the toggle, and none when the device asks for reduced motion. The optional parts add two movements: a card that lifts 3px on hover, and the arc that turns with the page.

## Optional parts

These are off until you ask for them. A page that doesn't use their classes or props looks and works as it did before.

| part | what it does | plain HTML | React |
| --- | --- | --- | --- |
| Shadow | Lifts cards a little above the page | `lc-shadow` on a card, or `lc-shadows` around many | `shadow` on Card |
| Lift | Raises a card that is a link, on hover | `lc-shadow-lift`, with `lc-shadow` | the same classes |
| Floating header | A glass capsule that stays on top | `lc-header` | `FloatingHeader` |
| Scroll spy, line | Marks the section being read on a rail | `lc-spy lc-spy-line`, then `Lichen.spy(nav)` | `ScrollSpy` |
| Scroll spy, arc | The same on a big arc that turns | `lc-spy lc-spy-arc`, then `Lichen.spy(nav)` | `ScrollSpy kind="arc"` |

- Use the shadow on every card of a page or on none.
- One floating header and one scroll spy a page, at most. With the header, set `scroll-padding-top: 80px` on what scrolls; the scroll spy reads it too.
- The header's `glass` is made for lichen's own colors. If photos or near-black blocks scroll behind it, use the `strong` fill.
- On a phone both kinds of scroll spy become the same button, which opens the list.

Each part's own README has the markup and the limits.

## Charts

Series take `blue-mark`, `green-mark` and `gold`, in that order, three at most. Blue and green are close in lightness, so each line series also has its own marker shape, and names are always written out. `yellow-mark` points out one bar. `red-mark` marks a value out of range and is never a series.

Gridlines are 1px in `line`, data lines 2px. Labels are the `label` style in `text-secondary`; never color the text to match the series. Put charts on `surface`.

## Icons

Line icons on a 24px grid: 1.75 stroke, round ends, no fill, in the color of the text beside them. The set is in the Icon component. No emoji and no filled icons. An icon with no word next to it needs a label for screen readers.

## Voice

Short, literal, sentence case. Buttons start with a verb: "Export", "Keep it". Errors say what to do: "Enter 0 or more." Say what is unavailable and why: "Unavailable offline". No exclamation marks.

## Using it

Everything is a token: `var(--blue)`, `var(--space-4)`, `var(--radius-md)`. `tokens.json` holds the values. Set `data-theme="dark"` or `data-theme="light"` on the root; Dark is the default.

- **Any page:** load `tokens.css`, then `components/bundle.css`, and use the `lc-` classes in plain HTML.
- **React 18:** also load `components/bundle.js` after React and ReactDOM. The components are on `window.Lichen`; props are in `components/index.d.ts`.
- **Scroll spy without React:** load `components/bundle.js` alone and call `Lichen.spy(nav)`.
- The font loads from Google Fonts through `bundle.css`. To host it yourself, take it from the font's own project and keep its license with it.

## License

lichen 1.4.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typeface is not part of it: Chiron GoRound TC is separate work under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
