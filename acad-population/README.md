<div align="center">

<h1>acad-population</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-population-v1.2.0/acad-population"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="Version 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="License: MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="Four slides in acad-population: a cover, a scatter chart with three leaves, a map with ancestry, and a table, in dark teal and near-black on off-white"></p>

</div>

Serif type on off-white, dark teal for titles and near-black for text, with a line-drawn leaf where it helps and blue, ochre and green kept for the groups you compare. acad-population is a system for academic slides and papers in population taxonomy: how the populations of a species differ in shape, in place and in their genes. It has 15 slide layouts, A4 pages to match, and a sample deck of 22 slides that also shows the icons, type sizes and colors.

**The name:** `acad` marks the systems made for academic work, and a population is what this one is about: a group of individuals of one species that live and breed in one place.

[acad-bioinfo](../acad-bioinfo) is its sister system: the same grid and the same kinds of slide, with other fonts, colors and drawings. Each works without the other. For genomics there are [acad-exon](../acad-exon) and [acad-helix](../acad-helix).

## PowerPoint template

A 16:9 slide master with 10 layouts, and 23 sample slides to copy from. Charts, tables and drawings are PowerPoint's own, so all of them can be edited. The same template comes as two files:

| file | size | take it when |
| --- | --- | --- |
| [`acad-population.pptx`](acad-population.pptx) | 27&nbsp;MB | You work in PowerPoint on a computer. The fonts are inside the file, so there is nothing to install. |
| [`acad-population-no-fonts.pptx`](acad-population-no-fonts.pptx) | 0.2&nbsp;MB | You have the fonts installed, need a small file, or use a program that ignores fonts inside a file, such as Google Slides, Canva or PowerPoint on a phone. See [Installing the fonts](#installing-the-fonts). |

<img src="overview.png" alt="All 23 slides of the acad-population template, from the cover to the pages with icons, type sizes and colors, in dark teal and near-black on off-white">

- **Layouts:** Cover, Outline, Section, Text, Chart and notes, Large figure, Comparison, Workflow, Closing, and Title only. For a map, four panels, a table, a schedule or a key message, copy the sample slide and replace what is on it.
- **Colors:** the theme holds the ground, box, title and text colors, the first two groups, a gray, and a red, green and blue for anything else. The green of the third group is fixed in the shapes and not in the theme, since Background 2 already has greens close to it. Lighter fills are PowerPoint's own tints of these, so a few differ slightly from the tokens below.
- **Fonts inside the file:** they are whole and unchanged, under the SIL Open Font License 1.1, with its text in [`OFL.txt`](OFL.txt). Some versions of PowerPoint leave them out when they save, so keep the original file.
- **The last five slides** list the icons, type sizes and colors. Delete them when your talk is done.

## Principles

- **The finding is the title.** Write "Leaves are narrowest in the north", not "Results". One slide, one finding.
- **Nothing to read is under 24 pt.** The names on a cover are 24 pt and text starts at 26 pt. Only citations and source lines are smaller, at 10 pt in gray. If it doesn't fit, cut words or split the slide.
- **Light ground, dark text.** Every page is on `ground`. Never pure white, black or a dark slide.
- **Three groups, three colors, three shapes.** A group keeps its color and its marker on every slide of a talk: circle, square, triangle. Its name stands beside its points, so nobody has to match a legend.
- **Drawings carry information.** A leaf on a chart slide shows a proportion, a map shows where. What is only decoration stays at the edge of the cover.
- **Clean before clever.** No dashed or dotted lines, no patterns, no frames, no rule under a title. Space does that job.

## Color

| token | value | job |
| --- | --- | --- |
| `ground` | #F8F8F5 | Ground of every slide and page |
| `box` | #E5E8D2 | Callouts, current rows, land, abstract box |
| `box-dark` | #C9D5A8 | High values in a table of shades |
| `title` | #083238 | Titles, headings, titles of boxes |
| `text` | #26261F | Body text, captions, tables |
| `text-small` | #45423A | Axis numbers |
| `source` | #9B9B85 | Citations and source lines at the foot of a slide |
| `outline` | #4B5C2F | Leaves, icons, heavy table lines, bullets |
| `grid` | #E0E0D8 | Grid lines |
| `rule` | #C9CBBA | Lines between rows |
| `leaf` | #C3D19F | Leaf fill, schedule bars |
| `series-1` | #2B6CA3 | First group: circles, its name |
| `series-2` | #B8741A | Second group: squares |
| `series-3` | #4B5C2F | Third group: triangles, its name |
| `series-1-fill` | #7DA6CC | First group in bars and pies |
| `series-2-fill` | #DDAA58 | Second group in bars and pies |
| `series-3-fill` | #90A568 | Third group in bars and pies |
| `series-1-tint` | #C9DCEE | Leaf of the first group, current bar |
| `series-2-tint` | #EBCF9E | Leaf of the second group |
| `series-2-text` | #8A5310 | Name of the second group |

- `title` and `text` are at least 9:1 on every fill they are used on, and `text-small` is at least 8:1 on `ground` and `box`.
- Groups are told apart by marker shape and by their written names as well as by color. Three at most.
- The name of the second group is set in `series-2-text`, since `series-2` itself is only 3.6:1 on `ground`.
- `grid`, `rule` and the fills are never used for text. `title` is a teal about as dark as `text`, so titles stand apart without a bright color. `outline` and `series-3` are the same green; they are separate tokens so that each can change alone.
- `source` is light on purpose, 2.7:1 on `ground`. Use it for citations and source lines only.

## Type

One typeface for Latin text and one for Chinese. Both are free to use.

- **Source Serif 4** for all Latin text. SemiBold for titles and headings, Regular for text, Bold for bold words inside text, table heads and page numbers.
- **LXGW WenKai** for Traditional Chinese: Medium for titles and bold words, Regular for text. It is a Kai face, close to neat handwriting.

Slides are drawn on 1920 by 1080. PowerPoint sizes are for its standard 13.33 by 7.5 in slide. Canva sizes are worked out for a 1920 by 1080 px design.

| style | font | PowerPoint | Canva | use |
| --- | --- | --- | --- | --- |
| `cover-title` | Source Serif 4 SemiBold | 80 | 120 | Cover, up to three lines |
| `cover-title-long` | Source Serif 4 SemiBold | 60 | 90 | Cover, four lines |
| `subtitle` | Source Serif 4 Regular | 38 | 57 | Under a cover, section or message |
| `name` | Source Serif 4 Regular | 24 | 36 | Presenter, institute, date |
| `section-number` | Source Serif 4 SemiBold | 144 | 216 | Number of a section |
| `section-title` | Source Serif 4 SemiBold | 108 | 162 | Title of a section |
| `message` | Source Serif 4 SemiBold | 80 | 120 | Key message |
| `slide-title` | Source Serif 4 SemiBold | 42 | 63 | Title on one line |
| `slide-title-long` | Source Serif 4 SemiBold | 34 | 51 | Title on two lines, titles of boxes and columns |
| `slide-body` | Source Serif 4 Regular | 32 | 48 | Bullets, callouts, tables |
| `slide-small` | Source Serif 4 Regular | 26 | 39 | Captions, chart text, references |
| `slide-number` | Source Serif 4 Bold | 26 | 39 | Page number |
| `slide-source` | Source Serif 4 Regular | 10 | 15 | Citations and source lines |

On A4, in points: paper title 24, section heading 20, abstract title 15, subheading 14, authors 13, body, tables and captions 12, notes 10.5.

- Set `lang="zh-Hant"` on Traditional Chinese text.
- Sentence case everywhere. Superscripts and subscripts are the only other thing under 24 pt.

### Installing the fonts

Not needed for the PowerPoint template that has the fonts inside.

- **Source Serif 4:** take the files from [Google Fonts](https://fonts.google.com/specimen/Source+Serif+4), not the ones from Adobe's GitHub. Both carry the same name, but Adobe's are cut for another size and run about 6% narrower, so lines would break in other places.
- **LXGW WenKai:** it is not on Google Fonts. Download `LXGWWenKai-Regular.ttf` and `LXGWWenKai-Medium.ttf` from its [author's releases](https://github.com/lxgw/LxgwWenKai/releases). "LXGW WenKai TC" on Google Fonts is a different build, with older forms of some characters.
- **In PowerPoint, choose the weight by its name.** Pick `Source Serif 4 SemiBold` and `LXGW WenKai Medium` from the font list, and don't press B on them: that adds a fake bold. B is right only on `Source Serif 4` itself, for bold words in text. If the list also shows names with a size, such as `Source Serif 4 18pt`, leave those. On a Chinese Windows, WenKai is listed as 霞鶩文楷.
- **In Canva:** Source Serif 4 is called Source Serif Pro there and has no SemiBold, so use Bold for titles. LXGW WenKai is not in Canva. On a Canva plan that lets you upload fonts, add the two files yourself.
- **On a web page:** Source Serif 4 is loaded from Google Fonts by `bundle.css`. WenKai shows only on computers that have it installed. Others show the Kai face of their system, or a plain sans serif where there is none. If a page with Chinese text is for others, add a web font of WenKai to it. Its license allows that.

## Layout

- **Slides:** 56 from the left and right edge. Content sits between 150 and 1004 from the top of a 1080 canvas. Text is set from the left, except on section, key message and closing slides, which are centered. There is no frame and no card around a page, so the room goes to larger text and figures.
- **Page number:** bottom right on a slide, bold, beside the three population symbols. Bottom center on A4, plain. Nothing else goes in that corner.
- **Cover:** a few contour lines, like a piece of a map, run out through the top right corner. They take about 1% of the slide and can be left out.
- **Boxes:** square corners, one fill, no outline and no shadow.
- **Captions:** below a figure, above a table.

## Icons

Twelve drawings of leaves, plants and field work, in `outline` with the leaf fills. No lab equipment, no emoji. They are listed in the Icon component. `Leaf` draws a plain leaf from a length and a width, so a drawing on a slide can carry a real measurement.

## Voice

Plain and exact. Titles are full findings, captions say what was measured, on how many leaves or trees, and where. Species names are italic. Say so when data are simulated or a drawing is not to scale, and name the source of a map.

## Using it

- **PowerPoint:** use the [PowerPoint template](#powerpoint-template).
- **Google Slides or Canva:** set the fonts and sizes in the table above and the colors from `tokens.json`. The template is made for PowerPoint and hasn't been tried in either.
- **Any page:** load `tokens.css` for the colors and the type classes, such as `slide-title`.
- **React 18:** load React and ReactDOM, then `tokens.css`, `components/bundle.css` and `components/bundle.js`. The components are on `window.AcadPopulation`; their props are in `components/index.d.ts`. A slide fills the width it is given and keeps its proportions.
- **PDF:** print the page at 100% with backgrounds on. Each slide and each A4 page becomes one sheet.

Start from `DeckTemplate` or `PaperTemplate`. All text, data and references in them are samples.

## License

acad-population 1.2.0 is made by Rhosiqs and released under the MIT License. See [`LICENSE`](LICENSE). The typefaces are not part of it, also where they are inside the PowerPoint template: Source Serif 4 and LXGW WenKai are separate works under the SIL Open Font License 1.1, and the map outline is from Natural Earth, in the public domain. All are listed in [`THIRD-PARTY.md`](THIRD-PARTY.md).
