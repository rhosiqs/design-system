<div align="center">

<h1>acad-gene-simple</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/acad-gene-simple-v2.1.0/acad-gene-simple"><img src="https://img.shields.io/badge/version-v2.1.0-2680c2" alt="版本 2.1.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="acad-gene-simple 的四張投影片：封面、圖表、比較與流程，淺灰底，深綠標題，淺綠與米色方框"></p>

</div>

淺灰底、深綠標題，加上淺綠與米色的方框；上緣一條四種鹼基顏色的色帶，中央一段小小的雙螺旋。acad-gene-simple 是為基因與植物主題的學術簡報與報告設計的系統：17 種投影片版面、含封面與目錄的 A4 頁面、很大的字，以及非常少的裝飾。

**名稱：** `acad` 代表為學術工作做的系統；gene simple 沿用它的前身 simple gene。這是 simple gene 的第二版：主要配色、A T C G 色帶、雙螺旋與圓體字都保留，其他全部重新設計。

## PowerPoint 範本

16:9 的投影片母片，有 10 種版面配置與 26 張可以複製的範例投影片。圖表、表格與圖案都是 PowerPoint 原生物件，全部可以編輯。同一份範本有兩個檔案：

| 檔案 | 大小 | 適合的情況 |
| --- | --- | --- |
| [`acad-gene-simple.pptx`](acad-gene-simple.pptx) | 26.6&nbsp;MB | 在電腦上使用 PowerPoint。字型已內嵌在檔案裡，不必另外安裝。 |
| [`acad-gene-simple-no-fonts.pptx`](acad-gene-simple-no-fonts.pptx) | 0.5&nbsp;MB | 已經安裝字型、需要小檔案，或使用的程式不讀取內嵌字型，例如 Google Slides、Canva 或手機版 PowerPoint。請見[安裝字型](#安裝字型)。 |

<img src="overview.png" alt="acad-gene-simple 範本的全部 26 張投影片，從封面到圖示、字級與顏色頁">

- **版面配置：** Cover、Outline、Section、Text、Chart and notes、Large figure、Comparison、Workflow、Closing 與 Title only。需要火山圖、四格小圖、表格、時程、四象限、照片或關鍵訊息時，複製對應的範例投影片，再換掉內容。
- **顏色：** 佈景主題包含底色、綠色方框、標題與文字的顏色、三個圖表系列的顏色，另外有紅、綠、藍供其他用途。自訂色彩只有米色與金色兩個。深淺變化是 PowerPoint 依主題色產生的，所以有幾個和下表的 token 略有不同。
- **照片：** 兩張照片投影片用畫的圖代替。在圖上按右鍵，選「變更圖片」。
- **標誌：** 封面與結尾的版面配置右上角留有標誌的位置。用不到就刪掉那個方框，其他東西不會移動。
- **內嵌的字型：** 完整且未經修改，採用 SIL Open Font License 1.1，全文在 [`OFL.txt`](OFL.txt)。有些版本的 PowerPoint 存檔時會拿掉內嵌字型，請保留原始檔。
- **最後五張投影片**列出圖示、字級與顏色，簡報完成後刪掉即可。

## 原則

- **標題就是發現。** 寫「FLC falls with every week of cold」，不要寫「Results」。一張投影片，一個發現。
- **大字、少字。** 條列是 34 pt，圖表旁的數字是 88 pt。要讓人讀的文字不小於 24 pt；只有引用與來源行比較小，是 10 pt 灰字。放不下就刪字，或拆成兩張。
- **淺底深字。** 每一頁都放在 `ground` 上。絕不用純白、純黑或深色投影片。
- **標題絕不與所在方框同色。** 綠色方框上的標題是棕色，米色方框上的標題是綠色。
- **四種鹼基的顏色只屬於鹼基。** 它們用在色帶、頁碼旁的標記、雙螺旋，以及圖示裡的鹼基，不用於其他地方。
- **圖案只是點綴。** 一張投影片一段雙螺旋，只放在置中的頁面。小圖示放在邊緣，絕不指向文字。
- **標題下方不畫線。** 這件事交給留白。

## 色彩

| token | 色值 | 用途 |
| --- | --- | --- |
| `ground` | #F3F2F2 | 每張投影片與頁面的底色 |
| `title` | #15301B | 標題、各級標題、表頭 |
| `text` | #201F1D | 所有要讀的文字、表格線與座標軸 |
| `gray-text` | #504D4D | 圖表中第三個系列的名稱 |
| `source` | #7D7979 | 投影片底部的引用與來源行 |
| `green-box` | #CFE9D4 | 重點框、目前的步驟、摘要、標出的表格列 |
| `brown-deep` | #5A3B0A | `green-box` 上的標題 |
| `beige-box` | #FFE3BF | 與綠色方框並排的第二個方框 |
| `green-deep` | #244D2E | `beige-box` 與 `gold` 上的標題 |
| `green` | #337344 | 大數字、章節編號、項目符號、圖案、雙螺旋的一股 |
| `brown` | #A06F24 | 圖案、雙螺旋的另一股。不用於文字 |
| `brown-text` | #7D5411 | 第二個大數字、第二個系列的名稱 |
| `green-soft` | #A3C9AA | 時程長條 |
| `gold` | #FACB8D | 進行中的步驟、圖案的小填色 |
| `rule` | #CFCBCB | 格線與表格列之間的線 |
| `series-1` | #337344 | 第一個圖表系列，圓形 |
| `series-2` | #A06F24 | 第二個圖表系列，方形 |
| `series-3` | #7D7979 | 第三個圖表系列，三角形；不顯著的資料；門檻線 |
| `base-a` | #74B283 | 鹼基 A |
| `base-t` | #CE867B | 鹼基 T |
| `base-c` | #669BB8 | 鹼基 C |
| `base-g` | #C39B5F | 鹼基 G |

- `text` 與 `title` 在底色與兩種方框上的對比至少 11:1，方框標題至少 7:1。
- `green` 與 `brown-text` 在 `ground` 上至少 5:1，用於大數字與粗體名稱，不用於長段文字。
- 圖表系列除了顏色，也靠標記形狀與寫出來的名稱區分。最多三個。
- `source` 刻意比較淺，在 `ground` 上的對比是 3.8:1，只用於引用與來源行。

## 字型

兩種字型，都在 Google Fonts 上，也都可以免費使用。

- **Nunito** 用於英文與數字，Regular 與 Bold，基因與物種名稱用 Italic。
- **Chiron GoRound TC**（昭源環方）用於繁體中文，Regular 與 Bold。它的圓角與 Nunito 相配。

投影片以 1920 × 1080 繪製。PowerPoint 字級適用於標準的 13.33 × 7.5 英寸投影片。Canva 字級是依 1920 × 1080 px 的設計換算的。

| 樣式 | 字型 | PowerPoint | Canva | 用途 |
| --- | --- | --- | --- | --- |
| `closing-title` | Nunito Bold | 128 | 192 | 結尾投影片的大字 |
| `section-title` | Nunito Bold | 118 | 177 | 章節標題 |
| `cover-title` | Nunito Bold | 106 | 159 | 簡報標題，最多兩行 |
| `section-number` | Nunito Bold | 95 | 142.5 | 章節編號 |
| `key-figure` | Nunito Bold | 88 | 132 | 圖表旁的一個大數字 |
| `message` | Nunito Bold | 80 | 120 | 要讓人記住的一句話 |
| `slide-title` | Nunito Bold | 48 | 72 | 單行標題 |
| `subtitle` | Nunito Regular | 37 | 55.5 | 置中標題下方 |
| `slide-title-two` | Nunito Bold | 34 | 51 | 兩行標題、方框標題 |
| `slide-body` | Nunito Regular | 34 | 51 | 條列 |
| `slide-table` | Nunito Regular | 32 | 48 | 表格，表頭用 Bold |
| `slide-box` | Nunito Regular | 30 | 45 | 重點框與欄裡的文字，參考文獻略小 |
| `slide-note` | Nunito Regular | 28 | 42 | 圖表旁、步驟與四象限裡的文字 |
| `slide-small` | Nunito Regular | 24 | 36 | 圖說、圖表文字、報告者那一行。要讓人讀的最小字級 |
| `slide-number` | Nunito Bold | 24 | 36 | 頁碼 |
| `slide-source` | Nunito Regular | 10 | 15 | 只用於引用與來源行 |

A4 上的字級（pt）：文件封面 48、論文標題 27、章節標題 16、小節標題與摘要標題 14、作者 13，內文、表格與圖表文字 12，圖說、參考文獻與頁碼 10.5。

- 單行放不下的投影片標題會自動縮成 34 pt，最多兩行，下方內容不會移動。封面與章節標題也會自動縮小。
- 繁體中文文字要設定 `lang="zh-Hant"`，字級與英文相同。
- 基因名稱用斜體，蛋白質用正體大寫。英文一律使用句首大寫（sentence case）。

### 安裝字型

使用內嵌字型的 PowerPoint 範本時，不需要安裝。

- **PowerPoint：** 從 Google Fonts 安裝 [Nunito](https://fonts.google.com/specimen/Nunito) 與 [Chiron GoRound TC](https://fonts.google.com/specimen/Chiron+GoRound+TC)。兩者的 Bold 都是字族裡真正的粗體，所以按 B 沒有問題。
- **Canva：** 用字型名稱搜尋這兩種字型。如果找不到 Chiron GoRound TC，改用另一種繁體中文圓體。
- **在網頁上：** `bundle.css` 會從 Google Fonts 載入這兩種字型。

## 版面

- **投影片：** 左右邊緣各留 56。在高 1080 的畫布上，內容位於距離上緣 190 到 1000 之間。文字靠左對齊；封面、章節、關鍵訊息與結尾投影片則置中。
- **色帶：** 沿著每張投影片的上緣，高 14，四等分，依 A、T、C、G 排列。A4 只用在封面與論文第一頁。
- **頁碼：** 投影片在右下角，粗體，旁邊有四種鹼基顏色的小標記。A4 在下方置中，沒有裝飾。
- **標誌：** 封面與結尾的右上角，預設是空的。
- **圖說：** 圖的在下方，表的在上方。

## 圖示

十二個基因與植物的線條圖案，綠色與棕色，加上淺綠與米色的填色。沒有實驗器材，也沒有 emoji。清單在 Icon 元件裡，範本的第 22 張投影片可以直接複製。

## 文字語氣

平實而精確。標題是完整的發現；圖說說明量了什麼、在什麼材料上量、量了幾次。寫出重複數，以及誤差線代表什麼。資料是模擬的，或圖案未按比例時，要寫明。

## 使用方式

- **PowerPoint：** 使用 [PowerPoint 範本](#powerpoint-範本)。
- **Google Slides 或 Canva：** 依上表設定字型與字級，顏色取自 `tokens.json`。範本是為 PowerPoint 製作的，沒有在這兩個程式裡試過。
- **任何頁面：** 載入 `tokens.css`，即可使用顏色與 `slide-title` 這類文字 class。
- **React 18：** 先載入 React 與 ReactDOM，再載入 `tokens.css`、`components/bundle.css` 與 `components/bundle.js`。元件在 `window.AcadGeneSimple` 上，props 寫在 `components/index.d.ts`。投影片會填滿所給的寬度，並維持比例。
- **PDF：** 以 100% 列印頁面，並開啟背景。每張投影片與每個 A4 頁面各成一頁。

請從 `DeckTemplate` 或 `PaperTemplate` 開始。裡面的文字、資料與參考文獻全都是範例。

## 從 simple gene 1.0.0 改用這一版

這套系統取代 simple gene，舊版仍保留在它的標籤（tag）下：[simple gene 1.0.0](https://github.com/rhosiqs/design-system/tree/simple-gene-round-v1.0.0/simple-gene-round)。

- **保留的：** 底色、淺綠與米色、綠色與棕色的重點、四種鹼基的顏色（比原來淡一些）、雙螺旋，以及 Nunito。
- **拿掉的：** 4:3 投影片、引言與時間軸投影片、圓點與圓環裝飾、外框，以及海報、履歷與卡片的規則。
- **元件：** 名稱與 props 都改了，所以用舊版元件做的頁面要重寫。

## 授權

acad-gene-simple 2.1.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內，內嵌在 PowerPoint 範本裡的也一樣：Nunito 與 Chiron GoRound TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
