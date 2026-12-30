# Actions

Things people press to do something. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Button](#button) · [Icon button](#icon-button)

## Button

Starts an action. The fill says which kind of action it is, and no button has a border.

### Kinds, and when to use each

- **Yellow:** the main action of a screen or dialog. One at a time.
- **Clay:** a useful second action, such as opening details or editing.
- **Green:** only for something that is now saved or confirmed. It has the check icon and says so: “Saved”.
- **Neutral:** everything else. The fill is `raised`.
- **Quiet:** no fill, for Cancel and similar.
- **Red:** deletes or ends something. Say what in the label.

There is no blue button: `blue` is only for information.

### Parts and sizes

- 32 tall to look at, 44 tall to touch. As wide as its label, with 14 at each side.
- Fully round ends, and the label in `button`, on one line.
- An icon is optional. It is 20, stands before the label with 8 between them, and sits 4 closer to the edge than a label does.
- 8 between buttons, and 12 between rows of buttons, so that their touch areas don't overlap.

### States

- **Hover:** neutral and quiet turn `line`. The colored ones get `veil`.
- **Focus:** the shared ring.
- **Unavailable:** the fill turns `raised` and the label `disabled`, whatever kind it was. A quiet one stays without a fill. Say why nearby.

### How it behaves

- The label is one or two words and starts with a verb.
- A selected chip, segment or tab is `clay` too. It has squarer corners and sits in a group of its own kind, so keep buttons out of those groups.

### Keyboard and touch

- **Keyboard:** Tab reaches it, Enter or Space presses it.
- **Touch:** 6 more above and below than what is drawn.

### Do and don't

- **Do:** a yellow “Start”, a clay “Details”, a quiet “Cancel”.
- **Don't:** two yellow buttons in one dialog. Then neither is the main one.
- **Don't:** green for an action that is still to be done, such as “Save”. Green is for “Saved”.

## Icon button

A round button with an icon and no word, for actions people already know from the icon.

### Kinds, and when to use each

- **Neutral:** does one thing at once, such as search or undo.
- **On and off:** turns something on and keeps it on until it is pressed again. It fills with `yellow` while on.

### Parts and sizes

- 32 across to look at, with an icon of 20 in the middle. 44 tall and 40 wide to touch.
- The fill is `raised`. 8 between neighbors.
- It always has a name, which is read aloud and shown on hover.

### States

- **Hover:** `line`. One that is on stays `yellow`.
- **On:** `yellow` with the icon in `on-yellow`.
- **Focus:** the shared ring.
- **Unavailable:** the icon turns `disabled` and the fill stays. The name says why: “Download, unavailable offline”.

### Keyboard and touch

- **Keyboard:** Tab reaches it, Enter or Space presses it. Whether it is on or off is read aloud.
- **Touch:** a finger can't hover, so the icon has to be clear without its name.

### Do and don't

- **Do:** a plus, a magnifier, a bin.
- **Don't:** an icon that needs explaining. Use a [button](#button) with a word.
