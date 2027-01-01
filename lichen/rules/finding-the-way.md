# Finding the way

How people get from one place to another. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Sidebar](#sidebar)

## Sidebar

The places of an app or a site on a phone, in a panel that slides in from the left.

It is for windows under 768 wide. On a wider one the places stand in the page itself, such as in its header, and there is no sidebar.

### Kinds, and when to use each

- **Places:** when the places don't fit in the header.
- **Places and filters:** the same, with the filters of the page below the places, so that they take no room on the page.

### Parts and sizes

- **The panel:** 248 wide and as tall as the window, at its left edge. `surface`, `radius-lg` at the two corners that face the page, and `shadow-float`. The page behind it lies under `scrim`.
- **The sign:** a neutral [icon button](actions.md#icon-button) with the `sidebar` icon, a rounded box with a line near its left side. It comes first in the page's header and first in the sidebar, at the same spot in both: its left edge 22 from the edge of the window, its middle 31 from the top. So it doesn't move when the sidebar opens.
- **The head:** 50 tall and 6 from the top edge. After the sign comes the name, 16 on 25 at weight 600. A Light or Dark button can stand at the right, 22 from the edge.
- **The places:** [list rows](showing-content.md#list-row), 4 apart, with 8 clear at both sides. An icon of 20 stands before every place or before none.
- **The filters:** below the places, 20 clear above their name, which is in `label` and `text-secondary`. They are [toggles](choosing.md#toggle), because they work at once, and they start at the same left edge as the icons above them.

### States

- **Open place:** `clay` fill, `on-clay`, weight 600, like any selected row. One at a time.
- **Hover:** `raised`.
- **Focus:** the shared ring.

### How it behaves

- The sign opens the sidebar, and the same sign closes it. No cross, and no three lines.
- It also closes with a press beside it, a swipe of 48 or more to the left, Escape, or the choice of a place.
- It slides in over 250 ms and out in 180. With less motion it is simply there.
- While it is open, the page behind can't be used and doesn't scroll. Places that don't fit scroll under the head.
- A filter works at once and leaves the sidebar open. Filters in force are also named on the page, above what they filter, in `secondary`, with a quiet [button](actions.md#button) “Clear filters” beside them.
- It needs none of the [optional parts](optional-parts.md). A page without the shadow or the floating header can have it too.

### Keyboard and touch

- **Keyboard:** when it opens, the focus goes to the sign in it and stays inside. When it closes, the focus goes back to the sign in the header. The sign is read aloud as “Open the sidebar” or “Close the sidebar”, and the open place as such.
- **Touch:** rows and filters are 44 tall, and the buttons in the head react to 44.

### Do and don't

- **Do:** “Samples”, “Notes”, “Settings”. Short nouns, the most used first.
- **Don't:** actions among the places. They belong on the page.
