<div align="center">

<h1>simple gene</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/simple-gene-round-v1.0.0/simple-gene-round"><img src="https://img.shields.io/badge/version-v1.0.0-2680c2" alt="版本 1.0.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="用 simple gene 排的溫室週報：折線圖、三線表與兩個重點框"></p>

</div>

simple gene 是一套簡潔、有力、輕微點綴的學術視覺系統。淺灰米底、深墨文字，以代表 A／T／C／G 四種鹼基的色條和雙螺旋作為識別。其餘裝飾只用淺綠與米色。文件、4:3 學術簡報、16:9 標準簡報，以及任何其他格式，都沿用同一套規則。

## 核心原則

- **內容優先**：裝飾全部放在 `Decor` 層、在內容之下，不承載任何資訊。移除裝飾後，版面仍然要能成立。
- **輕點綴**：大面積色塊只用 `green-300`、`green-200`、`accent-200`（淺綠、米）。實心小圓點用 `green-400`、`accent-300`，圓環用 `green-600`、`accent-400`。每頁裝飾不超過 8 個元素，四角最多占兩角。
- **ATCG 只出現一次**：`gene-a`（綠）、`gene-t`（紅）、`gene-c`（藍）、`gene-g`（金）只用在 `GeneStripe` 與 `Helix`，每頁最多一條色條。紅和藍不可當文字色、底色或強調色。
- **一頁一件事**：一頁文件只開一個章節；一張投影片只講一個重點。

## 內容與語氣

- 中文用全形標點；中英混排時，英文與數字前後不另外加空格，交給字型處理。
- 標題是名詞片語，例如「研究經歷」「實驗設計」，不用問句或驚嘆號。英文副標（kicker）全大寫，例如 `SECTION TITLE`、`METHODS`。
- 目錄序號用國字加頓號（一、二、三、）；章節大編號用兩位阿拉伯數字（01、02）。
- 圖表編號全文統一：中文文件用「圖 1.」「表 1.」，英文或學術簡報用「Fig. 1.」「Table 1.」。表號在表上方，圖號在圖下方。
- 不用 emoji；不用裝飾性圖示。

## 色彩

- 底色一律 `bg`。次一層（圖片佔位、程式碼區塊）用 `surface`。不使用白底卡片。
- 文字色：主文 `ink`；次要文字與頁碼用 `neutral-700`；學校、系所等次標題用 `neutral-800`。
- 強調文字只有兩個：綠 `green-700`（章節編號、奇數目錄序號、圖表編號）與棕 `accent-700`（小節標題、偶數目錄序號、連結）。
- 英文副標（kicker）用 `neutral-700`（5.8:1）。`neutral-600` 在 `bg` 上只有 3.85:1，不可用於文字。
- `accent`（金）在 `bg` 上對比 3:1，只當圖形、圓點或外框使用，不當內文色。
- 外框 `frame`（2px、`radius-frame`）只用在封面、目錄與標題投影片。

## 字型

- 字族 `sans`：Nunito（拉丁字母與數字）→ Noto Sans TC（思源黑體，繁體中文）。兩者都在 Google Fonts 上，Canva 也內建，所以網頁、Canva、Word 都能做出同樣的版面。
- 在 Canva 製作時：英文與數字用 **Nunito**，中文用 **Noto Sans TC**。想要圓一點的中文，可以改用 Canva 內建的 **源泉丸ゴシック**（源泉圓體）。它同樣以思源字形為基礎，字寬相近，換字型後版面大致不變。
- 字重規則：**只用兩個字重，而且標題的筆畫一定比內文粗**。內文、圖說、頁尾、小標籤用 Regular（400）；所有標題、小節標題、目錄項目、表頭、圖表編號、英文副標用 Bold（700）。在 Canva 就是按 **B** 或不按 **B**，不需要找中間字重。
- 中文標題字距放寬：一般標題 0.08–0.12em，置中大標 0.2em，目錄大標 0.4em。內文字距 0.02em。
- **A4 文件**（畫布 794×1123，與 Canva A4 相同）：`doc-display` 64、`doc-name` 48、`doc-section` 36、`doc-toc` 26、`doc-h3` 20（棕色 `accent-700`）、**`doc-body` 14**／行高 1.8、`doc-caption` 12。
- **簡報**（16:9 為 1920×1080，4:3 為 1440×1080；兩者同高、字級共用。畫布 1080 高等於 PowerPoint 的 540pt，所以 px ÷ 2 ＝ pt，數值也與 Canva 1920×1080 簡報相同）：`slide-display` 120（60pt；4:3 為 104）、`slide-section` 112（56pt）、`slide-title` 80（40pt）、`slide-h3` 64（32pt）、**`slide-body` 56（28pt）**、`slide-caption` 44（22pt）、`slide-kicker` 32（16pt）、`slide-footer` 28（14pt）。
- 簡報字級以大教室後排可讀為準：觀眾必須讀的文字（內文、圖說、表格、參考文獻）不可小於 `slide-caption`（22pt）。只有英文副標和頁尾這類輔助資訊可以更小。

## 間距與圓角

- 間距階：`space-1` 6 → `space-2` 10 → `space-3` 14 → `space-4` 18 → `space-5` 24 → `space-6` 40 → `space-7` 56 → `space-8` 64。A4 頁邊距為 `page-margin`（18mm）。
- 圓角：色條 `radius-xs`、重點框與圖片 `radius-sm`、外框 `radius-frame`、標籤 `radius-pill`。其他地方都是直角。
- 不使用陰影。層次靠底色（`bg`／`surface`／`green-100`／`accent-100`）與 1px `divider` 區分。

## 三種主要用途

### 1. 文件（A4）

- 頁序：`DocCover` → `Toc` → 內文頁 `DocPage`。
- 內文頁的裝飾 `decor` 在 `a`、`b`、`c` 之間輪替，並搭配同字母的 `SectionTitle`（A 用編號版、B 用圓點版、C 用置中版）。
- 內文頁不加外框；頁尾用 `PageFooter`，內容為文件名稱加頁碼。

### 2. 學術簡報（4:3）

- 比例 `ratio="4:3"`（1440×1080）。內文 56px（28pt），每行約 22 個全形字，條列不超過 5 點。
- 常用頁：`TitleSlide` → `SectionSlide` → `ContentSlide`、`FigureSlide` → 參考文獻（在 `ContentSlide` 內放 `References`）→ 結尾 `TitleSlide`。
- 數據一律用 `DataTable`（三線表）與 `Figure`。投影片上的表格以 4 欄 5 列為上限，完整數據請放在講義或附錄。

### 3. 標準簡報（16:9）

- 比例 `ratio="16:9"`（1920×1080）。內文 56px（28pt），條列不超過 5 點；優先用雙欄 `columns` 或 `FigureSlide`，少用整頁文字。
- 裝飾以 `quiet` 為預設；章節頁用 `a` 或 `c`。`b` 的點陣會壓到左上角標題，投影片不使用。

### 簡報範本

- `DeckTemplate` 是完整的 18 頁範本，頁序為：封面、目錄、章節頁、單欄、雙欄、三欄、四象限、資料表、長條圖、折線圖、時間軸、滿版圖、圖＋重點、兩圖比較、引言、重點結論、參考文獻、結尾。4:3 與 16:9 版面相同。
- 新增投影片時，複製範本中最接近的那一頁再改內容，不要從空白頁重新排版。

### 4. 其他格式（海報、履歷、證書、名片等）

- 沿用同一組 token：`bg` 底、`ink` 字、`sans` 字族，強調色只用 `green-700`／`accent-700`。
- 識別只保留一個 `GeneStripe`，可視需要加一個 `Helix`；裝飾挑一組 `Decor` 預設。`Decor` 的尺寸以短邊的 1/210 為單位，所以在任何比例下都能維持同樣的比例感。
- 大尺寸版面（例如 A1 海報）直接等比放大字級，行高與字距比例不變。

## 圖示與標誌

- 本系統不含圖示組，也不含標誌。機構或單位標誌放進 `Emblem`，只能使用實際的圖檔，不可自行繪製或仿製。
- 需要圖示時，使用單色線性圖示，顏色用 `ink` 或 `green-700`，線寬與文字筆畫接近。

## 使用方式

- `tokens.css` 由 `tokens.json` 產生，提供所有色彩、間距、圓角與字級。先載入 `tokens.css`，再載入 `components/bundle.css`；少了它，元件不會有顏色。
- 元件需要 React 18：在 React 與 ReactDOM 之後載入 `components/bundle.js`，元件就在 `window.SimpleGene` 上，屬性寫在 `components/index.d.ts`。
- 只需要文字樣式時，載入 `tokens.css` 就能直接用 `doc-body`、`slide-title` 等 class。字型是由 `bundle.css` 載入的，這時要自己從 Google Fonts 載入。
- 元件的說明與範例文字都是繁體中文。

## 注意事項

- 字型採用 Google Fonts 線上載入（Nunito、Noto Sans TC），沒有附字型檔。離線使用或匯出 PDF 前，請先確認字型已經載入。

## 授權

MIT，© 2026 Rhosiqs，全文見 [`LICENSE`](LICENSE)。字型沿用各自的授權，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
