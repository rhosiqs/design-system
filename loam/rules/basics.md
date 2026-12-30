# Basics

What every element is made of. The values are in [`tokens.json`](../tokens.json), and as CSS variables in [`tokens.css`](../tokens.css). All sizes are px.

## Colors

Three hues with one job each: petrol for the main action, honey for what is picked, clay for how many and what kind. Everything else is a quiet gray with a little blue in it.

| name | Light | Dark | contrast | job |
| --- | --- | --- | --- | --- |
| `ground` | #EFF0F4 | #121315 | 15.1 · 15.3 | Behind everything. |
| `surface` | #FDFDFE | #1C1C1F | 16.9 · 14.0 | Cards, fields, tables. |
| `surface-lifted` | #FDFDFE | #212225 |  | A pressable card under the pointer. |
| `float` | #FDFDFE | #26272B | 16.9 · 12.3 | Menus, dialogs, panels. In Dark it is lighter than the surface. |
| `sunken` | #E0E2E8 | #303136 | 13.3 · 10.7 | Neutral buttons, idle chips, tracks, code. |
| `sunken-on-float` | #E0E2E8 | #3F4146 | 13.3 · 8.4 | The same neutral button when it stands on float. |
| `line` | #D1D3DA | #38393D |  | Dividers and gridlines. |
| `outline` | #7B7D83 | #7F8085 | 4.0 · 4.3 | The edge of fields, checkboxes and radios, a switch that is off, a sheet’s handle, the ring around today and the open points of the arc, and nothing else. |
| `text` | #1A1B21 | #E8E9ED | 16.9 · 14.0 | Text and icons, also on tag and picked-tint. |
| `text-secondary` | #484A51 | #BCBDC3 | 8.7 · 9.1 | Help lines and facts beside the main one, at weight 500. |
| `disabled` | #707176 | #88898D | 4.8 · 4.9 | Controls that can’t be used now. |
| `action` | #035A67 | #5EC3CE | 7.9 · 8.7 | The one main button of a group. |
| `on-action` | #FFFFFF | #0A191A |  | Text on action. |
| `link` | #035A67 | #76CED8 | 7.8 · 9.4 | Links, text buttons, progress bars and the focus ring. |
| `picked` | #F1C759 | #F0C967 | 10.7 · 11.2 | Small things that are picked: a chip, a segment, a day. |
| `on-picked` | #1A1B21 | #16181F |  | Text on picked. |
| `picked-tint` | #F7E4A9 | #4C3C14 | 13.6 · 8.8 | Wide things that are picked: a row, a menu line, a place. |
| `mark` | #A57710 | #E1B856 | 4.0 · 9.4 | Ticks, switches, steps that are done, the bar under a tab. |
| `on-mark` | #FFFFFF | #16181F |  | A sign on mark, saved or careful. |
| `tag` | #E8BFA8 | #6F4939 | 10.2 · 6.4 | How many, and what kind. Never pressable. |
| `saved` | #1B7730 | #7ADE8B | 5.6 · 10.7 | A small sign for what is saved, always with a word. |
| `careful` | #BF6506 | #F5AC69 | 4.1 · 9.3 | A small sign for what needs care, always with a word. |
| `failed` | #B51F1C | #F58F84 | 6.5 · 7.4 | Error text and its icon. |
| `delete` | #B51F1C | #C3352D | 6.6 · 5.4 | The delete button, and the small sign for what failed. |
| `on-delete` | #FFFFFF | #FFFFFF |  | Text on delete. |
| `series-1` | #388698 | #65B2C4 | 4.1 · 7.1 | First line or bar of a chart. |
| `series-2` | #815C0A | #C69F41 | 6.0 · 6.8 | Second line or bar. |
| `series-3` | #8B306A | #AA678E | 7.6 · 4.1 | Third, and the last. |
| `scrim` | rgba(0,0,0,.34) | rgba(0,0,0,.34) |  | Laid over the page behind a dialog, which is also blurred by 3. |
| `veil` | rgba(26,27,33,.08) | rgba(232,233,237,.08) |  | Laid over a glass or clear control under the pointer. |

The contrast column gives Light, then Dark. For a fill it is the text or sign that stands on it, for a text or a line it is that color on `surface`. Text needs 4.5, a sign or a line that carries meaning needs 3.

- `action` fills one button in a group, and never the delete button.
- `picked` and `action` are never the same color, so nobody takes a picked thing for a button to press.
- `picked` is for small things. A wide thing takes `picked-tint`, with a bar in `mark` along its full height and bold text.
- `tag` is never on anything that can be pressed.
- `saved`, `careful` and `failed` mean only that. They show as a small solid sign with its own shape and a word, on a gray ground, never as a large field of color.
- `series-1` to `series-3` are for charts, in that order. The names of the lines are always written out, and each line has its own shape of point.
- Color is never the only sign of anything.

**Hover and press.** The color of the label is laid over the fill, 8% under the pointer and 12% while held. The results are ready as `action-hover`, `action-pressed` and so on.

## Type

Google Sans Flex with round ends (its `ROND` axis at 100), and Chiron GoRound TC for Chinese. Three weights: 400, 500 and 600.

| style | size and line | weight | use |
| --- | --- | --- | --- |
| page title | 34 on 42 | 600 | The title of a page. 28 on 36 on phones. |
| part title | 26 on 34 | 600 | The title of a large part. |
| small part title | 19 on 26 | 600 | Titles of small parts, cards and dialogs. |
| body | 16 on 26 | 400 | Text to read. |
| label | 15 on 20 | 600 | Buttons, labels, what is picked. |
| help | 15 on 22 | 500 | Help lines and facts, in text-secondary. |

- Nothing is smaller than 15, captions, chart labels and legal lines included. If it doesn’t fit, use fewer words.
- Figures have equal width, so they line up in columns and don’t jump when they change.
- Sentence case everywhere. No words in all capitals, no wide letter spacing.
- A text to read is at most 640 wide.

## Spacing and corners

- **Spacing:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 72, 80. Close things belong together, before any line is drawn.
- **Corners:** 9 for buttons, fields, rows, code; 8 for small buttons, chips; 7 for tags and counts; 5 for checkboxes; 14 for cards, tables, menus; 16 for dialogs, sheets, large panels.
- A shape inside another takes the outer corner minus the gap: 9 around a gap of 3 gives 6.
- Only switches, sliders, radios and pictures of people are fully round.

## Height and touch

| control | drawn | reacts to a finger |
| --- | --- | --- |
| Button, icon button | 32, small 28 | 44 |
| Chip | 30 | 44 |
| Segments | 34, with 28 inside | 44 |
| Field, select | 36 | 44 |
| Menu row | 36 | 44, drawn at 44 on touch screens |
| Table row | 40 | 44, drawn at 44 on touch screens |
| Tab | 40 | 44 |
| Top bar | 44 | 44 |

## Focus

A ring of 2 in `link`, 2 away from the control, following its corner. It shows for the keyboard only and is never taken away.

## Motion

| what | time | use |
| --- | --- | --- |
| state | 100ms | Hover, press, color. |
| close | 150ms | Closing, and small signs that appear. |
| open | 200ms | Opening a menu or a dialog. |
| glide | 220ms | A mark that moves to a new place. |
| sheet | 300ms | A sheet or a side panel, the longest one. |

Things arrive fast and slow down: `cubic-bezier(.2,.8,.2,1)`. Closing is quicker than opening. Content that people came to read never slides. When the device asks for less motion, everything changes at once.

## Icons

Lines on a grid of 24: 1.9 thick, round ends, no fill, in the color of the text beside them, drawn at 18, or 16 in tight rows. An icon without a word has a name that shows on hover and on focus and is read aloud. No emoji.

**Other services.** A link to another service, such as GitHub, carries that service’s own mark. Take it from the service’s official file and don’t redraw or change it. It only takes the text color, where the service allows that, and the size of the icons beside it. Never use a stand-in, such as a branch for GitHub. If the official mark isn’t at hand, write the name in words.

## Words

Short, literal, in sentence case. Buttons start with a verb: “Add lot”, “Keep it”. Errors say how to fix it: “Enter −30 to 10.” No exclamation marks.
