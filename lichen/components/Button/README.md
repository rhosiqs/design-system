Starts an action. The fill says which kind of action it is, and no button has a border.

- `yellow`: the main action of a screen or dialog. One at a time.
- `blue`: a useful second action, such as opening details.
- `green`: something that is now saved or confirmed, or the act of confirming it.
- `neutral` (default): everything else.
- `quiet`: no fill, for Cancel and similar.
- `red`: deletes or ends something. Say what in the label.

You provide the label as children, `onClick`, and optionally `icon` (an Icon name). The label is one or two words and starts with a verb. The button is 36px tall to look at and 44px tall to touch, so leave `space-2` between rows of buttons.

Unavailable: set `disabled`. The fill turns `raised` and the label `disabled`. Say why nearby.
