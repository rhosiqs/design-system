# Showing content

Things that hold what people came for. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Card](#card) · [List row](#list-row) · [Table](#table) · [Icon](#icon)

## Card

Groups one subject on a `surface` ground.

### Parts and sizes

- `radius-lg` and `space-4` inside. No border and no shadow: the ground does the work. A [shadow](optional-parts.md#shadow) is optional.
- **Title:** in `title`, and a note right below it in `secondary` and `text-secondary`. Both optional.
- **At the side:** a [status pill](telling-what-happened.md#status-pill) or an [icon button](actions.md#icon-button), at the top right, at least 12 from the title.
- **Content:** in `body`, 12 below the title.
- **Actions:** a row of [buttons](actions.md#button), 16 below the content, starting at the left.

### How it behaves

- A card that is itself a link or a button can take the optional [lift](optional-parts.md#shadow).

### Do and don't

- **Do:** one subject, one card.
- **Don't:** a card inside a card. Use space or a divider of 1 in `line`.

## List row

One item in a list, with an optional detail line and value.

### Kinds, and when to use each

- **To press:** opens or picks the item. It reacts to the pointer and the keyboard.
- **To read:** plain text, with no hover.

### Parts and sizes

- At least 44 tall, or 68 with a detail line. 9 above and below, 20 at the sides, 12 between the parts, `radius-md`.
- **Title** in `body`, and the **detail** below it in `secondary` and `text-secondary`.
- **Value** at the right, weight 600, on one line.
- An **icon** of 20 can stand at either end.
- No fill, and no dividers between rows.

### States

- **Hover:** `raised`, only on rows that can be pressed.
- **Selected:** `clay` fill, the title at weight 600, and all text and icons in `on-clay`.
- **Focus:** the shared ring.
- **Unavailable:** all text and icons in `disabled`. The detail line can say why: “Unavailable offline”.

### Keyboard and touch

- **Keyboard:** Tab goes from row to row, Enter or Space presses one.
- **Touch:** the whole row.

### Do and don't

- **Do:** “Field notes”, “Edited 2 hours ago”, “24”.
- **Don't:** a hover on a row that does nothing.

## Table

Compares values across items.

### Parts and sizes

- **Caption:** on top at the left, in `secondary` and `text-secondary`.
- **Headers:** in `label` and `text-secondary`, lined up at their lower edge.
- **Cells:** in `body`, 10 above and below and 12 at the sides, with a line of 1 in `line` above each row.
- **Numbers:** right-aligned with their header, weight 600, on one line. All digits have the same width, so they line up without a mono font. Keep the same number of decimals down a column.

### States

- **Selected row:** `clay` fill, `on-clay`, weight 600, across the whole row.

### How it behaves

- A wide table scrolls sideways inside its own box. The page itself never does.
- Caption and headers are tied to their cells, so a screen reader names them.

### Do and don't

- **Do:** 1,117.10 above 904.38.
- **Don't:** 1,117.1 above 904.38.

## Icon

Line icons drawn for this system on a grid of 24: stroke 1.75, round ends and joins, no fill.

![The icons of lichen with their names, on Dark and on Light](icons.png)

The files are in [`icons/`](../icons), one SVG each. They are part of lichen and under its MIT License. `list` belongs to the phone's button of the [scroll spy](optional-parts.md#scroll-spy), and `sidebar` to the sign of the [sidebar](finding-the-way.md#sidebar).

### Parts and sizes

- Drawn at 20 beside text and in buttons, 18 inside a status pill or a checkbox, 22 in a banner.
- The three dots of `more` are drawn with a stroke of 3.
- For an icon that isn't here, draw it to the same grid and stroke. The mark of another service is never drawn.
- **Other services:** a link to one, such as GitHub, carries that service's own mark. Take it from the service's official file and don't redraw or change it. It only takes the text color, where the service allows that, and the size of the icons beside it. Never use a stand-in, such as a branch for GitHub. If the official mark isn't at hand, write the name in words.

### How it behaves

- An icon takes the color of the text beside it.
- When no word stands beside it, it needs a name for screen readers. When one does, it is left out of what is read aloud.

### Do and don't

- **Do:** a check beside “Saved”.
- **Don't:** emoji, filled icons, or icons from another set beside these. Only the marks of other services are an exception.
