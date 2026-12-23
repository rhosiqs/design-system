Starts an action. The fill says which kind of action it is, and no button has a border.

- `yellow`: the main action of a screen or dialog. One at a time.
- `green`: a useful second action, such as opening details or editing. It also shows that something is saved or confirmed, and then it has the `check` icon and says so: "Saved".
- `neutral` (default): everything else.
- `quiet`: no fill, for Cancel and similar.
- `red`: deletes or ends something. Say what in the label.

You provide the label as children, `onClick`, and optionally `icon` (an Icon name). The label is one or two words and starts with a verb. The button is 36px tall to look at and 44px tall to touch, so leave `space-2` between rows of buttons.

A selected chip, segment or tab is `green` too. It has squarer corners and sits in a group of its own kind, so keep Buttons out of those groups.

There is no blue button: `blue` is only for information. Code that still passes `blue` gets the `green` button.

Unavailable: set `disabled`. The fill turns `raised` and the label `disabled`. Say why nearby.
