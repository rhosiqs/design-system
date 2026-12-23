# FigureSlide

學術圖表投影片：左 3/5 放圖（含 Fig. 編號與圖說），右 2/5 放重點條列。

- 使用者提供：`ratio`、`title`、`kicker`、`footer`、`figure`（`Figure` 的 props：`src`、`label`、`caption`）、children（右欄重點）。
- 圖片以 `object-fit: contain` 放入，不裁切。
