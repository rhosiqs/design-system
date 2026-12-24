Up to three series along a numeric axis.

You provide `x`, `series` (`name` and `values`), `xTicks`, `yTicks`, `xLabel`, `yLabel` and `label`, a sentence that says what the chart shows, for screen readers. `markAt` puts markers only at some values of `x`. Each series has its own color and marker shape, and its name stands at the end of its line, so there is no legend. Names that would touch move apart by themselves; `dy` moves one by hand, and `style` (1 to 3) picks a color and shape. `doc` draws it for an A4 page.
