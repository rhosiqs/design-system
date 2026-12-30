# How the six became one

loam leans on six public guidelines. Each rule below settles a place where they disagree or repeat each other. Only ideas are borrowed: no text, icon, picture or color value comes from them, and none of their makers has any part in loam or endorses it. They are listed in [`THIRD-PARTY.md`](../THIRD-PARTY.md).

## The rules

| subject | loam | where it comes from |
| --- | --- | --- |
| Corners | Rounded rectangles: 9 px on controls, 14 on cards, 16 on dialogs. Only switches and pictures of people are fully round. A shape inside another takes the outer corner minus the gap, so 9 around a 3 px gap gives 6. | Material’s nesting rule, at sizes between Atlassian’s 6 to 12 and Material’s 12 to 28. No full pills. |
| Depth | Light comes from above. What is raised has a light top edge and a shadow, what is set in has its shadow inside. In Dark the surface gets lighter too. Six levels, each with its own job. | Atlassian and Material agree on tone in the dark. Fluent’s two-part shadow does the light side. The light edge is our own. |
| Glass | Two strengths. Clear for bars that content passes under, dense for what opens over the page. Never under text that people read for long, and never one over another. A blurred band behind the top bar hides what passes around it. | Apple’s idea of controls floating over content. The recipe, which keeps text at 4.5:1 over anything, is our own. |
| What is picked | A color of its own, never the main action’s. Small picks fill with it. Wide picks (rows, menu, navigation) take its pale tint, a full-height bar and bold text. | Atlassian asks for a second sign beside color, and Material gives secondary choices their own color role. |
| What you press | One main action in the accent for each group. The rest are neutral fills, then plain text. No button has a border: a light top edge and a short shadow lift it. | Ant Design and Carbon both allow one main button. Material’s filled and tonal buttons replace Ant’s outlined ones. |
| Hover and press | The label’s own color is laid over the fill at 8% for hover and 12% for press. It works the same on every color. | Material’s state layers, with a stronger press, instead of a separate shade for each state. |
| Density | Buttons are drawn 32 px high, fields and rows 36, and only as wide as their words need. The area that reacts to touch stays 44 px, and rows in menus and tables grow to 44 on touch screens. | Apple and Fluent ask for 44 to touch, Carbon for compact work screens. This gives both. |
| Color | Three hues with one job each: the main action, what is picked, counts and tags. Green, amber and red only ever mean saved, careful and failed, and show as a small solid sign on gray. | Ant Design’s restraint, Atlassian’s named roles, Material’s fixed text color for every fill. |
| Status | Always an icon with its own outline, plus a word. Color is the third sign, never the only one. | Carbon’s rule of at least two signs. |
| Text | Google Sans Flex, rounded, with Chiron GoRound TC. 16 px for reading, 15 for everything smaller, nothing below. Three weights: 400, 500, 600. Sentence case. | Apple’s warning against thin weights, over the 12 to 14 px of Carbon, Atlassian and Ant Design. |
| Spacing | A 4 px step: 4, 8, 12, 16, 20, 24, 32, 40, 48, then 64, 72 and 80 between large parts. Close things belong together, before any line is drawn. | Fluent steps in 4, Atlassian and Ant Design in 8, Carbon in both. |
| Focus | A 2 px ring, 2 px away from the control, following its corner. For the keyboard only. | Carbon’s and Atlassian’s ring. |
| Motion | It shows what happened and is over before anyone waits: 100 ms for a state, 220 for a mark that glides to a new place, 200 to open, 150 to close, 300 for a sheet. Things arrive fast and slow down. Content that people came to read never slides. All of it is off when the device asks for less motion. | Carbon’s and Atlassian’s timings. The gliding marks, the give of a held button and the sheet follow Apple’s way of answering the hand. |

## Taken and left out

### Apple Human Interface Guidelines

- **Taken:** The see-through bar, only where controls float over content.
- **Taken:** 44 px to touch, no thin weights, one meaning for each color.
- **Taken:** A row of segments whose fill glides, a sheet that follows the finger, controls that give a little when held.
- **Left out:** Glass on cards and content, the San Francisco fonts, rules for single devices.

### Google Material Design 3

- **Taken:** Every fill has its own text color, state layers, nested corners.
- **Taken:** Surfaces told apart by tone.
- **Left out:** Colors generated for each user, shapes that morph, 45 color roles, full pills.

### Microsoft Fluent 2

- **Taken:** Two-part shadows, the 4 px step, layouts that move and reflow.
- **Taken:** Accent only on small areas.
- **Left out:** A thicker edge for focus, 4 px corners, text as small as 10 px.

### IBM Carbon

- **Taken:** Tables with a fixed row height, layers that step in tone, short working motion.
- **Taken:** Status needs two signs.
- **Left out:** Light weight 300, seven button sizes, 12 and 14 px text.

### Atlassian Design System

- **Taken:** Role names for color, a second sign for what is picked, lighter means higher in Dark.
- **Taken:** A focus ring that follows the corner.
- **Left out:** 14 px body text, flat cards with borders, a color of its own for new features.

### Ant Design

- **Taken:** One main button in a group, errors beside their field, numbers of equal width.
- **Taken:** Restraint: color only informs or guides.
- **Left out:** Outlined, dashed and ghost buttons, 12 color families, 14 px text.
