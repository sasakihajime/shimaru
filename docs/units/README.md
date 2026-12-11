# 単元しらべデータベース

単元ごとの背景（歴史・へえ・やってみよう・なぞ）と、ほかの単元や教科とのつながりを集めたデータベースです。
目的は、麦さんに「知るって たのしい」と思ってもらうことです。

- 正しさは、出典と点検スクリプトで支える。
- 楽しさは、子ども向けカード（予想 → おどろき → つぎの問い）で作る。
- 本人の反応（`log`）で、出すカードを入れかえていく。

## ファイル
| ファイル | 中身 |
|---|---|
| `index.json` | 目次。単元の id・status・更新日 |
| `concepts.json` | タグ。ideas（考え方、固定）と themes（題材）。一部の ideas はゲームの「わざ」（`WAZA`）と同じ id |
| `entities.json` | いくつもの単元に出てくる人・本（『塵劫記』など）。説明と出典を1か所にまとめる |
| `links.json` | **生成物**。タグ → [単元:節:項目id] の索引。単元をまたいだつながりは、ここを見る |
| `<id>.json` | 単元のデータ。id は `src/sansu.js`・`src/rika_q.js` のスキル id と同じ |
| `<id>.md` | **生成物**。保護者向けの要約（`tools/units_md.py`） |
| `_template.json` | データの形のひな形 |
| `PROMPT.md` | 新しい単元を調べるときのプロンプト |

道具は2つあります。

- `python3 tools/check_units.py [--write]`：点検する。`--write` を付けると、`links.json` も作りなおす。
- `python3 tools/units_md.py <id> | --all`：保護者向けの md を作る。

## 2つの層
- **子ども向け**：`cards`（6枚まで）と `picks`（いちおし3枚）。1枚は次の形です。
  - `ask`：先に出す問い＋予想の選択肢
  - `reveal`：答えとおどろき
  - `next`：つぎに気になること
- **大人向け**：`curriculum`、`history`、`uses`、`links_math`、`links_subjects`、`misconceptions`、`talk`、`game_ideas`、`reserve`（子どもにはまだ出さない材料）、`sources`。

## 状態（status）
| status | 意味 | だれが付ける |
|---|---|---|
| `todo` | 未着手 | — |
| `draft` | 調べた。点検スクリプトは OK | 調べたエージェント（ここまで） |
| `done` | 事実と子ども向けの文を、別の者が点検した。そのうえで Hajime が中身を見た | Hajime |

点検スクリプトは、いつでも次のことを見ます。

- 本文を読んでいない出典（要旨だけの有料論文など）だけに頼る項目は、確からしさ mid 以下で、子どもに出さない。
- `done` には `reviewed.facts.by` と `reviewed.kid.by` が要る。

## 本人の反応を書く（保護者）
- カードを見せたら、そのカードの `log` に `{"date": "2026-12-20", "reaction": "くいついた / ふつう / スルー", "said": "本人のことば"}` を足す。
- 本人から出た問いは、`mugi_questions` に足す。次に調べる単元やカードの種になります。
- 反応を見て `picks` を入れかえる。

## 新しい単元を足す
1. `PROMPT.md` の【対象】を書きかえて、Claude Code に渡す。
2. 点検スクリプトが OK になり、`<id>.md` ができたことを確かめる。
3. 中身を見て、よければ `status` を `done` にする。

## 進みぐあい
`index.json` を見る。いまは g3_divr（あまりのあるわり算）が draft です。Fable の点検で出た指摘は直してあり、残りは Hajime が見て done にするだけです（`g3_divr.md` の「未確認」の節も参照）。
