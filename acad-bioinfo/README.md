<div align="center">

<h1>acad-bioinfo</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-bioinfo-v1.2.0/acad-bioinfo"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="Version 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="Four slides in acad-bioinfo: a cover, a worked scoring matrix, a line chart and a workflow, in navy and teal on near-white"></p>

</div>

Navy type on near-white, with teal cells and one warm color for the thing you are talking about. acad-bioinfo is a system for academic slides and papers in bioinformatics, on the computing side: algorithms, matrices, scores and running times, rather than genomes. It has 15 slide layouts, A4 pages to match, and a sample deck of 22 slides that also shows the icons, type sizes and colors.

**The name:** `acad` marks the systems made for academic work, and bioinfo is short for bioinformatics. The scoring matrix of a sequence alignment gave it its look: cells, two shades apart, and one path through them.

[acad-population](../acad-population) is its sister system: the same grid and the same kinds of slide, with other fonts, colors and drawings. Each works without the other. For genomics there are [acad-exon](../acad-exon) and [acad-helix](../acad-helix).

## PowerPoint template

A 16:9 slide master with 10 layouts, and 23 sample slides to copy from. Charts, tables and drawings are PowerPoint's own, so all of them can be edited. The same template comes as two files:

| file | size | take it when |
| --- | --- | --- |
| [`acad-bioinfo.pptx`](acad-bioinfo.pptx) | 8.8&nbsp;MB | You work in PowerPoint on a computer. The fonts are inside the file, so there is nothing to install. |
| [`acad-bioinfo-no-fonts.pptx`](acad-bioinfo-no-fonts.pptx) | 0.1&nbsp;MB | You have the fonts installed, need a small file, or use a program that ignores fonts inside a file, such as Google Slides, Canva or PowerPoint on a phone. See [Installing the fonts](#installing-the-fonts). |

<img src="overview.png" alt="All 23 slides of the acad-bioinfo template, from the cover to the pages with icons, type sizes and colors, in navy and teal on near-white">

- **Layouts:** Cover, Outline, Section, Text, Chart and notes, Large figure, Comparison, Workflow, Closing, and Title only. For a matrix, four panels, a table, a schedule or a key message, copy the sample slide and replace what is on it.
- **Colors:** the theme holds the ground, panel, title and text colors, the second and third chart series, a gray, and a red, green and blue for anything else. The first series is the navy of the titles, Text 2. Lighter fills are PowerPoint's own tints of these, so a few differ slightly from the tokens below, and the third series is a little stronger, #D9542B, so that its tints give the warm boxes.
- **Fonts inside the file:** they are whole and unchanged, under the SIL Open Font License 1.1, with its text in [`OFL.txt`](OFL.txt). Some versions of PowerPoint leave them out when they save, so keep the original file.
- **The last five slides** list the icons, type sizes and colors. Delete them when your talk is done.

## Principles

- **The finding is the title.** Write "A band fills far fewer cells", not "Results". One slide, one finding.
- **Nothing to read is under 24 pt.** The page number and the names on a cover are 24 pt, and text starts at 26 pt. Only citations and source lines are smaller, at 10 pt in gray. If it doesn't fit, cut words or split the slide.
- **Light ground, dark text.** Every page is on `ground`. Never pure white, black or a dark slide.
- **One warm color.** Teal cells are the ground everything stands on. `active` and `callout` mark the step, row or path you are talking about, and nothing else.
- **Cells, not lines.** Tables, steps, outlines and plans are built from the same flat cells with a gap of 4, so few lines are needed and no frames.
- **Clean before clever.** No dashed or dotted lines, no patterns, no frames, no rule under a title. Space does that job.

## Color

| token | value | job |
| --- | --- | --- |
| `ground` | #F4F9F9 | Ground of every slide and page |
| `panel` | #DEEEED | Plain boxes and cells, abstract box |
| `callout` | #FAD8CB | Callouts, gaps, current row, page number |
| `title` | #262B5E | Titles, headings, titles of boxes, heavy table line |
| `text` | #232839 | Body text, captions, cell values |
| `text-small` | #3A4055 | Axis numbers |
| `source` | #7F7F7F | Citations and source lines at the foot of a slide |
| `head` | #BEDFD9 | Table heads, number cells |
| `active` | #F6B6A1 | Current item, cells of the best path |
| `grid` | #D6E3E2 | Grid lines |
| `rule` | #B0D1CD | Lines between rows |
| `cell-0` | #E6F1EF | Lowest values in a matrix |
| `cell-1` | #D8EBE7 | Low values in a matrix |
| `cell-2` | #BEDFD9 | Values below the middle, matches |
| `cell-3` | #97CBC3 | Values above the middle, schedule bars |
| `cell-4` | #6FB2AA | Highest values, in the icons |
| `series-1` | #262B5E | First series: circles, its name |
| `series-2` | #2F7F78 | Second series: squares, plain bars, bullets |
| `series-3` | #CF5636 | Third series: triangles, line of the best path |
| `series-2-text` | #1F625C | Name of the second series |
| `series-3-text` | #A83F22 | Name of the third series |

- `title` and `text` are at least 7:1 on every fill they are used on, and `text-small` is 9.7:1 on `ground`.
- Series are told apart by marker shape and by their written names as well as by color. Three at most.
- The names of the second and third series are set in `series-2-text` and `series-3-text`, which are darker than the lines.
- A matrix has seven steps from `cell-0` to `cell-3`. The numbers stand in the cells, so nobody has to read a shade.
- `title` and `series-1` are the same navy, and so are `head` and `cell-2` the same teal; they are separate tokens so that each can change alone.
- `source` is light on purpose, 3.8:1 on `ground`. Use it for citations and source lines only.

## Type

One typeface for Latin text and one for Chinese. Both are on Google Fonts and free to use.

- **DM Sans** for all Latin text: Bold for titles and heads, Regular for text. SemiBold appears only on A4 and in chart labels.
- **Noto Sans TC** for Traditional Chinese: Bold for titles, Regular for text.

Slides are drawn on 1920 by 1080. PowerPoint sizes are for its standard 13.33 by 7.5 in slide. Canva sizes are worked out for a 1920 by 1080 px design.

| style | font | PowerPoint | Canva | use |
| --- | --- | --- | --- | --- |
| `cover-title` | DM Sans Bold | 72 | 108 | Cover, two lines |
| `cover-title-short` | DM Sans Bold | 82 | 123 | Cover, three short lines |
| `cover-title-long` | DM Sans Bold | 64 | 96 | Cover, four lines |
| `subtitle` | DM Sans Regular | 36 | 54 | Under a cover, section or message |
| `name` | DM Sans Regular | 24 | 36 | Presenter, institute, date |
| `section-number` | DM Sans Bold | 88 | 132 | Number of a section |
| `section-title` | DM Sans Bold | 100 | 150 | Title of a section |
| `message` | DM Sans Bold | 72 | 108 | Key message |
| `slide-title` | DM Sans Bold | 42 | 63 | Title on one line |
| `slide-title-long` | DM Sans Bold | 34 | 51 | Title on two lines, titles of columns and steps |
| `slide-heading` | DM Sans Bold | 30 | 45 | Titles of callouts, table heads |
| `slide-body` | DM Sans Regular | 30 | 45 | Bullets, callouts, tables |
| `slide-small` | DM Sans Regular | 26 | 39 | Captions, chart text, references |
| `slide-number` | DM Sans Bold | 24 | 36 | Page number |
| `slide-source` | DM Sans Regular | 10 | 15 | Citations and source lines |

On A4, in points: paper title 24, section heading 20, abstract title 15, subheading 14, authors 13, body, tables and captions 12, notes 10.5.

- Set `lang="zh-Hant"` on Traditional Chinese text. A Chinese slide title is 40 pt.
- Sentence case everywhere. Superscripts and subscripts are the only other thing under 24 pt.

### Installing the fonts

Not needed for the PowerPoint template that has the fonts inside.

- **PowerPoint:** install [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) from Google Fonts. Bold is the real Bold of each family, so pressing B is fine. If the list also shows names with a size, such as `DM Sans 24pt`, leave those.
- **Canva:** DM Sans is there under its own name. Noto Sans TC is called 思源黑体.
- **On a web page:** `bundle.css` loads both from Google Fonts.

## Layout

- **Slides:** 56 from the left and right edge. Content sits between 150 and 1004 from the top of a 1080 canvas. Text is set from the left, except on section, key message and closing slides, which are centered. There is no frame and no card around a page, so the room goes to larger text and figures.
- **Page number:** bottom right on a slide, in the last cell of a small matrix, flush with the corner. Bottom center on A4, plain. Nothing else goes in that corner.
- **Cover:** a few cells of a matrix run out through the bottom right corner. They take about 1% of the slide and can be left out.
- **Boxes:** square corners, one fill, no outline and no shadow.
- **Captions:** below a figure, above a table.

## Icons

Twelve drawings made from the same cells as the pages, with `active` for the one that matters. No lab equipment, no emoji. They are listed in the Icon component.

## Voice

Plain and exact. Titles are full findings, captions say what was counted and for which input. State the scores of an alignment beside it, and give running times as O(mn) with every letter explained. Say so when data are simulated.

## Using it

- **PowerPoint:** use the [PowerPoint template](#powerpoint-template).
- **Google Slides or Canva:** set the fonts and sizes in the table above and the colors from `tokens.json`. The template is made for PowerPoint and hasn't been tried in either.
- **Any page:** load `tokens.css` for the colors and the type classes, such as `slide-title`.
- **React 18:** load React and ReactDOM, then `tokens.css`, `components/bundle.css` and `components/bundle.js`. The components are on `window.AcadBioinfo`; their props are in `components/index.d.ts`. A slide fills the width it is given and keeps its proportions.
- **PDF:** print the page at 100% with backgrounds on. Each slide and each A4 page becomes one sheet.

Start from `DeckTemplate` or `PaperTemplate`. All text, data and references in them are samples.

## License

acad-bioinfo 1.2.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typefaces are not part of it, also where they are inside the PowerPoint template: DM Sans and Noto Sans TC are separate works under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
