A list of a page's sections that marks the one being read. Optional, and drawn in one of two ways from the same list.

- `line` (default): a straight rail beside the text. Takes any number of sections, and second-level ones are indented.
- `arc`: a big shallow arc that turns as the page scrolls. The section being read sits at its rightmost point, on a yellow stretch; what has passed is a thicker line. Best with 4 to 20 sections and labels of one to three words, because a long label is cut with an ellipsis.

You provide `items`, each with the `id` of a section on the page and a short `label`; `level: 2` marks a sub-section. In plain HTML, write the list and start it:

```html
<nav class="lc-spy lc-spy-arc" aria-label="On this page">
  <p class="lc-spy-title">On this page</p>
  <ol class="lc-spy-list">
    <li><a class="lc-spy-link" href="#first">First</a></li>
    <li><a class="lc-spy-link lc-spy-sub" href="#more">More</a></li>
  </ol>
</nav>
<script>Lichen.spy(document.querySelector('.lc-spy'));</script>
```

Use `lc-spy-line` for the straight one. `Lichen.spy()` is in `bundle.js` and works without React. Without it, the list is still a plain list of links.

Place it in a column of its own beside the content, 220px wide or more for the line and 260px or more for the arc, in a grid or flex row as tall as the content. It sticks by itself, below the scroller's `scroll-padding-top`. The arc is 560px tall at most; change that with `--lc-arc-height`.

- **Phones.** Below 768px either kind becomes one button at the bottom of the screen that names the current section and opens the list. There is no arc on a phone: beside a column of text there is no room for it. `compact` forces the button on or off.
- **Equal steps.** Sections sit the same distance apart on the arc, however long they are. It shows order and place, not length or time.
- **Current section:** a `clay` mark at weight 600 on the rail, a `clay` fill on the arc and in the phone's list, and `aria-current` for screen readers.
- **Keyboard.** Every section is a link. On the arc, Tab turns it to the focused one. After Enter the focus moves to that section.
- With reduced motion the page and the arc jump to their place and don't glide.
