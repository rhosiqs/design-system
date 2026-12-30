# Actions

Things people press to do something. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Button](#button) · [Icon button](#icon-button) · [Button group](#button-group) · [Menu button](#menu-button) · [Link](#link) · [Toolbar](#toolbar)

## Button

Starts something the moment it is pressed. If it only takes people somewhere, use a link.

### Kinds, and when to use each

- **Main:** The step most people came for. One in a group, and never for deleting.
- **Neutral:** Every other action. When in doubt, this one.
- **Text:** The least important, or many side by side in rows and tables.
- **Delete:** Removes something for good. Sits apart from the main button.

### Parts and sizes

- 32 high inside a 44 touch area, 13 at each side, an 18 icon and 6 before the label.
- 32 high and as wide as its words need, never stretched to fill a row. *(Apple: set the preferred one apart by style, not size)*
- Small, 28 high with 10 at the sides, for tables and tight bars. *(Atlassian: a compact size for tight places)*
- The icon is optional and comes before the label. Corners 9, or 8 when small. 8 between buttons. *(Own choice)*
- The area that reacts to a finger stays 44 high. *(Apple: 44 by 44)*

### States

- **Rest**
- **Hover:** 8% of the label’s color over the fill, from Material.
- **Pressed:** 12%.
- **Focus:** A 2 px ring, 2 px away.
- **Working:** Says what it is doing.
- **Off:** Rare, see below.

### How it behaves

- Acts when the finger or the mouse button lifts. Sliding off first cancels it. *(Own choice)*
- While working, the label changes, a second press does nothing, and the button keeps its place. *(Apple: a sign of activity and a new label. Ant Design: no double sending)*
- Keep it on and say what is missing after the press. Only switch it off when the reason is written beside it. *(Atlassian: avoid switching buttons off. Fluent allows it with a reason)*
- On a page or in a form, the main button comes first, at the left. In a dialog it is last, at the right. *(Carbon, Atlassian)*
- Labels start with a verb, one to three words, no full stop: “Add lot”, not “OK”. *(Apple, Fluent, Carbon, Atlassian)*

### Depth, motion, keyboard and touch

- **Depth:** Raised. A light top edge and a short shadow, no border. Held: set in. Text buttons and off ones are flat.
- **Motion:** Shrinks to 97% and sinks in while it is held, in 100 ms, and comes back up when let go. Color changes in 100 ms.
- **Keyboard:** Tab reaches it. Enter or Space presses it. *(Fluent points to the same pattern)*
- **Touch:** 44 high to the finger. Sliding off before letting go cancels.

### Do and don’t

- **Do:** A main “Save changes”, a neutral “Preview”, a text “Discard”. One main button, and the rest step back in order.
- **Don’t:** “Save changes”, “Preview” and “Discard”, all three filled. Three main buttons leave nobody a first choice.

## Icon button

A sign alone, for actions people know at sight. If the sign needs a second look, use a button with words.

### Kinds, and when to use each

- **Quiet fill:** Alone on a page, such as search or close.
- **No fill:** Repeated in rows, cards and toolbars.
- **Main:** Only on a narrow screen, where the words don’t fit.
- **On and off:** Stays picked until it is pressed again.

### Parts and sizes

- 32 by 32 inside a 44 touch area, an 18 icon, and its name 6 above it.
- A square of 32 with an 18 px sign in the middle, or 28 with a 16 px sign in rows. *(Atlassian: always square. The sizes are our own)*
- Every icon button has a name, shown on hover and on focus, and read aloud. *(Atlassian, Carbon)*
- The name says what is acted on: “Rename lot”, not “Edit”. *(Atlassian)*
- 4 between neighbors without a fill, 8 between filled ones. *(Own choice)*

### States

- **Rest**
- **Hover:** Name appears after half a second.
- **Pressed**
- **Focus:** Name appears at once.
- **On:** The picked color.
- **Off:** Avoid it.

### How it behaves

- Works like a button: acts on release, Enter or Space presses it. *(Own choice, as for Button)*
- One sign means one thing across the whole product. *(Atlassian)*
- Delete never stands alone as a sign, except in a row where the name of the thing is beside it. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Raised with a fill, flat without one. Held: set in.
- **Motion:** The same 97% as a button. Its name fades in over 100 ms.
- **Keyboard:** Tab, then Enter or Space. The name shows with the focus.
- **Touch:** 44 by 44. A finger can’t hover, so the name is only read aloud, and the sign must be clear.

### Do and don’t

- **Do:** A magnifier, a plus, a cross. Three signs almost everyone reads the same way.
- **Don’t:** A box, three bars, two sliders, all without words. Nobody can guess these. Give them words.

## Button group

Actions that belong to the same thing, side by side, most important first.

### Kinds, and when to use each

- **In a line:** The usual one. Up to three, then a menu.
- **Stacked:** On phones, when a line would break. Here, and only here, the buttons are equally wide.
- **Apart:** Delete keeps its distance, at the other end.

### Parts and sizes

- 32 high, 8 between buttons, 24 before a group of another kind.
- 8 between buttons, 24 before the next group. *(Own choice)*
- All buttons in a group have the same height. *(Own choice)*
- One main button at most. The rest are neutral or text. *(Carbon, Ant Design)*
- A group keeps to one line. What doesn’t fit goes under More. *(Fluent: a toolbar never wraps)*

### How it behaves

- On a page the group starts at the left edge of what it belongs to. In a dialog it ends at the right. *(Carbon, Atlassian)*
- While one button is working, the others that would clash with it do nothing. *(Own choice)*
- Icons go on all the buttons of a group or on none, except a lone More. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Each button is raised for itself. The group has no ground of its own.
- **Motion:** Each button moves for itself, the group never does.
- **Keyboard:** Tab goes from button to button.
- **Touch:** 8 between buttons, so 44 px areas never overlap sideways.

### Do and don’t

- **Do:** “Add lot”, “Export”, and More. Two choices and the rest under More.
- **Don’t:** Add, Export, Print, Share, Copy in a row. Five equal buttons are a list, not a group.

## Menu button

A button that opens a list of related actions. The arrow says that a list will come.

### Kinds, and when to use each

- **Menu:** All actions are equally likely.
- **Split:** One action is far more common. It runs at once, the arrow opens the rest.
- **More:** For a row or a card with more than two actions.

### Parts and sizes

- 32 high, the list 4 below it, between 160 and 288 wide.
- The arrow is 16, after the label, 6 away. It turns up while the list is open. *(Own choice)*
- The list opens 4 below, lined up with the button’s start, and flips up when there is no room. *(Carbon: the menu flips. The gap is our own)*
- 160 to 288 wide, and never narrower than the button. *(Carbon)*
- The label names what the list has in common. The items don’t repeat it: Export, then Table, Chart. *(Carbon)*

### States

- **Closed**
- **Hover**
- **Open:** Stays pressed.
- **Focus**

### How it behaves

- Opens on press, never on hover. *(Own choice)*
- The two halves of a split button are two stops for the Tab key. *(Own choice)*
- Fewer than three actions: show the buttons instead. *(Carbon: icon buttons for rows with few actions)*

### Depth, motion, keyboard and touch

- **Depth:** The button is raised, and set in while its list is open. The list is floating, on dense glass.
- **Motion:** The list grows from the button’s corner, 97 to 100%, in 200 ms, and fades in 150 when it closes. The arrow turns.
- **Keyboard:** Enter, Space or the down arrow opens. Escape closes and returns the focus.
- **Touch:** One press opens. Pressing outside closes.

### Do and don’t

- **Do:** “Add lot” as a button, “Export” as a menu. The main button stays a plain one beside it.
- **Don’t:** A menu called “Actions”. “Actions” says nothing about the list.

## Link

Goes somewhere: another page, a place on this one, a file. If something changes when it is pressed, use a button.

### Kinds, and when to use each

- **In text:** Always underlined, so it is found without color.
- **On its own:** Under a list or in a card. The underline comes on hover.
- **File:** Says the kind and the size.
- **Leaves the site:** With the sign, and only a new window when work would be lost.

### Parts and sizes

- Underlined inside text, plain with an arrow when alone.
- In text it has the size of the words around it, in the link color, underlined. *(Carbon, Atlassian)*
- Alone it is 15 px and semibold, without the underline. *(Carbon: standalone links have none)*
- The line keeps 44 px to touch when links stand in a list. *(Apple)*
- The words say where it goes and make sense when read alone. *(Carbon, Atlassian)*

### States

- **Rest**
- **Hover:** A thicker underline.
- **Focus:** The shared ring.
- **Visited:** No other color, except in long lists of reading.

### How it behaves

- Opens in the same window, so Back works. *(Carbon, Atlassian)*
- A link is never switched off. If a place can’t be opened, leave plain text and say why. *(Own choice)*
- Two links with the same words go to the same place. *(Atlassian: each link has its own words)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. Always part of the text.
- **Motion:** The underline appears at once.
- **Keyboard:** Tab reaches it, Enter opens it. *(Carbon)*
- **Touch:** In lists the whole row reacts, 44 high.

### Do and don’t

- **Do:** “Read **how to store barley**.” The words alone tell where it goes.
- **Don’t:** “To read about storing, click **here**.” “Here” means nothing in a list of links.

## Toolbar

Actions for the thing right below it: a table, a text, a drawing.

### Kinds, and when to use each

- **Fixed:** Always there, above what it works on.
- **For picked things:** Takes the bar’s place as soon as something is picked, and says how many.

### Parts and sizes

- 44 high, buttons 32, 8 on each side of a dividing line.
- 44 high, with 32 px buttons without fills, 6 from the edge. *(Own choice)*
- Groups stand 8 on each side of a thin line. Most used first. *(Fluent: divide groups with a line or space)*
- Up to five actions in view, the rest under More with their words. *(Carbon)*
- Delete sits last, after a line. *(Fluent)*

### States

- **Rest**
- **Hover:** With its name.
- **On:** For things like bold.
- **Focus**

### How it behaves

- One line, always. On a narrow screen the last actions move under More one by one. *(Fluent)*
- The search and filters of a table stand at the left, the main button at the right end. *(Own choice)*
- While things are picked, the actions of single rows rest. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The bar is raised, its buttons are flat until they are picked.
- **Motion:** The bar for picked things fades over the fixed one in 150 ms. Nothing below it moves.
- **Keyboard:** One stop for Tab. Left and right arrows go from action to action.
- **Touch:** Buttons keep 44 to the finger. The last ones go under More.

### Do and don’t

- **Do:** Buttons without a fill. Quiet buttons, so the content stays the loudest.
- **Don’t:** “Rename”, “Duplicate”, “Move”, all filled. Filled buttons turn the bar into a wall.
