<div align="center">

<h1>loam</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/loam-v1.1.1/loam"><img src="https://img.shields.io/badge/version-v1.1.1-2680c2" alt="Version 1.1.1"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="A seed store page in loam, shown in Light and Dark: a glass bar and a glass menu over a drawn field, a card with a line chart, a list with one row picked, and buttons"></p>

</div>

One calm look for everyday pages. loam is a general-purpose interface system, light or dark, for sites, apps, dashboards and tools. Petrol is for the one thing to do, honey for what is picked, clay for how many. Light comes from above, glass lies over the page, and small movements show what happened.

It is a set of rules, colors and sizes. The rules say how 58 elements look and behave, and never how to build them, so any tool or framework will do.

## What is here

| part | what it is |
| --- | --- |
| [`rules/`](rules/README.md) | The rules: basics, depth and glass, page layout, and 58 elements in 8 groups |
| [`tokens.json`](tokens.json) | Every color, size, shadow, glass and time, in Light and Dark |
| [`tokens.css`](tokens.css) | The same as CSS variables |
| [`example/`](example) | One page that shows all of it, most of it ready to try |
| [`fonts/`](fonts) | The two typefaces, with their licenses |

## The example, with and without fonts

The page in `example/` is only an example: one way to build loam, with HTML, CSS and a little script. Nothing in the rules depends on it. Download a file and open it in a browser.

| file | size | take it when |
| --- | --- | --- |
| [`loam.html`](example/loam.html) | 4.4 MB | You want it to look right without a connection. The fonts are inside. |
| [`loam-no-fonts.html`](example/loam-no-fonts.html) | 0.8 MB | You want a small file. It has no fonts in it and loads them from Google Fonts. |

## Principles

- **One thing to do.** Each group of buttons has one main action, in petrol. The rest are quiet.
- **Each color has one job.** Petrol is the main action, honey is what is picked, clay is how many and what kind. Green, amber and red only mean saved, careful and failed.
- **Never by color alone.** What is picked is also bold, with a tick or a bar. A state has a sign with its own shape, and a word.
- **Height means something.** What can be pressed stands out, what holds something is set in, what opens floats. Six levels, each with its job.
- **Glass only for controls.** Bars and menus let the page shine through. Text that is read for long never stands on glass. A blurred band behind the top bar hides what passes around it.
- **Drawn low, easy to touch.** Buttons are 32px high and fields 36px, and all of them react to 44px.
- **Everything can be read.** No text is smaller than 15px, and all of it has a contrast of at least 4.5:1.

## Color

| token | light | dark | job |
| --- | --- | --- | --- |
| `ground` | #EFF0F4 | #121315 | Behind everything |
| `surface` | #FDFDFE | #1C1C1F | Cards, fields, tables |
| `float` | #FDFDFE | #26272B | Menus, dialogs, panels |
| `sunken` | #E0E2E8 | #303136 | Neutral buttons, idle chips, tracks |
| `text` | #1A1B21 | #E8E9ED | Text and icons |
| `text-secondary` | #484A51 | #BCBDC3 | Help lines and facts, at weight 500 |
| `action` | #035A67 | #5EC3CE | The one main button, under `on-action` |
| `link` | #035A67 | #76CED8 | Links, text buttons, progress bars, the focus ring |
| `picked` | #F1C759 | #F0C967 | Small things that are picked, under `on-picked` |
| `picked-tint` | #F7E4A9 | #4C3C14 | Rows and places that are picked |
| `mark` | #A57710 | #E1B856 | Ticks, switches, steps that are done, the bar under a tab |
| `tag` | #E8BFA8 | #6F4939 | Counts and tags, never pressable |
| `saved` | #1B7730 | #7ADE8B | A small sign, with a word |
| `careful` | #BF6506 | #F5AC69 | A small sign, with a word |
| `failed` | #B51F1C | #F58F84 | Error text and its icon |
| `delete` | #B51F1C | #C3352D | The delete button |

All colors, with the contrast of each: [Basics](rules/basics.md#colors).

## Type

Google Sans Flex with round ends, and Chiron GoRound TC for Chinese. Weights 400, 500 and 600.

| style | size / line | weight | use |
| --- | --- | --- | --- |
| Page title | 34 / 42 | 600 | The title of a page, 28 / 36 on phones |
| Part title | 26 / 34 | 600 | A large part of a page |
| Small part title | 19 / 26 | 600 | Cards, dialogs, small parts |
| Body | 16 / 26 | 400 | Text to read |
| Label | 15 / 20 | 600 | Buttons, labels, what is picked |
| Help | 15 / 22 | 500 | Help lines and facts, in `text-secondary` |

## Using it

- **With any tool:** read [the rules](rules/README.md) and take the values from `tokens.json`.
- **On a web page:** load `tokens.css` and write `var(--action)`, `var(--space-16)` or `var(--radius-card)`. It follows the device's Light or Dark. To choose one, set `data-theme="light"` or `data-theme="dark"` on the root element.
- **Fonts, loaded:** from Google Fonts, as [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) with its `ROND` axis at 100, and Chiron GoRound TC.
- **Fonts, your own copy:** load [`fonts/fonts.css`](fonts/fonts.css), 2.7 MB in all. The Chinese one holds 5,411 common characters. Rarer ones appear in the device's own font, so take the full version from Google Fonts if you need them.

The example has been checked by calculation and with a simulated browser. Blur, dragging, scrolling and touch haven't been tried on real devices yet.

## Where the ideas come from

loam leans on six public guidelines: Apple Human Interface Guidelines, Google Material Design 3, Microsoft Fluent 2, IBM Carbon, Atlassian Design System and Ant Design. Only ideas were taken. No text, icon, picture or color value of theirs is here, and none of them made or endorses loam. [How the six became one](rules/the-blend.md) shows what came from where.

## License

loam 1.1.1 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typefaces are not part of it: Google Sans Flex and Chiron GoRound TC are separate work under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
