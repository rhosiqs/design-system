<div align="center">

<h1>loam</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/loam-v1.1.1/loam"><img src="https://img.shields.io/badge/version-v1.1.1-2680c2" alt="版本 1.1.1"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="loam 的種子庫頁面，淺色與深色並列：田野圖畫上方有玻璃頂列與玻璃選單，下面是折線圖卡片、選取一列的清單與按鈕"></p>

</div>

給日常頁面的一種沉穩樣貌。loam 是通用的介面系統，淺色深色都有，適合網站、App、儀表板與各種工具。石油綠給最該做的那一件事，蜂蜜黃給選取的東西，陶土色給數量。光從上方來，玻璃浮在頁面上，用小小的動態說明剛才發生了什麼。

它是一套規則、顏色與尺寸。規則說明 58 種元素的外觀與行為，不規定怎麼寫程式，所以任何工具或框架都能用。

## 這裡有什麼

| 部分 | 內容 |
| --- | --- |
| [`rules/`](rules/README.md) | 規則：基本規則、立體與玻璃、頁面版面，以及分成 8 組的 58 種元素（英文） |
| [`tokens.json`](tokens.json) | 所有顏色、尺寸、陰影、玻璃與時間，淺色深色都有 |
| [`tokens.css`](tokens.css) | 同樣的內容，寫成 CSS 變數 |
| [`example/`](example) | 展示整套系統的一個頁面，大部分可以直接操作 |
| [`fonts/`](fonts) | 兩種字型與它們的授權 |

## 範例頁，有字型與沒有字型

`example/` 裡的頁面只是範例：用 HTML、CSS 與少量程式做出 loam 的其中一種方法，規則完全不依賴它。下載檔案後用瀏覽器打開即可。

| 檔案 | 大小 | 什麼時候用 |
| --- | --- | --- |
| [`loam.html`](example/loam.html) | 4.4 MB | 希望沒有網路也顯示正確。字型就在檔案裡。 |
| [`loam-no-fonts.html`](example/loam-no-fonts.html) | 0.8 MB | 想要小一點的檔案。裡面沒有字型，會從 Google Fonts 載入。 |

## 原則

- **一次只有一件最該做的事。** 每組按鈕只有一個主要動作，用石油綠，其餘都保持安靜。
- **一種顏色只做一件事。** 石油綠是主要動作，蜂蜜黃是選取的東西，陶土色是數量與種類。綠、琥珀與紅只代表已儲存、要小心與失敗。
- **絕不只靠顏色。** 選取的東西同時是粗體，再加上打勾或一條標記。狀態有自己形狀的圖示，也有文字。
- **高度有意義。** 能按的東西凸起，裝東西的地方凹下，打開的東西浮起。共六層，每層各有用途。
- **玻璃只給控制元件。** 頂列與選單會透出底下的頁面。需要久讀的文字絕不放在玻璃上。頂列後面有一條模糊帶，遮住從它周圍捲過的內容。
- **畫得低，但好按。** 按鈕高 32px，欄位高 36px，觸控範圍都是 44px。
- **所有東西都讀得清楚。** 沒有任何文字小於 15px，對比至少 4.5:1。

## 色彩

| token | 淺色 | 深色 | 用途 |
| --- | --- | --- | --- |
| `ground` | #EFF0F4 | #121315 | 所有東西的背後 |
| `surface` | #FDFDFE | #1C1C1F | 卡片、欄位、表格 |
| `float` | #FDFDFE | #26272B | 選單、對話框、側邊面板 |
| `sunken` | #E0E2E8 | #303136 | 中性按鈕、未選取的 chip、軌道 |
| `text` | #1A1B21 | #E8E9ED | 文字與圖示 |
| `text-secondary` | #484A51 | #BCBDC3 | 說明與補充資訊，字重 500 |
| `action` | #035A67 | #5EC3CE | 唯一的主要按鈕，上面放 `on-action` |
| `link` | #035A67 | #76CED8 | 連結、文字按鈕、進度條、焦點外圈 |
| `picked` | #F1C759 | #F0C967 | 選取的小東西，上面放 `on-picked` |
| `picked-tint` | #F7E4A9 | #4C3C14 | 選取的列與導覽項目 |
| `mark` | #A57710 | #E1B856 | 打勾、開關、完成的步驟、分頁（tab）底下的標記 |
| `tag` | #E8BFA8 | #6F4939 | 數量與標籤，絕不能按 |
| `saved` | #1B7730 | #7ADE8B | 小圖示，一定配文字 |
| `careful` | #BF6506 | #F5AC69 | 小圖示，一定配文字 |
| `failed` | #B51F1C | #F58F84 | 錯誤文字與它的圖示 |
| `delete` | #B51F1C | #C3352D | 刪除按鈕 |

所有顏色與各自的對比：[Basics](rules/basics.md#colors)。

## 字型

圓頭的 Google Sans Flex，中文用 Chiron GoRound TC（昭源環方）。字重 400、500 與 600。

| 樣式 | 字級 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- |
| 頁面標題 | 34 / 42 | 600 | 頁面的標題，手機上是 28 / 36 |
| 大段標題 | 26 / 34 | 600 | 頁面的一大部分 |
| 小段標題 | 19 / 26 | 600 | 卡片、對話框、小段落 |
| 內文 | 16 / 26 | 400 | 用來讀的文字 |
| 標籤 | 15 / 20 | 600 | 按鈕、標籤、選取的東西 |
| 說明 | 15 / 22 | 500 | 說明與補充資訊，用 `text-secondary` |

## 使用方式

- **任何工具：** 讀[規則](rules/README.md)，數值從 `tokens.json` 取用。
- **網頁：** 載入 `tokens.css`，寫 `var(--action)`、`var(--space-16)` 或 `var(--radius-card)`。它會跟隨裝置的淺色或深色；要指定其中一種，就在根元素設定 `data-theme="light"` 或 `data-theme="dark"`。
- **字型，線上載入：** 從 Google Fonts 載入 [Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex)（`ROND` 軸設為 100）與 Chiron GoRound TC。
- **字型，自己保存一份：** 載入 [`fonts/fonts.css`](fonts/fonts.css)，總共 2.7 MB。中文字型收錄 5,411 個常用字，較少見的字會以裝置本身的字型顯示；需要時請從 Google Fonts 取得完整版本。

範例頁已用計算與模擬瀏覽器檢查過。模糊、拖曳、捲動與觸控還沒有在真的裝置上試過。

## 想法從哪裡來

loam 參考六套公開的規範：Apple Human Interface Guidelines、Google Material Design 3、Microsoft Fluent 2、IBM Carbon、Atlassian Design System 與 Ant Design。取用的只有想法，這裡沒有它們的文字、圖示、圖片或色彩數值，它們也沒有參與製作或為 loam 背書。[How the six became one](rules/the-blend.md) 說明每一點來自哪裡。

## 授權

loam 1.1.1 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內：Google Sans Flex 與 Chiron GoRound TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
