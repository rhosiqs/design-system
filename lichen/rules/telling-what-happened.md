# Telling what happened

Things that say how it went, or ask before going on. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Banner](#banner) · [Status pill](#status-pill) · [Progress bar](#progress-bar) · [Dialog](#dialog)

## Banner

Tells people something about the page they are on.

### Kinds, and when to use each

- **Blue:** information.
- **Green:** something worked.
- **Yellow:** needs attention soon. The ground stays neutral, and only the icon is yellow.
- **Red:** something failed.
- **Neutral:** a plain note.

### Parts and sizes

- 12 above and below, 16 at the sides, 12 between the parts, `radius-md`. The neutral and the yellow one are `raised`.
- **Icon:** 22, beside the first line. The information sign for blue and neutral, the check for green, the alert sign for red. In the yellow one the alert sign is 18, inside a round of 24 in `yellow`.
- **Title:** in `body` at weight 600, and the text below it in `body`. A short note can go without a title.
- **At the right:** one [button](actions.md#button) if there is something to do, and a cross to close it if it can be closed. The cross is an [icon button](actions.md#icon-button) without a fill.

### How it behaves

- Every kind has its own icon and says what happened in words, so the color is never the only sign.
- Show one at a time where you can.
- A red banner is read aloud at once. The others wait for a pause.

### Do and don't

- **Do:** “Upload failed. The file is larger than 50 MB.” with a button “Try again”.
- **Don't:** a yellow ground across the page.

## Status pill

Shows the state of something in a word or two. It can't be pressed.

### Kinds, and when to use each

- **Green:** saved or done.
- **Blue:** under way.
- **Yellow:** a mode that is on.
- **Red:** failed.
- **Neutral:** the rest.
- **Overlay:** on top of the user's own content, such as a photo. It looks the same in both themes.

### Parts and sizes

- 28 tall and fully round, 12 at the sides, the word in `button`, on one line.
- An icon is optional. It is 18, 6 before the word.

### How it behaves

- Never show a state by color without the word.
- It doesn't react to the pointer, so nobody takes it for a button.

### Do and don't

- **Do:** “Saved” with a check, “In review”, “Locked” with a lock.
- **Don't:** a green dot with nothing beside it.

## Progress bar

Shows how far along something is.

### Parts and sizes

- What is happening at the left in `label` and `text-secondary`, and how far at the right in `text` at weight 600: “62%” or “24 of 24”.
- 8 below them a track of 8 in `line`, fully round.

### States

- **Under way:** the fill is `yellow-mark`.
- **Complete:** the fill is `green-mark`.

### How it behaves

- If the length is unknown, say what is happening in words instead.
- Name and value are read aloud.

### Do and don't

- **Do:** “Uploading 24 files, 62%”.
- **Don't:** a bar that fills up without meaning anything.

## Dialog

Asks one question that has to be answered before going on.

### Parts and sizes

- 440 wide, and never closer than 16 to the sides of the window. `surface`, `radius-lg`, `space-5` inside, `shadow-float`.
- The page behind it lies under `scrim`.
- The question in `title`, the text 8 below in `body`, and the buttons 20 below that, at the right, 8 apart.

### How it behaves

- The title is the question and the buttons are the answers (“Keep it”, “Delete”), never “Yes” and “No”.
- The main action goes last.
- Nothing behind it can be used while it is open.
- Escape closes it. A click outside closes it too, but only where you decide that it may.

### Keyboard and touch

- **Keyboard:** the focus moves into the dialog, stays there until it closes, and then goes back to where it was.
- **Touch:** wrapped rows of buttons are 12 apart.

### Do and don't

- **Do:** “Delete this report?” with “Keep it” and a red “Delete”.
- **Don't:** “Are you sure?” with “Yes” and “No”.
