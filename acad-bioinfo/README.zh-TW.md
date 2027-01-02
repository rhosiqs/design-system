<div align="center">

<h1>acad-bioinfo</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-bioinfo-v1.2.0/acad-bioinfo"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="版本 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="acad-bioinfo 的四張投影片：封面、完整的計分矩陣、折線圖與流程，近白底，藏青與藍綠色"></p>

</div>

近白底上的藏青色字，搭配藍綠色格子，再用一種暖色標示正在談的東西。acad-bioinfo 是為生物資訊（bioinformatics）的學術簡報與論文設計的系統，偏向資訊這一側：演算法、矩陣、分數與執行時間，而不是基因體。它有 15 種投影片版面、搭配的 A4 頁面，以及一份 22 張的範例簡報，其中也列出圖示、字級與顏色。

**名稱：** `acad` 代表為學術工作做的系統，bioinfo 是 bioinformatics 的縮寫。它的外觀來自序列比對（sequence alignment）的計分矩陣：一格一格、深淺相間，中間有一條路徑穿過。

[acad-population](../acad-population/README.zh-TW.md) 是它的姊妹系統：格線與投影片種類相同，字型、顏色與圖案不同。兩者可以各自獨立使用。基因體學則有 [acad-exon](../acad-exon/README.zh-TW.md) 與 [acad-helix](../acad-helix/README.zh-TW.md)。

## PowerPoint 範本

16:9 的投影片母片，有 10 種版面配置與 23 張可以複製的範例投影片。圖表、表格與圖案都是 PowerPoint 原生物件，全部可以編輯。同一份範本有兩個檔案：

| 檔案 | 大小 | 適合的情況 |
| --- | --- | --- |
| [`acad-bioinfo.pptx`](acad-bioinfo.pptx) | 8.8&nbsp;MB | 在電腦上使用 PowerPoint。字型已內嵌在檔案裡，不必另外安裝。 |
| [`acad-bioinfo-no-fonts.pptx`](acad-bioinfo-no-fonts.pptx) | 0.1&nbsp;MB | 已經安裝字型、需要小檔案，或使用的程式不讀取內嵌字型，例如 Google Slides、Canva 或手機版 PowerPoint。請見[安裝字型](#安裝字型)。 |

<img src="overview.png" alt="acad-bioinfo 範本的全部 23 張投影片，從封面到圖示、字級與顏色頁，近白底、藏青與藍綠色">

- **版面配置：** Cover、Outline、Section、Text、Chart and notes、Large figure、Comparison、Workflow、Closing 與 Title only。需要矩陣、四格小圖、表格、時程或關鍵訊息時，複製對應的範例投影片，再換掉內容。
- **顏色：** 佈景主題包含底色、面板、標題與文字的顏色、第二與第三個圖表數列的顏色與一個灰色，另外有紅、綠、藍供其他用途。第一個數列和標題是同一種藏青，所以用標題的顏色（文字 2）。較淺的填色是 PowerPoint 依這些顏色產生的淺色，所以有幾個和下表的 token 略有不同；第三個數列也稍微鮮明一點（#D9542B），它的淺色才會是暖色方框的顏色。
- **內嵌的字型：** 完整且未經修改，採用 SIL Open Font License 1.1，全文在 [`OFL.txt`](OFL.txt)。有些版本的 PowerPoint 存檔時會拿掉內嵌字型，請保留原始檔。
- **最後五張投影片**列出圖示、字級與顏色，簡報完成後刪掉即可。

## 原則

- **標題就是發現。** 寫「A band fills far fewer cells」，不要寫「Results」。一張投影片，一個發現。
- **要讓人讀的文字不小於 24 pt。** 頁碼與封面上的姓名、單位、日期是 24 pt，文字從 26 pt 起。只有引用與來源行比較小，是 10 pt 灰字。放不下就刪字，或拆成兩張。
- **淺底深字。** 每一頁都放在 `ground` 上。絕不用純白、純黑或深色投影片。
- **只有一種暖色。** 藍綠色格子是所有東西的底。`active` 與 `callout` 標示正在談的步驟、列或路徑，除此之外不用。
- **用格子，不用線。** 表格、步驟、大綱與時程都由同樣的平面格子組成，間隔 4，所以只需要很少的線，也不需要外框。
- **先求乾淨，再求巧思。** 不用虛線或點線，不用花紋，不用外框，標題下方也不畫線。這件事交給留白。

## 色彩

| token | 色值 | 用途 |
| --- | --- | --- |
| `ground` | #F4F9F9 | 每張投影片與頁面的底色 |
| `panel` | #DEEEED | 一般方框與格子、摘要框 |
| `callout` | #FAD8CB | 重點框、空位（gap）、目前的列、頁碼 |
| `title` | #262B5E | 標題、各級標題、方框標題、表格粗線 |
| `text` | #232839 | 內文、圖說、格子裡的數值 |
| `text-small` | #3A4055 | 座標軸數字 |
| `source` | #7F7F7F | 投影片底部的引用與來源行 |
| `head` | #BEDFD9 | 表頭、編號格 |
| `active` | #F6B6A1 | 目前的項目、最佳路徑的格子 |
| `grid` | #D6E3E2 | 格線 |
| `rule` | #B0D1CD | 列之間的線 |
| `cell-0` | #E6F1EF | 矩陣中的最低值 |
| `cell-1` | #D8EBE7 | 矩陣中的低值 |
| `cell-2` | #BEDFD9 | 中間以下的值、配對（match） |
| `cell-3` | #97CBC3 | 中間以上的值、時程長條 |
| `cell-4` | #6FB2AA | 最高值，用於圖示 |
| `series-1` | #262B5E | 第一個系列：圓形、它的名稱 |
| `series-2` | #2F7F78 | 第二個系列：方形、一般長條、項目符號 |
| `series-3` | #CF5636 | 第三個系列：三角形、最佳路徑的線 |
| `series-2-text` | #1F625C | 第二個系列的名稱 |
| `series-3-text` | #A83F22 | 第三個系列的名稱 |

- `title` 與 `text` 在會用到的每種填色上對比至少 7:1，`text-small` 在 `ground` 上是 9.7:1。
- 系列除了顏色，也靠標記形狀與寫出來的名稱區分。最多三個。
- 第二與第三個系列的名稱用 `series-2-text` 與 `series-3-text`，比線條的顏色深。
- 矩陣從 `cell-0` 到 `cell-3` 共有七階。數字就寫在格子裡，不必靠深淺判讀。
- `title` 與 `series-1` 是同一種藏青，`head` 與 `cell-2` 也是同一種藍綠；分成不同 token，是為了可以各自修改。
- `source` 刻意比較淺，在 `ground` 上的對比是 3.8:1，只用於引用與來源行。

## 字型

拉丁文字一種，中文一種。兩者都在 Google Fonts 上，可以免費使用。

- **DM Sans** 用於所有拉丁文字：標題與表頭用 Bold，內文用 Regular。SemiBold 只出現在 A4 與圖表標籤。
- **Noto Sans TC**（思源黑體）用於繁體中文：標題用 Bold，內文用 Regular。

投影片以 1920 × 1080 繪製。PowerPoint 字級適用於標準的 13.33 × 7.5 英寸投影片。Canva 字級是依 1920 × 1080 px 的設計換算的。

| 樣式 | 字型 | PowerPoint | Canva | 用途 |
| --- | --- | --- | --- | --- |
| `cover-title` | DM Sans Bold | 72 | 108 | 封面，兩行 |
| `cover-title-short` | DM Sans Bold | 82 | 123 | 封面，三個短行 |
| `cover-title-long` | DM Sans Bold | 64 | 96 | 封面，四行 |
| `subtitle` | DM Sans Regular | 36 | 54 | 封面、章節或關鍵訊息下方 |
| `name` | DM Sans Regular | 24 | 36 | 報告者、單位、日期 |
| `section-number` | DM Sans Bold | 88 | 132 | 章節編號 |
| `section-title` | DM Sans Bold | 100 | 150 | 章節標題 |
| `message` | DM Sans Bold | 72 | 108 | 關鍵訊息 |
| `slide-title` | DM Sans Bold | 42 | 63 | 單行標題 |
| `slide-title-long` | DM Sans Bold | 34 | 51 | 兩行標題、欄與步驟的標題 |
| `slide-heading` | DM Sans Bold | 30 | 45 | 重點框標題、表頭 |
| `slide-body` | DM Sans Regular | 30 | 45 | 條列、重點框、表格 |
| `slide-small` | DM Sans Regular | 26 | 39 | 圖說、圖表文字、參考文獻 |
| `slide-number` | DM Sans Bold | 24 | 36 | 頁碼 |
| `slide-source` | DM Sans Regular | 10 | 15 | 引用與來源行 |

A4 上的字級（pt）：論文標題 24、章節標題 20、摘要標題 15、小節標題 14、作者 13，內文、表格與圖說 12，註解 10.5。

- 繁體中文文字要設定 `lang="zh-Hant"`。中文的投影片標題是 40 pt。
- 英文一律使用句首大寫（sentence case）。除此之外，只有上標與下標可以小於 24 pt。

### 安裝字型

使用內嵌字型的 PowerPoint 範本時，不需要安裝。

- **PowerPoint：** 從 Google Fonts 安裝 [DM Sans](https://fonts.google.com/specimen/DM+Sans) 與 [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC)。兩者的 Bold 都是字族裡真正的粗體，所以按 B 沒有問題。如果清單裡還有帶字級的名稱，例如 `DM Sans 24pt`，請不要選。
- **Canva：** DM Sans 用的就是原名。Noto Sans TC 在那裡叫 思源黑体。
- **在網頁上：** `bundle.css` 會從 Google Fonts 載入這兩種字型。

## 版面

- **投影片：** 左右邊緣各留 56。在高 1080 的畫布上，內容位於距離上緣 150 到 1004 之間。內容靠左對齊；章節、關鍵訊息與結尾投影片則置中。頁面四周沒有外框，也沒有卡片，空間都留給更大的文字與圖。
- **頁碼：** 投影片在右下角，位於小矩陣的最後一格，緊貼角落。A4 在下方置中，不加裝飾。那個角落不放其他東西。
- **封面：** 幾個矩陣格子從右下角延伸出去。它們約占投影片的 1%，也可以拿掉。
- **方框：** 直角、單一填色，沒有外框，也沒有陰影。
- **圖說：** 圖的在下方，表的在上方。

## 圖示

十二個圖案，由和頁面相同的格子組成，重點的那一格用 `active`。沒有實驗器材，也沒有 emoji。清單在 Icon 元件裡。

## 文字語氣

平實而精確。標題是完整的發現；圖說說明計算了什麼、用的是哪一組輸入。比對結果旁邊要寫出計分方式；執行時間寫成 O(mn) 這種形式，並解釋每個字母。資料是模擬的，要寫明。

## 使用方式

- **PowerPoint：** 使用 [PowerPoint 範本](#powerpoint-範本)。
- **Google Slides 或 Canva：** 依上表設定字型與字級，顏色取自 `tokens.json`。範本是為 PowerPoint 製作的，沒有在這兩個程式裡試過。
- **任何頁面：** 載入 `tokens.css`，即可使用顏色與 `slide-title` 這類文字 class。
- **React 18：** 先載入 React 與 ReactDOM，再載入 `tokens.css`、`components/bundle.css` 與 `components/bundle.js`。元件在 `window.AcadBioinfo` 上，props 寫在 `components/index.d.ts`。投影片會填滿所給的寬度，並維持比例。
- **PDF：** 以 100% 列印頁面，並開啟背景。每張投影片與每個 A4 頁面各成一頁。

請從 `DeckTemplate` 或 `PaperTemplate` 開始。裡面的文字、資料與參考文獻全都是範例。

## 授權

acad-bioinfo 1.2.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內，內嵌在 PowerPoint 範本裡的也一樣：DM Sans 與 Noto Sans TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
