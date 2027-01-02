<div align="center">

<h1>acad-gene-simple</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-gene-simple-v2.1.0/acad-gene-simple"><img src="https://img.shields.io/badge/version-v2.1.0-2680c2" alt="Version 2.1.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="Four slides in acad-gene-simple: a cover, a chart, a comparison and a workflow, with deep green titles and light green and beige boxes on pale gray"></p>

</div>

Deep green titles on pale gray, with light green and beige boxes, a stripe in the colors of the four bases along the top edge, and one small double helix in the middle. acad-gene-simple is a system for academic slides and reports on genes and plants: 17 slide layouts, A4 pages with a cover and contents, very large type, and very little decoration.

**The name:** `acad` marks the systems made for academic work, and gene simple comes from simple gene, the system before it. This is the second version of simple gene: the main colors, the A T C G stripe, the double helix and the rounded type are kept, and everything else is designed anew.

## PowerPoint template

A 16:9 slide master with 10 layouts, and 26 sample slides to copy from. Charts, tables and drawings are PowerPoint's own, so all of them can be edited. The same template comes as two files:

| file | size | take it when |
| --- | --- | --- |
| [`acad-gene-simple.pptx`](acad-gene-simple.pptx) | 26.6&nbsp;MB | You work in PowerPoint on a computer. The fonts are inside the file, so there is nothing to install. |
| [`acad-gene-simple-no-fonts.pptx`](acad-gene-simple-no-fonts.pptx) | 0.5&nbsp;MB | You have the fonts installed, need a small file, or use a program that ignores fonts inside a file, such as Google Slides, Canva or PowerPoint on a phone. See [Installing the fonts](#installing-the-fonts). |

<img src="overview.png" alt="All 26 slides of the acad-gene-simple template, from the cover to the pages with icons, type sizes and colors">

- **Layouts:** Cover, Outline, Section, Text, Chart and notes, Large figure, Comparison, Workflow, Closing, and Title only. For a volcano plot, four panels, a table, a schedule, four quadrants, a photo or a key message, copy the sample slide and replace what is on it.
- **Colors:** the theme holds the ground, green box, title and text colors, the three chart series, and a red, green and blue for anything else. Beige and gold are the two custom colors. Lighter and darker steps are PowerPoint's own, so a few differ slightly from the tokens below.
- **Photos:** drawings stand in for the photos on two slides. Right-click one and choose Change Picture.
- **Logo:** the Cover and Closing layouts keep a place for a logo, top right. If you don't need it, delete the box, and nothing else moves.
- **Fonts inside the file:** they are whole and unchanged, under the SIL Open Font License 1.1, with its text in [`OFL.txt`](OFL.txt). Some versions of PowerPoint leave them out when they save, so keep the original file.
- **The last five slides** list the icons, type sizes and colors. Delete them when your talk is done.

## Principles

- **The finding is the title.** Write "FLC falls with every week of cold", not "Results". One slide, one finding.
- **Large type, few words.** Bullets are 34 pt, the numbers beside a chart 88 pt. Nothing to read is under 24 pt; only citations and source lines are smaller, at 10 pt in gray. If it doesn't fit, cut words or split the slide.
- **Light ground, dark text.** Every page is on `ground`. Never pure white, black or a dark slide.
- **A heading never has the color of its box.** Headings are brown on a green box and green on a beige one.
- **The four base colors belong to the bases.** They are in the stripe, the tab beside the page number, the helix, and wherever an icon shows bases, and nowhere else.
- **Drawings are accents.** One double helix a slide, on centered slides only. Small icons go at the edge and never point at the text.
- **No rule under a title.** Space does that job.

## Color

| token | value | job |
| --- | --- | --- |
| `ground` | #F3F2F2 | Ground of every slide and page |
| `title` | #15301B | Titles, headings, table heads |
| `text` | #201F1D | Everything to read, table and axis lines |
| `gray-text` | #504D4D | The name of the third series in a chart |
| `source` | #7D7979 | Citations and source lines at the foot of a slide |
| `green-box` | #CFE9D4 | Callouts, the current step, abstract, a marked row |
| `brown-deep` | #5A3B0A | Headings on `green-box` |
| `beige-box` | #FFE3BF | A second box beside a green one |
| `green-deep` | #244D2E | Headings on `beige-box` and `gold` |
| `green` | #337344 | Key figures, section numbers, bullets, drawings, one strand of the helix |
| `brown` | #A06F24 | Drawings, the other strand of the helix. Never text |
| `brown-text` | #7D5411 | The second key figure, the name of the second series |
| `green-soft` | #A3C9AA | Schedule bars |
| `gold` | #FACB8D | The step under way, small fills in drawings |
| `rule` | #CFCBCB | Grid lines and lines between table rows |
| `series-1` | #337344 | First chart series, circles |
| `series-2` | #A06F24 | Second chart series, squares |
| `series-3` | #7D7979 | Third chart series, triangles; not significant; cut-off lines |
| `base-a` | #74B283 | Base A |
| `base-t` | #CE867B | Base T |
| `base-c` | #669BB8 | Base C |
| `base-g` | #C39B5F | Base G |

- `text` and `title` are at least 11:1 on the ground and on both boxes, and headings in boxes at least 7:1.
- `green` and `brown-text` are at least 5:1 on `ground`. Use them for large numbers and bold names, not for running text.
- Chart series are told apart by marker shape and by their written names as well as by color. Three at most.
- `source` is light on purpose, 3.8:1 on `ground`. Use it for citations and source lines only.

## Type

Two typefaces, both on Google Fonts and both free to use.

- **Nunito** for Latin letters and numbers, regular and bold, and italic for genes and species.
- **Chiron GoRound TC** for Traditional Chinese, regular and bold. Its round corners match Nunito's.

Slides are drawn on 1920 by 1080. PowerPoint sizes are for its standard 13.33 by 7.5 in slide. Canva sizes are worked out for a 1920 by 1080 px design.

| style | font | PowerPoint | Canva | use |
| --- | --- | --- | --- | --- |
| `closing-title` | Nunito Bold | 128 | 192 | The words on the closing slide |
| `section-title` | Nunito Bold | 118 | 177 | Title of a section |
| `cover-title` | Nunito Bold | 106 | 159 | Title of a talk, up to two lines |
| `section-number` | Nunito Bold | 95 | 142.5 | Number of a section |
| `key-figure` | Nunito Bold | 88 | 132 | One large number beside a chart |
| `message` | Nunito Bold | 80 | 120 | One sentence to remember |
| `slide-title` | Nunito Bold | 48 | 72 | Title on one line |
| `subtitle` | Nunito Regular | 37 | 55.5 | Under a centered title |
| `slide-title-two` | Nunito Bold | 34 | 51 | Title on two lines, headings of boxes |
| `slide-body` | Nunito Regular | 34 | 51 | Bullets |
| `slide-table` | Nunito Regular | 32 | 48 | Tables, bold for heads |
| `slide-box` | Nunito Regular | 30 | 45 | Text in callouts and columns, references a little smaller |
| `slide-note` | Nunito Regular | 28 | 42 | Text beside a chart, in steps and quadrants |
| `slide-small` | Nunito Regular | 24 | 36 | Captions, chart text, the presenter's row. The smallest size to read |
| `slide-number` | Nunito Bold | 24 | 36 | Page number of a slide |
| `slide-source` | Nunito Regular | 10 | 15 | Citations and source lines only |

On A4, in points: document cover 48, paper title 27, section heading 16, subheading and abstract title 14, authors 13, body, tables and chart text 12, captions, references and page number 10.5.

- A slide title that doesn't fit on one line turns to 34 pt by itself and takes at most two lines. Nothing below it moves. Cover and section titles get smaller by themselves too.
- Set `lang="zh-Hant"` on Traditional Chinese text. It has the same sizes as English.
- Gene names are italic, proteins upright capitals. Sentence case everywhere.

### Installing the fonts

Not needed for the PowerPoint template that has the fonts inside.

- **PowerPoint:** install [Nunito](https://fonts.google.com/specimen/Nunito) and [Chiron GoRound TC](https://fonts.google.com/specimen/Chiron+GoRound+TC) from Google Fonts. Bold is the real Bold of each family, so pressing B is fine.
- **Canva:** search for both fonts by name. If Chiron GoRound TC isn't there, pick another rounded font for Traditional Chinese.
- **On a web page:** `bundle.css` loads both from Google Fonts.

## Layout

- **Slides:** 56 from the left and right edge. Content sits between 190 and 1000 from the top of a 1080 canvas. Text is set from the left, except on covers, sections, key messages and closing slides, which are centered.
- **Stripe:** along the top edge of every slide, 14 high, in four equal parts, A, T, C and G. On A4 only on the cover and the first page of a paper.
- **Page number:** bottom right on a slide, bold, beside a small tab in the four base colors. Bottom center on A4, plain.
- **Logo:** top right on the cover and the closing slide, empty by default.
- **Captions:** below a figure, above a table.

## Icons

Twelve line drawings of genes and plants, in green and brown with light green and beige fills. No lab equipment, no emoji. They are listed in the Icon component, and slide 22 of the template has them ready to copy.

## Voice

Plain and exact. Titles are full findings, captions say what was measured, in what, and how many times. Give the number of replicates and what the error bars are. Say so when data are simulated or a drawing is not to scale.

## Using it

- **PowerPoint:** use the [PowerPoint template](#powerpoint-template).
- **Google Slides or Canva:** set the fonts and sizes in the table above and the colors from `tokens.json`. The template is made for PowerPoint and hasn't been tried in either.
- **Any page:** load `tokens.css` for the colors and the type classes, such as `slide-title`.
- **React 18:** load React and ReactDOM, then `tokens.css`, `components/bundle.css` and `components/bundle.js`. The components are on `window.AcadGeneSimple`; their props are in `components/index.d.ts`. A slide fills the width it is given and keeps its proportions.
- **PDF:** print the page at 100% with backgrounds on. Each slide and each A4 page becomes one sheet.

Start from `DeckTemplate` or `PaperTemplate`. All text, data and references in them are samples.

## Coming from simple gene 1.0.0

This system replaces simple gene, which is still there under its tag: [simple gene 1.0.0](https://github.com/rhosiqs/design-system/tree/simple-gene-round-v1.0.0/simple-gene-round).

- **Kept:** the ground, the light green and beige, the green and brown emphasis, the four base colors (a little softer than before), the double helix, and Nunito.
- **Gone:** 4:3 slides, the quote and timeline slides, the dots and rings, the frames, and the rules for posters, résumés and cards.
- **Components:** they have new names and props, so pages made with the old ones have to be rewritten.

## License

acad-gene-simple 2.1.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typefaces are not part of it, also where they are inside the PowerPoint template: Nunito and Chiron GoRound TC are separate works under the SIL Open Font License 1.1, listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
