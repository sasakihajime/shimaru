# しまるの島めぐり — 開発メモ（Claude Code 用）

麦さん（小学3年）のための学習ゲーム。算数（1〜3年）と理科（3年）を、島をひらいていく冒険として遊ぶ。
キャラクターは「しまる」（小さくてまるい海の生き物）。プレイヤー名は「麦さん」（むぎさん）。

## いちばん大事な約束
- **公開先のリンクを変えない**：claude.ai の Artifact `https://claude.ai/artifact/9b2aJqRxTevAwVz9gae4FL` に上書き公開する。新しい Artifact を作らない。
- **記録を消さない**：記録はブラウザの localStorage `sansu-shima-v1`。キー名を変えない。データ構造を足すときは `core.js` の `fill()` で「なければ足す」形にし、古い記録で落ちないようにする（`boxOf()` のように 読むときに補う形も可）。
- **APIキーをリポジトリに入れない**：声づくりのスクリプトは `*_tpl.py`（キー空欄）だけを置く。キー入りの実ファイルは `.gitignore` 済み。
- **大きな機能は、作る前に Hajime に意見を聞く**（「まず意見を聞きたい」と言われることが多い）。

## コマンド
```
python3 tools/build.py        # src/ → dist/shimaru.html（公開用）と dist/game.js（テスト用）
node tests/check.js 300       # 全スキル×300問：答え・選択肢・わな・説明アニメの整合
node tests/repeat.js 300      # 島ごとの 8問セッションで 同じ問題が出ないか（0% が合格）
python3 tests/smoke.py        # ブラウザで全部の島を通しで遊ばせ、エラーが出ないか（playwright。授業はとばす）
python3 tests/lesson.py       # 授業を3コース通しで動かす（クラウドでは CHROMIUM=/opt/pw-browsers/chromium）
npm test                      # build + check + repeat
```
変更したら最低 `npm test`。画面やアニメに触れたら `smoke.py` と、playwright のスクリーンショットで目で確かめる。

## Codex との分担
- PR のレビューは Codex が行う。レビューで見てほしいこと（記録を消さない・キーを入れない・答えの正しさ など）は `AGENTS.md` の「Review guidelines」に書いてある。約束を足したら CLAUDE.md と AGENTS.md の両方を直す。
- PR を開いたら（Hajime に頼まれたときだけ）、自動レビューが動かない場合は PR に `@codex review` とコメントするとレビューが始まる。Codex の指摘は 自分で確かめてから直す。

## しくみ（src/ の読みこみ順＝ tools/build.py の JS リスト）
| ファイル | 中身 |
|---|---|
| util.js | 小道具（R, pick, shuffle, fr, dec, uniqChoices, hissan, tlabel …） |
| fig.js / fig2.js | 算数の図（時計・グラフ・数直線・はかり・まきじゃく・そろばん・形 …） |
| sansu.js | `SANSU`：算数スキル（1〜3年、くらしと算数） |
| rika_fig.js / rika_fig2.js | 理科の図（植物・昆虫・かげ・温度計・回路・磁石 …） |
| rika_q.js | `RIKA`：理科スキル（3年、くらしと理科）。`F()` は絵つきカード型の説明 |
| why.js | `WHY`：正解のあとの「どうして？」（スキル:型 → 理由の選択肢、先頭が正解） |
| core.js | 教科・島 `ISL`・着せかえ `WEAR`・記録・出題エンジン（`T()`, `makeQ()`, 間隔反復, `buildQueue()`, `focusMap()`）・`FIELD` |
| pet.js | しまるの絵、レベル |
| voice.js | 効果音・しまるの声（`VOICE_CLIPS` に MP3 を差しこむ）・端末の読み上げ |
| ex.js | 説明アニメのエンジン（`SC`, `M`, `J`, `Tx`, `B`, `D`, `Ln`）・算数の説明 `EX.*`・プレイヤー |
| ex2.js | 算数の説明（v5以降の追加分）、`emb()`, `pill()` |
| rika_ex.js / rika_ex2.js | 理科の説明（現象を動かすアニメ）。rika_ex2 は rika_ex の `EX.*` を包んで拡張している |
| bridge.js | 考え方の「わざ」`WAZA`・算数と理科の「橋」`BR`・のぞき問題 `NZ`・つながり画面 |
| aibou.js | しまると いっしょに（ペースの3パターン `PACES`、しまるの あたま `MIND`、相棒交代型の「しまるの番」）。記録は `S.pace`・`S.mind`（しまるのノート）・`S.paceLog` |
| lesson.js | 単元に入る前の授業 `LESSON`（いまは g3_divr。じっくり・ふつう・ちょっと）。台本は `docs/lessons/` 。記録は `S.lesson` |
| ui.js | 画面（ホーム・地図・問題・結果・たからばこ・きろく）と `module.exports`（テスト用） |
| base.css / new.css / template.html | 見た目と HTML のわく |
| assets/voice/clips.js | しまるの声 33本（Irodori-TTS で Mac 上で生成 → MP3 化）。build 時に voice.js へ差しこむ |

### 問題の形
`gen()` は `{text, form:[文字 or 空らん番号], ans:[…], choices?, visual?, hint, explain, traps:[{when,msg,tag}], p:{k:説明の種類, …}, tag?, why?}` を返す。
- 型は `const t=T(n)` で選ぶ（山札方式。同じ型が続かない）。スキルの `L:[…]` は型ごとのレベル（1 基本・2 おうよう・3 チャレンジ）。
- `makeQ(id,{avoid,used,force,lo,hi})`：avoid＝同じ問題をさける、used＝セッション内で未使用の型を優先、force＝型を指定（まちがえた型の出しなおし）。
- `p.k` は説明アニメの種類（`EX[p.k]`）。**p の中で `k` を別の意味（倍の数など）に使わない**（上書きされる。過去に `n:k` で回避した）。
- `p.lead` / `p.leadMemo` を付けると、説明の最初に場面の説明ステップが入る（文章題に便利）。
- `traps.when` は「この答えなら この誤解」。`tag` はさかのぼり先のスキル。

### 説明アニメ（シーン）
`const s=SC(340,高さ)` → `s.add(id, svg, {x,y,r,s,sx,sy,o})` → `s.step(字幕, {id:{x,y,r,s,sx,sy,o,f(塗り),k(線),t(文字),d(遅れ秒),u(長さ秒)}}, メモ)`。
- 1つの画面の中で物を動かして見せる（**画面をコロコロ切り替えない**：3年生は前の画面を覚えていないため。Hajime からの指摘）。
- step の set に出てくる id は、必ず add 済みにする（check.js が見る）。
- 字幕は読み上げられる。`sayify()` が単位や記号を読みに直す。

## 子ども向けの文章
- ひらがな多め、ことばの切れ目に空白（「1目もりは 何人？」）。漢字は3年までに習うもの中心。
- しまるの口調はやさしく、はげます。まちがいを責めない。
- 理科は、文字だけでなく図や動き（現象そのもの）で実感させる。

## 学習の設計（いまの実装）
- 交互練習：山札で型を配る。1回の8問で同じ問題を出さない。
- まちがえた型だけ、数字を変えて 2〜3問後に「もういちど」（意図したくり返し）。
- 間隔反復：スキルごとに box 0〜5、復習日 1・2・4・8・16日後。島の挑戦に、クリア済みの島から復習を最大2問まぜる（★には数えない）。
- 足場かけ：はじめは得意度に合わせたレベル。2問つづけて正解で上げ、まちがえたら下げる。
- 例題効果：はじめての単元では、数字のちがう同じ型の例題アニメを先に見られる。
- 前の学年へさかのぼる：`focusMap()` が苦手の原因になりそうな 1・2年の単元を探す。
- 論証の芽：正解のあと ときどき「どうして？」。口で説明：しまるに声で教えるボタン。
- 分野をこえる：理科を解いたあと、使った算数の「わざ」を自分で選ぶ「橋」、上の学年をのぞく「のぞき問題」。

## 学習指導要領
- 現行（平成29年告示）に合わせている。算数1〜3年・理科3年の内容との対応は `docs/curriculum.md`。
- 次の学習指導要領（2030年度〜、案）から先取りした要素：くらしの港（社会を読み解く数学）、くらしの町（理科と日常生活）、どうして？、口で説明。答申で中身が決まるまで、島の並べ替え（6分野・4分野）はしない。

## 声
- 決まったセリフ33本は Mac で Irodori-TTS（`tools/voice/irodori_shimaru_tpl.py`、候補1番の声）で作った MP3。
- 問題ごとに変わる読み上げ（説明・のぞき・橋）は端末の声（speechSynthesis）。
- 読みの補正：「しまる」→シマル、「むぎさん」→ムギさん。

## 単元しらべデータベース
- `docs/units/`：単元ごとの子ども向けカード（予想→おどろき→つぎの問い）と、大人向けの背景・つながり（目的は「知るって たのしい」）。しくみは `docs/units/README.md`、新しい単元は `docs/units/PROMPT.md`。
- 点検 `python3 tools/check_units.py --write`（出典・タグ・3年までの漢字）、保護者向け要約の生成 `python3 tools/units_md.py <id>`。`status: done` は Hajime が付ける。

## これからやること
- `docs/roadmap.md` を見る（単元に入る前の「授業」機能の案など）。
- じゅぎょうの目的と原則は `docs/lesson-concept.md`。授業やしまるの役に触れるときは先に読む。
