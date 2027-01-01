<div align="center">

<h1>lichen</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/lichen-v2.2.0/lichen"><img src="https://img.shields.io/badge/version-v2.2.0-2680c2" alt="版本 2.2.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="lichen 的溫室控制卡片，深色與淺色並列"></p>

</div>

安靜的底色、圓潤的字，加上一點顏色。lichen 是通用的介面系統，深色淺色都有，適合 App、網站、儀表板與各種工具。介面本身保持中性，讓人先看到內容；黃、陶土色（clay）、綠、藍各自只負責一件事。所有文字都用同一種圓體字，數字也是，而且沒有任何文字小於 15px。

它是一套規則、顏色與尺寸。規則說明 25 種元素的外觀與行為，不規定怎麼寫程式，所以任何工具或框架都能用。

## 這裡有什麼

| 部分 | 內容 |
| --- | --- |
| [`rules/`](rules/README.md) | 規則：基本規則，以及分成 7 組的 25 種元素（英文） |
| [`tokens.json`](tokens.json) | 所有顏色、尺寸、圓角與陰影，深色淺色都有 |
| [`tokens.css`](tokens.css) | 同樣的內容，寫成 CSS 變數 |
| [`icons/`](icons) | 22 個線性圖示，每個一份 SVG 檔 |
| [`example/`](example) | 一個頁面放齊 25 種元素，可以直接操作 |
| [`fonts/`](fonts) | 字型與它的授權 |

1.4.0 以前的 lichen 還附有現成的 React 元件。現在不再包含，舊檔保留在 [`lichen-v1.4.0` 標籤](https://github.com/rhosiqs/design-system/tree/lichen-v1.4.0/lichen)。外觀、顏色與尺寸都沒有變。

## 範例頁，有字型與沒有字型

`example/` 裡的頁面只是範例：用 HTML、CSS 與少量程式做出 lichen 的其中一種方法，規則完全不依賴它。下載檔案後用瀏覽器打開即可。

| 檔案 | 大小 | 什麼時候用 |
| --- | --- | --- |
| [`lichen.html`](example/lichen.html) | 3.6 MB | 希望沒有網路也顯示正確。字型就在檔案裡。 |
| [`lichen-no-fonts.html`](example/lichen-no-fonts.html) | 0.2 MB | 想要小一點的檔案。裡面沒有字型，會從 Google Fonts 載入。 |

## 原則

- **畫面上最顯眼的是內容。** 底色、卡片與控制元件都保持中性。如果使用者的內容還沒放上去，畫面就已經很花，就把顏色拿掉。
- **一種顏色只做一件事。** `yellow` 是主要動作，以及目前開啟或需要注意的東西。`clay` 是可以按或已經選取的東西：有用的次要動作，以及所有選取中的項目。`green` 只用於已儲存或已確認。`blue` 只用於資訊，絕不當作任何可按元件的填色。`red` 是失敗或即將刪除的東西。任何一種都不拿來裝飾。
- **選取與按鈕靠外形區分。** 兩者都是 `clay`。選取中的項目是同一組同類項目裡唯一有填色的那個，字重 600，圓角不會是完全的圓。次要動作則是膠囊形按鈕，文字以動詞開頭。
- **用填色，不用外框。** 按鈕、chip、分段（segment）、分頁（tab）與開關都沒有邊框。選取狀態同時靠填色與字重 600 表示。
- **所有東西都讀得清楚。** 文字至少 15px，在該顏色適用的每種底色上對比至少 4.5:1。比較低調的文字用字重 500 的 `text-secondary`，不用更淡的灰。
- **不能用時變淡，不要藏起來。** 目前不能用的控制元件留在原位，顯示為 `disabled`，並在旁邊說明原因。

## 色彩

深色是第一主題；淺色是同一套系統放在暖色紙面上。預設跟隨裝置設定，同時提供手動切換。

| token | 深色 | 淺色 | 用途 |
| --- | --- | --- | --- |
| `ground` | #121213 | #F3F1ED | 頁面底色 |
| `surface` | #1C1C1E | #FFFFFF | 卡片、對話框、未選取的 chip、欄位 |
| `raised` | #27272A | #E7E4DE | 中性按鈕、分段控制的軌道、工具提示 |
| `line` | #353538 | #D2CEC6 | 分隔線、格線、空的軌道 |
| `outline` | #7C7973 | #7F7B74 | 只用在欄位、核取方塊與單選鈕的邊緣 |
| `text` | #EDEBE7 | #1C1B19 | 文字與圖示，也用在 `blue` 與 `green` 上 |
| `text-secondary` | #C4C0B8 | #45423D | 輔助文字，字重 500 以上 |
| `disabled` | #928F88 | #66635D | 只用在目前不能用的控制元件 |
| `yellow` | #EAB53B | #EAB53B | 唯一表示啟用中的顏色，上面放 `on-yellow` |
| `gold` | #AD8320 | #BA7C03 | 第二種黃，只用在線條與標記 |
| `clay` | #8F6547 | #7A5234 | 次要動作、選取中，上面放 `on-clay` |
| `on-clay` | #FFFFFF | #FFFFFF | `clay` 上的文字與圖示 |
| `blue` | #4A6B9B | #BBD3F6 | 只用於資訊，絕不用在可按的東西 |
| `green` | #567246 | #C7E1B9 | 已儲存、已確認 |
| `red` | #C35335 | #FFCBC4 | 失敗、破壞性動作，上面放 `on-red` |
| `on-red` | #FFFFFF | #1C1B19 | `red` 上的文字與圖示 |
| `glass` | #1C1C1E, 70% | #FFFFFF, 30% | 選用：浮動頂列 |
| `glass-strong` | #1C1C1E, 85% | #FFFFFF, 65% | 選用：同上，用在照片與近黑色區塊上方 |

在淺色中，`blue`、`green`、`red` 與 `yellow` 的填色刻意偏淡，所以填色絕不單獨承擔意義。全部顏色，以及什麼可以放在什麼上面：[Basics](rules/basics.md#colors)。

## 字型

全部使用 Chiron GoRound TC（昭源環方）：拉丁字母、繁體中文與數字都是。字重 400、500 與 600。

| 樣式 | 字級 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- |
| `display` | 28 / 35 | 600 | 頁面標題 |
| `title` | 20 / 30 | 600 | 區段、卡片與對話框標題 |
| `body` | 16 / 25 | 400 | 內文、列、表格儲存格 |
| `secondary` | 16 / 25 | 500 | 輔助文字，用 `text-secondary` |
| `label` | 15 / 20 | 500 | 名稱、圖說、提示、圖表標籤 |
| `button` | 15 / 20 | 600 | 按鈕與選取中的標籤 |
| `value` | 21 / 27 | 600 | 數值與計數 |

## 高度與觸控

所有可以按的東西，觸控高度至少 44px，即使看起來比較小。

| 元件 | 看起來的高度 | 觸控高度 |
| --- | --- | --- |
| 按鈕、圖示按鈕、浮動頂列的連結 | 32px | 44px |
| 分段（segment） | 32px，放在 40px 的軌道內 | 44px |
| 分頁（tab） | 36px | 44px |
| 欄位、下拉選單 | 40px | 觸控螢幕上 44px |
| Scroll spy 的連結 | 36px | 觸控螢幕上 44px |
| 清單列 | 44px | 44px |

間距、圓角、狀態、焦點、動態與文字語氣都在[基本規則](rules/basics.md)。

## 選用元件

卡片下方柔和的[陰影](rules/optional-parts.md#shadow)、玻璃質感的[浮動頂列](rules/optional-parts.md#floating-header)，以及直線或大弧線的 [scroll spy](rules/optional-parts.md#scroll-spy)。預設關閉，需要時才開啟；沒有它們的頁面也是完整的 lichen。

## 使用方式

- **任何工具：** 讀[規則](rules/README.md)，數值從 `tokens.json` 取用。
- **網頁：** 載入 `tokens.css`，寫 `var(--clay)`、`var(--space-4)` 或 `var(--radius-md)`。在根元素設定 `data-theme="dark"` 或 `data-theme="light"`；預設為深色。
- **字型，線上載入：** 從 [Google Fonts](https://fonts.google.com/specimen/Chiron+GoRound+TC) 載入 Chiron GoRound TC。
- **字型，自己保存一份：** 載入 [`fonts/fonts.css`](fonts/fonts.css)，2.6 MB。它收錄 5,411 個常用字，較少見的字會以裝置本身的字型顯示；需要時請從 Google Fonts 取得完整版本。

範例頁已用計算與模擬瀏覽器檢查過。模糊、捲動與觸控還沒有在真的裝置上試過。

## 授權

lichen 2.2.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內：Chiron GoRound TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
