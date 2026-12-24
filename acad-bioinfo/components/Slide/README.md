The empty slide that all the others are built on: ground, title, source line and page number.

You provide `title`, `number`, `source` and children, placed on a 1920 by 1080 canvas with lengths as `calc(56 * var(--u))`. Content goes between 150 and 1004 from the top, and 56 from either side.

A title that fits on one line is 42 pt. A longer one turns to 34 pt by itself and takes two lines; pass a list of two lines to choose where it breaks. Nothing below it moves.
