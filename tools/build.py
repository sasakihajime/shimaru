#!/usr/bin/env python3
"""しまるの島めぐり：src/ の部品を 1枚の HTML に まとめる。
  python3 tools/build.py          → dist/shimaru.html（公開用）と dist/game.js（テスト用）
"""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
# 読みこみ順に意味がある（あとの部品が 前の部品の関数・定数を つかう）
JS = ['util.js', 'fig.js', 'fig2.js', 'sansu.js', 'rika_fig.js', 'rika_fig2.js', 'rika_q.js', 'why.js',
      'core.js', 'pet.js', 'voice.js', 'ex.js', 'ex2.js', 'rika_ex.js', 'rika_ex2.js', 'bridge.js', 'aibou.js', 'lesson.js', 'ui.js']
CSS = ['base.css', 'new.css']

def rd(p):
    with open(p, encoding='utf-8') as f:
        return f.read()

def main():
    js = ''.join(rd(os.path.join(SRC, f)) for f in JS)
    clips = os.path.join(ROOT, 'assets', 'voice', 'clips.js')
    if os.path.exists(clips) and '--no-voice' not in sys.argv:
        js = js.replace('/* VOICE_CLIPS_INJECT */', rd(clips), 1)
    css = ''.join(rd(os.path.join(SRC, f)) for f in CSS)
    html = rd(os.path.join(SRC, 'template.html')).replace('/*CSS*/', css, 1).replace('/*JS*/', js, 1)
    os.makedirs(os.path.join(ROOT, 'dist'), exist_ok=True)
    with open(os.path.join(ROOT, 'dist', 'shimaru.html'), 'w', encoding='utf-8') as f:
        f.write(html)
    # node で読みこめる版（テスト用）：ブラウザの 道具を かんたんな 代わりで うめる
    stub = ("var localStorage={_:{},getItem(k){return this._[k]||null},setItem(k,v){this._[k]=String(v)},removeItem(k){delete this._[k]}};\n"
            "var window=globalThis;var navigator={};\n")
    with open(os.path.join(ROOT, 'dist', 'game.js'), 'w', encoding='utf-8') as f:
        f.write(stub + js)
    print(f'dist/shimaru.html {len(html.encode())//1024} KB')

if __name__ == '__main__':
    main()
