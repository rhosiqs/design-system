# Charts

Drawings of numbers. All sizes are px. Colors, states and focus are in the [basics](basics.md).

[Line chart](#line-chart) · [Bar chart](#bar-chart)

**For both**

- Series take `blue-mark`, `green-mark` and `gold`, in that order, three at most. For a fourth series, split the chart.
- Blue and green are close in lightness, so color is never the only sign: names are always written out.
- `yellow-mark` points out one bar. `red-mark` marks a value out of range and is never a series.
- Gridlines are 1 in `line`, data lines 2.
- Labels are in `label` and `text-secondary`. Never color the text to match the series.
- Put charts on `surface`.
- The title is in `title`, 8 above the rest. With two or three series, a legend with their names comes next. One series needs none.
- The same data is there as a table for screen readers.
- Numbers have commas in thousands, at most two decimals, a real minus sign, and their unit.

## Line chart

Shows change over time, for one to three series.

### Parts and sizes

- 240 tall unless the page needs another height, and as wide as what it stands in.
- About five gridlines at round numbers, each with its value at the left.
- The points in time stand below. When they don't all fit, every second or third one is written, never smaller.
- Each series has its own shape: circle, square, triangle. The shapes are about 10 across, with an edge of 2 in the color of the ground, so that crossing lines stay apart. The legend shows line and shape.
- The last value of each series stands at the right end, in `button` and `text`, when the values are 20 or more apart. Otherwise none is written.

### How it behaves

- Pointing anywhere reads the nearest point in time: a thin upright line of 1 in `text-secondary`, larger shapes, and a small panel with every value.
- The panel is a tooltip: `raised`, `radius-sm`, `shadow-float`. It has the point in time on top, and for each series its shape, its value at weight 600 and its name. It stands on the side of the line that has more room.

### Keyboard and touch

- **Keyboard:** Tab reaches the chart. The left and right arrow keys go from one point in time to the next, and the values are read aloud. Escape closes the panel.
- **Touch:** a press on the chart shows the values there.

### Do and don't

- **Do:** three groups over eleven weeks.
- **Don't:** four lines in one chart, or lines told apart by color alone.

## Bar chart

Compares amounts between named things.

### Parts and sizes

- The bars lie on their side. The names stand at the left in `text-secondary`, 12 from the start of the bars.
- A bar is 16 thick, and its far end has a corner of 4. The near end is straight, on an upright line of 1 in `outline`.
- 2 between the bars of one thing, 12 between things.
- Every bar has its value at its end, 8 away, in `button`.
- The legend shows a small square of 14 for each series, with a corner of 3.

### Kinds, and when to use each

- **One series:** one bar can be pointed out, in `yellow-mark`, with its name in `text` at weight 600.
- **Two or three series:** side by side for each thing, and none pointed out.

### How it behaves

- Bars always start at zero. The longest takes the full width, unless you set a larger end for the scale.
- Negative values are not supported.

### Do and don't

- **Do:** samples by site, with one site pointed out.
- **Don't:** a scale that starts above zero to make a difference look larger.
