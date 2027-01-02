<div align="center">

<h1>acad-population</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-population-v1.2.0/acad-population"><img src="https://img.shields.io/badge/version-v1.2.0-2680c2" alt="版本 1.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="acad-population 的四張投影片：封面、附三片葉子的散布圖、附血統組成的地圖、表格，米白底、深青綠標題與近黑色字"></p>

</div>

米白底上的襯線字，標題深青綠、內文近黑色，有需要時搭配線條畫的葉片；藍、赭與綠保留給要比較的族群。acad-population 是為族群分類學（population taxonomy）的學術簡報與論文設計的系統，談的是同一物種的各個族群在形態、地理分布與基因上有何不同。它有 15 種投影片版面、搭配的 A4 頁面，以及一份 22 張的範例簡報，其中也列出圖示、字級與顏色。

**名稱：** `acad` 代表為學術工作做的系統；population（族群）就是這套系統的主題：同一物種中，在同一個地方生活與繁殖的一群個體。

[acad-bioinfo](../acad-bioinfo/README.zh-TW.md) 是它的姊妹系統：格線與投影片種類相同，字型、顏色與圖案不同。兩者可以各自獨立使用。基因體學則有 [acad-exon](../acad-exon/README.zh-TW.md) 與 [acad-helix](../acad-helix/README.zh-TW.md)。

## PowerPoint 範本

16:9 的投影片母片，有 10 種版面配置與 23 張可以複製的範例投影片。圖表、表格與圖案都是 PowerPoint 原生物件，全部可以編輯。同一份範本有兩個檔案：

| 檔案 | 大小 | 適合的情況 |
| --- | --- | --- |
| [`acad-population.pptx`](acad-population.pptx) | 27&nbsp;MB | 在電腦上使用 PowerPoint。字型已內嵌在檔案裡，不必另外安裝。 |
| [`acad-population-no-fonts.pptx`](acad-population-no-fonts.pptx) | 0.2&nbsp;MB | 已經安裝字型、需要小檔案，或使用的程式不讀取內嵌字型，例如 Google Slides、Canva 或手機版 PowerPoint。請見[安裝字型](#安裝字型)。 |

<img src="overview.png" alt="acad-population 範本的全部 23 張投影片，從封面到圖示、字級與顏色頁，米白底、深青綠標題與近黑色字">

- **版面配置：** Cover、Outline、Section、Text、Chart and notes、Large figure、Comparison、Workflow、Closing 與 Title only。需要地圖、四格小圖、表格、時程或關鍵訊息時，複製對應的範例投影片，再換掉內容。
- **顏色：** 佈景主題包含底色、方框、標題與文字的顏色、前兩個族群的顏色與一個灰色，另外有紅、綠、藍供其他用途。第三個族群的綠色固定在圖形上，不在佈景主題裡，因為「背景 2」底下已經有很接近的綠。較淺的填色是 PowerPoint 依這些顏色產生的淺色，所以有幾個和下表的 token 略有不同。
- **內嵌的字型：** 完整且未經修改，採用 SIL Open Font License 1.1，全文在 [`OFL.txt`](OFL.txt)。有些版本的 PowerPoint 存檔時會拿掉內嵌字型，請保留原始檔。
- **最後五張投影片**列出圖示、字級與顏色，簡報完成後刪掉即可。

## 原則

- **標題就是發現。** 寫「Leaves are narrowest in the north」，不要寫「Results」。一張投影片，一個發現。
- **要讓人讀的文字不小於 24 pt。** 封面上的姓名、單位與日期是 24 pt，文字從 26 pt 起。只有引用與來源行比較小，是 10 pt 灰字。放不下就刪字，或拆成兩張。
- **淺底深字。** 每一頁都放在 `ground` 上。絕不用純白、純黑或深色投影片。
- **三個族群、三種顏色、三種形狀。** 同一場報告中，每個族群在每張投影片上的顏色與標記都不變：圓形、方形、三角形。名稱就寫在資料點旁邊，不必對照圖例。
- **圖案要傳達資訊。** 圖表投影片上的葉片表示比例，地圖表示地點。純粹的裝飾只留在封面邊緣。
- **先求乾淨，再求巧思。** 不用虛線或點線，不用花紋，不用外框，標題下方也不畫線。這件事交給留白。

## 色彩

| token | 色值 | 用途 |
| --- | --- | --- |
| `ground` | #F8F8F5 | 每張投影片與頁面的底色 |
| `box` | #E5E8D2 | 重點框、目前的列、陸地、摘要框 |
| `box-dark` | #C9D5A8 | 深淺表格中的高值 |
| `title` | #083238 | 標題、各級標題、方框標題 |
| `text` | #26261F | 內文、圖說、表格 |
| `text-small` | #45423A | 座標軸數字 |
| `source` | #9B9B85 | 投影片底部的引用與來源行 |
| `outline` | #4B5C2F | 葉片、圖示、表格粗線、項目符號 |
| `grid` | #E0E0D8 | 格線 |
| `rule` | #C9CBBA | 列之間的線 |
| `leaf` | #C3D19F | 葉片填色、時程長條 |
| `series-1` | #2B6CA3 | 第一個族群：圓形、它的名稱 |
| `series-2` | #B8741A | 第二個族群：方形 |
| `series-3` | #4B5C2F | 第三個族群：三角形、它的名稱 |
| `series-1-fill` | #7DA6CC | 長條圖與圓餅圖中的第一個族群 |
| `series-2-fill` | #DDAA58 | 長條圖與圓餅圖中的第二個族群 |
| `series-3-fill` | #90A568 | 長條圖與圓餅圖中的第三個族群 |
| `series-1-tint` | #C9DCEE | 第一個族群的葉片、目前的時程長條 |
| `series-2-tint` | #EBCF9E | 第二個族群的葉片 |
| `series-2-text` | #8A5310 | 第二個族群的名稱 |

- `title` 與 `text` 在會用到的每種填色上對比至少 9:1，`text-small` 在 `ground` 與 `box` 上至少 8:1。
- 族群除了顏色，也靠標記形狀與寫出來的名稱區分。最多三個。
- 第二個族群的名稱用 `series-2-text`，因為 `series-2` 本身在 `ground` 上只有 3.6:1。
- `grid`、`rule` 與各種填色絕不用於文字。`title` 是和 `text` 差不多深的青綠色，標題不必用鮮豔的顏色也分得出來。`outline` 與 `series-3` 是同一種綠；分成不同 token，是為了可以各自修改。
- `source` 刻意比較淺，在 `ground` 上的對比是 2.7:1，只用於引用與來源行。

## 字型

拉丁文字一種，中文一種。兩者都可以免費使用。

- **Source Serif 4** 用於所有拉丁文字。標題與各級標題用 SemiBold，內文用 Regular；內文中的粗體字、表頭與頁碼用 Bold。
- **LXGW WenKai**（霞鶩文楷）用於繁體中文：標題與粗體字用 Medium，內文用 Regular。它是楷體，接近工整的手寫字。

投影片以 1920 × 1080 繪製。PowerPoint 字級適用於標準的 13.33 × 7.5 英寸投影片。Canva 字級是依 1920 × 1080 px 的設計換算的。

| 樣式 | 字型 | PowerPoint | Canva | 用途 |
| --- | --- | --- | --- | --- |
| `cover-title` | Source Serif 4 SemiBold | 80 | 120 | 封面，最多三行 |
| `cover-title-long` | Source Serif 4 SemiBold | 60 | 90 | 封面，四行 |
| `subtitle` | Source Serif 4 Regular | 38 | 57 | 封面、章節或關鍵訊息下方 |
| `name` | Source Serif 4 Regular | 24 | 36 | 報告者、單位、日期 |
| `section-number` | Source Serif 4 SemiBold | 144 | 216 | 章節編號 |
| `section-title` | Source Serif 4 SemiBold | 108 | 162 | 章節標題 |
| `message` | Source Serif 4 SemiBold | 80 | 120 | 關鍵訊息 |
| `slide-title` | Source Serif 4 SemiBold | 42 | 63 | 單行標題 |
| `slide-title-long` | Source Serif 4 SemiBold | 34 | 51 | 兩行標題、方框與欄的標題 |
| `slide-body` | Source Serif 4 Regular | 32 | 48 | 條列、重點框、表格 |
| `slide-small` | Source Serif 4 Regular | 26 | 39 | 圖說、圖表文字、參考文獻 |
| `slide-number` | Source Serif 4 Bold | 26 | 39 | 頁碼 |
| `slide-source` | Source Serif 4 Regular | 10 | 15 | 引用與來源行 |

A4 上的字級（pt）：論文標題 24、章節標題 20、摘要標題 15、小節標題 14、作者 13，內文、表格與圖說 12，註解 10.5。

- 繁體中文文字要設定 `lang="zh-Hant"`。
- 英文一律使用句首大寫（sentence case）。除此之外，只有上標與下標可以小於 24 pt。

### 安裝字型

使用內嵌字型的 PowerPoint 範本時，不需要安裝。

- **Source Serif 4：** 請用 [Google Fonts](https://fonts.google.com/specimen/Source+Serif+4) 的檔案，不要用 Adobe 在 GitHub 上的檔案。兩者名稱相同，但 Adobe 的是為另一種字級設計，窄了約 6%，換行位置會不一樣。
- **LXGW WenKai：** Google Fonts 上沒有。請到[作者的 releases 頁面](https://github.com/lxgw/LxgwWenKai/releases)下載 `LXGWWenKai-Regular.ttf` 與 `LXGWWenKai-Medium.ttf`。Google Fonts 上的「LXGW WenKai TC」是另一個版本，部分字使用較舊的字形。
- **在 PowerPoint 中，請用名稱選擇字重。** 從字型清單選 `Source Serif 4 SemiBold` 與 `LXGW WenKai Medium`，不要再按 B，否則會多一層假粗體。只有 `Source Serif 4` 本身適合按 B，用在內文的粗體字。如果清單裡還有帶字級的名稱，例如 `Source Serif 4 18pt`，請不要選。在中文版 Windows 上，文楷會顯示為 霞鶩文楷。
- **在 Canva 中：** Source Serif 4 在那裡叫 Source Serif Pro，而且沒有 SemiBold，所以標題用 Bold。Canva 沒有 LXGW WenKai。如果你的 Canva 方案可以上傳字型，請自行加入這兩個檔案。
- **在網頁上：** Source Serif 4 由 `bundle.css` 從 Google Fonts 載入。文楷只有在裝了這個字型的電腦上才會顯示；其他電腦會顯示系統的楷體，沒有楷體時則是一般黑體。如果含中文的頁面是要給別人看的，請加入文楷的網頁字型，它的授權允許這麼做。

## 版面

- **投影片：** 左右邊緣各留 56。在高 1080 的畫布上，內容位於距離上緣 150 到 1004 之間。內容靠左對齊；章節、關鍵訊息與結尾投影片則置中。頁面四周沒有外框，也沒有卡片，空間都留給更大的文字與圖。
- **頁碼：** 投影片在右下角，粗體，旁邊是三個族群符號。A4 在下方置中，不加裝飾。那個角落不放其他東西。
- **封面：** 幾條等高線像地圖的一角，從右上角延伸出去。它們約占投影片的 1%，也可以拿掉。
- **方框：** 直角、單一填色，沒有外框，也沒有陰影。
- **圖說：** 圖的在下方，表的在上方。

## 圖示

十二個葉片、植物與野外調查的圖案，用 `outline` 繪製，加上葉片的填色。沒有實驗器材，也沒有 emoji。清單在 Icon 元件裡。`Leaf` 會依長度與寬度畫出簡單的葉片，所以投影片上的圖案可以呈現真實的測量值。

## 文字語氣

平實而精確。標題是完整的發現；圖說說明量了什麼、量了多少片葉子或多少棵樹、在哪裡量。物種名稱用斜體。資料是模擬的，或圖案未按比例時，要寫明；地圖要註明來源。

## 使用方式

- **PowerPoint：** 使用 [PowerPoint 範本](#powerpoint-範本)。
- **Google Slides 或 Canva：** 依上表設定字型與字級，顏色取自 `tokens.json`。範本是為 PowerPoint 製作的，沒有在這兩個程式裡試過。
- **任何頁面：** 載入 `tokens.css`，即可使用顏色與 `slide-title` 這類文字 class。
- **React 18：** 先載入 React 與 ReactDOM，再載入 `tokens.css`、`components/bundle.css` 與 `components/bundle.js`。元件在 `window.AcadPopulation` 上，props 寫在 `components/index.d.ts`。投影片會填滿所給的寬度，並維持比例。
- **PDF：** 以 100% 列印頁面，並開啟背景。每張投影片與每個 A4 頁面各成一頁。

請從 `DeckTemplate` 或 `PaperTemplate` 開始。裡面的文字、資料與參考文獻全都是範例。

## 授權

acad-population 1.2.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內，內嵌在 PowerPoint 範本裡的也一樣：Source Serif 4 與 LXGW WenKai 是另外的作品，採用 SIL Open Font License 1.1；地圖輪廓來自 Natural Earth，屬於公有領域（public domain）。全部列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
