#!/usr/bin/env python3
"""docs/units/（単元しらべデータベース）を点検する。

  python3 tools/check_units.py           # 点検だけ
  python3 tools/check_units.py --write   # 点検して docs/units/links.json（タグ→項目の索引）を書き出す

エラー（ERR）があると終了コード 1。注意（WARN）は表示だけ。
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
D = os.path.join(ROOT, 'docs', 'units')
errs, warns = [], []


def E(msg):
    errs.append(msg)


def W(msg):
    warns.append(msg)


def load(path):
    try:
        with open(path, encoding='utf-8') as f:
            return json.load(f)
    except Exception as e:  # noqa: BLE001
        E(f'{os.path.relpath(path, ROOT)}: JSON が読めない（{e}）')
        return None


# ---- 共通データ ----
KANJI = set()
with open(os.path.join(ROOT, 'tools', 'kanji_g1_3.txt'), encoding='utf-8') as f:
    for line in f:
        if not line.startswith('#') and ':' in line:
            KANJI |= set(line.split(':', 1)[1].strip())
if len(KANJI) != 440:
    E(f'tools/kanji_g1_3.txt: 1〜3年の漢字が {len(KANJI)} 字（440字のはず）')

SKILLS = set()
for js in ('sansu.js', 'rika_q.js'):
    with open(os.path.join(ROOT, 'src', js), encoding='utf-8') as f:
        SKILLS |= set(re.findall(r"\{id:'([a-z0-9_]+)',(?:g:|[^}]{0,40}subj:)", f.read()))

concepts = load(os.path.join(D, 'concepts.json')) or {}
IDEAS = {c['id'] for c in concepts.get('ideas', []) if 'id' in c}
THEMES = {c['id'] for c in concepts.get('themes', []) if 'id' in c}
TAGS = IDEAS | THEMES
if len(TAGS) != len(concepts.get('ideas', [])) + len(concepts.get('themes', [])):
    E('concepts.json: id が重複している')

index = load(os.path.join(D, 'index.json')) or {}
IDX = {}
for u in index.get('units', []):
    if 'id' not in u:
        E('index.json: id のない単元がある')
        continue
    if u['id'] in IDX:
        E(f'index.json: {u["id"]} が重複')
    IDX[u['id']] = u

entities = load(os.path.join(D, 'entities.json')) or {}
ENT = {e.get('id') for e in entities.get('entities', [])}
ent_src_map = {s.get('key'): s for s in entities.get('sources', [])}
ent_src = set(ent_src_map)
for e in entities.get('entities', []):
    for k in e.get('sources', []):
        if k not in ent_src:
            E(f'entities.json: {e.get("id")} の出典 {k} がない')

ENUM = {
    'status': {'todo', 'draft', 'done'},
    'confidence': {'high', 'mid', 'low'},
    'strength': {'school', 'life'},
    'relation': {'prereq', 'same_structure', 'extends', 'story'},
    'card_type': {'hee', 'try', 'nazo', 'story'},
    'when': {'hook', 'after', 'bridge'},
    'basis': {'source', 'calc', 'guess'},
    'how': {'fulltext', 'snippet', 'abstract', 'none'},
    'tier': {'original', 'institution', 'web'},
    'direction': {'math_helps', 'subject_helps', 'both'},
    'subject': {'kokugo', 'shakai', 'rika', 'seikatsu', 'ongaku', 'zukou', 'katei', 'taiiku',
                'gaikokugo', 'sougou', 'doutoku', 'tokkatsu'},
}
GRADE = re.compile(r'^([1-6](-[1-6])?)?$')
DATE = re.compile(r'^\d{4}-\d{2}-\d{2}$')
SECTIONS = ('cards', 'history', 'reserve', 'uses', 'links_math', 'links_subjects', 'misconceptions')
links = {t: [] for t in TAGS}


def check_kid(name, where, text):
    """子ども向けの文：1〜3年の漢字だけ、3文以内、長い文には空白。"""
    if not text:
        return
    bad = sorted({c for c in text if '一' <= c <= '鿿' and c not in KANJI})
    if bad:
        E(f'{name}: {where} の kid に4年以上の漢字 {"".join(bad)}')
    n = len([s for s in re.split(r'[。！？!?]', text) if s.strip()])
    if n > 3:
        W(f'{name}: {where} の kid が {n} 文（3文まで）')
    if len(text) > 20 and ' ' not in text and '　' not in text:
        E(f'{name}: {where} の kid にことばの切れ目の空白がない')


def walk_kid(name, where, x):
    if isinstance(x, dict):
        for k, v in x.items():
            if k in ('kid', 'reveal', 'next', 'kid_name') and isinstance(v, str):
                check_kid(name, f'{where}.{k}', v)
            elif k == 'ask' and isinstance(v, dict):
                check_kid(name, f'{where}.ask.q', v.get('q', ''))
                for c in v.get('choices', []):
                    check_kid(name, f'{where}.ask.choices', c)
            else:
                walk_kid(name, f'{where}.{k}', v)
    elif isinstance(x, list):
        for i, v in enumerate(x):
            walk_kid(name, f'{where}[{i}]', v)


def check_unit(path):
    name = os.path.basename(path)
    u = load(path)
    if not isinstance(u, dict):
        return
    uid = u.get('id')
    if f'{uid}.json' != name:
        E(f'{name}: ファイル名と id（{uid}）が合わない')
    if uid not in IDX:
        E(f'{name}: index.json にない')
    elif IDX[uid].get('status') != u.get('status'):
        E(f'{name}: status が index.json と合わない')
    if not os.path.exists(os.path.join(D, f'{uid}.md')):
        W(f'{name}: {uid}.md がない（python3 tools/units_md.py {uid}）')
    if u.get('schema') != 4:
        W(f'{name}: schema が 4 ではない')
    if uid not in SKILLS:
        E(f'{name}: スキル id {uid} が src/ にない')
    if u.get('status') not in ENUM['status']:
        E(f'{name}: status が {u.get("status")}')
    if not DATE.match(str(u.get('updated', ''))):
        E(f'{name}: updated の日付の形')
    for t in u.get('core', []):
        if t not in IDEAS:
            E(f'{name}: core の {t} が concepts.json の ideas にない')
        else:
            links[t].append(f'{uid}:core')

    # 出典
    src = {}
    for s in u.get('sources', []):
        k = s.get('key')
        if not k:
            E(f'{name}: key のない出典')
            continue
        if k in src:
            E(f'{name}: 出典 {k} が重複')
        src[k] = s
        ch = s.get('checked', {})
        if not isinstance(ch, dict) or ch.get('how') not in ENUM['how'] or not DATE.match(str(ch.get('date', ''))):
            E(f'{name}: 出典 {k} の checked は {{how, date}} にする')
        if s.get('tier') not in ENUM['tier']:
            E(f'{name}: 出典 {k} の tier が {s.get("tier")}')
    used_src = set()

    # 項目
    ids = {}
    for sec in SECTIONS:
        for i, it in enumerate(u.get(sec, [])):
            where = f'{sec}[{i}]'
            iid = it.get('id')
            if not iid:
                E(f'{name}: {where} に id がない')
            elif iid in ids:
                E(f'{name}: id {iid} が重複（{ids[iid]} と {sec}）')
            else:
                ids[iid] = sec
            tags = it.get('concepts', [])
            for t in tags:
                if t not in TAGS:
                    E(f'{name}: {where} のタグ {t} が concepts.json にない')
                else:
                    links[t].append(f'{uid}:{sec}:{iid}')
                if t in u.get('core', []):
                    W(f'{name}: {where} に core のタグ {t} が付いている（core は単元に1回だけ）')
            if len(tags) > 2:
                W(f'{name}: {where} のタグが {len(tags)} 個（2個まで）')
            ks = it.get('sources', [])
            used_src.update(ks)
            for k in ks:
                if k not in src:
                    E(f'{name}: {where} の出典 {k} が sources にない')
            if sec in ('cards', 'uses', 'reserve', 'history', 'misconceptions'):
                basis = it.get('basis', 'source')
                if basis not in ENUM['basis']:
                    E(f'{name}: {where} の basis が {basis}')
                if basis == 'source' and not ks:
                    E(f'{name}: {where} に出典がない（計算で確かめられるなら basis:"calc"）')
            if sec in ('cards', 'history') and it.get('basis', 'source') == 'source' and ks and not it.get('quote'):
                E(f'{name}: {where} に quote（出典の該当箇所）がない')
            if it.get('quote') and len(it['quote']) > 120:
                W(f'{name}: {where} の quote が {len(it["quote"])} 字（100字くらいまで）')
            conf = it.get('confidence')
            if sec in ('history', 'misconceptions') and conf is None:
                E(f'{name}: {where} に confidence がない')
            if conf is not None:
                if conf not in ENUM['confidence']:
                    E(f'{name}: {where} の confidence が {conf}')
                hows = [src[k].get('checked', {}).get('how') for k in ks if k in src]
                tiers = [src[k].get('tier') for k in ks if k in src]
                if conf == 'high' and hows and 'fulltext' not in hows:
                    E(f'{name}: {where} は本文で確かめた出典がないのに confidence high')
                if conf == 'high' and tiers and set(tiers) == {'web'} and len(ks) < 2:
                    E(f'{name}: {where} はウェブの出典1つだけなのに confidence high')
                if conf == 'low' and it.get('kid'):
                    E(f'{name}: {where} は confidence low なのに kid の文がある')
            if it.get('entity') and it['entity'] not in ENT:
                E(f'{name}: {where} の entity {it["entity"]} が entities.json にない')
            st = it.get('story')
            if st:
                if st.get('basis') not in ('source', 'guess'):
                    E(f'{name}: {where}.story に basis（source / guess）がない')
                if st.get('basis') == 'guess' and st.get('kid'):
                    E(f'{name}: {where}.story は推測なのに kid の文がある')
            if sec == 'cards':
                if it.get('type') not in ENUM['card_type']:
                    E(f'{name}: {where} の type が {it.get("type")}')
                if it.get('when') not in ENUM['when']:
                    E(f'{name}: {where} の when が {it.get("when")}')
                for k in ('ask', 'reveal'):
                    if not it.get(k):
                        E(f'{name}: {where} に {k} がない')
                for s in it.get('needs', []):
                    if s not in SKILLS:
                        E(f'{name}: {where} の needs {s} が src/ にない')
            if sec == 'reserve' and it.get('kid') and not it.get('kid_ok'):
                E(f'{name}: {where} は kid_ok でないのに kid の文がある')
            if sec == 'links_math':
                if it.get('relation') not in ENUM['relation']:
                    E(f'{name}: {where} の relation が {it.get("relation")}')
                if it.get('skill') is not None and it['skill'] not in SKILLS:
                    E(f'{name}: {where} の skill {it["skill"]} が src/ にない')
            if sec == 'links_subjects':
                if it.get('strength') not in ENUM['strength']:
                    E(f'{name}: {where} の strength が {it.get("strength")}（school / life。こじつけは載せない）')
                if it.get('skill') is not None and it['skill'] not in SKILLS:
                    E(f'{name}: {where} の skill {it["skill"]} が src/ にない')
                if it.get('subject') not in ENUM['subject']:
                    E(f'{name}: {where} の subject が {it.get("subject")}')
                if it.get('direction') not in ENUM['direction']:
                    E(f'{name}: {where} の direction が {it.get("direction")}（math_helps / subject_helps / both）')
                if not GRADE.match(str(it.get('grade', ''))):
                    E(f'{name}: {where} の grade は "3" や "3-4" の形（くらしなら ""）')
                for k in ('activity', 'math_use'):
                    if not it.get(k):
                        E(f'{name}: {where} に {k} がない')
                ref = it.get('ref')
                if it.get('strength') == 'school':
                    if not (isinstance(ref, dict) and ref.get('source') and ref.get('page') and ref.get('quote')):
                        E(f'{name}: {where} は school なのに ref（相手の教科の解説の source / page / quote）がない')
                    elif ref['source'] not in src:
                        E(f'{name}: {where} の ref.source {ref["source"]} が sources にない')
                    else:
                        if src[ref['source']].get('checked', {}).get('how') != 'fulltext':
                            E(f'{name}: {where} の ref.source は本文で確かめた出典にする')
                        if ref['source'] not in ks:
                            E(f'{name}: {where} の ref.source を sources にも入れる')
                        if len(ref['quote']) > 120:
                            W(f'{name}: {where} の ref.quote が {len(ref["quote"])} 字（100字くらいまで）')
                if it.get('card') and it['card'] not in {c.get('id') for c in u.get('cards', [])}:
                    E(f'{name}: {where} の card {it["card"]} が cards にない')
    # つながり（ほかの教科）が主役。歴史はおまけ
    ls = u.get('links_subjects', [])
    school = [x for x in ls if x.get('strength') == 'school']
    if len(school) < 3:
        W(f'{name}: 解説で裏づけた ほかの教科とのつながり（school）が {len(school)} 件（3件いじょう）')
    if len({x.get('subject') for x in school}) < 3:
        W(f'{name}: school のつながりの教科が {len({x.get("subject") for x in school})} 種類（3教科いじょう）')
    if len(u.get('history', [])) > 2:
        W(f'{name}: history が {len(u["history"])} 件（2件まで。ほかは reserve へ）')
    ls_ids = {x.get('id') for x in ls}
    for c in u.get('cards', []):
        if c.get('bridge') and c['bridge'] not in ls_ids:
            E(f'{name}: cards:{c.get("id")} の bridge {c["bridge"]} が links_subjects にない')
    if len(u.get('cards', [])) > 6:
        E(f'{name}: cards が {len(u["cards"])} 枚（6枚まで。ほかは reserve へ）')
    picks = u.get('picks', [])
    if len(picks) != 3:
        E(f'{name}: picks が {len(picks)} 個（3個にする）')
    card_ids = {c.get('id') for c in u.get('cards', [])}
    for p in picks:
        if p.get('ref') not in card_ids:
            E(f'{name}: picks の {p.get("ref")} が cards にない')
    bridged = {c.get('id') for c in u.get('cards', []) if c.get('bridge')}
    if picks and not any(p.get('ref') in bridged for p in picks):
        E(f'{name}: picks に ほかの教科への橋（bridge のあるカード）が1つもない')
    used_src.update(u.get('curriculum', {}).get('sources', []))
    for k in set(u.get('curriculum', {}).get('sources', [])) - set(src):
        E(f'{name}: curriculum の出典 {k} が sources にない')
    for k in set(src) - used_src:
        W(f'{name}: 出典 {k} がどこからも使われていない')

    # 本文を読んでいない出典だけに頼る項目は、mid 以下で子どもに出さない
    for sec in SECTIONS:
        for it in u.get(sec, []):
            ks = [k for k in it.get('sources', []) if k in src]
            if ks and all(src[k].get('checked', {}).get('how') != 'fulltext' for k in ks):
                if it.get('confidence') == 'high':
                    E(f'{name}: {sec}:{it.get("id")} は本文未読の出典だけなのに high')
                if sec == 'cards' or it.get('kid'):
                    E(f'{name}: {sec}:{it.get("id")} は本文未読の出典だけなのに子どもに出している')
    # 出典の定義が entities.json とずれていないか
    for k, s in src.items():
        es = ent_src_map.get(k)
        if es and es.get('url') != s.get('url'):
            E(f'{name}: 出典 {k} の url が entities.json と違う')
    # md が JSON から作りなおされているか
    mdp = os.path.join(D, f'{uid}.md')
    if os.path.exists(mdp):
        sys.path.insert(0, os.path.join(ROOT, 'tools'))
        import units_md  # noqa: E402
        with open(mdp, encoding='utf-8') as f:
            if f.read() != units_md.render(uid):
                E(f'{name}: {uid}.md が古い（python3 tools/units_md.py {uid}）')
    # done の条件
    if u.get('status') == 'done':
        rv = u.get('reviewed', {})
        if not (rv.get('facts', {}).get('by') and rv.get('kid', {}).get('by')):
            E(f'{name}: done なのに reviewed（facts / kid の点検者）がない')

    walk_kid(name, '', {k: v for k, v in u.items() if k not in ('sources',)})


for path in sorted(glob.glob(os.path.join(D, '*.json'))):
    if os.path.basename(path).startswith('_') or os.path.basename(path) in ('concepts.json', 'index.json', 'entities.json', 'links.json'):
        continue
    check_unit(path)
for uid in IDX:
    if not os.path.exists(os.path.join(D, f'{uid}.json')) and IDX[uid].get('status') != 'todo':
        E(f'index.json: {uid} のファイルがない')
for c in concepts.get('ideas', []) + concepts.get('themes', []):
    check_kid('concepts.json', c.get('id'), c.get('kid', ''))

out = {'about': 'tools/check_units.py --write が作る索引。手で直さない。タグ → [単元:節:項目id]', 'tags': {t: v for t, v in sorted(links.items()) if v}}
lp = os.path.join(D, 'links.json')
if '--write' in sys.argv:
    with open(lp, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
        f.write('\n')
elif os.path.exists(lp):
    with open(lp, encoding='utf-8') as f:
        if json.load(f) != out:
            E('links.json が古い（python3 tools/check_units.py --write）')

for w in warns:
    print('WARN', w)
for e in errs:
    print('ERR ', e)
print('OK' if not errs else f'{len(errs)} 件のエラー')
sys.exit(1 if errs else 0)
