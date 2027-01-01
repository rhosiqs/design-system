# Page layout

Margins, columns and distances, and where they fold. All sizes are px. The short form of these rules is in [Page layout](holding-it-together.md#page-layout), among the elements.

## The page

| window | margin at each side | side list | between list and content | columns |
| --- | --- | --- | --- | --- |
| under 560 | 16 | behind a button | | 4 |
| from 560 | 24 | behind a button | | 8 |
| from 1100 | 32 | 220 | 48 | 12 |
| from 1280 | 32 | 232 | 64 | 12 |
| from 1440 | 48 | 232 | 64 | 12 |
| from 1600 | 48 | 248 | 80 | 12 |

- The page uses the whole window, up to 1680 without its margins. Wider windows get empty space at both sides, equally.
- The bar at the top is as wide as the page, and its edges line up with the content below.
- A text to read is at most 640 wide, a form 480. Tables, charts and pictures take the full width.

## The top

- The top bar is 44 high and floats 8 from the top edge. Its controls are 32 high, with 6 clear above and below.
- A blurred band of 72 lies behind the bar, as wide as the window. See [The band behind the top bar](depth-and-glass.md#the-band-behind-the-top-bar).
- At least 44 stay clear between the bar and the first line of text, also after a jump to a title. So a jump stops 96 below the top edge: 8, the bar, 44.
- The side list starts level with that first line.
- Whatever else stays in view under the bar stops at the same height: its text and its controls, such as a row of buttons or the titles of a table, start 96 below the top edge or lower. There the bar’s shadow has all but faded out.

## Between things

| distance | between |
| --- | --- |
| 4 | Signs without a fill, tabs, a button and its list |
| 8 | Buttons, chips, segments and what belongs to them |
| 12 | Checkbox rows, the parts of a tight card |
| 16 | Cards and columns, inside a card |
| 20 | Fields, inside a dialog |
| 24 | Groups of buttons, above the buttons of a form |
| 32 | Inside a large card |
| 40 | The parts of a large card or a long form |
| 48, 64, 80 | A side list and its content |
| 72 | The parts of a page |

Every distance is one of these steps. Where two could fit, take the smaller one inside a thing and the larger one between things.

## Narrower

1. Columns move under each other.
2. The side list goes behind a button at the lower edge, and side navigation behind its sign in the top bar.
3. Tables scroll sideways inside their card. The page itself never does.

- The order when things are stacked is the order they are read in.
- Nothing is missing on phones. It may take one more press.
- Everything works at twice the text size, down to 320.

## Three heights

The ground is flat, cards are raised, bars are lifted. A page at rest has no more than these three. See [Depth and glass](depth-and-glass.md).
