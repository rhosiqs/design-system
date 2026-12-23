# GeneStripe

ATCG 色條：simple gene 的識別。依序列上色，同鹼基相連合併成一段，75% 不透明度。

- 使用者提供：`sequence`（A／T／C／G，其他字元忽略）、`vertical`、`thickness`（mm，預設 2）、`length`。
- 色彩對應：A＝`gene-a` 綠、T＝`gene-t` 紅、C＝`gene-c` 藍、G＝`gene-g` 金（沿用定序層析圖慣例）。
- 紅、藍只出現在這條色條上。每頁最多一條。
