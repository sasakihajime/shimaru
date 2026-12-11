#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
しまるの声を Irodori-TTS（Macの中で動く日本語音声合成）で作るスクリプト

つかい方（ターミナルで 1行ずつ）
  0) じゅんび（はじめの 1回だけ。10〜20分くらい。モデルを数GBダウンロードします）
       cd ~/Claude/shimaru && python3 irodori_shimaru.py --setup
  1) 声をえらぶ（しまるの説明文から、候補の声を作る）
       cd ~/Claude/shimaru && python3 irodori_shimaru.py --preview
     → preview_irodori フォルダの音声を聞いて、気に入った番号を決める
  2) 全セリフを作る（例：2番が気に入ったとき）
       cd ~/Claude/shimaru && python3 irodori_shimaru.py --pick 2
     → shimaru-voice-irodori.json ができる。Claude に「できた」と伝える
"""
import argparse, base64, json, os, shutil, subprocess, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.join(HERE, "Irodori-TTS")
PREV = os.path.join(HERE, "preview_irodori")
OUTD = os.path.join(HERE, "shimaru_voice_irodori")
MODEL = "Aratako/Irodori-TTS-v4.1-Small"

LINES = __LINES__

SAMPLE = "やっほー！ ぼく、シマル。ムギさん、きょうも いっしょに ぼうけん しよう！"

# しまるの声の説明（VoiceDesign）。番号ごとに 声を作る
CAPTIONS = [
    "小さくてまるい海の生き物のマスコット。高めでかわいい、元気いっぱいの子どものような声。明るくはずむ話し方。",
    "やさしくておっとりした、小さな男の子のような声。ゆっくり、あたたかく話しかける。",
    "高くてキラキラした、アニメのマスコットキャラクターの声。にこにこ笑顔で、はきはき話す。",
    "少しハスキーで元気な、いたずら好きの小さな生き物の声。楽しそうに、はずむように話す。",
]
SEED = 1234

# 読み方の補正（音声合成に送るときだけ置きかえる）
PRON = {"しまる": "シマル", "むぎさん": "ムギさん"}


def pron(t):
    for k, v in PRON.items():
        t = t.replace(k, v)
    return t


def run(cmd, cwd=None, check=True):
    print("  $", " ".join(cmd) if len(" ".join(cmd)) < 160 else " ".join(cmd)[:160] + " …")
    return subprocess.run(cmd, cwd=cwd, check=check)


def uv_path():
    p = shutil.which("uv")
    if p:
        return p
    for c in [os.path.expanduser("~/.local/bin/uv"), os.path.expanduser("~/.cargo/bin/uv"), "/opt/homebrew/bin/uv"]:
        if os.path.exists(c):
            return c
    return None


def setup():
    uv = uv_path()
    if not uv:
        print("uv を インストールします…")
        run(["sh", "-c", "curl -LsSf https://astral.sh/uv/install.sh | sh"])
        uv = uv_path()
        if not uv:
            sys.exit("uv が 見つかりません。ターミナルを 開きなおして、もう一度 --setup を 実行してください。")
    if not os.path.isdir(REPO):
        print("Irodori-TTS を ダウンロードします…")
        run(["git", "clone", "https://github.com/Aratako/Irodori-TTS.git", REPO])
    else:
        run(["git", "pull"], cwd=REPO, check=False)
    print("Python の じゅんびを します（数分かかります）…")
    run([uv, "sync", "--extra", "cpu"], cwd=REPO)
    print("\nじゅんび できました。つぎは:\n  cd ~/Claude/shimaru && python3 irodori_shimaru.py --preview")


DEVICE = None


def infer(text, out_wav, caption=None, ref=None, seed=SEED):
    """Irodori-TTS で 1つ 作る。mps（Macの GPU）で だめなら cpu で やりなおす"""
    global DEVICE
    uv = uv_path()
    if not uv or not os.path.isdir(REPO):
        sys.exit("まだ じゅんびが できていません。先に:\n  cd ~/Claude/shimaru && python3 irodori_shimaru.py --setup")
    base = [uv, "run", "--no-sync", "python", "infer.py", "--hf-checkpoint", MODEL,
            "--text", text, "--output-wav", out_wav, "--seed", str(seed)]
    if caption:
        base += ["--caption", caption]
    base += ["--ref-wav", ref] if ref else ["--no-ref"]
    for dev in ([DEVICE] if DEVICE else ["mps", "cpu"]):
        t0 = time.time()
        r = subprocess.run(base + ["--model-device", dev, "--codec-device", dev], cwd=REPO)
        if r.returncode == 0 and os.path.exists(out_wav) and os.path.getsize(out_wav) > 1000:
            if not DEVICE:
                DEVICE = dev
                print(f"（{ 'Mac の GPU（mps）' if dev == 'mps' else 'CPU' } で 動きました。1つ {time.time()-t0:.0f}秒）")
            return
        if DEVICE:
            break
        print(f"  {dev} では 動かなかったので、ほかの 方法で やりなおします…")
    sys.exit("音声を 作れませんでした。上に 出た エラーを Claude に 貼ってください。")


def to_m4a(wav):
    m4a = wav[:-4] + ".m4a"
    try:
        subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", wav, m4a],
                       check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        return m4a, "audio/mp4"
    except Exception:
        return wav, "audio/wav"


def preview():
    os.makedirs(PREV, exist_ok=True)
    for i, cap in enumerate(CAPTIONS, 1):
        out = os.path.join(PREV, f"{i}.wav")
        print(f"\n[{i}/{len(CAPTIONS)}] {cap}")
        infer(SAMPLE, out, caption=cap)
        print("  作成:", out)
    print("\n聞きくらべて、気に入った番号で:\n  cd ~/Claude/shimaru && python3 irodori_shimaru.py --pick 番号")


def pick(n):
    ref = os.path.join(PREV, f"{n}.wav")
    if not os.path.exists(ref):
        sys.exit(f"{ref} が ありません。先に --preview を 実行してください。")
    cap = CAPTIONS[n - 1]
    os.makedirs(OUTD, exist_ok=True)
    clips = {}
    for i, (k, text) in enumerate(LINES.items(), 1):
        wav = os.path.join(OUTD, f"{k}.wav")
        if not (os.path.exists(wav) and os.path.getsize(wav) > 1000):
            # 候補の声を「お手本」にして、同じ声で 作る
            infer(pron(text), wav, caption=cap, ref=ref, seed=SEED + i)
        f, mime = to_m4a(wav)
        clips[k] = {"mime": mime, "b64": base64.b64encode(open(f, "rb").read()).decode("ascii")}
        print(f"[{i}/{len(LINES)}] {k}: {text}")
    out = os.path.join(HERE, "shimaru-voice-irodori.json")
    json.dump({"engine": "irodori", "model": MODEL, "caption": cap, "lines": LINES, "clips": clips},
              open(out, "w", encoding="utf-8"), ensure_ascii=False)
    print(f"\nできました → shimaru-voice-irodori.json （{os.path.getsize(out)//1024} KB）")
    print("Claude に「できた」と伝えてください。")


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--setup", action="store_true")
    p.add_argument("--preview", action="store_true")
    p.add_argument("--pick", type=int)
    p.add_argument("--redo", action="store_true", help="作った セリフを 消して 作りなおす")
    a = p.parse_args()
    if a.setup:
        setup()
    elif a.preview:
        preview()
    elif a.pick:
        if a.redo and os.path.isdir(OUTD):
            shutil.rmtree(OUTD)
        pick(a.pick)
    else:
        p.print_help()


if __name__ == "__main__":
    main()
