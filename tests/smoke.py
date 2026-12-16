"""ブラウザで dist/shimaru.html を開き、全部の島を 通しで 遊ばせて エラーが 出ないか しらべる。
  python3 tests/smoke.py"""
import os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 400, 'height': 860})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.add_init_script('window.NO_LESSON=1')  # 授業は tests/lesson.py で見る
    pg.goto('file://' + os.path.join(ROOT, 'dist', 'shimaru.html')); pg.wait_for_timeout(400)
    pg.evaluate("()=>{S.sound=false;S.stars=90;ISL.forEach(i=>{S.isl[i.id]=1;S.seen[i.id]=1});save()}")
    for isl in pg.evaluate("ISL.map(i=>i.id)"):
        pg.evaluate(f"start('isle','{isl}')")
        for _ in range(14):
            if not pg.evaluate("!!(sess&&sess.q)"): break
            pg.evaluate("()=>{const q=sess.q,ok=Math.random()<.7;const u=q.choices?[ok?q.ans[0]:q.choices.find(c=>c!==q.ans[0])]:q.ans.map(a=>ok?(Array.isArray(a)?a[0]:a):'1');if(!sess.locked)submit(u)}")
            pg.evaluate("()=>{if(document.querySelector('.brwrap')&&typeof closeLayers==='function')closeLayers()}")
            pg.evaluate("()=>{if(sess&&sess.locked){sess.i++;nextQ()}}")
    for v in ["home()", "mapView('sansu')", "mapView('rika')", "recView()", "wardrobe()", "zukan()", "linkView()"]:
        pg.evaluate(f"()=>{{try{{{v}}}catch(e){{throw e}}}}"); pg.wait_for_timeout(100)
    b.close()
print('errors:', errs[:5]); sys.exit(1 if errs else 0)
