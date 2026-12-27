<div align="center">

<h1>simple gene</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/simple-gene-round-v1.0.0/simple-gene-round"><img src="https://img.shields.io/badge/version-v1.0.0-2680c2" alt="Version 1.0.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="A weekly greenhouse report in simple gene, with a line chart, a three-line table and two callouts"></p>

</div>

simple gene is a clean, confident visual system for academic work, with light accents. Dark ink on a pale gray and beige ground, recognized by a color stripe for the four bases A, T, C and G, and by a double helix. All other decoration uses only light green and beige. Documents, 4:3 academic slides, 16:9 standard slides and any other format follow the same rules.

## Principles

- **Content first.** All decoration sits in the `Decor` layer, under the content, and carries no information. The layout must still hold when the decoration is removed.
- **Light accents.** Large areas of color use only `green-300`, `green-200` and `accent-200` (light green, beige). Small solid dots use `green-400` and `accent-300`, rings use `green-600` and `accent-400`. At most 8 decorative elements on a page, in at most two of the four corners.
- **ATCG appears once.** `gene-a` (green), `gene-t` (red), `gene-c` (blue) and `gene-g` (gold) are used only in `GeneStripe` and `Helix`, with at most one stripe on a page. Red and blue are never a text color, a ground or an accent.
- **One thing per page.** A document page opens only one section; a slide makes only one point.

## Content and voice

- Chinese uses full-width punctuation. In mixed Chinese and English text, add no extra spaces around English words and numbers; leave that to the font.
- Titles are noun phrases, such as 「研究經歷」 (research experience) or 「實驗設計」 (experimental design), without question marks or exclamation marks. English subtitles (kickers) are all capitals, such as `SECTION TITLE` or `METHODS`.
- Numbers in a table of contents are Chinese numerals with an enumeration comma (一、二、三、). Large section numbers are two Arabic digits (01, 02).
- Figure and table numbers are the same throughout a document: 「圖 1.」 and 「表 1.」 in Chinese documents, "Fig. 1." and "Table 1." in English or academic slides. Table numbers go above the table, figure numbers below the figure.
- No emoji, and no decorative icons.

## Color

- The ground is always `bg`. The next level (image placeholders, code blocks) uses `surface`. No white cards.
- Text colors: `ink` for body text, `neutral-700` for secondary text and page numbers, `neutral-800` for secondary titles such as a school or department.
- There are only two colors for emphasized text: green `green-700` (section numbers, odd numbers in a table of contents, figure and table numbers) and brown `accent-700` (subheadings, even numbers in a table of contents, links).
- English subtitles (kickers) use `neutral-700` (5.8:1). `neutral-600` is only 3.85:1 on `bg` and can't be used for text.
- `accent` (gold) is 3:1 on `bg`. Use it only for shapes, dots or frames, never for body text.
- The frame `frame` (2px, `radius-frame`) is used only on covers, tables of contents and title slides.

## Type

- The `sans` family is Nunito (Latin letters and numbers), then Noto Sans TC (Traditional Chinese). Both are on Google Fonts and built into Canva, so web pages, Canva and Word can all produce the same layout.
- In Canva, use **Nunito** for English and numbers, and **Noto Sans TC** for Chinese. For rounder Chinese, use Canva's built-in **源泉丸ゴシック** (GenSen Rounded) instead. It is also based on the Source Han letterforms and has similar widths, so the layout stays much the same after the change.
- Weights: **only two, and a title is always heavier than body text**. Regular (400) for body text, captions, footers and small labels. Bold (700) for all titles, subheadings, table of contents entries, table heads, figure and table numbers and English subtitles. In Canva that means pressing **B** or not pressing **B**; there is no need to look for a weight in between.
- Chinese titles have wider letter-spacing: 0.08–0.12em for ordinary titles, 0.2em for large centered titles, 0.4em for the title of a table of contents. Body text has 0.02em.
- **A4 documents** (canvas 794×1123, the same as Canva's A4): `doc-display` 64, `doc-name` 48, `doc-section` 36, `doc-toc` 26, `doc-h3` 20 (brown `accent-700`), **`doc-body` 14** with line height 1.8, `doc-caption` 12.
- **Slides** (1920×1080 for 16:9, 1440×1080 for 4:3; both have the same height and share their sizes. A canvas 1080 high equals 540pt in PowerPoint, so px ÷ 2 = pt, and the values are also the same as in a 1920×1080 Canva presentation): `slide-display` 120 (60pt; 104 for 4:3), `slide-section` 112 (56pt), `slide-title` 80 (40pt), `slide-h3` 64 (32pt), **`slide-body` 56 (28pt)**, `slide-caption` 44 (22pt), `slide-kicker` 32 (16pt), `slide-footer` 28 (14pt).
- Slide sizes are set to be readable from the back of a large lecture room. Text the audience has to read (body text, captions, tables, references) can't be smaller than `slide-caption` (22pt). Only supporting information, such as English subtitles and footers, may be smaller.

## Spacing and corners

- Spacing steps: `space-1` 6 → `space-2` 10 → `space-3` 14 → `space-4` 18 → `space-5` 24 → `space-6` 40 → `space-7` 56 → `space-8` 64. The A4 page margin is `page-margin` (18mm).
- Corners: `radius-xs` for the color stripe, `radius-sm` for callouts and images, `radius-frame` for frames, `radius-pill` for labels. Everything else has square corners.
- No shadows. Levels are told apart by ground color (`bg`, `surface`, `green-100`, `accent-100`) and a 1px `divider`.

## Three main uses

### 1. Documents (A4)

- Page order: `DocCover` → `Toc` → body pages `DocPage`.
- The decoration of body pages, `decor`, rotates between `a`, `b` and `c`, paired with the `SectionTitle` of the same letter (A is numbered, B has a dot, C is centered).
- Body pages have no frame. The footer is `PageFooter`, with the document's name and the page number.

### 2. Academic slides (4:3)

- Ratio `ratio="4:3"` (1440×1080). Body text is 56px (28pt), about 22 full-width characters a line, with at most 5 bullets.
- Common pages: `TitleSlide` → `SectionSlide` → `ContentSlide`, `FigureSlide` → references (`References` inside `ContentSlide`) → a closing `TitleSlide`.
- Data always go in `DataTable` (a three-line table) and `Figure`. A table on a slide has at most 4 columns and 5 rows; put the full data in a handout or an appendix.

### 3. Standard slides (16:9)

- Ratio `ratio="16:9"` (1920×1080). Body text is 56px (28pt), with at most 5 bullets. Prefer two columns with `columns`, or `FigureSlide`, over a full page of text.
- The default decoration is `quiet`; section pages use `a` or `c`. The dot pattern of `b` would run into the title at the top left, so slides don't use it.

### Slide template

- `DeckTemplate` is a complete template of 18 slides, in this order: cover, table of contents, section page, one column, two columns, three columns, four quadrants, data table, bar chart, line chart, timeline, full-bleed image, image with key points, comparison of two images, quote, key conclusion, references, closing. The layouts are the same in 4:3 and 16:9.
- To add a slide, copy the closest one in the template and change its content. Don't start from a blank page.

### 4. Other formats (posters, résumés, certificates, business cards and so on)

- Use the same tokens: `bg` for the ground, `ink` for text, the `sans` family, and only `green-700` and `accent-700` as accents.
- Keep only one `GeneStripe` as the identifying mark, and add one `Helix` if needed. Pick one `Decor` preset for decoration. `Decor` is measured in units of 1/210 of the short side, so its proportions hold at any ratio.
- For large formats, such as an A1 poster, scale the type sizes up evenly and keep the line heights and letter-spacing in proportion.

## Icons and logos

- The system has no icon set and no logos. An institution's logo goes in `Emblem`, using only the real image file; never draw or imitate one.
- When an icon is needed, use a single-color line icon in `ink` or `green-700`, with a line weight close to that of the text.

## Using it

- `tokens.css` is generated from `tokens.json` and holds every color, space, corner and type size. Load `tokens.css` first, then `components/bundle.css`; without it, the components have no colors.
- The components need React 18: load `components/bundle.js` after React and ReactDOM. The components are on `window.SimpleGene`, and their props are in `components/index.d.ts`.
- For the text styles alone, load `tokens.css` and use classes such as `doc-body` and `slide-title` directly. The fonts are loaded by `bundle.css`, so in this case load them from Google Fonts yourself.
- The components' notes and sample text are in Traditional Chinese.

## Notes

- The fonts (Nunito, Noto Sans TC) load online from Google Fonts, and no font files are included. Before working offline or exporting a PDF, check that the fonts have loaded.

## License

MIT, © 2026 Rhosiqs. See [`LICENSE`](LICENSE). The fonts keep their own licenses, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
