#!/bin/sh
# Usage: sh voice.sh <script.txt> <out-dir> [speed] [gap_s]
# Generates the reel voice-over with the voice locked in the site profile (Ming-3.0-tts, UK_George).
# Writes <out-dir>/voice.wav (44.1 kHz).
#   speed: default 0.95 (profile). Applied with ffmpeg atempo (keeps pitch), because Ming ignores its own --speed flag.
#   gap_s: default 1.0. A blank line in the script splits it into blocks; each block is voiced separately
#          and the blocks are joined with gap_s of silence (the beat pauses that give the animation time).
#          A script with no blank lines is one block, voiced in one pass.
# Then run `npx hyperframes@0.9.52 transcribe <out-dir>/voice.wav --json` for word timings.
set -e
txt="$1"; out="$2"; speed="${3:-0.95}"; gap="${4:-1.0}"
[ -f "$txt" ] && [ -n "$out" ] || { echo "usage: voice.sh <script.txt> <out-dir> [speed] [gap_s]" >&2; exit 1; }
VENV="${SOCIAL_TTS_VENV:-$HOME/.local/share/social-studio-tts/venv}"
MODEL="${SOCIAL_TTS_MODEL:-mlx-community/Ming-3.0-tts-0.5B-bf16}"
VOICE="${SOCIAL_TTS_VOICE:-UK_George}"
[ -x "$VENV/bin/mlx_audio.tts.generate" ] || {
  echo "TTS venv missing at $VENV. Create it: uv venv --python 3.12 \"$VENV\" && VIRTUAL_ENV=\"$VENV\" uv pip install mlx-audio" >&2; exit 1; }
mkdir -p "$out/blocks"
rm -f "$out"/blocks/block-*.txt "$out"/blocks/block-*.wav

# Split into blocks at blank lines; lines inside a block are joined with spaces.
awk -v dir="$out/blocks" '
  /^[[:space:]]*$/ { if (buf != "") { n++; f = sprintf("%s/block-%03d.txt", dir, n); print buf > f; close(f); buf = "" } next }
  { buf = (buf == "" ? $0 : buf " " $0) }
  END { if (buf != "") { n++; f = sprintf("%s/block-%03d.txt", dir, n); print buf > f; close(f) } }
' "$txt"

set --   # rebuilt below as the list of ffmpeg -i inputs (paths may contain spaces)
filter=""; labels=""; i=0
total=$(ls "$out"/blocks/block-*.txt | wc -l | tr -d ' ')
[ "$total" -gt 0 ] || { echo "script is empty" >&2; exit 1; }
for b in "$out"/blocks/block-*.txt; do
  name=$(basename "$b" .txt)
  "$VENV/bin/mlx_audio.tts.generate" --model "$MODEL" --text "$(cat "$b")" --voice "$VOICE" \
    --output_path "$out/blocks" --file_prefix "$name" >/dev/null 2>&1
  [ -f "$out/blocks/${name}_000.wav" ] || { echo "TTS produced no audio for $name" >&2; exit 1; }
  mv "$out/blocks/${name}_000.wav" "$out/blocks/$name.wav"
  set -- "$@" -i "$out/blocks/$name.wav"
  if [ $((i + 1)) -lt "$total" ]; then pad=",apad=pad_dur=$gap"; else pad=""; fi
  # Ming pads each block with ~0.35 s of silence at both ends; trim it so the gap is exactly gap_s.
  trim="silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse"
  filter="$filter[$i:a]aresample=44100,aformat=channel_layouts=mono,$trim,atempo=$speed$pad[a$i];"
  labels="$labels[a$i]"; i=$((i + 1))
done

ffmpeg -v error -y "$@" -filter_complex "${filter}${labels}concat=n=$total:v=0:a=1[out]" -map "[out]" "$out/voice.wav"
printf "voice.wav %ss (%s, speed %s, %s blocks, %ss gaps)\n" \
  "$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$out/voice.wav")" "$VOICE" "$speed" "$total" "$gap"
