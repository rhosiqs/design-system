The empty slide that all the others are built on: ground, title, source line and page number.

You provide `title`, `number`, `source`, `decor` and children, placed on a 1920 by 1080 canvas with lengths as `calc(96 * var(--u))`. Content goes between 190 and 940 from the top, and 96 from either side.

A title that fits on one line is 42 pt. A longer one turns to 32 pt by itself and may take two lines. Nothing below it moves. `strip` draws the thin ground line along the bottom edge; the content keeps its place with or without it.
