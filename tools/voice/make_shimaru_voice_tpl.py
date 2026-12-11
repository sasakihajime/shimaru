#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
しまるの声を Google の音声合成で作るスクリプト（Mac 用・追加インストール不要）

つかい方（ターミナルで 1行ずつ）
  1) 声をえらぶ（候補の声で同じセリフを作る）
       cd ~/Claude/shimaru && python3 make_shimaru_voice.py --preview
     → preview フォルダの音声を聞いて、気に入った番号を決める
  2) 全セリフを作る（例：3番が気に入ったとき）
       cd ~/Claude/shimaru && python3 make_shimaru_voice.py --pick 3
     → shimaru-voice.json ができる。Claude に「できた」と伝える

キーの種類
  ・Google AI Studio のキー（aistudio.google.com/api-keys で作ったもの）
      → Gemini の音声合成を使う（しまるの「話し方」を言葉で指定できる）
  ・Google Cloud コンソールの APIキー（AIza…）で Cloud Text-to-Speech を有効にしたもの
      → Cloud Text-to-Speech を使う（--engine cloud をつける）
"""
import argparse, base64, json, os, subprocess, sys, tempfile, urllib.request, urllib.error

# ▼▼▼ ここに APIキーを貼ってください（" " の中に）▼▼▼
API_KEY = ""
# ▲▲▲ 貼ったら保存して、ターミナルで python3 make_shimaru_voice.py --preview ▲▲▲

LINES = __LINES__

SAMPLE = "やっほー！ ぼく、しまる。むぎさん、きょうも いっしょに ぼうけん しよう！"

# しまるの話し方（Gemini に伝える）
STYLE = ("a tiny, round, cheerful sea-creature mascot speaking Japanese to a young child: "
         "bright, bouncy and warm, a little high-pitched and squeaky, gentle and encouraging, never shouting")

# Gemini の候補（声の名前, 話し方の追加指定）
GEMINI_CANDIDATES = [
    ("Puck", ""),
    ("Leda", ""),
    ("Laomedeia", ""),
    ("Sadachbia", ""),
    ("Zephyr", ""),
    ("Puck", "even smaller and cuter, playful, with a little giggle in the voice"),
]
GEMINI_MODELS = ["gemini-3.8-flash-tts", "gemini-3.1-flash-tts-preview", "gemini-2.5-flash-preview-tts"]
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/interactions"

# Cloud Text-to-Speech の候補（声の名前, 高さ, はやさ）
CLOUD_CANDIDATES = [
    ("ja-JP-Neural2-B", 6.0, 1.05), ("ja-JP-Neural2-B", 9.0, 1.10), ("ja-JP-Wavenet-A", 7.0, 1.05),
    ("ja-JP-Wavenet-B", 6.0, 1.05), ("ja-JP-Standard-A", 8.0, 1.05), ("ja-JP-Wavenet-C", 10.0, 1.05),
]
CLOUD_URL = "https://texttospeech.googleapis.com/v1/text:synthesize"


def post(url, body, headers):
    h = {"Content-Type": "application/json; charset=utf-8"}
    h.update(headers)
    req = urllib.request.Request(url, data=json.dumps(body).encode("utf-8"), method="POST", headers=h)
    try:
        with urllib.request.urlopen(req, timeout=90) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"{e.code} {e.read().decode('utf-8', 'ignore')[:500]}")


def find_audio(obj):
    """Gemini の応答から音声データ（base64）を探す"""
    if isinstance(obj, dict):
        if obj.get("type") == "audio" and obj.get("data"):
            return obj["data"]
        inline = obj.get("inlineData") or obj.get("inline_data")
        if isinstance(inline, dict) and inline.get("data"):
            return inline["data"]
        for v in obj.values():
            r = find_audio(v)
            if r:
                return r
    elif isinstance(obj, list):
        for v in obj:
            r = find_audio(v)
            if r:
                return r
    return None


def pcm_to_wav(pcm, rate=24000):
    import struct
    return (b"RIFF" + struct.pack("<I", 36 + len(pcm)) + b"WAVEfmt " + struct.pack("<IHHIIHH", 16, 1, 1, rate, rate * 2, 2, 16)
            + b"data" + struct.pack("<I", len(pcm)) + pcm)


class Gemini:
    def __init__(self, key):
        self.key, self.model = key, None

    def synth(self, text, voice, extra=""):
        style = STYLE + ((". " + extra) if extra else "")
        models = [self.model] if self.model else GEMINI_MODELS
        last = ""
        for m in models:
            body = {"model": m,
                    "input": [{"type": "user_input", "content": [{"type": "text", "text": text,
                               "annotations": [{"type": "speech_metadata", "style": style}]}]}],
                    "response_format": {"type": "audio"},
                    "generation_config": {"speech_config": [{"voice": voice}]}}
            try:
                res = post(GEMINI_URL, body, {"x-goog-api-key": self.key})
            except RuntimeError as e:
                last = str(e)
                if last.startswith("404") or "not found" in last.lower():
                    continue
                raise
            data = find_audio(res)
            if not data:
                last = "音声が 返ってきませんでした: " + json.dumps(res, ensure_ascii=False)[:300]
                continue
            raw = base64.b64decode(data)
            if raw[:4] != b"RIFF":
                raw = pcm_to_wav(raw)
            if not self.model:
                self.model = m
                print(f"（Gemini {m} で つながりました）")
            return raw, "wav"
        raise RuntimeError(last or "Gemini に つながりませんでした")


class Cloud:
    def __init__(self, key):
        self.key = key

    def synth(self, text, voice, pitch, rate):
        body = {"input": {"text": text}, "voice": {"languageCode": "ja-JP", "name": voice},
                "audioConfig": {"audioEncoding": "MP3", "pitch": pitch, "speakingRate": rate}}
        res = post(CLOUD_URL, body, {"x-goog-api-key": self.key})
        return base64.b64decode(res["audioContent"]), "mp3"


def to_small(raw, ext):
    """WAV は Mac の afconvert で AAC（m4a）に小さくする。できなければそのまま"""
    if ext != "wav":
        return raw, ext, "audio/mpeg"
    try:
        with tempfile.TemporaryDirectory() as d:
            src, dst = os.path.join(d, "a.wav"), os.path.join(d, "a.m4a")
            open(src, "wb").write(raw)
            subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "48000", src, dst],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            return open(dst, "rb").read(), "m4a", "audio/mp4"
    except Exception:
        return raw, "wav", "audio/wav"


def explain(err, engine):
    print("\nGoogle から エラーが 返ってきました:\n  " + str(err)[:500])
    if engine == "gemini":
        print("""
【なおし方】
 ・AI Studio（aistudio.google.com/api-keys）で 作った キーか、もう一度 たしかめて ください。
 ・「billing」や「quota」の エラーなら、AI Studio で 支払い設定や 上限を たしかめて ください。
 ・Cloud コンソールの キー（AIza…）を 使う ときは、--engine cloud を つけて 実行します。""")
    else:
        print("""
【なおし方】
 ・Cloud コンソールで「Cloud Text-to-Speech API」を 有効に して ください。
 ・AI Studio の キーなら、--engine cloud を はずして 実行します（Gemini の 音声合成を 使います）。""")
    sys.exit(1)


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--preview", action="store_true", help="候補の声を聞きくらべる")
    p.add_argument("--pick", type=int, help="候補の番号（--preview で作ったもの）")
    p.add_argument("--engine", choices=["gemini", "cloud"], default="gemini")
    p.add_argument("--key")
    args = p.parse_args()
    key = args.key or API_KEY.strip() or os.environ.get("GOOGLE_API_KEY") or os.environ.get("GEMINI_API_KEY")
    if not key:
        sys.exit("APIキーが ありません。このファイルの API_KEY = \"\" に 貼って 保存してください。")
    eng = Gemini(key) if args.engine == "gemini" else Cloud(key)
    cands = GEMINI_CANDIDATES if args.engine == "gemini" else CLOUD_CANDIDATES

    def say(text, c):
        raw, ext = eng.synth(text, *c)
        return to_small(raw, ext)

    if args.preview:
        os.makedirs("preview", exist_ok=True)
        for i, c in enumerate(cands, 1):
            try:
                data, ext, _ = say(SAMPLE, c)
            except RuntimeError as e:
                explain(e, args.engine)
            fn = f"preview/{i}_{c[0]}.{ext}"
            open(fn, "wb").write(data)
            print("作成:", fn)
        print("\n聞きくらべて、気に入った番号で:\n  cd ~/Claude/shimaru && python3 make_shimaru_voice.py --pick 番号"
              + (" --engine cloud" if args.engine == "cloud" else ""))
        return
    c = cands[(args.pick or 1) - 1]
    os.makedirs("shimaru_voice", exist_ok=True)
    clips = {}
    for i, (k, text) in enumerate(LINES.items(), 1):
        try:
            data, ext, mime = say(text, c)
        except RuntimeError as e:
            explain(e, args.engine)
        open(f"shimaru_voice/{k}.{ext}", "wb").write(data)
        clips[k] = {"mime": mime, "b64": base64.b64encode(data).decode("ascii")}
        print(f"[{i}/{len(LINES)}] {k}: {text}")
    out = {"engine": args.engine, "voice": list(c), "lines": LINES, "clips": clips}
    json.dump(out, open("shimaru-voice.json", "w", encoding="utf-8"), ensure_ascii=False)
    print(f"\nできました → shimaru-voice.json （{os.path.getsize('shimaru-voice.json')//1024} KB）")
    print("Claude に「できた」と伝えてください。")


if __name__ == "__main__":
    main()
