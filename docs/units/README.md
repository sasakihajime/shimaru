# 単元しらべデータベース

単元ごとの背景（歴史・へえ・やってみよう・なぞ）と、ほかの単元や教科とのつながりを集めたデータベースです。
目的は、麦さんに「知るって たのしい」と思ってもらうこと。正しさは出典で支え、楽しさは「へえ」「やってみよう」「なぞ」で作ります。

## ファイル
| ファイル | 中身 |
|---|---|
| `index.json` | 目次。単元の id・status（todo / draft / done）・更新日 |
| `concepts.json` | 単元をまたいでつなぐ「考え方タグ」（周期・等分・まとまり・あまり…）。各タグが使われている単元の一覧つき |
| `<id>.json` | 単元のデータ（id は `src/sansu.js`・`src/rika_q.js` のスキル id と同じ） |
| `<id>.md` | 保護者向けの要約 |
| `PROMPT.md` | 新しい単元を調べるときのプロンプト |
| `../../tools/check_units.py` | 点検スクリプト（出典の参照切れ・タグ・目次の整合） |

## 単元データの形（schema 2）
| キー | 中身 |
|---|---|
| `id`, `name`, `grade`, `subject`, `updated`, `kid_reviewed` | 基本情報。`kid_reviewed` は子ども向けの文を点検した日 |
| `concepts` | この単元に関わる考え方タグ |
| `curriculum` | 学習指導要領の本文・解説（ページ番号つき）。`game_match` はゲームの問題との重なり |
| `picks` | いちおし3つ（`hee:id` / `try:id` / `mysteries:id`）と理由 |
| `hee` | へえ！な事実。`question`（浮かぶ問い）、`wow` 1〜3、`kid_ok`、`kid` |
| `history` | 歴史。`story`（だれが・何に困って・どうした・`kid`）、`confidence`（high / mid / low） |
| `try` | やってみよう（`how`, `needs`, `time`, `kid`） |
| `mysteries` | なぞのまま（まだ分かっていないこと） |
| `uses` | くらしでの使い道（`type` は単元ごとに決める。g3_divr は ceil / floor / remainder / share / adult） |
| `links_math` | 算数の中のつながり（`skill` はスキル id か null、`relation` は before / after） |
| `links_subjects` | ほかの教科とのつながり（`strength` は strong / mid / weak） |
| `misconceptions` | よくある誤解と研究の出典 |
| `talk` | `dinner`（夕ごはんの一言）、`faq`（子どもの質問と答え） |
| `game_ideas` | ゲームに使う案（hooks / nozoki / bridge / why / themes） |
| `sources` | 出典。`key` で参照する。`checked` に確かめ方と日付を書く |

ほとんどの項目は `concepts`（タグ）と `sources`（出典の key）を持ちます。子ども向けの文はどれも `kid` です。
キーを足すときは、なくても読める任意のキーにします（古いデータを壊さない）。

## 新しい単元を足す
1. `PROMPT.md` の【対象】を書きかえて、Claude Code に渡す。
2. できたら `python3 tools/check_units.py` が OK になることを確かめる。
3. `index.json` の status を done にする（出典を本文で確かめたとき）。

## 進みぐあい
`index.json` を見る。いま done になっているのは g3_divr（あまりのあるわり算）。
