# Typing in

Things people fill in. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Text field](#text-field) · [Text area](#text-area) · [Number field](#number-field) · [Search field](#search-field) · [Date and time](#date-and-time) · [File upload](#file-upload) · [Form](#form)

## Text field

Takes a short answer in the person’s own words. If the answers can be listed, offer the list instead.

### Kinds, and when to use each

- **One line:** Names, codes, addresses.
- **With a unit:** Figures. The unit stays in view and isn’t typed.
- **Search:** The sign says what it does. Clears with one press.
- **Several lines:** Starts at three lines and grows with the text.

### Parts and sizes

- Label above, 5 below it, a box 36 high with 11 of padding, 6 to the help line.
- The label stays above the box, always in view, in two or three words. *(Atlassian, Fluent, Carbon. Not Material’s label that moves)*
- One help line under the box, for the format or the limits. *(Atlassian, Fluent)*
- The box is 36 high with 16 px text and one thin edge of at least 3:1. *(Own choice, between Ant Design’s 32 and Carbon’s 40)*
- As wide as the answer is long, up to 480. Full width on phones. *(Apple, Carbon, Material)*
- Fields stand in one column, 20 apart. *(Apple: stacked. Material: at least 20)*

### States

- **Empty:** No sample text in the box.
- **Focus:** The same ring as a button.
- **Filled**
- **Error:** Edge, sign and words.
- **Read only:** Can be copied.
- **Off:** The label stays readable.

### How it behaves

- Checks when the person leaves the field, not while they type. The error goes the moment the entry is right. *(Atlassian, Carbon)*
- The error takes the place of the help line and says how to fix it, so nothing jumps. *(Material, Carbon)*
- A failed save keeps every entry and moves the focus to the first error. *(Own choice)*
- Mark whichever is rarer, “optional” or “required”, in words. *(Carbon)*
- Pressing the label opens the field. Tab follows the order on the page. Escape clears a search. *(Apple for the order, the rest is our own)*
- Phones show the keyboard that fits: figures, mail or web address. *(Apple)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, with an edge of 3:1, so it can’t be taken for a button.
- **Motion:** Nothing moves. The ring appears at once, and an error takes the place of the help line.
- **Keyboard:** Tab enters and leaves.
- **Touch:** The label belongs to the area. The keyboard fits the answer.

### Do and don’t

- **Do:** “Harvest date” above the box, “Year, month, day” below it. The label and the format stay while people type.
- **Don’t:** “Harvest date (YYYY-MM-DD)” as gray words in an empty box. Words inside the box vanish at the first letter.

## Text area

Several lines in the person’s own words. For one line, use a text field.

### Kinds, and when to use each

- **Plain:** Notes, comments, reasons.
- **With a count:** Only when there is a real limit.

### Parts and sizes

- Three lines in 84, count or help 6 below.
- Starts at 84, three lines, and has the text field’s label, edge and corners. *(Own choice)*
- Grows with the text up to twelve lines, then scrolls inside. *(Atlassian for growing, the limit is our own)*
- Up to 640 wide, so lines stay easy to read. *(Atlassian: 60 to 80 characters a line)*
- The label is a noun, and there is no sample text in the box. *(Atlassian)*

### States

- **Empty**
- **Focus**
- **Filled**
- **Error:** Nothing is cut off.

### How it behaves

- Enter makes a new line, never sends. Where a chat sends with Enter, the page says so. *(Own choice)*
- People can type past the limit. The count turns into an error and Save explains it. *(Own choice)*
- Pasted text loses its styling. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, with the text field’s edge.
- **Motion:** Grows line by line, without animation, so the text never jumps.
- **Keyboard:** Enter makes a line. Tab leaves.
- **Touch:** Scrolls with one finger once it is full.

### Do and don’t

- **Do:** “Notes” as a box of three lines. Room for three lines from the start.
- **Don’t:** “Notes” as a field of one line. A long answer squeezed into one line.

## Number field

A figure that people type, with buttons when small steps are common.

### Kinds, and when to use each

- **With steps:** Small whole numbers that change by one or two.
- **Without:** Large or measured figures. Only the unit is inside.

### Parts and sizes

- 36 high, two 32 step buttons at the end.
- The steps are two buttons side by side at the end, each 32 wide and 44 to touch. *(Apple for 44. Stacked arrows are too small for a finger)*
- As wide as the largest figure needs, at least 120 with steps. *(Own choice)*
- The help line gives the limits: “1 to 40”. *(Carbon)*
- Figures of equal width, with thousands apart: 3,250. *(Ant Design: figures of equal width)*

### States

- **Rest**
- **Focus**
- **At the limit:** Plus rests.
- **Error**

### How it behaves

- Starts with a sensible number, unless a guess could do harm. *(Carbon: always a default)*
- Scrolling the page never changes the number. *(Own choice)*
- Spaces and commas are fine while typing. It is tidied when the person leaves. *(Own choice)*
- Phone numbers and codes are text, not numbers. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, and so are its step buttons, because they belong to the field.
- **Motion:** Nothing moves. The figure changes at once.
- **Keyboard:** Up and down arrows, one step. Page Up and Page Down, ten. *(Carbon)*
- **Touch:** Holding a step button repeats it.

### Do and don’t

- **Do:** “Trays”, 12, with step buttons. From 12 to 13 in one press.
- **Don’t:** “Seeds”, 12480, with step buttons. Nobody steps to twelve thousand.

## Search field

Finds things by a few letters, in this list or across the whole site.

### Kinds, and when to use each

- **In a list:** Above the list. Results change while typing.
- **Across the site:** In the top bar. Up to eight suggestions, grouped by kind.
- **Folded:** On narrow screens a sign that opens the field over the bar.

### Parts and sizes

- 36 high, the magnifier at the start, a cross at the end once something is typed.
- A text field with the magnifier at its start. The cross comes with the first letter. *(Carbon)*
- The one field that may do without a label above, because the magnifier and its place say what it is. Its name is still read aloud. *(Atlassian)*
- A short hint may stand inside: “Species or lot number”. *(Carbon, Atlassian)*
- At least 200 wide. *(Own choice)*

### States

- **Rest**
- **Typing**
- **Filled:** With the cross.
- **Nothing found:** Offers to clear the filters.

### How it behaves

- Waits a quarter of a second after the last letter before it searches. *(Own choice)*
- The number of results is shown and read aloud. *(Own choice)*
- Small mistakes in spelling still find something. *(Own choice)*
- The words stay in the field after the search. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. In a glass bar its fill is a thin veil. Suggestions float on dense glass.
- **Motion:** The cross fades in with the first letter, 100 ms.
- **Keyboard:** Enter searches, Escape clears, a slash jumps in from anywhere on the page. *(Carbon for Enter and Escape)*
- **Touch:** The keyboard’s own key says Search.

### Do and don’t

- **Do:** “barley” typed, the matches right below. One field, and the results right below.
- **Don’t:** A Search button beside a list that filters itself. The list already follows the typing. The button does nothing.

## Date and time

A day, a span of days or an hour. Typing always works, the calendar only helps.

### Kinds, and when to use each

- **A day:** Typed when it is known, such as a birthday. Picked when the weekday matters.
- **A span:** First the start, then the end. The days between take the tint.
- **An hour:** Typed, or from a list in steps of 30 minutes.

### Parts and sizes

- Each day is a square of 32.
- Each day is a square of 32, or 44 on touch. The box is a text field with a calendar button. *(Carbon: a field with a calendar)*
- The help line shows the order: year, month, day. *(Carbon)*
- The picked day fills. Today has a ring. *(Own choice)*
- The week starts where the person’s country starts it. *(Own choice)*

### States

- **Rest**
- **Focus**
- **Error:** Says which part is wrong.
- **With limits:** Days outside are gray.

### How it behaves

- A span closes after the last day. A single day closes at once. *(Carbon)*
- Dates are written with the month’s name where they are only read: 14 Dec 2026. *(Own choice)*
- A time says its time zone when people are in several. *(Carbon)*
- A birthday or an old year is typed, with no calendar. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The box is flat. The calendar is floating, on dense glass, and the picked day is raised.
- **Motion:** The calendar opens like a menu. A new month replaces the old one at once.
- **Keyboard:** Arrows by day and week, Page Up and Page Down by month, Enter picks, Escape closes. *(Carbon for arrows, Enter and Escape)*
- **Touch:** Days grow to 44, or the device’s own picker opens.

### Do and don’t

- **Do:** “Sown on” as one box, with a calendar button at its end. Typed in two seconds, or picked.
- **Don’t:** Day, month and year as three selects. Three lists for one date.

## File upload

Brings files in, by dropping or by browsing. Each file gets its own row.

### Kinds, and when to use each

- **Button:** One or two files, in a form.
- **Drop area:** When adding files is the point of the page. It is a button too.

### Parts and sizes

- 8 apart.
- The area is a filled one, without a dashed edge, at least 72 high. *(Own choice)*
- What is allowed stands there before anyone picks: kinds, size, how many. *(Carbon)*
- One row for each file: name, size, how it is going, a cross to remove it. *(Carbon)*
- Long names lose their middle, never the ending. *(Own choice)*

### States

- **Rest**
- **Files over it:** The tint of picked.
- **Sending:** How far, for each file.
- **Done**
- **Failed:** Says why, in the row.

### How it behaves

- Sending starts at once. The form can be filled in meanwhile. *(Own choice)*
- One bad file doesn’t stop the good ones. *(Own choice)*
- Removing asks nothing, because the file is still on the device. *(Own choice)*
- After removing, focus goes to the next row. *(Own choice)*
- Many files get a page, not a dialog. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The area is flat. Each file row is raised like a card.
- **Motion:** The area takes the tint in 100 ms when files are over it. Bars fill as files go.
- **Keyboard:** Enter or Space opens the device’s file window. *(Carbon)*
- **Touch:** Opens photos and files. There is no dropping.

### Do and don’t

- **Do:** “scan.png, 24 MB. Over 10 MB. Send a smaller one.” Each file tells its own story.
- **Don’t:** “Upload failed. Error 413.” Which file, and what now?

## Form

Puts fields in the order people think, and helps them to the end.

### Kinds, and when to use each

- **Short:** Up to about seven fields, on one page.
- **In parts:** More fields, in groups with titles. Very long ones go in steps.

### Parts and sizes

- 20 between fields, 16 under a title, 24 above the buttons.
- One column, 20 between fields, 40 between parts, 24 above the buttons. *(Atlassian: one column. Carbon: 16 to 32 between)*
- Fields are as wide as their answers. The form is at most 480 wide. *(Own choice)*
- Whichever is rarer is marked in words: “(optional)” or “(required)”. *(Carbon)*
- The buttons are at the start, main one first. *(Carbon, Atlassian)*

### How it behaves

- Asks only for what is needed now. *(Atlassian)*
- Save is always on. Pressed too early, it shows what is missing and goes to the first error. *(Atlassian: never switch Save off)*
- Two errors or more: a message above the form lists them, each a link to its field. *(Own choice)*
- Nothing typed is ever lost, not by an error, not by going back. *(Own choice)*
- There is no Reset button. *(Atlassian)*
- Leaving with changes asks once: keep editing, or discard. *(Own choice)*
- After saving, the page says so and shows the new thing. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. A form stands on the page or on one raised card, never on glass.
- **Motion:** The list of errors appears at once and pushes the form down once.
- **Keyboard:** Enter in a one-line field sends. Tab follows the order on the page.
- **Touch:** The page scrolls so that the field stays above the keyboard.

### Do and don’t

- **Do:** One column of fields. Straight down, one question at a time.
- **Don’t:** Fields in two columns. Two columns: across or down first?
