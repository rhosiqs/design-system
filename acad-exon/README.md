<div align="center">

<h1>acad-exon</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-exon-v1.2.0/acad-exon"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="Version 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="Four slides in acad-exon: a cover, a chart, a table and a workflow, in blue on cream"></p>

</div>

Blue ink on cream paper, with exon boxes and small plants at the edge. acad-exon is a system for academic slides and papers in plant genomics and bioinformatics: 15 slide layouts, A4 pages, charts and tables that can be read from the back row, and very little decoration.

**The name:** `acad` marks the systems made for academic work, and an exon is the part of a gene that is kept in the finished message; exon boxes carry the page numbers and the cover frame here.

[acad-helix](../acad-helix) is its sister system: the same layouts and fonts, with other colors and drawings. Each works without the other.

## PowerPoint template

A 16:9 slide master with 10 layouts, and 23 sample slides to copy from. Charts, tables and drawings are PowerPoint's own, so all of them can be edited. The same template comes as two files:

| file | size | take it when |
| --- | --- | --- |
| [`acad-exon.pptx`](acad-exon.pptx) | 9.4&nbsp;MB | You work in PowerPoint on a computer. The fonts are inside the file, so there is nothing to install. |
| [`acad-exon-no-fonts.pptx`](acad-exon-no-fonts.pptx) | 0.2&nbsp;MB | You have the fonts installed, need a small file, or use a program that ignores fonts inside a file, such as Google Slides, Canva or PowerPoint on a phone. See [Installing the fonts](#installing-the-fonts). |

<img src="overview.png" alt="All 23 slides of the acad-exon template, from the cover to the pages with icons, type sizes and colors, in blue on cream">

- **Layouts:** Cover, Outline, Section, Text, Chart and notes, Large figure, Comparison, Workflow, Closing, and Title only. For a volcano plot, four panels, a table, a schedule or a key message, copy the sample slide and replace what is on it.
- **Colors:** the theme holds the ground, callout, title and text colors, the three chart series, and a red, green and blue for anything else. Fills and lines are PowerPoint's own tints of these, so a few differ slightly from the tokens below.
- **Fonts inside the file:** they are whole and unchanged, under the SIL Open Font License 1.1, with its text in [`OFL.txt`](OFL.txt). Some versions of PowerPoint leave them out when they save, so keep the original file. Where the tables below say semibold, the template uses bold.
- **The last five slides** list the icons, type sizes and colors. Delete them when your talk is done.

## Principles

- **The finding is the title.** Write "RD29A peaks at 12 hours", not "Results". One slide, one finding.
- **Nothing to read is under 24 pt.** Only citations and source lines are smaller, at 10 pt in gray. If it doesn't fit, cut words or split the slide.
- **Light ground, dark text.** Every page is on `ground`. Never pure white, black or a dark slide.
- **Text never shares the color of the box it is in.** Titles in a callout are in `title`, not in a darker shade of the box.
- **Drawings are accents.** One small drawing on a slide, two on a cover, always at the edge, never pointing at the text. A slide that a figure or a table fills has none.
- **No rule under a title.** Space does that job.

## Color

| token | value | job |
| --- | --- | --- |
| `ground` | #F9F3E3 | Ground of every slide and page |
| `title` | #2F3E94 | Titles, headings, callout titles |
| `text` | #262C4A | Body text, page numbers |
| `text-small` | #343A57 | Captions, axis numbers |
| `source` | #83859A | Citations and source lines at the foot of a slide |
| `name-bar` | #2F3E94 | Behind the presenter's name |
| `on-name-bar` | #FDF6E3 | Text on `name-bar` |
| `callout` | #F7DE9B | Callouts, the current step, page number fill |
| `abstract` | #FBEBB8 | Abstract box on A4 |
| `frame` | #8E9FD7 | Cover frame |
| `rule` | #DCD4C0 | Lines between table rows |
| `outline` | #2F3E94 | Drawing outlines, heavy table lines, bullets |
| `fill-light` | #D5DEF6 | Drawings, exons, schedule bars |
| `fill-mid` | #A9BAEA | Drawings |
| `fill-pale` | #FDFAF1 | Drawings |
| `series-1` | #3F53BE | First chart series, circles |
| `series-2` | #B56A12 | Second chart series, squares |
| `series-3` | #83859A | Third chart series, triangles; not significant |
| `axis` | #8B8A93 | Zero line, cut-off lines |
| `grid` | #E3DCCB | Grid lines |

- `title`, `text` and `text-small` are at least 7:1 on `ground`, `callout` and `abstract`.
- `text-small` is close to `text` on purpose: small text needs more contrast, not less.
- Chart series are told apart by marker shape and by their written names as well as by color. Three at most.
- `frame`, `rule`, `grid` and the fills are never used for text. `title`, `name-bar` and `outline` are the same blue; they are separate tokens so that each can change alone.
- `source` is light on purpose, 3.3:1 on `ground`. Use it for citations and source lines only.

## Type

Two typefaces, and a third for Chinese. All are on Google Fonts, and all are free to use.

- **Aleo** for titles, regular and bold.
- **Source Sans 3** for everything else, regular, semibold and bold.
- **Noto Sans TC** for Traditional Chinese, regular and bold.

Slides are drawn on 1920 by 1080. PowerPoint sizes are for its standard 13.33 by 7.5 in slide. Canva sizes are worked out for a 1920 by 1080 px design.

| style | font | PowerPoint | Canva | use |
| --- | --- | --- | --- | --- |
| `cover-1` | Aleo Regular | 56 | 84 | First line of a cover |
| `cover-2` | Aleo Bold | 64 | 96 | Second line of a cover, key message |
| `subtitle` | Aleo Regular | 28 | 42 | Under a cover title |
| `name` | Source Sans 3 SemiBold | 24 | 36 | Presenter's name |
| `section-number` | Aleo Regular | 100 | 150 | Number of a section |
| `section-title` | Aleo Bold | 68 | 102 | Title of a section |
| `closing-title` | Aleo Bold | 100 | 150 | The words on the closing slide |
| `slide-title` | Aleo Bold | 42 | 63 | Title on one line |
| `slide-title-long` | Aleo Bold | 32 | 48 | Title on two lines |
| `slide-body` | Source Sans 3 Regular | 30 | 45 | Bullets |
| `callout-title` | Aleo Bold | 28 | 42 | Callouts, columns, steps |
| `slide-text` | Source Sans 3 Regular | 28 | 42 | Callouts, tables |
| `slide-small` | Source Sans 3 Regular | 24 | 36 | Captions, labels, references |
| `slide-number` | Source Sans 3 Bold | 24 | 36 | Page number |
| `slide-source` | Source Sans 3 Regular | 10 | 15 | Citations and source lines |

On A4, in points: paper title 24, section heading 20, abstract title 15, subheading 14, authors 13, body, tables and captions 12, notes 10.5.

- Set `lang="zh-Hant"` on Traditional Chinese text. Callouts in Chinese are 24 pt.
- Gene names are italic. Sentence case everywhere.
- Superscripts and subscripts are the only other thing under 24 pt.

### Installing the fonts

Not needed for the PowerPoint template that has the fonts inside.

- **PowerPoint:** install [Aleo](https://fonts.google.com/specimen/Aleo), [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) and [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) from Google Fonts. Bold is the real Bold of each family, so pressing B is fine.
- **Canva:** Aleo and Source Sans 3 are there under their own names. Noto Sans TC is called 思源黑体.
- **On a web page:** `bundle.css` loads all three from Google Fonts.

## Layout

- **Slides:** 96 from the left and right edge. Content sits between 190 and 940 from the top of a 1080 canvas. Text is set from the left, except on covers, sections, key messages and closing slides, which are centered.
- **Page number:** bottom right on a slide, bold, in an exon box. Bottom center on A4. Nothing else goes in that corner.
- **Cover frame:** a thin line with three exon boxes, or the plain line. Covers only.
- **Ground line:** a thin strip along the bottom edge of some slides. It is optional, and nothing moves when it is off. Tables, large figures, references and A4 pages have none.
- **Captions:** below a figure, above a table.

## Icons

Twelve line drawings of genes and plants, in `outline` with the three fills and a touch of `callout`. No lab equipment, no emoji. They are listed in the Icon component.

## Voice

Plain and exact. Titles are full findings, captions say what was measured, in what, and how many times. Give the number of replicates and what the error bars are. Say so when data are simulated or a drawing is not to scale.

## Using it

- **PowerPoint:** use the [PowerPoint template](#powerpoint-template).
- **Google Slides or Canva:** set the fonts and sizes in the table above and the colors from `tokens.json`. The template is made for PowerPoint and hasn't been tried in either.
- **Any page:** load `tokens.css` for the colors and the type classes, such as `slide-title`.
- **React 18:** load React and ReactDOM, then `tokens.css`, `components/bundle.css` and `components/bundle.js`. The components are on `window.AcadExon`; their props are in `components/index.d.ts`. A slide fills the width it is given and keeps its proportions.
- **PDF:** print the page at 100% with backgrounds on. Each slide and each A4 page becomes one sheet.

Start from `DeckTemplate` or `PaperTemplate`. All text, data and references in them are samples.

## License

acad-exon 1.2.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typefaces are not part of it, also where they are inside the PowerPoint template: Aleo, Source Sans 3 and Noto Sans TC are separate works under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
