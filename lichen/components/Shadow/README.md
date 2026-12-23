A soft shadow under cards, for pages where the ground alone doesn't separate them. Optional: cards have none unless you ask.

- **One card:** `lc-shadow` in plain HTML, or `shadow` on a React Card.
- **A whole page:** put `lc-shadows` on a wrapper, and every card inside gets it.
- **A card that is a link or a button:** add `lc-shadow-lift` too, as in `<a class="lc-card lc-shadow lc-shadow-lift" href="...">`. It rises 3px under the pointer. Never put it on a card that can't be pressed.

Use it for every card on a page or for none. In Dark a shadow hardly shows on a near-black ground, so most of the effect there is the light along the top edge. The shadow is decoration: it never says that something is selected or can be pressed. With reduced motion the shadow still changes on hover, but nothing moves.
