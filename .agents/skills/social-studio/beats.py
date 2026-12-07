#!/usr/bin/env python3
"""Beat and onset times of a music track, for syncing reel cuts (optional).

Usage:
  beats.py <track> [start_s] [length_s] [--json out.json] [--snap t1,t2,... --end voice_end_s]

Times are relative to start_s, so they match the reel timeline when the music is mixed
in from start_s (see add-audio.sh). Uses librosa when installed; otherwise a stdlib-only
ffmpeg fallback (rougher). --snap prints each scene-cut time moved to the nearest beat
within +/-0.25 s, never leaving a scene under 1 s and never past --end (voice-over end).
Import `snap(cuts, beats, end)` from a reel's build script to do the same in code.
"""
import json
import math
import struct
import subprocess
import sys
import tempfile

TOL = 0.25
MIN_HOLD = 1.0


def snap(cuts, beats, end, tol=TOL, min_hold=MIN_HOLD):
    """Snap scene-start times to the nearest beat (within tol).

    cuts: ascending scene start times (first is normally 0 and is never moved).
    A cut only moves if every scene stays >= min_hold long and the cut stays <= end.
    """
    out = []
    for i, c in enumerate(cuts):
        best = c
        if i > 0 and beats:
            prev = out[-1]
            nxt = cuts[i + 1] if i + 1 < len(cuts) else end
            cands = sorted((b for b in beats if abs(b - c) <= tol), key=lambda b: abs(b - c))
            for b in cands:
                if b - prev >= min_hold and nxt - b >= min_hold and b <= end:
                    best = b
                    break
        out.append(round(best, 3))
    return out


def decode(path, start, length, rate):
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length),
             "-i", path, "-vn", "-ac", "1", "-ar", str(rate), tmp.name], check=True)
        return tmp.name, open(tmp.name, "rb").read()


def analyse_librosa(path, start, length):
    import librosa
    import numpy as np
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length),
             "-i", path, "-vn", "-ac", "1", "-ar", "22050", tmp.name], check=True)
        y, sr = librosa.load(tmp.name, sr=None)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    beat_t = [float(t) for t in librosa.frames_to_time(beats, sr=sr)]
    env = librosa.onset.onset_strength(y=y, sr=sr)
    peaks = librosa.onset.onset_detect(onset_envelope=env, sr=sr, backtrack=False)
    peak_t = librosa.frames_to_time(peaks, sr=sr)
    strong = sorted(sorted(peak_t, key=lambda t: -env[librosa.time_to_frames(t, sr=sr)])[:8])
    return float(np.atleast_1d(tempo)[0]), beat_t, [float(t) for t in strong], "librosa"


def analyse_fallback(path, start, length):
    """stdlib only: energy-flux onsets, tempo by autocorrelation, beat grid on the best phase."""
    rate, hop = 8000, 160  # 20 ms frames
    _, raw = decode(path, start, length, rate)
    pcm = raw[44:]
    n = len(pcm) // 2
    s = struct.unpack("<%dh" % n, pcm[: n * 2])
    energy = [math.sqrt(sum(x * x for x in s[i:i + hop]) / hop) for i in range(0, n - hop, hop)]
    flux = [max(0.0, energy[i] - energy[i - 1]) for i in range(1, len(energy))]
    fps = rate / hop
    best_lag, best_v = None, -1.0
    for lag in range(int(fps * 60 / 180), int(fps * 60 / 70) + 1):  # 70-180 BPM
        v = sum(flux[i] * flux[i + lag] for i in range(len(flux) - lag))
        if v > best_v:
            best_lag, best_v = lag, v
    period = best_lag / fps
    best_ph, best_s = 0, -1.0
    for ph in range(best_lag):
        v = sum(flux[i] for i in range(ph, len(flux), best_lag))
        if v > best_s:
            best_ph, best_s = ph, v
    beats = [(best_ph + k * best_lag) / fps for k in range(int(len(flux) / best_lag))]
    top = sorted(range(len(flux)), key=lambda i: -flux[i])[:8]
    return 60.0 / period, beats, sorted(i / fps for i in top), "ffmpeg-fallback"


def main():
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    opts = {}
    pos = []
    i = 0
    while i < len(args):
        if args[i] in ("--json", "--snap", "--end"):
            opts[args[i]] = args[i + 1]
            i += 2
        else:
            pos.append(args[i])
            i += 1
    path = pos[0]
    start = float(pos[1]) if len(pos) > 1 else 0.0
    length = float(pos[2]) if len(pos) > 2 else 60.0
    try:
        tempo, beat_t, strong, engine = analyse_librosa(path, start, length)
    except ImportError:
        tempo, beat_t, strong, engine = analyse_fallback(path, start, length)

    print(f"engine: {engine}")
    print(f"tempo: {tempo:.1f} BPM")
    print("beats (s):", " ".join(f"{t:.2f}" for t in beat_t[:24]))
    print("strongest onsets (s):", " ".join(f"{t:.2f}" for t in strong))
    if beat_t:
        print(f"first beat at {beat_t[0]:.2f} s")
    result = {"track": path, "start_s": start, "engine": engine, "tempo": round(tempo, 1),
              "beats": [round(t, 3) for t in beat_t], "onsets": [round(t, 3) for t in strong]}
    if "--snap" in opts:
        cuts = [float(x) for x in opts["--snap"].split(",") if x.strip()]
        end = float(opts.get("--end", cuts[-1] + MIN_HOLD if cuts else length))
        snapped = snap(cuts, beat_t, end)
        result.update({"cuts": cuts, "snapped": snapped, "end": end})
        print("snapped cuts (s):", " ".join(f"{t:.2f}" for t in snapped))
    if "--json" in opts:
        with open(opts["--json"], "w") as f:
            json.dump(result, f, indent=2)
        print("wrote", opts["--json"])


if __name__ == "__main__":
    main()
