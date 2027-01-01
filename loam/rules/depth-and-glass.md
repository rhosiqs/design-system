# Depth and glass

Light comes from above. So a thing that stands out has a light top edge and a shadow below, and a thing that is set in has its shadow inside. Six levels, two kinds of glass, and every element says which one it uses.

## The six levels

Shadows in Light take the text color, in Dark they are black, and the surface gets lighter with each level. Numbers are px. “1 down, soft 2, 9%” is a shadow moved down by 1, blurred by 2, at 9% of its color.

| Level | Light | Dark | Surface in Dark | Used by |
| --- | --- | --- | --- | --- |
| Set in | Inside 1 down, soft 3, 16% | Inside 1 down, soft 3, 55% | Ground, darker | Switch, slider and segment tracks, code, progress |
| Flat | Nothing | Nothing | No change | Text, fields, rows, tabs, tags, messages |
| Raised | Top edge 1, white 100%<br>Bottom edge 1, 5%<br>1 down, soft 2, 9%<br>3 down, soft 10, 7% | Top edge 1, white 8%<br>1 down, soft 2, 50%<br>3 down, soft 10, 30% | Surface | Cards, tables, toolbars |
| Raised, a button | Top edge 1, white 24%<br>1 down, soft 2, 22%<br>2 down, soft 5, 12% | Top edge 1, white 38%<br>1 down, soft 2, 55%<br>2 down, soft 6, 30% | Its own fill | Buttons, picked chips, the picked segment |
| Lifted | Top edge 1, white 100%<br>Bottom edge 1, 6%<br>2 down, soft 4, 9%<br>10 down, soft 24, 13% | Top edge 1, white 13%<br>2 down, soft 4, 50%<br>12 down, soft 28, 45% | Between surface and float | A pressable card under the pointer, top and bottom bar |
| Floating | Top edge 1, white 100%<br>Bottom edge 1, 6%<br>3 down, soft 8, 11%<br>20 down, soft 44, 20% | Top edge 1, white 17%<br>4 down, soft 10, 50%<br>20 down, soft 48, 55% | Float | Menus, popovers, lists, calendars, toasts, tooltips |
| Over the page | Top edge 1, white 100%<br>Bottom edge 1, 7%<br>8 down, soft 20, 16%<br>40 down, soft 80, 32% | Top edge 1, white 21%<br>8 down, soft 20, 60%<br>40 down, soft 90, 75% | Float, page dimmed | Dialogs, side panels, bottom sheets, the sidebar |

The ready values are the `shadow-…` tokens.

## The two kinds of glass

A tint of the surface over a blurred, calmed picture of what lies below.

| Glass | Tint in Light | Tint in Dark | Blur | Text on it | Used by |
| --- | --- | --- | --- | --- | --- |
| Clear | 35% of the surface | 30% of the surface | 10, color 1.6 times as strong | Only the main text color | Top bar, bottom bar: thin things that content passes under |
| Dense | 76% of the surface | 55% of the float color | 24, color 2 times as strong | Every text color, also links and the red of Delete | Menus, popovers, lists, calendars, toasts, bottom sheets |

| glass | theme | color strength | contrast | brightness |
| --- | --- | --- | --- | --- |
| Clear | Light | 1.6 | 0.5 | 1.35 |
| Clear | Dark | 1.6 | 0.5 | 0.6 |
| Dense | Light | 2 | 0.4 | 1.4 |
| Dense | Dark | 2 | 0.4 | 0.45 |

In the worst case, over pure white, pure black or a bright color, text on clear glass keeps 5.4:1 in Light and 5.8:1 in Dark, and the red of Delete on dense glass 4.7:1 and 5.0:1. These are calculated from the values above.

## The band behind the top bar

The top bar floats, so the page also passes above it, beside it and right below it. A blurred band behind the bar puts what passes there out of focus.

| part | value |
| --- | --- |
| Height | 72 from the top edge of the window: the gap of 8, the bar of 44, and 20 below it |
| Width | The whole window, with its margins |
| Blur | 20 |
| Tint | 40% of the ground, over the blurred picture |
| Strength | Full down to the bar’s lower edge, then fading evenly to nothing over the last 20 |

- The band is not glass. It has no light edge and no shadow, and nothing but the bar stands on it. So the bar’s clear glass may lie over it. *(Own choice)*
- It lets every press through. Only the bar reacts. *(Own choice)*
- At the top of a page nobody sees it, because the first line starts at 96. Anything else that stays in view, its text and its controls, starts at 84 or lower, 32 below the bar. Once the page scrolls, the bar’s shadow reaches below the band, and in Dark it still dims letters at 72. *(Own choice)*
- On phones it is the same, and it leaves and returns together with the bar. *(Own choice)*
- If the device asks for less transparency, or can’t blur, the band is the plain ground with the same fade. *(Own choice)*
- Any other bar that floats with a gap gets the same band, from the edge of the window to 20 past the bar. The bottom bar reaches the edges, so it needs none. *(Own choice)*

The ready values are `band-tint`, `band-filter`, `header-band` and `header-band-fade`.

## Rules

- Glass is for controls that lie over content. Not for cards, forms, tables, dialogs or text that is read for long. *(Apple: glass for controls, not for content)*
- Never glass on glass. A menu that opens from a glass bar lies beside it, over the page. *(Apple)*
- What shines through is blurred and calmed: dark parts are lifted in Light, bright ones held down in Dark. So text keeps 4.5:1 over any picture. *(Own choice)*
- Over the bare ground, clear glass is a little lighter than it, in Light and in Dark. So a bar never looks like a gray strip. *(Own choice)*
- A thin light edge all around shows where the glass ends. Only glass has it. *(Own choice)*
- One level at a time: what is pressed sinks, what is pointed at rises, by one level. *(Own choice)*
- Shadow always comes with a job. Two things of the same kind have the same height. *(Atlassian, Fluent)*
- If the device asks for less transparency, or can’t blur, glass turns solid: the surface for clear, the float color for dense. Shadows stay. *(Apple, Carbon)*
- If the device forces its own colors, shadows vanish and a line of 1 px takes their place. *(Own choice)*

## What each element uses

| element | depth |
| --- | --- |
| [Button](actions.md#button) | Raised. A light top edge and a short shadow, no border. Held: set in. Text buttons and off ones are flat. |
| [Icon button](actions.md#icon-button) | Raised with a fill, flat without one. Held: set in. |
| [Button group](actions.md#button-group) | Each button is raised for itself. The group has no ground of its own. |
| [Menu button](actions.md#menu-button) | The button is raised, and set in while its list is open. The list is floating, on dense glass. |
| [Link](actions.md#link) | Flat. Always part of the text. |
| [Toolbar](actions.md#toolbar) | The bar is raised, its buttons are flat until they are picked. |
| [Checkbox](choosing.md#checkbox) | Flat. The edge and the tick are enough. |
| [Radio](choosing.md#radio) | Flat, like a checkbox. |
| [Switch](choosing.md#switch) | The track is set in, the knob is raised and slides in it. |
| [Chip](choosing.md#chip) | Flat at rest, raised once it is picked. |
| [Segments](choosing.md#segments) | The track is set in, the picked part is raised. |
| [Slider](choosing.md#slider) | The line is set in, the knob is raised. |
| [Select](choosing.md#select) | The box is flat with an edge. The list is floating, on dense glass. |
| [Combo box](choosing.md#combo-box) | The box is flat with an edge. The list is floating, on dense glass. |
| [Text field](typing-in.md#text-field) | Flat, with an edge of 3:1, so it can’t be taken for a button. |
| [Text area](typing-in.md#text-area) | Flat, with the text field’s edge. |
| [Number field](typing-in.md#number-field) | Flat, and so are its step buttons, because they belong to the field. |
| [Search field](typing-in.md#search-field) | Flat. In a glass bar its fill is a thin veil. Suggestions float on dense glass. |
| [Date and time](typing-in.md#date-and-time) | The box is flat. The calendar is floating, on dense glass, and the picked day is raised. |
| [File upload](typing-in.md#file-upload) | The area is flat. Each file row is raised like a card. |
| [Form](typing-in.md#form) | Flat. A form stands on the page or on one raised card, never on glass. |
| [Top bar](finding-the-way.md#top-bar) | Lifted, on clear glass. Floating once content passes under it. |
| [Side navigation](finding-the-way.md#side-navigation) | Flat beside the page. As a sidebar it lies over the page and is solid. |
| [Bottom bar](finding-the-way.md#bottom-bar) | Lifted, on clear glass, because the page scrolls under it. |
| [Tabs](finding-the-way.md#tabs) | Flat. A bar marks the open one. A raised tab would look like a button. |
| [Contents list](finding-the-way.md#contents-list) | Flat. On phones its button floats. |
| [Breadcrumb](finding-the-way.md#breadcrumb) | Flat. |
| [Pagination](finding-the-way.md#pagination) | Numbers are flat, the current one is raised. |
| [Steps](finding-the-way.md#steps) | Signs are flat, the one of the current step is raised. |
| [Footer](finding-the-way.md#footer) | Flat, on the page’s ground. |
| [Text styles](showing-content.md#text-styles) | Flat. Text has no shadow, and text to read never stands on glass. |
| [Card](showing-content.md#card) | Raised. A pressable one is lifted under the pointer and goes back down while held. |
| [List](showing-content.md#list) | Rows are flat. The card they stand on is raised. |
| [Table](showing-content.md#table) | Rows are flat. The card is raised. |
| [Tree](showing-content.md#tree) | Flat. |
| [Accordion](showing-content.md#accordion) | Flat. Opening one doesn’t raise it. |
| [Tag and count](showing-content.md#tag-and-count) | Flat, so that nobody tries to press it. |
| [Avatar](showing-content.md#avatar) | Flat. |
| [Key figure](showing-content.md#key-figure) | Flat, on a raised card when it has one. |
| [Chart](showing-content.md#chart) | Flat. No shading on bars or lines: it would bend the figures. |
| [Image and figure](showing-content.md#image-and-figure) | Flat. Controls over a picture stand on dense glass. |
| [Code block](showing-content.md#code-block) | Set in, a well in the page. |
| [Dialog](over-the-page.md#dialog) | Over the page and solid, because it is read and decided on. The page behind is dimmed and out of focus. |
| [Side panel](over-the-page.md#side-panel) | Over the page and solid, because it holds text and forms. |
| [Bottom sheet](over-the-page.md#bottom-sheet) | Over the page, on dense glass. Solid when it holds a form. |
| [Menu](over-the-page.md#menu) | Floating, on dense glass. |
| [Popover](over-the-page.md#popover) | Floating, on dense glass. |
| [Tooltip](over-the-page.md#tooltip) | Floating and solid, in the text color, with a small shadow. |
| [Message](telling-what-happened.md#message) | Flat. It belongs to the page. Its sign brings the color. |
| [Toast](telling-what-happened.md#toast) | Floating, on dense glass, because it may lie over anything. |
| [Progress bar](telling-what-happened.md#progress-bar) | The track is set in, the part done is flat in it. |
| [Spinner](telling-what-happened.md#spinner) | Flat. |
| [Skeleton](telling-what-happened.md#skeleton) | The gray lines are flat, on the same raised card as the real thing. |
| [Empty state](telling-what-happened.md#empty-state) | Flat, only its button is raised. |
| [Page layout](holding-it-together.md#page-layout) | The ground is flat, cards are raised, bars are lifted. Three heights on a page at rest, no more. |
| [Section header](holding-it-together.md#section-header) | Flat, its buttons are raised. |
| [Divider](holding-it-together.md#divider) | Flat. A line and a shadow never mark the same edge. |
| [Skip link](holding-it-together.md#skip-link) | Floating, over the top bar. |
