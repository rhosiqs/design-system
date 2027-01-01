# Finding the way

Ways to get around. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Top bar](#top-bar) · [Side navigation](#side-navigation) · [Bottom bar](#bottom-bar) · [Tabs](#tabs) · [Contents list](#contents-list) · [Breadcrumb](#breadcrumb) · [Pagination](#pagination) · [Steps](#steps) · [Footer](#footer)

## Top bar

The name, the main places and search, at the top of every page.

### Kinds, and when to use each

- **With places:** Up to five main places, when there is no side navigation.
- **With the sidebar sign:** On narrow screens. The sign opens the side navigation as a sidebar.

### Parts and sizes

- 44 high, name at the start, places, search at the end.
- 44 high: controls of 32 with 6 clear above and below. It floats 8 from the top edge. *(Own choice)*
- From start to end: name, places, search, the person’s own things. *(Carbon: product first, shared things last)*
- Clear glass: content shows through, blurred and calmed. Its words are in the main text color and keep 4.5:1 over anything. *(Apple)*
- A blurred band lies behind it, as wide as the window and 72 tall from the top edge. It is at full strength down to the bar’s lower edge and fades out over the 20 below. So what scrolls past is out of focus above and beside the bar, and comes back into focus right below it. All its values: [The band behind the top bar](depth-and-glass.md#the-band-behind-the-top-bar), under Depth and glass. *(Own choice)*
- The open place has bold text and a bar below, like a tab. *(Own choice)*
- The sidebar sign comes first, before the name, 6 from the bar’s edge like the last control at the other end. *(Own choice)*
- Light or Dark is one icon button without a fill, near the end of the bar: a sun in Dark, a moon in Light. Never a row of segments. Where there is a sidebar, it stands in the sidebar’s head instead. *(Own choice)*

### States

- **Rest**
- **Hover**
- **Open**
- **Focus**

### How it behaves

- Stays in view while scrolling. On phones it hides going down and returns going up, and its band with it. *(Carbon for staying, hiding is our own)*
- The name leads home. *(Own choice)*
- Places that don’t fit all move into the side navigation at once, not one by one. *(Carbon)*
- A list under a place opens on press, never on hover. *(Carbon)*
- Labels are places, not actions. *(Carbon)*
- The page follows the device’s Light or Dark until someone presses that button. From then on it keeps their choice, on the next visit too. The button’s name says what it does: “Switch to Light” or “Switch to Dark”. *(Own choice)*
- The band lets every press through. Without blur or transparency it is the plain ground, with the same fade. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Lifted, on clear glass. Floating once content passes under it.
- **Motion:** It rises one level in 200 ms when content passes under it.
- **Keyboard:** The skip link comes first, then the name, places and search. *(Carbon)*
- **Touch:** Scrolls away with the page going down, returns in 200 ms going up.

### Do and don’t

- **Do:** Places as plain words, a bar under the open one. Quiet, and clear where one is.
- **Don’t:** “Lots”, “Reports” and “Help” as filled buttons. Places dressed as buttons take over the page.

## Side navigation

Four or more places, or places inside places, down the left side.

### Kinds, and when to use each

- **One level:** Four to twelve places.
- **Two levels:** A group opens in place. Never a third level: use tabs on the page.
- **As a sidebar:** On screens under 1100 wide: the same places in a panel over the page. Filters can stand below them, and then three places are enough.

### Parts and sizes

- 36 high in a column of 220 to 248.
- 220 to 248 wide, see [Page layout](page-layout.md). Rows of 36, 44 on touch, 4 between. *(Fluent: 260. Ours is a little narrower)*
- The open place has the tint, a full-height bar and bold text. *(Own choice, with Atlassian’s second sign)*
- A sign for every place of the first level, or for none. Places inside a group are set in to the same line as the words. *(Fluent)*
- A count stands at the right end, only when it helps to choose. *(Own choice)*
- As a sidebar: 248 wide and the full height of the window, at the start edge, which is the left in left-to-right languages. Corners of 16 on the side that faces the page, and 16 clear inside at both sides. *(Own choice)*
- The sidebar’s head is level with the top bar. It holds the sidebar sign, the name, and Light or Dark at the end. On phones the sign stands at the same spot as in the bar, so it doesn’t move when the sidebar opens. *(Own choice)*
- In the sidebar rows are 44 high with words of 16, a sign of 18 and 12 between the two. The open place looks as it does beside the page. *(Own choice)*
- Filters are chips below the places, in groups: 24 above a group’s title, which is in the label style, 12 below it, 8 between chips and 16 between their rows. *(Own choice)*

### States

- **Rest**
- **Hover**
- **Open**
- **Focus**

### How it behaves

- Under 1100 px wide it becomes the sidebar, a panel that slides over the page. *(Fluent does this at 640)*
- One sign opens it in the top bar and closes it in the sidebar: a rounded box with a line near its start side. No cross, and no three lines. *(Own choice)*
- It also closes with a press beside it, a swipe of 48 or more toward its edge, Escape, or the choice of a place. *(Own choice)*
- While it is open, the page behind is dimmed and out of focus, and doesn’t scroll. Places that don’t fit scroll under the head. *(Own choice)*
- Filters in it work at once and leave it open. Those in force also stand on the page, above what they filter, as chips with a cross, with “Clear” from two on. *(Own choice)*
- A closed group that holds the open place shows the pick itself. *(Fluent)*
- A group’s row only opens and closes it. It isn’t a place. *(Fluent)*
- Keeps its scroll place and its open groups from page to page. *(Own choice)*
- A long name takes a second line rather than being cut. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat beside the page. As a sidebar it lies over the page and is solid.
- **Motion:** A group opens in 220 ms, and its arrow turns. The sidebar slides in over 250 and out in 180.
- **Keyboard:** Tab goes from link to link. Enter opens, and folds a group. In the sidebar Tab stays inside, Escape closes it, and the focus goes back to the sign in the top bar.
- **Touch:** Rows of 44. In the sidebar the signs in its head react to 44 by 44.

### Do and don’t

- **Do:** “Home”, “Lots”, “Reports”, “Settings”. Short nouns, the most used at the top.
- **Don’t:** “Manage your seed lots”, “See all of the reports”. Sentences are slow to scan. “Lots”, “Reports”.

## Bottom bar

Three to five main places within reach of the thumb. Phones only.

### Kinds, and when to use each

- **Three to five places:** The same places as the side navigation’s first level.

### Parts and sizes

- 56 high, a 22 sign with its word below.
- 56 high, plus the room the phone keeps free at its edge. It reaches the edges of the window, with no gap and no round corners. *(Own choice)*
- A sign of 22 with one word under it, always both. *(Apple: labels, one word when possible)*
- The open place gets the tint behind its sign and bold text. *(Own choice)*
- Each place takes an equal share and the whole height reacts. *(Own choice)*

### States

- **Rest**
- **Open**
- **Something new:** A dot, only for what matters.

### How it behaves

- Always in view, except behind a dialog or while typing. *(Apple)*
- Only places. Actions go in the page or the top bar. *(Apple)*
- No place is hidden or switched off when it is empty. The page explains. *(Apple)*
- Pressing the open place again goes to its top. *(Own choice)*
- Each place remembers where it was. *(Apple: tabs keep their state)*
- More than five: four and the side navigation behind the sidebar sign. *(Apple warns against a More tab)*

### Depth, motion, keyboard and touch

- **Depth:** Lifted, on clear glass, because the page scrolls under it.
- **Motion:** The tint glides to the open place in 220 ms. The page changes at once.
- **Keyboard:** Tab goes from place to place, Enter opens.
- **Touch:** The whole height of 56 reacts, down to the edge.

### Do and don’t

- **Do:** Four signs, each with its word. Four places, four words.
- **Don’t:** Signs alone, with a plus in the middle. Signs without words, and an action among places.

## Tabs

Switches between sibling parts of one page. One is always open.

### Kinds, and when to use each

- **Tabs:** Different content about the same thing. Two to six of them.
- **Tabs with a count:** When the number helps to choose. All tabs have one, or none.
- **Not tabs: segments:** The same content shown another way.

### Parts and sizes

- 40 high, 12 at each side, 4 between tabs, a bar 3 thick under the open one.
- Each tab is as wide as its word. 40 high, 44 to touch. *(Carbon: 40 as the usual height)*
- The open tab gets a bar in the mark color, bold text and full contrast: three signs, not only color. *(Material: bar and color. Atlassian: a second sign)*
- One or two nouns, all built the same way: Details, Counts, History. *(Apple, Fluent, Atlassian)*
- What belongs to every tab stays above the row. *(Atlassian)*

### States

- **Rest**
- **Hover:** A quiet fill.
- **Open:** Bar and bold.
- **Focus:** The shared ring.
- **Off:** Better to leave it out.

### How it behaves

- Content that is ready opens as the arrow lands on it. Slow content waits for Enter or Space. *(Carbon)*
- What was typed and how far it was scrolled are kept when people come back to a tab. *(Own choice)*
- More than six: use side navigation or a select. *(Apple)*
- On a narrow screen the row scrolls sideways, never into a second row. A tab cut by the edge shows there is more. *(Material, Carbon. Fluent uses a menu instead)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. A bar marks the open one. A raised tab would look like a button.
- **Motion:** The bar glides to the open tab in 220 ms. The content itself changes at once and never slides, because people came to read it.
- **Keyboard:** Left and right arrows move, Home and End go to the ends. Tab goes on into the content. *(Atlassian, Carbon)*
- **Touch:** The row slides sideways under the finger. The content isn’t swiped.

### Do and don’t

- **Do:** “Details”, “Counts”, “History”. Parts that can be read in any order.
- **Don’t:** “1. Lot”, “2. Shelf”, “3. Check”. Steps in a fixed order need the steps element.

## Contents list

The titles of a long page, with the one being read marked.

### Kinds, and when to use each

- **Line:** Beside the text on wide screens, stays in view. Any number of titles, two levels.
- **Arc:** Turns as the page scrolls. For a page that tells a story: a course of steps, a timeline.
- **Folded:** Above the text when there is no room beside it.

### Parts and sizes

- A thin line, rows of 30, the mark on the line.
- A line of 2 with a mark of 4 in the mark color, rows of 30. *(Own choice)*
- Two levels at most, the second set in by 16. *(Own choice)*
- The line is 220 wide and stands beside the text. The arc needs 260, and suits 4 to 20 titles of one to three words. *(Own choice)*
- For pages with four titles or more. *(Own choice)*

### States

- **Rest**
- **Being read:** Mark, bold, full contrast.
- **Hover**
- **Focus**

### How it behaves

- The marked title is the last one that passed the top of the screen. *(Ant Design works the same way)*
- Pressing one scrolls there and leaves 44 clear between the top bar and the first line, level with the top of the list. *(Ant Design: a distance from the top)*
- The address changes too, so the place can be shared. *(Own choice)*
- At the end of the page the last title is marked, however short its part is. *(Own choice)*
- A list longer than the screen scrolls by itself to keep the mark in view. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. On phones its button floats.
- **Motion:** On the line, the mark glides in 220 ms. The arc turns with the scrolling and is always within a moment of it.
- **Keyboard:** Each title is a link: Tab, then Enter. The focus goes along to the title.
- **Touch:** Under 1100 px wide it is one button at the bottom that opens the list.

### Do and don’t

- **Do:** “Before sowing”, as the title says. The page’s own titles, word for word.
- **Don’t:** “Learn what to do before sowing”, where the title is “Before sowing”. A title rewritten here can’t be found on the page.

## Breadcrumb

The way back up, for pages three levels down or deeper.

### Kinds, and when to use each

- **Whole:** Each word leads to that level. The page itself is the title below.
- **Folded:** Too long: the middle goes into a menu, the first and the last stay.
- **On phones:** Only one step up.

### Parts and sizes

- 8 above the page title.
- 15 px, with an arrow of 16 between levels. *(Own choice)*
- Under the bars and above the page title, at the start. *(Carbon)*
- Leaves out the page itself, because the title says it. *(Carbon)*
- One line, always. *(Carbon)*

### How it behaves

- Shows where the page belongs, not where the person came from. *(Carbon allows either, but only one across the product)*
- Each level is a link, the same as in the navigation. *(Own choice)*
- For steps in a fixed order, use Steps. *(Carbon)*
- Read aloud as “Breadcrumb”, with its levels in a list. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat.
- **Motion:** Nothing moves.
- **Keyboard:** Each level is a link: Tab, then Enter.
- **Touch:** 44 high to the finger, although drawn at 15 px text.

### Do and don’t

- **Do:** “Lots”, “Barley”, “2026-B”. Three levels up, each one press away.
- **Don’t:** “Home” and nothing else. One level. The navigation already shows it.

## Pagination

Splits a long result into pages, so people can find their way back to a place.

### Kinds, and when to use each

- **Numbers:** Search results, lists people return to.
- **Under a table:** How many, and one step either way.
- **More:** For browsing, when nobody needs to come back to “page 3”.

### Parts and sizes

- Squares of 32, 4 apart, the current one filled.
- Squares of 32, 4 apart. The current page has the picked fill and bold text. *(Own choice)*
- First, last, and one on each side of the current page. Dots stand for the rest. *(Carbon: never dots at an end)*
- Under what it pages, at the end of the line. *(Carbon)*
- Rows for each page: 20, 50 or 100. *(Own choice)*

### States

- **Rest**
- **Hover**
- **Current**
- **Focus**
- **At the end:** The arrow rests.

### How it behaves

- Changing the page goes to the top of the list, with the focus on it. *(Own choice)*
- The page is in the address, so Back works and it can be shared. *(Own choice)*
- Sorting or filtering starts again at page 1. *(Own choice)*
- If everything fits on one page, it isn’t shown. *(Carbon: not without need)*

### Depth, motion, keyboard and touch

- **Depth:** Numbers are flat, the current one is raised.
- **Motion:** The fill jumps to the new page. The list changes at once.
- **Keyboard:** Tab goes from number to number, Enter opens.
- **Touch:** Squares of 32 with an area of 44. On phones only the arrows and “2 of 14”.

### Do and don’t

- **Do:** 1, 2, 3 and 14 with the current one filled, and an arrow at each end. Where one is, and how much there is.
- **Don’t:** 1 to 8 in a row, all alike. Which one is open? Which way is next?

## Steps

Where one is in a fixed order, and what is still to come.

### Kinds, and when to use each

- **Across:** Three to five short steps, above the form.
- **Down:** With a line of help, or in a side column.
- **In words:** On phones, when the row doesn’t fit.

### Parts and sizes

- A 24 sign, 9 to the word, 24 between signs.
- A square of 24 with the number, or a tick when done. *(Carbon uses circles. The square follows our corners)*
- Done, now and to come differ by sign and weight, not only by color. *(Own choice)*
- A verb and a noun, or one plain word. *(Carbon)*
- From three steps on. For two, a title is enough. *(Carbon)*

### States

- **Done**
- **Now**
- **To come**
- **Error**

### How it behaves

- Each step is checked before the next one opens. *(Carbon)*
- Done steps can be opened again, and nothing typed is lost. Steps to come can’t be pressed. *(Carbon allows going back. The rest is our own)*
- The buttons are Next and Back, and the last one says what it does: “Add lot”. *(Own choice)*
- When the number of steps can change, use plain pages instead. *(Carbon)*
- A new step puts the focus on its title. *(Own choice)*
- Down is easier to read than across when there is room. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** Signs are flat, the one of the current step is raised.
- **Motion:** The sign fills in 200 ms, then the line to the next one.
- **Keyboard:** Done steps are links. The others aren’t stops.
- **Touch:** Done steps react over their word too.

### Do and don’t

- **Do:** “Lot”, “Shelf”, “Check”. Lot, then shelf, then check.
- **Don’t:** “Processing”, “Data”. What is being asked here?

## Footer

The name, the version and the small links, the same on every page.

### Kinds, and when to use each

- **Standard:** For every site.
- **On phones:** The same parts, one under the other.

### Parts and sizes

- Name and version at the start, links and signs at the end.
- Low, but with at least 8 clear above and below every control. 48 when it fits on one line. *(Rhosiqs footer rules)*
- At the start: name, a short line, © Rhosiqs, the year, the version. *(Rhosiqs footer rules)*
- At the end: the site’s links, then signs for mail, website and source code. *(Rhosiqs footer rules)*
- 15 px in the second text color, with a thin line above. *(Own choice)*

### How it behaves

- The year follows the calendar by itself. *(Rhosiqs footer rules)*
- The version is vX.Y.Z and comes from one place, so no two pages disagree. *(Rhosiqs footer rules)*
- The source code sign leads to the site’s own code when it is open, otherwise to the developer’s page. *(Rhosiqs footer rules)*
- A sign for another service is that service’s own mark, as in [Icons](basics.md#icons). *(Own choice)*
- Every sign has a name for the pointer and for reading aloud. *(Rhosiqs footer rules)*
- Sits at the bottom of the screen even when the page is short. *(Own choice)*
- Never floats over the content. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, on the page’s ground.
- **Motion:** Nothing moves.
- **Keyboard:** Its links come last on the page.
- **Touch:** The signs keep 44 px.

### Do and don’t

- **Do:** Name, year, version, two links and three signs in one line. One quiet line that is always in the same place.
- **Don’t:** A filled block that says “All rights reserved”. A loud block, and no version to be found.
