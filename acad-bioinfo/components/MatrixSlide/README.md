A worked example of a global alignment: the matrix, its best path, the alignment and the scores.

You provide two sequences, `a` and `b`, and `scores` (`match`, `mismatch`, `gap`) if they are not +1, −1 and −1. The matrix and the alignment are computed here, so they always agree. Up to eight letters each can be read from the back row. Where two moves give the same score, the diagonal one is taken first, then up, then left; say so if it matters.
