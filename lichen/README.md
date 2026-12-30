<div align="center">

<h1>lichen</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/lichen-v2.1.0/lichen"><img src="https://img.shields.io/badge/version-v2.1.0-2680c2" alt="Version 2.1.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="A greenhouse control card in lichen, shown in Dark and Light"></p>

</div>

Quiet ground, rounded type, a little color. lichen is a general-purpose interface system, dark or light, for apps, sites, dashboards and tools. The chrome stays neutral so the content is what people see; yellow, clay, green and blue each have one job. One rounded typeface carries everything, numbers included, and no text is smaller than 15px.

It is a set of rules, colors and sizes. The rules say how 24 elements look and behave, and never how to build them, so any tool or framework will do.

## What is here

| part | what it is |
| --- | --- |
| [`rules/`](rules/README.md) | The rules: the basics, and 24 elements in 6 groups |
| [`tokens.json`](tokens.json) | Every color, size, corner and shadow, in Dark and Light |
| [`tokens.css`](tokens.css) | The same as CSS variables |
| [`icons/`](icons) | 21 line icons, one SVG file each |
| [`example/`](example) | One page with all 24 elements, ready to try |
| [`fonts/`](fonts) | The typeface, with its license |

Up to 1.4.0, lichen also had ready-made React components. They are not part of it any more, and stay under the [tag `lichen-v1.4.0`](https://github.com/rhosiqs/design-system/tree/lichen-v1.4.0/lichen). The look, the colors and the sizes are the same.

## The example, with and without fonts

The page in `example/` is only an example: one way to build lichen, with HTML, CSS and a little script. Nothing in the rules depends on it. Download a file and open it in a browser.

| file | size | take it when |
| --- | --- | --- |
| [`lichen.html`](example/lichen.html) | 3.6 MB | You want it to look right without a connection. The font is inside. |
| [`lichen-no-fonts.html`](example/lichen-no-fonts.html) | 0.1 MB | You want a small file. It has no font in it and loads it from Google Fonts. |

## Principles

- **The content is the loudest thing on screen.** Grounds, cards and controls stay neutral. If a screen looks colorful before the user's own material is on it, take color out.
- **Each color has one job.** `yellow` is the main action, and what is on or needs attention now. `clay` is what you can press or have picked: a useful second action, and whatever is selected. `green` is only what is saved or confirmed. `blue` is only information, and never the fill of anything that can be pressed. `red` is what failed or will be deleted. Never use one for decoration.
- **Picked or pressed, told apart by form.** Both are `clay`. A selected item is the one filled item in a group of the same kind, at weight 600, and its corners are never fully round. A second action is a pill-shaped button whose label starts with a verb.
- **Fills, not outlines.** No button, chip, segment, tab or toggle has a border. A selected item shows by its fill and by weight 600, together.
- **Everything can be read.** Text is 15px or larger and at least 4.5:1 on every ground its color is meant for. Quiet text is `text-secondary` at weight 500, never a paler gray.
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

In Light, the fills of `blue`, `green`, `red` and `yellow` are pale on purpose, so a fill never carries meaning alone. All colors, and what goes on what: [Basics](rules/basics.md#colors).

## Type

Chiron GoRound TC for everything: Latin, Traditional Chinese and numbers. Weights 400, 500 and 600.

| style | size / line | weight | use |
| --- | --- | --- | --- |
| `display` | 28 / 35 | 600 | Page title |
| `title` | 20 / 30 | 600 | Section, card and dialog titles |
| `body` | 16 / 25 | 400 | Running text, rows, table cells |
| `secondary` | 16 / 25 | 500 | Supporting text, in `text-secondary` |
| `label` | 15 / 20 | 500 | Names, captions, hints, chart labels |
| `button` | 15 / 20 | 600 | Buttons and selected labels |
| `value` | 21 / 27 | 600 | Values and counters |

## Height and touch

Everything that can be pressed is at least 44px tall to touch, even where it looks smaller.

| control | height to look at | height to touch |
| --- | --- | --- |
| Button, icon button, link in the floating header | 32px | 44px |
| Segment | 32px, inside a 40px track | 44px |
| Tab | 36px | 44px |
| Field, select | 40px | 44px on a touch screen |
| Scroll spy link | 36px | 44px on a touch screen |
| List row | 44px | 44px |

Spacing, corners, states, focus, motion and words are in the [basics](rules/basics.md).

## Optional parts

A soft [shadow](rules/optional-parts.md#shadow) under cards, a [floating header](rules/optional-parts.md#floating-header) of glass, and a [scroll spy](rules/optional-parts.md#scroll-spy) as a straight line or a big arc. They are off until you ask for them, and a page without them is a complete lichen page.

## Using it

- **With any tool:** read [the rules](rules/README.md) and take the values from `tokens.json`.
- **On a web page:** load `tokens.css` and write `var(--clay)`, `var(--space-4)` or `var(--radius-md)`. Set `data-theme="dark"` or `data-theme="light"` on the root element. Dark is the default.
- **Font, loaded:** Chiron GoRound TC from [Google Fonts](https://fonts.google.com/specimen/Chiron+GoRound+TC).
- **Font, your own copy:** load [`fonts/fonts.css`](fonts/fonts.css), 2.6 MB. It holds 5,411 common characters. Rarer ones appear in the device's own font, so take the full version from Google Fonts if you need them.

The example has been checked by calculation and with a simulated browser. Blur, scrolling and touch haven't been tried on real devices yet.

## License

lichen 2.1.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typeface is not part of it: Chiron GoRound TC is separate work under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
