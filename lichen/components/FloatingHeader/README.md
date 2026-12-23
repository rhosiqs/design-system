A slim glass capsule that stays at the top while the page scrolls under it. Optional: use it in place of a plain header, not with one.

You provide `brand`, `items` (each with `label` and `href`), `current`, and optionally `actions` (Buttons or IconButtons). In plain HTML:

```html
<header class="lc-header">
  <div class="lc-header-bar">
    <a class="lc-header-brand" href="/">Name</a>
    <nav class="lc-header-nav" aria-label="Main">
      <a class="lc-header-link" href="/a" aria-current="page">First</a>
      <a class="lc-header-link" href="/b">Second</a>
    </nav>
    <div class="lc-header-actions">...</div>
  </div>
</header>
```

Put it first inside the element that scrolls, and set `scroll-padding-top: 80px` on that element, so that a link to a section doesn't land under the capsule. Set `--lc-header-width` to the width of your page's content (1280px by default).

- **The band.** A blurred band runs behind the capsule across the full width, so text can't be read above or beside it. Very large, heavy type still leaves a faint gray smudge.
- **What passes behind.** In Light the capsule is only 30% white, which is made for lichen's own colors. Text on it stays at 4.5:1 or more over every lichen color, `clay` included. Over a photo or a near-black block it can fall to 2:1, so set `strong` (`lc-header-strong`) on pages that have them. Dark holds 5:1 even over white.
- **Text on it** is `text`, never `text-secondary`. The current page is a `clay` fill at weight 600.
- **Phones.** Below 600px the capsule is 50px tall and the links scroll sideways if they don't fit. Three short links is a good limit. Put what a phone can do without in `lc-header-wide`.
- With reduced transparency, or in a browser that can't blur, the capsule is solid `surface`.
