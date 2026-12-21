#!/bin/sh
# Usage: sh voice-gemini.sh <script.txt> <out-dir> [speed]
# Reel voice-over with Gemini 3.8 Flash TTS, voice Charon (the Google option; voice.sh is the local Ming option).
# Writes <out-dir>/voice.wav (44.1 kHz mono), same shape as voice.sh, so the rest of the reel build is unchanged.
#   speed: default 1.1 (applied with ffmpeg atempo, pitch kept; owner decision 2026-12-07, don't go above 1.15).
# Differences from voice.sh:
#   - ONE API call for the whole script (blocks sent separately gave a different pitch per block).
#   - Blank lines become "<long pause>" tags. The model chooses the pause length (usually shorter or longer than
#     1.0 s), so the beat gaps are NOT exact; the printed list below shows the real ones. Word timings from
#     `hyperframes transcribe` stay the source of truth for captions and animation.
#   - Gemini's end-of-audio noise burst is cut automatically (see gemini_tts.py).
#   - Needs internet and GEMINI_API_KEY (env or the repo .env). Free tier: about 10 TTS calls per day.
#     The last response is cached in <out-dir>, so re-running with the same text costs no call (FORCE=1 to redo).
#   - Other voice: GEMINI_TTS_VOICE=Kore sh voice-gemini.sh ...
# Then run `npx hyperframes@0.9.52 transcribe <out-dir>/voice.wav --json` for word timings.
set -e
txt="$1"; out="$2"; speed="${3:-1.1}"
[ -f "$txt" ] && [ -n "$out" ] || { echo "usage: voice-gemini.sh <script.txt> <out-dir> [speed]" >&2; exit 1; }
here="$(cd "$(dirname "$0")" && pwd)"
mkdir -p "$out"
python3 "$here/gemini_tts.py" "$txt" "$out"

trim="silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
ffmpeg -v error -y -i "$out/gemini-raw.wav" \
  -af "aresample=44100,aformat=channel_layouts=mono,volume=-6dB,highpass=f=80,afftdn=nr=12:nf=-50:tn=1,$trim,atempo=$speed" "$out/voice.wav"

printf "voice.wav %ss (Gemini %s, speed %s, 1 call)\n" \
  "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/voice.wav")" "${GEMINI_TTS_VOICE:-Charon}" "$speed"
echo "pauses the model made (>= 0.4 s):"
ffmpeg -hide_banner -i "$out/voice.wav" -af silencedetect=n=-45dB:d=0.4 -f null - 2>&1 \
  | awk '/silence_start/ {s=$NF} /silence_duration/ {printf "  at %.1fs: %.2fs\n", s, $(NF)}'
