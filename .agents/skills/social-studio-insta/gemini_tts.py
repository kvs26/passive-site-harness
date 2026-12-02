#!/usr/bin/env python3
"""Voice a reel script with Gemini 3.8 Flash TTS in ONE call (helper for voice-gemini.sh).

Usage: python3 gemini_tts.py <script.txt> <out-dir>
Writes <out-dir>/gemini-raw.wav (24 kHz mono, end-of-audio burst removed).

Why one call: separate calls per block gave a different pitch each time (measured 2.9 semitones
between chunks); one call is steadier.
Blank lines in the script become the pause tag (default "<long pause>"); the real pause length is chosen
by the model, so the word timings from `hyperframes transcribe` stay the source of truth.
Gemini ends every clip with a loud noisy burst (~0.17 s) after ~0.2 s of near-silence; this script cuts it.

Env: GEMINI_API_KEY (or the repo .env), GEMINI_TTS_VOICE (default Charon), GEMINI_TTS_MODEL
(default gemini-3.8-flash-tts), GEMINI_TTS_PAUSE (default "<long pause>"), FORCE=1 (ignore the cache).
Testing hook: GEMINI_TTS_INPUT_WAV=<24 kHz mono wav> skips the API call and only runs the burst trim.
Standard library only (curl does the HTTP, so no Python certificate setup is needed).
"""
import array, base64, json, math, os, subprocess, sys, wave

MODEL = os.environ.get("GEMINI_TTS_MODEL", "gemini-3.8-flash-tts")
VOICE = os.environ.get("GEMINI_TTS_VOICE", "Charon")
PAUSE = os.environ.get("GEMINI_TTS_PAUSE", "<long pause>")
SR = 24000
WIN = SR // 100  # 10 ms


def api_key():
    if os.environ.get("GEMINI_API_KEY"):
        return os.environ["GEMINI_API_KEY"]
    d = os.path.dirname(os.path.abspath(__file__))
    while True:
        p = os.path.join(d, ".env")
        if os.path.isfile(p):
            for line in open(p):
                if line.startswith("GEMINI_API_KEY="):
                    return line.split("=", 1)[1].strip().strip("\"'")
        parent = os.path.dirname(d)
        if parent == d:
            sys.exit("GEMINI_API_KEY not set and not found in a .env above this folder")
        d = parent


def read_blocks(path):
    blocks, buf = [], []
    for line in open(path).read().splitlines() + [""]:
        if line.strip():
            buf.append(line.strip())
        elif buf:
            blocks.append(" ".join(buf)); buf = []
    if not blocks:
        sys.exit("script is empty")
    return blocks


def call_gemini(text):
    body = {"contents": [{"parts": [{"text": text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": VOICE}}}}}
    cmd = ["curl", "-s", "-S", "--max-time", "300", "-w", "\n%{http_code}", "-X", "POST",
           f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
           "-H", "Content-Type: application/json", "-H", f"x-goog-api-key: {api_key()}", "--data-binary", "@-"]
    r = subprocess.run(cmd, input=json.dumps(body).encode(), capture_output=True)
    if r.returncode != 0:
        sys.exit("curl failed: " + r.stderr.decode()[:300])
    raw, code = r.stdout.rsplit(b"\n", 1)
    if code.decode() == "429":
        sys.exit("Gemini free-tier quota used up (about 10 TTS calls per day). Try again after midnight Pacific, "
                 "enable billing on the key, or use voice.sh (Ming). Details: " + raw.decode()[:200])
    if not code.startswith(b"2"):
        sys.exit(f"Gemini HTTP {code.decode()}: {raw[:300]!r}")
    return base64.b64decode(json.loads(raw)["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])


def trim_end_burst(pcm):
    """Cut Gemini's end-of-audio burst: a loud noisy blip (<= 0.35 s) after >= 0.1 s of near-silence."""
    s = array.array("h"); s.frombytes(pcm)
    n = len(s) // WIN
    off = len(s) - n * WIN
    db, peak = [], []
    for i in range(n):
        seg = s[off + i * WIN: off + (i + 1) * WIN]
        db.append(20 * math.log10(math.sqrt(sum(x * x for x in seg) / WIN) / 32768 + 1e-9))
        peak.append(max(abs(x) for x in seg) / 32768)
    j = n - 1
    while j >= 9:
        if all(d < -55 for d in db[j - 9: j + 1]):          # 100 ms of near-silence ends at window j
            burst = n - 1 - j
            if 0 < burst <= 35 and max(peak[j + 1:]) >= 0.5:
                cut = off + j * WIN
                out = array.array("h", s[:cut])
                f = min(int(0.03 * SR), len(out))
                for k in range(f):
                    out[len(out) - f + k] = int(out[len(out) - f + k] * (1 - k / f))
                print(f"trimmed end burst: {(len(s) - cut) / SR:.2f} s removed", file=sys.stderr)
                return out.tobytes()
            break                                            # silence found but it is not followed by a burst
        j -= 1
    print("no end burst found; audio left as is", file=sys.stderr)
    return pcm


def write_wav(path, pcm):
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    txt, out = sys.argv[1], sys.argv[2]
    os.makedirs(out, exist_ok=True)
    test_wav = os.environ.get("GEMINI_TTS_INPUT_WAV")
    if test_wav:
        with wave.open(test_wav) as w:
            assert w.getframerate() == SR and w.getnchannels() == 1, "test wav must be 24 kHz mono"
            pcm = w.readframes(w.getnframes())
    else:
        blocks = read_blocks(txt)
        text = f" {PAUSE} ".join(blocks)
        sent = {"text": text, "voice": VOICE, "model": MODEL}
        cache_pcm, cache_json = f"{out}/gemini-api.pcm", f"{out}/gemini-api.json"
        if (not os.environ.get("FORCE") and os.path.isfile(cache_pcm) and os.path.isfile(cache_json)
                and json.load(open(cache_json)) == sent):
            print("same text, voice and model as the last run: reusing it (no API call; FORCE=1 to redo)", file=sys.stderr)
            pcm = open(cache_pcm, "rb").read()
        else:
            print(f"Gemini {MODEL}, voice {VOICE}, {len(text)} characters, 1 call ...", file=sys.stderr)
            pcm = call_gemini(text)
            open(cache_pcm, "wb").write(pcm); json.dump(sent, open(cache_json, "w"))
    write_wav(f"{out}/gemini-raw.wav", trim_end_burst(pcm))


if __name__ == "__main__":
    main()
