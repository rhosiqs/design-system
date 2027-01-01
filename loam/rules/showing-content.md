# Showing content

Ways to show what there is. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Text styles](#text-styles) · [Card](#card) · [List](#list) · [Table](#table) · [Tree](#tree) · [Accordion](#accordion) · [Tag and count](#tag-and-count) · [Avatar](#avatar) · [Key figure](#key-figure) · [Chart](#chart) · [Image and figure](#image-and-figure) · [Code block](#code-block)

## Text styles

Six sizes and three weights for everything that is read.

### Kinds, and when to use each

- **Titles:** Page 34, part 26, small part 19, label 16. All 600.
- **Reading:** 16 on 26, 400.
- **Quote:** A line at the start, no large quotation marks.
- **List:** 6 between short points, 10 between long ones.

### Parts and sizes

- Nothing is smaller than 15 px. On phones the page title is 28 on 36. *(Own choice. Atlassian: at least 16 for long text)*
- Sizes never skip: under a page title comes a part title. *(Own choice)*
- Lines of 60 to 80 letters, or 30 to 40 Chinese characters. *(Atlassian for the letters, half of that for Chinese is our own)*
- 32 above a title, 8 below it, 16 between paragraphs. *(Own choice)*

### How it behaves

- One page title on a page. *(Atlassian: one page header)*
- Sentence case. No words in capitals, no thin weights, no slanted Chinese. *(Apple against thin weights, the rest is our own)*
- Bold marks a word to find, never a whole paragraph. *(Atlassian: bold sparingly)*
- Text starts at the left edge. Centered only for one or two lines in an empty state. *(Own choice)*
- Figures in columns have equal width. *(Ant Design)*
- Everything still fits when people double the size. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. Text has no shadow, and text to read never stands on glass.
- **Motion:** Nothing moves.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Double tapping and pinching always work.

### Do and don’t

- **Do:** A title of 19 at 600 over text of 16 at 400. Two sizes and two weights do it.

- **Don’t:** A title smaller and paler than the text below it. The title is quieter than its text.

## Card

One thing with what belongs to it, set apart from the page.

### Kinds, and when to use each

- **With actions:** The buttons at the bottom, at the start.
- **Pressable:** The whole card opens the thing. No other button inside.
- **To pick:** One of several. Picked: the tint, a bar and bold.

### Parts and sizes

- 16 of padding on every side, corners of 14.
- 16 of padding, 12 on phones, corners of 14. *(Own choice)*
- Raised: light on the top edge and a soft shadow. In Dark the surface is lighter too. No line around it. *(Fluent and Atlassian, see the blend)*
- 16 between cards. Cards in a row are equally high. *(Own choice)*
- Order inside: picture, title, facts, actions. *(Fluent)*

### States

- **Rest**
- **Hover:** Only when it can be pressed.
- **Focus**
- **Picked**

### How it behaves

- A pressable card is one link, named by its title. *(Carbon, Fluent)*
- A card with buttons isn’t pressable itself. *(Carbon)*
- No card inside a card. Use space or a thin line. *(Own choice)*
- Many equal things that people compare: a table or a list. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Raised. A pressable one is lifted under the pointer and goes back down while held.
- **Motion:** A pressable card rises 2 px, from raised to lifted, in 200 ms under the pointer. Held, it goes back down.
- **Keyboard:** A pressable card is one stop, Enter opens it.
- **Touch:** The whole card reacts. It doesn’t rise, because there is no pointer.

### Do and don’t

- **Do:** A name, two facts, one button. One thing, one card.
- **Don’t:** A card with two cards in it. Boxes in boxes. Nothing stands out.

## List

Things of one kind, one row each, read from top to bottom.

### Kinds, and when to use each

- **Places:** The whole row opens the thing.
- **With actions:** One or two signs at the end, the rest under More.
- **To pick:** The picked row has the tint, a bar and bold text.

### Parts and sizes

- 44 high with one line, 58 with two. Never three. *(Carbon: 48 and 64)*
- A thin line between rows, not around them. *(Own choice)*
- At the start what it is, at the end what can be done or one fact. *(Carbon)*
- If rows need more than two facts beside the name, use a table. *(Carbon)*

### States

- **Rest**
- **Hover**
- **Picked**
- **Focus**

### How it behaves

- Sorted by something people can see, and it says by what. *(Own choice)*
- Removing a row closes the gap and offers Undo. *(Own choice)*
- Empty: an empty state takes its place. *(Carbon)*
- Long names wrap. The end part keeps its place. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Rows are flat. The card they stand on is raised.
- **Motion:** A removed row folds in 150 ms and the others close the gap.
- **Keyboard:** Tab goes from row to row, or to the signs at the end.
- **Touch:** The signs at the end keep 44 px. Swiping may be a shortcut, never the only way.

### Do and don’t

- **Do:** A name and a shelf in each row. Same parts in the same place in every row.
- **Don’t:** A filled “Open” button in each row. The same main button in every row.

## Table

Things that people compare by column, or look up by row.

### Kinds, and when to use each

- **Plain:** To read and compare.
- **Sorted:** The arrow shows by what and which way.
- **To pick:** A box at the start. The toolbar then works on what is picked.

### Parts and sizes

- 40 high, words at the left, figures at the right.
- Rows of 40, 44 on touch, 56 with two lines. *(Carbon: 40 as the usual height)*
- Words start at the left, figures end at the right, and a column’s title follows its content. *(Own choice)*
- Column titles of one or two words, with the unit there and not in each cell. *(Carbon for the length)*
- Thin lines between rows, none between columns, no stripes. *(Own choice)*

### States

- **Rest**
- **Hover:** Only when the row opens.
- **Picked:** Tint, bar and bold.

### How it behaves

- Pressing a title sorts up, then down, then back to the first order. *(Carbon)*
- The titles stay in view while the rows scroll. When it is the page that scrolls, their text stops 96 below the top edge of the window, like the first line of a page. *(Own choice)*
- On a narrow screen the first column stays and the rest scrolls sideways. Up to three columns fit as they are. *(Own choice)*
- An empty cell shows a dash, with “no value” read aloud. *(Own choice)*
- Loading shows the outline of rows, not a spinner. *(Carbon)*
- Long text takes two lines, then is cut, with the whole text on the thing’s page. *(Carbon uses a tooltip)*

### Depth, motion, keyboard and touch

- **Depth:** Rows are flat. The card is raised.
- **Motion:** Sorted rows change place at once. Only the arrow turns.
- **Keyboard:** Column titles are buttons. Space ticks a row.
- **Touch:** Rows of 44. Slides sideways, with the first column staying.

### Do and don’t

- **Do:** Figures set to the right. Figures line up by their last digit.
- **Don’t:** Figures set in the middle. Centered figures can’t be compared at a glance.

## Tree

Things inside other things, when the depth itself matters.

### Kinds, and when to use each

- **Files:** Three levels or more.
- **To pick:** The tint and a bar. The arrow and the name are pressed apart.

### Parts and sizes

- Rows of 32, 20 in for each level.
- Rows of 32, 44 on touch, set in by 20 for each level. *(Carbon: 32)*
- The arrow points to the side when closed and down when open. *(Own choice)*
- A sign for every row, or for none. *(Carbon)*
- Two levels only: an accordion or side navigation. *(Carbon)*

### States

- **Rest**
- **Hover**
- **Picked**
- **Focus**

### How it behaves

- Pressing the arrow opens or closes. Pressing the name picks. *(Carbon)*
- A closed branch that holds the picked thing shows the pick. *(Carbon)*
- Stays open the way it was left. *(Own choice)*
- Never the main navigation. *(Carbon)*
- Names are cut only when there is no other way, and then in the middle. *(Carbon: cut where it hurts least)*

### Depth, motion, keyboard and touch

- **Depth:** Flat.
- **Motion:** A branch opens in 220 ms and its arrow turns.
- **Keyboard:** Up and down move, right opens or goes in, left closes or goes out, Enter picks. *(Carbon)*
- **Touch:** The arrow has an area of its own, 44 wide.

### Do and don’t

- **Do:** 20 further in for each level. The step in shows what belongs where.
- **Don’t:** Every level at the same edge. All at one edge. What is inside what?

## Accordion

Titles that open to show more, for things only some people need.

### Kinds, and when to use each

- **In a page:** Questions, extra facts, rare settings.

### Parts and sizes

- Titles 44 high, the arrow at the end.
- Titles 44 high, with a thin line above and below each. *(Own choice)*
- The arrow stands at the end, down when closed and up when open. *(Carbon)*
- Titles say what is inside, all built the same way. *(Carbon)*
- Text inside is as wide as text on the page, 16 below. *(Own choice)*

### States

- **Closed**
- **Hover**
- **Open**
- **Focus**

### How it behaves

- Pressing anywhere on the title opens or closes it. *(Carbon)*
- Several can be open at once. Opening one never closes another. *(Carbon)*
- Closed at the start, except when one has an error or was linked to. *(Carbon for closed)*
- Searching the page finds closed text too, and opens it. *(Own choice)*
- If most people read all of it, leave it open and use plain titles. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. Opening one doesn’t raise it.
- **Motion:** Opens to its full height in 220 ms, closes in 150. The arrow turns half around.
- **Keyboard:** Tab goes from title to title. Enter or Space opens. *(Carbon)*
- **Touch:** The whole title reacts.

### Do and don’t

- **Do:** “How do I dry seed?”, “How long does it keep?”. The titles alone answer “is it in here?”.
- **Don’t:** “More”, “Other”. What is behind them?

## Tag and count

A tag says what kind a thing is. A count says how many. Neither can be pressed.

### Kinds, and when to use each

- **Tag:** A kind or a label, one or two words.
- **Count:** Only a number, right beside what it counts.
- **State:** Gray, with a small mark in the state’s color and a word.

### Parts and sizes

- 24 and 22 high, corners of 7.
- Tags 24 high with 9 at each side, counts 22 high and at least 24 wide. *(Own choice)*
- One color for all of them, the third hue of the set. *(Own choice)*
- From 10,000 on, counts get short: 12K. *(Atlassian: K and M)*
- Three tags on a thing at most. *(Own choice)*

### How it behaves

- A count never stands alone. The word beside it says of what. *(Atlassian)*
- Not pressable, so they have no hover. What can be pressed is a chip. *(Own choice)*
- A count of nothing is left out, unless zero is the news. *(Own choice)*
- A state always has its word, never only the mark. *(Carbon: at least two signs)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, so that nobody tries to press it.
- **Motion:** A count changes at once.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Not pressable.

### Do and don’t

- **Do:** One tag, “Cereal”. One kind, one word.
- **Don’t:** A row of six tags on one thing. Six tags. None of them is read.

## Avatar

A small picture of a person or a team, always with the name near.

### Kinds, and when to use each

- **Person:** Round.
- **Team or project:** A rounded square.
- **Several:** Up to three, then a number.

### Parts and sizes

- Round for a person, a rounded square for a team.
- Drawn enlarged, the 48 one. Sizes: 24 in text, 32 in rows, 48 at the top of a page. *(Own choice)*
- Round for people, square for teams. *(Atlassian, Fluent)*
- Without a picture: up to two letters on gray, or one Chinese character. *(Fluent for the letters)*
- In a row of several they overlap by 8, with a gap of 2. *(Own choice)*

### States

- **Letters**
- **Unknown:** A plain figure.
- **Focus:** Only when it opens something.

### How it behaves

- Decoration when the name stands beside it, so it isn’t read aloud twice. *(Atlassian)*
- Alone it needs a name on hover, and only then it can be pressed. *(Atlassian: no tooltip on what can’t be reached)*
- No random colors for each person, and never clay, because clay means a count or a tag. *(Own choice)*
- A picture that fails turns into letters, at the same size. *(Atlassian: a stand-in)*

### Depth, motion, keyboard and touch

- **Depth:** Flat.
- **Motion:** Nothing moves.
- **Keyboard:** Only a stop when it opens something.
- **Touch:** 44 to the finger when it can be pressed.

### Do and don’t

- **Do:** Two letters in a circle, with the name beside them. The name does the work.
- **Don’t:** Three circles with an M, no names. Three people called M.

## Key figure

One number that matters now, with what it means.

### Kinds, and when to use each

- **Plain:** A figure and its name.
- **With its change:** The direction, how much, and since when.
- **With its course:** A small line without axes, only for the shape.

### Parts and sizes

- Name, figure, change.
- The name in 15 above, the figure in 26 on 32, weight 600. *(Own choice)*
- The unit stands with the figure, never only in the name. *(Ant Design)*
- At most four in a row, all equally large. *(Own choice)*
- Rounded to what people need: 87.5%, not 87.4931%. *(Ant Design: set the decimals)*

### How it behaves

- Up isn’t always good. Color a change only when good or bad is clear, and say so in a word. *(Own choice)*
- The change always says since when. *(Own choice)*
- Pressing it, if it can be pressed, opens the chart or the list behind it. *(Own choice)*
- The figure changes at once, without counting up. *(Own choice)*
- No value yet: a dash and why. *(Own choice)*
- Read aloud in one go: name, figure, change. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, on a raised card when it has one.
- **Motion:** Nothing moves.
- **Keyboard:** Only a stop when it opens something.
- **Touch:** The whole figure reacts when it opens something.

### Do and don’t

- **Do:** “Seeds in store 25,285” and “Sprouted 87.5%”. Two figures that answer a question.
- **Don’t:** “Lots 128”, “Shelves 3”, “Users 2”, “Pages 41”. Numbers for their own sake.

## Chart

Shows a course, a comparison or a share faster than the figures could.

### Kinds, and when to use each

- **Lines:** Something over time. Up to three lines.
- **Bars:** Things compared. Always from zero, sorted by size unless they have an order.
- **Shares:** One bar cut into parts, instead of a pie.

### Parts and sizes

- A line of 2.4, points of 10, the name at the line’s end.
- Lines of 2.4, points of 10 with a ring of 2, bars with corners of 4 at the free end. *(Own choice)*
- A title says what is shown, and a line under it says what to see. *(Apple)*
- Names stand at the lines. A legend only when there is no room. *(Carbon)*
- Chart colors in a fixed order, each with its own point shape. *(Own choice, with Carbon’s rule of two signs)*

### How it behaves

- Pointing or pressing shows the exact values of that place, in the line under the chart. *(Own choice)*
- Never two scales in one chart. Use two charts. *(Own choice)*
- Colors stay with their thing when others are filtered out. *(Own choice)*
- Grid lines are thin and few. The data is the loudest. *(Own choice)*
- A sentence with the main point is read aloud, and the figures are there as a table. *(Apple for the description, Atlassian for the table)*
- Green, amber and red aren’t chart colors. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. No shading on bars or lines: it would bend the figures.
- **Motion:** Lines are there from the start. A thin line follows the pointer without delay. Bars change height in 220 ms when the time span changes.
- **Keyboard:** One stop. Left and right arrows go from value to value.
- **Touch:** Press or slide along it. The values stay until the next press.

### Do and don’t

- **Do:** Three shelves as bars in one color. One color, because it is one kind of thing.
- **Don’t:** The same three bars, each in its own color. Three colors that mean nothing.

## Image and figure

A picture that says something, with words for those who can’t see it.

### Kinds, and when to use each

- **Picture:** In a card or beside text.
- **Figure:** With a caption, and a number when the text speaks of it.

### Parts and sizes

- Corners of 12, the caption 8 below.
- Corners of 12, or none when it fills the screen from edge to edge. *(Own choice)*
- The caption stands 8 below, 15 px, in the second text color. *(Own choice)*
- Keeps its shape. It is cropped, never stretched. *(Own choice)*
- A thin edge line when the picture is as light as the page. *(Own choice)*

### States

- **Loaded**
- **Loading:** A block of the same size.
- **Failed:** Its words take its place.

### How it behaves

- The words describe what the picture tells, in about 100 letters, without “picture of”. *(Atlassian)*
- A picture that only decorates has none, and is skipped when read aloud. *(Atlassian)*
- A picture that is a link says where the link goes. *(Atlassian)*
- Room is kept before it loads, so nothing jumps. *(Own choice)*
- No text inside pictures. *(Own choice)*
- Nothing flashes more than three times a second. *(Atlassian)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. Controls over a picture stand on dense glass.
- **Motion:** Fades in over 150 ms when it has loaded.
- **Keyboard:** Only a stop when it opens larger.
- **Touch:** Pinching enlarges it.

### Do and don’t

- **Do:** “Seedlings after a week”. The caption adds what the eye can’t see: when.
- **Don’t:** “IMG_2041.jpg”. A file name tells nothing.

## Code block

Code, commands and file names, to read and to copy.

### Kinds, and when to use each

- **In text:** A few words, on a quiet fill.
- **One line:** Scrolls sideways when it is long.
- **Several lines:** Up to nine or so in view, then “Show all”.

### Parts and sizes

- 12 of padding, corners of 9, the copy button at the top.
- The device’s own monospaced font, 15 on 22. *(Own choice)*
- 12 of padding, corners of 9, on the sunken fill. *(Own choice)*
- The copy button stays at the top right corner, even while the code scrolls. *(Carbon: a copy button. The place is our own)*
- Colors for code are optional, two hues at most, all at 4.5:1. *(Own choice)*

### States

- **Rest**
- **Copied:** For two seconds.
- **Focus:** Arrows scroll.

### How it behaves

- Copying gives the bare code, without line numbers or the $ of a prompt. *(Own choice)*
- “Copied” is read aloud, and the focus stays on the button. *(Carbon)*
- Long lines scroll inside the block. The page never scrolls sideways. *(Carbon: one line scrolls)*
- Not for typing. For that, use a text area with the same font. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** Set in, a well in the page.
- **Motion:** The copy sign turns into a tick at once, and back after two seconds.
- **Keyboard:** Tab reaches the copy button, then the code, where arrows scroll. *(Carbon)*
- **Touch:** Slides sideways inside the block.

### Do and don’t

- **Do:** A command in a block, with a copy button. One press and it is copied.
- **Don’t:** A command in the middle of a sentence, in quotation marks. Are the quotation marks part of it?
