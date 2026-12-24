A tree of populations, from distances you computed elsewhere.

You provide `tree`, nested as `{ at, children }` with leaves as `{ group }`, `groups` (their names), `max`, `ticks` and `xLabel`. `at` is the distance at which two branches join, and `group` counts from 0. A branch takes the color of a group only where everything beyond it belongs to that group. Name the method in the caption, for example UPGMA.
