# Holding it together

What the page is held together with. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Page layout](#page-layout) · [Section header](#section-header) · [Divider](#divider) · [Skip link](#skip-link)

## Page layout

Margins and columns, and where they fold when the window gets narrow.

### Kinds, and when to use each

- **Wide, from 1100:** The side list has its own place at the left. Up to 12 columns.
- **Middle, 560 to 1100:** The side list goes behind a button. 8 columns.
- **Narrow, under 560:** One thing after the other, 4 columns.

### Parts and sizes

- 48 of margin, a side list of 232, 64 between list and content, 16 between things.
- Margins: 16, 24 from 560 wide, 32 from 1100, 48 from 1440. *(Own choice)*
- The page uses the window up to 1680, and the bar at the top is as wide as the page. Text to read is at most 640. *(Atlassian for the text: 60 to 80 letters a line)*
- The side list is 220 to 248 wide. Between it and the content: 48, 64 from 1280, 80 from 1600. *(Own choice)*
- At least 44 clear between the top bar and the first line of text, also after a jump. The side list starts level with that line. *(Own choice)*
- 16 between columns and cards, 32 inside a large card, 40 between its parts, 72 between parts of a page. *(Own choice)*
- Every distance is one of these: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 72, 80. *(Fluent, Carbon)*

### How it behaves

- Narrower: first things move under each other, then the side navigation goes behind its sign. *(Fluent: move, resize, show or hide)*
- The order when things are stacked is the order they are read in. *(Own choice)*
- Nothing is missing on phones. It may take one more press. *(Own choice)*
- Only one thing scrolls: the page. A table may scroll sideways inside its card. *(Own choice)*
- Parts of the page have names, so people can jump between them when it is read aloud. *(Own choice)*
- Everything works at twice the text size, down to 320 px. *(Own choice, with Carbon’s smallest width)*

### Depth, motion, keyboard and touch

- **Depth:** The ground is flat, cards are raised, bars are lifted. Three heights on a page at rest, no more.
- **Motion:** Columns fold at once when the window changes.
- **Keyboard:** Tab follows the order on the page.
- **Touch:** Margins of 16 keep content off the edge.

### Do and don’t

- **Do:** Three cards of one width, 16 apart. Equal gaps, one clear left edge.
- **Don’t:** Three cards, each starting somewhere else. Edges that don’t line up look like a mistake.

## Section header

The title of a page or a part, with one line of help and its actions.

### Kinds, and when to use each

- **For a page:** Once, at the top. May have a breadcrumb above it.
- **For a part:** Above a table, a list or a group of cards.

### Parts and sizes

- Title, one line, actions at the end, 16 above the content.
- 32 above, 16 to the content below. *(Own choice)*
- The actions stand at the end, on the line of the title. *(Atlassian: title, then actions)*
- The line of help is optional, 15 px in the second color. *(Own choice)*
- On phones the actions go under the title. *(Own choice)*

### How it behaves

- Long titles wrap. They aren’t cut. *(Atlassian)*
- One page title on a page, none in dialogs or panels. *(Atlassian)*
- Says what is here in one to four words, in sentence case. *(Atlassian)*
- One main action at most. More than two: a More button. *(Own choice)*
- A count can stand in the help line, not in the title. *(Own choice)*
- The title has the right rank when read aloud. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, its buttons are raised.
- **Motion:** Nothing moves.
- **Keyboard:** Its actions come after the title.
- **Touch:** Actions go under the title.

### Do and don’t

- **Do:** “Seed lots”, “128 in store, counted on Friday”, “Add lot”, “Export”. What it is, how much, what to do.

### Seed lots

- **Don’t:** “Welcome to your seed lots overview”. “Seed lots” says the same.

### Welcome to your seed lots overview

## Divider

A thin line, only where space alone doesn’t tell two things apart.

### Kinds, and when to use each

- **Whole:** From edge to edge, between unlike things.
- **Set in:** Starts where the text starts, between like things.
- **With a word:** One or two words, such as “or”.

### Parts and sizes

- 1 px thick, 12 above and below.
- 1 px in the line color, at least 12 above and below. *(Fluent)*
- Stands 8 on each side of it in a toolbar. *(Own choice)*
- Above a title, never under it. *(Fluent)*
- Straight and solid, never dashed or in color. *(Own choice)*

### How it behaves

- Try more space first. If the parts are clear, leave the line out. *(Atlassian and Fluent put space first)*
- Skipped when read aloud, because it says nothing. *(Fluent)*
- None at the top or the bottom of a card. *(Own choice)*
- It can’t be dragged. If parts can be resized, it gets a handle. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. A line and a shadow never mark the same edge.
- **Motion:** Nothing moves.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Not pressable.

### Do and don’t

- **Do:** “Shelf A”, a line, “Shelf B”. One line between two things.
- **Don’t:** “Shelf A” and “Shelf B”, with lines around and between them. Lines around everything are a cage.

## Skip link

Takes keyboard users past the bars, straight to the content.

### Kinds, and when to use each

- **Shown:** Only while it has the focus. Otherwise nobody sees it.

### Parts and sizes

- Over the start of the top bar.
- Looks like the main button, 12 from the top left corner, over the bar. *(Own choice)*
- The words are “Skip to content”. *(Carbon: “Skip to main content”)*
- On pages with a long side list, a second one leads to it. *(Own choice)*

### How it behaves

- Enter moves the focus itself to the content, not only the view. *(Own choice)*
- Goes away as soon as the focus moves on. *(Own choice)*
- Never left out because “nobody uses it”. The people who do can’t see that it is missing elsewhere. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Floating, over the top bar.
- **Motion:** Slides down 100 ms when it gets the focus.
- **Keyboard:** The first Tab on the page shows it, Enter uses it. *(Carbon)*
- **Touch:** Never seen on a touch screen without a keyboard.

### Do and don’t

- **Do:** “Skip to content” as the first stop for Tab. One press past everything that repeats.
- **Don’t:** No skip link: a dozen Tabs on every page.
