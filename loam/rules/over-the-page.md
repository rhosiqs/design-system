# Over the page

What opens over the page. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Dialog](#dialog) · [Side panel](#side-panel) · [Bottom sheet](#bottom-sheet) · [Menu](#menu) · [Popover](#popover) · [Tooltip](#tooltip)

## Dialog

Stops everything for one decision or one short task. Use it rarely.

### Kinds, and when to use each

- **Confirm:** Only before something that can’t be undone. If it can, do it and offer Undo.
- **Short task:** Up to three fields. Anything longer gets its own page.

### Parts and sizes

- 400 wide, 20 of padding, title, one short text, two buttons at the right, 8 apart.
- 400 wide to confirm, 520 for a task, never wider than the screen less 16 at each side. *(Ant Design: 416 and 520)*
- 20 of padding, corners 16. The page behind is dimmed. *(Material, Carbon: dim the page)*
- To confirm, the title is the question itself. For a task, it names the task. The text adds only what the person will lose or needs to know. *(Material, Fluent)*
- Two buttons at the right, 8 apart, the action last. Its label repeats the title’s verb. *(Material, Carbon, Atlassian)*
- On phones it comes up from the bottom edge at full width. *(Own choice)*

### How it behaves

- Opens only after something the person pressed, never by itself. *(Carbon)*
- Focus goes to the first field, or to the safe button when something would be deleted, and stays inside. *(Carbon and Fluent for staying inside, the safe button is our own)*
- Escape and the safe button close it. Pressing outside does not, so nothing typed is lost. *(Carbon. Ant Design and Fluent allow it)*
- Closing puts the focus back where it was. *(Atlassian, Fluent)*
- If the text is long, it scrolls between a fixed title and fixed buttons. *(Carbon, Fluent)*
- One at a time. A dialog never opens another. *(Atlassian, Fluent)*
- While it works, the button says so and the dialog stays. An error shows inside it. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** Over the page and solid, because it is read and decided on. The page behind is dimmed and out of focus.
- **Motion:** The page dims and goes out of focus in 200 ms while the dialog grows from 97%. Closing takes 150.
- **Keyboard:** Tab stays inside. Escape is the safe button.
- **Touch:** On phones it comes up from the bottom edge.

### Do and don’t

- **Do:** “Discard the draft?” with “Keep editing” and “Discard”. Each button makes sense without the text.

### Discard the draft?

- **Don’t:** “Are you sure?” with “No” and “Yes”. Nobody can tell what Yes will do.

### Are you sure?

## Side panel

Detail or a longer task beside the page it belongs to.

### Kinds, and when to use each

- **Beside:** The page moves over and stays usable. For looking through many things.
- **Over:** The page is dimmed. For one task, such as editing.

### Parts and sizes

- Full height, a fixed title and fixed buttons, 360 or 480 wide.
- 360 wide for detail, 480 for a form, the full height of the page. *(Own choice. Fluent has four widths)*
- The title and the buttons stay, the content between them scrolls. *(Fluent: the body scrolls)*
- Corners of 16 on the side that faces the page. *(Own choice)*
- Comes from the end side, the right in left-to-right languages. *(Own choice)*

### How it behaves

- Beside: the focus may go between page and panel. Over: it stays inside until closed. *(Fluent: over the page it blocks the page)*
- Escape and the cross close it, and the focus goes back. *(Fluent for the cross)*
- Asks before closing when something typed would be lost. *(Fluent)*
- One at a time, and at most two or three steps inside. *(Fluent)*
- Under 1100 px wide it always opens over the page, on phones as a bottom sheet. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Over the page and solid, because it holds text and forms.
- **Motion:** Slides in from its side over 250 ms, out in 180.
- **Keyboard:** Escape closes it. Over the page, Tab stays inside.
- **Touch:** The cross or a press beside it closes it.

### Do and don’t

- **Do:** The details of a lot beside the list of lots. Next to the list, so the next lot is one press away.
- **Don’t:** “Delete this lot?” in a panel. A yes or no is a dialog, not a panel.

## Bottom sheet

The phone’s side panel: comes up from the bottom edge, within reach of the thumb.

### Kinds, and when to use each

- **Half:** Detail and short choices. Pulls up to full.
- **Full:** Typing or a longer task. A button to leave and one to finish.
- **Menu:** Actions that would open as a menu on a computer.

### Parts and sizes

- Half or full height, with a handle to pull.
- Corners of 16 at the top, none at the screen’s edge. *(Own choice)*
- A handle of 36 by 4 when the height can change. *(Apple)*
- Rests at half or at full height, nowhere between. *(Apple)*
- Keeps clear of the phone’s own bar at the bottom. *(Own choice)*

### How it behaves

- With changes inside, pulling down asks first. *(Apple)*
- One at a time. A second one first closes the first. *(Apple)*
- While typing, it moves up with the keyboard. *(Own choice)*
- Finish never stands alone. Cancel or Back is beside it. *(Apple)*
- Pulling down, pressing the dimmed page or Cancel closes it. *(Apple for pulling)*

### Depth, motion, keyboard and touch

- **Depth:** Over the page, on dense glass. Solid when it holds a form.
- **Motion:** Comes up in 300 ms and slows down at the end. Under the finger it follows exactly, and settles at the nearest height when let go.
- **Keyboard:** Escape closes it. Enter on the handle changes its height. *(Apple for pulling)*
- **Touch:** Pull the handle or the title. A quick pull down closes.

### Do and don’t

- **Do:** The facts of one lot, over the lower part of the list. The list is still there behind it.
- **Don’t:** “Step 4 of 9” in a sheet. Nine steps need a page.

## Menu

A short list of actions or choices that opens from a button.

### Kinds, and when to use each

- **Actions:** Each one does something at once.
- **One choice:** The picked one has the tint and a tick.
- **Several:** What to show. Stays open while ticking.

### Parts and sizes

- Rows of 36, 6 around them.
- Rows of 36, 44 on touch, 6 around them, corners of 14 outside and 8 inside. *(Material: nested corners)*
- 160 to 288 wide. Long labels wrap. *(Carbon for the widths, Fluent for wrapping)*
- Most used first, delete last after a line. *(Fluent)*
- Signs for all rows of a group or for none. Keyboard shortcuts at the end. *(Own choice for signs, Fluent for shortcuts)*

### States

- **Rest**
- **Hover**
- **Picked**
- **Delete:** Red word and sign.
- **Off:** Stays in its place.

### How it behaves

- Closes after an action or a press outside. When the page scrolls, it stays with its button. *(Own choice)*
- An action that can’t be done now stays gray, so the menu keeps its shape. *(Own choice)*
- One level. A second one only when there is no other way. *(Fluent: avoid nesting)*
- Actions start with a verb, unless the button’s label is the verb. “…” follows when more questions come. *(Fluent for the verb)*
- Not for filling in a form. That is a select. *(Fluent)*

### Depth, motion, keyboard and touch

- **Depth:** Floating, on dense glass.
- **Motion:** Grows from the corner nearest its button, 97 to 100%, in 200 ms. Fades in 150.
- **Keyboard:** Arrows, Home and End move, letters jump, Enter does it, Escape closes.
- **Touch:** Rows of 44. On phones it can be a bottom sheet.

### Do and don’t

- **Do:** “Rename”, “Duplicate”, a line, “Delete”. Verbs, in groups, delete apart.
- **Don’t:** “Delete” at the top. Delete is the first thing under the finger.

## Popover

A little more about one thing, opened by pressing and gone when no longer needed.

### Kinds, and when to use each

- **To read:** What a word means, how a figure is made.
- **To set:** Two or three controls that belong to the button.

### Parts and sizes

- 16 of padding, 4 from its button.
- Up to 288 wide, 16 of padding, corners of 14. *(Carbon for the width)*
- 4 from the thing it explains, without an arrow. *(Own choice)*
- Never covers what it is about. *(Fluent)*
- Two or three short sentences at most. *(Fluent: keep it brief)*

### How it behaves

- Opens on press or Enter, never on hover. *(Carbon)*
- Stays until Escape, a press outside, or the same button again. *(Carbon)*
- The focus goes in when there is something to press, and comes back when it closes. *(Fluent: Escape closes)*
- Nothing that people must know to go on. That belongs on the page. *(Fluent, Carbon)*
- A popover never opens another. *(Fluent)*
- On phones it becomes a bottom sheet when it has controls. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Floating, on dense glass.
- **Motion:** Opens and closes like a menu.
- **Keyboard:** Enter opens it, Tab goes in, Escape closes and returns the focus.
- **Touch:** Pressing outside closes it.

### Do and don’t

- **Do:** “Sprouted”, with a sentence that explains it. A meaning, right where the question comes up.
- **Don’t:** “Your lot was deleted” in a popover. News doesn’t hide in a popover. Use a toast.

## Tooltip

The name of a sign, or the rest of a word that was cut. Never the only place for a fact.

### Kinds, and when to use each

- **Name of a sign:** For every icon button.
- **The whole word:** When the text had to be cut.

### Parts and sizes

- One line, 6 from the thing it names.
- Text color and ground swapped, so it stands out from cards and menus. *(Own choice)*
- One to four words, on one line when possible, at most 240 wide. *(Atlassian: short, never cut)*
- 6 above its thing, or below when there is no room. *(Own choice)*
- Words only: no links, no buttons, no pictures. *(Atlassian)*

### How it behaves

- Escape hides it. It stays while the pointer is on it. *(Own choice)*
- Never on something that is off, or that can’t be reached with the keyboard. *(Atlassian)*
- Touch screens have no hover, so a sign there must be clear, or have its word. *(Own choice)*
- Doesn’t repeat a word that is already in view. *(Atlassian)*

### Depth, motion, keyboard and touch

- **Depth:** Floating and solid, in the text color, with a small shadow.
- **Motion:** Waits 500 ms, then fades in over 100. The next one in a row comes at once.
- **Keyboard:** Comes with the focus, leaves with it or with Escape. *(Atlassian for hover and focus)*
- **Touch:** Not shown, because a finger can’t hover. Nothing depends on it.

### Do and don’t

- **Do:** “Rename lot” over a pen. Two words, and the sign is clear.
- **Don’t:** “Passwords need 12 letters” behind an “i”. People need this before they type. Put it under the field.
