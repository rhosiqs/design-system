# BarChart

長條圖：依系列分組，第一個系列用 `green-700`、第二個用 `accent`、第三個用 `neutral-500`。長條上方標示數值，格線用 `divider`。

- 使用者提供：`categories`、`series`（`[{name, values}]`，最多 3 個）、`max`（可省略，會自動取整）、`label`、`caption`。
- 只有一個系列時不顯示圖例。
