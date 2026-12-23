# DocPage

A4 內文頁：`bg` 底、18mm 頁邊距、背景裝飾與可選頁尾。

- 使用者提供：`decor`（`a`｜`b`｜`c`，同一份文件輪替使用，避免連續兩頁同款）、`footer`（`{running, page}`）、children（內文）。
- 內文第一個元素通常是 `SectionTitle`，且 `SectionTitle` 的 `variant` 要與 `decor` 相同（A 配 A）。
- 寬度跟著容器走（比例固定 210:297），列印時為 210mm。
- 不要在內文頁使用 `frame` 外框；外框只給封面與目錄。
