<div align="center">

<h1>acad-exon</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-exon-v1.2.0/acad-exon"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="版本 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="acad-exon 的四張投影片：封面、圖表、表格與流程，米黃底藍色字"></p>

</div>

米黃紙面上的藍色墨水，邊緣點綴外顯子（exon）方框與小型植物。acad-exon 是為植物基因體學與生物資訊的學術簡報與論文設計的系統：15 種投影片版面、A4 頁面、坐在最後一排也讀得到的圖表與表格，以及非常少的裝飾。

**名稱：** `acad` 代表為學術工作做的系統；exon（外顯子）是基因中會保留在最終訊息裡的部分。在這裡，頁碼與封面外框都用上了外顯子方框。

[acad-helix](../acad-helix/README.zh-TW.md) 是它的姊妹系統：版面與字型相同，顏色與圖案不同。兩者可以各自獨立使用。

## PowerPoint 範本

16:9 的投影片母片，有 10 種版面配置與 23 張可以複製的範例投影片。圖表、表格與圖案都是 PowerPoint 原生物件，全部可以編輯。同一份範本有兩個檔案：

| 檔案 | 大小 | 適合的情況 |
| --- | --- | --- |
| [`acad-exon.pptx`](acad-exon.pptx) | 9.4&nbsp;MB | 在電腦上使用 PowerPoint。字型已內嵌在檔案裡，不必另外安裝。 |
| [`acad-exon-no-fonts.pptx`](acad-exon-no-fonts.pptx) | 0.2&nbsp;MB | 已經安裝字型、需要小檔案，或使用的程式不讀取內嵌字型，例如 Google Slides、Canva 或手機版 PowerPoint。請見[安裝字型](#安裝字型)。 |

<img src="overview.png" alt="acad-exon 範本的全部 23 張投影片，從封面到圖示、字級與顏色頁，米黃底藍色字">

- **版面配置：** Cover、Outline、Section、Text、Chart and notes、Large figure、Comparison、Workflow、Closing 與 Title only。需要火山圖、四格小圖、表格、時程或關鍵訊息時，複製對應的範例投影片，再換掉內容。
- **顏色：** 佈景主題包含底色、重點框、標題與文字的顏色、三個圖表系列的顏色，另外有紅、綠、藍供其他用途。填色與線條是 PowerPoint 依這些顏色產生的深淺色，所以有幾個和下表的 token 略有不同。
- **內嵌的字型：** 完整且未經修改，採用 SIL Open Font License 1.1，全文在 [`OFL.txt`](OFL.txt)。有些版本的 PowerPoint 存檔時會拿掉內嵌字型，請保留原始檔。下表寫 SemiBold 的地方，範本用的是 Bold。
- **最後五張投影片**列出圖示、字級與顏色，簡報完成後刪掉即可。

## 原則

- **標題就是發現。** 寫「RD29A peaks at 12 hours」，不要寫「Results」。一張投影片，一個發現。
- **要讓人讀的文字不小於 24 pt。** 只有引用與來源行比較小，是 10 pt 灰字。放不下就刪字，或拆成兩張。
- **淺底深字。** 每一頁都放在 `ground` 上。絕不用純白、純黑或深色投影片。
- **文字絕不與所在方框同色。** 重點框裡的標題用 `title`，不用方框顏色的加深版。
- **圖案只是點綴。** 投影片放一個小圖案，封面放兩個，永遠在邊緣，絕不指向文字。被圖或表格占滿的投影片就不放。
- **標題下方不畫線。** 這件事交給留白。

## 色彩

| token | 色值 | 用途 |
| --- | --- | --- |
| `ground` | #F9F3E3 | 每張投影片與頁面的底色 |
| `title` | #2F3E94 | 標題、各級標題、重點框標題 |
| `text` | #262C4A | 內文、頁碼 |
| `text-small` | #343A57 | 圖說、座標軸數字 |
| `source` | #83859A | 投影片底部的引用與來源行 |
| `name-bar` | #2F3E94 | 報告者姓名的底色 |
| `on-name-bar` | #FDF6E3 | `name-bar` 上的文字 |
| `callout` | #F7DE9B | 重點框、目前的步驟、頁碼填色 |
| `abstract` | #FBEBB8 | A4 上的摘要框 |
| `frame` | #8E9FD7 | 封面外框 |
| `rule` | #DCD4C0 | 表格列之間的線 |
| `outline` | #2F3E94 | 圖案輪廓、表格粗線、項目符號 |
| `fill-light` | #D5DEF6 | 圖案、外顯子、時程長條 |
| `fill-mid` | #A9BAEA | 圖案 |
| `fill-pale` | #FDFAF1 | 圖案 |
| `series-1` | #3F53BE | 第一個圖表系列，圓形 |
| `series-2` | #B56A12 | 第二個圖表系列，方形 |
| `series-3` | #83859A | 第三個圖表系列，三角形；不顯著的資料 |
| `axis` | #8B8A93 | 零線、門檻線 |
| `grid` | #E3DCCB | 格線 |

- `title`、`text` 與 `text-small` 在 `ground`、`callout` 與 `abstract` 上的對比至少 7:1。
- `text-small` 刻意接近 `text`：小字需要更高的對比，而不是更低。
- 圖表系列除了顏色，也靠標記形狀與寫出來的名稱區分。最多三個。
- `frame`、`rule`、`grid` 與各種填色絕不用於文字。`title`、`name-bar` 與 `outline` 是同一種藍；分成不同 token，是為了可以各自修改。
- `source` 刻意比較淺，在 `ground` 上的對比是 3.3:1，只用於引用與來源行。

## 字型

兩種字型，加上中文的第三種。全部都在 Google Fonts 上，也都可以免費使用。

- **Aleo** 用於標題，Regular 與 Bold。
- **Source Sans 3** 用於其他所有文字，Regular、SemiBold 與 Bold。
- **Noto Sans TC**（思源黑體）用於繁體中文，Regular 與 Bold。

投影片以 1920 × 1080 繪製。PowerPoint 字級適用於標準的 13.33 × 7.5 英寸投影片。Canva 字級是依 1920 × 1080 px 的設計換算的。

| 樣式 | 字型 | PowerPoint | Canva | 用途 |
| --- | --- | --- | --- | --- |
| `cover-1` | Aleo Regular | 56 | 84 | 封面第一行 |
| `cover-2` | Aleo Bold | 64 | 96 | 封面第二行、關鍵訊息 |
| `subtitle` | Aleo Regular | 28 | 42 | 封面標題下方 |
| `name` | Source Sans 3 SemiBold | 24 | 36 | 報告者姓名 |
| `section-number` | Aleo Regular | 100 | 150 | 章節編號 |
| `section-title` | Aleo Bold | 68 | 102 | 章節標題 |
| `closing-title` | Aleo Bold | 100 | 150 | 結尾投影片的大字 |
| `slide-title` | Aleo Bold | 42 | 63 | 單行標題 |
| `slide-title-long` | Aleo Bold | 32 | 48 | 兩行標題 |
| `slide-body` | Source Sans 3 Regular | 30 | 45 | 條列 |
| `callout-title` | Aleo Bold | 28 | 42 | 重點框、欄、步驟 |
| `slide-text` | Source Sans 3 Regular | 28 | 42 | 重點框、表格 |
| `slide-small` | Source Sans 3 Regular | 24 | 36 | 圖說、標籤、參考文獻 |
| `slide-number` | Source Sans 3 Bold | 24 | 36 | 頁碼 |
| `slide-source` | Source Sans 3 Regular | 10 | 15 | 引用與來源行 |

A4 上的字級（pt）：論文標題 24、章節標題 20、摘要標題 15、小節標題 14、作者 13，內文、表格與圖說 12，註解 10.5。

- 繁體中文文字要設定 `lang="zh-Hant"`。中文的重點框是 24 pt。
- 基因名稱用斜體。英文一律使用句首大寫（sentence case）。
- 除此之外，只有上標與下標可以小於 24 pt。

### 安裝字型

使用內嵌字型的 PowerPoint 範本時，不需要安裝。

- **PowerPoint：** 從 Google Fonts 安裝 [Aleo](https://fonts.google.com/specimen/Aleo)、[Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) 與 [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC)。三者的 Bold 都是字族裡真正的粗體，所以按 B 沒有問題。
- **Canva：** Aleo 與 Source Sans 3 用的就是原名。Noto Sans TC 在那裡叫 思源黑体。
- **在網頁上：** `bundle.css` 會從 Google Fonts 載入這三種字型。

## 版面

- **投影片：** 左右邊緣各留 96。在高 1080 的畫布上，內容位於距離上緣 190 到 940 之間。文字靠左對齊；封面、章節、關鍵訊息與結尾投影片則置中。
- **頁碼：** 投影片在右下角，粗體，放在外顯子方框裡。A4 在下方置中。那個角落不放其他東西。
- **封面外框：** 帶有三個外顯子方框的細線，或單純的細線。只用在封面。
- **地面線：** 部分投影片底部邊緣有一條細帶。它是選用的，關掉時其他東西都不會移動。表格、大圖、參考文獻與 A4 頁面都沒有這條線。
- **圖說：** 圖的在下方，表的在上方。

## 圖示

十二個基因與植物的線條圖案，用 `outline` 繪製，加上三種填色與少許 `callout`。沒有實驗器材，也沒有 emoji。清單在 Icon 元件裡。

## 文字語氣

平實而精確。標題是完整的發現；圖說說明量了什麼、在什麼材料上量、量了幾次。寫出重複數，以及誤差線代表什麼。資料是模擬的，或圖案未按比例時，要寫明。

## 使用方式

- **PowerPoint：** 使用 [PowerPoint 範本](#powerpoint-範本)。
- **Google Slides 或 Canva：** 依上表設定字型與字級，顏色取自 `tokens.json`。範本是為 PowerPoint 製作的，沒有在這兩個程式裡試過。
- **任何頁面：** 載入 `tokens.css`，即可使用顏色與 `slide-title` 這類文字 class。
- **React 18：** 先載入 React 與 ReactDOM，再載入 `tokens.css`、`components/bundle.css` 與 `components/bundle.js`。元件在 `window.AcadExon` 上，props 寫在 `components/index.d.ts`。投影片會填滿所給的寬度，並維持比例。
- **PDF：** 以 100% 列印頁面，並開啟背景。每張投影片與每個 A4 頁面各成一頁。

請從 `DeckTemplate` 或 `PaperTemplate` 開始。裡面的文字、資料與參考文獻全都是範例。

## 授權

acad-exon 1.2.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內，內嵌在 PowerPoint 範本裡的也一樣：Aleo、Source Sans 3 與 Noto Sans TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
