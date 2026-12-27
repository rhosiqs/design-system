<div align="center">

<h1>acad-helix</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-helix-v1.0.0/acad-helix"><img src="https://img.shields.io/badge/version-v1.0.0-2680c2" alt="版本 1.0.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="acad-helix 的四張投影片：封面、圖表、表格與流程，淡紫底，靛藍與紫色"></p>

</div>

淡薰衣草紫上的靛藍標題，邊緣點綴 DNA、RNA 與核小體（nucleosome）。acad-helix 是為植物基因體學與生物資訊的學術簡報與論文設計的系統：15 種投影片版面、A4 頁面、坐在最後一排也讀得到的圖表與表格，以及非常少的裝飾。

**名稱：** `acad` 代表為學術工作做的系統；helix（螺旋）是 DNA 的形狀。這裡的圖案有 DNA 鏈、核小體與 RNA 髮夾（hairpin）。

[acad-exon](../acad-exon/README.zh-TW.md) 是它的姊妹系統：版面與字型相同，顏色與圖案不同。兩者可以各自獨立使用。

## 所有投影片

範例簡報 `DeckTemplate`：每種版面一張，最後是圖示、字級與顏色。

<img src="overview.png" alt="acad-helix 範例簡報的全部 21 張投影片，從封面到圖示、字級與顏色頁，淡紫底、靛藍與紫色">

## 原則

- **標題就是發現。** 寫「RD29A peaks at 12 hours」，不要寫「Results」。一張投影片，一個發現。
- **要讓人讀的文字不小於 24 pt。** 只有引用與來源行比較小，是 12 pt。放不下就刪字，或拆成兩張。
- **淺底深字。** 每一頁都放在 `ground` 上。絕不用純白、純黑或深色投影片。
- **文字絕不與所在方框同色。** 重點框裡的標題用 `title`，不用方框顏色的加深版。
- **圖案只是點綴。** 投影片放一個小圖案，封面放兩個，永遠在邊緣，絕不指向文字。被圖或表格占滿的投影片就不放。
- **標題下方不畫線。** 這件事交給留白。

## 色彩

| token | 色值 | 用途 |
| --- | --- | --- |
| `ground` | #EDE9F6 | 每張投影片與頁面的底色 |
| `title` | #1B3263 | 標題、各級標題、重點框標題 |
| `text` | #2B2620 | 內文、頁碼 |
| `text-small` | #3B342B | 圖說、座標軸數字、來源 |
| `name-bar` | #46357A | 報告者姓名的底色 |
| `on-name-bar` | #FDF6E3 | `name-bar` 上的文字 |
| `callout` | #CFE3C9 | 重點框、目前的步驟、頁碼填色 |
| `abstract` | #DDEBD8 | A4 上的摘要框 |
| `frame` | #9C8BC8 | 封面外框 |
| `rule` | #CBC4DC | 表格列之間的線 |
| `outline` | #46357A | 圖案輪廓、表格粗線、項目符號 |
| `fill-light` | #D3C8EE | 圖案、外顯子、時程長條 |
| `fill-mid` | #B4A3DE | 圖案 |
| `fill-pale` | #F9F7FD | 圖案 |
| `series-1` | #6A4FC0 | 第一個圖表系列，圓形 |
| `series-2` | #25783F | 第二個圖表系列，方形 |
| `series-3` | #857E95 | 第三個圖表系列，三角形；不顯著的資料 |
| `axis` | #8A8499 | 零線、門檻線 |
| `grid` | #D8D2E6 | 格線 |

- `title`、`text` 與 `text-small` 在 `ground`、`callout` 與 `abstract` 上的對比至少 7:1。
- `text-small` 刻意接近 `text`：小字需要更高的對比，而不是更低。
- 圖表系列除了顏色，也靠標記形狀與寫出來的名稱區分。最多三個。
- `frame`、`rule`、`grid` 與各種填色絕不用於文字。`name-bar` 與 `outline` 是同一種紫；分成不同 token，是為了可以各自修改。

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
| `slide-title` | Aleo Bold | 42 | 63 | 單行標題 |
| `slide-title-long` | Aleo Bold | 32 | 48 | 兩行標題 |
| `slide-body` | Source Sans 3 Regular | 30 | 45 | 條列 |
| `callout-title` | Aleo Bold | 28 | 42 | 重點框、欄、步驟 |
| `slide-text` | Source Sans 3 Regular | 28 | 42 | 重點框、表格 |
| `slide-small` | Source Sans 3 Regular | 24 | 36 | 圖說、標籤、參考文獻 |
| `slide-number` | Source Sans 3 Bold | 24 | 36 | 頁碼 |
| `slide-source` | Source Sans 3 Regular | 12 | 18 | 引用與來源行 |

A4 上的字級（pt）：論文標題 24、章節標題 20、摘要標題 15、小節標題 14、作者 13，內文、表格與圖說 12，註解 10.5。

- 繁體中文文字要設定 `lang="zh-Hant"`。中文的重點框是 24 pt。
- 基因名稱用斜體。英文一律使用句首大寫（sentence case）。
- 除此之外，只有上標與下標可以小於 24 pt。

## 版面

- **投影片：** 左右邊緣各留 96。在高 1080 的畫布上，內容位於距離上緣 190 到 940 之間。只有封面與章節頁置中。
- **頁碼：** 投影片在右下角，粗體，放在RNA 髮夾裡。A4 在下方置中。那個角落不放其他東西。
- **封面外框：** 帶有三個外顯子方框的細線，或單純的細線。只用在封面。
- **邊緣：** 圖案沿著上緣排列，或從上緣延伸出去。不會有鬆散的末端垂進投影片裡。
- **圖說：** 圖的在下方，表的在上方。

## 圖示

十二個基因與植物的線條圖案，用 `outline` 繪製，加上三種填色與少許 `callout`。沒有實驗器材，也沒有 emoji。清單在 Icon 元件裡。

## 文字語氣

平實而精確。標題是完整的發現；圖說說明量了什麼、在什麼材料上量、量了幾次。寫出重複數，以及誤差線代表什麼。資料是模擬的，或圖案未按比例時，要寫明。

## 使用方式

- **PowerPoint、Google Slides 或 Canva：** 依上表設定字型與字級，顏色取自 `tokens.json`。使用 PowerPoint 時，請從 Google Fonts 安裝字型。
- **任何頁面：** 載入 `tokens.css`，即可使用顏色與 `slide-title` 這類文字 class。
- **React 18：** 先載入 React 與 ReactDOM，再載入 `tokens.css`、`components/bundle.css` 與 `components/bundle.js`。元件在 `window.AcadHelix` 上，props 寫在 `components/index.d.ts`。投影片會填滿所給的寬度，並維持比例。
- **PDF：** 以 100% 列印頁面，並開啟背景。每張投影片與每個 A4 頁面各成一頁。

請從 `DeckTemplate` 或 `PaperTemplate` 開始。裡面的文字、資料與參考文獻全都是範例。

## 授權

acad-helix 1.0.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內：Aleo、Source Sans 3 與 Noto Sans TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
