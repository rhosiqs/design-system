# Optional parts

These are off until you ask for them. A page without them looks and works as lichen always does. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Shadow](#shadow) · [Floating header](#floating-header) · [Scroll spy](#scroll-spy)

- Use the shadow on every card of a page or on none.
- One floating header and one scroll spy a page, at most.
- With the header, a jump to a section stops 80 below the top edge, so that the title doesn't land under the capsule. The scroll spy keeps the same distance.

## Shadow

A soft shadow under cards, for pages where the ground alone doesn't separate them.

### Kinds, and when to use each

- **Shadow:** `shadow-low` under every card of a page.
- **Lift:** the same, for a card that is itself a link or a button. It rises 3 under the pointer and its shadow turns `shadow-lift`, in 180 ms.

### How it behaves

- In Dark a shadow hardly shows on a near-black ground, so most of the effect there is the light along the top edge.
- The shadow is decoration: it never says that something is selected or can be pressed.
- While a card is lifted, the strip it left below still belongs to it, so it doesn't flicker at its lower edge.
- With less motion the shadow still changes on hover, but nothing moves.
- A finger can't hover, so on a touch screen nothing lifts.

### Do and don't

- **Do:** every card on the page, or none.
- **Don't:** a lift on a card that can't be pressed.

## Floating header

A slim glass capsule that stays at the top while the page scrolls under it. Use it in place of a plain header, not with one.

### Kinds, and when to use each

- **Glass:** the fill is `glass`. It is made for lichen's own colors.
- **Strong:** the fill is `glass-strong`, for pages where photos or near-black blocks pass behind it.

### Parts and sizes

- The capsule is 44 tall and fully round, 6 from the top edge of the window, with 6 inside and 14 before the name.
- It is as wide as the page's content, 1280 unless you say otherwise, and keeps 3% of the width clear at each side, between 12 and 48.
- **Glass:** what passes behind it is blurred by 16 and made half as colorful again. It carries `shadow-low`.
- **The name** at the left, 16 on 25 at weight 600.
- **Links** at the right, 32 tall with 12 at the sides, `radius-md`, in `label`, 4 apart.
- **Actions** at the far right: buttons or icon buttons, 8 apart.
- **The band.** A blurred band runs behind the capsule across the full width, 66 tall and fading out at its lower edge, so text can't be read above or beside the capsule. Very large, heavy type still leaves a faint gray smudge.

### States

- **Hover on a link:** 9% of `text` over the glass.
- **Current page:** `clay` fill, `on-clay`, weight 600.
- **Focus:** the shared ring.

### How it behaves

- Text on it is `text`, never `text-secondary`.
- In Light the capsule is only 30% white. Text on it stays at 4.5:1 or more over every lichen color, `clay` included. Over a photo or a near-black block it can fall to 2:1, so take the strong kind there. Dark holds 5:1 even over white.
- Only the capsule takes clicks. The band lets them through.
- With less transparency, or where nothing can be blurred, the capsule is solid `surface` and the band is `ground`.

### Phones

- When the header is 600 wide or less, the capsule is 50 tall and the band 72.
- The links scroll sideways if they don't fit. Three short links is a good limit.
- Decide which parts a phone can do without, and leave them out there.
- When a phone needs more places than that, the [sidebar](finding-the-way.md#sidebar) takes all of them and the header keeps none. Its sign then comes before the name, 10 from the edge of the capsule.

### Keyboard and touch

- **Keyboard:** Tab goes through name, links and actions. The current page is read aloud as such.
- **Touch:** links react to 44.

### Do and don't

- **Do:** a name, three links and a search button.
- **Don't:** a second header below it.

## Scroll spy

A list of a page's sections that marks the one being read. It is drawn in one of two ways from the same list.

### Kinds, and when to use each

- **Line:** a straight rail beside the text. Takes any number of sections, and second-level ones are indented.
- **Arc:** a big shallow arc that turns as the page scrolls. The section being read sits at its rightmost point, on a yellow stretch, and what has passed is a thicker line. Best with 4 to 20 sections and labels of one to three words, because a long label is cut with an ellipsis.

### Where it stands

- In a column of its own beside the content, 220 wide or more for the line and 260 or more for the arc.
- It stays in view while the content scrolls, as far below the top edge as a jump to a section stops.

### Parts and sizes: the line

- Its title in `label` and `text-secondary`, 8 above the list.
- Each link is 36 tall, in `label` and `text-secondary`, with a bar of 3 in `line` at its left and 10 between bar and text. The bars join up into one rail.
- Second-level links stand 16 further in.
- A list taller than the window scrolls by itself, and keeps the current section in view.

### Parts and sizes: the arc

- 560 tall at most, and never taller than the window. You can choose another height.
- The arc is part of a circle whose radius is two and a half times its height, and at least 900. It has a `surface` fill that fades out toward the left, and everything fades out at the top and at the bottom.
- Sections stand 56 apart on it, however long they are. So it shows order and place, not length or time. Three small ticks in `outline` stand between two sections, and a longer one where a section begins.
- **Line:** 3 in `line` for what is ahead, 4 in `text-secondary` for what has passed, 6 in `yellow-mark` for the section being read.
- **Dots:** 16 across for a section and 12 for a second-level one. The current one is 22 across, `surface` with an edge of 5 in `yellow-mark`.
- **Labels** stand 18 outside the arc and lean with it. The current one stands level. Each is 36 tall with 14 at the sides and `radius-md`.

### States

- **Hover:** on the line the text turns `text`, on the arc the label gets a `raised` fill.
- **Current section:** a `clay` mark at weight 600 on the rail, a `clay` fill on the arc and in the phone's list. It is read aloud as the current place.
- **Focus:** the shared ring. On the line it lies inside the link.

### How it behaves

- **What counts as being read:** the last section whose top has passed a line a quarter of the way down the window. At the start and the end of a page that line moves, so that short first and last sections get their turn too.
- **After a press,** the page glides to that section, and the section stays marked until the next scroll, even if the page ends before it reaches the top.
- The arc follows the page a moment behind, and never jumps back when the scrolling changes direction.
- With less motion, the page and the arc jump to their place and don't glide.
- Without any script it is still a plain list of links.

### Phones

- Below 768 either kind becomes one button at the lower right corner, 16 from the edges, that names the current section and opens the list. There is no arc on a phone: beside a column of text there is no room for it.
- The button is 44 tall and at most 280 wide, fully round, `surface` with `shadow-float`, with a list icon before the name.
- A page can decide otherwise: the button on a wide window, or the list on a narrow one that has room for it.
- The list opens 8 above it, at most 320 wide and 60% of the window tall, on `surface` with `radius-lg` and `shadow-float`. Its rows are in `body`.
- It closes when a section is chosen, with Escape, and with a press outside.

### Keyboard and touch

- **Keyboard:** every section is a link. On the arc, Tab turns it to the focused one. After Enter the focus moves to that section. Escape closes the phone's list and returns to its button.
- **Touch:** links are 44 tall on a touch screen.

### Do and don't

- **Do:** a long article with the line, a history in ten steps with the arc.
- **Don't:** both kinds on one page.
