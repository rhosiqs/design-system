<div align="center">

<h1>lichen</h1>

<p><a href="README.md">English</a> · <a href="README.zh-TW.md">繁體中文</a></p>

<p>
<a href="https://github.com/rhosiqs/design-system/tree/lichen-v1.4.0/lichen"><img src="https://img.shields.io/badge/version-v1.4.0-2680c2" alt="版本 1.4.0"></a>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="授權：MIT"></a>
</p>

<p><img src="preview.png" width="840" alt="lichen 的溫室控制卡片，深色與淺色並列"></p>

</div>

安靜的底色、圓潤的字，加上一點顏色。lichen 是通用的介面系統，深色淺色都有，適合 App、網站、儀表板與各種工具。介面本身保持中性，讓人先看到內容；黃、陶土色（clay）、綠、藍各自只負責一件事。所有文字都用同一種圓體字，數字也是，而且沒有任何文字小於 15px。

## 原則

- **畫面上最顯眼的是內容。** 底色、卡片與控制元件都保持中性。如果使用者的內容還沒放上去，畫面就已經很花，就把顏色拿掉。
- **一種顏色只做一件事。** `yellow` 是主要動作，以及目前開啟或需要注意的東西。`clay` 是可以按或已經選取的東西：有用的次要動作，以及所有選取中的項目。`green` 只用於已儲存或已確認。`blue` 只用於資訊，絕不當作任何可按元件的填色。`red` 是失敗或即將刪除的東西。任何一種都不拿來裝飾。
- **選取與按鈕靠外形區分。** 兩者都是 `clay`。選取中的項目是同一組同類項目裡唯一有填色的那個，字重 600，圓角不會是完全的圓。次要動作則是膠囊形按鈕，文字以動詞開頭。
- **用填色，不用外框。** 按鈕、chip、分段（segment）、分頁（tab）與開關都沒有邊框。選取狀態同時靠填色與字重 600 表示。
- **所有東西都讀得清楚。** 文字至少 15px，在 token 指定的每種底色上對比至少 4.5:1。比較低調的文字用字重 500 的 `text-secondary`，不用更淡的灰。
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

- `blue` 與 `green` 上放 `text`，`yellow` 上放 `on-yellow`，`clay` 上放 `on-clay`，`red` 上放 `on-red`。有顏色的填色上絕不放 `text-secondary`。
- `yellow-mark`、`blue-mark`、`green-mark` 與 `red-mark` 是同樣的顏色用在細的東西上：圖表線條、滑桿填色、圖示、錯誤文字。`yellow-mark` 在深色是亮黃，在淺色則是 `gold`，因為亮黃在紙色上只有 1.7:1。
- 在淺色中，`gold` 在 `ground` 上是 3.1:1，在 `surface` 上是 3.5:1，剛好夠當標記。畫的時候至少 2px 粗，只放在這兩種底色上，而且絕不當文字色。
- `overlay` 搭配 `on-overlay`，用於疊在使用者自己圖片上的標籤，兩個主題都相同。
- `disabled` 仍有 4.5:1，但只給控制元件用，不拿來當低調的文字。

**淺色主題的淡填色是刻意的，不是錯誤。** 在淺色中，`blue`、`green` 與 `red` 和底色的對比只有約 1.2:1 到 1.5:1，`yellow` 在 `ground` 上是 1.7:1。它們看起來柔和，邊緣也不明顯，所以填色絕不單獨承擔意義：選取要加上字重 600，狀態要加上圖示或文字，開關要靠滑鈕的位置。不要為了補足而加邊框。`clay` 是例外：它在兩個主題都是深的填色，所以選取中的項目會從旁邊的項目中跳出來。

## 字型

全部使用 Google Fonts 上的 Chiron GoRound TC（昭源環方）：拉丁字母、繁體中文與數字都是。它是字重 200 到 900 的可變字型，lichen 使用 400、500 與 600。

| 樣式 | 字級 / 行高 | 字重 | 用途 |
| --- | --- | --- | --- |
| `display` | 28 / 35 | 600 | 頁面標題 |
| `title` | 20 / 30 | 600 | 區段、卡片與對話框標題 |
| `body` | 16 / 25 | 400 | 內文、列、表格儲存格 |
| `secondary` | 16 / 25 | 500 | 輔助文字，用 `text-secondary` |
| `label` | 15 / 20 | 500 | 名稱、圖說、提示、圖表標籤 |
| `button` | 15 / 20 | 600 | 按鈕與選取中的標籤 |
| `value` | 21 / 27 | 600 | 數值與計數 |

- 沒有任何文字小於 15px，圖說、圖表標籤與法律文字也一樣。放不下就刪字。
- 每個數字一樣寬，所以直欄會對齊，數值變動時也不會跳動。不要為了數字另外加等寬字型。
- 英文一律使用句首大寫（sentence case）。不用全大寫的標籤，也不加字距。
- 繁體中文文字要設定 `lang="zh-Hant"`。

## 間距與形狀

間距以 4px 為格，從 `space-1` 到 `space-6`：按鈕與 chip 之間 8，卡片內的區塊之間、換行的按鈕列之間 12，卡片內側與螢幕邊緣 16，大頁面四周 48。

圓角跟著尺寸走。`radius-sm` 用於核取方塊與工具提示，`radius-md` 用於 chip、欄位與列，`radius-lg` 用於卡片與對話框，`radius-pill` 用於按鈕、狀態標籤與軌道。

卡片靠 `surface` 填色與 `ground` 區分，沒有邊框，除非開啟選用的陰影，否則也沒有陰影。`shadow-float` 只給浮在頁面上的東西用：對話框、選單、工具提示。對話框後面要鋪上 `scrim`。

所有可以按的東西，觸控高度至少 44px，即使看起來比較小。

| 元件 | 看起來的高度 | 觸控高度 |
| --- | --- | --- |
| 按鈕、圖示按鈕、浮動頂列的連結 | 32px | 44px |
| 分段（segment） | 32px，放在 40px 的軌道內 | 44px |
| 分頁（tab） | 36px | 44px |
| 欄位、下拉選單 | 40px | 觸控螢幕上 44px |
| Scroll spy 的連結 | 36px | 觸控螢幕上 44px |
| 清單列 | 44px | 44px |

兩列按鈕之間要留 `space-3`，否則觸控範圍會重疊；分頁之間留 `space-2`。

## 狀態

| 狀態 | 改變什麼 |
| --- | --- |
| 滑鼠移上 | 中性填色升一階到 `line` 或 `raised`；有顏色的填色疊上 `veil` |
| 選取中 | `clay` 填色配 `on-clay`，字重 600 |
| 已儲存 | `green` 填色，加上打勾圖示或「Saved」這類文字 |
| 開啟 | `yellow` 填色配 `on-yellow` |
| 鍵盤焦點 | 2px 的 `focus` 外圈，距離控制元件 2px |
| 不能用 | 文字與圖示為 `disabled`；有顏色的填色改為 `raised` |
| 錯誤 | 欄位邊緣為 `red-mark`，加上圖示與訊息 |

焦點外圈只在使用鍵盤時出現（`:focus-visible`），點擊或觸控時不會出現。它不是按鈕邊框，不能移除：沒有它，用鍵盤的人就看不出自己在哪裡。它在深色是 `yellow`，在淺色是 `text`，所以在每種底色上都遠高於 3:1。

動態只有開關的一次短滑動，裝置要求減少動態時則完全沒有。選用元件另外加了兩種：滑鼠移上時升高 3px 的卡片，以及隨頁面轉動的弧線。

## 選用元件

這些元件預設關閉，需要時才開啟。沒有用到它們的 class 或 props 的頁面，外觀與運作都和以前一樣。

| 元件 | 做什麼 | 純 HTML | React |
| --- | --- | --- | --- |
| 陰影 | 讓卡片稍微浮起 | 卡片加 `lc-shadow`，或在多張卡片外層加 `lc-shadows` | Card 加上 `shadow` |
| 升高 | 滑鼠移上時，抬起本身是連結的卡片 | `lc-shadow-lift`，搭配 `lc-shadow` | 同樣的 class |
| 浮動頂列 | 停留在最上方的玻璃膠囊 | `lc-header` | `FloatingHeader` |
| Scroll spy，直線 | 在一條軌道上標出正在讀的段落 | `lc-spy lc-spy-line`，再呼叫 `Lichen.spy(nav)` | `ScrollSpy` |
| Scroll spy，弧線 | 同樣功能，用會轉動的大弧線 | `lc-spy lc-spy-arc`，再呼叫 `Lichen.spy(nav)` | `ScrollSpy kind="arc"` |

- 一個頁面的卡片要嘛全部有陰影，要嘛全部沒有。
- 每頁最多一個浮動頂列與一個 scroll spy。使用頂列時，在會捲動的元素上設定 `scroll-padding-top: 80px`；scroll spy 也會讀取這個值。
- 頂列的 `glass` 是為 lichen 自己的顏色調的。如果會有照片或近黑色區塊從後面捲過，請用 `strong` 填色。
- 在手機上，兩種 scroll spy 都會變成同一個按鈕，按下後打開清單。

每個元件自己的 README 都有標記寫法與限制。

## 圖表

資料系列依序使用 `blue-mark`、`green-mark` 與 `gold`，最多三個。藍與綠的明度很接近，所以每條線還有自己的標記形狀，名稱也一定寫出來。`yellow-mark` 用來指出某一根長條。`red-mark` 標示超出範圍的值，絕不當作資料系列。

格線是 1px 的 `line`，資料線 2px。標籤用 `label` 樣式與 `text-secondary`；絕不把文字染成資料系列的顏色。圖表放在 `surface` 上。

## 圖示

線性圖示，畫在 24px 的格子上：線寬 1.75、圓頭、無填色，顏色與旁邊的文字相同。整組圖示在 Icon 元件裡。不用 emoji，也不用實心圖示。旁邊沒有文字的圖示，需要給螢幕閱讀器用的標籤。

## 文字語氣

簡短、直白、句首大寫。按鈕以動詞開頭：「Export」、「Keep it」。錯誤訊息說明該怎麼做：「Enter 0 or more.」。說明什麼不能用以及原因：「Unavailable offline」。不用驚嘆號。

## 使用方式

一切都是 token：`var(--blue)`、`var(--space-4)`、`var(--radius-md)`。數值在 `tokens.json`。在根元素設定 `data-theme="dark"` 或 `data-theme="light"`；預設為深色。

- **任何頁面：** 先載入 `tokens.css`，再載入 `components/bundle.css`，就能在純 HTML 使用 `lc-` 開頭的 class。
- **React 18：** 在 React 與 ReactDOM 之後，再載入 `components/bundle.js`。元件在 `window.Lichen` 上，props 寫在 `components/index.d.ts`。
- **不用 React 的 scroll spy：** 只載入 `components/bundle.js`，然後呼叫 `Lichen.spy(nav)`。
- 字型透過 `bundle.css` 從 Google Fonts 載入。如果要自行託管，請從字型自己的專案取得，並保留它的授權。

## 授權

lichen 1.4.0 由 Rhosiqs 製作，以 MIT License 釋出，全文見 [`LICENSE`](LICENSE)。字型不包含在內：Chiron GoRound TC 是另外的作品，採用 SIL Open Font License 1.1，列在 [`THIRD-PARTY.md`](THIRD-PARTY.md)。
