#!/usr/bin/env python3
"""小学校学習指導要領（平成29年告示）解説を、教科をまたいで語でさがす。

  python3 tools/kaisetsu.py fetch                 # 解説PDFを取ってきて、ページごとの文字にする（はじめに1回）
  python3 tools/kaisetsu.py search 拍子 拍         # 全教科からさがす（どれかの語をふくむ段落）
  python3 tools/kaisetsu.py search 拍子 -s ongaku  # 教科をしぼる（カンマ区切りで複数可）
  python3 tools/kaisetsu.py search 時刻 -s rika -g 3  # 「第3学年」をふくむページにしぼる

単元しらべ（docs/units/PROMPT.md）で、ほかの教科とのつながりの根拠をさがすのに使う。
結果の p. は「印刷ページ」（ページ下の番号）。取れないときは PDF の枚目（pdf#）を出す。
キャッシュは .cache/kaisetsu/（git に入れない）。
"""
import json
import os
import re
import sys
import urllib.request

ROOT = os.path.normpath(os.path.join(os.path.dirname(__file__), '..'))
CACHE = os.path.join(ROOT, '.cache', 'kaisetsu')
BASE = 'https://www.mext.go.jp'
PDF = {
    'sansu': ('算数', '/content/20211102-mxt_kyoiku02-100002607_04.pdf'),
    'kokugo': ('国語', '/content/20220606-mxt_kyoiku02-100002607_002.pdf'),
    'shakai': ('社会', '/content/20230308-mxt_kyoiku02-100002607_003.pdf'),
    'rika': ('理科', '/content/20211020-mxt_kyoiku02-100002607_05.pdf'),
    'seikatsu': ('生活', '/component/a_menu/education/micro_detail/__icsFiles/afieldfile/2019/03/18/1387017_006.pdf'),
    'ongaku': ('音楽', '/component/a_menu/education/micro_detail/__icsFiles/afieldfile/2019/03/18/1387017_007.pdf'),
    'zukou': ('図画工作', '/component/a_menu/education/micro_detail/__icsFiles/afieldfile/2019/03/18/1387017_008.pdf'),
    'katei': ('家庭', '/content/20240918-mxt_kyoiku01-100002607_02.pdf'),
    'taiiku': ('体育', '/content/20240918-mxt_kyoiku01-100002607.pdf'),
    'gaikokugo': ('外国語活動・外国語', '/content/20220614-mxt_kyoiku02-100002607_11.pdf'),
    'sougou': ('総合的な学習の時間', '/component/a_menu/education/micro_detail/__icsFiles/afieldfile/2019/03/18/1387017_013_1.pdf'),
}


def fetch():
    import pypdf  # noqa: PLC0415
    os.makedirs(CACHE, exist_ok=True)
    for key, (name, path) in PDF.items():
        out = os.path.join(CACHE, f'{key}.json')
        if os.path.exists(out):
            print(f'{name}: あり')
            continue
        pdf = os.path.join(CACHE, f'{key}.pdf')
        if not os.path.exists(pdf):
            req = urllib.request.Request(BASE + path, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=120) as r, open(pdf, 'wb') as f:
                f.write(r.read())
        pages = []
        for i, p in enumerate(pypdf.PdfReader(pdf).pages, 1):
            t = p.extract_text() or ''
            # 印刷ページ：ページの頭（見出しの数行の中）か尻にある、PDFの枚目より少し小さい数
            lines = [x.strip() for x in t.split('\n') if x.strip()]
            cand = [x for x in lines[:8] + lines[-4:] if re.fullmatch(r'[－-]?\d{1,3}[－-]?', x)]
            cand = [int(re.sub(r'\D', '', x)) for x in cand]
            ok = [n for n in cand if 0 <= i - n <= 30]
            pages.append({'pdf': i, 'p': str(ok[0]) if ok else None, 'text': t})
        with open(out, 'w', encoding='utf-8') as f:
            json.dump({'subject': name, 'url': BASE + path, 'pages': pages}, f, ensure_ascii=False)
        print(f'{name}: {len(pages)} ページ')


def search(words, subjects=None, grade=None, width=160):
    hits = 0
    for key in (subjects or PDF):
        fp = os.path.join(CACHE, f'{key}.json')
        if not os.path.exists(fp):
            print(f'（{key} がない。先に fetch）')
            continue
        with open(fp, encoding='utf-8') as f:
            d = json.load(f)
        for pg in d['pages']:
            flat = re.sub(r'\s+', '', pg['text'])
            if grade and f'第{grade}学年' not in flat and f'第{"三" if grade == "3" else grade}学年' not in flat:
                continue
            for w in words:
                for m in re.finditer(re.escape(w), flat):
                    s = max(0, m.start() - width)
                    where = f'p.{pg["p"]}' if pg['p'] else f'pdf#{pg["pdf"]}'
                    print(f'[{d["subject"]} {where}] …{flat[s:m.end() + width]}…\n')
                    hits += 1
    print(f'{hits} 件', flush=True)


if __name__ == '__main__':
    a = sys.argv[1:]
    if not a or a[0] not in ('fetch', 'search'):
        print(__doc__)
        sys.exit(1)
    if a[0] == 'fetch':
        fetch()
    else:
        subj = grade = None
        words = []
        i = 1
        while i < len(a):
            if a[i] == '-s':
                subj = a[i + 1].split(','); i += 2
            elif a[i] == '-g':
                grade = a[i + 1]; i += 2
            else:
                words.append(a[i]); i += 1
        search(words, subj, grade)
