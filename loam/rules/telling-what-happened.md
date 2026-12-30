# Telling what happened

How the page answers. All sizes are px. After each rule, in brackets, stands the guideline it leans on, or “Own choice”.

[Message](#message) · [Toast](#toast) · [Progress bar](#progress-bar) · [Spinner](#spinner) · [Skeleton](#skeleton) · [Empty state](#empty-state)

## Message

What happened or what to know, right where it matters. It stays until it is settled.

### Kinds, and when to use each

- **Saved:** Done, and where people look for it.
- **Careful:** Still fine, but something needs attention.
- **Failed:** What went wrong and how to go on.
- **Note:** Good to know. Use few of these.

### Parts and sizes

- A 22 sign, 9 to the text, 12 of padding.
- A gray strip with a solid sign of 22 in its color. Corners of 9. *(Own choice, so a wide color always means picked)*
- Bold for what happened, then one short sentence. *(Atlassian: a title, then the description)*
- Two lines at most, and one link or button. A form’s list of errors may be longer. *(Carbon)*
- As wide as the thing it is about, above it. *(Atlassian: in the part it is about)*

### How it behaves

- Stays until the matter is settled. A cross only when it may be ignored. *(Carbon)*
- A failure is read aloud at once, the others when there is a pause. *(Own choice)*
- Says how to go on, and never blames. *(Atlassian)*
- One message for one matter. Three at once become one with a list. *(Own choice)*
- About one field only: use the field’s own error line. *(Carbon, Atlassian)*
- The words alone make clear if it is good or bad. *(Atlassian)*

### Depth, motion, keyboard and touch

- **Depth:** Flat. It belongs to the page. Its sign brings the color.
- **Motion:** Opens in 220 ms and pushes the content down once.
- **Keyboard:** Only its link and its cross are stops.
- **Touch:** The link has 44 px.

### Do and don’t

- **Do:** “Not sent. The network is gone.” with “Try again”. What, why, and the way on.
- **Don’t:** “Error. Something went wrong (code 500).” What did, and what now?

## Toast

A short word that something worked. It comes by itself and leaves by itself.

### Kinds, and when to use each

- **Plain:** Leaves after seven seconds.
- **With Undo:** Stays until it is closed or the next page opens.
- **Working:** Changes into “Sent” or “Failed” when it is over.

### Parts and sizes

- 50 high, a sign, a few words, one action.
- 50 high with one line, up to 360 wide, corners of 14. *(Own choice)*
- At the bottom right, 24 from the edges. On phones above the bottom bar, at full width less 16. *(Fluent: one place, always the same)*
- One line, about 60 letters. *(Fluent)*
- One action, in one or two words. *(Carbon, Fluent)*

### How it behaves

- With an action it never leaves by itself. *(Carbon)*
- Never takes the focus, and is read aloud in a pause. *(Own choice)*
- New ones push the older ones up, three at most. *(Fluent: four at most)*
- What it says can also be found elsewhere. *(Carbon)*
- Failures that need an answer are messages, not toasts. *(Fluent)*
- Plain ones leave after seven seconds. The time stops while the pointer or the focus is on them. *(Fluent)*

### Depth, motion, keyboard and touch

- **Depth:** Floating, on dense glass, because it may lie over anything.
- **Motion:** Comes up 12 px and fades in over 200 ms, leaves in 150. Older ones move up smoothly.
- **Keyboard:** Never takes the focus. Undo can be reached with Tab while it is there.
- **Touch:** Pushing it to the side closes it. Holding it stops the time.

### Do and don’t

- **Do:** “Lot deleted” with “Undo”. Done, and a way back.
- **Don’t:** “Your card was refused” in a toast. Gone in seven seconds, and nobody saw it.

## Progress bar

How far something is, when that can be known.

### Kinds, and when to use each

- **With words:** When it is what people wait for.
- **As a level:** How much of a whole is used. Doesn’t move by itself.
- **Unknown:** Moves along until the length is known.

### Parts and sizes

- 8 high, the label above, the figures below.
- 8 high, or 4 in cards and rows. Round ends. *(Carbon)*
- The part done has the main action’s color, the rest is gray. *(Own choice)*
- The label above doesn’t change while it runs. The figures below do. *(Carbon)*
- At least 48 long. *(Carbon)*

### States

- **Going**
- **Done:** Green, and a word.
- **Failed:** Stops where it was.

### How it behaves

- Only ever goes forward. *(Carbon)*
- For anything over five seconds. Shorter: a spinner. *(Carbon)*
- Can be stopped with a button beside it when it takes long. *(Own choice)*
- The rest of the page stays usable. *(Carbon)*
- Read aloud at the start, each quarter, and at the end. *(Own choice)*
- For steps people take themselves, use Steps. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The track is set in, the part done is flat in it.
- **Motion:** The bar moves to each new value in 200 ms. When the length is unknown, a part of 40% passes every 1.4 s.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Not pressable.

### Do and don’t

- **Do:** “Sending counts.csv. 62%, 1.2 of 2 MB”. How far, of how much.
- **Don’t:** An almost full bar with “Almost there!”. At 99% for a minute. Nobody believes the next one.

## Spinner

Something is being done, and nobody can say how long.

### Kinds, and when to use each

- **In a part of the page:** In the middle of what is loading.
- **In a button:** In place of the icon, and the label changes.

### Parts and sizes

- 28 across with its words beside it.
- 28 across on the page, 18 in buttons and fields. *(Own choice)*
- A quarter of a ring in the link color on a gray ring. *(Own choice)*
- After three seconds words come beside it, saying what is being done. *(Fluent)*
- One for each part of the page at most. *(Own choice)*

### How it behaves

- Comes only after one second. Shorter waits show nothing. *(Fluent)*
- When it can be measured, use a progress bar. *(Fluent)*
- For content that is about to fill a page, use a skeleton. *(Carbon)*
- The parts that aren’t loading stay usable. *(Fluent)*
- After ten seconds it says that it takes longer, and offers to stop. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat.
- **Motion:** One turn a second, always the same speed. With less motion: a slow fade.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Not pressable.

### Do and don’t

- **Do:** A spinner with “Counting seeds…”. Says what is being done.
- **Don’t:** Three spinners side by side. Three at once make a page nervous.

## Skeleton

The gray outline of content that is on its way, so nothing jumps when it comes.

### Kinds, and when to use each

- **Card:** Picture and lines in their places.
- **Table:** As many rows as usual, up to a screen.

### Parts and sizes

- Lines of 14 high, shapes as large as what follows.
- Lines 14 high with corners of 6. Other shapes keep the size and corners of the real thing. *(Atlassian: match the shape)*
- One gray, one step darker than the card. *(Atlassian: quiet, so it isn’t read as a state)*
- Titles and buttons that are already known appear at once, not as gray. *(Carbon: not for buttons and fields)*
- Lines have different lengths, like text. *(Own choice)*

### How it behaves

- Only when a page or a part opens for the first time. *(Carbon)*
- Shorter than half a second: nothing is shown. *(Own choice)*
- Each part is replaced as soon as it is ready. *(Atlassian)*
- Read aloud once: “Loading lots”. *(Own choice)*
- Not for menus, dialogs or toasts. *(Carbon)*

### Depth, motion, keyboard and touch

- **Depth:** The gray lines are flat, on the same raised card as the real thing.
- **Motion:** A faint light passes every 1.6 s. Real content fades in over 150 ms.
- **Keyboard:** Not a stop for the Tab key.
- **Touch:** Not pressable.

### Do and don’t

- **Do:** Gray lines where the title, the text and the button will be. The card to come has the same shape.
- **Don’t:** One gray area for the whole card. One gray block, then everything jumps.

## Empty state

Stands where content will be. Says what belongs here and how to start.

### Kinds, and when to use each

- **Nothing yet:** The first visit. One main button.
- **Nothing found:** Offers a way back.
- **All done:** Good news, no button needed.
- **Failed:** What happened and how to go on.

### Parts and sizes

- A 28 sign, a title, one or two sentences, a button.
- A sign of 28, a title, one or two sentences, one button. *(Carbon: short title, body, one main action)*
- At the start of the space, centered only in small cards. *(Carbon)*
- Takes the place of the table or list, titles included. *(Carbon)*
- A drawing is optional, and never the only thing. *(Carbon)*

### How it behaves

- Says what will be here, in the words of the page. *(Carbon)*
- One main button at most, even with several empty parts on a page. *(Carbon)*
- Keeps the filters and the search in view, so people can change them. *(Own choice)*
- No jokes when something failed, and no code numbers. *(Carbon)*
- When people may not add anything, it says who can. *(Own choice)*
- Read aloud as normal text. *(Own choice)*

### Depth, motion, keyboard and touch

- **Depth:** Flat, only its button is raised.
- **Motion:** Nothing moves.
- **Keyboard:** Only its button is a stop.
- **Touch:** The button is a normal button.

### Do and don’t

- **Do:** “No lots yet”, one sentence, “Add lot”. What belongs here, and the first step.
- **No lots yet:** Add the first one, and its counts will show here.
- **Don’t:** “No data”. A dead end.
- **No data**
