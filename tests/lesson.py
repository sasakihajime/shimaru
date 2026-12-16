"""授業（単元に入る前）を ブラウザで 通しで うごかす。じっくり・ふつう・ちょっと の 3コースと、
しまるに 教える ながれ（まちがった 理由 → 正しい 理由）を たしかめる。
  python3 tests/lesson.py [スクリーンショットの フォルダ]"""
import os, sys
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else None
EXE = os.environ.get('CHROMIUM')  # クラウドでは /opt/pw-browsers/chromium

def click_text(pg, t):
    pg.locator('#lsc button', has_text=t).first.click()

with sync_playwright() as p:
    b = p.chromium.launch(**({'executable_path': EXE} if EXE else {}))
    pg = b.new_page(viewport={'width': 400, 'height': 860})
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto('file://' + os.path.join(ROOT, 'dist', 'shimaru.html')); pg.wait_for_timeout(300)
    pg.evaluate("()=>{S.sound=false;S.lesson={};S.mind={};save()}")
    shot = lambda n: OUT and pg.screenshot(path=os.path.join(OUT, n))

    # じっくり（はじめて）
    pg.evaluate("start('one','g3_divr')"); pg.wait_for_timeout(200)
    assert pg.is_visible('#lsbd'), '授業が 出ない'
    assert 'じっくり' in pg.inner_text('.lstag')
    shot('l1.png'); click_text(pg, 'いっしょに'); click_text(pg, '4まい')
    for _ in range(6):
        if pg.locator('#ls1').count() == 0: break
        pg.click('#ls1'); pg.wait_for_timeout(500)
    shot('l2.png'); click_text(pg, 'くばれる'); pg.wait_for_timeout(4500)
    shot('l3.png'); click_text(pg, 'しきに'); pg.wait_for_timeout(100)
    pg.click('#lsc [data-v="4"]'); pg.click('#lsc [data-v="2"]'); pg.wait_for_timeout(2700)
    pg.wait_for_timeout(2500)  # しまるが 17まいを くばる
    shot('l4.png'); click_text(pg, 'ちがう'); pg.wait_for_timeout(600)
    ok = pg.evaluate("MIND.g3_divr.ideas.small.ok")
    wrong = pg.locator('#lsc [data-t]').filter(has_not_text=ok).first; wrong.click(); pg.wait_for_timeout(1400)
    assert 'くらべて' in pg.inner_text('#lsc'), 'ヒントが 出ない'
    pg.locator('#lsc [data-t]', has_text=ok).click(); pg.wait_for_timeout(3200)
    shot('l5.png'); pg.fill('#lsin', 'のこりで まだ くばれたら だめ'); pg.click('#ls1'); pg.wait_for_timeout(200)
    st = pg.evaluate("[!!sess.q, S.mind.g3_divr.small.w, S.lesson.g3_divr.log[0].c, S.lesson.g3_divr.log[0].tt]")
    assert st[0] and st[1] == 'のこりで まだ くばれたら だめ' and st[2] == 'jikkuri' and st[3] == 2, st

    # ふつう（2回目。ぜんぶ くばる → 式 → 知っているので 島へ）
    pg.evaluate("()=>{S.sk.g3_divr={h:[1,0,1,1],t:[],last:0,flag:0,n:4};start('one','g3_divr')}"); pg.wait_for_timeout(200)
    assert 'ふつう' in pg.inner_text('.lstag'), pg.inner_text('.lstag')
    pg.click('#lsall'); pg.wait_for_timeout(2600)
    pg.click('#lsc [data-v="4"]'); pg.click('#lsc [data-v="2"]'); pg.wait_for_timeout(2700)
    shot('l6.png'); pg.click('#ls1'); pg.wait_for_timeout(200)
    assert pg.evaluate("!!sess.q"), 'ふつうの あと 問題に 入らない'

    # ちょっと（とくい）
    pg.evaluate("()=>{S.sk.g3_divr={h:[1,1,1,1,1,1,1,1],t:[],last:0,flag:0,n:8};start('one','g3_divr')}"); pg.wait_for_timeout(200)
    assert 'ちょっと' in pg.inner_text('.lstag'), pg.inner_text('.lstag')
    click_text(pg, '4きゃく'); pg.wait_for_timeout(2000); pg.click('#ls1'); pg.wait_for_timeout(200)
    assert pg.evaluate("!!sess.q")
    # 島（わり算の谷）でも 授業が 出る
    pg.evaluate("start('isle','s_tani')"); pg.wait_for_timeout(200)
    assert pg.is_visible('#lsbd')
    b.close()
print('errors:', errs[:5]); sys.exit(1 if errs else 0)
