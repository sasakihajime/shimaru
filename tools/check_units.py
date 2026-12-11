#!/usr/bin/env python3
"""docs/units/ の単元データベースを点検する。
python3 tools/check_units.py
- 各単元の JSON が読めるか
- sources の参照切れ・使われていない出典
- concepts.json にない考え方タグ
- concepts.json の units と、各単元の concepts が合っているか
- index.json に載っているか、picks の参照先があるか
"""
import json, os, sys, glob
D = os.path.join(os.path.dirname(__file__), '..', 'docs', 'units')
err = []
concepts = json.load(open(os.path.join(D, 'concepts.json')))['concepts']
cids = {c['id'] for c in concepts}
index = json.load(open(os.path.join(D, 'index.json')))
idx_ids = {u['id'] for u in index['units']}
used_by = {c: set() for c in cids}

def walk(x, key, out):
    if isinstance(x, dict):
        for k, v in x.items():
            if k == key and isinstance(v, list) and all(isinstance(i, str) for i in v):
                out.extend(v)
            else:
                walk(v, key, out)
    elif isinstance(x, list):
        for i in x:
            walk(i, key, out)

for f in sorted(glob.glob(os.path.join(D, '*.json'))):
    name = os.path.basename(f)
    if name in ('concepts.json', 'index.json'):
        continue
    try:
        u = json.load(open(f))
    except Exception as e:
        err.append(f'{name}: JSON が読めない {e}')
        continue
    uid = u.get('id')
    if uid not in idx_ids:
        err.append(f'{name}: index.json に {uid} がない')
    keys = {s['key'] for s in u.get('sources', [])}
    refs = []
    walk({k: v for k, v in u.items() if k != 'sources'}, 'sources', refs)
    for k in set(refs) - keys:
        err.append(f'{name}: 出典 {k} が sources にない')
    for k in keys - set(refs):
        err.append(f'{name}: 出典 {k} がどこからも使われていない')
    cs = []
    walk(u, 'concepts', cs)
    for c in set(cs):
        if c not in cids:
            err.append(f'{name}: 考え方タグ {c} が concepts.json にない')
        else:
            used_by[c].add(uid)
    ids = {f'{sec}:{x["id"]}' for sec in ('hee', 'try', 'mysteries') for x in u.get(sec, []) if 'id' in x}
    for p in u.get('picks', []):
        if p['ref'] not in ids:
            err.append(f'{name}: picks の {p["ref"]} が見つからない')
    for h in u.get('hee', []):
        if h.get('kid_ok') and not h.get('kid'):
            err.append(f'{name}: hee:{h["id"]} は kid_ok なのに kid の文がない')

for c in concepts:
    if set(c.get('units', [])) != used_by[c['id']]:
        err.append(f'concepts.json: {c["id"]} の units {sorted(c.get("units", []))} が実際 {sorted(used_by[c["id"]])} と合わない')

print('\n'.join(err) if err else 'OK')
sys.exit(1 if err else 0)
