#!/usr/bin/env python3
"""Beat and onset times of a music track (librosa), for syncing reel cuts.

Usage: beats.py <track> [start_s] [length_s]
Times printed are relative to start_s, so they match the reel's timeline when the
music is mixed in from start_s (see add-audio.sh).
"""
import subprocess
import sys
import tempfile

import librosa
import numpy as np


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    path = sys.argv[1]
    start = float(sys.argv[2]) if len(sys.argv) > 2 else 0.0
    length = float(sys.argv[3]) if len(sys.argv) > 3 else 60.0

    # Tracks are .mp4 audio; decode the window with ffmpeg so librosa can read it.
    with tempfile.NamedTemporaryFile(suffix=".wav") as tmp:
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-ss", str(start), "-t", str(length),
             "-i", path, "-vn", "-ac", "1", "-ar", "22050", tmp.name],
            check=True,
        )
        y, sr = librosa.load(tmp.name, sr=None)
    tempo, beats = librosa.beat.beat_track(y=y, sr=sr)
    beat_t = librosa.frames_to_time(beats, sr=sr)
    onset_env = librosa.onset.onset_strength(y=y, sr=sr)
    peaks = librosa.onset.onset_detect(onset_envelope=onset_env, sr=sr, backtrack=False)
    peak_t = librosa.frames_to_time(peaks, sr=sr)
    strong = sorted(peak_t, key=lambda t: -onset_env[librosa.time_to_frames(t, sr=sr)])[:8]

    print(f"tempo: {float(np.atleast_1d(tempo)[0]):.1f} BPM")
    print("beats (s):", " ".join(f"{t:.2f}" for t in beat_t[:24]))
    print("strongest onsets (s):", " ".join(f"{t:.2f}" for t in sorted(strong)))
    if len(beat_t):
        print(f"first beat at {beat_t[0]:.2f} s")


if __name__ == "__main__":
    main()
