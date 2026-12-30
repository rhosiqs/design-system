# Choosing and typing in

Things that hold a choice, a value or a text. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Value chip](#value-chip) · [Segmented control](#segmented-control) · [Tabs](#tabs) · [Toggle](#toggle) · [Checkbox](#checkbox) · [Radio group](#radio-group) · [Slider](#slider) · [Select](#select) · [Text field](#text-field)

**Which one**

| the choice | use |
| --- | --- |
| One of two to four short words | [Segmented control](#segmented-control) |
| One of two to six that need reading | [Radio group](#radio-group) |
| One of a long list | [Select](#select) |
| Any number of them, or agreeing to one thing | [Checkbox](#checkbox) |
| One setting, on or off, at once | [Toggle](#toggle) |
| Another view of the same thing | [Tabs](#tabs) |
| A value, by feel | [Slider](#slider) |
| An exact number or any text | [Text field](#text-field) |

## Value chip

A named value that can be selected, for a row of settings or measurements.

### Parts and sizes

- The name in `label` and `text-secondary`, and the value right below it in `value`.
- 59 tall and at least 88 wide, with 6 above and below and 12 at the sides.
- `surface` fill, `radius-md`, no border. `space-2` between chips in a row.

### States

- **Hover:** `raised`.
- **Selected:** `clay` fill, all text in `on-clay`, the name at weight 600. The width stays the same.
- **Focus:** the shared ring.
- **Unavailable:** name and value in `disabled`. With no value to show, write an en dash.

### Keyboard and touch

- **Keyboard:** Tab goes from chip to chip, Enter or Space presses one. Whether it is selected is read aloud.
- **Touch:** the whole chip.

### Do and don't

- **Do:** “Height 24.6”, “Leaves 18”, “Temp 31°” in one row, one of them selected.
- **Don't:** an empty chip where a value is missing. Keep the name and write “–”.

## Segmented control

Switches between two to four short options that are all visible.

### Parts and sizes

- A track of 40 in `raised`, with a corner of 14 and 4 inside its edge. 4 between segments.
- Each segment is 32 tall with 14 at each side and `radius-md`. The label is in `label`.
- The control as a whole has a name that is read aloud.

### States

- **Hover:** `line`.
- **Selected:** `clay` fill, `on-clay`, weight 600. The width stays the same.
- **Focus:** the shared ring, on the segment.
- **Unavailable:** one segment can be `disabled` while the others work.

### How it behaves

- Exactly one is selected, from the start.
- What it controls changes at once.

### Keyboard and touch

- **Keyboard:** Tab enters the control once, on the selected segment. The arrow keys move the selection, go round from the last to the first, and skip what is unavailable. Home and End go to the two ends.
- **Touch:** each segment reacts to 44.

### Do and don't

- **Do:** “Day”, “Week”, “Month”.
- **Don't:** more than four options, or long names. Use a [select](#select) or a [radio group](#radio-group).
- **Don't:** use it to change what a page shows. That is for [tabs](#tabs).

## Tabs

Moves between views of the same thing.

### Parts and sizes

- Each tab is 36 tall with 14 at each side and `radius-md`. There is no track, no underline and no line below.
- The label is in `label` and `text-secondary`. `space-2` between tabs, also between rows of them.
- The view starts `space-4` below the tabs, in `body`.
- The set of tabs has a name that is read aloud.

### States

- **Hover:** `raised`.
- **Selected:** `clay` fill, `on-clay`, weight 600. The width stays the same.
- **Focus:** the shared ring, on the tab.
- **Unavailable:** the label in `disabled`.

### How it behaves

- One tab is always selected, and its view shows at once.
- Tabs wrap on narrow screens. Past five, use a list.

### Keyboard and touch

- **Keyboard:** Tab enters the set once, on the selected tab, and then goes on into the view. The arrow keys select the next tab, go round at the ends and skip what is unavailable. Home and End go to the two ends.
- **Touch:** each tab reacts to 44.

### Do and don't

- **Do:** “Overview”, “Activity”, “Settings” of one project.
- **Don't:** tabs that lead to things that don't belong together.

## Toggle

Turns one setting on or off, at once, with no Save.

### Parts and sizes

- The name at the left in `body`, the track at the right. The row is as wide as what it stands in, and 44 tall.
- The track is 44 by 24 and fully round. The thumb is 16, and stands 4 inside the edge.
- Where the name is already written elsewhere, the track can stand alone. The name is then still read aloud.

### States

- **On:** `yellow` track, thumb on the right in `on-yellow`.
- **Off:** `line` track, thumb on the left in `text-secondary`. So the state never depends on color alone.
- **Focus:** the shared ring, around the row.
- **Unavailable:** `raised` track, thumb and name in `disabled`. The thumb keeps its side.

### How it behaves

- It takes effect the moment it is pressed. If the change only applies after Save, use a [checkbox](#checkbox).
- The thumb slides over in 160 ms, and not at all when the device asks for less motion.

### Keyboard and touch

- **Keyboard:** Tab reaches it, Enter or Space turns it. On or off is read aloud.
- **Touch:** the whole row.

### Do and don't

- **Do:** “Sync automatically”.
- **Don't:** a setting that waits for Save.

## Checkbox

Picks any number of items, or agrees to one thing.

### Parts and sizes

- A box of 22 with `radius-sm`, and the label in `body` 12 to its right. Each row is at least 44 tall.
- The empty box is `surface` with an edge of 1.5 in `outline`, because a box with no edge can't be seen. That edge is for form controls and never for buttons.
- When the label takes several lines, the box stays beside the first one.

### States

- **Checked:** the box is `yellow`, with a check of 18 in `on-yellow`.
- **Focus:** the shared ring, around the box.
- **Unavailable:** the box is `raised` with a `line` edge, and the label and any check are `disabled`.

### Keyboard and touch

- **Keyboard:** Tab reaches each one, Space checks it.
- **Touch:** box and label both react, and the box takes 44 by 44.

### Do and don't

- **Do:** “Include notes”, “Include attachments”.
- **Don't:** one checkbox for a setting that takes effect at once. That is a [toggle](#toggle).

## Radio group

Picks one option when all of them should be visible.

### Parts and sizes

- The name of the group on top in `label` and `text-secondary`, 4 above the first option.
- Each option is a round of 22 and a label in `body`, spaced like a [checkbox](#checkbox). Each row is at least 44 tall.
- The empty round has the same 1.5 edge in `outline`.

### States

- **Picked:** the round is `yellow`, with a dot of 10 in `on-yellow`.
- **Focus:** the shared ring, around the round.
- **Unavailable:** as for a checkbox, for one option or all.

### Keyboard and touch

- **Keyboard:** Tab enters the group once. The arrow keys move the choice.
- **Touch:** round and label both react, and the round takes 44 by 44.

### Do and don't

- **Do:** two to six options that need reading.
- **Don't:** two to four single words. A [segmented control](#segmented-control) is smaller. For a long list, use a [select](#select).

## Slider

Sets a value where the feel matters more than the exact number.

### Parts and sizes

- The name at the left in `label` and `text-secondary`, and the value at the right in `value`. The value is always shown, with its unit.
- Below them a bar of 44 that reacts all over. In its middle runs a track of 6 in `line`, filled in `yellow-mark` up to the thumb.
- The thumb is a round of 24 in `text`. It never sticks out past the ends of the track.
- When the range crosses zero, the fill starts at zero, and a small tick of 2 by 16 in `text-secondary` marks it.

### States

- **Focus:** the shared ring, around the thumb.
- **Unavailable:** name, value, fill and thumb in `disabled`.

### How it behaves

- The value changes while the thumb moves. Negative numbers have a real minus sign: −4.
- A double-click returns to the starting value.
- If people type exact numbers, add a [text field](#text-field) beside it.

### Keyboard and touch

- **Keyboard:** Tab reaches it, the arrow keys move it by one step. The value is read aloud with its unit.
- **Touch:** pressing anywhere on the bar moves the thumb there.

### Do and don't

- **Do:** opacity, offset, speed.
- **Don't:** a slider alone where people know the exact number they want.

## Select

Picks one option from a long list, with the device's own menu.

### Parts and sizes

- Built like a [text field](#text-field): name above, hint or error below, the same edge and the same height.
- A down arrow of 20 stands 12 from the right end. The text keeps 44 clear there.

### States

- The same as a text field. When it is unavailable, the arrow is `disabled` too.

### How it behaves

- The list is the device's own, so it works the way people know it on that device.
- For five options or fewer, show them all with a [radio group](#radio-group) or a [segmented control](#segmented-control).

### Keyboard and touch

- **Keyboard:** the device's own: the arrow keys choose, typing jumps to a name.
- **Touch:** drawn 44 tall on a touch screen.

### Do and don't

- **Do:** a region out of twenty.
- **Don't:** a menu that hides three options.

## Text field

Takes typed text, on one line or several.

### Parts and sizes

- The name above in `label` and `text-secondary`, always visible, never only a placeholder. 6 between name, field and hint.
- The field is 40 tall, with 12 at the sides, `radius-md` and an edge of 1 in `outline`, at 3:1. Fields have an edge because they are not buttons.
- `surface` fill, and text in `body`. A placeholder is `text-secondary`.
- For several lines the field starts at 92, and people can drag it taller, never wider.
- A hint stands below, in `label` and `text-secondary`.

### States

- **Focus:** the shared ring.
- **Error:** the edge turns `red-mark` and 2 thick, without moving the text. The message replaces the hint, in `red-mark`, after an alert icon of 20.
- **Unavailable:** `raised` fill, `line` edge, text in `disabled`.

### How it behaves

- An error says how to fix it (“Enter 0 or more.”), not only that it is wrong.

### Keyboard and touch

- **Keyboard:** Tab reaches it. The hint or the error is read aloud with the name.
- **Touch:** drawn 44 tall on a touch screen, because a field can't react beyond its own edge.

### Do and don't

- **Do:** “Project name”, with the hint “Shown to everyone you share with.”
- **Don't:** a field whose name disappears once people type.
