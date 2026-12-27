<div align="center">

<h1>composed</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/composed-v1.0.0/composed"><img src="https://img.shields.io/badge/version-v1.0.0-2680c2" alt="Version 1.0.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="A greenhouse control card in composed, shown in Dark and Light"></p>

</div>

Neutral and quiet, dark or light, so the content carries the color. composed is a restrained interface system for tools where the user's own material (photos, documents, data, media) is the point: a near-black ground (warm paper in the Light theme), warm off-white type, one muted amber for whatever is active, and two quiet secondary fills, army green and navy. Numbers that change are always set in mono.

## Principles

- **The content is the loudest thing on screen.** Chrome stays in greys; colour belongs to the user's content and to data graphics.
- **One active colour.** `amber` marks the current selection, the active mode or tab, the primary text action and the focus ring. Nothing else is amber.
- **Secondary fills, not accents.** `army-green` means kept, saved or confirmed (a saved preset, an applied change, a small "edited" dot). `navy` marks a selected surface or an info panel (a selected chip, tile or list row; a tip banner). Both are fills with `text` on top (army-green also works as a small graphic mark at 3:1), never text colours themselves.
- **Numbers are instruments.** Values, counters, measurements and slider readouts use the `readout` styles in IBM Plex Mono, so digits don't jump as they change.
- **Unavailable means greyed, not hidden.** A control that can't be used in the current context stays in place in `disabled`, not tappable, with an accessible label saying why.

## Color

| token | value | use |
| --- | --- | --- |
| `ink` | #0B0B0C | App background; letterbox around full-bleed content |
| `surface` | #161617 | Sheets, cards, chips |
| `raised` | #1F1F21 | Segmented track, icon buttons, dividers on surface |
| `line` | #2C2C2F | Hairlines, chip borders, slider and dial tracks |
| `text` | #EDEBE7 | Primary text and icons; scale ticks; primary round action |
| `text-secondary` | #A9A6A0 | Row labels, secondary actions |
| `text-muted` | #8A8781 | Captions, value labels (smallest readable text) |
| `disabled` | #55534F | Unavailable controls only |
| `amber` | #D6A64A | The one active colour |
| `army-green` | #5E6B44 | Confirm / saved fills, with `text` on top |
| `navy` | #23304D | Selected surfaces, info panels, with `text` on top |
| `channel-red` / `-green` / `-blue` | #E0605A / #6FBF73 / #5E8FE0 | Data graphics only: chart series, histograms, curves; red also marks clipping or out-of-range |

Contrast: `text` on `ink` 16:1, on `navy` 11:1, on `army-green` 4.8:1. `text-muted` on `ink` and `surface` passes 4.5:1. `army-green` and `navy` fail as text on `ink`: keep them as fills. `disabled` is deliberately below 4.5:1 and must never carry information on its own; pair it with an accessible label ("Export, unavailable offline").

## Light theme

Dark is the default; Light is the same system on a warm paper ground. Every colour token has a `light` value. Products should follow the device theme by default and offer a manual Dark / Light override.

| token | dark | light |
| --- | --- | --- |
| `ink` | #0B0B0C | #F3F1ED |
| `surface` | #161617 | #FFFFFF |
| `raised` | #1F1F21 | #E7E4DE |
| `line` | #2C2C2F | #D2CEC6 |
| `text` | #EDEBE7 | #1C1B19 |
| `text-secondary` | #A9A6A0 | #4F4C47 |
| `text-muted` | #8A8781 | #6A6761 |
| `amber` | #D6A64A | #946410 |
| `navy` / `army-green` | deep fills | pale fills (#D8DEEA / #D9DEC9) under dark text |

- `amber` darkens in Light so it still reads as text (4.5:1 on `ink`).
- Only the interface chrome changes with the theme. The user's content and anything drawn directly on top of it (overlays, guides, value pills, floating buttons) keep their Dark styling, so they read the same on any image or media.
- Where users judge colour (photo, video, colour work), Dark is the better working theme; keep the manual override for them.

## Type

Inter for interface text, IBM Plex Mono for numbers, both from Google Fonts.

- `display` 32/40 600: documentation and large headings
- `title` 17/22 600: screen titles
- `body` 14/20: row labels, settings, body copy
- `caption` 11/16: hints under controls
- `label` 10/12 600, uppercase, 0.06–0.08em tracking: value and section labels
- `readout` 13/16 mono 500: values in chips, rows and sliders
- `readout-lg` 26/30 mono 500: the value being adjusted, shown large

## Spacing and shape

4 px grid (`space-1` to `space-6`). Gutters are `space-4` on phone screens. Radii: `radius-sm` for segmented buttons, tags and thumbnails, `radius-md` for tiles and banners, `radius-lg` for sheets and large cards, `radius-pill` for chips and toggles. Touch targets are at least 44 px.

## Controls

- **Value chip**: `label` over `readout`. Idle: `text-muted` label, `text` value. Selected: both `amber` on a `navy` ground, with an `amber` top bar or border. Unavailable: both `disabled`, not focusable as a button action.
- **Dial**: for stepped values adjusted by touch. A shallow arc (a large radius, about 35° visible), never a full half-circle, so it costs little height and each notch gets about 14 px of travel. The scale turns under a fixed `amber` pointer one notch at a time, with a light haptic tick per notch where available. Major notches carry `caption` mono labels that fade toward the ends; the current value sits in `readout` (or `readout-lg`) next to the pointer. Double-tap resets. Show it only while a value is being adjusted; at rest the values sit in straight rows of value chips. Scales whose values are colours draw a gradient along the track.
- **Slider bar**: a straight bar where height is precious. The fill runs from the left end to the thumb, the parameter name sits above on the left and the value on the right, and a taller tick marks 0 on two-sided sliders. Drag or tap anywhere along it; values snap one step at a time; double-tap resets. Colour ranges show in the track instead of a fill.
- **Edit top bar**: ✕ (cancel) and an `amber` ✓ (done) on the left, the title or its chips in the middle, undo and redo in the top-right corner (redo in `disabled` until there is something to redo). Icons only, no words.
- **Hold to compare**: on any screen that edits content, a 44 px round button on the content's bottom-right corner. Press and hold to show the original (button turns `amber`, an ORIGINAL tag appears top-left); release to return to the edit.
- **Status pill**: a small `amber` pill with an icon and a `label` (e.g. LOCKED) on top of content, for a temporary mode the user set and can clear with a tap.
- **Overlay marks**: guides, grids and indicators drawn on content use `text` lines with 9 px mono values; a mark turns `amber` (with one haptic tick) only when it reaches its target. Warning outlines use `channel-red`, never `amber`, so they aren't mistaken for a selected control.
- **Segmented control**: `raised` track, selected segment `text` ground with `ink` label.
- **Toggle**: `amber` when on, `line` when off, `ink` thumb.
- **Primary round action**: `text` ring and disc on `ink`.

## Iconography

Inline line icons, 1.7–1.8 px stroke, round caps, drawn in `text` (or `amber` when the thing they open is active). No filled icons, no emoji.

## Voice

Interface copy is short and literal: "Reset color", "Not available". Editing screens carry no hint lines; the controls explain themselves. Use the field's own names and abbreviations for its settings, the way its practitioners say them; never paraphrase them.

## License

MIT, © 2026 Rhosiqs. See [`LICENSE`](LICENSE). The fonts keep their own license, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
