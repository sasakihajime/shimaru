#!/usr/bin/env python3
"""単元データ docs/units/<id>.json から、保護者向けの要約 docs/units/<id>.md を作る。

  python3 tools/units_md.py g3_divr     # 1単元
  python3 tools/units_md.py --all       # index.json の draft / done ぜんぶ

md は生成物なので手で直さない（直すのは JSON）。
"""
import json
import os
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
D = os.path.join(ROOT, 'docs', 'units')
HOW = {'fulltext': '本文で確認', 'snippet': '検索の抜粋で確認', 'abstract': '要旨で確認', 'none': '未読'}
WHEN = {'hook': 'つかみ', 'after': '習ったあと', 'bridge': '橋'}
TYPE = {'hee': 'へえ', 'try': 'やってみよう', 'nazo': 'なぞ', 'story': 'おはなし'}
REL = {'prereq': '前に習う', 'same_structure': '同じしくみ', 'extends': 'あとで広がる', 'story': '歴史でつながる'}
STR = {'school': '相手の教科で習う', 'life': 'くらしで出会う'}
DIR = {'math_helps': '算数がその教科で役立つ', 'subject_helps': 'その教科で算数の意味が見える', 'both': 'おたがいに'}
SUBJ = {'kokugo': '国語', 'shakai': '社会', 'rika': '理科', 'seikatsu': '生活', 'ongaku': '音楽', 'zukou': '図画工作',
        'katei': '家庭', 'taiiku': '体育', 'gaikokugo': '外国語活動', 'sougou': '総合', 'doutoku': '道徳', 'tokkatsu': '特別活動'}


def render(uid):
    with open(os.path.join(D, f'{uid}.json'), encoding='utf-8') as f:
        u = json.load(f)
    src = {s['key']: s for s in u.get('sources', [])}
    order = []

    def fn(keys):
        out = ''
        for k in keys:
            if k not in order:
                order.append(k)
            out += f'[^{order.index(k) + 1}]'
        return out

    cards = {c['id']: c for c in u.get('cards', [])}
    links = {x['id']: x for x in u.get('links_subjects', [])}
    L = [f'# {u["name"]}（{uid}）', '',
         f'> 生成物（`python3 tools/units_md.py {uid}`）。直すときは `{uid}.json` を直す。状態：**{u.get("status")}**、更新 {u.get("updated")}。', '']

    L += ['## いちおし3つ', '']
    for p in u.get('picks', []):
        c = cards.get(p['ref'], {})
        br = links.get(c.get('bridge'), {})
        tag = f'（{SUBJ.get(br.get("subject"), "")}へ）' if br else ''
        L.append(f'- **{TYPE.get(c.get("type"), "")}{tag}：{c.get("ask", {}).get("q", p["ref"])}**　{p.get("why", "")}')
    L.append('')

    L += ['## ほかの教科とのつながり', '',
          '> 「相手の教科で習う」は、その教科の学習指導要領解説にその活動があることを確かめたもの（引用とページ）。'
          'わり算との結びつきは、解説がそう書いているのではなく、このデータの提案（解説が算数との関連を書いているときだけ「解説も算数との関連を明記」と付ける）。', '']
    for l in u.get('links_subjects', []):
        g = f'{l["grade"]}年' if l.get('grade') else ''
        sk = f'、ゲームの `{l["skill"]}`' if l.get('skill') else ''
        L.append(f'### {SUBJ.get(l.get("subject"), l.get("subject"))}{"（" + g + "）" if g else ""}：{l["topic"]}')
        dr = f'・{DIR.get(l.get("direction"), "")}' if l.get('strength') == 'school' else ''
        L.append(f'- {STR.get(l.get("strength"), "")}{dr}{sk}' + ('・解説も算数との関連を明記' if l.get('explicit') else ''))
        r = l.get('ref')
        refs = f'（解説 p.{r["page"]}「{r["quote"]}」{fn([r["source"]])}）' if r else ''
        L.append(f'- その教科でやること：{l.get("activity", "")}{refs}')
        other = [x for x in l.get('sources', []) if not r or x != r['source']]
        L.append(f'- わり算との つながり：{l.get("math_use", "")}{fn(other)}')
        if l.get('kid'):
            L.append(f'- 子どもへ：{l["kid"]}')
        if l.get('card'):
            L.append(f'- カード：{l["card"]}')
        L.append('')

    L += ['## 算数の中のつながり', '']
    for l in u.get('links_math', []):
        sk = f'`{l["skill"]}`' if l.get('skill') else f'{l.get("grade")}年'
        L.append(f'- {REL.get(l.get("relation"), "")}：{l["topic"]}（{sk}）— {l.get("how", "")}')
    L.append('')

    L += ['## 子ども向けカード（予想 → おどろき → つぎの問い）', '']
    for c in u.get('cards', []):
        ask = c.get('ask', {})
        ch = '／'.join(ask.get('choices', []))
        br = links.get(c.get('bridge'), {})
        tag = f'・{SUBJ.get(br.get("subject"), "")}への橋' if br else ''
        L.append(f'### {TYPE.get(c.get("type"), "")}（{WHEN.get(c.get("when"), "")}{tag}）：{c["id"]}')
        L.append(f'- 問い：{ask.get("q", "")}' + (f'（{ch}）' if ch else ''))
        if c.get('how'):
            L.append(f'- やり方：{c["how"]}')
        L.append(f'- こたえ：{c.get("reveal", "")}{fn(c.get("sources", []))}')
        if c.get('next'):
            L.append(f'- つぎ：{c["next"]}')
        if c.get('note'):
            L.append(f'- メモ：{c["note"]}')
        L.append('')

    L += ['## くらしでの使い道', '']
    for x in u.get('uses', []):
        L.append(f'- {x["scene"]}{"（大人向け）" if x.get("audience") == "adult" else ""}：{x["example"]}{fn(x.get("sources", []))}')
    L.append('')

    L += ['## よくある誤解（研究）', '']
    for m in u.get('misconceptions', []):
        L.append(f'- **{m["name"]}**：{m.get("detail", "")}{fn(m.get("sources", []))}')
        if m.get('note'):
            L.append(f'  - 注：{m["note"]}')
    L.append('')

    L += ['## 歴史（おまけ）', '']
    for h in u.get('history', []):
        L.append(f'- **{h["title"]}**（{h.get("era", "")}・{h.get("place", "")}、確からしさ {h.get("confidence", "")}）：{h.get("detail", "")}{fn(h.get("sources", []))}')
        if h.get('note'):
            L.append(f'  - 注：{h["note"]}')
    L.append('')

    t = u.get('talk', {})
    L += ['## 夕ごはんの一言', ''] + [f'- {s}' for s in t.get('dinner', [])] + ['']
    L += ['## 子どもに聞かれたら', ''] + [f'- **{q["q"]}** {q["a"]}' for q in t.get('faq', [])] + ['']

    L += ['## 未確認・出典が弱いもの', '']
    weak = []
    for sec in ('cards', 'history', 'reserve', 'misconceptions'):
        for it in u.get(sec, []):
            if it.get('confidence') in ('mid', 'low') or it.get('note'):
                weak.append(f'- {sec}:{it.get("id")}：確からしさ {it.get("confidence", "-")}。{it.get("note", "")}')
    notread = [k for k, s in src.items() if s.get('checked', {}).get('how') != 'fulltext']
    L += weak
    if notread:
        L.append('- 本文を読んでいない出典：' + '、'.join(notread))
    L.append('')

    L += ['## 出典', '']
    for i, k in enumerate(order, 1):
        s = src.get(k, {})
        ch = s.get('checked', {})
        L.append(f'[^{i}]: {s.get("author", "")}「{s.get("title", k)}」{s.get("year", "")} {s.get("url", "")}（{HOW.get(ch.get("how"), "")} {ch.get("date", "")}）')
    return '\n'.join(L).rstrip() + '\n'


def build(uid):
    with open(os.path.join(D, f'{uid}.md'), 'w', encoding='utf-8') as f:
        f.write(render(uid))
    print(f'wrote docs/units/{uid}.md')


if __name__ == '__main__':
    if '--all' in sys.argv:
        with open(os.path.join(D, 'index.json'), encoding='utf-8') as f:
            ids = [u['id'] for u in json.load(f)['units'] if u.get('status') in ('draft', 'done')]
    else:
        ids = sys.argv[1:]
    for i in ids:
        build(i)
