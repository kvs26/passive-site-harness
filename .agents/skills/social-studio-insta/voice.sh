#!/bin/sh
# Usage: sh voice.sh <script.txt> <out-dir> [speed]
# Generates the reel voice-over with the voice locked in the site profile (Ming-3.0-tts, UK_George).
# Writes <out-dir>/voice.wav (44.1 kHz). Speed != 1.0 is applied with ffmpeg atempo (keeps pitch),
# because Ming ignores its own --speed flag. Then run `npx hyperframes@0.9.52 transcribe <out-dir>/voice.wav --json`
# for word timings.
set -e
txt="$1"; out="$2"; speed="${3:-1.0}"
[ -f "$txt" ] && [ -n "$out" ] || { echo "usage: voice.sh <script.txt> <out-dir> [speed]" >&2; exit 1; }
VENV="${SOCIAL_TTS_VENV:-$HOME/.local/share/social-studio-tts/venv}"
MODEL="${SOCIAL_TTS_MODEL:-mlx-community/Ming-3.0-tts-0.5B-bf16}"
VOICE="${SOCIAL_TTS_VOICE:-UK_George}"
[ -x "$VENV/bin/mlx_audio.tts.generate" ] || {
  echo "TTS venv missing at $VENV. Create it: uv venv --python 3.12 \"$VENV\" && VIRTUAL_ENV=\"$VENV\" uv pip install mlx-audio" >&2; exit 1; }
mkdir -p "$out"
"$VENV/bin/mlx_audio.tts.generate" --model "$MODEL" --text "$(cat "$txt")" --voice "$VOICE" \
  --output_path "$out" --file_prefix voice-raw >/dev/null 2>&1
raw="$out/voice-raw_000.wav"
[ -f "$raw" ] || { echo "TTS produced no audio" >&2; exit 1; }
if [ "$speed" = "1.0" ] || [ "$speed" = "1" ]; then mv "$raw" "$out/voice.wav"
else ffmpeg -v error -y -i "$raw" -filter:a "atempo=$speed" "$out/voice.wav" && rm "$raw"; fi
printf "voice.wav %ss (%s, speed %s)\n" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/voice.wav")" "$VOICE" "$speed"
