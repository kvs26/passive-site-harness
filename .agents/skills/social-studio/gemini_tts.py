#!/usr/bin/env python3
"""Voice a reel script with Gemini 3.8 Flash TTS in ONE call (helper for voice-gemini.sh).

Usage: python3 gemini_tts.py <script.txt> <out-dir>
       python3 gemini_tts.py --check <voice.wav>   (glitch report: clipping, hiss; exit 1 on a finding)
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


def frame_stats(s):
    """Per 10 ms frame: (dB rms, peak 0..1, hf) where hf = rms of the 2nd difference / rms (about 0.1 for
    speech vowels, 1.5+ for noise above 4 kHz)."""
    out, win = [], WIN
    for i in range(len(s) // win):
        seg = s[i * win:(i + 1) * win]
        e = math.sqrt(sum(x * x for x in seg) / win) + 1e-9
        d2 = math.sqrt(sum((seg[k + 2] - 2 * seg[k + 1] + seg[k]) ** 2 for k in range(win - 2)) / (win - 2))
        out.append((20 * math.log10(e / 32768), max(abs(x) for x in seg) / 32768, d2 / e))
    return out


def trim_end_burst(pcm):
    """Cut Gemini's end-of-audio burst: ~0.15 s of full-scale clipped noise (peak >= 0.9, about -5 dB rms)
    and a digital-zero stretch, glued to the end of the clip. It follows a -35..-50 dB tail, NOT silence
    (measured 2026-12-21: the old '100 ms under -55 dB' rule missed 3 of 4 clips and left peaks of +1.1..+1.3)."""
    s = array.array("h"); s.frombytes(pcm)
    fr = frame_stats(s)
    n = len(fr); off = len(s) - n * WIN
    j = n
    while j > 0 and j > n - 45 and (fr[j - 1][0] > -14 or fr[j - 1][0] < -120 or fr[j - 1][1] >= 0.9):
        j -= 1
    if j == n or n - j > 45:
        print("no end burst found; audio left as is", file=sys.stderr)
        return pcm
    cut = off + j * WIN
    out = array.array("h", s[:cut])
    f = min(int(0.03 * SR), len(out))
    for k in range(f):
        out[len(out) - f + k] = int(out[len(out) - f + k] * (1 - k / f))
    print(f"trimmed end burst: {(len(s) - cut) / SR:.2f} s removed", file=sys.stderr)
    return out.tobytes()


HISS_DB, HISS_HF = -34.0, 1.4   # quiet and mostly above 4 kHz: breath/hiss, not a word


def find_hiss(s):
    """Runs (start_s, length_s, mean_dB) of 50..400 ms of quiet high-frequency noise: the breathy hiss Gemini
    leaves in or at the edge of a pause. Real words (even a quiet final 's') sit above -34 dB."""
    fr = frame_stats(s)
    runs, i = [], 0
    while i < len(fr):
        if fr[i][0] < HISS_DB and fr[i][0] > -60 and fr[i][2] > HISS_HF:
            j = i
            while j < len(fr) and fr[j][0] < HISS_DB and fr[j][0] > -60 and fr[j][2] > HISS_HF:
                j += 1
            if 8 <= j - i <= 40:
                runs.append((i * 0.01, (j - i) * 0.01, sum(f[0] for f in fr[i:j]) / (j - i)))
            i = j
        else:
            i += 1
    return runs


def gate_hiss(pcm):
    """Fade the hiss runs found by find_hiss to silence (15 ms ramps), so loudnorm/limiter never lift them."""
    s = array.array("h"); s.frombytes(pcm)
    runs = find_hiss(s)
    ramp = int(0.015 * SR)
    for st, ln, db in runs:
        a, b = int(st * SR), int((st + ln) * SR)
        for k in range(a, min(b, len(s))):
            g = min(1.0, (k - a) / ramp, (b - k) / ramp)
            s[k] = int(s[k] * (1 - g))
        print(f"gated hiss at {st:.2f}s ({ln * 1000:.0f} ms, {db:.0f} dB)", file=sys.stderr)
    return s.tobytes()


def check(path):
    """Voice glitch report for a 16-bit mono wav (any rate): end burst, over-full-scale clipping, hiss runs."""
    with wave.open(path) as w:
        global SR, WIN
        SR, WIN = w.getframerate(), w.getframerate() // 100
        s = array.array("h"); s.frombytes(w.readframes(w.getnframes()))
    pk = max(abs(x) for x in s) / 32768
    clipped = sum(1 for x in s if abs(x) >= 32760)
    print(f"{path}: peak {pk:.3f}, samples at full scale {clipped}")
    bad = False
    if clipped > 5:
        bad = True
        print("  FAIL: clipping (end burst left in?) at", sorted({round(i / SR, 1) for i, x in enumerate(s) if abs(x) >= 32760})[:10])
    for st, ln, db in find_hiss(s):
        print(f"  note: quiet hiss {st:.2f}s +{ln * 1000:.0f} ms at {db:.0f} dB (gemini_tts.py gates these)")
    print("  OK" if not bad else "  -> redo with gemini_tts.py (trims the burst) or re-voice with FORCE=1")
    return 1 if bad else 0


def write_wav(path, pcm):
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm)


def main():
    if len(sys.argv) == 3 and sys.argv[1] == "--check":
        sys.exit(check(sys.argv[2]))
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
    write_wav(f"{out}/gemini-raw.wav", gate_hiss(trim_end_burst(pcm)))


if __name__ == "__main__":
    main()
