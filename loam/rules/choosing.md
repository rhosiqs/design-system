# Choosing

Things people pick or set. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Checkbox](#checkbox) · [Radio](#radio) · [Switch](#switch) · [Chip](#chip) · [Segments](#segments) · [Slider](#slider) · [Select](#select) · [Combo box](#combo-box)

## Checkbox

Any number from a list, or one yes. Nothing happens until the form is saved.

### Kinds, and when to use each

- **List:** None, some or all of up to about ten.
- **Alone:** One yes or no inside a form.
- **With a parent:** The parent shows a bar while only some are ticked, and ticks or clears them all.

### Parts and sizes

- A 20 box, 8 to the label, 12 between rows.
- A box of 20 with corners of 5, 8 to its label, 12 between rows. *(Own choice)*
- The label stands at the right, and pressing it ticks the box. *(Carbon)*
- One under the other, never in several columns to read across. *(Carbon)*
- The ticked box takes the picked color, and the tick is the second sign. *(Own choice)*

### States

- **Rest**
- **Hover:** Fill in the box.
- **Ticked**
- **Some:** Parents only.
- **Focus**
- **Off**

### How it behaves

- Labels say what is true when ticked: “Send me the count”, never “Don’t send”. *(Own choice)*
- An error for the whole list stands under its title, not beside one box. *(Own choice)*
- If it takes effect at once, use a switch. *(Carbon, Fluent)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. The edge and the tick are enough.
- **Motion:** The tick draws itself in 150 ms. Clearing is instant.
- **Keyboard:** Tab goes from box to box. Space ticks and clears. *(Carbon)*
- **Touch:** The label belongs to the area, 44 high.

### Do and don’t

- **Do:** “What was done?” with “Chilled”, “Sealed”, “Dried”. The list has a title and any number can be ticked.
- **Don’t:** “Counted in?” with “Grams” and “Count” as checkboxes. Only one can be true. Use radios.

## Radio

Exactly one from two to five, with every answer in view.

### Kinds, and when to use each

- **List:** The usual one, one under the other.
- **With a line of help:** When the names alone don’t tell the difference.

### Parts and sizes

- A 20 circle, 8 to the label, 12 between rows.
- The same sizes as a checkbox, but round, so the shape says “one only”. *(Own choice)*
- The list has a title that asks the question. *(Carbon)*
- “None” is an answer of its own when it is allowed. *(Carbon)*
- More than five: a select. *(Carbon, Fluent)*

### States

- **Rest**
- **Hover**
- **Picked**
- **Focus**
- **Off**

### How it behaves

- One is picked from the start when it is the most likely answer, and that one comes first. *(Fluent. Carbon picks none)*
- Nothing is picked when a guess could do harm, such as consent or money. *(Own choice)*
- Pressing the label picks it. A picked one can’t be cleared by pressing again. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, like a checkbox.
- **Motion:** The ring thickens in 100 ms.
- **Keyboard:** One stop for Tab. Up and down arrows move and pick. *(Carbon)*
- **Touch:** The label belongs to the area, 44 high.

### Do and don’t

- **Do:** “Counted in?” with “Grams” and “Count”. Short, all built the same way.
- **Don’t:** “Grams”, “Count”, “Packets”, “Trays”, “Boxes”, “Pallets” as six radios. Six is a list to open. Use a select.

## Switch

Turns one thing on or off, at once. If it waits for Save, use a checkbox.

### Kinds, and when to use each

- **In a row:** The label at the left, the switch at the far end.
- **With a line of help:** When the label can’t say what it changes.

### Parts and sizes

- 42 by 26 with a 20 knob.
- 42 by 26 with a round knob of 20. The only pill shape in the system. *(Own choice)*
- On is the picked color with the knob at the right, off is gray with the knob at the left: place and color. *(Own choice)*
- The label is the thing itself: “Weekly count”, not “Turn on the weekly count”. *(Carbon, Fluent)*
- Pressing the label or the row works too. *(Fluent)*

### States

- **Off**
- **On**
- **Focus**
- **Can’t change:** Say why in the row.

### How it behaves

- Works at once. If saving fails, it goes back and a message says so. *(Carbon for at once, the rest is our own)*
- Never for something that can’t be undone, such as deleting. *(Fluent)*

### Depth, motion, keyboard and touch

- **Depth:** The track is set in, the knob is raised and slides in it.
- **Motion:** The knob glides in 200 ms and gets 4 px longer while held. The color follows.
- **Keyboard:** Enter or Space turns it. *(Carbon)*
- **Touch:** The whole row reacts.

### Do and don’t

- **Do:** “Weekly count”. A thing that can be on or off.
- **Don’t:** “Turn off mails?”. Is it on when it is off? Name the thing instead.

## Chip

A filter that can be combined with others. Pressed again, it lets go.

### Kinds, and when to use each

- **Filter:** Two to seven filters that people switch often.
- **In force:** Shows a filter that was set elsewhere. The cross takes it away.
- **With more:** Seven in view, then a button that opens the rest.

### Parts and sizes

- 30 high, 12 at each side, 8 between.
- 30 high, corners 8, 12 at each side, 8 between. *(Own choice)*
- A picked chip fills with the picked color, gets a tick and bold text. *(Own choice, with Atlassian’s second sign)*
- One or two words, under 20 characters, never cut off. *(Carbon for the length, Fluent for not cutting)*
- Chips wrap to the next line. *(Carbon)*

### States

- **Rest**
- **Hover**
- **Picked**
- **Focus**
- **Off:** Leave it out instead.

### How it behaves

- The list below changes at once, and its count is read aloud. *(Own choice)*
- After removing one, focus goes to the next chip. *(Own choice)*
- A chip never opens a page. *(Fluent)*

### Depth, motion, keyboard and touch

- **Depth:** Flat at rest, raised once it is picked.
- **Motion:** The tick opens up from no width in 150 ms, so its neighbors move aside smoothly.
- **Keyboard:** Enter or Space. Delete removes a removable one.
- **Touch:** 44 high to the finger, although drawn at 30.

### Do and don’t

- **Do:** “In store”, “Low stock”, “On loan”. Any mix makes sense.
- **Don’t:** “Table” and “Chart” as chips. Only one view at a time. Use segments.

## Segments

Two to five ways to see the same thing. One is always picked.

### Kinds, and when to use each

- **Words:** The usual one.
- **Signs:** In a tight toolbar, each with a name on hover.

### Parts and sizes

- A 34 track with 28 segments and 3 around them.
- A track of 34 with segments of 28, and 3 between them and the edge. *(Own choice)*
- Segments share the space equally when they can. One or two words each. *(Carbon)*
- All words or all signs, never both in one row. *(Carbon)*
- Stands above what it changes, at the right or the left end. *(Carbon: above the content)*

### States

- **Rest**
- **Picked:** Fill and bold.
- **Focus**
- **Off**

### How it behaves

- Changes the view at once. *(Carbon)*
- Remembers the last view on this device. *(Own choice)*
- Too narrow for one line: it becomes a select. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** The track is set in, the picked part is raised.
- **Motion:** The fill glides to the new segment in 220 ms, while the view changes at once.
- **Keyboard:** One stop for Tab. Left and right arrows move and pick. *(Carbon)*
- **Touch:** Pressing works, and so does sliding along the row.

### Do and don’t

- **Do:** “Week”, “Month”, “Year”. The same counts, over another time.
- **Don’t:** “Lots”, “People”, “Settings”. Three different pages. Use tabs or navigation.

## Slider

A rough amount, where seeing the range helps more than the exact figure.

### Kinds, and when to use each

- **One value:** With a field beside it for the exact number.
- **From and to:** Two knobs that can meet but not cross.

### Parts and sizes

- A line 4 thick, a 20 knob, 16 to the number field.
- A line 4 thick, a knob of 20, and a number field 48 wide or more. *(Carbon: a field beside it. The sizes are our own)*
- The ends of the range are written when the label doesn’t say them. *(Carbon)*
- Good for about 10 to 200 steps. Not for 1 to 3, not for thousands, not for dates. *(Carbon warns against very small and very large ranges)*
- At least 200 long, so each step can be reached. *(Own choice)*

### States

- **Rest**
- **Hover:** A halo of 6.
- **Focus:** The shared ring.
- **Off**

### How it behaves

- Dragging, or pressing the line, moves the knob. The number follows while it moves. *(Own choice)*
- A number outside the range is brought back to the nearest end, and the help line says so. *(Own choice)*
- Slow work waits until the knob is let go. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** The line is set in, the knob is raised.
- **Motion:** The knob follows the finger without delay. It grows a halo of 6 in 100 ms.
- **Keyboard:** Arrows move one step, Page Up and Page Down ten, Home and End go to the ends. *(Carbon for the arrows)*
- **Touch:** The knob is 20, its area 44. The line can be pressed too.

### Do and don’t

- **Do:** “Moisture” as a slider, with a number field beside it. Rough by hand, exact by typing.
- **Don’t:** “Year” as a slider. Nobody can hit 1987 with a knob. Use a number field.

## Select

One from a closed list of six or more. The list stays hidden until it is asked for.

### Kinds, and when to use each

- **One:** The usual one.
- **Several:** Each line has a checkbox, and the list stays open.
- **On phones:** The device’s own picker, always.

### Parts and sizes

- A box 36 high, the list 4 below.
- The box is the text field’s, with an arrow of 16 at the end. *(Own choice)*
- The list is as wide as the box or wider, with rows of 36, or 44 on touch. *(Carbon: never narrower)*
- From the seventh row on, the list scrolls, and half a row shows that there is more. *(Carbon)*
- Sorted the way people look: by use, by size or by alphabet, never at random. *(Own choice)*

### States

- **Rest**
- **Focus**
- **Nothing yet:** Empty, no “Please select”
- **Error**
- **Off**

### How it behaves

- Picking closes it and shows the choice. Escape closes and changes nothing. *(Carbon)*
- With several, it stays open until Escape or a press outside. *(Carbon)*
- Opens upward when there is no room below. *(Carbon)*
- Two to five answers: radios. Very many: a combo box. *(Carbon, Fluent)*
- The label stays above the box, never inside it. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The box is flat with an edge. The list is floating, on dense glass.
- **Motion:** Opens like a menu, 200 ms. The arrow turns.
- **Keyboard:** Space, Enter or an arrow opens. Letters jump. Enter picks, Escape leaves it as it was. *(Fluent, Carbon)*
- **Touch:** On phones the device’s own picker.

### Do and don’t

- **Do:** “Shelf” above the box, “Shelf B” in it. Label above, choice inside.
- **Don’t:** “Chilled?” as a select that holds only Yes and No. A yes or no hidden behind a press. Use a checkbox.

## Combo box

A long list with a field on top. Typing makes the list shorter.

### Kinds, and when to use each

- **One:** From about fifteen choices, such as species or countries.
- **Several:** Each choice becomes a chip in the box.
- **With new ones:** Only where people may add to the list.

### Parts and sizes

- The field on top, matches below with the matching letters in bold.
- The same box, arrow and list as a select. *(Own choice)*
- The letters that match are bold. *(Own choice)*
- Finds the letters anywhere in the word, not only at its start. *(Own choice)*
- Up to six and a half rows in view. *(Carbon)*

### States

- **Empty**
- **Typing:** The list follows.
- **Picked**
- **No match:** Says so, and keeps the text.

### How it behaves

- What was typed never vanishes by itself. *(Own choice)*
- Leaving with half a word: takes the only match, otherwise shows an error. *(Own choice)*
- When the list comes over the network, a spinner takes the arrow’s place after a second. *(Fluent for the second)*

### Depth, motion, keyboard and touch

- **Depth:** The box is flat with an edge. The list is floating, on dense glass.
- **Motion:** The list opens in 200 ms. Its rows change at once while typing.
- **Keyboard:** The down arrow enters the list, Enter takes the marked row, Escape closes. *(Carbon)*
- **Touch:** The list stays above the keyboard.

### Do and don’t

- **Do:** “Species” as a combo box. Two hundred species, three letters to find one.
- **Don’t:** “Size” as a combo box, for small, medium and large. Three sizes don’t need a search. Use radios.
